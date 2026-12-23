import assert from 'node:assert/strict';
import fs from 'node:fs';
import path from 'node:path';
import { execFileSync } from 'node:child_process';
import { read, load, apps, shell, entries, help, summary, guides } from './catalog.mjs';

const names=new Set(entries.map(e=>e.name));
const registry = new Set([...apps.map(a=>a.id), ...shell.map(s=>s.name)]);
assert.equal(registry.size, apps.length+shell.length);
assert.equal(new Set(entries.map(e=>e.id)).size,entries.length);
assert.equal(load('capabilities.json').commands.length,entries.length);
assert.deepEqual(apps.map(x=>x.id).sort(),Object.keys(load('data/registry.json')).sort());
const sorted=[...entries].sort((a,b)=>b.name.length-a.name.length);
const files=dir=>fs.readdirSync(dir,{recursive:true}).filter(f=>f.endsWith('.md')).sort();
assert.deepEqual(files('docs/en'),files('docs/ko'));
assert.deepEqual(files('docs/en/guides'),Object.keys(guides).map(s=>s+'.md').sort());
const banned = /(?:[A-Z]:[\\/]File[\\/]agitree|[A-Z]:[\\/]Users[\\/]|\/home\/(?:agent|bangs)\/|[A-Z]:[\\/][^ ]+AppData|(?:gh[pousr]_|github_pat_|sk-proj-)[\w-]{12,}|-----BEGIN \w+ PRIVATE KEY-----|saved page action|bangsfactory\.testgame|app-hub-r2-qa|install-recovery-|rc-flow-test-|search-delete-test-)/i;
const links = new Map();
let count=0;
for (const file of ['README.md',...['docs','skills','reference'].flatMap(d=>files(d).map(f=>d+'/'+f)), 'capabilities.json','llms.txt','data/help.json','data/apps.tsv','data/registry.json']) {
  const body=read(file);
  assert(!banned.test(body),'Private data or fixture in '+file);
  if(!file.endsWith('.md'))continue;
  const plain=body.replace(/```[\s\S]*?```/g,'');
  for(const [,href] of plain.matchAll(/\]\(([^)\s]+)\)/g)){
    if (/^(?:https?:|mailto:|#)/.test(href)) continue;
    const [rel,frag]=href.split('#');
    const dest=path.normalize(path.join(path.dirname(file),rel));
    assert(fs.existsSync(dest),'Missing link '+file+' -> '+dest);
    if (frag && href.includes('reference/')){
      if(!links.has(dest))links.set(dest,new Set([...read(dest).matchAll(/^## (bangs .+)$/gm)].map(m=>m[1].replaceAll(' ','-'))));
      assert(links.get(dest).has(frag),'Missing anchor '+href);
    }
  }
  if(!file.replaceAll('\\','/').includes('/guides/'))continue;
  for(const [,block] of body.matchAll(/```bash\n([\s\S]*?)```/g)){
    for(const cmd of block.trim().split('\n')){
      const e=sorted.find(e=>cmd===e.cmd || cmd.startsWith(e.cmd+' '));
      assert(e,'Unknown command '+cmd);
      for(const [flag] of cmd.matchAll(/--[\w-]+/g)) assert(e.raw.includes(flag),'Unknown flag '+flag+' in '+cmd);
      for(const [flag] of e.usage.replace(/\[[^\]]*\]/g,'').matchAll(/--[\w-]+/g))assert(cmd.includes(flag),'Required argument '+flag+' missing from '+cmd);
      count++;
    }
  }
}
for(const e of entries) {
  assert(registry.has(e.app));
  assert(e.raw.startsWith('Usage: '+e.cmd));
  assert(!/error executing|not a valid command|\[output truncated\]/i.test(e.raw));
  assert(read(e.page).includes('## '+e.cmd+'\n'));
  assert(fs.existsSync('public/md/commands/'+e.id+'.md'));
  if(e.category==='app') assert(['read','write','write; approval','destructive'].includes(e.access));
}
for(const [query,expected] of [['자막 싱크','studio media subtitle shift'],['studio pdf search','studio pdf search'],['media export status','studio media export status']]){
  const hits=JSON.parse(execFileSync(process.execPath,['scripts/lookup.mjs',query],{encoding:'utf8'}));
  assert(hits.some(row=>row.command==='bangs '+expected),query);
}
console.log('Catalog checks passed',summary,'guide commands',count);
