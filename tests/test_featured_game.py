import json
import unittest
from compiled_guide import ROOT, page

class FeaturedAndGame(unittest.TestCase):
    @classmethod
    def setUpClass(cls):
        cls.shell, cls.full=page('docs/index.html')
        cls.zh_shell, cls.zh=page('docs/zh/index.html')
        cls.c={r['slug']:r for r in cls.full['catalog']}

    def test_reading_list_is_an_explicit_subset_and_full_catalog_is_preserved(self):
        featured=self.full['featured']
        self.assertTrue(0<len(featured)<self.full['catalogSize'])
        self.assertEqual(self.full['catalogSize'],len(self.c.keys()-self.full['directoryArchive'].keys()))
        self.assertEqual(featured,self.zh['featured'])
        self.assertEqual({self.c[k]['domain'] for k in featured},set(self.full['domains']))
        self.assertTrue({'webvoyager','mteb','ocrbench','librispeech','rlbench','c-eval','spider-1-0','spider-2-0-lite'}<=set(featured))
        self.assertEqual(self.c['spider-1-0']['series'],self.c['spider-2-0-lite']['series'])
        self.assertNotEqual(self.c['spider-1-0']['date'],self.c['spider-2-0-lite']['date'])

    def test_featured_reports_and_review_list(self):
        import csv
        picks=set(self.full['featured'])
        for slug in ['terminal-bench-2-0','swe-bench-multilingual','ref-mcp-atlas','ref-mmmu-pro']:
            self.assertIn(slug,picks)
            self.assertTrue(self.c[slug]['assessment'] and self.c[slug]['protocol_url'])
        sources=self.full['releaseCards']
        expected={}
        for slug,row in self.c.items():
            labs={sources[k]['lab'] for k in row.get('modelCards',{})}
            if len(labs)>=3 and slug not in picks:
                expected[slug]=labs
        with (ROOT/'verification/model-cards/featured-review.csv').open() as f:
            actual={r['directory_card'].split('entry=')[1]:set(r['reported_by'].split('; ')) for r in csv.DictReader(f)}
        self.assertEqual(actual,expected)

    def test_established_additions_keep_edition_identity(self):
        new={'appworld','alfworld','bigcodebench','math-500','gpqa-diamond','scienceworld'}
        self.assertTrue(new<=set(self.full['featured']))
        for slug in new:
            x=self.c[slug]
            self.assertTrue(x['assessment'] and x['protocol_url'] and x['date_source_url'])
        self.assertEqual(self.c['math-500']['series'],self.c['math']['series'])
        self.assertEqual(self.c['gpqa-diamond']['series'],self.c['gpqa']['series'])
        evidence=self.full['mapEvidence']
        reports=evidence['reports'][evidence['catalog']['gpqa-diamond']]
        self.assertTrue(reports and all('diamond' in r['benchmark'].lower() for r in reports))
        self.assertIn('ref-mcp-atlas', self.full['fieldLandmarks']['CUA'])
        self.assertIn('ref-mcp-atlas', evidence['landmarks'])

    def test_game_verdicts_and_game_creation_are_not_conflated(self):
        self.assertIn('Game',self.full['nameGroups']['fields']['Embodied'])
        rows={r['suffix']:r for r in self.full['names'] if r['prefix']=='Game'}
        self.assertEqual(set(rows),{v for vs in self.full['nameGroups']['endings'].values() for v in vs})
        self.assertTrue({'Bench','Arena','Eval','Gym','Dojo'}<={k for k,r in rows.items() if r['status']=='used'})
        for suffix in ('Bench','Arena'):
            pair='Game|'+suffix;slug=self.full['mapCatalog'][pair];self.assertIn('play',self.c[slug]['description'].lower())
            self.assertIn('gamecraft-bench',self.full['nameGroups']['relatedCatalog'][pair])
        self.assertIn('Godot',self.c['gamecraft-bench']['description'])

    def test_harness_is_a_prefix_not_a_suffix_and_links_to_scored_suites(self):
        self.assertIn('Harness',self.full['nameGroups']['fields']['CUA'])
        self.assertNotIn('Harness',sum(self.full['nameGroups']['endings'].values(),[]))
        row={n['suffix']:n for n in self.full['names'] if n['prefix']=='Harness'}
        self.assertEqual(set(row),{v for vs in self.full['nameGroups']['endings'].values() for v in vs})
        for end,slug in {'Bench':'harness-bench','Eval':'harnesseval','Arena':'harness-arena'}.items():
            self.assertEqual(row[end]['status'],'used')
            self.assertEqual(self.full['mapCatalog']['Harness|'+end],slug)
            self.assertTrue(self.c[slug]['assessment'] and self.c[slug]['protocol_url'])
        self.assertNotIn('Exam',row)
        self.assertTrue(self.c['harness-exam']['protocol_url'])
        for end in ['Gym','²','RSI']:
            self.assertEqual(row[end]['status'],'no_match')
            self.assertTrue(row[end]['source_url'])

    def test_single_file_is_a_download_not_an_automatic_request(self):
        for folder,lang in [('','en'),('zh/','zh')]:
            html=(ROOT/'docs'/folder/'index.html').read_text()
            self.assertNotIn('id="part-',html)
            self.assertNotIn('data:font/woff2',html)
            self.assertIn('class="offline-download"',html)
            full=(ROOT/'docs/offline'/f'awesome-big-bench-{lang}.html').read_text()
            self.assertIn('id="part-trends"',full)
            self.assertIn('data:font/woff2',full)
