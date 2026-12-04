import fs from 'node:fs';
import {createHash} from 'node:crypto';

const entry='<script type="module" src="./js/main.js"></script>';
const template=fs.readFileSync('index.html','utf8');
const files=['i18n','systems/progress','systems/game','systems/equipment','systems/audio','ui','render/scene','main'];
const bundle=files.map(name=>fs.readFileSync(`dist/js/${name}.js`,'utf8').replace(/^import .*;\s*$/gm,'').replace(/^export /gm,'')).join('\n');

let offline=bundle;
fs.mkdirSync('dist/assets',{recursive:true});
fs.mkdirSync('docs',{recursive:true});
for(const [,name] of bundle.matchAll(/'\.\/assets\/([^']+\.webp)'/g)){
 const bytes=fs.readFileSync('assets/'+name);
 const url="'./assets/"+name+"'";
 fs.writeFileSync('dist/assets/'+name,bytes);
 offline=offline.replaceAll(url,JSON.stringify('data:image/webp;base64,'+bytes.toString('base64')));
}
fs.writeFileSync('docs/.nojekyll','');
fs.writeFileSync('dist/index.html',template);
const startup=`(()=>{${offline}})();`;
const version=createHash('sha256').update(startup).digest('hex').slice(0,12);
const url='./start-'+version+'.js';
const loader=fs.readFileSync('tools/load-game.js','utf8');
fs.writeFileSync('docs/'+url,startup);
fs.writeFileSync('docs/index.html',template.replace(entry,()=>`<script>${loader}loadGame(${JSON.stringify(url)},${Buffer.byteLength(startup)});</script>`));
fs.writeFileSync('play.html',template.replace(entry,()=>`<script>${startup}</script>`));
console.log('Built the streaming Pages loader and bundled offline game');
