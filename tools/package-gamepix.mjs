import {readFileSync,writeFileSync,mkdirSync,copyFileSync} from 'node:fs';
import {execFileSync} from 'node:child_process';
import {resolve,basename} from 'node:path';

const output=resolve('output/gamepix');
mkdirSync(output,{recursive:true});
const html=readFileSync('docs/index.html','utf8');
const manifest=JSON.parse(html.match(/loadGame\((\{[^;]+\})\);<\/script>/)[1]);
const integration=readFileSync('tools/gamepix.js','utf8');
const sdk='<script>window.GamePixConfig={lifecycle:"manual"};</script>\n'+
 '<script src="https://integration.gamepix.com/sdk/v3/gamepix.sdk.js"></script>\n'+
 '<script>'+integration+'</script>\n';
writeFileSync(output+'/index.html',html.replace('viewport-fit=cover','viewport-fit=cover,user-scalable=no').replace('<title>',()=>sdk+'<title>'));
const files=[manifest.art,manifest.code,...manifest.extras].map(name=>basename(name));
for(const file of files)copyFileSync('docs/'+file,output+'/'+file);
const archive=resolve('output/jianbing-gamepix.zip');
execFileSync('python3',['-m','zipfile','-c',archive,'index.html',...files],{cwd:output});
console.log(archive);
