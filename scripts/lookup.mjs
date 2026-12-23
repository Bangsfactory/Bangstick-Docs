import fs from 'node:fs';
const input = process.argv.slice(2);
const exact = input.includes('--exact');
const query = input.filter(arg=>arg!=='--exact').join(' ').toLowerCase().trim();
if(!query) {
  console.error('Usage: node scripts/lookup.mjs [--exact] <command or keywords>');
  process.exit(2);
}
const db = JSON.parse(fs.readFileSync(new URL('../capabilities.json',import.meta.url)));
const words = query.split(/\s+/);
const matches = db.commands.flatMap(c=>{
  const path = c.command.toLowerCase();
  const isExact = [path,path.slice(6)].includes(query);
  const all = (path+' '+c.keywords+' '+c.summary).toLowerCase();
  if (!isExact && (exact || !words.every(w=>all.includes(w)))) return [];
  const score = isExact ? 1000 : words.reduce((n,w)=>n+(path.split(' ').includes(w)?8:path.includes(w)?4:1),0);
  return [{score,c}];
}).sort((a,b)=>b.score-a.score||a.c.command.length-b.c.command.length);
console.log(JSON.stringify(matches.slice(0,exact?1:8).map(x=>x.c),null,2));
if(!matches.length)process.exitCode=1;
