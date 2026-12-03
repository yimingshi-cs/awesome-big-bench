"""Extract table cells and their source lines; ordinal counts include non-evaluation tables."""
import html
import re

def clean(x):
    x=re.sub(r'<sup\b[^>]*>\s*[0-9*†‡]+\s*</sup>','',x,flags=re.I|re.S)
    x=re.sub(r'<br\s*/?>',' ',x,flags=re.I)
    x=re.sub(r'<[^>]*>','',x)
    x=re.sub(r'\[([^\]]+)\]\([^)]*\)',r'\1',x)
    return ' '.join(html.unescape(x).replace('**','').replace('\\_','_').strip().split())
def tables(s):
    out=[]
    for m in re.finditer(r'<table\b[^>]*>.*?</table>',s,re.I|re.S):
        rr=[]
        for tr in re.finditer(r'<tr\b[^>]*>(.*?)</tr>',m[0],re.I|re.S):
            cells=re.findall(r'<t[dh]\b[^>]*>(.*?)</t[dh]>',tr[1],re.I|re.S)
            rr.append((s.count('\n',0,m.start()+tr.start())+1,[clean(c) for c in cells]))
        if rr:out.append((m.start(),rr))
    for m in re.finditer(r'^(?:[ \t]*\|[^\n]*\n?)+',s,re.M):
        rr=[]
        for i,line in enumerate(m[0].strip().splitlines()):
            c=[clean(x) for x in re.split(r'(?<!\\)\|',line.strip().removeprefix('|').removesuffix('|'))]
            if c and not all(re.fullmatch('[-: ]*',x) for x in c):rr.append((s.count('\n',0,m.start())+i+1,c))
        if len(rr)>1:out.append((m.start(),rr))
    return [t for _,t in sorted(out)]


def extract(source, body):
    ts=tables(body); records=[]
    for spec in source['tables']:
        t=ts[spec['table']]; col=spec['column']
        if t[0][1][col]!=spec['header']:
            raise ValueError(f"Unexpected column: {source['id']} {spec}")
        last=''
        for ln,c in t[1:]:
            if spec.get('repeated_group') and len(c)==len(t[0][1])-1: c=['']+c
            if len(c)!=len(t[0][1]) and ln not in spec.get('verified_shapes',[]):
                if len(c)>1 and any(re.search(r'\d',v) for v in c[1:]) and ln not in spec.get('skip_lines',[]):
                    raise ValueError(f"Unreviewed row shape: {source['id']}:{ln} {c}")
                continue
            key=c[spec.get('label',0)]
            if key: last=key
            if not key and spec.get('carry'):key=last
            if not key or key.startswith('#') or key in ('Architecture',) or ln in spec.get('skip_lines',[]):continue
            if not re.search(r'\d',c[col]):continue
            setting=c[spec['setting_col']] if 'setting_col' in spec else ''
            records.append(dict(source=source['id'],table=spec['table']+1,line=ln,model_column=spec.get('model_column',spec['header']),label=key,setting=setting))
    return records

if __name__=='__main__':
    import argparse,csv,json,sys
    from pathlib import Path
    from urllib.request import urlopen
    parser=argparse.ArgumentParser(description='Replay reviewed focal columns. Lines locate rows; counts are not model scores.')
    parser.add_argument('--cache',type=Path,help='Optional directory with pinned source files named by manifest ID')
    parser.add_argument('--output',type=Path,required=True)
    args=parser.parse_args()
    manifest=json.loads((Path(__file__).resolve().parents[1]/'verification/model-cards/sources.json').read_text())
    records=[]
    for source in manifest:
        path=args.cache/source.get('file',source['id']+source['extension']) if args.cache else None
        if path and path.exists():
            body=path.read_text()
        else:
            with urlopen(source['raw'], timeout=40) as response:
                body=response.read().decode()
        records.extend(extract(source,body))
    with args.output.open('w', newline='') as f:
        w=csv.DictWriter(f,['source','table','line','model_column','label','setting'],lineterminator='\n')
        w.writeheader()
        w.writerows(records)
