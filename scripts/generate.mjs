import fs from 'node:fs';
import path from 'node:path';
import { apps, shell, stamp, guides, related, entries, byApp, summary, read } from './catalog.mjs';
import { base, langPath, raw, live, repo, q, code, fence } from './paths.mjs';
const write=(file,data)=>{
  fs.mkdirSync(path.dirname(file),{recursive:true});
  fs.writeFileSync(file,data.trim()+'\n');
};
const esc = s => s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;').replaceAll('|','&#124;').replaceAll('`',"'").replaceAll('[','&#91;').replaceAll(']','&#93;');
const short = (s,n=180)=> s.length>n ? s.slice(0,n-1).replace(/ \S*$/,'')+'…' : s;
const rows = (heads,items) => '\n\n| '+heads.join(' | ')+' |\n| '+heads.map(()=>'---').join(' | ')+' |\n'+items.map(row=>'| '+row.join(' | ')+' |').join('\n')+'\n\n';
const link = (text,target)=>'['+text+']('+target+')';
const heading=s=>'\n\n## '+s+'\n\n';
const documentPage=(p,title,description,body,extras='')=>{
  const fm = '---\ntitle: '+q(title)+'\ndescription: '+q(short(description,180))+'\n'+extras+'---\n\n';
  write('src/content/docs/'+p+'.md',fm+body);
};
const titleOf = file => read(file).split('\n')[0].slice(2);
const groupLabel={core:['Workspace','작업 공간'],files:['Files and viewers','파일 및 뷰어'],connection:['Connected services','외부 서비스'],extra:['Optional games','선택 설치 게임']};
const accessLabels={'read':'읽기','write':'변경','write; approval':'승인 후 변경','destructive':'중요 변경','unspecified':'도움말 확인'};
const commands=entries.map(e=>({
  command:e.cmd,scope:e.app,kind:e.category,access:e.access,usage:e.usage,summary:e.desc,keywords:e.keywords,
  reference:e.page+'#'+e.fragment,markdown:'md/commands/'+e.id+'.md'
}));
const index={schemaVersion:1,snapshot:stamp,source:'Windows · connected help catalog',...summary,
  applications:apps.map(a=>({id:a.id,title:a.title,version:a.version,group:a.group,commands:byApp(a.id).length,docs:'docs/en/apps/'+a.id+'.md',ko:'docs/ko/apps/'+a.id+'.md'})),commands};
