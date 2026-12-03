import csv
import json
import unittest
from compiled_guide import ROOT, page


class OpeningAudit(unittest.TestCase):
    def test_directory_and_ranked_cohort_are_separate(self):
        _, d = page('docs/index.html')
        archive = set(d['directoryArchive'])
        shown = {x['slug'] for x in d['catalog']} - archive
        with (ROOT/'verification/curation/opening-631-2026-12-03.csv').open() as f:
            audit = list(csv.DictReader(f))
        opening = json.loads((ROOT/'vote-service/rounds/xhs-benchmarks-01.json').read_text())
        self.assertEqual(len(audit),len(opening))
        self.assertEqual({r['opening_id'] for r in audit}, opening.keys())
        reviewed_out={r['opening_id'] for r in audit if r['directory_decision']=='retire'}
        self.assertTrue(reviewed_out <= archive)
        self.assertFalse(archive.intersection(d['featured']+d['votingPicks']))
        self.assertEqual(d['catalogSize'],len(shown))
        eligible=json.loads((ROOT/'vote-service/catalog.json').read_text())
        self.assertEqual(eligible.keys(),shown|set(d['roundArchive']))
        self.assertTrue(all(eligible[k]==v for k,v in opening.items()))
        for k in ['aime-2024','aime-2025','ds-1000','mmstar','mm-vet','hallusionbench']:
            self.assertIn(k,shown);self.assertNotIn(k,opening)
        for year in ['2024','2025']:
            k=d['mapEvidence']['catalog']['aime-'+year]
            reports=d['mapEvidence']['reports'][k]
            self.assertTrue(reports and all(year[-2:] in r['benchmark'] for r in reports))
