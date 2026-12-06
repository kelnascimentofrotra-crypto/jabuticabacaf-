// Pós-build: injeta o HTML pré-renderizado da landing, embute o CSS crítico e faz preload da imagem LCP e das fontes.
import { readFileSync, writeFileSync, readdirSync, rmSync } from 'node:fs';
import { resolve } from 'node:path';
import { pathToFileURL } from 'node:url';

const dist = resolve('dist');
const ssr = resolve('dist-ssr');
const { render } = await import(pathToFileURL(resolve(ssr, 'entry-server.js')).href);

let html = readFileSync(resolve(dist, 'index.html'), 'utf8');
const assets = readdirSync(resolve(dist, 'assets'));
const find = (re) => assets.find((f) => re.test(f));

// 1) HTML da landing. Tudo abaixo da Hero vai em <template>: está no HTML (SEO), mas o navegador
//    não monta DOM/estilos/imagens dele antes da 1ª pintura. É inserido logo após a pintura, antes da hidratação.
let app = render('/');
const main = app.indexOf('<main id="conteudo">');
const heroEnd = app.indexOf('</section>', main) + '</section>'.length;
const mainEnd = app.indexOf('</main>', heroEnd);
const footStart = app.indexOf('<footer', mainEnd);
const footEnd = app.indexOf('</footer>', footStart) + '</footer>'.length;
if (main < 0 || heroEnd < main || mainEnd < 0 || footStart < 0) throw new Error('prerender: estrutura inesperada');
app =
  app.slice(0, heroEnd) + `<template id="lp-rest">${app.slice(heroEnd, mainEnd)}</template>` +
  app.slice(mainEnd, footStart) + `<template id="lp-foot">${app.slice(footStart, footEnd)}</template>` +
  app.slice(footEnd);
html = html.replace('<!--app-->', app);

// 2) CSS embutido (remove a requisição bloqueante)
html = html.replace(/<link rel="stylesheet" crossorigin href="\/assets\/([^"]+\.css)">/, (_, f) => {
  const css = readFileSync(resolve(dist, 'assets', f), 'utf8');
  return `<style>${css}</style>`;
});

// 3) Preloads: imagem LCP por layout + fonte principal
const heroDesk = find(/^hero-.*\.webp$/ ) && assets.filter((f) => /^hero-.*\.webp$/.test(f));
const used = (f) => html.includes(`/assets/${f}`);
const [deskArt, mobImg] = (() => {
  // a arte desktop é a de maior largura declarada no HTML (width="2472")
  const m = html.match(/srcSet="data:[^"]+"\/><img[^>]*?src="\/assets\/(hero-[^"]+\.webp)"[^>]*?width="2472"/);
  const desk = m?.[1];
  const mob = heroDesk.find((f) => f !== desk && used(f));
  return [desk, mob];
})();
const font = find(/^plus-jakarta-sans-latin-wght-normal-.*\.woff2$/);
const fontI = find(/^plus-jakarta-sans-latin-wght-italic-.*\.woff2$/);
const pre = [
  deskArt && `<link rel="preload" as="image" href="/assets/${deskArt}" media="(min-width: 73.75rem)" fetchpriority="high">`,
  mobImg && `<link rel="preload" as="image" href="/assets/${mobImg}" media="(max-width: 73.74rem)" fetchpriority="high">`,
  font && `<link rel="preload" as="font" type="font/woff2" href="/assets/${font}" crossorigin>`,
  fontI && `<link rel="preload" as="font" type="font/woff2" href="/assets/${fontI}" crossorigin>`,
].filter(Boolean).join('\n    ');
html = html.replace('<!--preload-->', '').replace('<meta name="viewport" content="width=device-width, initial-scale=1.0" />', (m) => `${m}\n    ${pre}`);

// 4) JS da aplicação só depois da 1ª pintura/load: o HTML pré-renderizado já é completo e navegável.
//    Assim o JS não disputa banda com a imagem LCP e as fontes. Interação (menu, busca) hidrata logo em seguida.
html = html.replace(/<script type="module" crossorigin src="(\/assets\/[^"]+\.js)"><\/script>/, (_, src) =>
  `<script>(function(){function stamp(){['lp-rest','lp-foot'].forEach(function(id){var t=document.getElementById(id);if(t)t.replaceWith(t.content)});window.__lpObserve&&window.__lpObserve()}` +
  `function go(){stamp();var s=document.createElement('script');s.type='module';s.src='${src}';document.head.appendChild(s)}` +
  `var painted=false,loaded=document.readyState==='complete',done=false;function next(){if(painted&&loaded&&!done){done=true;setTimeout(go,0)}}try{new PerformanceObserver(function(l){if(l.getEntriesByName('first-contentful-paint').length){painted=true;next()}}).observe({type:'paint',buffered:true})}catch(e){painted=true}setTimeout(function(){painted=true;next()},3000);if(location.pathname!=='/'){done=true;go();return}if(!loaded)addEventListener('load',function(){loaded=true;next()},{once:true});next()})()</script>`);

writeFileSync(resolve(dist, 'index.html'), html);
rmSync(ssr, { recursive: true, force: true });
console.log('prerender ok', { deskArt, mobImg, font, fontI, kb: Math.round(html.length / 1024) });
