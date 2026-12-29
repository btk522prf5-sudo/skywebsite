import {readFileSync,writeFileSync,readdirSync} from 'node:fs';
import {copy,assessments,otherServices,articles} from '../content.mjs';
import assert from 'node:assert/strict';
const norm=text=>text.replaceAll(/\s+/g,' ').trim();
const visible=html=>norm(html.split('<main id="main">')[1].split('</main>')[0].replace(/<[^>]+>/g,' ').replaceAll('&gt;','>').replaceAll('&lt;','<').replaceAll('&quot;','"').replaceAll('&amp;','&'));
const routes=Object.fromEntries(readdirSync('public',{recursive:true}).filter(k=>k.endsWith('.html')&&!k.startsWith('_')).map(k=>[k.slice(0,-5),visible(readFileSync('public/'+k,'utf8'))]));
const routesFor={
 home:'index',homepage:'index consultations',v2:'index longevity about-sky mens-health',menv2:'mens-health',testosterone:'mens-health',
 'about-us':'about-sky','health-and-wellness-for-men':'mens-health','health-and-wellness-for-woman':'womens-health',
 'psychology-and-mental-health-consultation':'mental-health','your-body':'treatments','front-page':'about-sky',
 ujiandarah:'blood-screening',foodintolerancetest:'gut-health'
};
const report=['# Clinic copy check','','Each row compares the original text with the body of the listed page or pages, including expandable sections. Repeated blocks are matched once. Whitespace and icon-font stars are normalised. Navigation, footer, controls, empty template headings and payment or registration fields are outside this comparison.','','| Source | Redesign | Matched text blocks |','|---|---|---|'];
let missing=0,total=0;
for(const [key,{kind,url,lines}] of Object.entries(copy)){
 const names=kind==='post'?['articles/'+key]:kind==='product'?['shop']:(routesFor[key]|| (key in routes?key:'events')).split(' ');
 const rows=[...new Set(lines)];
 const unmatched=rows.filter(row=>!names.some(k=>routes[k].includes(norm(row))));
 if(unmatched.length)console.error(key,unmatched.map(s=>s.slice(0,110)));
 missing+=unmatched.length;total+=rows.length;
 report.push(`| [${key}](${url}) | ${names.map(n=>n==='index'?'/':'/'+n).join(', ')} | ${rows.length-unmatched.length}/${rows.length} |`);
}
assert.equal(articles.length,42);
assert.equal(Object.keys(copy).length,72);
for(const service of [...assessments,...otherServices]){
 for(const value of [service.name,service.tagline,service.description]){
  assert(Object.values(copy).some(x=>x.lines.join(' ').includes(value)),value);
 }
}
console.log(total,'original text blocks,',missing,'unmatched');
if(process.argv.includes('--report'))writeFileSync('COPY-CHECK.md',report.join('\n')+'\n');
assert.equal(missing,0);
