import { readFileSync as r, writeFileSync as w } from 'node:fs';
const read=p=>r(p,'utf8');
const title='The Cyberwalla front-end bundle';
const starter=read('kit/starter.html');
let header=starter.match(/<header class="cw-bar">[\s\S]*?<\/header>/)[0]
  .replace('href="/"','href="https://thinkeresting.io/"').replace('>Starter<','>Intranet<')
  .replace(/<nav class="cw-nav"[\s\S]*?<\/nav>/,'<nav class="cw-nav" aria-label="Main"><a href="https://github.com/theCyberwalla/cyberwalla-frontend-design">GitHub repo</a></nav>')
  .replace('img/cyberwalla-bull.png','data:image/png;base64,'+r('kit/img/cyberwalla-bull.png').toString('base64'));
const brand=read('kit/brand.css').replace(/url\(["']?(fonts\/[A-Za-z0-9.-]+\.woff2)["']?\)/g,(_,p)=>'url(data:font/woff2;base64,'+r('kit/'+p).toString('base64')+')');
const css=''+
'.cw-doc{max-width:1060px;margin:0 auto;padding:clamp(20px,5vw,56px) clamp(16px,4vw,34px) 64px}.cw-doc h1{font-size:clamp(28px,5vw,47px);line-height:1.12;letter-spacing:-.035em;margin:0 0 12px}.cw-doc h2{margin:0 0 14px;letter-spacing:-.02em}.cw-doc p,.cw-doc li{max-width:65ch}.cw-doc p{margin:0 0 14px}.cw-doc a{color:var(--accent);text-underline-offset:.18em}.cw-meta{color:var(--muted)}.cw-main{display:grid;grid-template-columns:155px minmax(0,1fr);align-items:start;gap:32px;margin-top:30px}.cw-rail{position:sticky;top:90px;display:grid;gap:8px;border-inline-start:1px solid var(--line);padding-inline-start:12px}.cw-rail a{color:var(--ink-2)}.cw-sheet{background:var(--panel);border:1px solid var(--line);padding:clamp(14px,4vw,34px);border-radius:8px;min-width:0}.cw-sheet section+section{border-top:1px solid var(--line);padding-top:26px;margin-top:28px}.cw-sheet section{scroll-margin-top:95px}.cw-sheet code{font-family:ui-monospace,monospace;overflow-wrap:anywhere}.cw-sheet li{margin-bottom:10px}.cw-sheet table{width:100%;border-collapse:collapse}.cw-sheet td,.cw-sheet th{text-align:left;padding:8px 6px;border-bottom:1px solid var(--line);vertical-align:top;overflow-wrap:anywhere}.cw-sheet th:first-child,.cw-sheet td:first-child{width:38%}.cw-sheet figure{margin:20px 0 0}.cw-sheet svg{width:100%;height:auto;display:block}.cw-sheet figcaption{color:var(--muted)}.cw-foot{border-top:1px solid var(--line);margin-top:28px;padding-top:12px;color:var(--muted)}'+
  '@media(max-width:700px){.cw-main{display:block}.cw-rail{position:static;grid-template-columns:repeat(2,minmax(0,1fr));margin-bottom:18px}.cw-sheet{padding:14px}.cw-sheet ol{padding-inline-start:20px}}@media print{.cw-bar,.cw-rail{display:none}.cw-main{display:block}.cw-sheet{border:0;padding:0}html,body,.cw-sheet{background:white!important;color:black!important}}';
const esc=s=>s.replaceAll('&','&amp;').replaceAll('<','&lt;').replaceAll('>','&gt;');
const rich=s=>esc(s).replace(/\x60([^\x60]+)\x60/g,'<code>$1</code>').replace(/\[([^\]]+)\]\((https:\/\/[^)]+)\)/g,'<a href="$2">$1</a>');
const source=read('docs/cyberwalla-front-end-bundle.md').replace(/^\uFEFF/,'').replace(/\r\n/g,'\n');
const [,first,...parts]=source.split(/^## /m);
const sections=[first,...parts].filter(Boolean).map((raw,i)=>{
  const [heading,...lines]=raw.trim().split('\n');
  const body=lines.join('\n').trim().split(/\n\n+/).map(block=>{
    if(block.startsWith('|')) {
      const [row,,...data]=block.split('\n');
      const cells=(l,t)=>l.trim().slice(1,-1).split('|').map(v=>'<'+t+'>'+rich(v.trim())+'</'+t+'>').join('');
      return '<table><thead><tr>'+cells(row,'th')+'</tr></thead><tbody>'+data.map(l=>'<tr>'+cells(l,'td')+'</tr>').join('')+'</tbody></table>';
    }
    if(/^\d+\. /.test(block)) return '<ol>'+block.split('\n').map(l=>'<li>'+rich(l.replace(/^\d+\. /,''))+'</li>').join('')+'</ol>';
    if(block.startsWith('The flow is')) return '<figure><svg viewBox="0 0 600 76" role="img" aria-label="Private checkout, six skills, project assets, rendered checks"><path d="M60 22h480" stroke="var(--line)" stroke-width="2"/><g fill="var(--accent)"><circle cx="70" cy="22" r="6"/><circle cx="224" cy="22" r="6"/><circle cx="376" cy="22" r="6"/><circle cx="528" cy="22" r="6"/></g><g text-anchor="middle" fill="var(--ink-2)" font-size="19"><text x="70" y="53">Private repo</text><text x="224" y="53">Six skills</text><text x="376" y="53">Project assets</text><text x="528" y="53">Page checks</text></g></svg><figcaption>'+rich(block)+'</figcaption></figure>';
    return '<p>'+rich(block)+'</p>';
  }).join('\n');
  return {heading,id:'section-'+(i+1),body};
});
const rail=sections.map(s=>'<a href="#'+s.id+'">'+esc(s.heading)+'</a>').join('');
const content=sections.map(s=>'<section id="'+s.id+'"><h2>'+esc(s.heading)+'</h2>'+s.body+'</section>').join('\n');
const meta=source.split('\n')[2];
const html='<!doctype html><html lang="en" data-theme="light"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1"><title>'+title+'</title><script>'+read('kit/theme-init.js')+'</script><style>'+brand+'\n'+css+'</style></head><body>'+header+'<main class="cw-doc"><h1>'+title+'</h1><p class="cw-meta">'+esc(meta)+'</p><div class="cw-main"><nav class="cw-rail" aria-label="On this page">'+rail+'</nav><article class="cw-sheet">'+content+'</article></div><footer class="cw-foot">Cyberwalla · Internal documentation</footer></main><script>'+read('kit/theme-toggle.js')+'</script></body></html>';
if(/(?:src|href)="(?:fonts|img)\//.test(html)||/url\(fonts\//.test(html)) throw new Error('Local assets not embedded');
w('docs/cyberwalla-front-end-bundle.html',html);

