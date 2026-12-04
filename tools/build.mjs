import fs from 'node:fs';
import {createHash} from 'node:crypto';

const entry='<script type="module" src="./js/main.js"></script>';
const template=fs.readFileSync('index.html','utf8');
const files=['i18n','systems/progress','systems/game','systems/equipment','systems/audio','ui','render/scene','main'];
const bundle=files.map(name=>fs.readFileSync(`dist/js/${name}.js`,'utf8').replace(/^import .*;\s*$/gm,'').replace(/^export /gm,'')).join('\n');

let offline=bundle;
let online=bundle;
fs.mkdirSync('dist/assets',{recursive:true});
fs.mkdirSync('docs/assets',{recursive:true});
for(const [,name] of bundle.matchAll(/'\.\/assets\/([^']+\.webp)'/g)){
 const bytes=fs.readFileSync('assets/'+name);
 const url="'./assets/"+name+"'";
 const hash=createHash('sha256').update(bytes).digest('hex').slice(0,12);
 const published=name.replace(/\.webp$/,`.${hash}.webp`);
 fs.writeFileSync('dist/assets/'+name,bytes);
 fs.writeFileSync('docs/assets/'+published,bytes);
 offline=offline.replaceAll(url,JSON.stringify('data:image/webp;base64,'+bytes.toString('base64')));
 online=online.replaceAll(url,JSON.stringify('./assets/'+published));
}
const script=`(()=>{${online}})();\n`;
const version=createHash('sha256').update(script).digest('hex').slice(0,12);
fs.writeFileSync('docs/game.js',script);
fs.writeFileSync('docs/index.html',template.replace(entry,`<script defer src="./game.js?v=${version}"></script>`));
fs.writeFileSync('docs/.nojekyll','');
fs.writeFileSync('dist/index.html',template);
fs.writeFileSync('play.html',template.replace(entry,()=>`<script>(()=>{${offline}})();</script>`));
console.log('Built a lightweight Pages entry and an independent offline game');
