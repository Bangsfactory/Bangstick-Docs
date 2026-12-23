import fs from 'node:fs';
import { key } from './paths.mjs';

export const read = path => fs.readFileSync(path, 'utf8').trim();
export const load = path => JSON.parse(read(path));
const rows = path => {
  const [fields, ...lines] = read(path).split(/\r?\n/).map(row => row.split('\t'));
  return lines.map(row => {
    if (row.length !== fields.length) throw Error('Check ' + path + ' ' + row[0]);
    return Object.fromEntries(fields.map((f,i)=>[f,row[i]]));
  });
};
const registry = load('data/registry.json');
export const apps = rows('data/apps.tsv').map(app => ({ ...app, ...registry[app.id] }));
export const shell = rows('data/shell.tsv');
export const stamp = '2026-12-23';
export const help = load('data/help.json');
export const guides = {
  subtitles:['studio media subtitle'], export:['studio media export'], paint:['studio paint'],
  pdf:['studio pdf'], docx:['studio docx'], spreadsheet:['studio spreadsheet'],
  workflow:['workflow','model','generate','workflow-studio'], record:['record','screen-recorder'],
  browser:['browser','inspect','act'], game:['game'], '3d':['3d']
};
export const related = id => Object.keys(guides).filter(g => guides[g].some(t => t===id || t.startsWith(id+' ') || id.startsWith(t+' ')));
const koTerms = {
  'studio media subtitle':'자막 싱크 시간 SRT VTT', 'studio media clip':'영상 클립 타임라인 편집',
  'studio media track':'트랙 편집', 'studio media export':'영상 내보내기 렌더링 MP4',
  'studio media audio':'오디오 음향 편집', 'studio media':'영상 미디어 프로젝트',
  'studio paint ai':'사진 보정 AI', 'studio paint layer':'레이어 편집', 'studio paint sprite':'스프라이트 프레임',
  'studio paint':'이미지 그림 편집', 'studio spreadsheet':'엑셀 시트 셀 수식 표',
  'studio docx':'워드 문서 본문', 'studio pdf':'PDF 검색 문서', 'studio diagnostics':'진단',
  '3d animation':'3D 애니메이션', '3d mesh':'메시 변형', '3d material':'재질 셰이더',
  '3d':'3D 모델', game:'게임 제작', browser:'브라우저 탭', github:'깃허브', microsoft:'메일 일정 연락처',
  'aether-titans':'게임 진행', 'workflow':'워크플로 생성 노드', 'record':'화면 녹화 녹음', 'model':'모델 설치 설정'
};
const refName = name => {
  const [app,section,sub] = name.split(' ');
  if (app === 'studio') return [app,section, section==='paint' && ['ai','sprite','layer'].includes(sub) ? sub : null].filter(Boolean).join('-');
  if (app === '3d') return ['mesh','animation','sdf','shape','object','material'].includes(section) ? '3d-'+section : '3d';
  return app;
};
export const entries = Object.entries(help).map(([name,raw]) => {
  const app=name.split(' ')[0];
  const isApp=Object.hasOwn(registry,app);
  const lines=raw.split('\n');
  const access=lines[1].match(/^Access: \[(.+)\]/)?.[1] || 'unspecified';
  if (isApp && access==='unspecified') throw Error('Missing access: '+name);
  const desc=lines.slice(1).find(x=>x && !/^Access:|^ +bangs /.test(x)) || name;
  const cmd='bangs '+name;
  const id=key(cmd);
  const fragment=cmd.replaceAll(' ','-');
  const page='reference/'+refName(name)+'.md';
  const category=isApp?'app':(raw.includes('\nCommands:\n')||name==='reverse'?'group':'shell');
  const keywords=Object.entries(koTerms).find(([prefix])=>name===prefix || name.startsWith(prefix+' '))?.[1] || shell.find(s=>s.name===app)?.ko.split('.')[0] || '';
  return {name,cmd,id,app,access,desc,keywords,usage:lines[0].slice(7),category,page,fragment,raw};
});
export const byApp = id => entries.filter(e=>e.app===id);
export const summary = {apps:apps.length, appCommands:entries.filter(e=>e.category==='app').length, shellTopics:entries.filter(e=>e.category!=='app').length, topics:entries.length};
