// Builds the one-page doctor summary (brief Part 2: the primary action; Part 7, Downloads) from approved site copy
// only: what is in Memowell, how it is taken, the published studies, and the five questions (brief Part 4).
// Output: public/downloads/memowell-doctor-summary.pdf (+ deliverables/memowell-doctor-summary.html/.png for review).
// Linked from the site through Settings → downloads.summary. Run after any change to the product or science copy.
import fs from 'node:fs';
import path from 'node:path';
import yaml from 'js-yaml';
import { marked } from 'marked';
import { chromium } from 'playwright';

const root = path.resolve(new URL('..', import.meta.url).pathname);
const load = (p) => yaml.load(fs.readFileSync(path.join(root, p), 'utf8'));
const product = load('content/pages/en/memowell.yml');
const science = load('content/pages/en/science.yml');
const site = load('content/site/en/strings.yml');
const sec = (page, id) => page.sections.find((s) => s.id === id);
const md = (t) => marked.parse(t ?? '');
const mdi = (t) => marked.parseInline(t ?? '');
const paras = (t) => (t ?? '').split(/\n\s*\n/);

// Five questions — brief Part 4, PRODUCT §6 note ("the five questions for the PDF").
const brief = fs.readFileSync(path.join(root, 'brief/BRIEF.md'), 'utf8');
const qBlock = brief.slice(brief.indexOf('the five questions for the PDF are:'));
const questions = [...qBlock.matchAll(/^\d\. (.+)$/gm)].slice(0, 5).map((m) => m[1]);
if (questions.length !== 5) throw new Error('Could not read the five questions from the brief');

const comp = sec(product, 'composition');
const dir = sec(product, 'directions');
const cautions = sec(product, 'cautions');
const summary = sec(product, 'summary');
const s1 = sec(science, 'study-1'), s2 = sec(science, 'study-2'), s3 = sec(science, 'study-3');
// Verbatim sentences selected from /science.
const studies = [
  { h: s1.heading, pub: s1.published, body: [paras(s1.body)[1], paras(s1.body)[2]], src: s1.sources },
  { h: s2.heading, pub: '', body: [paras(s2.body)[1], paras(s2.body)[2]], src: s2.sources },
  { h: s3.heading, pub: s3.published, body: [paras(s3.body)[0]], src: s3.sources },
];
const compParas = paras(comp.body).slice(0, 3); // composition, resin, K-Vie™ — the gluten note stays on the page
const font = (file) => `file://${path.join(root, 'node_modules/@fontsource-variable/ibm-plex-sans/files', file)}`;
const mime = { png: 'image/png', webp: 'image/webp', svg: 'image/svg+xml' };
const img = (p) => `data:${mime[p.split('.').pop()]};base64,${fs.readFileSync(path.join(root, 'public', p)).toString('base64')}`;

