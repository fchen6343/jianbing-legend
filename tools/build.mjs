import fs from 'node:fs';
import {minify} from 'terser';
import {createHash} from 'node:crypto';

import {entry,files} from './build-files.mjs';

const template=fs.readFileSync('index.html','utf8');
if(!template.includes(entry))throw new Error('Missing game entry in index.html');
const bundle=files.map(name=>fs.readFileSync(`dist/js/${name}.js`,'utf8').replace(/^import .*;\s*$/gm,'').replace(/^export /gm,'')).join('\n');
const hash=bytes=>createHash('sha256').update(bytes).digest('hex').slice(0,12);
fs.mkdirSync('dist/assets',{recursive:true});
fs.mkdirSync('docs',{recursive:true});

let offline=bundle,online=bundle;
const images=[],extras=[];
for(const name of new Set(Array.from(bundle.matchAll(/'\.\/assets\/([^']+\.webp)'/g),match=>match[1]))){
 const bytes=fs.readFileSync('assets/'+name),literal="'./assets/"+name+"'";
 fs.writeFileSync('dist/assets/'+name,bytes);
 offline=offline.replaceAll(literal,JSON.stringify('data:image/webp;base64,'+bytes.toString('base64')));
 if(name==='clay-plate.webp'){
  const url='./plate-'+hash(bytes)+'.webp';
  fs.writeFileSync('docs/'+url,bytes);
  extras.push(url);
  online=online.replaceAll(literal,JSON.stringify(url));
 }else{
  online=online.replaceAll(literal,'art['+images.length+']');
  images.push(bytes);
 }
}
const playStyle=template.match(/<style data-play>[\s\S]*?<\/style>/)[0];
const attachStyle="document.head.insertAdjacentHTML('beforeend',"+JSON.stringify(playStyle)+");";
const atlas=Buffer.concat(images);
const {code:program}=await minify(`${attachStyle}((art)=>{${online}})(document.currentScript.stallArt);`,{ecma:2020,mangle:true,compress:{passes:1},format:{comments:false}});
if(!program)throw new Error('Missing Pages runtime');
const manifest={code:'./start-'+hash(program)+'.js',art:'./art-'+hash(atlas)+'.bin',codeSize:Buffer.byteLength(program),images:images.map(bytes=>bytes.length),extras};
fs.writeFileSync('docs/.nojekyll','');
fs.writeFileSync('dist/index.html',template);
fs.writeFileSync('docs/'+manifest.code,program);
fs.writeFileSync('docs/'+manifest.art,atlas);
const loader=fs.readFileSync('tools/load-game.js','utf8');
const launch=template.replace(playStyle,'').replace(entry,()=>`<script>${loader}loadGame(${JSON.stringify(manifest)});</script>`);
fs.writeFileSync('docs/index.html',launch);
fs.writeFileSync('play.html',template.replace(entry,()=>`<script>(()=>{${offline}})();</script>`));
console.log('Built Pages and offline game',manifest);
