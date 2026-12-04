import fs from 'node:fs';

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
const html=template.replace(entry,()=>`<script>(()=>{${offline}})();</script>`);
fs.writeFileSync('docs/index.html',html);
fs.writeFileSync('play.html',html);
console.log('Built matching self-contained Pages and offline games');
