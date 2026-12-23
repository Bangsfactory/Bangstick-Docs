import fs from 'node:fs';
import assert from 'node:assert/strict';
import path from 'node:path';
import { base, live } from './paths.mjs';
import { entries, read } from './catalog.mjs';

const files=new Set(fs.readdirSync('dist',{recursive:true}).map(f=>f.replaceAll('\\','/')));
const errors=new Set();
let pages=0, refs=0;
for(const file of files) {
  if(!file.endsWith('.html'))continue;
  pages++;
  const html=fs.readFileSync(path.join('dist',file),'utf8');
  if ((html.match(/<h1\b/g)||[]).length!==1) errors.add('Heading '+file);
  if(!html.includes('lang="'+(file.startsWith('ko/')?'ko':'en')+'"'))errors.add('Locale '+file);
  if(!html.includes('rel="canonical"'))errors.add('Canonical '+file);
  for(const [,target] of html.matchAll(/(?:href|src)="([^"]+)"/g)){
    if(!target.startsWith('/')||target.startsWith('//'))continue;
    const route=decodeURIComponent(target.split(/[?#]/)[0]);
    if (!route.startsWith(base+'/')) {errors.add('Base '+target); continue;}
    const relative=route.slice(base.length+1)+(route.endsWith('/')?'index.html':'');
    if(!files.has(relative))errors.add('Missing '+target+' from '+file);
    refs++;
  }
}
for(const e of entries)for(const locale of ['','ko/'])assert(files.has(locale+'commands/'+e.id+'/index.html'),e.id);
for(const f of ['llms.txt','pagefind/pagefind.js','capabilities.json','skills/bangstick/SKILL.md','sitemap-index.xml'])assert(files.has(f),f);
for(const [,href] of read('dist/llms.txt').matchAll(/\]\((.+?)\)/g))assert(href.startsWith(live+'/') && files.has(href.slice(live.length+1)),href);
assert.equal(errors.size,0,Array.from(errors).slice(0,15).join('\n'));
console.log('Checked',pages,'HTML pages and',refs,'local links and assets.');
