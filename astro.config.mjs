import { defineConfig } from 'astro/config';
import starlight from '@astrojs/starlight';
import { base, site, repo } from './scripts/paths.mjs';

const group = (label, ko, items, collapsed = false) => ({
  label, translations: { ko }, items, collapsed
});

export default defineConfig({
  site, base: base || '/', trailingSlash: 'always',
  integrations: [starlight({
    title: 'Bangstick',
    logo: { src: './src/brand.svg' },
    defaultLocale: 'root',
    locales: { root: { label: 'English', lang: 'en' }, ko: { label: '한국어', lang: 'ko' } },
    social: [{ icon: 'github', label: 'GitHub', href: repo }],
    favicon: '/favicon.svg',
    customCss: ['./src/styles/docs.css'],
    sidebar: [
      group('Start here', '시작하기', ['start', 'apps', 'agents', 'commands']),
      group('Workflows', '작업 가이드', [{autogenerate:{directory:'guides'}}]),
      group('Apps', '앱별 사용법', [{autogenerate:{directory:'apps'}}], true),
      group('Shell', '공통 명령', [{autogenerate:{directory:'shell'}}], true),
      group('Project', '프로젝트', ['developers', 'changes'])
    ],
    lastUpdated: false,
    pagination: false,
    credits: false,
  })]
});
