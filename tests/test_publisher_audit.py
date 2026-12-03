import csv
import json
import sys
import unittest
from compiled_guide import ROOT,page
sys.path.insert(0,str(ROOT/'scripts'))
from extract_model_tables import extract
from model_card_grid import grids


class PublisherAudit(unittest.TestCase):
    def test_nested_header_and_span(self):
        body='<table id="t"><tr><td rowspan="2">Model</td><td colspan="2">Suite</td></tr><tr><td>X</td><td>Y</td></tr><tr><td>Target</td><td>75</td><td>—</td></tr><tr><td>Other</td><td>88</td><td>92</td></tr></table>'
        self.assertEqual(grids(body)[0][1][0][1],['Model','Suite','Suite'])
        self.assertEqual(grids(body)[0][1][1][1],['Model','X','Y'])
        spec=dict(id='Target',tables=[dict(table=0,grid=True,header_row=1,header='Target',across=[[1,'X','X',''],[2,'Y','Y','']])])
        self.assertEqual([r['label'] for r in extract(spec,body)],['X'])
        with self.assertRaises(ValueError):extract(spec,body.replace('>X<','>Z<'))
        nested='<table><tr><th>Model<table><tr><td>Instruct</td></tr></table></th></tr></table>'
        self.assertEqual(len(grids(nested)),1)
        self.assertIn('Instruct',grids(nested)[0][1][0][1][0])

    def test_figure_and_edition_identity(self):
        _,d=page('docs/index.html');c={v['slug']:v for v in d['catalog']};ss=d['releaseCards']
        self.assertTrue({'Z.ai','Moonshot AI','Qwen','DeepSeek','MiniMax','Meta','Mistral AI','NVIDIA'}<={v['lab'] for v in ss.values()})
        self.assertIn('MiniMax-M3',c['swe-atlas-qna']['modelCards'])
        self.assertIn('MiniMax-M3',c['ref-omnidocbench-1-5']['modelCards'])
        self.assertIn('Qwen3-VL-235B-A22B-Instruct',c['omni3d']['modelCards'])
        self.assertNotIn('Qwen3.5-397B-A17B',c['omni3d']['modelCards'])
        self.assertNotIn('Llama-4-Maverick-Base',c['mmmu'].get('modelCards',{}))
        with (ROOT/'verification/model-cards/additions-followup.csv').open() as f:
            for row in csv.DictReader(f):
                x=c[row['edition_id']];self.assertEqual(x['date_source_url'],row['definition'])
                self.assertTrue(x.get('modelCards') and x['assessment'] and x['protocol_url'])
        with (ROOT/'verification/model-cards/previous-40.csv').open() as f:
            previous=list(csv.DictReader(f))
        self.assertEqual(len(previous),len({r['previous_label'] for r in previous}))
        self.assertTrue(all(r['reason'] and r['evidence'].startswith('https://') for r in previous))
