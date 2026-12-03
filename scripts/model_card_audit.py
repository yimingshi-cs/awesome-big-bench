"""Keep external model-card usage separate from the original three-lab map legend."""
import csv
import io
import json
from collections import Counter, defaultdict
from urllib.parse import quote


def compile_cards(root, directory, retired, featured):
    base = root/'verification/model-cards'
    def read(name):
        with (base/name).open(encoding='utf8', newline='') as f:
            return list(csv.DictReader(f))
    def index(rows,key):
        d={x[key]:x for x in rows}
        if len(d)!=len(rows):raise ValueError('Duplicate audit key: '+key)
        return d
    sources=index(json.loads((base/'sources.json').read_text()),'id')
    verdict=index(read('labels.csv'),'reported_label')
    rows=read('observations.csv')
    series={v['series'] for v in directory.values()}
    if {x['label'] for x in rows}!=verdict.keys() or {x['source'] for x in rows}!=sources.keys():
        raise ValueError('Unreviewed model-card label or unused disposition/source')
    labs=list(dict.fromkeys(v['lab'] for v in sources.values()))
    meta={s:{'lab':v['lab'],'name':v.get('display',s),'url':v['url']} for s,v in sources.items()}
    usage=defaultdict(dict); by_source=defaultdict(lambda:defaultdict(dict)); mentions=defaultdict(set)
    context_rows=read('source-decisions.csv')
    contextual={(r['source'],r['reported_label']):r for r in context_rows}
    seen={(r['source'],r['label']) for r in rows}
    if len(contextual)!=len(context_rows) or not contextual.keys()<=seen:
        raise ValueError('Duplicate or unobserved source-specific benchmark decision')
    counts=Counter()
    for row in rows:
        s,name=row['source'],row['label']
        spec=sources[s]; table=int(row['table'])-1; line=int(row['line'])
        t=next((t for t in spec['tables'] if t['table']==table),None)
        if not t or line<1 or row['model_column']!=t.get('model_column',t['header']):raise ValueError('Bad focal-column provenance: '+str(row))
        fragment=t.get('fragment','L'+str(line))
        v=contextual.get((s,name),verdict[name]);kind,k=v['status'],v['target'];counts[kind]+=1
        if kind=='review':mentions[name].add(s)
        if kind=='linked':
            if k not in directory or k in retired:raise ValueError('Bad model-card edition: '+k)
            usage[k].setdefault(s,fragment)
        elif kind=='family':
            if k not in series:raise ValueError('Unknown series: '+k)
        elif kind not in ('internal','review','scope-excluded') or k:raise ValueError('Bad audit decision: '+str(v))
        by_source[s][kind].setdefault(k or name,[]).append(name)
    outputs={}
    # In particular, a newer version cannot silently acquire an older version's evidence.
    for k,providers in usage.items():directory[k]['modelCards']=providers
    for zh in (False,True):
        site='https://yiming-shi.com/awesome-big-bench/'+('zh/' if zh else '')
        lines=[('# 主流模型发布表：实际报告了哪些 benchmark？' if zh else '# Benchmarks reported in model releases'), '',
               ('核对官方模型卡、技术报告、发布图表和有明确结果的正文。按目标模型的行或列读取，不把竞品成绩和训练集当作模型评测。工具、语言、划分与图表出处保留在原始记录中。' if zh else 'We read focal results in official model cards, reports, figures and score-bearing prose. Competitor results and training sets do not count. Rows are observations, not unique benchmarks; consult the source for splits, tools and metrics.'),
               '',('[原始行](observations.csv) · [逐标签判定](labels.csv) · [固定来源与列](sources.json) · [待核清单](review-queue.csv)' if zh else '[Observations](observations.csv) · [Label decisions](labels.csv) · [Pinned sources and selected columns](sources.json) · [Review queue](review-queue.csv)'), '',
               ('**口径：**下列“版本”有对应目录记录；只能定位系列的单列，不冒认具体版本。来源报道不等于独立复测。仅比较目标列，不将对手列算为使用。内部测试不收录；需要审核的名字不作为公开榜单。深绿色仍只表示原有三家报告记录。' if zh else '**Scope:** Edition links identify a directory record. Family-only matches do not establish the version. Reported is not independently reproduced. Competitor columns do not count. Internal tests and unresolved names are not admitted. The original three-lab color convention is unchanged.'),'',
               ('另核了 [GLM-5.4 官方发布](https://z.ai/blog/glm-5.4?lang=en)：其中有数字的基准对比图注明是 30B 消融实验，不归给 750B 旗舰。DeepSeek-V3.2 用论文而非图片；两项 DeepSeek Base 列与后训练模型分开。技术报告的非目标列、消融、脚注里的对照实验不在分母内。' if zh else 'Also checked the [GLM-5.4 launch](https://z.ai/blog/glm-5.4?lang=en): its scored benchmark figure is a 30B ablation, not a result for the 750B flagship. DeepSeek-V3.2 uses the technical report; the two DeepSeek Base columns are separate from post-trained models. This inventory covers the selected tables, not every appendix, ablation or footnote.'),'']
        lines += [('[第一轮新增版本与原始论文](additions-2026-12-03.csv)' if zh else '[First-pass editions and their original sources](additions-2026-12-03.csv)'), '']
        lines += [('[续查：新增版本、上一轮待核项去向及抽取范围](followup.md)' if zh else '[Follow-up: additions, earlier unresolved labels and extraction scope](followup.md)'),'']
        lines += [('[待评精选](featured-review.csv)：本组来源中至少三家厂商报告过同一版本，但它还不在精选中。是否收录由编辑判断。' if zh else '[Featured review](featured-review.csv): editions reported by at least three publishers in this source set but not yet featured. Inclusion is an editorial decision.'),'']
        lines += [('| 厂商 | 目标模型 / 配置 | 结果记录 | 对上的目录版本 |' if zh else '| Publisher | Focal models / configurations | Observations | Distinct linked editions |'),'|---|---:|---:|---:|']
        for lab in labs:
            ids={s for s,v in meta.items() if v['lab']==lab}
            hits={k for s in ids for k in by_source[s]['linked']}
            lines.append(f"| {lab} | {len(ids)} | {sum(r['source'] in ids for r in rows)} | {len(hits)} |")
        display={'linked':'对应目录版本','family':'仅核到系列','review':'待核','internal':'内部测试','scope-excluded':'不在公开收录范围'}
        lines+=['', ('记录去向：' if zh else 'Row dispositions: ')+', '.join(f'{display[k] if zh else k}: {counts[k]}' for k in display)+'.','']
        for lab in labs:
            lines+=['## '+lab,'']
            for s,m in meta.items():
                if m['lab']!=lab:continue
                g=by_source[s];q=quote(s,safe='')
                lines += ['### '+m['name'],'',f"[{'查目录' if zh else 'Filter directory'}]({site}#browse?scope=all&report={q}) · [{'官方原表' if zh else 'Official tables'}]({m['url']})",'']
                for kind,heading in [('linked','目录版本' if zh else 'Linked editions'),('family','仅核到系列' if zh else 'Family only')]:
                    if not g[kind]:continue
                    items=[]
                    for key in sorted(g[kind],key=str.casefold):
                        if kind=='linked':items.append(f"[{directory[key]['display_name']}]({site}#browse?entry={key})")
                        else:items.append(f"[{key}]({site}#browse?scope=all&q={quote(key,safe='')})")
                    lines += ['**'+heading+'**: '+', '.join(items),'']
                if g['review']:lines+=['**'+('待核' if zh else 'Needs verification')+'**: '+', '.join(sorted(g['review'])),'']
        outputs['verification/model-cards/'+('README.zh-CN.md' if zh else 'README.md')]='\n'.join(lines).strip()+'\n'
    buf=io.StringIO(newline='');w=csv.writer(buf,lineterminator='\n');w.writerow(['label','model_columns','publishers','example_source'])
    for label in sorted(mentions,key=lambda k:(-len(mentions[k]),k)):
        ids=sorted(mentions[label]);w.writerow([label,len(ids),'; '.join(sorted({meta[s]['lab'] for s in ids})),meta[ids[0]]['url']])
    outputs['verification/model-cards/review-queue.csv']=buf.getvalue()
    # Repeated settings or generations from one lab count once for this edition.
    pending=[]
    for slug,refs in usage.items():
        used_by=sorted({meta[s]['lab'] for s in refs})
        if slug not in featured and len(used_by)>=3:
            pending.append((slug,used_by))
    buf=io.StringIO(newline='');w=csv.writer(buf,lineterminator='\n')
    w.writerow(['edition','field','publishers','reported_by','directory_card'])
    for slug,labs_using in sorted(pending,key=lambda x:(-len(x[1]),x[0])):
        w.writerow([directory[slug]['display_name'],directory[slug]['domain'],len(labs_using),
                    '; '.join(labs_using),'https://yiming-shi.com/awesome-big-bench/#browse?entry='+slug])
    outputs['verification/model-cards/featured-review.csv']=buf.getvalue()
    return meta,outputs
