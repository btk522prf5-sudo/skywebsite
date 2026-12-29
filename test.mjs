import {readdirSync,readFileSync,existsSync} from 'node:fs';
import {strict as assert} from 'node:assert';
import {createServer} from 'node:http';
import {join,extname} from 'node:path';
import {createRequire} from 'node:module';
const retired=JSON.parse(readFileSync('vercel.json','utf8')).redirects;
for(const {source,destination} of retired){
 assert(existsSync(destination.slice(1)+'.html'),'missing redirect destination '+destination);
 assert(!existsSync('public'+source+'.html'),'obsolete static file '+source);
}
const pages=readdirSync('public',{recursive:true}).filter(f=>f.endsWith('.html')&&!f.startsWith('_')).map(f=>'public/'+f);
for(const file of pages){
 const html=readFileSync(file,'utf8');
 for(const {source} of retired)assert(!html.includes(source),file+' links to retired route');
 const people=Array.from(html.matchAll(/<option>(Dr [^<]+)<\/option>/g),m=>m[1]);
 assert.deepEqual(people,['Dr Roland Victor','Dr Shashi Kumar'],file+' doctor list');
 const store=Array.from(html.matchAll(/href="https:\/\/skyclinic\.com\.my\/product\/([^/]+)\/"/g),m=>m[1]);
 if(html.includes('id="store-products"'))assert.deepEqual(store.sort(),['andro-plus','cardiberry','ecosenna','nattogutt','somaplus']);
 assert.equal((html.match(/<h1\b/g)||[]).length,1,file+' single h1');
 const ids=[...html.matchAll(/\bid="([^"]+)"/g)].map(m=>m[1]);assert.equal(ids.length,new Set(ids).size,file+' duplicate ids');
 for(const m of html.matchAll(/(?:href|src)="([^"]+)"/g)){const href=m[1];if(href.startsWith('#'))assert(ids.includes(href.slice(1)),file+' anchor '+href);if(href.startsWith('/')&&!href.startsWith('//')){const path=href.split(/[?#]/)[0].slice(1)||'index.html';assert(existsSync(path)||existsSync('public/'+path+'.html'),file+' missing '+path)}}
 const schema=html.match(/<script type="application\/ld\+json">([^<]+)<\/script>/);assert(schema,file+' schema');JSON.parse(schema[1]);
 assert(html.includes('meta name="description"'));assert(html.includes('name="robots" content="noindex,follow"'));
 for(const x of html.matchAll(/data-topic="([^"]+)"/g))assert(html.includes('<option>'+x[1]+'</option>'),file+' invalid booking topic '+x[1]);
}
const home=readFileSync('index.html','utf8');
assert(home.includes('data-layout="home"')&&home.includes('data-sky-hero')&&home.includes('sky.bundle.js'),'flow hero');
assert.equal((home.match(/data-story-chapter=/g)||[]).length,3,'three assessment chapters');
assert.equal((home.match(/data-story-image=/g)||[]).length,3,'three assessment visuals');
assert(home.includes('story-inline-photo'),'inline photo fallback');
assert(home.indexOf('id="assessments"')<home.indexOf('id="treatments"'));
assert(readFileSync('medical-consultation.html','utf8').includes('data-layout="functional"'),'functional flow');
console.log('Static validation: '+pages.length+' pages passed.');
const require=createRequire(import.meta.url);let chromium;
try{({chromium}=require('playwright'))}catch{console.log('Browser checks skipped: install Playwright for local testing.');process.exit(0)}
const chromePath=process.env.CHROMIUM_PATH||chromium.executablePath();
if(!existsSync(chromePath)){console.log('Browser checks skipped: Chromium executable not installed; set CHROMIUM_PATH or install Playwright Chromium.');process.exit(0)}
const mimes={'.jpg':'image/jpeg','.woff2':'font/woff2','.mp4':'video/mp4','.webm':'video/webm','.html':'text/html','.css':'text/css','.js':'text/javascript','.webp':'image/webp','.svg':'image/svg+xml','.xml':'application/xml'};
const server=createServer((req,res)=>{let path=decodeURIComponent(new URL(req.url,'http://localhost').pathname).slice(1)||'index.html';if(!extname(path))path+='.html';if(path.includes('..')||!existsSync(path)){res.writeHead(404);res.end();return}res.setHeader('Content-Type',mimes[extname(path)]||'text/plain');res.end(readFileSync(path))});
await new Promise(r=>server.listen(0,'127.0.0.1',r));const base='http://127.0.0.1:'+server.address().port;
let browser;
try{
 browser=await chromium.launch({headless:true,executablePath:chromePath,args:['--no-sandbox']});
 for(const width of [1440,900,390,320]){
  const context=await browser.newContext({viewport:{width,height:900},reducedMotion:'reduce'});
  const page=await context.newPage();const errors=[];page.on('pageerror',e=>errors.push(e.message));
  for(const route of ['/', '/medical-consultation','/health-assessments','/iv-therapy','/longevity','/our-doctors','/consultations']){
   await page.goto(base+route+'?utm_source=test&gclid=abc');await page.waitForLoadState('load');
   assert(await page.evaluate(()=>document.documentElement.scrollWidth<=innerWidth+1),'horizontal overflow '+route+' @ '+width);
   await page.evaluate(async()=>{for(const i of document.images){i.loading='eager'}await Promise.all([...document.images].map(i=>i.decode().catch(()=>{})))});
   const broken=await page.evaluate(()=>[...document.images].filter(i=>!i.naturalWidth).map(i=>i.src));assert(!broken.length,'broken images '+broken.join(', '));
   assert.equal(await page.locator('h1').count(),1);
   if((width===1440||width===390)&&['/','/medical-consultation'].includes(route)){await page.screenshot({path:'/tmp/sky-'+(route==='/'?'home':'consult')+'-'+width+'.png',fullPage:false});}
  }
  await page.goto(base+'/?utm_source=test&gclid=abc');
  await page.getByRole('link',{name:'Learn More',exact:true}).first().click();
  assert(page.url().includes('/medical-consultation?'));assert(page.url().includes('utm_source=test'));
  await page.locator('.hero button[data-book]').click();
  assert.equal(await page.locator('#topic').inputValue(),'General consultation');
  assert(await page.locator('#booking-dialog').isVisible());
  await page.getByRole('button',{name:'Close booking'}).click();
  assert(!(await page.locator('#booking-dialog').isVisible()));
  await page.locator('#faq summary').first().click();assert(await page.locator('#faq details').first().getAttribute('open')!==null);
  if(width<=900){await page.locator('.menu-toggle').click();assert(await page.locator('#primary-nav').isVisible());await page.locator('#primary-nav a').first().click();assert(page.url().includes('/consultations'));if(width<=680)assert(await page.locator('.mobile-book').isVisible());}
  assert(!errors.length,errors.join('; '));await context.close();console.log('Browser tests passed at '+width+'px.');
 }
}catch(e){console.error(e);process.exitCode=1}finally{if(browser)await browser.close();server.close()}
