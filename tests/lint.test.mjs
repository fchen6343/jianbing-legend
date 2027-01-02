import assert from 'node:assert/strict';
import test from 'node:test';
import {checkControlsCSS,checkCode,missingLinks} from '../tools/lint.mjs';

test('mobile layout checks use the visible screen even when an overflowing element expands the page',()=>{
 const probe='tools/check-phone.cjs';
 assert.equal(checkCode(probe,'screen.right > innerWidth || screen.bottom > window.innerHeight').length,2);
 assert.deepEqual(checkCode(probe,"el.right > visualViewport.width; log('innerWidth')"),[]);
});

test('frame paths use hot filenames and reuse the surface at the critical handoff',()=>{
 const name='src/render/service.hot.ts';
 const frame="class Pan {tick(){} drawHandOff(){document.createElement('canvas')}}";
 assert.match(checkCode('src/pan.ts',frame)[0],/hot/);
 assert.match(checkCode(name,frame)[0],/reuse/);
 assert.match(checkCode(name,'function drawBlade(){new OffscreenCanvas(12,12)}')[0],/reuse/);
 assert.deepEqual(checkCode(name,'class Pan {tick(){} drawHandOff(){this.paper.draw()}}'),[]);
});

test('cleaning up a retired page cannot leave dead local Markdown links',()=>{
 const found=missingLinks('docs/guide.md','[guide](../README.md#setup) [here](#today) [old](gone.md) [issue](https://example.org/x)',
  file=>file.endsWith('README.md'));
 assert.deepEqual(found,['docs/guide.md missing gone.md']);
});

test('a shared delivery gesture cannot impose the rush line on a story ending',()=>{
 const path='tools/check-gameplay.cjs';
 assert.match(checkCode(path,'async function sweep(){await expectLabel(/一笔出餐/)}')[0],/handoff/);
 assert.deepEqual(checkCode(path,'async function sweep(){await drag()} async function rush(){await sweep();await expectLabel(/一笔出餐/)}'),[]);
});

test('a global pressed background cannot erase selected photos or dialog choices',()=>{
 const errors=css=>checkControlsCSS('buttons.css',css);
 assert.equal(errors('button[aria-pressed=true]{background:red!important}').length,1);
 assert.equal(errors('button.primary, [aria-pressed="true"]{background-color:blue !important}').length,1);
 assert.deepEqual(errors('#route-roll button[aria-pressed=true]{background:navy!important}'),[]);
 assert.deepEqual(errors('button[aria-pressed=true]{outline:solid}'),[]);
});
