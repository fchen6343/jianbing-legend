import fs from 'node:fs';
import {createHash} from 'node:crypto';

const entry='<script type="module" src="./js/main.js"></script>';
const template=fs.readFileSync('index.html','utf8');
const files=['i18n','systems/progress','systems/game','systems/equipment','systems/audio','ui','render/counter','render/scene','main'];
const bundle=files.map(name=>fs.readFileSync(`dist/js/${name}.js`,'utf8').replace(/^import .*;\s*$/gm,'').replace(/^export /gm,'')).join('\n');
const hash=bytes=>createHash('sha256').update(bytes).digest('hex').slice(0,12);
fs.mkdirSync('dist/assets',{recursive:true});
fs.mkdirSync('docs',{recursive:true});

let offline=bundle,online=bundle;
const images=[];
for(const name of new Set(Array.from(bundle.matchAll(/'\.\/assets\/([^']+\.webp)'/g),match=>match[1]))){
 const bytes=fs.readFileSync('assets/'+name),literal="'./assets/"+name+"'";
 fs.writeFileSync('dist/assets/'+name,bytes);
 online=online.replaceAll(literal,'art['+images.length+']');
 offline=offline.replaceAll(literal,JSON.stringify('data:image/webp;base64,'+bytes.toString('base64')));
 images.push(bytes);
}
const atlas=Buffer.concat(images),program=`((art)=>{${online}})(document.currentScript.stallArt);`;
const manifest={code:'./start-'+hash(program)+'.js',art:'./art-'+hash(atlas)+'.bin',codeSize:Buffer.byteLength(program),images:images.map(bytes=>bytes.length)};
fs.writeFileSync('docs/.nojekyll','');
fs.writeFileSync('dist/index.html',template);
fs.writeFileSync('docs/'+manifest.code,program);
fs.writeFileSync('docs/'+manifest.art,atlas);
const loader=fs.readFileSync('tools/load-game.js','utf8');
const launch=template.replace(entry,()=>`<script>${loader}loadGame(${JSON.stringify(manifest)});</script>`);
fs.writeFileSync('docs/index.html',launch);
fs.writeFileSync('play.html',template.replace(entry,()=>`<script>(()=>{${offline}})();</script>`));
console.log('Built Pages and offline game',manifest);