const build = (FS) => `<!doctype html><html lang="en"><head><meta charset="utf-8"><title>Memowell® — ${summary.heading}</title>
<style>
@font-face{font-family:Plex;src:url(${font('ibm-plex-sans-latin-wght-normal.woff2')}) format('woff2');font-weight:100 700}
@font-face{font-family:Plex;src:url(${font('ibm-plex-sans-latin-ext-wght-normal.woff2')}) format('woff2');font-weight:100 700;unicode-range:U+0100-02BA,U+02BD-02C5,U+02C7-02CC,U+02CE-02D7,U+02DD-02FF,U+0304,U+0308,U+0329,U+1D00-1DBF,U+1E00-1E9F,U+1EF2-1EFF,U+2020,U+20A0-20AB,U+20AD-20C0,U+2113,U+2C60-2C7F,U+A720-A7FF}
@font-face{font-family:Plex;font-style:italic;src:url(${font('ibm-plex-sans-latin-wght-italic.woff2')}) format('woff2');font-weight:100 700}
@page{size:A4;margin:0}
*{box-sizing:border-box}
:root{--navy:#243677;--navy-deep:#282764;--blue:#1a428a;--blue-bright:#124a95;--cyan:#06b2c8;--cyan-stripe:#5ecfd9;--sky:#e3eef8;--ink:#1b2a5a;--ink-soft:#3f4f7e;--line:#dbe3f0;--fs:${FS}pt}
body{margin:0;font-family:Plex,system-ui,sans-serif;color:var(--ink);font-size:var(--fs);line-height:1.42;font-weight:450;-webkit-print-color-adjust:exact;print-color-adjust:exact}
.page{width:210mm;height:297mm;display:flex;flex-direction:column;overflow:hidden;background:#fff}
/* Header: a full-bleed navy band; the bottle stands inside it on the end side, clear of the text. */
.band{position:relative;display:grid;grid-template-columns:1fr 34mm;gap:8mm;align-items:end;padding:9mm 14mm 7mm;color:#fff;background:linear-gradient(135deg,#1a428a 0%,#243677 55%,#282764 100%)}
.band .logo{display:block;width:32mm;margin:0 0 5mm}
.kicker{font-size:8pt;font-weight:600;letter-spacing:.1em;text-transform:uppercase;color:var(--cyan-stripe);margin:0 0 2mm}
h1{font-size:22pt;line-height:1.08;font-weight:600;letter-spacing:-.02em;margin:0 0 2.6mm;color:#fff}
.lead{font-size:10pt;line-height:1.42;margin:0;max-width:118mm;color:#d6def0}
.band .bottle{display:block;width:21mm;justify-self:center;align-self:end;margin-bottom:-2mm}
main{flex:1;display:flex;flex-direction:column;padding:7mm 14mm 0}
h2{font-size:12.4pt;line-height:1.2;font-weight:600;letter-spacing:-.01em;margin:0 0 2mm;color:var(--navy)}
h3{font-size:calc(var(--fs) + .3pt);line-height:1.3;font-weight:600;margin:0 0 .8mm;color:var(--navy)}
p{margin:0 0 1.6mm}
em{font-style:italic}
.cols{display:grid;grid-template-columns:1fr 1fr;gap:9mm}
section{margin-bottom:4mm}
.amount{display:block;border-left:2.5px solid var(--cyan);background:var(--sky);color:var(--blue);font-weight:600;padding:2mm 3mm;border-radius:0 2mm 2mm 0;margin:1mm 0 2.4mm}
ol.steps{margin:0;padding:0;list-style:none;counter-reset:s}
ol.steps li{counter-increment:s;position:relative;padding-left:8mm;margin-bottom:2.2mm}
ol.steps li::before{content:counter(s);position:absolute;left:0;top:.1mm;width:5.4mm;height:5.4mm;border-radius:50%;background:var(--navy);color:#fff;font-size:8pt;font-weight:600;display:flex;align-items:center;justify-content:center}
.note{color:var(--ink-soft)}
.caution{font-weight:600;color:var(--ink)} .caution strong{font-weight:600}
.study{border-left:2.5px solid var(--cyan);padding-left:3.4mm;margin-bottom:3.6mm}
.pub{font-size:calc(var(--fs) - .8pt);color:var(--ink-soft);margin:-.2mm 0 1.4mm}
.src{font-size:calc(var(--fs) - 1.4pt);color:var(--ink-soft);margin:0}
.qs{margin-top:auto;background:var(--sky);border-radius:3mm;padding:5mm 6mm 4mm}
.qs h2{margin-bottom:2.4mm}
.qs ol{margin:0;padding:0;list-style:none;counter-reset:q;display:grid;grid-template-columns:1fr 1fr;grid-template-rows:repeat(3,auto);grid-auto-flow:column;column-gap:9mm;row-gap:1.6mm;font-weight:500}
.qs li{counter-increment:q;position:relative;padding-left:6mm}
.qs li::before{content:counter(q);position:absolute;left:0;color:var(--blue-bright);font-weight:600}
footer{margin:4mm 14mm 7mm;border-top:1px solid var(--line);padding-top:2.6mm;font-size:7.2pt;line-height:1.35;color:var(--ink-soft)}
footer p{margin:0 0 1mm}
footer .brand{color:var(--navy);font-weight:600;margin:0}
</style></head><body><div class="page">
<header class="band">
  <div>
    <img class="logo" src="${img('brand/memowell-logo-white-transparent.png')}" alt="Memowell">
    <p class="kicker">For your doctor or pharmacist</p>
    <h1>${summary.heading}</h1>
    <p class="lead">${mdi(summary.body.trim())}</p>
  </div>
  <img class="bottle" src="${img('img/bottle-360.webp')}" alt="">
</header>
<main>
<div class="cols">
  <div>
    <section>
      <h2>${comp.heading}</h2>
      ${md(compParas[0])}
      <span class="amount">${mdi(comp.per_capsule_amount)}</span>
      ${md(compParas[1])}${md(compParas[2])}
    </section>
    <section>
      <h2>${dir.heading}</h2>
      <ol class="steps">${dir.items.map((i) => `<li><strong>${mdi(i.title)}</strong> ${mdi(i.body)}</li>`).join('')}</ol>
      <p class="note">${mdi(paras(dir.body).at(-1))}</p>
    </section>
    <section>
      <h2>${cautions.heading}</h2>
      <div class="caution">${md(paras(cautions.body)[0])}</div>
    </section>
  </div>
  <div>
    <section>
      <h2>${science.sections[0].heading}</h2>
      ${studies.map((s) => `<div class="study"><h3>${mdi(s.h)}</h3>${s.pub ? `<p class="pub">${mdi(s.pub)}</p>` : ''}${s.body.map((b) => md(b)).join('')}<p class="src">${s.src.length > 1 ? 'Sources' : 'Source'}: ${s.src.map((d) => `DOI ${d}`).join(' · ')}</p></div>`).join('')}
    </section>
  </div>
</div>
<div class="qs">
  <h2>Five questions worth asking</h2>
  <ol>${questions.map((q) => `<li>${q}</li>`).join('')}</ol>
</div>
</main>
<footer>
  <p>${site.product_disclaimer}</p>
  <p>${site.general_disclaimer}</p>
  <p class="brand">Memowell® · Kondor Pharma, Canada · NPN 80107357 · LIVE WELL, STAY WELL · memowell.kondorpharma.com</p>
</footer>
</div></body></html>`;

