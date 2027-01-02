import fs from 'node:fs';
import path from 'node:path';
import {pathToFileURL} from 'node:url';
import ts from 'typescript';
import {files,entry} from './build-files.mjs';

const motion=/^(?:frame|drawService|drawParcel|drawHandOff|drawWrapped|drawFilledBag|drawBlade.*)$/;

export function checkCode(file,source){
 const tree=ts.createSourceFile(file,source,ts.ScriptTarget.Latest,true);
 const hot=file.endsWith('.hot.ts'),probe=/check-[^/]+\.cjs$/.test(file);
 const problems=[];
 function report(node,rule){
  const line=tree.getLineAndCharacterOfPosition(node.getStart(tree)).line+1;
  problems.push(file+':'+line+' '+rule);
 }
 function walk(node,owner=''){
  if(ts.isMethodDeclaration(node)||ts.isFunctionDeclaration(node)){
   owner=node.name?.getText(tree)??'';
   if((owner==='frame'||owner==='tick')&&file.startsWith('src/')&&!hot)
    report(node,'frame or tick needs .hot.ts');
  }
  if(probe&&owner==='sweep'&&ts.isIdentifier(node)&&node.text==='expectLabel')
   report(node,'check the handoff outcome in its scenario, not in the shared gesture');
  if(probe&&ts.isIdentifier(node)&&/^inner(?:Width|Height)$/.test(node.text))
   report(node,'measure the visual viewport for screen bounds');
  if(hot&&motion.test(owner)){
   const dom=ts.isCallExpression(node)&&ts.isPropertyAccessExpression(node.expression)&&
    node.expression.name.text==='createElement'&&node.arguments[0]?.text==='canvas';
   const offscreen=ts.isNewExpression(node)&&node.expression.getText(tree)==='OffscreenCanvas';
   if(dom||offscreen)report(node,'reuse the canvas during '+owner);
  }
  ts.forEachChild(node,child=>walk(child,owner));
 }
 walk(tree);
 return problems;
}

export function missingLinks(file,text,exists=fs.existsSync){
 const broken=[];
 for(const [,target] of text.matchAll(/\]\(([^)\s]+)\)/g)){
  const ref=target.split(/[?#]/,1)[0];
  if(!ref||/^[a-z]+:|^\/\//i.test(ref))continue;
  if(!exists(path.resolve(path.dirname(file),ref)))broken.push(file+' missing '+ref);
 }
 return broken;
}

export function checkControlsCSS(file,source){
 const errors=[];
 for(const rule of source.matchAll(/([^{}]+)\{([^{}]*)\}/g)){
  const global=rule[1].split(',').some(selector=>/^(?:button)?\[aria-pressed\s*=\s*["']?true["']?\]$/i.test(selector.trim()));
  if(global&&/\bbackground(?:-color)?\s*:[^;]*!important\b/i.test(rule[2]))errors.push(file+' scope pressed backgrounds to the control group');
 }
 return errors;
}

function run(){
 const problems=[],remaining=new Set(files);
 if(remaining.size!==files.length)problems.push('duplicate module in build-files.mjs');
 if(!fs.readFileSync('index.html','utf8').includes(entry))problems.push('wrong entry in index.html');
 problems.push(...checkControlsCSS('index.html',fs.readFileSync('index.html','utf8')));
 for(const path of fs.readdirSync('src',{recursive:true})){
  const name=path.replaceAll('\\','/');
  if(name.endsWith('.css'))problems.push(...checkControlsCSS(name,fs.readFileSync('src/'+name,'utf8')));
  if(!name.endsWith('.ts'))continue;
  if(!remaining.delete(name.slice(0,-3)))problems.push('missing from bundle '+name);
  const file='src/'+name;
  problems.push(...checkCode(file,fs.readFileSync(file,'utf8')));
 }
 for(const name of remaining)problems.push('stale module '+name);
 for(const name of fs.readdirSync('tools').filter(n=>/^check-.*\.cjs$/.test(n))){
  const file='tools/'+name;
  problems.push(...checkCode(file,fs.readFileSync(file,'utf8')));
 }
 for(const dir of ['.','docs']){
  for(const name of fs.readdirSync(dir).filter(n=>n.endsWith('.md'))){
   const file=path.join(dir,name);
   problems.push(...missingLinks(file,fs.readFileSync(file,'utf8')));
  }
 }
 if(problems.length){
  console.error(problems.join('\n'));
  process.exitCode=1;
 }else console.log('OK',files.length,'modules, animation paths viewport probes and local links');
}
if(process.argv[1]&&import.meta.url===pathToFileURL(process.argv[1]).href)run();
