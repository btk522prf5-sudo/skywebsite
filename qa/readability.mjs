import {chromium} from 'playwright';
import {readFileSync,readdirSync} from 'node:fs';
import assert from 'node:assert/strict';
const browser=await chromium.launch({executablePath:process.env.CHROMIUM_PATH||'/usr/bin/chromium',args:['--disable-webgl']});
const files=readdirSync('public',{recursive:true}).filter(f=>f.endsWith('.html')&&!f.startsWith('_'));
try{
 const page=await browser.newPage({reducedMotion:'reduce'});
 await page.route('**/*',route=>{
   const path=new URL(route.request().url()).pathname;
   if(!path.endsWith('.html')&&!path.endsWith('.css')&&!path.endsWith('.woff2')&&!path.endsWith('.svg'))return route.abort();
   return route.fulfill({path:'public'+path});
 });
 const issues=[];
 for(const width of [320,820,1440]){
  await page.setViewportSize({width,height:850});
  for(const file of files){
   await page.goto('https://clinic.test/'+file);
   const errors=await page.evaluate(()=>{
    document.querySelectorAll('details').forEach(d=>d.open=true);
    const over=[...document.querySelectorAll('main h1,main h2,main h3,main p,main summary,main li,main a')].filter(e=>e.clientWidth && e.scrollWidth>e.clientWidth+4).map(e=>e.outerHTML.slice(0,60));
    if(document.documentElement.scrollWidth>innerWidth+1)over.push('page overflow');
    return over;
   });
   if(errors.length)issues.push([file,width,errors.slice(0,3)]);
   if(width!==820&&['shop.html','index.html'].includes(file)){
    const target=file==='shop.html'?'#cardiberry':'#directory';
    await page.locator(target).evaluate(e=>e.scrollIntoView({behavior:'instant'}));
    await page.screenshot({path:'/tmp/reading-'+file+width+'.png'});
   }
  }
  console.log(width,files.length,'pages checked');
 }
 console.log(issues.length,'issues',JSON.stringify(issues).slice(0,1800));
 assert.equal(issues.length,0);
}finally{await browser.close()}