const outDir = path.join(root, 'public/downloads');
const review = path.join(root, 'deliverables');
fs.mkdirSync(outDir, { recursive: true }); fs.mkdirSync(review, { recursive: true });
const browser = await chromium.launch({ executablePath: process.env.CHROMIUM_PATH ?? '/opt/pw-browsers/chromium' });
const page = await browser.newPage({ viewport: { width: 794, height: 1123 }, deviceScaleFactor: 2 });
// The body size is fitted so the content fills the page: the largest size (in 0.1pt steps) that leaves between 4 and
// 40px between the columns and the questions panel, which sits just above the footer. Nothing may overflow the page.
const measure = async (fs_) => {
  await page.setContent(build(fs_), { waitUntil: 'networkidle' });
  await page.evaluate(() => document.fonts.ready);
  return page.evaluate(() => {
    const cols = document.querySelector('.cols').getBoundingClientRect().bottom;
    const qs = document.querySelector('.qs').getBoundingClientRect().top;
    const foot = document.querySelector('footer').getBoundingClientRect().bottom;
    return { gap: Math.round(qs - cols), over: Math.round(foot - document.querySelector('.page').getBoundingClientRect().bottom) };
  });
};
let FS = 8.6, m = await measure(FS);
while (FS < 11.6) { const n = await measure(+(FS + 0.1).toFixed(1)); if (n.gap < 4 || n.over > -20) break; FS = +(FS + 0.1).toFixed(1); m = n; }
m = await measure(FS);
if (m.gap < 4 || m.over > -20) throw new Error(`Content does not fit the page (gap ${m.gap}px, footer ${m.over}px)`);
const html = build(FS);
fs.writeFileSync(path.join(review, 'memowell-doctor-summary.html'), html);
await page.pdf({ path: path.join(outDir, 'memowell-doctor-summary.pdf'), format: 'A4', printBackground: true, preferCSSPageSize: true });
await page.screenshot({ path: path.join(review, 'memowell-doctor-summary.png'), fullPage: false });
await browser.close();
console.log(`Built public/downloads/memowell-doctor-summary.pdf (body ${FS}pt, gap above the questions ${m.gap}px)`);
