import re,sys,os
from html.parser import HTMLParser
class Parser(HTMLParser):
 def __init__(self):
  super().__init__();self.body=False;self.bad=[];self.txt=[];self.links=[];self.pics=[]
 def handle_starttag(self,tag,attrs):
  a=dict(attrs)
  if tag=="body":self.body=True
  if tag in ['style','script','svg','noscript']:self.bad.append(tag)
  if not self.body or self.bad:return
  if tag=='a':self.links.append(a.get('href','')or'')
  if tag=='img':self.pics.append(a.get('data-src')or a.get('src')or'')
  if tag in ['br','p','li','td','div','tr','h1','h2','h3','h4','h5','section']:self.txt.append('\n')
 def handle_endtag(self,tag):
  if self.bad and tag==self.bad[-1]:self.bad.pop()
  if tag in ['p','li','td','div','h1','h2','h3','h4','h5','section']:self.txt.append('\n')
 def handle_data(self,v):
  if self.body and not self.bad:self.txt.append(v)

# Run from the project root with the directory of public HTML and Rank Math sitemaps.
import json
from pathlib import Path
root=Path(sys.argv[1])
site="https://skyclinic.com.my/"
skip={'cart','checkout','my-account','coming-soon','test-page'}
pages={}
for kind in ['page','post','product']:
 xml=(root/(kind+'-sitemap.xml')).read_text()
 for url in re.findall(r'<loc>([^<]+)</loc>',xml):
  assert url.startswith(site)
  slug=url.rstrip('/').split('/')[-1] if url!=site else 'home'
  if slug in skip or slug in pages:continue
  p=Parser()
  p.feed((root/(slug+'.html')).read_text())
  lines=[' '.join(s.split()) for s in ''.join(p.txt).splitlines() if s.strip()]
  if slug in ('menv2','v2'):
   body=lines[len(lines)-lines[::-1].index('Event'):lines.index('Call us' if slug=='menv2' else 'Compare Products')]
  else:
   body=lines[lines.index('Make Appointment')+1:lines.index('Telegram')]
  if slug!='home' and body[-1].startswith('At our clinic, we believe'):body.pop()
  if kind=='post':
   body=[s for s in body if not s.startswith(('PrevPrevious','Next'))]
  if slug=='testosterone':body=[s for s in body if s!='Add Your Heading Text Here']
  # Hand off transactional forms to WordPress. Keep their service choices.
  if slug=='ujiandarah':del body[body.index('First Name'):body.index('Submit Form')+1]
  if slug=='foodintolerancetest':
   del body[body.index('First Name'):body.index('Food Intoleerance')]
   del body[body.index('Coupon'):]
  if slug=='shop':del body[2:8]
  if kind=='product':body.remove(body[0]+' quantity')
  if slug in ['v2','homepage']:body=[s for s in body if s not in ('Previous','Next')]
  body=[re.sub('[\ue000-\uf8ff]+','★★★★★',s) for s in body if not re.fullmatch('00(Days|Hours|Minutes|Seconds)',s)]
  pages[slug]=dict(url=url,kind=kind,lines=body)
assert 'home' in pages and len(pages)==72
Path('clinic-copy.json').write_text(json.dumps(pages,ensure_ascii=False,indent=2)+'\n')