write('capabilities.json',JSON.stringify(index,null,1));
fs.copyFileSync('capabilities.json','public/capabilities.json');
const githubIndex=['# Bangstick','', '> Windows workspace for AI agents, apps and local files. Start with the relevant guide. A connected Bangstick shell is needed to execute commands.','','## Start'];
const mdIndex=['# Bangstick','','> English and Korean documentation. Match the installed version and check permissions before writing.','','## Start'];
for(const file of ['en/start','ko/start','en/agents','ko/agents','en/apps','ko/apps','en/commands','ko/commands','en/developers','ko/developers', ...Object.keys(guides).map(s=>'en/guides/'+s)]){
  if(file.endsWith('/apps') || file.endsWith('/commands')) continue;
  const src='docs/'+file+'.md';
  githubIndex.push('- '+link(titleOf(src),raw+src));
  mdIndex.push('- '+link(titleOf(src),live+'/md/'+file.replace(/^en\//,'')+'.md'));
}
for (const [list,root] of [[githubIndex,raw],[mdIndex,live+'/']]){
  list.push('- '+link('Command index (JSON)',root+'capabilities.json'),'- '+link('Agent instructions',root+'skills/bangstick/SKILL.md'),'','## App guides');
  for(const a of apps) list.push('- '+link(a.title,root+(list===githubIndex?'docs/en/':'md/')+'apps/'+a.id+'.md')+' — '+short(a.en,110));
  list.push('', '## Shell');
  for(const a of shell) list.push('- '+link('bangs '+a.name,root+(list===githubIndex?'docs/en/':'md/')+'shell/'+a.name+'.md')+' — '+short(a.en,100));
}
write('llms.txt',githubIndex.join('\n'));
write('public/llms.txt',mdIndex.join('\n'));
fs.cpSync('skills','public/skills',{recursive:true});
const refMap=new Map();
for(const name of new Set(entries.map(e=>e.page))){
  const set=entries.filter(e=>e.page===name);
  let body='# '+path.basename(name,'.md')+' · Bangstick CLI\n\n[All commands](../docs/en/commands.md) · [한국어](../docs/ko/commands.md)\n\n';
  body+='The blocks below describe syntax. Replace placeholders and check the installed help before running a command.\n';
  for(const e of set) {
    refMap.set(e.page+'#'+e.fragment,'commands/'+e.id);
    body+=heading(e.cmd)+fence(e.raw,'text');
  }
  write(name,body.replace(/[ \t]+$/gm,''));
}
const files=new Map();
const clip = s=>s.split('\n').find(t=>t.length>18 && !/^(#|>|!|\||`)/.test(t)) || '';
for(const lang of ['en','ko']){
  const ko=lang==='ko';
  const t=(en,kr)=>ko?kr:en;
  const root='docs/'+lang;
  const listLinks=(id,level)=>related(id).map(s=>link(titleOf(root+'/guides/'+s+'.md'),level+'guides/'+s+'.md')).join(' · ');
  const access=e=>ko?accessLabels[e.access]||e.access:e.access==='unspecified'?'See help':e.access;
  let all='# '+t('Browse apps','앱별 사용법')+'\n\n'+t('Pick a task or app. The versions below come from the inspected Windows installation. Connections and optional apps vary by installation.','작업과 앱을 선택하세요. 버전은 확인한 Windows 설치 환경 기준입니다. 연결 서비스와 선택 앱은 설치 환경마다 다릅니다.');
  for(const [group,labels] of Object.entries(groupLabel)){
    all+=heading(labels[+ko])+rows([t('App','앱'),t('Start here','첫 작업')],apps.filter(a=>a.group===group).map(a=>[link(a.title,'apps/'+a.id+'.md'),esc(a[lang].split('. ')[0])]));
  }
  write(root+'/apps.md',all);
  const list = (items,level) => {
    if(!items.length) return '';
    const groups = Map.groupBy(items, e=>items.length<=25 ? '' : e.name.split(' ').slice(0,e.app==='studio'?3:2).join(' '));
    return [...groups].map(([tag,es])=>(tag?'\n\n### '+tag+'\n':'')+rows([t('Command','명령'),t('Access','권한'),t('Purpose','기능 원문')],es.map(e=>[link(code(e.name),level+e.page+'#'+e.fragment),access(e),esc(short(e.desc,130))]))).join('');
  };
  for (const a of apps) {
    const appCmd = byApp(a.id);
    let body='# '+a.title+'\n\n'+a[lang]+'\n\n> '+a['prompt_'+lang];
    body+=heading(t('Find it','앱 찾기'))+groupLabel[a.group][+ko]+' · '+code(a.id)+' · '+code(a.version)+'\n\n';
    body+=t('Check the installed app and its available functions.','설치된 앱과 현재 지원하는 명령을 확인하세요.')+fence('bangs '+a.id+' --help'+(a.open?'\n'+a.open:''));
    if(a.group==='connection') body+=t('Check the signed-in account and permitted scope before accessing data. Discover commands again after connecting.','자료를 읽기 전에 로그인 계정과 접근 범위를 확인하세요. 연결을 마치고 사용 가능한 명령을 다시 확인하세요.')+'\n\n';
    if(!appCmd.length) body+=t('This snapshot reports no dedicated app functions. Use the app UI or the related shell tools listed here. For UI actions, select the correct target from `bangs ps` and inspect that target.','이 환경에서 앱 전용 함수는 확인되지 않았습니다. 앱 화면이나 아래 공통 명령을 이용하세요. 화면 조작은 `bangs ps`로 대상을 찾고 해당 창을 검사한 뒤 진행하세요.')+'\n\n';
    if(a.id==='studio') body+=t('For text, code and rich text, open a copy and check the active tab before saving. Choose Open inside the editor, select a file and check the resulting name. After cancellation, verify the original document and unsaved state. Use DOCX commands only with a DOCX tab.','텍스트·코드·서식 문서는 사본으로 열어 두세요. 편집기의 열기에서 파일을 선택한 뒤 탭 이름을 확인하세요. 취소한 뒤에는 기존 문서와 미저장 내용이 유지됐는지 확인하세요. DOCX 명령은 DOCX 탭에서 사용하세요.')+'\n\n';
    if (related(a.id).length) body+=heading(t('Try a workflow','작업 따라 하기'))+listLinks(a.id,'../');
    body+=heading(t('Related shell tools','관련 공통 명령'))+a.related.split(' ').map(s=>link(code('bangs '+s),'../shell/'+s+'.md')).join(' · ');
    if(appCmd.length) body+=heading(t('Command reference','명령어 상세')+' · '+appCmd.length)+list(appCmd,'../../../');
    write(root+'/apps/'+a.id+'.md',body);
  }
  let cmd='# '+t('Command finder','명령어 찾기')+'\n\n'+t('Use a command link to see the exact syntax, options and constraints. Shell groups include subcommands. An unspecified access level requires inspection before execution.','명령 링크에서 구문·옵션·제약을 확인하세요. 공통 명령에는 하위 메뉴가 포함됩니다. 권한 표기가 없으면 실행 전에 효과를 확인하세요.');
  cmd+=heading(t('App commands','앱 전용 명령'))+rows([t('App','앱'),t('Entries','명령 수')],apps.filter(a=>byApp(a.id).length).map(a=>[link(a.title,'apps/'+a.id+'.md'),byApp(a.id).length]));
  cmd+=heading(t('Shell tools','공통 명령'))+rows([t('Topic','분류'),t('Purpose','기능')],shell.map(a=>[link(code('bangs '+a.name),'shell/'+a.name+'.md'),a[lang]]));
  write(root+'/commands.md',cmd);
  for(const a of shell){
    const matches=byApp(a.name);
    let body='# bangs '+a.name+'\n\n'+a[lang]+fence('bangs '+a.name+' --help');
    if(related(a.name).length)body+=listLinks(a.name,'../');
    body+=heading(t('Reference','명령어 상세'))+list(matches,'../../../');
    write(root+'/shell/'+a.name+'.md',body);
  }
  for(const rel of fs.readdirSync(root,{recursive:true}).filter(p=>p.endsWith('.md'))){
    const src=root+'/'+rel.replaceAll('\\','/');
    const page=(ko?'ko/':'')+rel.replaceAll('\\','/').slice(0,-3);
    files.set(src,page);
  }
}
const mdpath=(p)=>live+'/md/'+p+'.md';
const pathTo=(p,plain)=>plain?mdpath(p):base+'/'+p+'/';
for(const [file,p] of files){
  const src=read(file);
  const title=titleOf(file);
  const source=src.slice(src.indexOf('\n')+1).trim();
  const render=plain=>source.replace(/\]\(([^)\s]+\.md(?:#[^)\s]*)?)\)/g,(m,href)=>{
    if(href.includes('://'))return m;
    const target=path.posix.normalize(path.posix.join(path.posix.dirname(file),href));
    const route=refMap.get(target) || files.get(target);
    if(route)return ']('+pathTo(route,plain)+')';
    if(fs.existsSync(target))return ']('+repo+'/blob/main/'+target+')';
    throw Error('Missing reference: '+file+' → '+target);
  });
  documentPage(p,title,clip(source)||title,render(false));
  write('public/md/'+p+'.md','# '+title+'\n\n'+render(true));
}
for (const e of entries){
  const slug='commands/'+e.id;
  const owner=(e.category==='app'?'apps/':'shell/')+e.app;
  const safe = esc(e.desc);
  write('public/md/'+slug+'.md','# '+e.cmd+'\n\n'+link('Parent topic',mdpath(owner))+fence(e.raw,'text'));
  for (const ko of [false,true]){
    const t=(a,b)=>ko?b:a;
    const root=ko?'ko/':'';
    const level=e.access==='unspecified'?t('Check before running','실행 전 확인'):t(e.access,accessLabels[e.access] || e.access);
    const context=ko?e.keywords:short(e.desc);
    let body=link('← '+e.app,langPath(ko,owner))+' · **'+level+'**\n\n'+(ko?esc(context)+'\n\n':'')+safe;
    const tips=related(e.name);
    if (tips.length)body+='\n\n'+tips.map(g=>link(titleOf('docs/'+t('en','ko')+'/guides/'+g+'.md'),langPath(ko,'guides/'+g))).join(' · ');
    if(['write','destructive','write; approval'].includes(e.access)){
      body+='\n\n> '+t('Confirm the target and affected data. After a timeout, check the result before retrying.','대상과 변경 범위를 확인하세요. 응답이 끊겼을 때는 실제 변경 여부부터 확인하세요.');
    }
    if(e.usage.includes('--target'))body+='\n\n'+t('Use the current window ID from `bangs ps` as TARGET.','`bangs ps`에서 확인한 현재 창 ID를 TARGET에 넣으세요.');
    body+=heading(t('Installed help','명령 구문과 옵션 원문'))+fence(e.raw,'text');
    body+=link('Markdown',base+'/md/'+slug+'.md')+' · '+link('GitHub',repo+'/blob/main/'+e.page+'#'+e.fragment);
    documentPage(root+slug,e.cmd,(ko?context+' · ':'')+e.desc,body,'tableOfContents: false\n');
  }
}
for(const ko of [false,true]){
  const t=(a,b)=>ko?b:a;
  const url=p=>langPath(ko,p);
  const scope=ko?'ko/':'';
  const cards=[
    ['guides/subtitles','01  /  Studio Media',t('Fix captions that play too early. Check the shift before you export.','먼저 뜨는 자막을 맞추고 내보내기 전에 결과를 확인하세요.')],
    ['guides/spreadsheet','02  /  Spreadsheet',t('Check a total, write one formula and export just the active sheet.','합계를 검산하고 수식을 한 칸에 넣어 시트를 내보내세요.')],
    ['guides/workflow','03  /  Workflow Studio',t('Check inputs and local models before starting a generation.','생성하기 전에 워크플로 입력과 로컬 모델을 확인하세요.')],
    ['guides/pdf','04  /  PDF',t('Find a clause and cite a page from the original document.','문서에서 필요한 조항과 근거 페이지를 찾으세요.')],
    ['guides/paint','05  /  Paint',t('Resize every layer and keep a separate PNG preview.','모든 레이어를 축소하고 PNG 사본을 만드세요.')],
    ['guides/3d','06  /  3D',t('Inspect a model, materials and animations before a GLB export.','GLB 내보내기 전에 모델, 재질, 애니메이션을 점검하세요.')]
  ];
  const title=t('Bangstick documentation','Bangstick 사용 가이드');
  const home=`<section class="bs-top">
<div><div class="bs-kicker">Bangstick &nbsp; / &nbsp; Agent Desktop</div>
<div class="bs-title">${t('What do you want to make?', '어떤 작업을 해 볼까요?')}</div>
<p>${t('Explore '+apps.length+' apps, follow a walkthrough, or give your agent an exact command and a way to check the result.','앱 '+apps.length+'개의 사용법과 실전 예제를 살펴보세요. 에이전트가 실행할 명령과 결과 확인 방법도 함께 볼 수 있습니다.')}</p>
<a class="bs-cta" href="${url('start')}">${t('Get started','처음 시작하기')} →</a><a href="${url('agents')}">${t('For agents','에이전트용 안내')}</a>
</div>
<div class="bs-demo">
<strong>STUDIO &nbsp; / &nbsp; MEDIA</strong>
<p>${t('“Move the subtitles half a second later.”','“자막을 반 초만 늦춰 줘.”')}</p>
<samp>bangs studio media subtitle shift<br/> &nbsp; --target TARGET --seconds 0.5</samp>
<small>${t('Example cue · 00:12.000 → 00:12.500','자막 예시 · 00:12.000 → 00:12.500')}</small>
</div>
</section>

<div class="bs-grid">
${cards.map(([p,label,msg])=>'<a href="'+url(p)+'"><b>'+label+'</b><span>'+msg+'</span></a>').join('\n')}
</div>

${link(t('All apps','전체 앱'),url('apps'))} · ${link(t('Command finder','명령어 찾기'),url('commands'))} · ${link('llms.txt',base+'/llms.txt')} · ${link('JSON',base+'/capabilities.json')} · ${link(t('Download Bangstick','Bangstick 다운로드'),'https://bangstick.space/')}`;
  documentPage(scope+'index',title,t('Use Bangstick with practical guides, CLI examples and searchable documentation.','Bangstick 앱 사용법, 작업 예제와 에이전트 명령을 검색하세요.'),home,'template: splash\n');
}
console.log('Generated',summary,'and',files.size,'guide pages.');
