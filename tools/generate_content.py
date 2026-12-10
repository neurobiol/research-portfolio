"""Generate website data and readable companion pages from local public Markdown."""
from pathlib import Path
import json, re, html
import mistune
from bs4 import BeautifulSoup
root=Path(__file__).resolve().parents[1]
md=mistune.create_markdown(escape=True,plugins=['table','strikethrough','url'])
def slug(s): return re.sub(r'[^\w\- ]','',s.lower()).replace(' ','-')
def render(s, in_doc=False):
 soup=BeautifulSoup(md(s),'html.parser')
 for h in soup.select('h1,h2,h3,h4,h5,h6'): h['id']=slug(h.get_text())
 for a in soup.select('a[href]'):
  href=a['href']
  if href.startswith(('http://','https://')): a['rel']='noopener noreferrer'; a['target']='_blank'
  elif href.endswith('.md'):
   path=root/'documents'/Path(href).name
   if href=='research-portfolio.md': a['href']=('' if in_doc else 'documents/')+'research-portfolio.html'
   elif path.exists(): a['href']=('' if in_doc else 'documents/')+path.with_suffix('.html').name
   else:
    a.replace_with(f'{a.get_text()} (supplementary file not included)')
 return str(soup)
raw=(root/'research-portfolio.md').read_text()
parts=re.split(r'^## (.+)$',raw,flags=re.M); intro=parts[0].split('---')[0].split('\n',1)[1].strip()
sections=[]
shorts = {
    'AI, intelligent inference, and scientific discovery': 'AI & inference',
    'Professional engineering experience': 'Engineering',
    'Manuscripts, preprints, and collaborative research': 'Publications',
    'Funding and proposal activities': 'Funding',
    'Teaching, mentoring, and service': 'Teaching & service',
    'Conference presentations, invited talks, and scientific engagement': 'Conferences',
    'Graduate research': 'Graduate research',
    'Contact': 'Contact'
}

for i in range(1,len(parts),2):
 name=parts[i]; body=parts[i+1].strip().removesuffix('---').strip()
 if name=='Contents': continue
  category=shorts.get(name.strip(), name.strip()); sid=slug(name.strip())
 section={'id':sid,'title':name,'label':category,'groups':[]}
 # H3 + H4 blocks, preserving all their content. List-based groups split into independently searchable entries.
 chunks=re.split(r'^#{3,4} (.+)$',body,flags=re.M)
 groups=[(name,chunks[0])]+[(chunks[j],chunks[j+1]) for j in range(1,len(chunks),2)]
 for title,content in groups:
  content=content.strip()
  if not content: continue
  items=[]
  if re.match(r'^- \*\*',content) and category not in ('Conferences','Graduate research'):
   for entry in re.split(r'(?m)(?=^- \*\*)',content):
    if not entry.strip(): continue
    m=re.match(r'- \*\*(.*?)\*\*\s*\n?',entry)
    if not m: continue
    t=BeautifulSoup(md(m[1]),'html.parser').get_text(strip=True)
    # Retain title link where present.
    titleHtml=render(m[1]).removeprefix('<p>').removesuffix('</p>\n').removesuffix('</p>')
    detail=re.sub(r'(?m)^  ','',entry[m.end():].strip())
    status=re.search(r'\*\*Status:\*\*\s*(.+)',detail)
    items.append({'title':t,'titleHtml':titleHtml,'html':render(detail),'text':BeautifulSoup(render(entry),'html.parser').get_text(' ',strip=True),'status':status[1] if status else ''})
  else:
   items=[{'title':title,'titleHtml':html.escape(title),'html':render(content),'text':BeautifulSoup(render(content),'html.parser').get_text(' ',strip=True),'status':''}]
  section['groups'].append({'title':title,'items':items})
 sections.append(section)
# Make section/group item ids stable by current ordering (unique on page).
for sec in sections:
 for gi,g in enumerate(sec['groups']):
  for j,item in enumerate(g['items']): item['id']=f"{sec['id']}-{gi+1}-{j+1}"
(root/'assets/content.js').write_text('window.PORTFOLIO = '+json.dumps({'intro':render(intro),'sections':sections},ensure_ascii=False)+';\n')
# Standalone reader pages use same CSS and same theme preference.
for path in [root/'research-portfolio.md',*sorted((root/'documents').glob('*.md'))]:
 title=path.read_text().splitlines()[0].lstrip('# ')
 content=render(path.read_text(),True)
 target=root/'documents'/path.with_suffix('.html').name
 target.write_text(f'''<!doctype html><html lang="en"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width,initial-scale=1"><title>{html.escape(title)} · Yashine Goolam Hossen</title><link rel="stylesheet" href="../assets/style.css"><script>try{{document.documentElement.dataset.theme=localStorage.getItem('portfolio-theme')||'light'}}catch(e){{}}</script></head><body><header class="reader-header"><a href="../index.html">← Research portfolio</a><a href="{html.escape(path.name if path.parent.name=='documents' else '../'+path.name)}">Markdown source ↗</a></header><main class="reader prose">{content}</main><footer class="reader-footer"><a href="../index.html">Return to portfolio</a></footer></body></html>''')
print('Generated',len(sections),'sections;',sum(len(g['items']) for x in sections for g in x['groups']),'entries.')
