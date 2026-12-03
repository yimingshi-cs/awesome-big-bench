import csv
import json
import sys
import unittest
from compiled_guide import ROOT, page
sys.path.insert(0, str(ROOT / 'scripts'))
from extract_model_tables import extract


class FourLabEvidence(unittest.TestCase):
    def test_focal_score_not_competitor_and_label_carry(self):
        body='|Benchmark|Setup|Target|Other|\n|---|---|---|---|\n|First|text|23|44|\n||tool|42|99|\n|Only competitor|text|—|97|\n'
        spec=dict(id='target',tables=[dict(table=0,column=2,header='Target',label=0,carry=True,setting_col=1)])
        self.assertEqual([(r['label'],r['setting']) for r in extract(spec,body)],[('First','text'),('First','tool')])
        with self.assertRaises(ValueError):
            extract(spec,body.replace('|Target|Other|','|Other|Target|'))

    def test_actual_editions_and_evidence_boundaries(self):
        _,d=page('docs/index.html')
        c={x['slug']:x for x in d['catalog']}
        sources=d['releaseCards']
        with (ROOT/'verification/model-cards/additions-2026-12-03.csv').open() as f:
            added=list(csv.DictReader(f))
        for row in added:
            x=c[row['edition_id']]
            self.assertEqual(x['date_source_url'],row['definition'])
            self.assertTrue(set(row['publishers'].split('; ')) <= {sources[k]['lab'] for k in x['modelCards']})
        self.assertIn('DeepSeek-V4-Pro-Base',c['agieval']['modelCards'])
        self.assertNotIn('DeepSeek-V4-Pro',c['agieval']['modelCards'])
        self.assertNotIn('Kimi-K3.1-Pro',c['terminal-bench-3-0'].get('modelCards',{}))
        self.assertIn('Kimi-K3.1-Pro',c['terminal-bench-4-0']['modelCards'])
        self.assertNotIn('DeepSeek-V4-Pro-0813',c['dsbench'].get('modelCards',{}))
        self.assertEqual(sources['Qwen3.8-2.4T-A95B']['name'],'Qwen3.8-Max')
        self.assertNotIn('nl2repo-bench',d['mapEvidence']['catalog'])
