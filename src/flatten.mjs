import fs from 'fs'; import path from 'path';
const SRC='out', DST='flat';   // run from src/ after build.mjs
fs.rmSync(DST,{recursive:true,force:true}); fs.mkdirSync(DST,{recursive:true});
const FONT={};  // fonts are inlined as data URLs inside fonts.css; no woff2 files are served
const rename=(rel)=>{
  const b=path.basename(rel);
  if(rel.startsWith('day'+path.sep)) return 'day-'+b;
  if(FONT[b]) return FONT[b];
  if(/^day-(\d\d)\.html$/.test(b)) return b.replace(/^day-(\d\d)\.html$/,'d$1.html');
  if(b==='index.html') return 'index.html';
  if(b==='private-9f3c.html') return 'private-9f3c.html';
  if(b==='album.css') return 'album.css';
  if(b==='album.js') return 'album.js';
  if(b==='fonts.css') return 'fonts.css';
  return b;
};
const fix=(s)=>{
  s=s.replace(/\.\.\/assets\//g,'').replace(/assets\//g,'')
   .replace(/\.\.\/index\.html/g,'index.html')
   .replace(/day\/(\d\d)\.html/g,'day-$1.html')
   .replace(/url\(fonts\//g,'url(');
  for(const [a,b] of Object.entries(FONT)) s=s.split(a).join(b);
  return s;
};
const walk=(d)=>fs.readdirSync(d,{withFileTypes:true}).flatMap(e=>e.isDirectory()?walk(path.join(d,e.name)):[path.join(d,e.name)]);
for(const f of walk(SRC)){
  const rel=path.relative(SRC,f);
  if(rel==='.nojekyll') continue;
  const out=rename(rel);
  const buf=fs.readFileSync(f);
  const isText=/\.(html|css|js)$/.test(f);
  let body = isText?fix(buf.toString('utf8')):buf;
  if(/^day-\d\d\.html$/.test(out)){
    body = body.replace('</body>','<script src="album.js" defer></script>\n</body>');
  }
  fs.writeFileSync(path.join(DST,out), body);
}
const files=fs.readdirSync(DST).sort(); console.log(files.length,'files'); console.log(files.join(' '));
