document.head.insertAdjacentHTML('beforeend',"<style data-play>\n#management{position:absolute;right:1.6%;top:13%;display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;max-width:23%}#management button,dialog button{font:600 13px system-ui;background:#805239;color:#fff5dd;border:1px solid #c59d6d;border-radius:8px;padding:9px 12px;cursor:pointer}#management button{font-size:clamp(9px,1vw,13px);padding:6px 9px}button:disabled{opacity:.45;cursor:default}dialog{width:min(920px,94vw);max-height:90vh;overflow:auto;border:1px solid #d6b788;border-radius:20px;padding:25px;background:#fff5df;color:#563c2b;box-shadow:0 15px 100px #0008}dialog::backdrop{background:#21190edb}dialog h2{margin:0}dialog p{line-height:1.5;font-size:13px}dialog header{display:flex;align-items:center;justify-content:space-between;gap:12px;position:sticky;top:-25px;padding:12px 0;background:#fff5df;z-index:1}button[aria-pressed=true]{background:#b95d38!important}#save-status{position:fixed;bottom:0;background:#6d312b;color:white;font-size:12px;margin:0}@media(max-width:600px){dialog{padding:15px}dialog header{top:-15px}}\nbutton{touch-action:manipulation}dialog button{min-height:44px}#management button{min-height:32px}#equipment-preview{width:100%;height:auto;aspect-ratio:16/9;border-radius:14px;touch-action:none}.bench-controls{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.bench-controls{margin-top:12px}#bench-status{min-height:20px;font-weight:600;color:#4d7444}#management button[hidden]{display:none}#game-shell{container-type:inline-size}#lobby{position:absolute;left:7%;top:10%;width:47%;height:81%;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;color:#fff2db}#lobby h1{font:700 clamp(23px,5.4cqw,70px)/1.14 Georgia,\"Songti SC\",serif;letter-spacing:.02em;margin:.12em 0;color:#fff4d5}#lobby-day{font-weight:700;letter-spacing:.12em;color:#f4c57d;margin:0;font-size:1.65cqw}#lobby-summary{font-size:1.65cqw;margin:.7em 0 1.3em;color:#f0d9b4}#open-day{border:1px solid #f4b57b;background:#b7522f;color:white;border-radius:9px;font:bold 1.85cqw system-ui;padding:.65em 2.1em;cursor:pointer}#management{position:static;justify-content:flex-start;max-width:100%;gap:.65cqw;margin-top:1.5cqw}#management button{font-size:clamp(10px,1.45cqw,19px);min-height:0;background:#483527dc;color:#ffedcb;padding:.6em .85em}#settings-dialog,#mode-dialog{width:min(520px,92vw)}.settings-list{display:grid;gap:10px}.settings-list button{text-align:left}\n#pans{position:absolute;left:1.6%;top:39%;display:flex;gap:.35cqw}#pans button{font:600 clamp(9px,1.1cqw,15px) system-ui;color:#fff3d3;background:#44362bed;border:1px solid #ad906d;border-radius:7px;padding:.55em .65em}\n#home-open{position:absolute;z-index:1;top:3%;left:2%;display:grid;place-items:center;width:44px;height:44px;padding:0;border-radius:12px;border:1px solid #ad8a62;background:#453125ed;color:#ffe5b3;cursor:pointer}#home-open:hover,#home-open:focus-visible{background:#805338;color:#fff4d6;outline:2px solid #e7bc73}\n.brush-dose{font-weight:600}.brush-dose select{min-height:32px;border:1px solid #bc9970;border-radius:5px;background:#fff5df;color:#5a3b26}\nbody{user-select:none;-webkit-user-select:none;overscroll-behavior:none}\n#game-shell{isolation:isolate}\n#game-shell canvas{touch-action:none;-webkit-touch-callout:none}\nbutton,select{font:inherit;cursor:pointer;touch-action:manipulation}\nbutton:focus-visible,select:focus-visible{outline:3px solid #e8b45f;outline-offset:3px}\n#toolbar button{min-width:38px;min-height:38px;font-size:17px}\n#toolbar{right:1.6%;top:2%}\n#pause-menu{position:absolute;inset:0;display:grid;place-items:center;background:#24170eb3;z-index:5}\n.pause-paper{width:min(380px,90%);border:1px solid #fff3c9;border-radius:20px;padding:clamp(12px,2cqw,26px);background:#fff1d6;color:#502c1f;box-shadow:0 10px 34px #23130666;text-align:center}\n.pause-paper h2{margin:0;font:700 clamp(21px,3cqw,32px)/1.2 Georgia,\"Songti SC\",serif}\n#pause-report{font-size:14px;margin:10px 0 16px;color:#6b4430;font-variant-numeric:tabular-nums}\n.pause-actions{display:flex;gap:9px;margin-top:9px}\n.pause-paper button,#retry{border:1px solid #c69c6c;background:#efdab5;color:#693b25;padding:8px 12px;border-radius:10px;min-height:44px;font:600 15px system-ui}\n#resume-service{width:100%;background:#b44e2c;color:#fff8e6;border-color:#98391d}\n.pause-actions button:first-child{flex:1}\n.pause-actions button:not(:first-child){flex:2}\n#retry{display:block;margin:16px auto 0}\n#lobby{width:51%;top:9%;height:83%}\n#lobby-day{color:#ffda98;font-size:clamp(13px,1.55cqw,21px);font-variant-numeric:tabular-nums;letter-spacing:.035em}\n#lobby-summary,#festival-goal{font-size:clamp(13px,1.6cqw,21px);color:#f6e1bf;line-height:1.4;margin:.55em 0 1em}\n#festival-goal{margin:0 0 1em;color:#ffe2a6}\n#open-day{min-height:42px;border-radius:12px;font-size:clamp(15px,1.85cqw,23px);box-shadow:inset 0 1px #ffcc93,0 3px #83351f}\n#open-day:hover{background:#cb6034}\n#management{gap:clamp(6px,.75cqw,11px);margin-top:clamp(11px,1.65cqw,22px)}\n#management button{font-size:clamp(12px,1.35cqw,18px);min-height:38px;border-color:#d2a570a8;border-radius:10px}\n#management button:hover{background:#7a4429}\n#day-receipt{display:grid;width:min(100%,440px);grid-template-columns:1fr 1fr;gap:5px 18px;padding:12px 0;margin:5px 0 10px;border-block:1px dashed #f4d3a987;font-size:clamp(12px,1.5cqw,20px);font-variant-numeric:tabular-nums}\n#day-receipt div{display:flex;justify-content:space-between;align-items:baseline;color:#f6dcb5;gap:5px}\n#day-receipt b{color:#fff5dd}\n#game-shell[data-screen=\"summary\"] #lobby h1{font-size:4.4cqw}\n#game-shell[data-screen=\"summary\"] #lobby-summary{font-weight:650;color:#ffda94;margin:.22em 0;font-size:clamp(15px,2.3cqw,26px)}\n#game-shell[data-screen=\"summary\"] #festival-goal{font-size:clamp(12px,1.3cqw,17px);margin-bottom:.7em}\n/* The first guest's card starts at x=314 on a 1280px five-seat stall. */\n#pans{left:1.1%;top:auto;bottom:55.7%;width:21.8%;gap:clamp(2px,.32cqw,5px);display:grid;grid-auto-columns:minmax(0,1fr);grid-auto-flow:column}\n#pans button{min-width:0;display:flex;align-items:center;justify-content:center;gap:.24em;white-space:nowrap}\n#pans button span:first-child{color:#ffe59f;font-weight:800}\n#pans button{padding:.38em .12em;min-height:36px;font-size:clamp(10px,1.03cqw,15px)}\n@media(orientation:landscape){\n #pans button{flex-direction:column;gap:.12em;line-height:1.12;min-height:clamp(38px,4cqw,53px);font-size:clamp(10px,1.19cqw,16px)}\n}\n#pans button[data-hot=true]{border:2px solid #ffe3a7;background:#9e361a!important}\n\ndialog{overscroll-behavior:contain;touch-action:pan-y}\ndialog header{border-bottom:1px solid #dec49c;margin-bottom:12px;z-index:3}\ndialog button:hover:enabled{background:#9e5030}\ndialog h2{font-size:clamp(20px,3vw,27px)}\n#brush-dose{font-size:16px;min-height:40px;padding:3px 9px}\n#save-status:empty{display:none}\n#save-status{z-index:6;pointer-events:none;border-radius:6px;padding:4px 8px;max-width:95vw}\n@media(max-width:920px) and (orientation:landscape){\n #home-open{width:37px;height:37px;top:3%;left:1.4%}\n #lobby{left:9%;width:54%;height:95%;top:2.5%}\n #lobby h1{font-size:5cqw}\n #lobby-summary{margin:.3em 0 .8em}\n #management button{padding:.45em .6em}\n #day-receipt{padding:7px 0;margin:4px 0 7px;gap:2px 15px}\n #pans button{padding:3px 0}\n\n dialog{padding:14px}dialog header{top:-14px;padding:6px 0}\n}\n@media(orientation:portrait){\n #game-shell{width:min(100vw,52.94vh);height:min(188.89vw,100vh);width:min(100vw,52.94dvh);height:min(188.89vw,100dvh);overflow:hidden;background:#35251d}\n #game-shell:not([data-screen=\"service\"]) #game{position:absolute;width:176%;height:auto;left:-78%;top:0}\n #game-shell:not([data-screen=\"service\"])::after{content:\"\";position:absolute;inset:0;background:linear-gradient(transparent 30%,#34241c 54%);pointer-events:none}\n #game-shell[data-screen=\"summary\"]::after{background:linear-gradient(transparent 25%,#25302c 50%)}\n #home-open,#toolbar{z-index:2;top:1.1%}\n #home-open{left:3%}\n #toolbar button{height:38px;min-height:34px;min-width:36px}\n #lobby{left:5%;width:90%;top:42%;height:56%;align-items:center;text-align:center;z-index:1}\n #lobby h1,#game-shell[data-screen=\"summary\"] #lobby h1{font-size:10cqw}\n #lobby-day{font-size:4cqw}\n #lobby-summary,#festival-goal{font-size:4cqw}\n #open-day{width:90%;font-size:5cqw;min-height:46px}\n #management{width:100%;justify-content:center;gap:2cqw;margin-top:5cqw}\n #management button{padding:.65em .6em;min-height:43px;font-size:clamp(12px,3.65cqw,17px)}\n #day-receipt{font-size:3.6cqw}\n #game-shell[data-screen=\"summary\"] #lobby{top:37%;height:62%}\n #game-shell[data-screen=\"summary\"] #lobby-summary{font-size:5.3cqw}\n #game-shell[data-screen=\"summary\"] #festival-goal{font-size:3.9cqw}\n #pans{top:30%;bottom:auto;left:1.5%;width:65%;height:5.45%;gap:3px}\n #pans button{min-height:0;height:100%;padding:0;line-height:1.12;font-size:3.25cqw}\n :lang(en) #pans button{flex-direction:column;gap:0}\n\n}\n@media(prefers-reduced-motion:reduce){button{transition:none!important}}\n/* The whole counter is the upgrade menu. Each target includes artwork and its nameplate. */\ndialog.stall-room{\n --ws-height:min(98dvh,calc(100dvh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px) - 6px));\n inset:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);\n max-width:calc(100vw - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px) - 6px);max-height:var(--ws-height);\n width:min(96vw,1390px,calc((var(--ws-height) - 86px)*2.07));\n padding:0;background:#543322;color:#552f22;border:3px solid #65361f;border-radius:23px;\n box-shadow:0 0 0 2px #f0b86b,0 20px 90px #160b0999;overflow:auto;scrollbar-width:thin;\n container-type:inline-size;font-weight:600;\n}\n.stall-room::backdrop{background:#20150fcb;backdrop-filter:blur(6px)}\n.stall-room header{\n position:relative;top:0;margin:0;border:0;padding:clamp(5px,1cqw,14px) 1.6cqw;gap:2cqw;\n background:linear-gradient(#72432b,#492818);box-shadow:inset 0 -3px #ac7545;z-index:2\n}\n.stall-room h2{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}\n.stall-room button{font-weight:800;font-size:clamp(12px,1.45cqw,19px);border:0}\n.stall-room :is(button,select):focus-visible{outline:3px solid #fff3ae;outline-offset:-3px;box-shadow:0 0 0 2px #412112!important}\n.stall-room header>button{border-radius:50%;display:grid;place-items:center;flex:none;width:clamp(42px,4.2cqw,54px);aspect-ratio:1;min-height:42px;padding:0;color:#ffebbc;background:#3b2015;box-shadow:0 1px 1px #bc8559,inset 0 2px 5px #150d0990}\n.stall-room nav{flex:1;display:flex;align-items:center;gap:1cqw}\n.stall-room nav button,.ws-themes button{border-radius:10px;color:#efd1a6;background:transparent;padding:0 1.5cqw;box-shadow:none;min-height:clamp(42px,4cqw,52px)}\n.stall-room nav button[aria-pressed=true],.ws-themes button[aria-pressed=true]{background:linear-gradient(#fff2bc,#f2bf74)!important;color:#592f19;box-shadow:0 3px #85421c,inset 0 2px #fff4ce}\n.ws-wallet{display:flex;gap:.75cqw;align-items:center;margin-left:auto;padding:.3em .85em .3em .4em;background:#331d15;color:#ffde99;font-size:clamp(14px,1.9cqw,26px);border-radius:40px;box-shadow:0 1px 1px #b68052;font-variant-numeric:tabular-nums}\n.ws-wallet b{display:grid;place-items:center;border-radius:50%;width:1.55em;aspect-ratio:1;background:linear-gradient(#fff4a7,#ef9a28);border:2px solid #ffdb6b;box-shadow:inset 0 0 0 2px #e59928;color:#a95b1d;font-size:.86em}\n.ws-layout{display:grid;grid-template-columns:minmax(0,1fr) max(27%,158px);align-items:center;isolation:isolate}\n.ws-paints{position:absolute;pointer-events:none}\n.ws-stage{position:relative;width:100%;aspect-ratio:1040/680;isolation:isolate;container-type:inline-size}\n.ws-stage canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.stall-room button.ws-slot,.stall-room button.ws-slot[aria-pressed=true]{\n display:block;position:absolute;background:none!important;min-height:0;min-width:0;padding:0;border:none;\n box-shadow:none;outline:0;isolation:isolate;border-radius:40%;transition:none;transform:none;\n}\n.ws-slot::before{\n content:\"\";position:absolute;inset:74% 7% -2%;z-index:-1;\n background:radial-gradient(ellipse,#431b0b8a,transparent 72%);pointer-events:none\n}\n.ws-slot[data-slot=awning]::before,.ws-slot[data-slot=sign]::before{opacity:0}\n.ws-slot::after{\n content:\"\";position:absolute;inset:-5% -8%;z-index:-1;pointer-events:none;\n background:radial-gradient(ellipse,#ffefad 10%,#ffe48199 41%,transparent 72%);opacity:0\n}\n.ws-art{display:block;width:100%;height:100%;overflow:visible;pointer-events:none;filter:drop-shadow(0 .55cqw .32cqw #49271085)}\n.ws-slot .ws-art{transform-origin:50% 88%;transition:transform .16s ease-out,filter .22s}\n.ws-slot[data-state=locked]:not(.ws-preview) .ws-art{filter:grayscale(1) contrast(.75) brightness(1.21) drop-shadow(0 0 2px #fffbec) drop-shadow(0 .5cqw .35cqw #4b210b88)}\n.ws-slot[data-state=off] .ws-art{filter:saturate(.55) brightness(.83) drop-shadow(0 .4cqw .2cqw #42251666)}\n.ws-slot:is([aria-pressed=true],:focus-visible)::after{opacity:1}\n.ws-slot:focus-visible{outline:3px dashed #fff7bd!important;outline-offset:0!important;z-index:2}\n.ws-slot[aria-pressed=true]{z-index:1}\n.ws-slot[data-slot=pan3][data-state=locked] .ws-tag b{font-size:1em}\n.ws-slot[aria-pressed=true] .ws-art{transform:translateY(-.55cqw) scale(1.03)}\n@media(hover:hover){\n .ws-slot:hover .ws-art{transform:translateY(-.8cqw) scale(1.045)}\n .ws-slot:hover::after{opacity:.62}\n .stall-room nav button:hover,.ws-themes button:hover{background:#98613c}\n}\n.ws-slot:active .ws-art{transform:scale(.97)}\n.ws-tag{\n position:absolute;display:flex;align-items:center;left:50%;bottom:0;transform:translate(-50%,48%);gap:.4em;\n border:1px solid #ac734c;border-radius:50px;background:linear-gradient(#64402b,#3e2318);color:#fff2cc;\n white-space:nowrap;line-height:1;padding:.16em .68em .16em .22em;font-size:clamp(10px,2.05cqw,21px);font-weight:800;\n box-shadow:0 .17em .24em #3c1e125c;pointer-events:auto\n}\n.ws-tag b{display:grid;place-items:center;width:1.48em;height:1.48em;color:#813d15;background:#f7c357;border-radius:50%;box-shadow:inset 0 1px #ffe999;font-weight:900}\n.ws-slot[data-state=active] .ws-tag b{color:white;background:#438050}\n.ws-slot[data-state=off] .ws-tag b{color:#f8e9bc;background:#745945}\n.ws-slot[aria-pressed=true] .ws-tag{box-shadow:0 0 0 .14em #fff3af,0 .24em .39em #50240b80;background:#aa3b20;border-color:#d67b46;color:white}\n.ws-slot.ws-preview .ws-tag{background:#17615d;border-style:dashed;border-color:#ffefaa;padding-inline:.65em}\n.ws-preview-label,.ws-preview .ws-tag b,.ws-preview .ws-tag-name{display:none}\n.ws-preview .ws-preview-label{display:inline}\n.ws-slot[data-slot=awning] .ws-tag{bottom:17%}\n.ws-slot[data-slot=plant] .ws-tag{bottom:1%}\n.ws-slot[data-slot=shop] .ws-tag{bottom:2%}\n@container (max-width:430px){\n .ws-slot[data-slot=sign] .ws-tag{bottom:12%}\n .ws-slot[data-slot=shop] .ws-tag{bottom:7%}\n}\n/* The lower strip occupies 12.1% of a 1040 × 680 stage. Extend it below the art on small screens. */\n.ws-stage:has(.ws-themes){margin-bottom:max(0px,calc(46px - 7.9%))}\n.ws-themes{position:absolute;display:flex;justify-content:center;align-items:center;inset:87.9% 0 0;min-height:46px;gap:1.4cqw;background:#402619}\n.ws-themes button{font-size:clamp(11px,2.2cqw,20px);min-height:40px;height:74%;padding:0 1.4cqw;white-space:nowrap}\n.ws-themes small{font-size:.86em;font-variant-numeric:tabular-nums}\n.ws-note{\n background:linear-gradient(105deg,#ecd39d66,transparent 9%),#fff1ce;align-self:stretch;\n border-left:.56cqw solid #774025;padding:2.4cqw 1.85cqw 1.9cqw;display:flex;flex-direction:column;align-items:center;\n justify-content:center;gap:1.25cqw;text-align:center;box-shadow:inset 0 0 0 .44cqw #f2dbab\n}\n.ws-sample{position:relative;width:100%;flex:1;min-height:30px;max-height:12.4cqw;background:radial-gradient(ellipse,#f9d789 0,transparent 69%)}\n.ws-sample svg{position:absolute;inset:0;margin:auto;height:100%;width:88%;filter:drop-shadow(0 .42cqw .25cqw #94572b55)}\n.ws-info{width:100%;min-width:0;overflow-wrap:anywhere}\n.ws-state{color:#a1532b;font-size:clamp(11px,1.26cqw,17px);line-height:1.3;letter-spacing:.06em;font-weight:750}\n.ws-note h3{font-size:clamp(16px,2.21cqw,32px);line-height:1.18;margin:.35em 0;color:#542e1d;text-wrap:balance}\n.ws-note p{margin:.45em 0 0;font-size:clamp(12px,1.36cqw,19px);text-wrap:pretty;line-height:1.46;font-weight:550;color:#734227}\n.ws-actions{width:100%;display:grid;gap:.8cqw;margin-top:auto}\n.ws-hint{font-size:clamp(11px,1.35cqw,19px);font-weight:750;color:#436540}\n.ws-hint[data-short=true]{color:#ae4228}\n.ws-actions button{border-radius:11px;padding:.5em .25em;min-height:clamp(40px,4.2cqw,56px);line-height:1.15}\n.ws-actions .ws-confirm{background:linear-gradient(#df6a35,#b13c20);box-shadow:inset 0 2px #ffc184,0 3px #802c1f;color:#fff3d8;font-size:clamp(14px,1.72cqw,24px)}\n.ws-actions .ws-confirm:disabled{opacity:1;background:#ddc7a1;color:#62442f;box-shadow:0 2px #ae8961}\n.ws-actions .ws-secondary,.ws-dose select{background:#f4dda9;color:#733a20;border:1px solid #c49c70;box-shadow:0 2px #bc8d5e}\n.ws-actions .ws-secondary:hover:enabled{background:#f7d48c}\n.ws-actions .ws-secondary[aria-pressed=true]{background:#17615d!important;color:#fff8d7;border-color:#154843}\n.ws-dose{font-size:clamp(11px,1.32cqw,18px);display:flex;align-items:center;justify-content:center;gap:.5em}\n.ws-dose #brush-dose{min-height:40px;max-width:100%;border-radius:8px;padding:3px;font-size:clamp(12px,1.4cqw,18px)}\n.ws-install .ws-art{animation:ws-pop .56s cubic-bezier(.2,.82,.31,1.14)}\n.ws-install i{position:absolute;pointer-events:none;left:10%;top:19%;height:4.6cqw;width:4.6cqw;background:#fffbe3;clip-path:polygon(50% 0,64% 35%,100% 50%,64% 64%,50% 100%,36% 64%,0 50%,36% 36%);opacity:0;animation:ws-star .7s ease-out}\n.ws-install i:nth-of-type(2){left:77%;top:50%;animation-delay:.12s}\n.ws-install i:nth-of-type(3){left:58%;top:10%;animation-delay:.19s}\n.ws-install i:nth-of-type(4){left:18%;top:67%;animation-delay:.08s}\n@keyframes ws-pop{0%{transform:scale(.78) translateY(-10%);filter:grayscale(1)}50%{transform:scale(1.1,.93)}80%{transform:scale(.98,1.05)}}\n@keyframes ws-star{0%{opacity:0;transform:scale(.2) translateY(80%)}35%{opacity:1}100%{opacity:0;transform:scale(1.25) translateY(-90%) rotate(35deg)}}\n.ws-trial{padding:1.1cqw 2cqw;background:#fff1ce;display:flex;flex-direction:column;align-items:center;gap:8px}\n.ws-trial #equipment-preview{max-width:min(100%,99dvh)}\n.ws-trial #bench-status{margin:0;text-align:center;line-height:1.3;text-wrap:balance}\n.ws-trial .bench-controls{justify-content:center;margin:0;gap:6px}\n@media(max-width:960px) and (orientation:landscape),(max-height:540px) and (orientation:landscape){\n dialog.stall-room{width:min(99vw,max(472px,calc((var(--ws-height) - 62px)*2.07)));border-width:2px;border-radius:14px}\n .stall-room header{padding:4px 1.6cqw}\n .ws-note{padding:1cqw 1.25cqw;gap:.65cqw}\n .ws-sample{max-height:9cqw}\n .ws-note h3{margin:.15em 0;font-size:clamp(15px,2.1cqw,21px)}\n .ws-note p{font-size:clamp(11px,1.5cqw,14px);line-height:1.27;margin-top:.3em}\n}\n@media(orientation:landscape) and (min-height:480px){\n .ws-sample{max-height:16cqw}\n .ws-note{gap:1.5cqw}\n .ws-actions{margin-top:0}\n}\n@media(orientation:landscape) and (max-height:380px){\n /* A larger share for the details keeps two-line descriptions and both actions on screen. */\n dialog.stall-room{width:min(99vw,calc((var(--ws-height) - 68px)*2.23))}\n .ws-layout{grid-template-columns:minmax(0,1fr) max(33%,162px)}\n .ws-note{padding:5px 7px 8px;gap:3px}\n .ws-note h3{font-size:14px;line-height:1.1}\n .ws-note p{margin:2px 0;line-height:1.2}\n .ws-sample{min-height:26px;max-height:8cqw}\n .ws-actions{gap:3px}\n .ws-actions button{min-height:36px;padding:.32em .1em}\n .ws-tag{padding-inline:.2em .45em;gap:.22em}\n}\n@media(max-width:960px) and (orientation:landscape) and (min-width:480px),(max-height:540px) and (orientation:landscape) and (min-width:480px){\n /* Keep the trial griddle and every control on screen together. */\n dialog.stall-room:has(.ws-trial){width:min(99vw,calc((var(--ws-height) - 80px)*16/9 + 196px))}\n .ws-trial{display:grid;grid-template-columns:minmax(0,1fr) clamp(166px,24cqw,195px);grid-template-rows:auto auto auto;gap:8px 1.4cqw;padding:1.3cqw}\n .ws-trial #equipment-preview{grid-area:1/1/-1/2;justify-self:center;max-width:min(100%,calc((var(--ws-height) - 82px)*16/9))}\n .ws-trial .bench-controls{display:grid;grid-template-columns:1fr 1fr}\n .ws-trial .bench-controls button{padding:4px 3px;line-height:1.2}\n .ws-trial #bench-status{font-size:12px;min-height:3.9em}\n}\n@media(orientation:portrait),(max-width:479px){\n dialog.stall-room{width:min(98vw,820px);border-width:2px;border-radius:16px}\n .stall-room nav button{padding:0 2cqw}\n .stall-room header{gap:1.4cqw;padding:8px 2cqw}\n .ws-wallet{padding-right:.55em}\n .ws-layout{display:flex;flex-direction:column}\n .ws-note{display:grid;grid-template-columns:27% minmax(0,1fr);border:0;text-align:left;padding:4cqw;gap:2.2cqw 4cqw}\n .ws-sample{height:23cqw;max-height:23cqw}\n .ws-state{font-size:clamp(11px,3.1cqw,18px)}\n .ws-note h3{font-size:clamp(18px,5.4cqw,30px);margin:.15em 0}\n .ws-note p{font-size:clamp(13px,3.5cqw,19px);margin:.15em 0}\n .ws-actions{grid-column:1/-1;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:2cqw}\n .ws-actions button{padding:.5em .7em;min-height:44px;font-size:clamp(12px,3.4cqw,20px)}\n .ws-actions .ws-confirm{font-size:clamp(14px,3.8cqw,23px)}\n .ws-hint{font-size:clamp(11px,3.05cqw,18px)}\n .ws-actions:has(.ws-secondary,.ws-dose) .ws-hint{grid-column:1/-1;grid-row:1;text-align:center}\n .ws-dose #brush-dose{min-height:44px;font-size:16px;min-width:0}\n .ws-tag{font-size:clamp(9px,2.6cqw,16px);gap:.25em;padding:.12em .45em .12em .18em}\n .ws-themes button{padding:0 1.2cqw;font-size:clamp(10px,3.15cqw,19px)}\n .ws-trial{padding:2.5cqw}\n .ws-trial .bench-controls{width:100%;display:grid;grid-template-columns:1fr 1fr}\n .ws-trial .bench-controls button{font-size:12px;padding:5px 7px}\n}\n@media(prefers-reduced-motion:reduce){.ws-slot *{animation:none!important;transition:none!important}}\n/* Keep the note above the plate in landscape, inline above Open in portrait. */\n#street-card{box-sizing:border-box;position:absolute;left:100%;top:0;width:73%;padding:1.1em 1.25em;border-radius:12px;background:#fff0d4;color:#60381f;box-shadow:0 6px 14px #26150638;border-left:5px solid #d58a41;font:500 clamp(13px,1.27cqw,19px)/1.38 system-ui,sans-serif;text-align:left}\n.street-heading{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 .75em;justify-content:space-between;line-height:1.32}\n#street-day{font-weight:700;color:#914323;font-size:.88em}\n#street-title{font-size:1.12em;color:#27584a}\n#street-intro{border-top:1px dashed #c99d70;margin:.5em 0 0;padding-top:.5em}\n#street-choice:not([hidden]){display:flex;gap:.5em;margin-top:.55em}\n#street-choice button{font-weight:700;flex:1;border-radius:8px;border:1px solid #aa7955;background:#fff7e9;color:#674029;min-height:40px}\n#street-choice button[aria-pressed=true]{background:#286553!important;color:#fff9e9;border-color:#205341}\n#street-choice button[aria-pressed=true]::before{content:\"✓ \"}\n@media(orientation:landscape) and (max-width:920px){\n #street-card{width:64%;padding:.72em .85em;top:3%;font-size:clamp(11px,1.76cqw,15px)}\n #street-choice button{min-height:36px;padding:.12em}\n}\n@media(orientation:portrait){\n #game-shell:not([data-screen=\"service\"])::after{background:linear-gradient(transparent 15%,#34241c 45%)}\n #game-shell[data-screen=\"summary\"]::after{background:linear-gradient(transparent 9%,#25302c 33%)}\n #lobby{top:31%;height:68%;overflow-y:auto;justify-content:safe center}\n #lobby>*{flex-shrink:0}\n #game-shell[data-screen=\"summary\"] #lobby{top:17%;height:82%}\n #street-card{position:static;width:100%;padding:.7em .85em;margin:0 0 .8em;font-size:clamp(12px,3.5cqw,18px)}\n #lobby-summary{margin:.18em 0 .6em}\n #management{margin-top:3.4cqw}\n #day-receipt{padding:2cqw 0;margin:1cqw 0 2cqw;gap:.6cqw 4cqw}\n}\n</style>");((art)=>{let language = 'zh';
function getLanguage() { return language; }
function setLanguage(value) { language = value; }
function initialLanguage(saved, system) {
    if (saved === 'zh' || saved === 'en')
        return saved;
    return /^zh(-|$)/i.test(system) ? 'zh' : 'en';
}
const english = {
    "按订单加蛋": "Add the eggs on the ticket",
    "摊匀所有鸡蛋后自动翻面": "Spread all the eggs to flip automatically",
    "摊匀后自动翻面": "Spread to auto-flip",
    "从蛋黄开始拖动，小料翻面后也能加": "Start at the yolk. You can add herbs and sesame after the flip.",
    "自动翻面完成": "Flipped automatically",
    "啪！苍蝇拍护住了食材": "Swat! Ingredients saved",
    "新手练习": "Practice",
    "从蛋黄开始拖动，把蛋液涂到整张饼": "Start on the yolk, then sweep over the pancake",
    "至少还要一颗蛋，按订单补齐再翻面": "Add the remaining egg before flipping",
    "这口锅还空着": "This griddle is empty",
    "饼边还在合拢，马上就能装袋": "Let the fold settle before bagging",
    "先把饼折好再装袋": "Fold the pancake before bagging it",
    "再点一次丢弃这张饼": "Tap again to discard this pancake",
    "收摊后可以切换模式": "Change recipe mode after closing.",
    "向上折饼": "Fold upwards",
    "按住饼的下沿，向上拖拢": "Hold the lower edge and drag up to wrap",
    "折好了，装进纸袋吧": "Wrapped! Put it in a paper bag.",
    "已展开，可以重新折饼": "Unwrapped. Fold it again when ready.",
    "展开煎饼": "Unwrap pancake",
    "沿铁板上的环形轨道拖动，补齐亮点附近的缺口": "Drag around the ring and fill the gaps by the dot",
    "拿一颗鸡蛋": "Pick up an egg",
    "点击蛋盘拿一颗鸡蛋": "Tap the egg tray to pick up one egg",
    "旋转刮板工作中": "SPREADER RUNNING",
    "厨具升级屋": "EQUIPMENT WORKSHOP",
    "免费试用台 · 只比较摊糊，不扣钱或库存": "FREE TRIAL \u00b7 BATTER ONLY \u00b7 NO COINS OR STOCK USED",
    "手动刮板": "Manual spreader",
    "亲手绕圈摊开": "Circle and spread by hand",
    "随时可以保留手动操作": "Manual play stays available",
    "自动旋转刮板": "Rotating spreader",
    "腾出手接单、补货、拦夹子": "Hands free for customers and claws",
    "鸡蛋、配料、折叠仍由你做": "Eggs, fillings and folds stay yours",
    "营业前可以关闭": "Switch off before service",
    "摊好了，试试另一种方式": "Spread! Try the other method",
    "自动旋转摊糊，观察刮板走过的地方": "Watch the rotating blade spread the batter",
    "按住铁板绕圈，亲手铺开面糊": "Hold and circle the griddle to spread by hand",
    "安装完成，下一局就能用！": "Installed! Ready for the next service!",
    "自动摊开中": "Spreading automatically",
    "旋转刮板正在绕圈，可先接单或补货": "The spreader is circling. Select an order or restock.",
    "折起左边": "Fold the left edge",
    "折起右边": "Fold the right edge",
    "托起下边": "Lift the bottom edge",
    "从左边拖向中间，包住馅料": "Drag the left edge to the middle",
    "从右边拖向中间，盖好饼边": "Drag the right edge to the middle",
    "从下边向上托起，完成最后一折": "Drag the bottom edge upward to finish",
    "按住发光的饼边，沿箭头拖到圆点": "Hold the glowing edge; drag along the arrow to the circle",
    "已退回上一折，可以重新拖折": "Last fold undone. Drag the edge again.",
    "这一边折好了，接着拖下一边": "Edge folded. Continue with the next edge.",
    "三折完成，装进纸袋吧": "Three folds done. Time to bag it!",
    "退回上一折": "Undo the last fold",
    "热煎饼": "HOT JIANBING",
    "敲开鸡蛋": "Tap to crack the egg",
    "拉开蛋壳": "Pull the shell open",
    "点蛋盘拿蛋": "Tap the tray to pick up an egg",
    "再点蛋盘放回": "Tap the tray again to put it back",
    "先打开手中的蛋，或再点蛋盘放回": "Open the held egg, or tap the tray again to put it back",
    "鸡蛋已放回，没有消耗库存": "Egg returned. No stock was used.",
    "拿好鸡蛋了，点饼面敲一下": "Egg picked up. Tap the pancake to crack it.",
    "按住蛋壳，向左或右拉开": "Hold the shell and pull left or right",
    "点饼面中央敲蛋，边缘容易滑落": "Tap nearer the middle of the pancake to crack the egg",
    "鸡蛋落到饼上了，从蛋黄开始摊匀": "Egg landed. Start at the yolk and spread it out.",
    "点饼面中央敲蛋，再按住向两侧拉开": "Tap the pancake to crack, then hold and pull to either side",
    "点蛋盘拿蛋，敲开并拉开蛋壳；共两个": "Pick up, crack and open two eggs, one at a time",
    "点饼面中央敲一下 · 再点蛋盘可放回": "Tap the pancake to crack \u00b7 Tap the tray to return",
    "库存充足": "Stock full", "新鲜食材": "FRESH FOOD", "补满": "Full!", "夹子收好啦": "Claw retracted!", "有人用夹子偷吃！快点夹子！": "A sneaky claw! Tap it!", "叮！夹子收回去，想吃得先点单！": "Clink! Retract that claw and order first!", "请先交餐或清空铁板，再切换模式": "Serve or clear the griddle before changing mode", "模式已切换，顾客已重新点单": "Mode changed. Customers have reordered.",
    "点击加一份": "Tap to add one portion", "请先完成箭头指向的步骤": "Follow the arrow to finish this step first", "练习不限时，可丢弃重来": "Untimed practice. Discard to start again.", "跳过教程": "Skip tutorial", "点击面糊壶，开始制作": "Tap the batter pitcher to begin", "加入双蛋": "Add two eggs", "点击鸡蛋两次，订单需要两个蛋": "Tap eggs twice: this order needs two", "撒上葱花": "Add scallions", "点击葱花桶，加一份葱花": "Tap scallions to add one portion", "加入甜面酱": "Add sweet sauce", "点击甜面酱桶，加一份酱": "Tap sweet sauce to add one portion", "放入果篦儿": "Add guobier crisp", "点击脆片托盘，加一片果篦儿": "Tap the crisp tray to add one sheet",
    "配料不对哦……请清空铁板重试": "Wrong recipe. Try another pancake.", "果篦儿，加好了": "Guobier crisp added", "装饰与经营": "Decorate & grow", "新手教程": "Tutorial", "退出教程": "Exit tutorial", "游戏控制": "Game controls", "每种最多五份": "Up to five portions of each ingredient", "天津模式不提供这种配料": "This ingredient is unavailable in Tianjin mode", "纯血天津人模式": "Tianjin Purist Mode", "街角小店": "Neighborhood shop", "街角煎饼摊": "Street stall", "手作热煎饼": "Fresh Jianbing", "实操新手教程": "HANDS-ON TUTORIAL", "抹匀鸡蛋": "Spread the egg", "按住饼面来回拖动，把蛋液抹匀再翻面": "Drag over the pancake to spread the egg before flipping", "先加鸡蛋，并拖动抹匀蛋液": "Add egg, then drag to spread it evenly", "浏览器无法保存，进度仅在本次打开期间保留": "Storage unavailable: progress lasts only while this page is open", "教程完成": "Tutorial complete", "完成练习，准备正式开摊！": "Practice complete. Ready for business!", "练习不计收入，也不消耗顾客耐心": "Practice has no income or patience loss", "进入正式营业": "Start real service", "福": "FU",
    "煎饼摊传奇": "JIANBING LEGEND",
    "街角烟火 · 第一天": "STREET CORNER · DAY 1",
    "今日收入": "REVENUE",
    "剩余时间": "TIME LEFT",
    "顾客满意": "RATING",
    "学生": "Student",
    "上班族": "Office worker",
    "老街坊": "Neighbor",
    "当前订单": "CURRENT ORDER",
    "手作热煎饼 · 现做现吃": "HANDCRAFTED · FRESH FROM THE GRIDDLE",
    "街角烟火": "A LITTLE STALL. A WARM NEIGHBORHOOD.",
    "一张热煎饼，留住街坊的好胃口。": "Good food. Familiar faces. Your corner of the street.",
    "摊饼": "Spread",
    "配料": "Fill",
    "打包": "Serve",
    "点击实物 · 拖动制作 · 按订单交餐": "Tap ingredients · Drag to cook · Serve their order",
    "开始营业": "OPEN THE STALL",
    "三分钟一局 · 中英双语 · 无需下载": "3-minute days · Chinese / English · Play in your browser",
    "休息一下": "TAKE A BREATHER",
    "炉火等你回来": "Your stall will be waiting.",
    "时间、顾客耐心和补货都已暂停": "Time, patience and restocking are paused.",
    "继续营业": "RESUME COOKING",
    "暂停": "Pause",
    "辛苦啦，老板！": "A good day’s work.",
    "完成订单": "ORDERS SERVED",
    "开启声音": "Turn sound on",
    "关闭声音": "Turn sound off",
    "横屏体验更好，转动手机后再开摊": "Turn your phone sideways for a better cooking experience",
    "倒入面糊": "Pour the batter",
    "点击面糊桶，开始制作": "Tap the batter pail to begin",
    "摊开煎饼": "Spread the pancake",
    "按住铁板绕圈移动，让面糊铺满": "Hold and circle the griddle to spread the batter",
    "加入蛋与小料": "Add egg and toppings",
    "可以翻面了": "Ready to flip",
    "按订单加入鸡蛋和小料": "Add the ordered eggs and herbs",
    "点击铲子，把煎饼翻过来": "Tap the spatula to flip the pancake",
    "补齐订单配料": "Complete the filling",
    "左右刷开，再换一行，铺满大半张饼": "Brush across, then move down. Cover most of the pancake.",
    "加一份甜面酱": "Add sweet sauce",
    "点甜面酱，先把酱放到饼上": "Tap the sweet sauce to add it",
    "拖动刷酱，刷到喜欢的浓淡就收手": "Brush to taste. Lift whenever you like.",
    "刷匀酱料": "Brush the sauce",
    "可以折叠了": "Ready to fold",
    "发光的食材是这张订单还缺的": "Glowing ingredients are still needed for this order",
    "按住饼面拖动，将酱料刷匀": "Hold and drag on the pancake to brush the sauce",
    "点击折叠，开始三步拖折": "Tap Fold, then drag the three edges",
    "正在折叠": "Folding…",
    "装进纸袋": "Bag it up",
    "稍等一下，热煎饼马上包好": "Just a moment while the pancake folds",
    "点击纸袋，准备交给顾客": "Tap the paper bag, then serve your customer",
    "交给这位顾客": "Serve your customer",
    "点击橙色名牌的顾客交餐": "Tap the customer with the orange nameplate",
    "煎饼摊传奇 · 街角烟火": "Jianbing Legend · Street Corner",
    "煎 饼 摊 传 奇": "JIANBING LEGEND",
    "街 角 烟 火  ·  第一日": "STREET CORNER · DAY 1",
    "煎饼真香": "So tasty!",
    "声": "SFX",
    "正在制作": "Preparing",
    "点击接单": "Select order",
    "老板，补个货！": "Boss, restock!",
    "空": "Empty",
    "街角煎饼": "Jianbing",
    "刮板": "Spreader",
    "铲子 · 翻面": "Flip",
    "折叠": "Fold",
    "纸袋": "Bag",
    "丢弃": "Discard",
    "热": "HOT",
    "今日小账": "Today’s tally",
    "哎哟！不敢啦": "Ouch! I’ll stop!",
    "点击左侧面糊开始": "Click the batter on the left to begin",
    "加鸡蛋、葱花和芝麻 → 点铲子翻面": "Add egg, scallions or sesame as ordered → Flip",
    "点击纸袋打包": "Click the paper bag to pack",
    "点击目标顾客交餐": "Click the selected customer to serve",
    "今日收摊": "Day complete",
    "街角烟火 · 煎饼摊传奇": "Jianbing Legend · Street Corner",
    "营业成绩已保存在本机（浏览器允许时）": "Day saved locally when browser storage is available",
    "1  点击面糊，按住铁板拖动摊匀": "1  Click batter, then drag on the griddle to spread",
    "2  加鸡蛋 → 铲子翻面 → 按订单加配料": "2  Add egg → Flip → Add the ordered ingredients",
    "3  拖动刷酱 → 折叠 → 装袋 → 点顾客": "3  Drag to brush sauce → Fold → Bag → Serve",
    "老板能补满食材；看到偷吃的手，快拍！": "Ask the boss to restock. Tap sneaking hands!",
    "再开一天": "Play another day",
    "开摊，来一张热乎的": "Open the stall",
    "先完成或丢弃这一张": "Finish or discard this pancake first",
    "先倒面糊，拖动刮板摊匀": "Pour batter, then drag to spread it evenly",
    "最多加两个鸡蛋": "Two eggs maximum",
    "摊开饼后再撒料": "Spread the pancake before adding toppings",
    "先加鸡蛋，用铲子翻面": "Add egg, then use the spatula to flip",
    "这一份已经加过啦": "You already added that ingredient",
    "用完了，叫右侧老板补货": "Out of stock. Ask the boss on the right to restock",
    "开摊啦！点击顾客接单，照着订单做一张热煎饼。": "Open for business! Select a customer and follow their order.",
    "先折叠装袋，再点顾客交餐": "Fold and bag first, then click a customer to serve",
    "配料不对哦……只付 ¥3，注意不要香菜和双蛋": "Wrong ingredients: ¥3 only. Check no cilantro and double eggs!",
    "啪！小手收好，想吃得先点单！": "Slap! Keep your hands back and place an order!",
    "有人伸手偷吃！快拍回去！": "A sneaking hand! Tap it before food goes missing!",
    "哎呀，被顺走两份小料！": "Oh no! Up to two portions were stolen!",
    "已接单，请看铁板上方的完整订单": "Order selected. Check the full list above the griddle.",
    "老板：来了来了，五秒补齐！": "Boss: On my way! Restocked in five seconds.",
    "老板：库存还满着，或正在路上！": "Boss: Stock is full, or I’m already on my way!",
    "翻面完成，开始刷酱加配料": "Flipped! Brush sauce and add ingredients.",
    "先摊匀并加至少一个鸡蛋": "Spread evenly and add at least one egg first",
    "折起来，香气包住！": "Folded! All that aroma wrapped inside.",
    "先翻面；加酱后请拖动刷匀": "Flip first; drag to spread any sauce evenly",
    "装袋完成，点击顾客交餐": "Bagged! Click a customer to serve.",
    "先折叠好，再装袋": "Let the fold finish before bagging",
    "清空铁板，已用食材不会退回": "Griddle cleared. Used ingredients are not refunded.",
    "直接按住铁板移动，摊饼或刷酱": "Drag on the griddle to spread batter or brush sauce",
    "不要香菜": "NO cilantro",
    "煎饼摊传奇：点击食材、拖动摊饼、点击工具和顾客": "Jianbing Legend: select ingredients, drag to spread, and click tools or customers",
    "鼠标或触屏操作。点击面糊，绕圈摊开。点蛋盘拿蛋，在饼上敲开并向左或右拉开蛋壳，从蛋黄开始摊匀；再点蛋盘可放回未打开的蛋。随后翻面、加料、刷酱，从饼的下沿向上拖一次；折叠工具可展开煎饼。装袋后点击顾客交餐。点击老板补货，点击偷吃的夹子阻止偷吃。": "Use a mouse or touchscreen. Circle to spread the batter. Pick up an egg, tap the pancake to crack it, and pull the shell left or right. Start at the yolk and spread it. Tap the egg tray again to return an unopened egg. Then flip, fill and brush. Drag up once from the lower edge. Tap Fold again to unwrap. Bag and serve. Click the boss to restock and tap sneaky claws."
};
const foodEnglish = { batter: 'Batter', egg: 'Egg', scallion: 'Scallions', cilantro: 'Cilantro', sesame: 'Sesame', sweet: 'Sweet sauce', chili: 'Chili sauce', crisp: 'Guobier crisp', ham: 'Ham', pork: 'Pork', sausage: 'Sausage', lettuce: 'Lettuce', chicken: 'Chicken', youtiao: 'Youtiao' };
const foodChinese = { batter: '面糊', egg: '鸡蛋', scallion: '葱花', cilantro: '香菜', sesame: '芝麻', sweet: '甜面酱', chili: '辣椒酱', crisp: '果篦儿', ham: '火腿', pork: '里脊', sausage: '烤肠', lettuce: '生菜', chicken: '鸡柳', youtiao: '果子' };
function foodLabel(id, tianjin = false) { if (tianjin && id === 'crisp')
    return language === 'en' ? 'Guobier' : '果篦儿'; return (language === 'en' ? foodEnglish : foodChinese)[id] || id; }
function t(text) {
    if (language === 'zh')
        return text;
    if (english[text])
        return english[text];
    for (const [id, label] of Object.entries(foodChinese)) {
        if (text === label + '，加好了')
            return foodEnglish[id] + ' added';
        if (text.startsWith(label + ' ') && /^\d+$/.test(text.slice(label.length + 1)))
            return foodEnglish[id] + text.slice(label.length);
    }
    let m;
    if ((m = text.match(/^快点夹子！ ([\d.]+)$/)))
        return `Tap claw! ${m[1]}s`;
    if ((m = text.match(/^¥ (\d+)   ·   (\d+) 秒   ·   满意 (\d+)$/)))
        return `¥ ${m[1]} · ${m[2]}s · Rating ${m[3]}`;
    if ((m = text.match(/^补货中 ([\d.]+)s$/)))
        return `Restocking ${m[1]}s`;
    if ((m = text.match(/^出餐 (\d+)  ·  离开 (\d+)$/)))
        return `Served ${m[1]} · Left ${m[2]}`;
    if ((m = text.match(/^快拍手！ ([\d.]+)$/)))
        return `Tap hand! ${m[1]}s`;
    if ((m = text.match(/^按住铁板拖动摊开 (\d+)%$/)))
        return `Drag on the griddle to spread · ${m[1]}%`;
    if ((m = text.match(/^照订单加配料 · 拖动刷酱 (\d+)% → 折叠$/)))
        return `Add ordered toppings · Drag to brush sauce ${m[1]}% → Fold`;
    if ((m = text.match(/^收入 ¥(\d+)  ·  出餐 (\d+) 份$/)))
        return `Revenue ¥${m[1]} · Served ${m[2]}`;
    if ((m = text.match(/^顾客满意度 (\d+) \/ 100$/)))
        return `Customer rating ${m[1]} / 100`;
    if ((m = text.match(/^真香！收到 ¥(\d+)，满意度 (\d+)$/)))
        return `Delicious! Earned ¥${m[1]} · Rating ${m[2]}`;
    return text;
}

const storySizes = [0, 4, 1, 3, 2, 3, 0];
function readNeighborhood(value) {
    const rawStep = value?.step, rawMask = value?.served;
    const valid = typeof rawStep === 'number' && Number.isInteger(rawStep) && rawStep >= 1 && rawStep <= 6;
    const step = valid ? rawStep : 1;
    const limit = 1 << storySizes[step];
    let served = valid && typeof rawMask === 'number' && Number.isInteger(rawMask) && rawMask >= 0 && rawMask < limit ? rawMask : 0;
    if (step === 1 && ((served + 1) & served) !== 0)
        served = 0; // the opening tickets are sequential
    return { step, served, signature: value?.signature === 'egg' ? 'egg' : 'crisp' };
}
function storyCount(s) {
    let count = 0;
    for (let bits = s.served; bits; bits = bits >>> 1)
        count += bits & 1;
    return count;
}
function storyTitle(s, zh) {
    const names = zh ? ['', '第一笔生意', '老李的老样子', '早高峰', '招牌试吃', '街坊团单', '街坊招牌'] :
        ['', 'First orders', 'Mr Li returns', 'Morning rush', 'Taste test', 'Group order', 'House special'];
    return names[s.step];
}
function storySignature(s, zh) {
    return s.signature === 'egg' ? (zh ? '双蛋' : 'Double egg') : (zh ? '双脆' : 'Double crisp');
}
function storyProgress(s, zh) {
    const label = storyTitle(s, zh);
    return s.step === 6 ? label + ' · ' + storySignature(s, zh) : label + '  ' + storyCount(s) + '/' + storySizes[s.step];
}
function storyIntro(s, zh) {
    const special = storySignature(s, zh);
    const cn = ['', '做好四张入门单。攒够 12 元就能买保温台。', '老李又来了。葱花、薄脆，照旧不要香菜。', '三位街坊赶早班，认准标着早班的订单。', '选一款招牌，做给两位街坊尝尝。', '老李带了两位朋友来！三份' + special + '，小料各不相同。', '街坊记住了你的' + special + '饼。接下来，自由经营。'];
    const en = ['', 'Serve four starter tickets. ¥12 buys a warmer.', 'Mr Li wants scallions and a crisp. No cilantro.', 'Serve the three rush tickets before work.', 'Pick a special for two neighbors to taste.', 'Three ' + special.toLowerCase() + ' orders, each with different toppings.', 'Your ' + special.toLowerCase() + ' is a local favorite. Keep cooking!'];
    if (s.step === 4 && storyCount(s) === 1)
        return zh ? '再做一份' + special + '，让第二位街坊尝尝。' : 'Make one more ' + special.toLowerCase() + ' for the second taster.';
    if (s.step <= 5 && storyCount(s) === storySizes[s.step])
        return zh ? '目标完成！收摊后开启下一段。' : 'Goal met! Close to move on.';
    return (zh ? cn : en)[s.step];
}
function storyGuest(step, slot, zh) {
    if (step === 1)
        return slot === 2 ? (zh ? '老李' : 'Mr Li') : '';
    if (step === 2)
        return zh ? '老李 · 老样子' : 'Mr Li · Usual';
    const tag = (zh ? ['', '', '', '早班', '试吃', '团单'] : ['', '', '', 'Rush', 'Taste', 'Group'])[step];
    if (step === 5 && slot === 0)
        return zh ? '团单 1 · 老李' : 'Group 1 · Li';
    return tag + ' ' + (slot + 1);
}
class StoryShift {
    constructor(state) {
        this.state = state;
        this.settled = false;
        this.step = state.step;
        this.mask = state.served;
        this.required = storySizes[this.step];
    }
    get complete() { return this.required > 0 && this.mask === (1 << this.required) - 1; }
    get rush() { return this.step === 3 && !this.complete; }
    nextSlot(queue) {
        for (let slot = 0; slot < this.required; slot++) {
            if (!(this.mask & (1 << slot)) && !queue.some(c => c.storySlot === slot))
                return slot;
        }
        return undefined;
    }
    ticket(slot) {
        const base = { batter: 1, egg: 1, sweet: 1, crisp: 1 };
        const look = [2, 1, 0][slot];
        if (this.step === 2)
            return { recipe: { ...base, scallion: 1 }, look: 2 };
        if (this.step === 3) {
            const orders = [{ ...base, scallion: 1 }, { ...base, egg: 2, cilantro: 1 }, { batter: 1, egg: 1, sweet: 1, chili: 1, youtiao: 1 }];
            return { recipe: orders[slot], look: [1, 0, 2][slot] };
        }
        base[this.state.signature] = 2;
        if (slot === 0)
            base.scallion = 1;
        if (slot === 1)
            base.cilantro = 1;
        if (slot === 2)
            base.chili = 1;
        return { recipe: base, look };
    }
    record(c) {
        const slot = c.storySlot;
        if (this.settled || slot === undefined || slot < 0 || slot >= this.required)
            return;
        this.mask |= 1 << slot;
        this.state.served = this.mask;
    }
    settle() {
        if (this.settled || !this.complete || this.state.step !== this.step)
            return false;
        this.settled = true;
        this.state.step++;
        this.state.served = 0;
        return true;
    }
    report(zh) {
        if (!this.complete)
            return zh ? '还有订单没完成，下次继续。' : 'Finish the remaining orders next shift.';
        const special = storySignature(this.state, zh);
        const cn = ['', '老李说明早还来。', '老李把你的摊子推荐给了早班同事。', '早班客人想尝尝你的招牌。', '两位街坊都选中了' + special + '！', '三份都送到啦！' + special + '成了街坊招牌。'];
        const en = ['', 'Mr Li will be back tomorrow.', 'Mr Li has told the morning crew.', 'The crew wants to try your special.', 'Both tasters picked ' + special.toLowerCase() + '!', 'All three served! ' + special + ' is your signature.'];
        return (zh ? cn : en)[this.step];
    }
}


const kitchenTools = ['meteredBrush', 'heavyPlate', 'supplyCart', 'swatter'];
const decorations = [
    { id: 'sign', zh: '手写招牌', en: 'Hand-painted sign', cost: 35, charm: 2, festival: '' },
    { id: 'plant', zh: '桌边绿植', en: 'Counter plants', cost: 60, charm: 3, festival: '' },
    { id: 'awning', zh: '暖色遮阳棚', en: 'Warm canvas awning', cost: 100, charm: 5, festival: '' },
    { id: 'spring', zh: '春节限定 · 红灯笼', en: 'Spring Festival · Lanterns', cost: 45, charm: 4, festival: 'spring' },
    { id: 'dragon', zh: '端午限定 · 粽叶挂饰', en: 'Dragon Boat · Leaf charms', cost: 45, charm: 4, festival: 'dragon' },
    { id: 'autumn', zh: '中秋限定 · 月兔灯', en: 'Mid-Autumn · Moon lantern', cost: 45, charm: 4, festival: 'autumn' },
    { id: 'spring-reward', zh: '春节奖励 · 福字', en: 'Spring reward · Fortune', cost: 0, charm: 3, festival: 'spring' },
    { id: 'dragon-reward', zh: '端午奖励 · 彩绳', en: 'Dragon Boat reward · Ribbons', cost: 0, charm: 3, festival: 'dragon' },
    { id: 'autumn-reward', zh: '中秋奖励 · 星灯', en: 'Mid-Autumn reward · Stars', cost: 0, charm: 3, festival: 'autumn' }
];
function freshProfile() { return { version: 1, story: readNeighborhood(), recordStreak: 0, brushSetting: 2, kitchenOwned: [], kitchenEnabled: [], wallet: 0, shop: false, owned: [], equipped: [], festival: 'spring', events: { spring: 0, dragon: 0, autumn: 0 }, mode: 'classic', days: 1, tutorial: false, rotorOwned: false, rotorOn: false, warmerOwned: false, warmerOn: false, panCount: 1, flipperOwned: false, flipperOn: false }; }
function restoreProfile(raw) { const p = freshProfile(); try {
    const v = JSON.parse(raw || 'null');
    if (!v || v.version !== 1)
        return p;
    const n = (x) => typeof x === 'number' && Number.isFinite(x) ? Math.min(1e8, Math.max(0, Math.floor(x))) : 0;
    p.story = readNeighborhood(v.story);
    p.brushSetting = v.brushSetting === 1 || v.brushSetting === 3 ? v.brushSetting : 2;
    p.kitchenOwned = kitchenTools.filter(id => Array.isArray(v.kitchenOwned) && v.kitchenOwned.includes(id));
    p.kitchenEnabled = p.kitchenOwned.filter(id => Array.isArray(v.kitchenEnabled) && v.kitchenEnabled.includes(id));
    p.wallet = n(v.wallet);
    p.recordStreak = n(v.recordStreak);
    p.panCount = Math.min(3, Math.max(1, n(v.panCount)));
    p.flipperOwned = v.flipperOwned === true;
    p.flipperOn = p.flipperOwned && v.flipperOn === true;
    p.rotorOwned = v.rotorOwned === true;
    p.rotorOn = p.rotorOwned && v.rotorOn === true;
    p.warmerOwned = v.warmerOwned === true;
    p.warmerOn = p.warmerOwned && v.warmerOn === true;
    p.shop = v.shop === true;
    p.days = Math.max(1, n(v.days));
    p.tutorial = v.tutorial === true;
    p.mode = v.mode === 'tianjin' ? 'tianjin' : 'classic';
    p.festival = ['spring', 'dragon', 'autumn'].includes(v.festival) ? v.festival : 'spring';
    p.owned = Array.isArray(v.owned) ? [...new Set(v.owned.filter((id) => decorations.some(d => d.id === id)))] : [];
    p.equipped = Array.isArray(v.equipped) ? [...new Set(v.equipped.filter((id) => p.owned.includes(id)))] : [];
    for (const f of ['spring', 'dragon', 'autumn'])
        p.events[f] = n(v.events?.[f]);
    return p;
}
catch {
    return p;
} }
function charm(p) { return decorations.filter(d => p.equipped.includes(d.id)).reduce((sum, d) => sum + d.charm, 0); }
function patienceMultiplier(p) { return 1 + Math.min(50, charm(p) * 2) / 100; }
function purchase(p, id) { const d = decorations.find(d => d.id === id); if (!d || p.owned.includes(id) || d.id.endsWith('-reward') || p.wallet < d.cost || (d.festival && d.festival !== p.festival))
    return false; p.wallet -= d.cost; p.owned.push(id); p.equipped.push(id); return true; }
function openShop(p) { if (p.shop || p.wallet < 180)
    return false; p.wallet -= 180; p.shop = true; return true; }
function rewardService(p, earned, correct) { p.wallet += earned; if (correct) {
    p.events[p.festival]++;
    const id = p.festival + '-reward';
    if (p.events[p.festival] >= 6 && !p.owned.includes(id)) {
        p.owned.push(id);
        p.equipped.push(id);
    }
} }
// A second local copy protects the most recent completed transaction, not a live pan.
const progressKey = 'jianbing-legend:progress';
const backupKey = progressKey + ':backup';
function snapshotState(raw) {
    if (raw === null)
        return 'empty';
    try {
        const value = JSON.parse(raw);
        if (Number.isInteger(value?.version) && value.version > 1)
            return 'newer';
        if (value?.version === 1 && Number.isFinite(value.wallet) && value.wallet >= 0)
            return 'ok';
    }
    catch { }
    return 'invalid';
}
class ProfileStore {
    constructor(getStorage) {
        this.expected = null;
        this.status = 'ok';
        let raw = null;
        try {
            this.storage = getStorage();
            raw = this.expected = this.storage.getItem(progressKey);
            const state = snapshotState(raw);
            if (state === 'newer')
                this.status = 'newer';
            else if (state !== 'ok') {
                const backup = this.storage.getItem(backupKey);
                if (snapshotState(backup) === 'ok') {
                    raw = backup;
                    this.status = 'restored';
                }
                else if (state === 'invalid' || backup !== null)
                    this.status = 'invalid';
            }
        }
        catch {
            this.status = 'unavailable';
            this.storage = undefined;
        }
        this.profile = restoreProfile(raw);
    }
    save() {
        if (!this.storage || this.status === 'invalid' || this.status === 'newer' || this.status === 'changed')
            return false;
        const raw = JSON.stringify(this.profile);
        try {
            // Another tab may have completed a day since this copy was loaded.
            if (this.storage.getItem(progressKey) !== this.expected) {
                this.status = 'changed';
                return false;
            }
            if (raw === this.expected && this.status === 'ok')
                return true;
            this.storage.setItem(progressKey, raw);
            this.expected = raw;
            this.status = 'ok';
        }
        catch {
            this.status = 'unavailable';
            return false;
        }
        try {
            this.storage.setItem(backupKey, raw);
        }
        catch {
            this.status = 'no-backup';
        }
        return true;
    }
}





const foods = [
    ['batter', '面糊', '#efcf84'], ['egg', '鸡蛋', '#ffca46'], ['scallion', '葱花', '#74a638'], ['cilantro', '香菜', '#397842'], ['sesame', '芝麻', '#f6dd9c'], ['sweet', '甜面酱', '#814127'], ['chili', '辣椒酱', '#ce472c'], ['crisp', '果篦儿', '#e5a243'], ['ham', '火腿', '#d97d70'], ['pork', '里脊', '#b97945'], ['sausage', '烤肠', '#a94d30'], ['lettuce', '生菜', '#83ad43'], ['chicken', '鸡柳', '#dca154'], ['youtiao', '果子', '#dba751']
];
function stockCapacity(id) { return id === 'egg' ? 12 : 8; }
class Inventory {
    constructor(refillSeconds = 5) {
        this.refillSeconds = refillSeconds;
        this.stock = Object.fromEntries(foods.map(([id]) => [id, stockCapacity(id)]));
        this.refill = 0;
        this.refillFoods = [];
    }
    take(id, n = 1) { if (this.stock[id] < n)
        return false; this.stock[id] -= n; return true; }
    request() { if (this.refill || !foods.some(([id]) => this.stock[id] < stockCapacity(id)))
        return false; this.refillFoods = foods.filter(([id]) => this.stock[id] < stockCapacity(id)).map(([id]) => id); this.refill = this.refillSeconds; return true; }
    tick(dt) { if (this.refill > 0) {
        this.refill = Math.max(0, this.refill - dt);
        if (!this.refill)
            for (const [id] of foods)
                this.stock[id] = stockCapacity(id);
    } }
}
// Twenty-five sample areas describe the real coating, independent of input distance.
const eggAreas = [{ x: 640, y: 502 }, ...Array.from({ length: 8 }, (_, i) => ({ x: 640 + Math.cos(i / 8 * Math.PI * 2) * 73, y: 502 + Math.sin(i / 8 * Math.PI * 2) * 32 })), ...Array.from({ length: 16 }, (_, i) => ({ x: 640 + Math.cos(i / 16 * Math.PI * 2) * 145, y: 502 + Math.sin(i / 16 * Math.PI * 2) * 63 }))];
const swatAt = 3 - .42;
function theftReach(remaining) { return remaining < .8 ? Math.max(0, remaining / .8) : Math.min(1, (3 - remaining) / 1.1); }
const eggSettleTime = .28;
const cookTimes = { ready: 4, scorch: 48, char: 78 };
const saltyDose = 1.55;
const sauceAreas = Array.from({ length: 21 * 15 }, (_, i) => ({ x: 640 + (i % 21 - 10) * 19, y: 502 + (Math.floor(i / 21) - 7) * 12 }))
    .filter(({ x, y }) => ((x - 640) / 196) ** 2 + ((y - 502) / 84) ** 2 <= 1);
const sauceGoal = Math.ceil(sauceAreas.length * .65);
class Cooking {
    constructor(meteredBrush = false, heavyPlate = false, brushLimit = 1) {
        this.meteredBrush = meteredBrush;
        this.heavyPlate = heavyPlate;
        this.brushLimit = brushLimit;
        this.flippedFor = 1;
        this.stage = 'empty';
        this.ingredients = {};
        this.underside = {};
        this.eggLayers = [];
        this.heldEgg = null;
        this.eggGrabX = null;
        this.eggLast = null;
        this.eggStrokeBreak = true;
        this.spread = 0;
        this.batterSectors = Array(16).fill(false);
        this.batterAngle = null;
        this.sauce = 0;
        this.strokes = [];
        this.sauceDose = 0;
        this.brushTravel = 0;
        this.brushTail = [];
        // Limit stored paint by spatial cells. Accepted brush travel still adds seasoning after a cell is opaque.
        this.sauceVisits = new Map();
        this.brushRun = 0;
        // While the yolk is falling, keep only the current drag's bounded preview, separate for each egg.
        this.settlingStrokes = new Map();
        this.sauceCovered = new Set();
        this.brushTip = null;
        this.batterTrail = [];
        this.batterTip = null;
        this.heat = 0;
        this.foldTime = 0;
        this.foldProgress = 0;
        this.foldDragging = false;
        this.foldGrab = null;
        this.rotorAngle = 0;
        this.rotorDeploy = 0;
        this.rollingBack = false;
    }
    get scorchAt() { return cookTimes.scorch + (this.heavyPlate ? 20 : 0); }
    get charAt() { return cookTimes.char + (this.heavyPlate ? 25 : 0); }
    get doneness() { return this.heat < cookTimes.ready ? 'raw' : this.heat < this.scorchAt ? 'ready' : this.heat < this.charAt ? 'scorched' : 'charred'; }
    get brushReach() { return Math.max(100, (this.brushLimit - .08) * 1000); }
    get salty() { return this.sauceDose > saltyDose; }
    // Allow a little more than a full-width pass before the existing salt penalty.
    get nearSalty() { return !this.meteredBrush && !this.salty && this.sauceDose >= saltyDose - .42; }
    get browning() { return Math.min(1, this.heat / 12); }
    get charring() { return Math.max(0, Math.min(1, (this.heat - (this.scorchAt - 10)) / (this.charAt - this.scorchAt + 10))); }
    addSauceDose(amount) { this.sauceDose = this.meteredBrush ? Math.min(this.brushLimit, this.sauceDose + amount) : this.sauceDose + amount; }
    get eggSpread() { return this.eggLayers.length ? Math.min(...this.eggLayers.map(e => e.spread)) : 0; }
    add(id, inventory, autoFlip = false) {
        if (id === 'egg')
            return this.pickEgg(inventory);
        if (this.heldEgg)
            return '先打开手中的蛋，或再点蛋盘放回';
        if (id === 'batter') {
            if (this.stage !== 'empty')
                return '先完成或丢弃这一张';
        }
        else if (id === 'scallion' || id === 'sesame' || id === 'cilantro') {
            if (this.stage !== 'egg' && this.stage !== 'flipped')
                return '摊开饼后再撒料';
        }
        else if (this.stage !== 'flipped')
            return autoFlip ? '摊匀所有鸡蛋后自动翻面' : '先加鸡蛋，用铲子翻面';
        if ((this.ingredients[id] || 0) >= 5)
            return '每种最多五份';
        if (!inventory.take(id))
            return '用完了，叫右侧老板补货';
        this.ingredients[id] = (this.ingredients[id] || 0) + 1;
        if (id === 'batter')
            this.stage = 'batter';
        if (id === 'sweet' || id === 'chili')
            this.addSauceDose(.08);
        if (this.stage === 'egg')
            this.underside[id] = (this.underside[id] || 0) + 1;
        return `${foods.find(f => f[0] === id)[1]}，加好了`;
    }
    pickEgg(inventory) {
        if (this.heldEgg) {
            this.heldEgg = null;
            this.releaseEgg();
            return '鸡蛋已放回，没有消耗库存';
        }
        if (this.stage !== 'egg')
            return '先倒面糊，拖动刮板摊匀';
        if ((this.ingredients.egg || 0) >= 5)
            return '每种最多五份';
        if (inventory.stock.egg < 1)
            return '用完了，叫右侧老板补货';
        this.heldEgg = { phase: 'held', x: 640, y: 490, open: 0 };
        this.endStroke();
        return '拿好鸡蛋了，点饼面敲一下';
    }
    beginEgg(x, y) {
        const egg = this.heldEgg;
        if (!egg || !Number.isFinite(x) || !Number.isFinite(y))
            return false;
        if (egg.phase === 'held') {
            if (((x - 640) / 172) ** 2 + ((y - 502) / 72) ** 2 > 1)
                return false;
            egg.phase = 'cracked';
            egg.x = x;
            egg.y = y;
            egg.open = 0;
        }
        else if (Math.abs(x - egg.x) > 85 || Math.abs(y - (egg.y - 20)) > 65)
            return false;
        this.eggGrabX = x;
        return true;
    }
    pullEgg(x, y, inventory) {
        const held = this.heldEgg;
        if (!held || held.phase !== 'cracked' || this.eggGrabX === null || !Number.isFinite(x) || !Number.isFinite(y) || Math.abs(y - held.y) > 85)
            return false;
        held.open = Math.min(1, Math.abs(x - this.eggGrabX) / 42);
        if (held.open < 1)
            return false;
        // Stock and recipe change together only after a complete manual opening.
        if (!inventory.take('egg')) {
            this.heldEgg = null;
            this.releaseEgg();
            return false;
        }
        this.ingredients.egg = (this.ingredients.egg || 0) + 1;
        this.underside.egg = (this.underside.egg || 0) + 1;
        this.eggLayers.push({ x: held.x, y: held.y, age: 0, spread: 0, broken: false, loaded: false, covered: eggAreas.map(() => false), strokes: [] });
        this.heldEgg = null;
        this.releaseEgg();
        this.endStroke();
        return true;
    }
    releaseEgg() { this.eggGrabX = null; if (this.heldEgg)
        this.heldEgg.open = 0; }
    endStroke() { this.settlingStrokes.clear(); this.brushTip = null; this.batterTip = null; this.eggStrokeBreak = true; this.eggLast = null; this.batterAngle = null; for (const egg of this.eggLayers)
        egg.loaded = false; }
    drag(x, y, distance) {
        if (this.heldEgg)
            return;
        if (this.stage === 'batter')
            this.spreadBatter(x, y, distance);
        else if (this.stage === 'egg' && this.ingredients.egg)
            this.spreadEgg(x, y, distance);
        else if (this.stage === 'flipped' && (this.ingredients.sweet || this.ingredients.chili))
            this.brushSauce(x, y, distance);
    }
    rememberYolkContact(x, y) {
        this.settlingStrokes.clear();
        for (const egg of this.eggLayers) {
            if (egg.age >= eggSettleTime || Math.hypot(x - egg.x, (y - egg.y) * 2.2) >= 42)
                continue;
            this.settlingStrokes.set(egg, { ...egg, covered: egg.covered.slice(), strokes: [] });
        }
    }
    beginBrush(x, y) {
        if (!Number.isFinite(x + y) || this.heldEgg)
            return;
        // The pointer can already be past the yolk by the first move event.
        if (this.stage === 'egg' && ((x - 640) / 202) ** 2 + ((y - 502) / 88) ** 2 <= 1 && this.eggLayers.some(egg => egg.spread < 1)) {
            this.eggLast = { x, y };
            this.eggStrokeBreak = false;
            this.rememberYolkContact(x, y);
        }
        if (this.stage === 'flipped' && ((x - 640) / 199) ** 2 + ((y - 502) / 85) ** 2 <= 1) {
            this.brushRun++;
            this.brushTip = { x, y };
        }
    }
    brushSauce(x, y, distance) {
        if (!Number.isFinite(x + y + distance) || distance <= 0 || ((x - 640) / 199) ** 2 + ((y - 502) / 85) ** 2 > 1) {
            this.brushTip = null;
            return;
        }
        const last = this.brushTip;
        if (!last) {
            this.brushRun++;
            this.brushTip = { x, y };
            return;
        }
        const dx = x - last.x, dy = y - last.y, length = Math.hypot(dx, dy);
        if (length < 3)
            return;
        this.brushTip = { x, y };
        const count = Math.ceil(length / 7), angle = Math.atan2(dy, dx);
        this.addSauceDose(length / 1000);
        for (let i = 1; i <= count; i++) {
            const px = last.x + dx * i / count, py = last.y + dy * i / count;
            this.brushTravel += length / count;
            if (this.meteredBrush)
                this.brushTail.push({ x: px, y: py, angle, travel: this.brushTravel });
            const key = Math.floor((py - 410) / 7) * 64 + Math.floor((px - 435) / 8), lastCoat = this.sauceVisits.get(key);
            if (lastCoat && (lastCoat.coats >= (this.meteredBrush ? 1 : 4) || this.brushTravel - lastCoat.travel < 32))
                continue;
            const coat = (lastCoat?.coats || 0) + 1, thin = this.meteredBrush;
            this.sauceVisits.set(key, { travel: this.brushTravel, coats: coat });
            this.strokes.push({ x: px, y: py, angle, thin, coat, run: this.brushRun });
            if (this.sauce >= 1)
                continue;
            sauceAreas.forEach((area, index) => {
                if (((px - area.x) / (thin ? 31 : 27)) ** 2 + ((py - area.y) / (thin ? 18 : 15)) ** 2 <= 1)
                    this.sauceCovered.add(index);
            });
            this.sauce = Math.min(1, this.sauceCovered.size / sauceGoal);
        }
        if (this.meteredBrush)
            this.brushTail = this.brushTail.filter(mark => this.brushTravel - mark.travel < this.brushReach);
    }
    spreadEgg(x, y, distance) {
        if (!Number.isFinite(x) || !Number.isFinite(y) || !Number.isFinite(distance) || distance <= 0 || ((x - 640) / 202) ** 2 + ((y - 502) / 88) ** 2 > 1) {
            this.endStroke();
            return;
        }
        const last = this.eggStrokeBreak ? null : this.eggLast;
        const length = last ? Math.hypot(x - last.x, (y - last.y) * 2.2) : 0;
        if (last && length < .5)
            return;
        // Lifting or jumping never draws a line across untouched food.
        const connected = !!last && length <= 180, steps = connected ? Math.max(1, Math.ceil(length / 10)) : 1;
        if (!last)
            this.rememberYolkContact(x, y);
        else if (!connected)
            this.settlingStrokes.clear();
        for (const layer of this.eggLayers) {
            const egg = layer.age >= eggSettleTime ? layer : connected ? this.settlingStrokes.get(layer) : undefined;
            if (!egg || egg.spread >= 1)
                continue;
            if (!connected)
                egg.loaded = false;
            let move = !connected || !egg.loaded;
            for (let n = connected && !egg.loaded ? 0 : 1; n <= steps; n++) {
                const px = connected ? last.x + (x - last.x) * n / steps : x, py = connected ? last.y + (y - last.y) * n / steps : y;
                const near = (ax, ay) => Math.hypot(px - ax, (py - ay) * 2.2) < 42;
                if (!egg.loaded && (near(egg.x, egg.y) || eggAreas.some((a, i) => egg.covered[i] && near(a.x, a.y)))) {
                    egg.loaded = true;
                    egg.broken = true;
                    move = true;
                }
                if (!egg.loaded)
                    continue;
                eggAreas.forEach((area, i) => { if (Math.hypot(px - area.x, (py - area.y) * 2.2) < 47)
                    egg.covered[i] = true; });
                egg.strokes.push({ x: px, y: py, move });
                move = false;
                if (egg.strokes.length > 320)
                    egg.strokes.shift();
            }
            egg.spread = Math.min(1, egg.covered.filter(Boolean).length / 23);
        }
        this.eggLast = { x, y };
        this.eggStrokeBreak = false;
    }
    spreadBatter(x, y, distance) {
        const dx = (x - 640) / 205, dy = (y - 505) / 94, r = Math.hypot(dx, dy);
        if (!Number.isFinite(r) || !Number.isFinite(distance) || distance <= 0 || r < .18 || r > 1) {
            this.batterAngle = null;
            this.batterTip = null;
            return;
        }
        const tip = this.batterTip;
        if (!tip || Math.hypot(x - tip.x, y - tip.y) > 3) {
            const vx = tip ? x - tip.x : -dy, vy = tip ? y - tip.y : dx * .45, len = Math.hypot(vx, vy) || 1;
            this.batterTrail.push({ x, y, dx: vx / len, dy: vy / len, time: this.heat, start: !tip });
            if (this.batterTrail.length > 48)
                this.batterTrail.shift();
            this.batterTip = { x, y };
        }
        const angle = Math.atan2(dy, dx);
        const mark = (a) => { const positive = (a + Math.PI * 2) % (Math.PI * 2); this.batterSectors[Math.floor(positive / (Math.PI * 2) * 16) % 16] = true; };
        mark(angle);
        if (this.batterAngle !== null) {
            let delta = angle - this.batterAngle;
            delta = Math.atan2(Math.sin(delta), Math.cos(delta));
            if (Math.abs(delta) <= Math.PI / 2) {
                const steps = Math.ceil(Math.abs(delta) / (Math.PI / 32));
                for (let i = 1; i <= steps; i++)
                    mark(this.batterAngle + delta * i / steps);
            }
        }
        this.batterAngle = angle;
        this.spread = this.batterSectors.filter(Boolean).length / 16;
        if (this.spread === 1)
            this.stage = 'egg';
    }
    canFlip(requiredEggs = 1) {
        return this.stage === 'egg' && this.spread >= 1 && !this.heldEgg &&
            (this.ingredients.egg || 0) >= Math.max(1, requiredEggs) && this.eggSpread >= 1;
    }
    flip(requiredEggs = 1) { if (!this.canFlip(requiredEggs))
        return false; this.endStroke(); this.stage = 'flipped'; this.flippedFor = 0; return true; }
    canFold() { return this.stage === 'flipped' && !this.heldEgg; }
    fold() {
        if (!this.canFold())
            return false;
        this.stage = 'folding';
        this.rollingBack = false;
        this.foldProgress = 0;
        this.releaseFold();
        this.endStroke();
        return true;
    }
    beginFold(x, y) {
        if (this.foldDragging || !Number.isFinite(x) || !Number.isFinite(y))
            return false;
        const h = foldTarget;
        if (Math.abs(x - h.x) > h.w / 2 || Math.abs(y - h.y) > h.h / 2)
            return false;
        if (this.stage !== 'folding' && !this.fold())
            return false;
        this.rollingBack = false;
        this.foldDragging = true;
        this.foldGrab = { x, y };
        this.foldProgress = 0;
        return true;
    }
    pullFold(x, y) {
        if (this.stage !== 'folding' || !this.foldGrab || !Number.isFinite(x) || !Number.isFinite(y))
            return false;
        const up = this.foldGrab.y - y, across = Math.abs(x - this.foldGrab.x);
        this.foldProgress = across > 76 ? 0 : Math.max(0, Math.min(1, up / 92));
        if (this.foldProgress < 1)
            return false;
        this.stage = 'folded';
        this.foldTime = 0;
        this.releaseFold();
        return true;
    }
    releaseFold() {
        if (this.foldDragging && this.stage === 'folding')
            this.rollingBack = true;
        this.foldDragging = false;
        this.foldGrab = null;
    }
    undoFold() {
        if (this.stage !== 'folded' && this.stage !== 'folding')
            return false;
        this.foldProgress = 0;
        this.foldTime = 0;
        this.releaseFold();
        this.stage = 'flipped';
        this.flippedFor = 1;
        return true;
    }
    bag() { if (this.stage !== 'folded' || this.foldTime < .22)
        return false; this.stage = 'bagged'; this.foldTime = 0; return true; }
    tick(dt) {
        if (!Number.isFinite(dt) || dt <= 0)
            return;
        this.flippedFor += dt;
        if (this.stage === 'folding' && this.rollingBack) {
            this.foldProgress = Math.max(0, this.foldProgress - dt * 5);
            if (!this.foldProgress) {
                this.rollingBack = false;
                this.stage = 'flipped';
                this.flippedFor = 1;
            }
        }
        for (const egg of this.eggLayers) {
            egg.age += dt;
            if (egg.age < eggSettleTime || !this.settlingStrokes.size)
                continue;
            const preview = this.settlingStrokes.get(egg);
            if (!preview)
                continue;
            this.settlingStrokes.delete(egg);
            // Commit a continuous gesture exactly once. A tap, lift or pan change cannot paint.
            if (preview.broken)
                Object.assign(egg, preview, { age: egg.age });
        }
        if (this.stage !== 'empty' && this.stage !== 'bagged')
            this.heat += dt;
        if (this.stage === 'folded' || this.stage === 'bagged')
            this.foldTime += dt;
    }
}
// One drag folds the two wings and then the lower flap. The input stays on the lower edge.
const foldTarget = { x: 640, y: 572, tx: 640, ty: 470, w: 252, h: 58 };
function recipeFeedback(expected, actual) {
    const differences = foods.flatMap(([id]) => {
        const count = (expected[id] || 0) - (actual[id] || 0);
        return count ? [{ id, count }] : [];
    });
    const visible = differences.filter(({ id }) => id !== 'batter');
    const hints = (visible.length ? visible : differences).slice(0, 2).map(({ id, count }) => {
        const label = foodLabel(id);
        return getLanguage() === 'zh' ? `${count > 0 ? '少' : '多'}${Math.abs(count)}份${label}` : `${label} ×${Math.abs(count)} ${count > 0 ? 'missing' : 'extra'}`;
    });
    return hints.join(' · ');
}
function customerComment(customer, actual, taste) {
    const zh = getLanguage() === 'zh', expected = customer.recipe;
    if (taste?.doneness === 'raw')
        return zh ? '饼心还是生的，这张我就不要了。' : 'The middle is raw. I can’t take this one.';
    if (taste?.doneness === 'charred')
        return zh ? '都糊透了，这张吃不了呀。' : 'This one is burnt through. I can’t eat it.';
    if (taste?.doneness === 'scorched')
        return taste.salty ? (zh ? '边有点糊，酱也咸了些。' : 'Scorched edges and a little too salty.') : (zh ? '边烤糊了点，给我便宜些吧。' : 'The edges are burnt. How about a discount?');
    if (taste?.salty)
        return zh ? '酱刷多了，有点咸。下次薄一点呀。' : 'A little too salty. A lighter brush next time, please.';
    if (customer.noCilantro && actual.cilantro)
        return zh ? '我这份不要香菜呀。' : 'I asked for no cilantro.';
    if (expected.egg === 2 && actual.egg !== 2)
        return zh ? '我点的是两个蛋呀。' : 'I ordered two eggs.';
    const error = foods.find(([id]) => (actual[id] || 0) !== (expected[id] || 0));
    if (error) {
        const id = error[0], name = foodLabel(id), missing = (expected[id] || 0) - (actual[id] || 0);
        if (missing > 0)
            return zh ? `我的${name}还少${missing}份呢。` : `Mine is missing ${missing} × ${name}.`;
        return zh ? `我的${name}多放了${-missing}份呀。` : `Mine has ${-missing} extra serving(s) of ${name}.`;
    }
    if (expected.egg === 2)
        return zh ? '两个蛋，正好！' : 'Two eggs, just right!';
    if (customer.noCilantro)
        return zh ? '没放香菜，记得真清楚！' : 'You remembered, no cilantro!';
    const special = foods.find(([id]) => id !== 'batter' && id !== 'egg' && (expected[id] || 0) > 1);
    if (special) {
        const id = special[0];
        return zh ? `${expected[id]}份${foodLabel(id)}，齐了！` : `All ${expected[id]} portions of ${foodLabel(id)}!`;
    }
    if (expected.cilantro)
        return zh ? '这口香菜，我就爱这个味！' : 'Love that cilantro!';
    if (expected.crisp)
        return zh ? '一口咬到薄脆了，真香！' : 'There’s the crispy cracker!';
    const item = foods.find(([id]) => id !== 'batter' && id !== 'egg' && expected[id]);
    return item ? (zh ? `${foodLabel(item[0])}，就是我点的！` : `Yes, the ${foodLabel(item[0])} I ordered!`) : (zh ? '这张蛋饼正合我意！' : 'Just the egg pancake I wanted!');
}
class Game {
    get cooking() { return this.pans[this.activePan]; }
    set cooking(p) { this.pans[this.activePan] = p; }
    switchPan(index) {
        if (!this.started || this.ended || this.paused || this.tutorial || !Number.isInteger(index) || !this.pans[index] || index === this.activePan)
            return false;
        this.cooking.endStroke();
        this.cooking.releaseFold();
        this.cooking.releaseEgg();
        this.panOrders[this.activePan] = this.cooking.stage === 'empty' ? 0 : this.next;
        this.activePan = index;
        const old = this.panOrders[index];
        const free = this.freeCustomer();
        this.next = this.customers.find(c => c.id === old)?.id ?? free?.id ?? this.customers[0]?.id ?? 0;
        return true;
    }
    static openStall(profile, random = Math.random) {
        return new Game(random, profile, false, profile.story.step === 1, true);
    }
    constructor(random = Math.random, profile = freshProfile(), tutorial = false, openingService = false, storyMode = false) {
        this.random = random;
        this.profile = profile;
        this.tutorial = tutorial;
        this.openingService = openingService;
        this.reaction = null;
        this.cleanServed = 0;
        this.closedEarly = false;
        this.pans = [];
        this.activePan = 0;
        this.panOrders = [];
        this.customers = [];
        this.time = 150;
        this.money = 0;
        this.served = 0;
        this.streak = 0;
        this.bonusPoints = 0;
        this.bestStreak = 0;
        this.lost = 0;
        this.ratings = [];
        this.ended = false;
        this.started = false;
        this.paused = false;
        this.next = 0;
        this.serial = 0;
        this.spawn = 0;
        this.theftIn = 15;
        this.openingCompleted = 0;
        this.theft = null;
        this.message = '开摊啦！点击顾客接单，照着订单做一张热煎饼。';
        if (storyMode && !tutorial && profile.story.step <= 5) {
            this.story = new StoryShift(profile.story);
            if (openingService)
                this.openingCompleted = storyCount(profile.story);
        }
        if (openingService)
            this.time = 240;
        if (tutorial)
            this.time = 180;
        this.inventory = new Inventory(!tutorial && profile.kitchenEnabled.includes('supplyCart') ? 3 : 5);
        this.pans = Array.from({ length: tutorial ? 1 : profile.panCount }, () => this.newPan());
    }
    newPan() { const enabled = this.profile.kitchenEnabled; return new Cooking(!this.tutorial && enabled.includes('meteredBrush'), !this.tutorial && enabled.includes('heavyPlate'), [.62, 1, 1.32][this.profile.brushSetting - 1]); }
    closeDay() {
        if (!this.started || this.ended || !this.paused || this.tutorial)
            return false;
        this.closedEarly = true;
        this.paused = false;
        this.time = 0;
        this.ended = true;
        return true;
    }
    get needsEgg() { return (this.target?.recipe.egg || 1) > (this.cooking.ingredients.egg || 0); }
    get guidedOrder() { return this.openingService && this.openingCompleted < 4; }
    get availableFoods() { return foods.filter(([id]) => this.profile.mode !== 'tianjin' || ['batter', 'egg', 'scallion', 'cilantro', 'sweet', 'chili', 'crisp', 'youtiao'].includes(id)); }
    addFood(id) {
        if (id === 'egg' && !this.cooking.heldEgg && this.pans.filter(p => p.heldEgg).length >= this.inventory.stock.egg)
            return '用完了，叫右侧老板补货';
        if (!this.availableFoods.some(f => f[0] === id))
            return '天津模式不提供这种配料';
        const message = this.cooking.add(id, this.inventory, this.flipperActive && !!this.target);
        return this.profile.mode === 'tianjin' ? message.replace('薄脆', '果篦儿') : message;
    }
    makeRecipe() {
        if (this.tutorial)
            return { batter: 1, egg: 1, sweet: 1, crisp: 1 };
        if (this.guidedOrder) {
            const recipe = { batter: 1, egg: this.openingCompleted === 3 ? 2 : 1, sweet: 1, crisp: 1 };
            if (this.openingCompleted >= 1)
                recipe.scallion = 1;
            if (this.openingCompleted === 1)
                recipe.cilantro = 1;
            return recipe;
        }
        const egg = this.random() < .3 ? 2 : 1;
        const recipe = { batter: 1, egg, sweet: 1 };
        if (this.profile.mode === 'tianjin') {
            recipe[this.random() < .5 ? 'youtiao' : 'crisp'] = this.random() < .3 ? 2 : 1;
            for (const id of ['scallion', 'cilantro', 'chili'])
                if (this.random() < .4)
                    recipe[id] = 1;
        }
        else {
            const protein = ['ham', 'pork', 'sausage', 'chicken'][Math.floor(this.random() * 4)];
            recipe[protein] = this.random() < .2 ? 2 : 1;
            for (const id of ['scallion', 'sesame', 'crisp', 'lettuce', 'chili', 'cilantro'])
                if (this.random() < .35)
                    recipe[id] = this.random() < .15 ? 3 : 1;
        }
        return recipe;
    }
    newCustomer() {
        // Schedule every arrival here, including the interval after the first guest.
        this.spawn = this.story?.rush ? 3 : this.profile.shop ? 5 : 9;
        if (this.guidedOrder && this.customers.length)
            return;
        const slot = this.story?.nextSlot(this.customers);
        const special = slot !== undefined && !this.guidedOrder ? this.story?.ticket(slot) : undefined;
        const recipe = special?.recipe ?? this.makeRecipe();
        const look = special?.look ?? (this.guidedOrder ? [1, 0, 2, 1][this.openingCompleted] : (this.serial + 1) % 3);
        const max = 100 * patienceMultiplier(this.profile);
        const c = { id: ++this.serial, look, storySlot: slot, recipe, patience: max, max, noCilantro: (!this.guidedOrder || this.openingCompleted >= 2) && !recipe.cilantro };
        if (this.tutorial)
            c.noCilantro = true;
        this.customers.push(c);
        if (!this.next || (this.cooking.stage === 'empty' && this.panOrders.some((id, i) => i !== this.activePan && id === this.next)))
            this.next = c.id;
    }
    canSwitchMode() { return !this.started || this.ended; }
    switchMode(mode) { if (mode === this.profile.mode)
        return true; if (!this.canSwitchMode()) {
        this.message = '收摊后可以切换模式';
        return false;
    } this.profile.mode = mode; for (const c of this.customers) {
        c.recipe = this.makeRecipe();
        c.noCilantro = (!this.guidedOrder || this.openingCompleted >= 2) && !c.recipe.cilantro;
    } this.message = '模式已切换，顾客已重新点单'; return true; }
    freeCustomer() {
        return this.customers.find(c => !this.panOrders.some((id, i) => i !== this.activePan && id === c.id && this.pans[i].stage !== 'empty')) || this.customers[0];
    }
    get target() { return this.customers.find(c => c.id === this.next) || this.freeCustomer(); }
    // A reserved order stays with the griddle already cooking it.
    selectCustomer(id) {
        if (!this.customers.some(c => c.id === id))
            return false;
        const reserved = this.panOrders.findIndex((order, i) => i !== this.activePan && order === id && this.pans[i].stage !== 'empty');
        if (reserved !== -1)
            return this.switchPan(reserved);
        this.next = id;
        return true;
    }
    serve() {
        const p = this.cooking, c = this.target;
        if (p.stage !== 'bagged' || !c || this.ended || this.paused) {
            this.message = '先折叠装袋，再点顾客交餐';
            return false;
        }
        const actual = { ...p.ingredients }, taste = { doneness: p.doneness, salty: p.salty };
        const correct = foods.every(([id]) => (c.recipe[id] || 0) === (actual[id] || 0));
        const refused = taste.doneness === 'raw' || taste.doneness === 'charred', accepted = correct && !refused;
        const cleanOrder = accepted && taste.doneness === 'ready' && !taste.salty;
        const base = 8 + Object.values(c.recipe).reduce((sum, n) => sum + (n || 0), 0);
        const normalPrice = correct ? Math.round(base * (.8 + .2 * this.servingWarmth / 100)) : 3;
        const toastedPrice = taste.doneness === 'scorched' ? Math.max(1, Math.round(normalPrice * (.78 - .35 * p.charring))) : normalPrice;
        const mealPrice = refused ? 0 : Math.max(1, toastedPrice - (taste.salty ? Math.max(1, Math.round(normalPrice * .1)) : 0));
        const rating = refused ? 0 : Math.max(5, (correct ? Math.round(65 + 25 * c.patience / c.max + 10 * this.servingWarmth / 100) : 20) - (taste.salty ? 7 : 0) - (taste.doneness === 'scorched' ? 19 : 0));
        this.streak = cleanOrder && !this.tutorial ? this.streak + 1 : 0;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
        if (cleanOrder && !this.tutorial) {
            this.cleanServed++;
            this.profile.recordStreak = Math.max(this.profile.recordStreak, this.streak);
        }
        const chain = Math.max(0, this.streak - 1), bonus = Math.min(4, chain) * 10;
        const earned = this.tutorial ? 0 : mealPrice + Math.min(5, chain);
        this.bonusPoints += bonus;
        this.reaction = { customer: c, actual, taste, earned, bonus, slot: this.customers.indexOf(c), age: 0 };
        if (!this.tutorial) {
            this.money += earned;
            rewardService(this.profile, earned, accepted);
        }
        else if (accepted)
            this.profile.tutorial = true;
        if (accepted)
            this.story?.record(c);
        if (accepted && this.guidedOrder)
            this.openingCompleted++;
        this.served++;
        this.ratings.push(rating);
        const remark = customerComment(c, actual, taste), zh = getLanguage() === 'zh';
        if (this.tutorial)
            this.message = accepted ? (zh ? '完成练习，准备正式开摊！' : 'Practice complete!') : remark;
        else {
            const receipt = zh ? `实收 ¥${earned} · 满意度 ${rating}` : `Earned ¥${earned} · Rating ${rating}`;
            this.message = receipt + (!correct ? ' · ' + recipeFeedback(c.recipe, actual) : '') + (bonus ? (zh ? ` · 连单 +${bonus} 分` : ` · Combo +${bonus} pts`) : '');
        }
        this.customers = this.customers.filter(v => v.id !== c.id);
        this.panOrders[this.activePan] = 0;
        this.next = this.freeCustomer()?.id || 0;
        this.cooking = this.newPan();
        if (this.theft?.customer === c.id)
            this.theft = null;
        if ((this.openingService || (this.story && !this.story.complete)) && !this.tutorial && !this.customers.length)
            this.newCustomer();
        return accepted;
    }
    get flipperActive() { return !this.tutorial && this.profile.flipperOwned && this.profile.flipperOn; }
    get swatterActive() { return !this.tutorial && this.profile.kitchenOwned.includes('swatter') && this.profile.kitchenEnabled.includes('swatter'); }
    slap() { if (this.paused || this.ended || !this.theft || this.theft.slapped)
        return false; this.theft.reach = theftReach(this.theft.remaining); this.theft.slapped = true; this.theft.remaining = .65; this.message = this.swatterActive ? '啪！苍蝇拍护住了食材' : '叮！夹子收回去，想吃得先点单！'; return true; }
    tick(dt) {
        if (!this.started || this.ended || this.paused || !Number.isFinite(dt) || dt <= 0)
            return;
        dt = Math.min(dt, .1);
        if (this.reaction && (this.reaction.age += dt) > 2.8)
            this.reaction = null;
        if (this.tutorial) {
            this.inventory.tick(dt);
            this.cooking.tick(dt);
            // Leave time to read every instruction. Heat still rises during the initial cook.
            this.cooking.heat = Math.min(this.cooking.heat, 12);
            if (!this.customers.length)
                this.newCustomer();
            return;
        }
        this.time = Math.max(0, this.time - dt);
        this.inventory.tick(dt);
        for (const [index, pan] of this.pans.entries()) {
            tickRotor(this, dt, pan);
            pan.tick(dt);
            const order = index === this.activePan ? this.target : this.customers.find(c => c.id === this.panOrders[index]);
            if (this.flipperActive && order)
                pan.flip(order.recipe.egg);
        }
        this.spawn -= dt;
        if (this.customers.length < (this.profile.shop ? 5 : 3) && this.spawn <= 0) {
            this.newCustomer();
        }
        for (const c of this.customers)
            c.patience -= dt * (c.id === this.next?.valueOf() ? .72 : .38);
        const leaving = this.customers.filter(c => c.patience <= 0);
        this.lost += leaving.length;
        if (leaving.length)
            this.streak = 0;
        for (const c of leaving)
            this.ratings.push(0);
        this.customers = this.customers.filter(c => c.patience > 0);
        if (this.theft && !this.customers.some(c => c.id === this.theft.customer))
            this.theft = null;
        if (!this.customers.some(c => c.id === this.next))
            this.next = this.freeCustomer()?.id || 0;
        if (!this.guidedOrder)
            this.theftIn -= dt;
        if (!this.theft && this.theftIn <= 0 && this.customers.length) {
            const choices = (this.profile.mode === 'tianjin' ? ['crisp', 'scallion', 'youtiao'] : ['crisp', 'scallion', 'ham']).filter(id => this.inventory.stock[id] > 0);
            if (choices.length) {
                this.theft = { customer: this.customers[0].id, food: choices[Math.floor(this.random() * choices.length)], remaining: 3, slapped: false };
                if (!this.swatterActive)
                    this.message = '有人用夹子偷吃！快点夹子！';
            }
            this.theftIn = 22 + this.random() * 18;
        }
        if (this.theft) {
            const attempt = this.theft;
            attempt.remaining -= dt;
            // Let the tongs enter the scene. Intercept before any inventory debit, even on the expiry tick.
            if (this.swatterActive && !attempt.slapped && attempt.remaining <= swatAt)
                this.slap();
            if (attempt.remaining <= 0) {
                if (!attempt.slapped) {
                    const id = attempt.food;
                    this.inventory.take(id, Math.min(2, this.inventory.stock[id]));
                    this.message = '哎呀，被顺走两份小料！';
                }
                this.theft = null;
            }
        }
        if (!this.time)
            this.ended = true;
    }
    get warmingActive() { return !this.tutorial && this.profile.warmerOwned && this.profile.warmerOn; }
    get servingWarmth() { const grace = this.warmingActive ? 15 : 3; return Math.max(35, 100 - Math.max(0, this.cooking.foldTime - grace) * 5); }
    get satisfaction() { return this.ratings.length ? Math.round(this.ratings.reduce((a, b) => a + b, 0) / this.ratings.length) : 100; }
}
function recipeText(c) { return foods.filter(([id]) => id !== 'batter' && c.recipe[id]).map(([id, label]) => `${foodLabel(id)} ×${c.recipe[id]}`).join(' · '); }

const rotorEquipment = { id: 'rotor', cost: 90, secondsPerTurn: 3.2 };
const warmerCost = 12;
function warmerAvailable(g) { return equipmentPreparation(g); }
function buyWarmer(g) {
    const p = g.profile;
    if (!warmerAvailable(g) || p.warmerOwned || !Number.isFinite(p.wallet) || p.wallet < warmerCost)
        return false;
    p.wallet -= warmerCost;
    p.warmerOwned = true;
    p.warmerOn = true;
    return true;
}
function toggleWarmer(g) {
    if (!warmerAvailable(g) || !g.profile.warmerOwned)
        return false;
    g.profile.warmerOn = !g.profile.warmerOn;
    return true;
}
function equipmentPreparation(g) { return g.ended || (!g.tutorial && !g.started); }
function buyRotor(g) {
    const p = g.profile;
    if (!equipmentPreparation(g) || p.rotorOwned || !Number.isFinite(p.wallet) || p.wallet < rotorEquipment.cost)
        return false;
    p.wallet -= rotorEquipment.cost;
    p.rotorOwned = true;
    p.rotorOn = true;
    return true;
}
function setRotor(g, on) { if (!equipmentPreparation(g) || !g.profile.rotorOwned)
    return false; g.profile.rotorOn = on; return true; }
function rotorWorking(g, p = g.cooking) { return !!(g.profile.rotorOwned && g.profile.rotorOn && !g.tutorial && p.stage === 'batter'); }
function tickRotor(g, dt, p = g.cooking) {
    if (!g.started || g.ended || g.paused || !Number.isFinite(dt) || dt <= 0)
        return;
    dt = Math.min(dt, .1);
    const working = rotorWorking(g, p);
    p.rotorDeploy = Math.min(1, Math.max(0, p.rotorDeploy + (working ? 1 : -1) * dt * 3));
    if (!working || p.rotorDeploy < 1)
        return;
    p.rotorAngle += dt * Math.PI * 2 / rotorEquipment.secondsPerTurn;
    // The moving blade uses the same local spreading rule as the player's tool.
    p.spreadBatter(640 + Math.cos(p.rotorAngle) * 135, 505 + Math.sin(p.rotorAngle) * 58, dt * 135);
}
const panPrices = [65, 185];
const flipperPrice = 145;
function buyPan(g) {
    const profile = g.profile, cost = panPrices[profile.panCount - 1];
    if (!equipmentPreparation(g) || cost === undefined || profile.wallet < cost)
        return false;
    profile.wallet -= cost;
    profile.panCount++;
    return true;
}
function buyFlipper(g) {
    const profile = g.profile;
    if (!equipmentPreparation(g) || profile.flipperOwned || profile.wallet < flipperPrice)
        return false;
    profile.wallet -= flipperPrice;
    profile.flipperOwned = true;
    profile.flipperOn = true;
    return true;
}
function setFlipper(g, on) {
    if (!equipmentPreparation(g) || !g.profile.flipperOwned)
        return false;
    g.profile.flipperOn = on;
    return true;
}
const kitchenPrices = { meteredBrush: 32, heavyPlate: 68, supplyCart: 48, swatter: 58 };
function changeKitchenTool(g, id) {
    if (!equipmentPreparation(g))
        return false;
    const p = g.profile, price = kitchenPrices[id];
    if (!p.kitchenOwned.includes(id)) {
        if (!Number.isFinite(price) || !Number.isFinite(p.wallet) || p.wallet < price)
            return false;
        p.wallet -= price;
        p.kitchenOwned.push(id);
        p.kitchenEnabled.push(id);
    }
    else if (p.kitchenEnabled.includes(id))
        p.kitchenEnabled = p.kitchenEnabled.filter(item => item !== id);
    else
        p.kitchenEnabled.push(id);
    return true;
}
function setBrushDose(g, value) {
    if (!equipmentPreparation(g) || !g.profile.kitchenEnabled.includes('meteredBrush') || (value !== 1 && value !== 2 && value !== 3))
        return false;
    g.profile.brushSetting = value;
    return true;
}




function upgradeItems(g, room) {
    const p = g.profile, cn = getLanguage() === 'zh', say = (zh, en) => cn ? zh : en;
    if (room === 'shop') {
        const items = [{
                id: 'shop', name: say('街角小店', 'Corner shop'), label: say('开店', 'Shop'), cost: 180,
                description: say('接待位从 3 个增加到 5 个。每 5 秒来一位新顾客。', 'Serve up to five guests instead of three. New guests arrive every 5s.'),
                owned: p.shop, active: p.shop, toggle: false
            }];
        for (const d of decorations) {
            if (d.festival && d.festival !== p.festival)
                continue;
            const reward = d.id.endsWith('-reward'), active = p.equipped.includes(d.id);
            // Older saves may record the completed festival without its reward ID.
            const owned = p.owned.includes(d.id) || (reward && p.events[p.festival] >= 6);
            const equipped = active ? p.equipped : [...p.equipped, d.id];
            const patience = Math.round((patienceMultiplier({ ...p, equipped }) - 1) * 100);
            const label = (cn ? d.zh : d.en).split(' · ').pop();
            // Keep names short on the scene. Details and accessible names use the full title.
            const short = cn ? label : { plant: 'Plants', sign: 'Sign', awning: 'Awning', autumn: 'Moon lamp' }[d.id] || label;
            items.push({ id: d.id, name: label, label: short, cost: d.cost, owned, active, toggle: true, reward, charm: d.charm,
                requirement: reward && !owned ? say('正确出餐 ', 'Correct orders ') + Math.min(6, p.events[p.festival]) + '/6' : undefined,
                description: reward && !owned ? say('本节日正确出餐 6 份后免费挂上。', 'Serve 6 correct orders this festival to unlock it for free.') :
                    say('魅力 +' + d.charm + '。装上后新顾客耐心共增加 ' + patience + '%（上限 50%）。', '+' + d.charm + ' charm. Total patience with this item is +' + patience + '% (max 50%).') });
        }
        return items;
    }
    const installed = (id) => ({
        cost: kitchenPrices[id], owned: p.kitchenOwned.includes(id), active: p.kitchenEnabled.includes(id), toggle: true
    });
    return [
        { id: 'warmer', name: say('保温台', 'Warming tray'), label: say('保温台', 'Warmer'), cost: warmerCost, owned: p.warmerOwned, active: p.warmerOn, toggle: true,
            description: say('装袋后保温 15 秒，原本只有 3 秒。忙着做下一张也能留住热度。', 'Keeps a packed order hot for 15s instead of 3s while you make the next one.') },
        { id: 'rotor', name: say('自动旋转刮板', 'Rotating spreader'), label: say('自动摊糊', 'Spreader'), cost: rotorEquipment.cost, owned: p.rotorOwned, active: p.rotorOn, toggle: true,
            description: say('倒糊后约 4 秒自动摊开。打蛋、刷酱和折饼仍由你来。', 'Spreads batter in about 4s. Crack eggs, brush sauce and fold by hand.') },
        { id: 'flipper', name: say('自动翻面铲', 'Auto flipper'), label: say('自动翻面', 'Flipper'), cost: flipperPrice, owned: p.flipperOwned, active: p.flipperOn, toggle: true,
            description: say('摊匀面糊和订单要求的全部鸡蛋，立即翻面。小料翻面后也能加。', 'Flips as soon as the batter and all ordered eggs are spread. You can still add herbs and sesame.') },
        { id: 'swatter', name: say('自动苍蝇拍', 'Auto swatter'), label: say('苍蝇拍', 'Swatter'), ...installed('swatter'),
            description: say('啪！自动拍回偷吃的夹子，保护全部食材。关闭后可手动拦截。', 'Swats away sneaky tongs before they take any food. Turn it off to guard the counter by hand.') },
        { id: 'pan2', name: say('第二口煎锅', 'Second griddle'), label: say('二号锅', 'Pan 2'), cost: panPrices[0], owned: p.panCount >= 2, active: p.panCount >= 2, toggle: false,
            description: say('能同时做两张饼。切换煎锅时，订单跟着原来的锅。', 'Cook two pancakes at once. Each griddle keeps its own order.') },
        { id: 'heavyPlate', name: say('厚底匀热锅', 'Heavy griddle'), label: say('厚底锅', 'Thick plate'), ...installed('heavyPlate'),
            description: say('所有煎锅约 4 秒就熟，焦边从第 48 秒推迟到第 68 秒。', 'All pans cook in 4s. Scorching starts at 68s instead of 48s.') },
        { id: 'pan3', name: say('第三口煎锅', 'Third griddle'), label: say('三号锅', 'Pan 3'), cost: panPrices[1], owned: p.panCount >= 3, active: p.panCount >= 3, toggle: false,
            requirement: p.panCount < 2 ? say('先装二号锅', 'Install Pan 2 first') : undefined,
            description: say('再添一个独立锅位。三口锅同时加热，注意每张饼的火候。', 'Cook on three griddles. Watch the heat on each one.') },
        { id: 'supplyCart', name: say('备料推车', 'Supply cart'), label: say('补货车', 'Cart'), ...installed('supplyCart'),
            description: say('点老板补货，推车 3 秒送到。每趟省下 2 秒。', 'Tap the owner to restock in 3s. Saves 2s on every trip.') },
        { id: 'meteredBrush', name: say('定量酱刷', 'Metered brush'), label: say('定量刷', 'Brush'), ...installed('meteredBrush'),
            description: say('刷够一份就停出酱，继续拖动只把湿酱推匀。', 'Stops adding sauce at your chosen dose. Keep brushing to spread it.') },
    ];
}
// Recheck ownership, prerequisites and price at confirmation. A stale Buy cannot switch an item off.
function applyUpgrade(g, room, id, action) {
    if (!equipmentPreparation(g))
        return false;
    const item = upgradeItems(g, room).find(v => v.id === id);
    if (!item || item.requirement)
        return false;
    const p = g.profile, buy = action === 'buy';
    if (buy) {
        if (item.owned || item.reward || !Number.isFinite(p.wallet) || p.wallet < item.cost)
            return false;
    }
    else if (!item.owned || !item.toggle || action !== (item.active ? 'disable' : 'enable'))
        return false;
    switch (id) {
        case 'warmer': return buy ? buyWarmer(g) : toggleWarmer(g);
        case 'rotor': return buy ? buyRotor(g) : setRotor(g, !p.rotorOn);
        case 'flipper': return buy ? buyFlipper(g) : setFlipper(g, !p.flipperOn);
        case 'pan2':
        case 'pan3': return buy && buyPan(g);
        case 'swatter':
        case 'meteredBrush':
        case 'heavyPlate':
        case 'supplyCart': return changeKitchenTool(g, id);
        case 'shop': return buy && openShop(p);
        default:
            if (buy)
                return purchase(p, id);
            if (item.reward && !p.owned.includes(id))
                p.owned.push(id);
            p.equipped = item.active ? p.equipped.filter(k => k !== id) : [...p.equipped, id];
            return true;
    }
}

// All sounds are generated locally: filtered noise, envelopes and resonant tones.
class Sound {
    constructor() {
        this.ctx = null;
        this.silent = false;
        this.beat = 0;
        this.clock = 0;
        this.voices = new Set();
        this.motor = null;
        this.motorGain = null;
        this.noise = null;
        this.sizzle = null;
        this.heatGain = null;
        this.heatFilter = null;
        this.requestedVoices = false;
    }
    speakReview(text, lang) {
        if (this.muted || typeof speechSynthesis === 'undefined' || typeof SpeechSynthesisUtterance === 'undefined')
            return;
        try {
            const voice = speechSynthesis.getVoices().find(v => v.localService && v.lang.toLowerCase().startsWith(lang));
            if (!voice)
                return;
            this.stopReview();
            const line = new SpeechSynthesisUtterance(text);
            line.voice = voice;
            line.lang = voice.lang;
            line.volume = .65;
            line.onend = () => { if (this.currentLine === line)
                this.currentLine = undefined; };
            this.currentLine = line;
            speechSynthesis.speak(line);
        }
        catch {
            this.currentLine = undefined;
        }
    }
    stopReview() { if (this.currentLine) {
        this.currentLine = undefined;
        try {
            speechSynthesis.cancel();
        }
        catch { }
    } }
    get muted() { return this.silent; }
    set muted(value) { this.silent = value; if (value) {
        this.stopReview();
        this.activity(false);
        this.motorActivity(false);
        for (const voice of this.voices) {
            try {
                voice.stop();
            }
            catch { }
            voice.disconnect();
        }
        this.voices.clear();
    } }
    start() { try {
        if (!this.requestedVoices && typeof speechSynthesis !== 'undefined') {
            this.requestedVoices = true;
            speechSynthesis.getVoices();
        }
        if (!this.ctx && typeof AudioContext !== 'undefined')
            this.ctx = new AudioContext();
        if (this.ctx?.state === 'suspended')
            void this.ctx.resume().catch(() => { });
    }
    catch { /* Cooking remains playable without audio support. */ } }
    tone(f = 440, d = .1, volume = .035, delay = 0) { const ctx = this.ctx; if (!ctx || this.muted)
        return; const o = ctx.createOscillator(), g = ctx.createGain(), at = ctx.currentTime + delay; o.type = 'triangle'; o.frequency.setValueAtTime(f, at); g.gain.setValueAtTime(.0001, at); g.gain.linearRampToValueAtTime(Math.min(.12, volume), at + .006); g.gain.exponentialRampToValueAtTime(.0001, at + d); o.connect(g).connect(ctx.destination); this.voices.add(o); o.onended = () => { this.voices.delete(o); o.disconnect(); g.disconnect(); }; o.start(at); o.stop(at + d + .01); }
    noiseBuffer() { const ctx = this.ctx; if (!this.noise) {
        this.noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
        const data = this.noise.getChannelData(0);
        let previous = 0;
        for (let i = 0; i < data.length; i++) {
            previous = previous * .12 + (Math.random() * 2 - 1) * .88;
            data[i] = previous;
        }
    } return this.noise; }
    burst(duration, frequency, volume, delay = 0, band = false) { const ctx = this.ctx; if (!ctx || this.muted)
        return; const src = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), gain = ctx.createGain(), at = ctx.currentTime + delay; src.buffer = this.noiseBuffer(); filter.type = band ? 'bandpass' : 'highpass'; filter.frequency.value = frequency; filter.Q.value = .7; gain.gain.setValueAtTime(.0001, at); gain.gain.linearRampToValueAtTime(volume, at + .008); gain.gain.exponentialRampToValueAtTime(.0001, at + duration); src.connect(filter).connect(gain).connect(ctx.destination); this.voices.add(src); src.onended = () => { this.voices.delete(src); src.disconnect(); filter.disconnect(); gain.disconnect(); }; src.start(at); src.stop(at + duration + .015); }
    play(cue) {
        if (this.muted || !this.ctx)
            return;
        switch (cue) {
            case 'egg':
                this.burst(.036, 2350, .076);
                this.tone(540, .048, .021);
                break;
            case 'eggDrop':
                this.burst(.065, 1250, .026);
                this.burst(.15, 510, .053, .15, true);
                this.burst(.11, 2650, .018, .18);
                break;
            case 'crisp':
                for (let n = 0; n < 4; n++)
                    this.burst(.045 + n * .015, 2400 + n * 500, .06 - n * .009, .34 + n * .046);
                break;
            case 'pour':
                this.burst(.45, 380, .07, 0, true);
                break;
            case 'sprinkle':
                for (let n = 0; n < 3; n++)
                    this.burst(.055, 2700, .025, n * .045);
                break;
            case 'flip':
                this.burst(.10, 1850, .026);
                this.burst(.14, 720, .052, .34, true);
                break;
            case 'fold':
                this.burst(.10, 780, .040, 0, true);
                this.burst(.08, 1350, .021, .06, true);
                break;
            case 'bag':
                this.burst(.36, 1700, .055, 0, true);
                this.burst(.18, 3000, .035, .16);
                break;
            case 'coin':
                this.tone(1568, .2, .03);
                this.tone(2093, .28, .023, .075);
                this.tone(2637, .17, .013, .14);
                break;
            case 'slap':
                this.burst(.1, 550, .08, 0, true);
                break;
            case 'error':
                this.tone(160, .13, .025);
                break;
        }
    }
    activity(cooking, dragging = false, sauce = false) {
        const ctx = this.ctx;
        if (!ctx)
            return;
        if (!cooking || this.muted) {
            if (this.sizzle) {
                this.sizzle.stop();
                this.sizzle.disconnect();
                this.heatFilter?.disconnect();
                this.heatGain?.disconnect();
                this.sizzle = null;
                this.heatGain = null;
                this.heatFilter = null;
            }
            return;
        }
        if (!this.sizzle) {
            const src = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), gain = ctx.createGain();
            src.buffer = this.noiseBuffer();
            src.loop = true;
            filter.type = 'highpass';
            filter.frequency.value = 2600;
            gain.gain.value = 0;
            src.connect(filter).connect(gain).connect(ctx.destination);
            src.start();
            this.sizzle = src;
            this.heatGain = gain;
            this.heatFilter = filter;
        }
        this.heatFilter.frequency.setTargetAtTime(dragging ? (sauce ? 900 : 1500) : 2600, ctx.currentTime, .08);
        this.heatGain.gain.setTargetAtTime(dragging ? .026 : .011, ctx.currentTime, .08);
    }
    motorActivity(on) {
        const ctx = this.ctx;
        if (!ctx)
            return;
        if (!on || this.muted) {
            if (this.motor) {
                this.motor.stop();
                this.motor.disconnect();
                this.motorGain?.disconnect();
                this.motor = null;
                this.motorGain = null;
            }
            return;
        }
        if (!this.motor) {
            const source = ctx.createOscillator(), gain = ctx.createGain();
            source.type = 'triangle';
            source.frequency.value = 68;
            gain.gain.value = .008;
            source.connect(gain).connect(ctx.destination);
            source.start();
            this.motor = source;
            this.motorGain = gain;
        }
    }
    tick(dt, cooking, dragging = false, sauce = false) { this.activity(cooking, dragging, sauce); this.clock -= dt; if (this.clock <= 0) {
        this.clock = .6;
        this.tone([262, 330, 392, 440, 392, 330, 294, 330][this.beat++ % 8], .25, .004);
    } }
}



{ foldTarget };
// Use the same projection for the zoomed-in griddle and pointer coordinates.
const trialView = { x: 332, y: 322, w: 640, h: 360 };
function trialPoint(u, v) {
    return { x: trialView.x + u * trialView.w, y: trialView.y + v * trialView.h };
}
const griddle = { x: 640, y: 505, rx: 205, ry: 94 };
function insideGriddle(x, y) { return ((x - griddle.x) / griddle.rx) ** 2 + ((y - griddle.y) / griddle.ry) ** 2 <= 1; }
const stations = {
    batter: { x: 18, y: 330, w: 148, h: 130 }, sweet: { x: 174, y: 370, w: 89, h: 81 }, chili: { x: 274, y: 370, w: 89, h: 81 },
    scallion: { x: 17, y: 469, w: 174, h: 67 }, cilantro: { x: 17, y: 543, w: 174, h: 65 }, sesame: { x: 17, y: 615, w: 174, h: 64 },
    egg: { x: 202, y: 466, w: 162, h: 107 }, crisp: { x: 203, y: 579, w: 157, h: 51 }, pork: { x: 203, y: 637, w: 157, h: 49 },
    chicken: { x: 944, y: 329, w: 314, h: 69 }, ham: { x: 944, y: 403, w: 314, h: 65 }, sausage: { x: 944, y: 473, w: 314, h: 65 },
    lettuce: { x: 944, y: 543, w: 314, h: 67 }, youtiao: { x: 944, y: 615, w: 314, h: 67 },
};
function stationRect(index) { return stations[foods[index][0]]; }
const ticketSpace = { x: 386, y: 329, w: 508, h: 59 };
const toolIds = ['scrape', 'flip', 'fold', 'bag', 'discard'];
function toolRect(index) { return { x: 369 + index * 111, y: 631, w: 101, h: 51 }; }
function nextAction(g) {
    if (g.tutorial)
        return tutorialAction(g);
    const p = g.cooking, c = g.target;
    if (p.heldEgg)
        return eggAction(g, 2);
    if (p.stage === 'empty')
        return { step: 1, key: '倒入面糊', detail: '点击面糊壶，开始制作', focus: ['food:batter'], progress: 0 };
    if (p.stage === 'batter' && rotorWorking(g))
        return { step: 1, key: '自动摊开中', detail: '旋转刮板正在绕圈，可先接单或补货', focus: [], progress: p.spread };
    if (p.stage === 'batter')
        return { step: 1, key: '摊开煎饼', detail: '按住铁板绕圈移动，让面糊铺满', focus: ['scrape'], progress: p.spread };
    if (p.stage === 'egg') {
        if (g.flipperActive && c) {
            if (g.needsEgg)
                return { step: 2, key: '按订单加蛋', detail: '摊匀所有鸡蛋后自动翻面', focus: ['food:egg'], progress: 0 };
            return { step: 2, key: '摊匀后自动翻面', detail: '从蛋黄开始拖动，小料翻面后也能加', focus: ['scrape'], progress: p.eggSpread };
        }
        const needed = foods.filter(([id]) => ['egg', 'scallion', 'sesame', 'cilantro'].includes(id) && (c?.recipe[id] || 0) > (p.ingredients[id] || 0)).map(([id]) => 'food:' + id);
        if (!needed.length && p.eggSpread < 1)
            return { step: 2, key: '抹匀鸡蛋', detail: '从蛋黄开始拖动，把蛋液涂到整张饼', focus: ['scrape'], progress: p.eggSpread };
        return { step: 2, key: needed.length ? '加入蛋与小料' : '可以翻面了', detail: needed.length ? '按订单加入鸡蛋和小料' : '点击铲子，把煎饼翻过来', focus: needed.length ? needed : ['flip'], progress: 0 };
    }
    if (p.stage === 'flipped') {
        const needed = foods.filter(([id]) => id !== 'batter' && (c?.recipe[id] || 0) > (p.ingredients[id] || 0)).map(([id]) => 'food:' + id);
        const brush = Boolean(p.ingredients.sweet || p.ingredients.chili) && p.brushTravel < 35;
        if (brush)
            return sauceBrushAction(Math.min(1, p.brushTravel / 35), 3);
        return { step: 3, key: needed.length ? '补齐订单配料' : '向上折饼', detail: needed.length ? '发光的食材是这张订单还缺的' : '按住饼的下沿，向上拖拢', focus: needed.length ? needed : ['fold', 'fold:edge'], progress: 0 };
    }
    if (p.stage === 'folding')
        return foldAction(g);
    if (p.stage === 'folded')
        return { step: 4, key: p.foldTime < .22 ? '正在折叠' : '装进纸袋', detail: p.foldTime < .22 ? '稍等一下，热煎饼马上包好' : '点击纸袋，准备交给顾客', focus: p.foldTime < .22 ? [] : ['bag'], progress: Math.min(1, p.foldTime / .22) };
    return { step: 5, key: '交给这位顾客', detail: '点击橙色名牌的顾客交餐', focus: g.target ? ['customer:' + g.target.id] : [], progress: 1 };
}
function ingredientStatus(g, id) { const expected = g.target?.recipe[id] || 0, actual = g.cooking.ingredients[id] || 0; return actual > expected ? 'extra' : actual >= expected && expected > 0 ? 'done' : 'needed'; }
// Both layouts reserve two lines for requests. Keep quantities next to the
// food even on tickets with two special requests and an extra topping.
function ticketHeader(g, zh) {
    const target = g.target;
    const r = target.recipe, added = g.cooking.ingredients;
    const doubleEgg = r.egg === 2, crisps = r.crisp || 0;
    const eggText = doubleEgg ? (zh ? '双蛋' : crisps > 1 ? '2 eggs' : 'Double egg') : '';
    const crispText = crisps < 2 ? '' : zh ? (crisps === 2 ? '双脆' : '三脆') : crisps === 2 && !doubleEgg ? 'Double crisp' : crisps + ' crisps';
    const avoid = target.noCilantro && !g.tutorial;
    let missing = 0, extra = 0;
    for (const [id] of foods) {
        if (id === 'batter')
            continue;
        const diff = (r[id] || 0) - (added[id] || 0);
        if (diff > 0)
            missing += diff;
        if (diff < 0)
            extra -= diff;
    }
    const top = [eggText, crispText].filter(Boolean).join(' + ') || (zh ? '当前订单' : 'Order');
    const bottom = avoid ? (zh ? '不要香菜' : 'No cilantro') : extra ? (zh ? '多放 ' + extra + ' 份' : extra + ' extra') : missing ? (zh ? '还缺 ' + missing + ' 份' : missing + ' to add') : (zh ? '配料已齐' : 'All set');
    return { top, bottom, alert: avoid || extra > 0 };
}
function ticketMark(g, id) {
    const count = g.cooking.ingredients[id] || 0, need = g.target?.recipe[id] || 0;
    return count > need ? '! +' + (count - need) : count === need ? '✓ ' + count + '/' + need : count + '/' + need;
}
function toolEnabled(g, id) { const p = g.cooking; if (p.heldEgg)
    return id === 'discard'; return id === 'discard' ? p.stage !== 'empty' : id === 'scrape' ? ['batter', 'egg', 'flipped'].includes(p.stage) : id === 'flip' ? p.canFlip(g.target?.recipe.egg) : id === 'fold' ? (['folding', 'folded'].includes(p.stage) || p.canFold()) : id === 'bag' ? p.stage === 'folded' && p.foldTime >= .22 : true; }
function customerX(index, shop) { return shop ? 373 + index * 137 : 445 + index * 190; }
function eggAction(g, step) { const egg = g.cooking.heldEgg; return { step, key: egg.phase === 'held' ? '敲开鸡蛋' : '拉开蛋壳', detail: egg.phase === 'held' ? '点饼面中央敲蛋，再按住向两侧拉开' : '按住蛋壳，向左或右拉开', focus: [egg.phase === 'held' ? 'egg:crack' : 'egg:open'], progress: 0 }; }
function sauceBrushAction(progress, step) { return { step, key: '刷匀酱料', detail: '拖动刷酱，刷到喜欢的浓淡就收手', focus: ['scrape'], progress }; }
function foldAction(g) { return { step: g.tutorial ? 9 : 4, key: '向上折饼', detail: '按住饼的下沿，向上拖拢', focus: ['fold:edge'], progress: g.cooking.foldProgress }; }
const tutorialSteps = [
    ['倒入面糊', '点击面糊壶，开始制作', 'food:batter'],
    ['摊开煎饼', '沿铁板上的环形轨道拖动，补齐亮点附近的缺口', 'scrape'],
    ['拿一颗鸡蛋', '点击蛋盘拿一颗鸡蛋', 'food:egg'],
    ['抹匀鸡蛋', '从蛋黄开始拖动，把蛋液涂到整张饼', 'scrape'],
    ['可以翻面了', '点击铲子，把煎饼翻过来', 'flip'],
    ['加一份甜面酱', '点甜面酱，先把酱放到饼上', 'food:sweet'],
    ['刷匀酱料', '拖动刷酱，刷到喜欢的浓淡就收手', 'scrape'],
    ['放入果篦儿', '点击脆片托盘，加一片果篦儿', 'food:crisp'],
    ['向上折饼', '按住饼的下沿，向上拖拢', 'fold'],
    ['装进纸袋', '点击纸袋，准备交给顾客', 'bag'],
    ['交给这位顾客', '点击橙色名牌的顾客交餐', 'customer'],
];
const tutorialStepCount = tutorialSteps.length;
function tutorialAction(g) {
    const p = g.cooking;
    if (p.heldEgg)
        return eggAction(g, 3);
    if (p.stage === 'folding')
        return foldAction(g);
    const indexByStage = {
        empty: 0,
        batter: 1,
        egg: !p.ingredients.egg ? 2 : p.eggSpread < 1 ? 3 : 4,
        flipped: !p.ingredients.sweet ? 5 : p.brushTravel < 35 ? 6 : !p.ingredients.crisp ? 7 : 8,
        folded: 9,
        bagged: 10,
    };
    const i = indexByStage[p.stage];
    if (i === 6)
        return sauceBrushAction(Math.min(1, p.brushTravel / 35), 7);
    const [key, detail, target] = tutorialSteps[i];
    const focus = target === 'customer' ? (g.target ? ['customer:' + g.target.id] : []) : target === 'fold' ? ['fold', 'fold:edge'] : [target];
    const progress = i === 1 ? p.spread : i === 3 ? p.eggSpread : 0;
    return { step: i + 1, key, detail, focus: p.stage === 'folded' && p.foldTime < .22 ? [] : focus, progress };
}
function tutorialAllows(g, id) { return !g.tutorial || (id === 'scrape' && g.cooking.stage === 'flipped' && !!g.cooking.ingredients.sweet) || (id === 'fold' && ['folding', 'folded'].includes(g.cooking.stage)) || (id === 'food:egg' && !!g.cooking.heldEgg) || ['discard', 'boss'].includes(id) || tutorialAction(g).focus.includes(id); }
function restockPhase(remaining) { return remaining <= 0 ? 'ready' : remaining > 3.7 ? 'fetch' : remaining > 2.5 ? 'carry' : 'pour'; }
function clawGeometry(g) { const th = g.theft; if (!th)
    return null; const ci = g.customers.findIndex(c => c.id === th.customer), sx = customerX(Math.max(0, ci), g.profile.shop), sy = 286, r = stationRect(foods.findIndex(f => f[0] === th.food)); const extension = th.slapped ? Math.max(0, th.remaining / .65) * (th.reach ?? 1) : theftReach(th.remaining), e = extension * extension * (3 - 2 * extension); return { sx, sy, hx: sx + (r.x + r.w / 2 - sx) * e, hy: sy + (r.y + r.h / 2 - sy) * e, extension }; }


const frames = {
    pan: [2, 2, 592, 318], tray: [600, 2, 310, 142], jug: [917, 2, 152, 174], bowl: [1078, 2, 158, 115],
    carton: [600, 149, 210, 134], cutlet: [816, 179, 220, 104], egg: [1084, 150, 52, 66], crepe: [2, 324, 408, 178],
    sweetGlaze: [962, 325, 108, 60], chiliOil: [1077, 325, 108, 60], scallion: [416, 325, 170, 61], cilantro: [592, 325, 176, 60], sesame: [774, 325, 178, 49],
};
const turn = Math.PI * 2;
function drawProp(c, atlas, name, x, y, w, h) {
    const [sx, sy, sw, sh] = frames[name];
    c.drawImage(atlas, sx, sy, sw, sh, x, y, w, h);
}
function oval(c, x, y, rx, ry, fill) {
    c.beginPath();
    c.ellipse(x, y, rx, ry, 0, 0, turn);
    c.fillStyle = fill;
    c.fill();
}
let shadowStamp;
function contactShadow(c, x, y, w, h) {
    if (!shadowStamp) {
        const tile = document.createElement('canvas');
        tile.width = 128;
        tile.height = 20;
        const b = tile.getContext('2d');
        b.scale(64, 10);
        const shade = b.createRadialGradient(1, 1, 0, 1, 1, 1);
        shade.addColorStop(0, '#45240c78');
        shade.addColorStop(.7, '#45240c45');
        shade.addColorStop(1, '#45240c00');
        b.fillStyle = shade;
        b.fillRect(0, 0, 2, 2);
        shadowStamp = tile;
    }
    c.drawImage(shadowStamp, x, y, w, h);
}
function drawIron(c, atlas) {
    contactShadow(c, 365, 599, 549, 32);
    const [x, y, w, h] = frames.pan;
    // The circular cooking surface projects further into depth than the front of the burner.
    c.drawImage(atlas, x, y, w, 272, 380, 399, 520, 211);
    c.drawImage(atlas, x, y + 272, w, h - 272, 380, 610, 520, 16);
}
function stockPhase(m, clock) {
    return m.duration ? Math.max(0, Math.min(1, (clock - m.since) / m.duration)) : 1;
}
function shownStock(m, clock) {
    const u = stockPhase(m, clock);
    const count = u === 1 ? m.to : m.from + (m.to - m.from) * u * u * (3 - 2 * u);
    // Preserve the surface tilt if a second scoop interrupts the first.
    const wave = u === 1 ? 0 : (m.carry ?? 0) * (1 - u) ** 3 + Math.sign(m.to - m.from) * Math.sin(u * Math.PI * 3) * Math.sin(u * Math.PI) * (1 - u);
    return { count, wave };
}
// Two short, fading crests spread from the point where the ladle or spoon broke the surface.
// Draw in the liquid's local coordinates, behind the glass and inside the wet area.
function stockRipples(c, rx, ry, u, shine) {
    if (u <= 0 || u >= 1)
        return;
    for (let i = 0; i < 2; i++) {
        const t = (u - i * .19) / (1 - i * .19);
        if (t <= 0)
            continue;
        const r = .14 + .88 * (1 - (1 - t) ** 1.6);
        c.save();
        c.globalAlpha *= Math.sin(Math.PI * t) * (.88 - .42 * t);
        c.beginPath();
        c.ellipse(0, .7, rx * r, ry * r, 0, .2 + i * .44, 2.55 + i * .36);
        c.strokeStyle = '#5e280f94';
        c.lineWidth = 1.2;
        c.stroke();
        c.beginPath();
        c.ellipse(0, 0, rx * r, ry * r, 0, .16 + i * .44, 2.57 + i * .36);
        c.strokeStyle = shine;
        c.lineWidth = 1.3 - .58 * t;
        c.stroke();
        c.beginPath();
        c.ellipse(0, 0, rx * r, ry * r, 0, 3.42 + i * .28, 4.86 + i * .18);
        c.stroke();
        c.restore();
    }
}
function paintJug(c, atlas, level, wave, u, fall) {
    if (level > 0) {
        c.save();
        c.globalAlpha = Math.min(1, level / .06);
        c.beginPath();
        c.moveTo(22.5, 24);
        c.bezierCurveTo(22, 2, 75, -4, 86, 17);
        c.lineTo(78, 85);
        c.bezierCurveTo(77, 95, 34, 99, 28, 86);
        c.closePath();
        c.clip();
        const cx = 53.9 + 1.5 * level, cy = 83.9 - 55.6 * level, rx = 23.5 + 7.7 * level, ry = 8.3 + 5.4 * level, tilt = wave * .13;
        // A thin film clings to the inside wall after a pour, then drains back down.
        if (fall > 0 && u < 1) {
            c.save();
            c.globalAlpha *= Math.sin(u * Math.PI) * .74;
            c.lineCap = 'round';
            for (const side of [-1, 1]) {
                const wetY = cy + side * rx * tilt, wetX = cx + side * (rx - 1);
                const trace = Math.min(13, fall * 55.6 + 2.5) * (1 - u * .46);
                c.beginPath();
                c.moveTo(wetX, wetY + 2);
                c.lineTo(wetX + side * trace * .11, wetY - trace);
                c.strokeStyle = '#f3d497';
                c.lineWidth = 2.6;
                c.stroke();
                c.beginPath();
                c.moveTo(wetX - side, wetY);
                c.lineTo(wetX - side, wetY - trace * .82);
                c.strokeStyle = '#fff2cc';
                c.lineWidth = .8;
                c.stroke();
            }
            c.restore();
        }
        const body = c.createLinearGradient(25, 0, 83, 0);
        body.addColorStop(0, '#c69b60');
        body.addColorStop(.16, '#efd29b');
        body.addColorStop(.63, '#f5dbac');
        body.addColorStop(1, '#cfaa72');
        c.beginPath();
        c.moveTo(cx - rx, cy - rx * tilt);
        c.lineTo(cx + rx, cy + rx * tilt);
        c.lineTo(78, 85);
        c.bezierCurveTo(76, 96, 34, 98, 29, 85);
        c.closePath();
        c.fillStyle = body;
        c.fill();
        c.save();
        c.clip();
        for (let i = 0; i < 25; i++) {
            const x = 32 + (i * 19.3) % 45, y = 34 + (i * 13.7) % 55;
            if (y > cy + ry * .65)
                oval(c, x, y, .34, .27, '#b6915654');
        }
        c.restore();
        c.translate(cx, cy);
        c.rotate(tilt);
        const surface = c.createRadialGradient(-7, -3, 0, 0, 1, rx);
        surface.addColorStop(0, '#fff1c8');
        surface.addColorStop(.82, '#f6dea8');
        surface.addColorStop(1, '#d4b278');
        oval(c, 0, 0, rx, ry, surface);
        c.clip();
        c.save();
        c.translate(rx * .14, -ry * .05);
        stockRipples(c, rx, ry, u, '#fff7da');
        c.restore();
        c.beginPath();
        c.ellipse(0, 0, rx - .5, ry - .3, 0, .1, Math.PI * .89);
        c.strokeStyle = '#fff5d4b0';
        c.lineWidth = 1;
        c.stroke();
        for (let i = 0; i < 8; i++) {
            const angle = 3.12 + i * .35;
            oval(c, Math.cos(angle) * rx * .86, Math.sin(angle) * ry * .79, .58 + (i % 3) * .17, .34, '#c6a1699c');
        }
        c.restore();
    }
    drawProp(c, atlas, 'jug', 0, 0, 100, 100);
}
function paintBowl(c, atlas, chili, level, wave, u) {
    c.save();
    c.translate(3, 15);
    c.scale(.94, .84);
    drawProp(c, atlas, 'bowl', 0, 0, 100, 100);
    if (level > 0) {
        c.save();
        c.globalAlpha = Math.min(1, level / .055);
        c.beginPath();
        c.ellipse(50, 38.8, 43.4, 33.7, 0, 0, turn);
        c.clip();
        const cx = 50, cy = 57.8 - 17 * level, rx = 13 + 29.4 * Math.sqrt(level), ry = 8.2 + 23.7 * Math.sqrt(level);
        c.translate(cx, cy);
        c.rotate(wave * .08);
        const glaze = c.createRadialGradient(-rx * .4, -ry * .44, 0, 0, 0, rx);
        glaze.addColorStop(0, chili ? '#ce4222' : '#794027');
        glaze.addColorStop(.55, chili ? '#ad3017' : '#5b2c1c');
        glaze.addColorStop(.95, chili ? '#7e2414' : '#412017');
        glaze.addColorStop(1, chili ? '#e77934' : '#925c32');
        oval(c, 0, 0, rx, ry, glaze);
        c.beginPath();
        c.ellipse(0, 0, rx - .65, ry - .5, 0, 0, turn);
        c.clip();
        c.globalAlpha *= .86;
        // The oil flecks stay the same size as more of the bowl wall is exposed.
        drawProp(c, atlas, chili ? 'chiliOil' : 'sweetGlaze', -42.4, -31.9, 84.8, 63.8);
        c.translate(-1.7 + 9 * level, -4.7 * level);
        stockRipples(c, rx, ry, u, chili ? '#ffc671' : '#ffd5a1');
        c.restore();
    }
    // The visible length of the spoon changes where the surface meets its handle.
    const tipY = 56 - 22 * level + wave * 1.2, tipX = 82 - (tipY + 10) * .51;
    c.lineCap = 'round';
    c.beginPath();
    c.moveTo(tipX, tipY);
    c.quadraticCurveTo(65, 24, 82, -10);
    c.strokeStyle = '#694026';
    c.lineWidth = 7;
    c.stroke();
    c.strokeStyle = '#c18b51';
    c.lineWidth = 4.6;
    c.stroke();
    c.beginPath();
    c.moveTo(tipX - .6, tipY - 2);
    c.lineTo(81, -9.5);
    c.strokeStyle = '#e6b777';
    c.lineWidth = 1;
    c.stroke();
    c.save();
    c.translate(tipX, tipY);
    c.rotate(.48);
    oval(c, 0, 0, 3.5, 5.1, level > .02 ? (chili ? '#a54021' : '#68331b') : '#ad7547');
    c.restore();
    c.restore();
}
function paintCarton(c, atlas, count) {
    drawProp(c, atlas, 'carton', 0, 0, 100, 100);
    for (let i = 0; i < Math.ceil(count); i++) {
        const col = i % 4, row = Math.floor(i / 4), portion = Math.min(1, count - i);
        const x = 16.9 + 21.8 * col + .45 * (col - 1.5) * row, y = 20.5 + row * 25.6;
        c.save();
        c.globalAlpha = portion;
        oval(c, x, y + 8, 8.7, 3.1, '#53352370');
        drawProp(c, atlas, 'egg', x - 8.2, y - 16 - (1 - portion) * 5, 16.4, 28);
        c.restore();
    }
}
function paintHerbs(c, atlas, id, level) {
    // Clip the original grains and leaves at their native size as the mound recedes.
    const radius = Math.sqrt(level), cx = 46 + 3 * level, cy = 64 - 20 * level, rx = 43 * radius, ry = 31 * radius;
    c.beginPath();
    for (let i = 0; i < 72; i++) {
        const a = i * turn / 72, f = 1 + .041 * Math.sin(7 * a + .64) + .029 * Math.cos(11 * a + .16) + .024 * Math.sin(19 * a);
        const x = cx + Math.cos(a) * rx * f, y = cy + Math.sin(a) * ry * f;
        if (i)
            c.lineTo(x, y);
        else
            c.moveTo(x, y);
    }
    c.closePath();
    c.clip();
    // Anchor texture coordinates to the tray, even as a small pile settles toward its front.
    drawProp(c, atlas, id, 2, 9, 96, 70);
}
const trayCuts = { ham: [3, 3, 108, 81], sausage: [120, 3, 184, 68], youtiao: [309, 3, 244, 48], lettuce: [3, 92, 132, 80] };
function trayPiece(c, atlas, foodArt, id, w, h, piece) {
    if (id === 'chicken') {
        drawProp(c, atlas, 'cutlet', -w / 2, -h / 2, w, h);
        return;
    }
    if (id === 'crisp' || id === 'pork') {
        c.drawImage(piece(id), -w / 2, -h / 2, w, h);
        return;
    }
    const [x, y, sw, sh] = trayCuts[id];
    c.drawImage(foodArt, x, y, sw, sh, -w / 2, -h / 2, w, h);
}
// First fill the far side. Successive pieces sit closer to the player or on top of the stack.
const piles = {
    chicken: { w: 51, h: 66, places: [[39, 52, -.13], [61, 55, .12], [36, 55, -.08], [61, 54, .13], [44, 47, -.09], [58, 42, .09], [43, 34, -.11], [54, 28, .035]] },
    ham: { w: 22, h: 70, places: [[74, 43, .05], [68, 43, .07], [61, 44, .04], [55, 45, .025], [48, 46, .015], [41, 47, -.01], [34, 48, -.03], [27, 49, -.08]] },
    sausage: { w: 37, h: 47, places: [[28, 41, -.13], [58, 38, .04], [76, 47, .13], [35, 52, -.21], [60, 55, .11], [24, 64, -.15], [53, 61, -.045], [76, 64, .11]] },
    lettuce: { w: 28, h: 72, places: [[20, 44, -.12], [40, 38, .20], [59, 45, .25], [78, 41, .17], [27, 55, -.28], [45, 53, -.12], [60, 54, .16], [75, 52, .29]] },
    youtiao: { w: 59, h: 43, places: [[37, 40, -.1], [62, 40, -.025], [41, 47, -.03], [63, 53, .04], [42, 63, .045], [61, 63, -.055], [48, 47, -.10], [53, 35, -.08]] },
    crisp: { w: 66, h: 58, places: [[42, 59, -.06], [55, 59, .06], [45, 52, -.07], [53, 52, .05], [44, 46, .06], [54, 43, -.05], [45, 36, .04], [51, 30, -.05]] },
    pork: { w: 48, h: 48, places: [[31, 41, -.12], [59, 39, .08], [75, 48, .06], [30, 54, -.08], [52, 52, .20], [70, 59, -.13], [37, 62, -.08], [57, 61, .07]] },
};
function paintTray(c, atlas, foodArt, id, count, piece, aspect) {
    drawProp(c, atlas, 'tray', 0, 0, 100, 100);
    if (count <= 0)
        return;
    c.save();
    c.beginPath();
    c.moveTo(10, 6);
    c.quadraticCurveTo(49, -4, 90, 6);
    c.quadraticCurveTo(94, 7, 95.6, 17);
    c.lineTo(98, 70);
    c.quadraticCurveTo(98, 81, 90, 81.2);
    c.lineTo(10, 81.2);
    c.quadraticCurveTo(2, 81, 2.8, 71);
    c.lineTo(5.6, 17);
    c.quadraticCurveTo(6, 9, 10, 6);
    c.closePath();
    c.clip();
    if (id === 'scallion' || id === 'cilantro' || id === 'sesame') {
        const level = count / stockCapacity(id), radius = Math.sqrt(level), cx = 46 + 3 * level, cy = 64 - 20 * level;
        contactShadow(c, cx - 46 * radius, cy + 4 * radius, 92 * radius, 34 * radius);
        c.save();
        paintHerbs(c, atlas, id, level);
        c.restore();
        for (let i = 0; i < Math.ceil(15 * level); i++) {
            const a = i * 2.4, dist = Math.sqrt((i + .3) / 15) * radius;
            const x = cx + 35 * Math.cos(a) * dist, y = cy + 23 * Math.sin(a) * dist, w = (id === 'sesame' ? 2.3 : id === 'cilantro' ? 12 : 5.4) / Math.max(1, aspect / 3);
            const part = Math.min(1, 15 * level - i);
            c.save();
            c.globalAlpha = part;
            contactShadow(c, x - w * .5, y, w, id === 'sesame' ? 2 : 6);
            c.translate(x + (1 - part) * 4, y - (1 - part) * 10);
            c.scale(1 / aspect, 1);
            c.rotate(Math.sin(i * 5) * .35 + (1 - part));
            c.scale(aspect, 1);
            c.drawImage(piece(id), -w / 2, -w * .32 * aspect, w, w * .64 * aspect);
            c.restore();
        }
    }
    else {
        const { w, h, places } = piles[id], towardPan = id === 'crisp' || id === 'pork' ? 1 : -1;
        // A fractional stock level represents a single moving piece. Its neighbours stay fixed.
        // Reversing the trajectory lays the stack back down, bottom first, on a refill.
        for (let i = 0; i < Math.ceil(count); i++) {
            const [x, y, angle] = places[i], part = Math.min(1, count - i), scale = .93 + (i % 3) * .034;
            const lift = 1 - part, slide = towardPan * lift * lift * 13;
            c.save();
            // The cast shadow stays on the food below as the slice peels up and turns edge-on.
            c.globalAlpha = part;
            contactShadow(c, x - w * (.54 + .06 * lift) + slide * .36, y + .07 * h, w * (1.08 + .12 * lift), h * (.59 + .16 * lift));
            c.globalAlpha = Math.min(1, part * 3);
            c.translate(x + slide, y - lift * (10 + .12 * h));
            c.scale(1 / aspect, 1);
            c.rotate(angle + towardPan * lift * .13);
            c.scale(aspect * scale * (1 + .05 * lift), scale * (1 - .43 * lift));
            trayPiece(c, atlas, foodArt, id, w, h, piece);
            c.restore();
        }
    }
    c.restore();
    // The original front steel lip sits in front of the bottom row at every stock level.
    const [sx, sy, sw, sh] = frames.tray, lip = Math.ceil(sh * .82);
    c.drawImage(atlas, sx, sy + lip, sw, sh - lip, 0, lip / sh * 100, 100, 100 - lip / sh * 100);
}
class CounterStock {
    constructor() {
        this.tiles = new Map();
    }
    bind(inventory) { if (this.inventory !== inventory) {
        this.tiles.clear();
        this.inventory = inventory;
    } }
    draw(c, atlas, foodArt, id, quantity, r, clock, piece, focus) {
        const target = Math.max(0, Math.min(stockCapacity(id), quantity));
        let cached = this.tiles.get(id);
        if (!cached) {
            const tile = document.createElement('canvas');
            tile.width = Math.ceil(r.w * 1.3);
            tile.height = Math.ceil(r.h * 1.3);
            cached = { tile, motion: { from: target, to: target, since: clock, duration: 0 }, last: -1 };
            this.tiles.set(id, cached);
        }
        if (target !== cached.motion.to) {
            const { count: from, wave: carry } = shownStock(cached.motion, clock);
            // Match a single lift to the filling landing. Keep longer pours and multi-piece losses readable.
            const liquid = id === 'batter' || id === 'sweet' || id === 'chili';
            const duration = target > from ? .74 : liquid || from - target > 1 ? .52 : .32;
            cached.motion = { from, to: target, since: clock, duration, carry };
        }
        const { count, wave } = shownStock(cached.motion, clock), tile = cached.tile;
        if (count !== cached.last) {
            const b = tile.getContext('2d');
            b.setTransform(tile.width / 100, 0, 0, tile.height / 100, 0, 0);
            b.clearRect(0, 0, 100, 100);
            if (id === 'batter')
                paintJug(b, atlas, count / stockCapacity(id), wave, stockPhase(cached.motion, clock), (cached.motion.from - count) / stockCapacity(id));
            else if (id === 'sweet' || id === 'chili')
                paintBowl(b, atlas, id === 'chili', count / stockCapacity(id), wave, stockPhase(cached.motion, clock));
            else if (id === 'egg')
                paintCarton(b, atlas, count);
            else
                paintTray(b, atlas, foodArt, id, count, piece, r.w / r.h);
            cached.last = count;
        }
        contactShadow(c, r.x, r.y + r.h * .86, r.w, r.h * .18);
        c.drawImage(tile, r.x, r.y, r.w, r.h);
        if (focus) {
            // A small, moving enamel marker points at the actual tray without boxing in its artwork.
            const cx = r.x + r.w * .5, cy = r.y + r.h * .12 + Math.sin(clock * 5) * 2;
            c.save();
            c.lineWidth = 2;
            c.lineJoin = 'round';
            c.strokeStyle = '#873e1e';
            c.fillStyle = '#fff0ad';
            c.beginPath();
            c.moveTo(cx - 10, cy - 5);
            c.lineTo(cx + 10, cy - 5);
            c.lineTo(cx, cy + 7);
            c.closePath();
            c.fill();
            c.stroke();
            c.restore();
        }
    }
}









const herbStyles = {
    scallion: { width: 5, height: 2.5 },
    cilantro: { width: 6, height: 3.2 },
    sesame: { width: 3, height: 1.4 },
};
const herbs = Object.keys(herbStyles);
function herbScatter(id, portion) {
    const rotation = herbs.indexOf(id) * .96 + portion * 2.4;
    const bands = [{ count: 1, radius: .06 }, { count: 4, radius: .25 }, { count: 8, radius: .59 }, { count: 12, radius: .91 }];
    return bands.flatMap(({ count, radius }, band) => Array.from({ length: count }, (_, i) => {
        const angle = rotation + (i + .42 * Math.sin(i * 3 + portion) + band * .5) * 2 * Math.PI / count;
        const r = radius + .045 * Math.sin(i * 6 + portion + band);
        return { x: 640 + Math.cos(angle) * 190 * r, y: 502 + Math.sin(angle) * 79 * r, angle, size: .72 + .4 * (1 + Math.sin(i * 5 + portion)) / 2, delay: (i % 6) * .022 };
    }));
}
const herbPortions = Object.fromEntries(herbs.map(id => [id, Array.from({ length: 5 }, (_, i) => herbScatter(id, i))]));
const fillingLanes = {
    ham: { points: [[-115, -13], [0, -15], [94, -16]], w: 64, h: 27 },
    pork: { points: [[-113, 25], [-12, 28], [90, 24]], w: 63, h: 23 },
    sausage: { points: [[-133, 4], [-45, 6], [54, 5]], w: 53, h: 20 },
    chicken: { points: [[-82, 40], [25, 42], [116, 33]], w: 61, h: 26 },
    lettuce: { points: [[-115, -34], [-58, -36], [1, -34], [61, -35], [115, -33]], w: 74, h: 42 },
    crisp: { points: [[-69, 8], [8, 6], [78, 4]], w: 65, h: 32 },
};
const pieceCuts = {
    ham: { tilt: .22, edge: [[6, 457], [19, 444], [104, 403], [120, 398], [131, 400], [142, 414], [145, 430], [139, 450], [119, 475], [79, 499], [69, 501], [48, 482], [18, 480], [8, 473]] },
    pork: { tilt: .38, edge: [[231, 520], [249, 509], [269, 505], [298, 490], [328, 478], [351, 460], [372, 447], [385, 448], [396, 457], [397, 475], [386, 492], [356, 503], [325, 519], [292, 531], [268, 545], [246, 550], [234, 544]] },
    sausage: { tilt: .66, edge: [[464, 523], [469, 510], [489, 491], [520, 471], [544, 454], [565, 443], [580, 443], [594, 450], [594, 468], [580, 487], [544, 514], [511, 540], [491, 548], [479, 548], [467, 542]] },
    chicken: { tilt: -.70, edge: [[9, 667], [22, 640], [30, 632], [45, 633], [55, 642], [66, 645], [78, 657], [94, 663], [107, 678], [119, 682], [131, 699], [145, 713], [152, 733], [148, 743], [133, 751], [114, 747], [95, 737], [81, 723], [66, 716], [49, 704], [36, 699], [22, 682]] },
    lettuce: { tilt: .57, edge: [[658, 541], [669, 523], [681, 493], [697, 467], [714, 447], [730, 432], [744, 425], [749, 419], [759, 424], [765, 416], [776, 420], [778, 431], [785, 433], [789, 443], [786, 453], [794, 460], [789, 469], [793, 480], [785, 487], [785, 497], [773, 504], [763, 503], [758, 516], [742, 522], [728, 524], [710, 538], [694, 541], [684, 555], [673, 555]] },
    crisp: { tilt: .18, edge: [[603, 245], [755, 201], [769, 204], [794, 306], [784, 317], [764, 322], [750, 333], [744, 350], [624, 384], [613, 367]] },
    youtiao: { tilt: 1.08, edge: [[207, 750], [207, 690], [307, 543], [326, 531], [348, 534], [360, 549], [374, 542], [390, 550], [391, 578], [305, 767], [289, 776], [250, 770], [247, 760], [225, 762]] },
    scallion: { tilt: 0, edge: [[474, 161], [477, 155], [484, 151], [493, 151], [501, 155], [505, 163], [505, 174], [502, 179], [494, 183], [482, 182], [476, 178], [474, 172]] },
    cilantro: { tilt: .3, edge: [[612, 94], [614, 83], [620, 81], [618, 72], [624, 67], [634, 67], [632, 61], [642, 57], [651, 62], [656, 73], [663, 68], [670, 74], [670, 87], [679, 92], [687, 103], [677, 100], [664, 97], [656, 102], [646, 95], [637, 100], [627, 95], [621, 97]] },
    sesame: { tilt: 0, edge: [[93, 342], [101, 341], [108, 343], [110, 347], [105, 351], [98, 352], [92, 348]] },
};
function easeFold(value) { const u = Math.max(0, Math.min(1, value)); return u * u * (3 - 2 * u); }
function packingPose(time, thickness = 0) {
    const lift = easeFold(time / .32), insert = easeFold((time - .32) / .38);
    // The paper opens while the cook raises the folded pancake. Only the paper flexes on entry.
    const opening = easeFold((time - .06) / .24), settle = Math.sin(Math.PI * insert);
    const full = Math.min(1, thickness / 32), spread = opening * (1 - .12 * insert) + .08 * settle;
    return { scale: 1 - .41 * lift, centerY: 502 - 78 * lift + (66 - full * 4) * insert + 2 * settle,
        bagY: 595 - 135 * lift + 2 * settle, opacity: lift, opening: spread,
        width: .8 + (.22 + .045 * full) * spread, lipDrop: (7 + 4 * full) * spread };
}
const fillingOrder = ['lettuce', 'ham', 'pork', 'chicken', 'sausage', 'crisp', 'youtiao'];
const landingDelay = (id) => id === 'lettuce' ? .12 : .073;
const portionOffsets = [0, -8, 8, -15, 15];
function fillingPieces(id, portion) {
    const offset = portionOffsets[portion] ?? 0;
    if (id === 'youtiao')
        return [{ x: 640 + offset * .6, y: 502 + offset * 1.2, w: 165, h: 22, angle: offset * .006 }];
    const { points, w, h } = fillingLanes[id];
    return points.map(([dx, dy], i) => ({
        x: 640 + dx + offset * .52, y: 502 + dy + offset, w, h,
        angle: (i % 2 === 0 ? -.15 : .12) + offset * .009
    }));
}
// Keep the same pieces and horizontal spacing when the wings tuck in. A second
// youtiao adds height along the middle, lettuce lifts the ends, a wafer stays thin.
const layerThickness = { lettuce: 4, ham: 3, pork: 5, chicken: 7, sausage: 8, crisp: 5, youtiao: 12 };
function wrapContour(p) {
    const layers = fillingOrder.flatMap(id => {
        const count = (p.ingredients[id] || 0) - (p.underside[id] || 0);
        return Array.from({ length: count }, (_, n) => fillingPieces(id, n).map(piece => {
            const dx = piece.x - 640;
            const x = 640 + Math.sign(dx) * Math.min(Math.abs(dx), 208 - Math.abs(dx)) * .87;
            // Let a second stick sit on its own visible line rather than hiding it under the first.
            const yOffset = id === 'youtiao' ? (n - (count - 1) / 2) * Math.min(9, 18 / Math.max(1, count - 1)) : (piece.y - 502) * .16;
            return { ...piece, id, x, yOffset };
        })).flat();
    });
    const edge = Array.from({ length: 17 }, (_, i) => {
        const x = 536 + 13 * i, arch = 1 - ((x - 640) / 104) ** 2;
        let volume = 0;
        for (const layer of layers) {
            const d = Math.abs(x - layer.x) / (layer.w * .49 + 23);
            volume += layerThickness[layer.id] * (1 - easeFold((d - .48) / .52));
        }
        const depth = 3 + 28 * (1 - Math.exp(-volume / 28));
        const crest = 433 - 13 * arch - .46 * depth;
        return { x, depth, crest, lip: crest + 1 + .77 * depth, seam: 502 + arch * (2 + .49 * depth) };
    });
    return { layers, edge, thickness: edge.reduce((sum, e) => sum + e.depth, 0) / edge.length };
}
function foldRidge(ctx, points, key, move = true) {
    const first = points[0], last = points[points.length - 1];
    if (move)
        ctx.moveTo(first.x, first[key]);
    else
        ctx.lineTo(first.x, first[key]);
    for (let i = 1; i < points.length - 1; i++) {
        const a = points[i], b = points[i + 1];
        ctx.quadraticCurveTo(a.x, a[key], (a.x + b.x) / 2, (a[key] + b[key]) / 2);
    }
    ctx.lineTo(last.x, last[key]);
}
class Scene {
    constructor(canvas, source) {
        this.canvas = canvas;
        this.hits = [];
        this.clock = 0;
        this.pointer = { x: -100, y: -100 };
        this.dragging = false;
        this.toolAngle = 0;
        this.muted = false;
        this.tutorialDone = false;
        this.refillPrevious = 0;
        this.refillFlash = 0;
        this.flipAge = 1;
        this.toast = '';
        this.toastAge = 0;
        this.touchFocus = '';
        this.touchAge = 0;
        this.effects = [];
        this.visibleFold = 0;
        this.counter = new CounterStock();
        this.phoneStock = new CounterStock();
        this.pieces = new Map();
        this.crackedEgg = null;
        this.crackTime = -1;
        this.eggPullDirection = new WeakMap();
        this.sauceTexture = new WeakMap();
        this.ingredientArrivals = new WeakMap();
        this.arrivals = new Map();
        this.departures = [];
        this.previousCustomers = [];
        this.ctx = canvas.getContext('2d');
        const picture = (path) => { const img = new Image(); img.src = path; return img; };
        this.market = source?.market ?? picture(art[0]);
        this.trayFood = source?.trayFood ?? picture(art[1]);
        this.background = source?.background ?? picture(art[2]);
        this.neighbors = source?.neighbors ?? picture(art[3]);
        this.foodAtlas = source?.foodAtlas ?? picture(art[4]);
        this.hands = source?.hands ?? picture(art[5]);
        this.kitchen = source?.kitchen ?? picture(art[6]);
    }
    box(x, y, w, h, color, r = 12) { const c = this.ctx; c.fillStyle = color; c.beginPath(); c.roundRect(x, y, w, h, r); c.fill(); }
    panel(x, y, w, h, color = '#fff3d9', r = 16) { const c = this.ctx; c.save(); c.shadowColor = '#2e170d55'; c.shadowBlur = 16; c.shadowOffsetY = 5; this.box(x, y, w, h, color, r); c.restore(); c.strokeStyle = '#fff9e955'; c.lineWidth = 1; c.beginPath(); c.roundRect(x + .5, y + .5, w - 1, h - 1, r); c.stroke(); }
    text(s, x, y, size = 18, color = '#452e25', align = 'center', maxWidth = 1180, bold = false) { const c = this.ctx; c.font = `${bold || size >= 22 ? '600 ' : ''}${size}px system-ui,-apple-system,sans-serif`; c.fillStyle = color; c.textAlign = align; c.fillText(t(s), x, y, maxWidth); }
    ellipse(x, y, rx, ry, color) { const c = this.ctx; c.fillStyle = color; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, Math.PI * 2); c.fill(); }
    path(points, fill, stroke = '#704632', width = 2) { const c = this.ctx; c.beginPath(); points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fillStyle = fill; c.fill(); c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
    hit(id, x, y, w, h) { this.hits.push({ id, x, y, w, h }); }
    hovered(id) { const h = this.hits.find(v => v.id === id); return !!h && this.pointer.x >= h.x && this.pointer.x <= h.x + h.w && this.pointer.y >= h.y && this.pointer.y <= h.y + h.h; }
    sprite(index, x, y, w, h = w) { if (index === 20) {
        const c = this.ctx;
        c.save();
        c.translate(x + w * .5, y + h * .5);
        c.rotate(-.25);
        for (let n = 0; n < 2; n++) {
            this.box(-w * .23 + n * w * .24, -h * .36, w * .23, h * .72, '#c28233', w * .08);
            this.box(-w * .20 + n * w * .24, -h * .34, w * .12, h * .65, '#edb95c', w * .06);
        }
        c.restore();
        return;
    } const im = this.kitchen, c = this.ctx; if (im.complete && im.naturalWidth) {
        const xs = [0, 294, 566, 846, 1122], ys = [0, 279, 538, 793, 1067, 1402], col = index % 4, row = Math.floor(index / 4), sx = im.naturalWidth / 1122, sy = im.naturalHeight / 1402;
        c.drawImage(im, xs[col] * sx, ys[row] * sy, (xs[col + 1] - xs[col]) * sx, (ys[row + 1] - ys[row]) * sy, x, y, w, h);
    }
    else {
        this.ellipse(x + w / 2, y + h / 2, w * .3, h * .28, foods[index]?.[2] || '#dcb569');
    } }
    atlasFood(index, x, y, w, h) { const im = this.foodAtlas; if (!im.complete || !im.naturalWidth)
        return; const cells = [[.02, .025, .235, .22], [.28, .035, .18, .21], [.50, .05, .235, .19], [.75, .03, .24, .21], [.01, .28, .24, .18], [.26, .28, .23, .17], [.50, .28, .23, .17], [.75, .25, .24, .225], [0, .49, .245, .18], [.255, .485, .235, .19], [.50, .48, .235, .19], [.75, .475, .24, .21], [0, .70, .25, .24], [.255, .66, .235, .30], [.50, .685, .24, .26], [.75, .70, .24, .25]]; const [sx, sy, sw, sh] = cells[index], scale = Math.min(w / (sw * im.naturalWidth), h / (sh * im.naturalHeight)), dw = sw * im.naturalWidth * scale, dh = sh * im.naturalHeight * scale; const dx = x + (w - dw) / 2, dy = y + (h - dh) / 2, c = this.ctx; c.save(); if (index === 13) {
        c.beginPath();
        [[.55, 0], [1, 0], [1, .44], [.35, 1], [0, 1], [0, .68]].forEach(([px, py], i) => i ? c.lineTo(dx + px * dw, dy + py * dh) : c.moveTo(dx + px * dw, dy + py * dh));
        c.closePath();
        c.clip();
    } c.drawImage(im, sx * im.naturalWidth, sy * im.naturalHeight, sw * im.naturalWidth, sh * im.naturalHeight, dx, dy, dw, dh); c.restore(); }
    foodArt(id, x, y, w, h) { const index = foods.findIndex(f => f[0] === id); if (index >= 0)
        this.atlasFood(index, x, y, w, h); }
    handArt(index, x, y, w, h) { const im = this.hands; if (!im.complete || !im.naturalWidth)
        return; const ranges = [[0, .36], [.36, .32], [.715, .285]], r = ranges[index]; this.ctx.drawImage(im, r[0] * im.naturalWidth, 0, r[1] * im.naturalWidth, im.naturalHeight, x, y, w, h); }
    person(look, x, y, w = 182, h = 208) { const im = this.neighbors, c = this.ctx; if (im.complete && im.naturalWidth) {
        const cw = im.naturalWidth / 2, ch = im.naturalHeight / 2;
        c.drawImage(im, look % 2 * cw, Math.floor(look / 2) * ch, cw, ch, x - w / 2, y, w, h);
    }
    else {
        this.ellipse(x, y + h * .25, w * .18, h * .2, '#e7b580');
        this.box(x - w * .27, y + h * .4, w * .54, h * .6, ['#68846a', '#ca8864', '#42756f', '#ca693c'][look]);
    } }
    focusRing(r, color = '#ffe29a') { const c = this.ctx; c.save(); c.shadowColor = color; c.shadowBlur = 10; c.strokeStyle = color; c.lineWidth = 2.2; c.beginPath(); c.roundRect(r.x - 3, r.y - 3, r.w + 6, r.h + 6, 12); c.stroke(); c.restore(); }
    crackEgg(p) { this.crackedEgg = p.heldEgg; this.crackTime = this.clock; }
    dropEgg(p, direction) {
        const layer = p.eggLayers[p.eggLayers.length - 1];
        if (layer)
            this.eggPullDirection.set(layer, Math.sign(direction) || 1);
    }
    notify(message, id = '', g) {
        this.toast = message;
        this.toastAge = 2;
        this.touchFocus = id;
        this.touchAge = 1.5;
        if (id === 'flip')
            this.flipAge = 0;
        if (id.startsWith('food:')) {
            const food = id.slice(5);
            if (g && food !== 'batter') {
                const portions = this.ingredientArrivals.get(g.cooking) ?? new Map();
                const times = portions.get(food) ?? [];
                times[(g.cooking.ingredients[food] || 1) - 1] = this.clock;
                portions.set(food, times);
                this.ingredientArrivals.set(g.cooking, portions);
            }
            else {
                const index = foods.findIndex(f => f[0] === food), r = stationRect(index);
                this.effects.push({ kind: 'food', age: 0, life: food === 'batter' ? .68 : .37, x: r.x + r.w / 2, y: r.y + r.h / 2, tx: 640, ty: 496, index: index === 13 ? 20 : index });
            }
        }
        if (id === 'serve' && g) {
            for (let n = 0; n < 5; n++)
                this.effects.push({ kind: 'coin', age: -n * .07, life: .9, x: 640 + n * 13, y: 295, tx: 654, ty: 49, index: 19 });
            this.effects.push({ kind: 'text', age: 0, life: 1.3, x: 640, y: 440, tx: 640, ty: 412, index: 0, label: message, color: '#fce4a6' });
        }
    }
    drawPhoneFood(c, g, id, r, focus) {
        this.phoneStock.bind(g.inventory);
        const held = id === 'egg' ? g.pans.filter(pan => pan.heldEgg).length : 0;
        this.phoneStock.draw(c, this.market, this.trayFood, id, g.inventory.stock[id] - held, r, this.clock, food => this.servingSprite(food), focus);
    }
    drawTool(g, i, r) {
        const c = this.ctx, p = g.cooking, id = toolIds[i], enabled = toolEnabled(g, id);
        this.ellipse(r.x + 52, r.y + 49, 31, 4, '#25180f66');
        c.save();
        c.globalAlpha = (enabled || !g.started) ? .98 : .47;
        if (id === 'bag')
            this.atlasFood(15, r.x + 18, r.y - 2, 68, 58);
        else if (id === 'fold') {
            this.path([[r.x + 26, r.y + 7], [r.x + 76, r.y + 7], [r.x + 68, r.y + 44], [r.x + 32, r.y + 44]], '#ecc985', '#a47242', 1.5);
            this.path([[r.x + 26, r.y + 7], [r.x + 53, r.y + 26], [r.x + 76, r.y + 7]], '#f7dba2', '#a47242', 1.5);
            if (['folding', 'folded'].includes(p.stage))
                this.text('↶', r.x + 52, r.y + 34, 27, '#80532e');
        }
        else
            this.sprite([13, 14, 15, 16, 17][i], r.x + 20, r.y - 2, 65, 58);
        c.restore();
    }
    draw(g, dt, portrait = false) {
        const c = this.ctx;
        this.clock += dt;
        this.hits = [];
        this.flipAge += dt;
        this.toastAge = Math.max(0, this.toastAge - dt);
        this.touchAge = Math.max(0, this.touchAge - dt);
        c.clearRect(0, 0, 1280, 720);
        const street = this.background, seam = Math.round(street.naturalHeight * .595), counterY = 327;
        c.drawImage(street, 0, 0, street.naturalWidth, seam, 0, 0, 1280, counterY);
        const shade = c.createLinearGradient(0, 0, 0, 400);
        shade.addColorStop(0, '#35251b55');
        shade.addColorStop(1, '#6c432000');
        c.fillStyle = shade;
        c.fillRect(0, 0, 1280, 400);
        this.drawDecor(g, portrait);
        this.panel(20, 17, 310, 65, '#452d24ed', 15);
        this.text('煎饼摊传奇', 42, 49, 25, '#ffe4b2', 'left', 268);
        this.text((getLanguage() === 'zh' ? `第 ${g.profile.days} 天 · ` : `DAY ${g.profile.days} · `) + (g.story ? storyProgress(g.profile.story, getLanguage() === 'zh') : g.profile.mode === 'tianjin' ? t('纯血天津人模式') : t(g.profile.shop ? '街角小店' : '街角煎饼摊')), 43, 69, 11, '#c7b197', 'left', 260);
        if (g.streak > 1 && !portrait)
            this.text((getLanguage() === 'zh' ? `连对 ${g.streak} 单 · 连单分 ${g.bonusPoints}` : `${g.streak} in a row · ${g.bonusPoints} combo pts`), 42, 113, 13, '#fff1ae', 'left', 232);
        const action = nextAction(g);
        const stats = [['今日收入', '¥ ' + g.money, 567], [g.tutorial ? '新手练习' : '剩余时间', g.tutorial ? action.step + ' / ' + tutorialStepCount : `${Math.floor(Math.ceil(g.time) / 60)}:${String(Math.ceil(g.time) % 60).padStart(2, '0')}`, 716], ['顾客满意', g.ratings.length ? g.satisfaction + '%' : '—', 865]];
        for (const [label, value, x] of stats) {
            this.panel(x, 19, 136, 60, '#fff2dceF', 13);
            this.text(label, x + 16, 40, 11, '#8c6a4c', 'left', 106);
            this.text(value, x + 16, 66, 23, g.time < 30 && label === '剩余时间' ? '#b34e3a' : '#553529', 'left', 106);
        }
        const customers = g.started ? g.customers : ([{ id: -1, look: 0, patience: 100, max: 100 }, { id: -2, look: 1, patience: 100, max: 100 }, { id: -3, look: 2, patience: 100, max: 100 }]);
        for (const old of this.previousCustomers)
            if (!customers.some(v => v.id === old.id))
                this.departures.push({ look: old.look, x: old.x, age: 0 });
        // The portrait crop starts at y=102. Keep a full row for the canvas fringe above the nameplates.
        const awningOnPhone = portrait && g.profile.equipped.includes('awning');
        const nameY = awningOnPhone ? 125 : 104, nameH = awningOnPhone ? 21 : 27, personY = nameY + nameH + 4;
        const guestWidth = g.profile.shop ? 134 : 174, hitHalf = g.profile.shop ? 66 : 84;
        customers.forEach((v, i) => {
            const x = customerX(i, g.profile.shop), age = (this.arrivals.get(v.id) ?? 0) + dt;
            this.arrivals.set(v.id, age);
            const enter = Math.min(1, age / .4), selected = v.id === g.target?.id;
            const guest = g.story && 'storySlot' in v && typeof v.storySlot === 'number' ? storyGuest(g.story.step, v.storySlot, getLanguage() === 'zh') : '';
            c.save();
            c.globalAlpha = enter;
            if (selected && g.started) {
                this.ellipse(x, 305, g.profile.shop ? 65 : 88, 19, '#ffe0a060');
                this.panel(x - 61, nameY, 122, nameH, '#c25e38', 9);
                this.text(guest ? '▸ ' + guest : '正在制作', x, nameY + nameH / 2 + 5, 12, '#fff5d6', 'center', 112);
            }
            else {
                this.panel(x - 55, nameY, 110, nameH, '#fff1d7e8', 9);
                this.text(guest || ['学生', '上班族', '老街坊'][v.look], x, nameY + nameH / 2 + 5, 12, '#74513c', 'center', 100);
            }
            this.person(v.look, x, personY + (1 - enter) * 24 + Math.sin(this.clock * 1.6 + i) * 1.5, guestWidth, 326 - personY);
            if (g.started) {
                this.box(x - 53, 320, 106, 5, '#503c2b80', 3);
                this.box(x - 53, 320, 106 * Math.max(0, v.patience / v.max), 5, v.patience < 30 ? '#c6563f' : '#8ea968', 3);
                if (v.patience < 25)
                    this.text('!', x + (g.profile.shop ? 54 : 66), personY + 36, 24, '#fff1cc');
                if ('recipe' in v) {
                    const entries = Object.entries(v.recipe).filter(([id]) => id !== 'batter').slice(0, 3);
                    this.panel(x - 59, 269, 118, 35, '#fff1d8eb', 8);
                    entries.forEach(([id, n], k) => { this.foodArt(id, x - 53 + k * 37, 271, 25, 22); this.text(String(n), x - 25 + k * 37, 297, 9, '#65462e'); });
                }
                this.hit('customer:' + v.id, x - hitHalf, 102, 2 * hitHalf, 224);
                if (selected && g.cooking.stage === 'bagged') {
                    const half = g.profile.shop ? 62 : 84;
                    this.focusRing({ x: x - half, y: personY, w: 2 * half, h: 316 - personY });
                }
            }
            c.restore();
        });
        this.previousCustomers = customers.map((v, i) => ({ id: v.id, look: v.look, x: customerX(i, g.profile.shop) }));
        this.departures = this.departures.filter(d => (d.age += dt) < .4);
        for (const d of this.departures) {
            c.save();
            c.globalAlpha = 1 - d.age / .4;
            this.person(d.look, d.x + d.age * 90, personY, guestWidth, 326 - personY);
            c.restore();
        }
        this.drawRestock(g, dt, portrait);
        // The near edge of the same street painting hides the feet of the people behind the counter.
        c.drawImage(street, 0, seam, street.naturalWidth, street.naturalHeight - seam, 0, counterY, 1280, 720 - counterY);
        drawIron(c, this.market);
        if (g.cooking.heavyPlate)
            this.drawHeavyRim();
        this.counter.bind(g.inventory);
        const heldEggs = g.pans.reduce((n, pan) => n + (pan.heldEgg ? 1 : 0), 0);
        for (const [id] of g.availableFoods) {
            const i = foods.findIndex(f => f[0] === id), r = stationRect(i), key = 'food:' + id;
            this.hit(key, r.x, r.y, r.w, r.h);
            const focus = this.hovered(key) || (g.started && !g.ended && action.focus.includes(key));
            const count = g.inventory.stock[id] - (id === 'egg' ? heldEggs : 0);
            if (!portrait)
                this.counter.draw(c, this.market, this.trayFood, id, count, r, this.clock, food => this.servingSprite(food), focus);
        }
        const p = g.cooking;
        if (!portrait && g.started && !g.ended && p.stage !== 'empty')
            this.drawCookingStatus(p);
        const goal = p.stage === 'folded' ? 1 : p.stage === 'folding' ? p.foldProgress : 0;
        if (p.stage === 'folded' || p.stage === 'folding') {
            if (this.foldFaces?.dish !== p)
                this.visibleFold = p.stage === 'folded' ? Math.min(1, p.foldTime / .22) : 0;
            this.visibleFold += Math.sign(goal - this.visibleFold) * Math.min(Math.abs(goal - this.visibleFold), dt * 5.5);
        }
        else {
            this.visibleFold = 0;
            if (p.stage !== 'bagged')
                this.foldFaces = undefined;
        }
        if (p.stage !== 'empty') {
            c.save();
            const turn = p.stage === 'flipped' ? Math.min(1, p.flippedFor / .38) : 1;
            const lift = 4 * turn * (1 - turn);
            const settle = p.stage === 'flipped' && turn === 1 ? 1 - Math.min(1, (p.flippedFor - .38) / .10) : 0;
            c.translate(640 + 12 * lift, 505 - lift * 51);
            c.rotate(-.075 * lift);
            c.scale(1 + .025 * settle, Math.max(.08, Math.abs(Math.cos(turn * Math.PI))) - .08 * settle);
            c.translate(-640, -505);
            if (p.stage === 'bagged') {
                if (g.warmingActive)
                    this.drawWarmer();
                this.drawFilledBag(p);
            }
            else if (p.stage === 'folding' || p.stage === 'folded') {
                const spring = p.stage === 'folded' && p.foldTime < .22 ? Math.sin(p.foldTime / .22 * Math.PI) * (1 - p.foldTime / .22) : 0;
                c.translate(640, 516);
                c.scale(1 + .045 * spring, 1 - .08 * spring);
                c.translate(-640, -516);
                this.drawWrapped(p, this.visibleFold);
            }
            else
                this.drawPancake(p, p.stage === 'egg' || turn < .5);
            c.restore();
            if (p.stage !== 'bagged')
                for (let n = 0; n < 4; n++) {
                    const f = (this.clock * .35 + n * .25) % 1;
                    c.save();
                    c.globalAlpha = (1 - f) * .22;
                    c.strokeStyle = '#fff7df';
                    c.lineWidth = 3;
                    c.beginPath();
                    c.moveTo(555 + n * 56, 446 - f * 45);
                    c.bezierCurveTo(530 + n * 56, 427 - f * 45, 578 + n * 56, 416 - f * 45, 555 + n * 56, 395 - f * 45);
                    c.stroke();
                    c.restore();
                }
        }
        if (p.stage === 'bagged' && !g.tutorial) {
            const temperature = Math.round(g.servingWarmth);
            this.panel(718, 551, 153, 29, '#4b3427f3', 8);
            this.text((getLanguage() === 'zh' ? '温度 ' : 'Heat ') + temperature + '%', 794, 570, 14, temperature >= 75 ? '#ffe8ac' : '#ffc6a0');
        }
        if (p.stage === 'egg')
            this.drawEggOpening(p, !g.tutorial);
        if (p.stage === 'flipped' && p.flippedFor < .42) {
            const u = p.flippedFor / .42;
            c.save();
            c.translate(700 - u * 65, 555 - Math.sin(u * Math.PI) * 65);
            c.rotate(-.5 - u * .7);
            this.sprite(14, -15, -55, 90, 80);
            c.restore();
        }
        // Tools sit in a single physical rail and reveal names on hover/touch.
        this.panel(362, 627, 561, 57, '#563c2bea', 12);
        toolIds.forEach((id, i) => {
            const r = toolRect(i);
            this.hit(id, r.x, r.y, r.w, r.h);
            if (portrait)
                return;
            const hover = this.hovered(id);
            this.drawTool(g, i, r);
            if (hover)
                this.focusRing(r);
            if (action.focus.includes(id) && g.started && !g.ended)
                this.focusRing(r, '#e9c780');
        });
        // The selected recipe is a single icon checklist, with the no-cilantro exception explicit.
        if (!portrait && g.target && g.started && !g.ended)
            this.drawTicket(g);
        // A short hand holds telescoping metal sections. Only the tool extends.
        const claw = clawGeometry(g);
        if (g.theft && claw && portrait && !g.swatterActive && !g.theft.slapped)
            this.hit('slap', claw.hx - 38, claw.hy - 29, 76, 70);
        if (g.theft && claw && (!portrait || g.swatterActive)) {
            const th = g.theft, { sx, sy, hx, hy, extension } = claw, angle = Math.atan2(hy - sy, hx - sx), distance = Math.hypot(hx - sx, hy - sy);
            c.save();
            c.translate(sx, sy);
            c.rotate(angle);
            c.lineCap = 'round';
            for (let i = 0; i < 3; i++) {
                const end = distance * (i + 1) / 3;
                c.strokeStyle = '#3f4b48';
                c.lineWidth = 12 - i * 3;
                c.beginPath();
                c.moveTo(i * distance / 3, 0);
                c.lineTo(end, 0);
                c.stroke();
                c.strokeStyle = ['#c8d4ce', '#e3eae3', '#f7f4df'][i];
                c.lineWidth = 7 - i * 2;
                c.beginPath();
                c.moveTo(i * distance / 3, -1);
                c.lineTo(end, -1);
                c.stroke();
            }
            this.box(-13, -10, 37, 20, '#985537', 6);
            this.box(-9, -7, 27, 5, '#d58a55', 3);
            c.translate(distance, 0);
            const jaw = extension > .8 ? 6 : 13;
            c.strokeStyle = th.slapped ? '#e3ac63' : '#4a5d55';
            c.lineWidth = 6;
            for (const sign of [-1, 1]) {
                c.beginPath();
                c.moveTo(-8, sign * 4);
                c.lineTo(13, sign * jaw);
                c.lineTo(24, sign * jaw * .55);
                c.stroke();
            }
            c.strokeStyle = '#dce4d7';
            c.lineWidth = 2;
            for (const sign of [-1, 1]) {
                c.beginPath();
                c.moveTo(-7, sign * 4);
                c.lineTo(13, sign * jaw);
                c.lineTo(24, sign * jaw * .55);
                c.stroke();
            }
            if (!th.slapped && th.remaining < 1.4)
                this.foodArt(th.food, 6, -14, 27, 27);
            c.restore();
            c.save();
            c.translate(sx - 7, sy - 2);
            c.rotate(angle + Math.PI * .2);
            this.handArt(2, -5, -8, 45, 47);
            c.restore();
            if (th.slapped) {
                c.strokeStyle = '#fff1be';
                c.lineWidth = 3;
                for (let j = 0; j < 5; j++) {
                    const a = j * 1.25;
                    c.beginPath();
                    c.moveTo(hx + Math.cos(a) * 25, hy + Math.sin(a) * 25);
                    c.lineTo(hx + Math.cos(a) * 35, hy + Math.sin(a) * 35);
                    c.stroke();
                }
            }
            if (g.swatterActive) {
                // Swing at the hand holding the tongs, clear of the customer's face and the cooking surface.
                const recoil = th.slapped ? 1 - th.remaining / .65 : 0;
                const windup = th.slapped ? 0 : Math.max(0, (th.remaining - swatAt) / (3 - swatAt));
                const lift = windup * windup + Math.sin(recoil * Math.PI * .7);
                c.save();
                c.globalAlpha *= Math.min(1, (1 - windup) * 5, (1 - recoil) * 3);
                c.translate(sx + 10 + lift * 64, sy - 6 - lift * 48);
                c.rotate(-1.1 + windup * .7 - recoil * .5);
                c.scale(.68, .68);
                drawFixture(c, 'swatter', -75, -68, 240, 185);
                c.restore();
                if (th.slapped) {
                    c.save();
                    c.globalAlpha *= 1 - recoil;
                    for (let j = 0; j < 7; j++) {
                        const a = j * Math.PI * 2 / 7, r = 32 + 24 * recoil;
                        c.strokeStyle = j % 2 ? '#ffb242' : '#fff8cf';
                        c.lineWidth = 5;
                        c.lineCap = 'round';
                        c.beginPath();
                        c.moveTo(sx + Math.cos(a) * r, sy + Math.sin(a) * r);
                        c.lineTo(sx + Math.cos(a) * (r + 10), sy + Math.sin(a) * (r + 10));
                        c.stroke();
                    }
                    c.restore();
                }
            }
            else {
                const labelX = Math.max(72, Math.min(1208, hx));
                this.panel(labelX - 70, hy - 56, 140, 23, th.slapped ? '#e2ebc4' : '#ffe3ab', 7);
                this.text(th.slapped ? '夹子收好啦' : '快点夹子！ ' + th.remaining.toFixed(1), labelX, hy - 40, 11, '#663b27', 'center', 132);
                if (!th.slapped) {
                    this.hit('slap', hx - 38, hy - 29, 76, 70);
                    this.hit('slap', sx - 24, sy - 19, 49, 51);
                }
            }
        }
        if (p.stage === 'batter') {
            c.save();
            c.lineWidth = 3;
            for (let i = 0; i < 16; i++) {
                c.strokeStyle = p.batterSectors[i] ? '#c7e5a0' : '#ffe9b580';
                c.beginPath();
                c.ellipse(640, 505, 146, 65, 0, i / 16 * Math.PI * 2 + .035, (i + 1) / 16 * Math.PI * 2 - .035);
                c.stroke();
            }
            const a = rotorWorking(g) ? p.rotorAngle : ((p.batterSectors.indexOf(false) + .5) / 16) * Math.PI * 2;
            c.fillStyle = '#fff5c1';
            c.beginPath();
            c.arc(640 + Math.cos(a) * 146, 505 + Math.sin(a) * 65, 6, 0, Math.PI * 2);
            c.fill();
            c.strokeStyle = '#795339';
            c.lineWidth = 2;
            c.stroke();
            c.restore();
        }
        this.drawRotor(g);
        this.drawFoldGuide(g, action.focus.includes('fold:edge') || (!g.tutorial && p.canFold()));
        const brushing = p.stage === 'flipped' && !!(p.ingredients.sweet || p.ingredients.chili);
        if (brushing && this.dragging && insideGriddle(this.pointer.x, this.pointer.y)) {
            this.drawSauceBrush(this.pointer.x, this.pointer.y, this.toolAngle, p.ingredients.chili ? '#922d19' : '#71411f', p);
        }
        else if (brushing && p.brushTravel < 35 && action.key === '刷匀酱料' && !g.paused) {
            this.drawBrushGuide();
        }
        if (this.dragging && !p.heldEgg && ['batter', 'egg'].includes(p.stage)) {
            c.save();
            c.beginPath();
            c.rect(335, 405, 610, 210);
            c.clip();
            c.translate(this.pointer.x, this.pointer.y);
            c.rotate(this.toolAngle * .45);
            this.handArt(0, -55, -37, 205, 187);
            c.restore();
        }
        this.effects = this.effects.filter(f => (f.age += dt) < f.life);
        for (const f of this.effects) {
            if (f.age < 0)
                continue;
            const u = Math.min(1, f.age / f.life), ease = 1 - (1 - u) ** 2, x = f.x + (f.tx - f.x) * ease, y = f.y + (f.ty - f.y) * ease - Math.sin(u * Math.PI) * (f.kind === 'coin' ? 70 : 44);
            c.save();
            c.globalAlpha = f.kind === 'text' ? 1 - u : 1;
            if (f.kind === 'text')
                this.text(f.label || '', x, y, 17, f.color || '#fff');
            else if (f.kind === 'food') {
                const id = f.index === 20 ? 'youtiao' : foods[f.index][0];
                if (id === 'batter') {
                    this.drawLadle(f.x, f.y, f.tx, f.ty, u);
                }
                else if (id !== 'egg' || u < .68) {
                    c.translate(x, y);
                    c.rotate(Math.sin(u * Math.PI) * .35);
                    this.foodArt(id, -25, -18, 50, 36);
                }
            }
            else
                this.sprite(f.index, x - 20, y - 20, 40, 40);
            c.restore();
        }
        const hovered = [...this.hits].reverse().find(h => this.pointer.x >= h.x && this.pointer.x < h.x + h.w && this.pointer.y >= h.y && this.pointer.y < h.y + h.h);
        const tip = hovered?.id || (this.touchAge ? this.touchFocus : '');
        const hint = tip.startsWith('food:') || tip.startsWith('order:') ? foodLabel(tip.split(':')[1], g.profile.mode === 'tianjin') :
            tip === 'fold' && ['folding', 'folded'].includes(p.stage) ? '展开煎饼' : ['刮板', '铲子 · 翻面', '折叠', '纸袋', '丢弃'][toolIds.indexOf(tip)];
        const feedback = this.toastAge > 0 ? this.toast : hint;
        if (feedback || (!g.tutorial && action.key !== '刷匀酱料')) {
            this.panel(361, 689, 563, 27, '#3c3028ef', 9);
            this.text(feedback || (this.tutorialDone ? action.key : action.detail), 642, 707, 14, '#ffedce', 'center', 533);
            if (!feedback && action.progress > 0 && action.progress < 1)
                this.box(379, 712, 527 * action.progress, 2, '#e6bd78', 1);
        }
        if (!portrait && !g.tutorial && g.started && !g.ended && !g.paused && action.key === '刷匀酱料') {
            this.panel(20, 110, 305, 127, '#fff5dff5', 16);
            this.text(action.key, 40, 143, 22, '#a24a31', 'left', 225, true);
            this.drawInstruction(action.detail, 40, 173);
            this.text(getLanguage() === 'zh' ? '随时可以加料或折饼' : 'Add fillings or fold whenever you like', 40, 215, 14, '#855632', 'left', 265);
        }
        this.text(`出餐 ${g.served}  ·  离开 ${g.lost}`, 29, 699, 12, '#ffedcc', 'left', 280);
        if (!g.tutorial && g.profile.events[g.profile.festival] < 6) {
            const total = g.profile.events[g.profile.festival];
            this.text(getLanguage() === 'zh' ? '节日奖励 · 正确出餐 ' + total + '/6' : 'Festival reward · ' + total + '/6 correct', 1248, 704, 15, '#fff3d6', 'right', 280, true);
        }
        if (!portrait && g.guidedOrder && !g.tutorial && !g.paused && !g.ended && action.key !== '刷匀酱料') {
            this.panel(20, 124, 305, 96, '#fff4dbf2', 13);
            this.text(action.key, 40, 158, 21, '#973e27', 'left', 263, true);
            this.drawInstruction(action.detail, 40, 184);
        }
        if (portrait && g.tutorial)
            this.hit('skip', 40, 243, 265, 35);
        if (!portrait && g.tutorial && g.started && !g.paused && !g.ended) {
            this.panel(20, 110, 305, 174, '#fff5dff5', 16);
            this.text('实操新手教程', 40, 136, 16, '#6a432b', 'left', 205);
            this.text(`${action.step} / ${tutorialStepCount}`, 304, 136, 14, '#a24a31', 'right', 58);
            this.text(action.key, 40, 169, 24, '#a24a31', 'left', 265, true);
            this.drawInstruction(action.detail, 40, 196);
            if (action.key === '刷匀酱料')
                this.text(getLanguage() === 'zh' ? '先横刷一笔，再放果篦儿' : 'Brush once, then add a crisp', 40, 231, 14, '#855632', 'left', 265);
            this.box(40, 245, 265, 29, '#f1dfbe', 7);
            this.text('跳过教程', 172, 265, 14, '#803b25');
            this.hit('skip', 40, 243, 265, 35);
            const focus = action.focus[0], h = focus === 'egg:crack' ? { x: 585, y: 464, w: 110, h: 65 } : focus === 'egg:open' && p.heldEgg ? { x: p.heldEgg.x - 55, y: p.heldEgg.y - 60, w: 110, h: 65 } : focus === 'scrape' ? (p.stage === 'batter' || brushing ? undefined : { x: 575, y: 460, w: 130, h: 60 }) : this.hits.find(v => v.id === focus);
            if (h) {
                const x = h.x + h.w / 2, y = h.y - 12 - Math.sin(this.clock * 4) * 4;
                this.path([[x - 10, y - 15], [x + 10, y - 15], [x, y]], '#fff1b5', '#a8662f');
                if (!focus.startsWith('food:') && (focus !== 'fold:edge' || !p.foldDragging))
                    this.focusRing(h);
            }
        }
        if (!portrait && g.reaction && !g.ended && !g.paused) {
            const reaction = g.reaction, x = customerX(reaction.slot, g.profile.shop);
            c.save();
            c.globalAlpha = Math.min(1, (2.8 - reaction.age) * 3);
            this.panel(x - 133, 130, 266, 57, '#fff5df', 13);
            this.person(reaction.customer.look, x - 111, 137, 31, 36);
            this.text(customerComment(reaction.customer, reaction.actual, reaction.taste), x + 11, 153, 14, '#583b2d', 'center', 223, true);
            const paid = getLanguage() === 'zh' ? '实付' : 'Paid';
            const bonusLabel = getLanguage() === 'zh' ? '连单分' : 'combo pts';
            this.text(paid + ' ¥' + reaction.earned + (reaction.bonus ? '  ·  +' + reaction.bonus + ' ' + bonusLabel : ''), x + 9, 175, 13, '#975331', 'center', 200);
            c.restore();
        }
    }
    drawRotor(g, trial = false) {
        if (!g.profile.rotorOwned || g.tutorial)
            return;
        const c = this.ctx, p = g.cooking, d = p.rotorDeploy, working = rotorWorking(g), angle = p.rotorAngle;
        c.save();
        // A parked mast, hinged arm and radial wooden blade are tied to real machine state.
        const metal = c.createLinearGradient(880, 0, 930, 0);
        metal.addColorStop(0, '#627973');
        metal.addColorStop(.45, '#e5e9da');
        metal.addColorStop(1, '#79948b');
        this.ellipse(903, 580, 35, 9, '#1b2b2544');
        this.box(877, 553, 53, 25, '#496b5d', 8);
        this.box(890, 425, 23, 137, metal, 6);
        this.box(877, 421, 51, 32, '#5c8874', 8);
        this.ellipse(903, 437, 9, 9, '#e0dfb1');
        const cx = 902 + (640 - 902) * d, cy = 442 + (503 - 442) * d;
        c.lineCap = 'round';
        c.strokeStyle = '#3e5a4c';
        c.lineWidth = 17;
        c.beginPath();
        c.moveTo(899, 432);
        c.lineTo(cx, cy - 44);
        c.stroke();
        c.strokeStyle = '#c0d4bd';
        c.lineWidth = 11;
        c.stroke();
        this.ellipse(cx, cy - 44, 10, 8, '#447663');
        this.ellipse(cx, cy - 44, 5, 4, '#e5db9c');
        c.strokeStyle = '#9bb3a2';
        c.lineWidth = 8;
        c.beginPath();
        c.moveTo(cx, cy - 40);
        c.lineTo(cx, cy);
        c.stroke();
        this.ellipse(cx, cy, 9, 5, '#465e4d');
        const bx = cx + Math.cos(angle) * 135 * d, by = cy + Math.sin(angle) * 58 * d, ux = -Math.sin(angle) * 30, uy = Math.cos(angle) * 13;
        c.strokeStyle = '#65442d';
        c.lineWidth = 9;
        c.beginPath();
        c.moveTo(cx, cy);
        c.lineTo(bx, by);
        c.moveTo(bx - ux, by - uy);
        c.lineTo(bx + ux, by + uy);
        c.stroke();
        c.strokeStyle = '#c69256';
        c.lineWidth = 5;
        c.stroke();
        this.ellipse(902, 568, 4, 4, working ? '#dceba0' : g.profile.rotorOn ? '#9cc37b' : '#b7aaa0');
        if (working && !trial) {
            this.panel(767, 581, 163, 23, '#3e6350ef', 7);
            this.text('旋转刮板工作中', 849, 597, 10, '#fff0bd', 'center', 151);
        }
        c.restore();
    }
    drawLadle(sx, sy, tx, ty, u) {
        const c = this.ctx, move = easeFold(Math.min(1, u / .61)), x = sx + (tx - sx) * move, y = sy + (ty - sy - 33) * move - Math.sin(move * Math.PI) * 56;
        const pour = easeFold((u - .56) / .35), tilt = pour * .9;
        c.save();
        c.globalAlpha = Math.min(1, (1 - u) * 9);
        c.translate(x, y);
        if (pour > 0 && pour < 1) {
            c.beginPath();
            c.moveTo(8, 0);
            c.quadraticCurveTo(10, 16, 3, 34);
            c.lineWidth = 2 + 4 * Math.sin(pour * Math.PI);
            c.strokeStyle = '#f2d498';
            c.lineCap = 'round';
            c.stroke();
        }
        c.rotate(tilt);
        c.beginPath();
        c.moveTo(-2, -1);
        c.lineTo(-31, -26);
        c.lineCap = 'round';
        c.strokeStyle = '#604730';
        c.lineWidth = 6;
        c.stroke();
        c.strokeStyle = '#c69a67';
        c.lineWidth = 3;
        c.stroke();
        this.ellipse(0, 0, 12, 6, '#6d6a5b');
        this.ellipse(0, -2, 11, 4, pour > .85 ? '#aaa28c' : '#f3d69e');
        c.restore();
    }
    drawTicket(g) {
        const target = g.target, p = g.cooking, items = foods.filter(([id]) => id !== 'batter' && (target.recipe[id] || p.ingredients[id]));
        const r = ticketSpace, rows = items.length > 7 ? 2 : 1, columns = Math.ceil(items.length / rows);
        const header = ticketHeader(g, getLanguage() === 'zh'), tagWidth = getLanguage() === 'zh' ? 94 : 116;
        const cell = Math.min(55, (r.w - tagWidth - 14) / Math.max(1, columns)), w = tagWidth + cell * columns + 14, x = r.x + (r.w - w) / 2;
        this.panel(x, r.y, w, r.h, '#fff3ddf8', 10);
        this.text(header.top, x + 11, r.y + 25, 15, '#63361d', 'left', tagWidth - 16, true);
        this.text(header.bottom, x + 11, r.y + 45, 14, header.alert ? '#a13d2a' : '#365d3c', 'left', tagWidth - 16, true);
        items.forEach(([id], i) => {
            const status = ingredientStatus(g, id), left = x + tagWidth + (i % columns) * cell, top = r.y + 5 + Math.floor(i / columns) * 25;
            const color = status === 'extra' ? '#a53c22' : '#355236', height = rows === 1 ? 47 : 23;
            this.hit('order:' + id, left, top, cell - 3, height);
            this.box(left, top, cell - 3, height, status === 'done' ? '#e3eacb' : status === 'extra' ? '#f5d4c6' : '#eee1c3', 7);
            if (status === 'needed')
                this.box(left + 3, top + 3, 5, 5, '#bd6018', 2);
            if (rows === 1) {
                this.foodArt(id, left + (cell - 31) / 2, top + 1, 28, 27);
                this.text(ticketMark(g, id), left + (cell - 3) / 2, top + 42, 13, color);
            }
            else {
                this.foodArt(id, left + 2, top + 1, cell * .45, 21);
                this.text(ticketMark(g, id), left + cell * .7, top + 16, 12, color, 'center', cell * .45);
            }
        });
    }
    drawLobby(night) {
        const c = this.ctx;
        this.hits = [];
        c.clearRect(0, 0, 1280, 720);
        c.drawImage(this.background, 0, 0, 1280, 720);
        const shade = c.createLinearGradient(0, 0, 1170, 120);
        shade.addColorStop(0, night ? '#202a2bf9' : '#39281efa');
        shade.addColorStop(.45, night ? '#27302ce9' : '#453025eb');
        shade.addColorStop(1, night ? '#28323b81' : '#75452a24');
        c.fillStyle = shade;
        c.fillRect(0, 0, 1280, 720);
        this.ellipse(922, 578, 205, 38, '#241a166e');
        this.ellipse(919, 557, 200, 45, '#986f46');
        this.ellipse(917, 550, 201, 42, '#f2d5a2');
        this.atlasFood(14, 722, 285, 374, 282);
    }
    drawWorkshop(g, dt) {
        // Match the cooktop in service, enlarged for the trial. Hints and controls are live HTML.
        const c = this.ctx, p = g.cooking, wood = this.background;
        this.clock += dt;
        const seam = Math.round(wood.naturalHeight * .595);
        c.drawImage(wood, 0, seam, wood.naturalWidth, wood.naturalHeight - seam, 0, 0, c.canvas.width, c.canvas.height);
        c.save();
        c.scale(c.canvas.width / trialView.w, c.canvas.height / trialView.h);
        c.translate(-trialView.x, -trialView.y);
        drawIron(c, this.market);
        if (p.stage !== 'empty')
            this.drawPancake(p);
        if (g.profile.rotorOn)
            this.drawRotor(g, true);
        else if (p.stage === 'batter') {
            if (this.dragging)
                this.handArt(0, this.pointer.x - 55, this.pointer.y - 37, 205, 187);
            else {
                const a = this.clock * 1.55;
                c.beginPath();
                c.ellipse(640, 505, 138, 58, 0, a - 1.7, a);
                c.lineCap = 'round';
                c.strokeStyle = '#ffdf96';
                c.lineWidth = 4;
                c.stroke();
                this.ellipse(640 + Math.cos(a) * 138, 505 + Math.sin(a) * 58, 7, 7, '#fff5d6');
            }
        }
        c.restore();
    }
    drawInstruction(message, x, y) {
        const c = this.ctx, value = t(message), english = getLanguage() === 'en';
        const parts = english ? value.split(' ') : Array.from(value), sep = english ? ' ' : '';
        c.font = '600 16px system-ui,-apple-system,sans-serif';
        let line = '', row = 0;
        for (const part of parts) {
            const next = line ? line + sep + part : part;
            if (line && c.measureText(next).width > 263) {
                this.text(line, x, y + row++ * 20, 16, '#59412f', 'left', 263, true);
                line = part;
            }
            else
                line = next;
        }
        if (line)
            this.text(line, x, y + row * 20, 16, '#59412f', 'left', 263, true);
    }
    drawBrushGuide() {
        const c = this.ctx, u = (this.clock * .42) % 1;
        const from = 540, to = 675, y = 484;
        c.save();
        c.strokeStyle = '#fff3cf9c';
        c.lineWidth = 2;
        c.lineCap = 'round';
        c.setLineDash([6, 9]);
        c.beginPath();
        c.moveTo(from, y);
        c.quadraticCurveTo((from + to) / 2, y - 5, to, y);
        c.stroke();
        c.setLineDash([]);
        c.globalAlpha = .65;
        this.drawSauceBrush(from + (to - from) * u, y - 8 * u * (1 - u), .18, '#a36b42');
        c.restore();
    }
    drawSauceBrush(x, y, tilt, tip, p) {
        const c = this.ctx, angle = -.6 + tilt * .55;
        this.ellipse(x, y + 4, 21, 5, '#25180e32');
        c.save();
        c.translate(x, y);
        c.rotate(angle);
        this.box(-6, -65, 12, 48, '#683519', 6);
        this.box(-5, -64, 10, 46, '#a9602d', 5);
        this.box(-4, -60, 3, 35, '#e9a65a', 2);
        this.ellipse(0, -58, 2.1, 2.1, '#59331e');
        this.box(-11, -25, 22, 13, '#695544', 3);
        this.box(-10, -24, 20, 11, '#d0c8aa', 2);
        this.box(-8, -23, 5, 10, '#fff0d1', 2);
        this.box(-10, -20, 20, 2, '#978667', 1);
        // Splayed bristles bend against the drag. The tips carry a small glossy bead.
        const bend = -tilt * 7;
        c.lineCap = 'round';
        for (let i = -5; i <= 5; i++) {
            const end = i * 2.55 + bend, yEnd = 4 - .065 * i * i + Math.sin(i * 4) * .6;
            c.beginPath();
            c.moveTo(i * 1.8, -12);
            c.quadraticCurveTo(i * 2, -4, end, yEnd);
            c.lineWidth = 3.3;
            c.strokeStyle = i % 2 ? '#d5a565' : '#edcb8b';
            c.stroke();
            c.beginPath();
            c.moveTo(i * 2.2 + bend * .48, -3 + Math.cos(i));
            c.lineTo(end, yEnd);
            c.lineWidth = 3.6;
            c.strokeStyle = tip;
            c.stroke();
        }
        this.ellipse(-4 + bend, 1, 4, .9, '#ffd48d9c');
        c.restore();
        if (p && (p.nearSalty || p.salty)) {
            const zh = getLanguage() === 'zh', hot = p.salty;
            // Keep the salt crystal at the handle and the warning inside the portrait pan crop.
            const cx = x + Math.sin(angle) * 53, cy = Math.max(394, y - Math.cos(angle) * 53);
            const w = zh ? 91 : 116, left = Math.max(371, Math.min(909 - w, cx - w + 15));
            c.save();
            this.panel(left, cy - 14, w, 28, hot ? '#9e371d' : '#6d411f', 13);
            const sx = left + w - 15;
            c.fillStyle = '#fffdf3';
            c.beginPath();
            c.moveTo(sx - 7, cy + 1);
            c.lineTo(sx - 3, cy - 7);
            c.lineTo(sx + 5, cy - 5);
            c.lineTo(sx + 7, cy + 2);
            c.lineTo(sx, cy + 8);
            c.closePath();
            c.fill();
            c.fillStyle = '#a7dce4';
            c.beginPath();
            c.moveTo(sx - 7, cy + 1);
            c.lineTo(sx + 1, cy - 1);
            c.lineTo(sx, cy + 8);
            c.closePath();
            c.fill();
            this.text(hot ? (zh ? '偏咸' : 'Salty') : (zh ? '快咸了' : 'Nearly salty'), left + (w - 22) / 2, cy + 5, 15, '#fff5cd', 'center', w - 30, true);
            c.restore();
        }
    }
    drawSauce(p) {
        const c = this.ctx, hot = !!p.ingredients.chili;
        c.save();
        c.beginPath();
        c.ellipse(640, 502, 199, 85, 0, 0, 7);
        c.clip();
        const pool = Math.max(0, 1 - p.brushTravel / 310);
        for (const kind of ['sweet', 'chili']) {
            if (!p.ingredients[kind] || pool <= 0)
                continue;
            const hot = kind === 'chili', drops = this.ingredientArrivals.get(p)?.get(kind);
            const lastArrival = drops?.[drops.length - 1] ?? -1;
            const age = this.clock - lastArrival, fall = Math.min(1, age / .26);
            const x = 640 + (hot ? 12 : -9), y = 503 - 38 * (1 - fall * fall);
            const spread = .54 + .46 * Math.min(1, Math.max(0, (age - .25) / .18));
            const tint = c.createRadialGradient(x - 8, y - 5, 1, x, y, 34);
            tint.addColorStop(0, hot ? '#bd633b' : '#a2633d');
            tint.addColorStop(.50, hot ? '#943521' : '#6a341e');
            tint.addColorStop(1, hot ? '#5a2219' : '#3f2418');
            c.fillStyle = tint;
            c.beginPath();
            c.ellipse(x, y, (13 + 20 * pool) * spread, (5 + 9 * pool) * spread, -.09, 0, Math.PI * 2);
            c.fill();
            this.ellipse(x - 6, y - 3, 7 * spread, 1.5 * spread, '#ffcf8f62');
            if (hot)
                for (let i = 0; i < 7; i++)
                    this.ellipse(x + Math.sin(i * 2.2) * 11 * spread, y + Math.cos(i * 3) * 3 * spread, 1.5, .8, '#eab349');
        }
        if (p.strokes.length) {
            const flavor = hot ? (p.ingredients.sweet ? 'mixed' : 'hot') : 'sweet';
            let texture = this.sauceTexture.get(p);
            if (!texture || texture.flavor !== flavor) {
                const surface = document.createElement('canvas');
                surface.width = 410;
                surface.height = 184;
                texture = { surface, painted: 0, flavor };
                this.sauceTexture.set(p, texture);
            }
            const ink = texture.surface.getContext('2d');
            for (; texture.painted < p.strokes.length; texture.painted++) {
                const { x, y, angle, thin, coat, run } = p.strokes[texture.painted], i = texture.painted;
                const a = Math.atan2(Math.sin(angle) / .56, Math.cos(angle)), r = thin ? 31 : 27;
                ink.save();
                ink.translate(x - 435, y - 410);
                ink.scale(1, .56);
                ink.rotate(a);
                // Repeated sweeps deepen the glaze locally without removing earlier paint.
                const colors = flavor === 'hot' ? ['#bd4721', '#9e301a', '#7b2314'] :
                    flavor === 'mixed' ? ['#a44522', '#82341c', '#6a2617'] : ['#8c4c29', '#6b341f', '#4f2519'];
                const base = colors[Math.min(coat - 1, 2)];
                ink.fillStyle = base;
                ink.beginPath();
                ink.ellipse(0, 0, r * .85, r * (.95 + .04 * Math.sin(i)), 0, 0, Math.PI * 2);
                ink.globalAlpha = thin ? .06 : .13;
                ink.fill();
                ink.beginPath();
                ink.ellipse(0, 0, r * .66, r * .81, 0, 0, Math.PI * 2);
                ink.globalAlpha = thin ? .065 : .17;
                ink.fill();
                // Match the previous bristle tips in pan space so the grooves bend through turns.
                const prev = p.strokes[i - 1], ux = prev ? prev.x - x : 0, uy = prev ? (prev.y - y) / .56 : 0;
                const delta = prev ? Math.atan2(Math.sin(prev.angle) / .56, Math.cos(prev.angle)) - a : 0;
                const linked = prev && prev.run === run && Math.hypot(ux, uy) < 22 && Math.cos(delta) > -.12;
                const dx = ux * Math.cos(a) + uy * Math.sin(a), dy = uy * Math.cos(a) - ux * Math.sin(a);
                ink.lineCap = 'round';
                for (let j = -4; j <= 4; j++) {
                    const lane = j * 4.7, side = lane + Math.sin(i * .32 + j) * .92, old = lane + Math.sin((i - 1) * .32 + j) * .92;
                    ink.beginPath();
                    if (linked)
                        ink.moveTo(dx - Math.sin(delta) * old, dy + Math.cos(delta) * old);
                    else
                        ink.moveTo(-8, side);
                    ink.quadraticCurveTo(-2, side, 3, side + .2);
                    ink.lineWidth = j % 2 ? 1.5 : .95;
                    ink.strokeStyle = j % 2 ? '#521f13' : '#ffe1a5';
                    ink.globalAlpha = (thin ? .08 : .22) * (.8 + .2 * Math.cos(i * .39 + j));
                    ink.stroke();
                }
                if (i % 4 === 0) {
                    ink.fillStyle = '#ffdea3';
                    ink.globalAlpha = thin ? .18 : .4;
                    ink.beginPath();
                    ink.ellipse(1, Math.sin(i) * 13, 4.4, .95, .05, 0, 7);
                    ink.fill();
                }
                if (hot && i % 3 === 0) {
                    ink.fillStyle = '#f9b344';
                    ink.globalAlpha = .72;
                    ink.beginPath();
                    ink.ellipse(4, -7, 2.2, 1.2, .3, 0, 7);
                    ink.fill();
                }
                ink.restore();
            }
            c.drawImage(texture.surface, 435, 410);
            // The metered brush carries a fixed wet charge. Its thicker edge travels over a thin base coat.
            if (p.meteredBrush && p.brushTail.length) {
                if (!texture.wet) {
                    texture.wet = document.createElement('canvas');
                    texture.wet.width = 410;
                    texture.wet.height = 184;
                    texture.stamp = document.createElement('canvas');
                    texture.stamp.width = 48;
                    texture.stamp.height = 28;
                    const tip = texture.stamp.getContext('2d');
                    tip.scale(1, 28 / 48);
                    const glaze = tip.createRadialGradient(24, 24, 1, 24, 24, 24);
                    glaze.addColorStop(0, hot ? '#a53b21' : '#69381d');
                    glaze.addColorStop(.72, hot ? '#a23f23cc' : '#724122cc');
                    glaze.addColorStop(1, '#9b552500');
                    tip.fillStyle = glaze;
                    tip.fillRect(0, 0, 48, 48);
                }
                if (texture.lastTravel !== p.brushTravel) {
                    const wet = texture.wet.getContext('2d');
                    wet.clearRect(0, 0, 410, 184);
                    for (const mark of p.brushTail) {
                        const age = p.brushTravel - mark.travel;
                        wet.globalAlpha = .35 * Math.min(1, Math.max(0, (p.brushReach - age) / (.22 * p.brushReach)));
                        wet.drawImage(texture.stamp, mark.x - 435 - 24, mark.y - 410 - 14);
                    }
                    texture.lastTravel = p.brushTravel;
                }
                c.drawImage(texture.wet, 435, 410);
            }
        }
        c.restore();
    }
    drawBatterTrail(p) {
        const c = this.ctx, trail = p.batterTrail;
        c.save();
        c.lineCap = 'round';
        for (let i = 1; i < trail.length; i++) {
            const a = trail[i - 1], b = trail[i], fade = 1 - (p.heat - b.time) / .65;
            if (b.start || fade <= 0)
                continue;
            c.globalAlpha = fade * .63;
            for (const offset of [-8, 0, 7]) {
                c.beginPath();
                c.moveTo(a.x - a.dy * offset, a.y + a.dx * offset * .6);
                c.quadraticCurveTo(b.x - b.dx * 4 - b.dy * offset, b.y - b.dy * 4 + b.dx * offset * .6, b.x - b.dy * offset, b.y + b.dx * offset * .6);
                c.strokeStyle = offset === 0 ? '#b98848' : '#fff0bb';
                c.lineWidth = offset === 0 ? 2 : 1.6;
                c.stroke();
            }
        }
        const tip = trail[trail.length - 1];
        if (tip) {
            c.globalAlpha = Math.max(0, 1 - (p.heat - tip.time) / .23);
            c.translate(tip.x + tip.dx * 5, tip.y + tip.dy * 5);
            c.scale(1, .65);
            c.rotate(Math.atan2(tip.dy / .65, tip.dx));
            const dough = c.createLinearGradient(-3, 0, 9, 0);
            dough.addColorStop(0, '#b17d3f');
            dough.addColorStop(.38, '#f0c982');
            dough.addColorStop(.68, '#fff1c5');
            dough.addColorStop(1, '#dfb36a');
            c.beginPath();
            c.moveTo(-3, -22);
            c.bezierCurveTo(9, -21, 12, -9, 10, 1);
            c.bezierCurveTo(10, 13, 4, 20, -4, 23);
            c.bezierCurveTo(2, 10, 4, -8, -3, -22);
            c.fillStyle = dough;
            c.fill();
        }
        c.restore();
    }
    drawCookingStatus(p) {
        const zh = getLanguage() === 'zh', state = p.doneness;
        const labels = { raw: zh ? '生饼' : 'Raw', ready: zh ? '已熟' : 'Ready', scorched: zh ? '焦边' : 'Scorched', charred: zh ? '焦糊' : 'Burnt through' };
        const sauce = !!(p.ingredients.sweet || p.ingredients.chili) && p.stage !== 'bagged';
        this.box(567, 82, sauce ? 339 : 146, 21, '#483222ee', 6);
        const near = state === 'ready' && p.heat >= p.scorchAt - 8 && p.stage !== 'bagged';
        const ink = near || state === 'scorched' || state === 'charred' ? '#ffad82' : '#ffedc5';
        if (near)
            labels.ready = (zh ? '快焦了 ' : 'Hot · ') + Math.ceil(p.scorchAt - p.heat) + 's';
        this.text((zh ? '火候 · ' : 'Griddle · ') + labels[state], 578, 97, 13, ink, 'left', 130, true);
        if (sauce) {
            const amount = p.salty ? (zh ? '偏咸' : 'Salty') : p.nearSalty ? (zh ? '快咸了' : 'Nearly salty') : p.sauceDose < .48 ? (zh ? '薄酱' : 'Light') : zh ? '适口' : 'Balanced';
            this.text((p.meteredBrush ? (zh ? '定量刷' : 'Metered') : (zh ? '酱量' : 'Sauce')) + ' · ' + amount, 713, 97, 13, p.salty || p.nearSalty ? '#ffad82' : '#ffebc5', 'left', 126);
            this.box(836, 90, 57, 5, '#8d765e', 2);
            this.box(836, 90, 57 * Math.min(1, p.sauceDose / saltyDose), 5, p.salty ? '#f48b65' : p.nearSalty ? '#ff993e' : '#e4c775', 2);
        }
    }
    toastedSurface() {
        if (this.scorchTexture)
            return this.scorchTexture;
        const surface = document.createElement('canvas');
        surface.width = 410;
        surface.height = 180;
        const c = surface.getContext('2d');
        c.translate(205, 90);
        c.scale(1, .435);
        const rim = c.createRadialGradient(-7, -12, 12, 0, 0, 204);
        rim.addColorStop(0, '#52332198');
        rim.addColorStop(.67, '#603722b0');
        rim.addColorStop(.89, '#482a1bdc');
        rim.addColorStop(1, '#291d17fa');
        c.fillStyle = rim;
        c.fillRect(-205, -207, 410, 414);
        // Soft adjoining blisters follow the iron's hot spots; the rim catches more strongly.
        let seed = 2703;
        const random = () => { seed = seed * 16807 % 2147483647; return seed / 2147483647; };
        for (let i = 0; i < 145; i++) {
            const a = random() * Math.PI * 2, r = Math.sqrt(random()), w = 3 + random() * 15;
            const x = Math.cos(a) * r * 199, y = Math.sin(a) * r * 199;
            c.save();
            c.translate(x, y);
            c.rotate(random() * Math.PI);
            c.scale(w, w * (.36 + random() * .58));
            const spot = c.createRadialGradient(-.12, 0, 0, 0, 0, 1);
            spot.addColorStop(0, '#2a201bd9');
            spot.addColorStop(.5, '#3f281da8');
            spot.addColorStop(1, '#4c322100');
            c.fillStyle = spot;
            c.fillRect(-1, -1, 2, 2);
            c.restore();
        }
        this.scorchTexture = surface;
        return surface;
    }
    drawDough(p) {
        const c = this.ctx;
        c.save();
        c.beginPath();
        if (p.stage === 'batter') {
            const points = Array.from({ length: 32 }, (_, i) => {
                const a = i * Math.PI / 16, k = Math.floor(i / 2), covered = Number(p.batterSectors[k]) * .5 + Number(p.batterSectors[(k + 15) % 16]) * .25 + Number(p.batterSectors[(k + 1) % 16]) * .25, r = 58 + 144 * covered;
                return { x: 640 + Math.cos(a) * r, y: 502 + Math.sin(a) * r * .435 };
            });
            c.moveTo((points[31].x + points[0].x) / 2, (points[31].y + points[0].y) / 2);
            points.forEach((point, i) => { const n = points[(i + 1) % 32]; c.quadraticCurveTo(point.x, point.y, (point.x + n.x) / 2, (point.y + n.y) / 2); });
            c.closePath();
        }
        else
            c.ellipse(640, 502, 202, 88, 0, 0, Math.PI * 2);
        c.fillStyle = '#f6e4b9';
        c.fill();
        c.strokeStyle = '#c8a377';
        c.lineWidth = 2;
        c.stroke();
        c.clip();
        c.globalAlpha = .08 + .92 * p.browning;
        drawProp(c, this.market, 'crepe', 435, 412, 410, 180);
        c.globalAlpha = 1;
        if (p.charring > 0) {
            c.globalAlpha = p.charring;
            c.drawImage(this.toastedSurface(), 435, 412);
            c.globalAlpha = 1;
        }
        if (p.stage === 'batter')
            this.drawBatterTrail(p);
        c.restore();
    }
    drawPancake(p, showEggSide = p.stage === 'egg', outside = false) {
        this.drawDough(p);
        if (p.stage === 'egg' && !p.eggLayers.length)
            this.drawBatterTrail(p);
        if (showEggSide && !outside)
            this.drawEggs(p);
        if (!showEggSide && (p.ingredients.sweet || p.ingredients.chili))
            this.drawSauce(p);
        this.drawHerbs(p, showEggSide);
        if (!outside)
            this.drawFillings(p, showEggSide);
    }
    drawFillings(p, showEggSide) {
        const c = this.ctx, arrivals = this.ingredientArrivals.get(p);
        const portions = [];
        for (const id of fillingOrder) {
            const under = p.underside[id] || 0, total = p.ingredients[id] || 0;
            const from = showEggSide ? 0 : under, to = showEggSide ? under : total;
            for (let n = from; n < to; n++)
                portions.push({ id, start: arrivals?.get(id)?.[n] ?? -1, portion: n - from });
        }
        for (const { id, start, portion } of portions.sort((a, b) => a.start - b.start)) {
            const pieces = fillingPieces(id, portion);
            for (const [i, piece] of pieces.entries()) {
                const age = this.clock - start - i * landingDelay(id);
                if (age < 0)
                    continue;
                const u = Math.min(1, age / .29), settled = u * u * (3 - 2 * u);
                const rise = (id === 'lettuce' ? 44 : 32) * (1 - settled);
                this.ellipse(piece.x, piece.y + 4, piece.w * .4, piece.h * .29, '#50311b28');
                c.save();
                c.translate(piece.x + ((i % 2 ? -1 : 1) * 20) * (1 - settled), piece.y - rise);
                c.rotate(piece.angle + (i % 2 ? 1 : -1) * .26 * (1 - settled));
                if (id === 'lettuce')
                    c.scale(1, 1 - .36 * (1 - settled));
                const { w, h } = piece;
                this.drawServingPiece(id, w, h);
                c.restore();
            }
        }
    }
    servingSprite(id) {
        let sprite = this.pieces.get(id);
        if (!sprite) {
            const { edge, tilt } = pieceCuts[id], cos = Math.cos(tilt), sin = Math.sin(tilt);
            const xs = edge.map(([x, y]) => x * cos - y * sin), ys = edge.map(([x, y]) => x * sin + y * cos);
            const left = Math.min(...xs) - 1, top = Math.min(...ys) - 1;
            sprite = document.createElement('canvas');
            sprite.width = Math.ceil(Math.max(...xs) - left + 1);
            sprite.height = Math.ceil(Math.max(...ys) - top + 1);
            const c = sprite.getContext('2d');
            c.translate(-left, -top);
            c.rotate(tilt);
            c.beginPath();
            edge.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
            c.closePath();
            c.clip();
            c.drawImage(this.foodAtlas, 0, 0, 800, 800);
            this.pieces.set(id, sprite);
        }
        return sprite;
    }
    drawServingPiece(id, w, h) {
        if (!this.foodAtlas.naturalWidth)
            return;
        if (id === 'chicken') {
            drawProp(this.ctx, this.market, 'cutlet', -w / 2, -h / 2, w, h);
            return;
        }
        this.ctx.drawImage(this.servingSprite(id), -w / 2, -h / 2, w, h);
    }
    drawHerbs(p, showEggSide) {
        const c = this.ctx, times = this.ingredientArrivals.get(p);
        for (const id of herbs) {
            const total = p.ingredients[id] || 0, under = p.underside[id] || 0;
            const from = showEggSide ? 0 : under, to = showEggSide ? under : total;
            const style = herbStyles[id];
            for (let n = from; n < to; n++) {
                const age = this.clock - (times?.get(id)?.[n] ?? -1), pieces = herbPortions[id][n];
                for (const piece of pieces) {
                    if (age < piece.delay)
                        continue;
                    const drop = Math.min(1, (age - piece.delay) / .26);
                    const height = (1 - drop * drop) * 48;
                    const x = piece.x + (1 - drop) * (640 - piece.x) * .43;
                    const w = style.width * piece.size, h = style.height * piece.size;
                    if (height > 0)
                        this.ellipse(piece.x, piece.y, w * .65, h * .6, '#49372128');
                    c.save();
                    c.translate(x, piece.y - height);
                    c.rotate(piece.angle + (1 - drop) * 2);
                    this.drawServingPiece(id, w * 2.45, h * 2.9);
                    c.restore();
                }
            }
        }
    }
    foldSurfaces(p) {
        const heatBand = Math.floor(p.browning * 12) + Math.floor(p.charring * 30) * 16;
        if (this.foldFaces?.dish === p && this.foldFaces.heatBand === heatBand)
            return this.foldFaces;
        const paint = (draw) => {
            const surface = document.createElement('canvas');
            surface.width = 420;
            surface.height = 190;
            const original = this.ctx, now = this.clock;
            try {
                this.ctx = surface.getContext('2d');
                this.ctx.translate(-430, -407);
                this.clock += 2;
                draw(this.ctx);
            }
            finally {
                this.ctx = original;
                this.clock = now;
            }
            return surface;
        };
        const shape = wrapContour(p);
        const front = paint(() => this.drawPancake(p, false)), back = paint(() => this.drawPancake(p, true, true));
        const strip = paint(c => this.drawTuckedSides(c, front, back, 1, 1, shape.thickness));
        const filling = paint(c => this.drawFoldCrossSection(c, shape));
        const lid = paint(c => this.drawFoldLid(c, shape, back));
        return this.foldFaces = { dish: p, heatBand, front, back, strip, filling, lid, shape };
    }
    drawFoldCrossSection(c, { edge, layers }) {
        if (!layers.length)
            return;
        // A narrow, shaded pocket behind the top skin. Clip the ends of the slices
        // to the tucked wings, leaving room for the ruffled tips of lettuce.
        c.beginPath();
        foldRidge(c, edge, 'crest');
        c.lineTo(744, 454);
        c.lineTo(536, 454);
        c.closePath();
        c.fillStyle = '#6e361d';
        c.fill();
        c.strokeStyle = '#da9754';
        c.lineWidth = 3;
        c.stroke();
        c.save();
        c.beginPath();
        c.roundRect(537, 398, 206, 56, 11);
        c.clip();
        for (const layer of layers) {
            const { id, x, w, h, angle } = layer;
            const { crest, lip, depth } = edge[Math.round((x - 536) / 13)];
            const y = (crest + lip) / 2 + layer.yOffset;
            c.save();
            c.translate(x, y);
            c.rotate(angle * .7);
            this.drawServingPiece(id, w * .93, Math.min(h * .78, depth + (id === 'lettuce' ? 12 : 5)));
            c.restore();
        }
        c.restore();
    }
    drawFoldLid(c, { edge, thickness }, back) {
        const middle = edge.slice(1, -1), left = middle[0], right = middle[middle.length - 1];
        const lid = () => {
            c.beginPath();
            foldRidge(c, middle, 'lip');
            c.quadraticCurveTo(744, right.lip + 1, 744, right.lip + 13);
            c.lineTo(743, 493);
            c.quadraticCurveTo(743, right.seam, 731, right.seam);
            foldRidge(c, middle.slice().reverse(), 'seam', false);
            c.quadraticCurveTo(537, left.seam, 537, 492);
            c.lineTo(536, left.lip + 14);
            c.quadraticCurveTo(536, left.lip + 1, 549, left.lip);
            c.closePath();
        };
        // Contact edge, egg-side texture, then a narrow toasted rim and reflected light.
        c.save();
        c.translate(0, 3 + thickness * .08);
        lid();
        c.fillStyle = '#92562e';
        c.fill();
        c.restore();
        lid();
        c.fillStyle = '#e8ae60';
        c.fill();
        c.save();
        c.clip();
        c.save();
        c.translate(0, 1004);
        c.scale(1, -1);
        c.drawImage(back, 106, 76, 208, 114, 536, 483, 208, 114);
        c.restore();
        const shade = c.createLinearGradient(0, 420, 0, 508 + thickness * .45);
        shade.addColorStop(0, '#81441bad');
        shade.addColorStop(.20, '#e2994024');
        shade.addColorStop(.46, '#fff3b434');
        shade.addColorStop(.80, '#eeb56325');
        shade.addColorStop(1, '#84401abf');
        c.fillStyle = shade;
        c.fillRect(534, 410, 214, 120);
        for (let i = 2; i < edge.length - 1; i += 3) {
            const { x, depth, lip } = edge[i];
            const light = c.createRadialGradient(x - 5, lip + 29, 2, x, lip + 32, 32);
            light.addColorStop(0, '#ffedac');
            light.addColorStop(1, '#ffedac00');
            c.globalAlpha = depth / 88;
            c.fillStyle = light;
            c.fillRect(x - 32, lip, 64, 65);
        }
        c.globalAlpha = 1;
        c.translate(0, 3);
        c.beginPath();
        foldRidge(c, middle, 'lip');
        c.lineWidth = 2;
        c.strokeStyle = '#ffe8a2bc';
        c.stroke();
        c.restore();
        lid();
        c.lineWidth = 1.45;
        c.strokeStyle = '#9a5b2a';
        c.stroke();
    }
    drawTuckedSides(c, front, back, left, right, thickness = 0) {
        c.drawImage(front, 106, 0, 208, 190, 536, 407, 208, 190);
        for (const side of [-1, 1]) {
            const hinge = 640 + side * 104, u = side < 0 ? left : right, theta = Math.PI * u;
            // The free edge curls over before the crease turns. Each strip presents
            // its own face and height, so an upright wing still has a visible edge.
            const bend = (x) => {
                const d = Math.abs(x - hinge), a = theta - .42 * (1 - d / 106) * Math.sin(theta);
                return { x: hinge + side * d * Math.cos(a) * (1 - u * thickness / 240),
                    y: -d * (.32 * Math.sin(a) + thickness * u / 530) };
            };
            const start = side < 0 ? 430 : 744, steps = u === 0 || u === 1 ? 1 : 12, w = 106 / steps;
            let prev = bend(start);
            for (let i = 0; i < steps; i++) {
                const x = start + i * w, next = bend(start + (i + 1) * w);
                const dx = next.x - prev.x, dy = next.y - prev.y;
                if (Math.abs(dx) > .01) {
                    c.save();
                    c.transform(dx / w, dy / w, 0, 1, prev.x, prev.y);
                    // Overlap the columns by a subpixel to avoid hairline cracks at fractional zoom.
                    const seam = steps === 1 ? 0 : .6;
                    c.drawImage(dx > 0 ? front : back, x - 430, 0, w, 190, -seam, 407, w + 2 * seam, 190);
                    c.restore();
                }
                prev = next;
            }
        }
    }
    drawWrapped(p, t = p.stage === 'folding' ? p.foldProgress : 1) {
        if (t <= 0) {
            this.drawPancake(p);
            return;
        }
        const c = this.ctx, { front, back, strip, filling, lid, shape } = this.foldSurfaces(p);
        const left = easeFold(t / .34), right = easeFold((t - .07) / .34), close = easeFold((t - .41) / .59);
        if (close === 0) {
            this.drawTuckedSides(c, front, back, left, right, shape.thickness);
            return;
        }
        const crease = 502, angle = Math.PI * close;
        c.save();
        c.translate(640, crease + 43 * close);
        c.rotate(-.04 * close);
        c.scale(1, 1 + .14 * close);
        c.translate(-640, -crease);
        // Far half stays down. The near half rises, rolls over the mound and settles.
        c.save();
        c.globalAlpha = easeFold(close / .55);
        this.ellipse(640, 505 + shape.thickness * .42, 105, 7 + shape.thickness * .16, '#44250d67');
        c.restore();
        c.drawImage(strip, 0, 0, 420, 95, 430, 407, 420, 95);
        if (close > .43) {
            c.save();
            c.globalAlpha = easeFold((close - .43) / .35);
            c.drawImage(filling, 430, 407);
            c.restore();
        }
        const projection = Math.cos(angle) - .29 * Math.sin(angle);
        const height = Math.abs(projection);
        if (height > .001) {
            c.save();
            c.translate(0, crease);
            c.scale(1, height);
            c.translate(0, -crease);
            if (projection > 0)
                c.drawImage(strip, 0, 95, 420, 95, 430, 502, 420, 95);
            else
                c.drawImage(lid, 430, 407);
            c.restore();
        }
        if (height < .45) {
            c.save();
            c.globalAlpha = 1 - easeFold(height / .45);
            this.ellipse(640, 501, 104, 2.5 + shape.thickness * .13, '#c38847');
            this.ellipse(640, 499, 99, 1.8, '#ffdfa1');
            c.restore();
        }
        c.restore();
    }
    drawToastMarks(cx, cy, rx, ry, count) {
        const c = this.ctx;
        for (let i = 0; i < count; i++) {
            const a = i * 2.39996, r = Math.sqrt((i + .35) / count), x = cx + rx * Math.cos(a) * r, y = cy + ry * Math.sin(a) * r;
            const w = rx * (.005 + .012 * ((i * 11) % 5)), h = ry * (.013 + .012 * (i % 4));
            c.save();
            c.translate(x, y);
            c.rotate(Math.sin(i * 3.4) * .43);
            c.beginPath();
            c.moveTo(-w, 0);
            c.bezierCurveTo(-w * .56, -h * 1.5, w * .34, -h * .5, w, .2 * h);
            c.bezierCurveTo(w * .36, h * 1.2, -w * .5, h * .75, -w, 0);
            c.fillStyle = i % 4 ? '#ad6f344a' : '#9458226e';
            c.fill();
            this.ellipse(w * 1.29, h * .64, Math.max(.7, w * .14), .7, '#a2663c70');
            c.restore();
        }
    }
    drawFilledBag(p) {
        const c = this.ctx, { shape } = this.foldSurfaces(p);
        const pose = packingPose(p.foldTime, shape.thickness);
        const { scale, centerY, bagY, opacity, opening, width, lipDrop } = pose;
        // Rear rim and shaded interior are one layer. The illustrated front is cut
        // along its own serrated lip, so no part of the folded pancake sits on top of it.
        this.ellipse(640, 579, 87 * opacity, 7 * opacity, '#2b261c48');
        c.save();
        c.globalAlpha = opacity;
        c.translate(640, bagY + 16 * (1 - opening));
        c.scale(width, .58);
        c.beginPath();
        c.moveTo(-71, 31);
        for (let i = 0; i <= 20; i++) {
            const u = i / 20;
            c.lineTo(-69 + 140 * u, 7 + 19 * (1 - u) ** 4 + 10 * u ** 4 + (i % 2 ? 4 : 0));
        }
        c.lineTo(74, 25);
        c.lineTo(67, 77);
        c.lineTo(-70, 77);
        c.closePath();
        const paper = c.createLinearGradient(0, 9, 0, 68);
        paper.addColorStop(0, '#d79f65');
        paper.addColorStop(.58, '#8e522c');
        paper.addColorStop(1, '#61331c');
        c.fillStyle = paper;
        c.fill();
        c.strokeStyle = '#7e4926';
        c.lineWidth = 2.3;
        c.stroke();
        c.restore();
        c.save();
        c.translate(640, centerY);
        c.scale(scale, scale);
        c.translate(-640, -502);
        this.drawWrapped(p, 1);
        c.restore();
        c.save();
        c.globalAlpha = opacity;
        c.translate(640, bagY + lipDrop);
        c.scale(width, .15 + .43 * opacity);
        c.translate(-698, -567);
        const rim = [[608, 730], [629, 595], [637, 596], [643, 603], [651, 600], [658, 607], [665, 604], [673, 612], [680, 607], [687, 613], [694, 609], [701, 615], [709, 610], [716, 616], [723, 612], [730, 617], [739, 609], [747, 601], [754, 598], [765, 585], [772, 584], [790, 735], [732, 772]];
        c.beginPath();
        rim.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y));
        c.closePath();
        c.clip();
        const im = this.foodAtlas;
        c.drawImage(im, 607 / 800 * im.naturalWidth, 567 / 800 * im.naturalHeight, 182 / 800 * im.naturalWidth, 204 / 800 * im.naturalHeight, 607, 567, 182, 204);
        c.restore();
    }
    drawWarmer() {
        this.ellipse(640, 560, 116, 27, '#37271f');
        this.ellipse(640, 554, 108, 24, '#8a5741');
        this.ellipse(640, 551, 90, 17, '#f5ab56');
        this.ellipse(640, 550, 78, 13, '#ca693d');
        this.ellipse(726, 559, 4, 3, '#ffe5a0');
    }
    drawFoldGuide(g, show) {
        const p = g.cooking, h = foldTarget;
        if (!g.started || g.ended || g.paused || !show)
            return;
        // Leave the lower corners available to the brush until the ticket is ready.
        const filling = p.stage === 'flipped' && !nextAction(g).focus.includes('fold:edge');
        const width = filling && (p.ingredients.sweet || p.ingredients.chili) ? 112 : h.w;
        this.hit('fold:edge', h.x - width / 2, h.y - 11, width, 40);
        if (p.foldDragging)
            return;
        const c = this.ctx, y = h.y;
        c.save();
        c.lineCap = 'round';
        c.strokeStyle = '#81512fe6';
        c.lineWidth = 9;
        c.beginPath();
        c.moveTo(600, y);
        c.quadraticCurveTo(640, y + 8, 680, y);
        c.stroke();
        c.strokeStyle = '#ffebaa';
        c.lineWidth = 4;
        c.beginPath();
        c.moveTo(600, y - 1);
        c.quadraticCurveTo(640, y + 7, 680, y - 1);
        c.stroke();
        if (this.dragging || (!g.tutorial && nextAction(g).focus.some(key => key.startsWith('food:')))) {
            c.restore();
            return;
        }
        const arrowY = 530 + 3 * Math.sin(this.clock * 5);
        c.beginPath();
        c.moveTo(630, arrowY + 6);
        c.lineTo(640, arrowY - 5);
        c.lineTo(650, arrowY + 6);
        c.stroke();
        c.restore();
    }
    drawEggs(p) {
        const c = this.ctx;
        c.save();
        c.beginPath();
        c.ellipse(640, 502, 199, 85, 0, 0, Math.PI * 2);
        c.clip();
        for (const egg of p.eggLayers) {
            if (egg.age < .16)
                continue;
            const settle = Math.min(1, (egg.age - .16) / .18), spread = egg.spread;
            const whites = c.createRadialGradient(egg.x - 8, egg.y - 5, 2, egg.x, egg.y, 54);
            whites.addColorStop(0, '#fff9dd');
            whites.addColorStop(1, '#fff0b5c0');
            c.fillStyle = whites;
            const pool = Array.from({ length: 24 }, (_, j) => { const a = j / 24 * Math.PI * 2, wobble = 1 + Math.sin(a * 3) * .06 + Math.cos(a * 5) * .035; return { x: egg.x + Math.cos(a) * 34 * settle * wobble, y: egg.y + Math.sin(a) * 17 * settle * wobble }; });
            c.save();
            c.globalAlpha = egg.broken ? Math.max(.15, 1 - spread) : 1;
            c.beginPath();
            c.moveTo((pool[23].x + pool[0].x) / 2, (pool[23].y + pool[0].y) / 2);
            for (let j = 0; j < 24; j++) {
                const v = pool[j], next = pool[(j + 1) % 24];
                c.quadraticCurveTo(v.x, v.y, (v.x + next.x) / 2, (v.y + next.y) / 2);
            }
            c.closePath();
            c.fill();
            c.restore();
            if (egg.strokes.length) {
                c.save();
                c.scale(1, .45);
                c.lineCap = 'round';
                c.lineJoin = 'round';
                for (const [color, width] of [['#fff0b1c0', 88], ['#ffcc55c9', 73], ['#ffe48b70', 48]]) {
                    c.strokeStyle = color;
                    c.lineWidth = width;
                    c.beginPath();
                    egg.strokes.forEach((v, i) => { if (!i || v.move)
                        c.moveTo(v.x, v.y / .45);
                    else
                        c.lineTo(v.x, v.y / .45); });
                    c.stroke();
                }
                c.restore();
            }
            if (spread < 1) {
                const size = (egg.broken ? Math.max(0, 1 - spread * 1.8) : 1) * settle;
                const yolk = c.createRadialGradient(egg.x - 4, egg.y - 4, 1, egg.x, egg.y, 17);
                yolk.addColorStop(0, '#fff2a4');
                yolk.addColorStop(.3, '#ffc83d');
                yolk.addColorStop(1, '#e79816');
                this.ellipse(egg.x, egg.y + 2, 17 * size, 10 * size, '#bb841d55');
                this.ellipse(egg.x, egg.y, 16 * size, 10 * size, yolk);
                this.ellipse(egg.x - 5 * size, egg.y - 3 * size, 4 * size, 2 * size, '#fff5ce');
            }
        }
        c.restore();
        const current = p.eggLayers.find(e => e.broken && e.spread < 1);
        if (current && !p.heldEgg) {
            for (const [i, area] of eggAreas.entries())
                if (!current.covered[i])
                    this.ellipse(area.x, area.y, 3, 1.5, '#fff3bd99');
        }
    }
    eggShell(x, y, open, direction = 0, contact = 0) {
        const c = this.ctx;
        c.save();
        c.translate(x, y);
        c.scale(1 + contact * .08, 1 - contact * .15);
        for (const side of [-1, 1]) {
            const travel = side === direction ? 35 : direction ? 22 : 29;
            c.save();
            c.translate(side * open * travel, -open * 6);
            c.rotate(side * open * .46);
            c.beginPath();
            c.moveTo(0, -22);
            c.bezierCurveTo(side * 24, -20, side * 26, 14, side * 10, 21);
            c.quadraticCurveTo(side * 4, 24, 0, 21);
            c.lineTo(side * 4, 12);
            c.lineTo(-side * 2, 6);
            c.lineTo(side * 4, -1);
            c.lineTo(-side * 2, -9);
            c.lineTo(side * 3, -15);
            c.closePath();
            const shell = c.createLinearGradient(0, -22, side * 18, 22);
            shell.addColorStop(0, '#fff6dc');
            shell.addColorStop(1, side < 0 ? '#e4b17c' : '#ce9968');
            c.fillStyle = shell;
            c.fill();
            c.strokeStyle = '#97623e';
            c.lineWidth = 1.6;
            c.stroke();
            c.restore();
        }
        c.restore();
    }
    drawEggOpening(p, showHint = true) {
        const c = this.ctx, held = p.heldEgg;
        for (const egg of p.eggLayers) {
            const age = egg.age;
            if (age >= .47)
                continue;
            const direction = this.eggPullDirection.get(egg) ?? 1;
            const recoil = Math.min(1, age / .22);
            c.save();
            c.globalAlpha = 1 - Math.max(0, (age - .16) / .31);
            this.eggShell(egg.x + direction * 9 * recoil, egg.y - 32 - 21 * recoil, 1 + .33 * recoil, direction);
            c.restore();
            if (age < .16) {
                const fall = age / .16, dropY = egg.y - 27 * (1 - fall * fall);
                c.strokeStyle = '#fff1c8cf';
                c.lineWidth = 4;
                c.lineCap = 'round';
                c.beginPath();
                c.moveTo(egg.x, dropY - 10);
                c.lineTo(egg.x + 2, dropY);
                c.stroke();
                this.ellipse(egg.x + 2, dropY, 7 + fall * 3, 10 - fall * 3, '#ffc641');
            }
            else if (age < .29) {
                const splash = (age - .16) / .13;
                c.save();
                c.globalAlpha = 1 - splash;
                for (let i = 0; i < 6; i++) {
                    const angle = i * Math.PI / 3;
                    this.ellipse(egg.x + Math.cos(angle) * (11 + splash * 25), egg.y + Math.sin(angle) * (5 + splash * 9) - 5 * Math.sin(Math.PI * splash), 2.1, 1.3, '#fff3c4');
                }
                c.restore();
            }
        }
        if (!held)
            return;
        if (held.phase === 'held') {
            c.save();
            c.setLineDash([7, 8]);
            c.lineWidth = 2;
            c.strokeStyle = '#fff0b6b0';
            c.beginPath();
            c.ellipse(640, 502, 164, 68, 0, 0, Math.PI * 2);
            c.stroke();
            c.restore();
            const x = this.pointer.x >= 340 && this.pointer.x <= 940 ? this.pointer.x : 640;
            const y = this.pointer.y >= 420 && this.pointer.y < 600 ? this.pointer.y - 30 : 465;
            this.ellipse(x, y + 28, 16, 4, '#3d2a2940');
            c.save();
            c.translate(x, y);
            c.rotate(-.18);
            const shell = c.createRadialGradient(-6, -8, 1, 0, 0, 25);
            shell.addColorStop(0, '#fff8dc');
            shell.addColorStop(1, '#d9a56e');
            this.ellipse(0, 0, 17, 23, shell);
            c.strokeStyle = '#a6774d';
            c.lineWidth = 1.5;
            c.stroke();
            this.ellipse(-5, -7, 4, 8, '#fff9e5');
            c.restore();
            if (showHint) {
                this.panel(474, 573, 332, 25, '#4c3a2af0', 8);
                this.text('点饼面中央敲一下 · 再点蛋盘可放回', 640, 590, 11, '#fff1c9', 'center', 318);
            }
            return;
        }
        const age = held === this.crackedEgg ? this.clock - this.crackTime : 1;
        const recoil = age < .16 ? Math.sin(Math.PI * Math.min(1, age / .16)) * 7 : 0;
        const direction = p.eggGrabX === null ? 0 : Math.sign(this.pointer.x - p.eggGrabX);
        this.eggShell(held.x, held.y - 29 - recoil, held.open, direction, Math.max(0, 1 - age / .075));
        if (held.open > .14)
            this.ellipse(held.x, held.y - 10, 5 * held.open, 4 * held.open, '#ffc957');
        if (age < .12) {
            c.save();
            c.globalAlpha = 1 - age / .12;
            for (const side of [-1, 1])
                for (let i = 0; i < 3; i++)
                    this.ellipse(held.x + side * (16 + age * 120 + i * 4), held.y - 18 - i * 5, 2, 1.4, '#fff4d8');
            c.restore();
        }
        if (held.open < .08)
            for (const sign of [-1, 1]) {
                const x = held.x + sign * (54 + Math.sin(this.clock * 4) * 4);
                c.strokeStyle = '#ffe9aa';
                c.lineWidth = 3;
                c.beginPath();
                c.moveTo(held.x + sign * 28, held.y - 25);
                c.lineTo(x, held.y - 25);
                c.lineTo(x - sign * 8, held.y - 31);
                c.moveTo(x, held.y - 25);
                c.lineTo(x - sign * 8, held.y - 19);
                c.stroke();
            }
        if (showHint) {
            this.panel(474, 573, 332, 25, '#4c3a2af0', 8);
            this.text('按住蛋壳，向左或右拉开', 640, 590, 12, '#fff1c9', 'center', 318);
        }
    }
    drawHeavyRim() {
        const c = this.ctx;
        if (!this.heavyRim) {
            const edge = c.createLinearGradient(416, 0, 866, 0);
            for (const [i, color] of ['#78371a', '#ffd383', '#9b4c20', '#ffe69c', '#854228'].entries())
                edge.addColorStop(i / 4, color);
            this.heavyRim = edge;
        }
        // Trace the actual iron lip, leaving the cooking surface and handles exposed.
        c.save();
        c.beginPath();
        c.ellipse(641, 502, 225, 101, 0, 0, Math.PI);
        c.ellipse(641, 509, 225, 101, 0, Math.PI, 0, true);
        c.closePath();
        c.fillStyle = this.heavyRim;
        c.fill();
        c.lineWidth = 1.5;
        c.strokeStyle = '#653919';
        c.stroke();
        c.beginPath();
        c.ellipse(641, 502, 225, 101, 0, 0, Math.PI * 2);
        c.lineWidth = 4;
        c.strokeStyle = this.heavyRim;
        c.stroke();
        c.lineWidth = 1.2;
        c.strokeStyle = '#fff0ad';
        c.stroke();
        c.restore();
    }
    drawRestock(g, dt, portrait) {
        const c = this.ctx, { refill, refillSeconds } = g.inventory;
        if (this.refillPrevious > 0 && !refill)
            this.refillFlash = 1;
        this.refillPrevious = refill;
        this.refillFlash = Math.max(0, this.refillFlash - dt);
        const elapsed = 5 * (1 - refill / refillSeconds), phase = restockPhase(5 - elapsed);
        const carry = phase === 'carry' ? Math.sin((elapsed - 1.3) / 1.2 * Math.PI) : 0;
        const bossX = 1163 + (phase === 'fetch' ? Math.sin(elapsed / 1.3 * Math.PI) * 32 : -23 * carry);
        const bob = refill ? Math.sin(elapsed * 9) * 2 : 0;
        const timerY = portrait ? 265 : 246;
        this.person(3, bossX, timerY - 133 + bob, 143, 136);
        // The cart replaces the crate. Both stay inside the owner's area above the countdown.
        if (refillSeconds === 3) {
            const travel = easeFold(Math.min(elapsed / 1.3, 5 - elapsed));
            const cartX = 1178 + (bossX - 37 - carry * 25 - 1178) * travel;
            this.ellipse(cartX + 37, timerY - 5, 32, 4, '#45240c61');
            drawFixture(c, 'supplyCart', cartX, timerY - 65 + bob, 74, 63);
        }
        else if (refill && phase !== 'fetch') {
            c.save();
            c.translate(bossX, timerY - 35 + bob);
            if (phase === 'pour')
                c.rotate(-Math.sin((elapsed - 2.5) / 2.5 * Math.PI) * .24);
            this.panel(-43, -21, 86, 42, '#b87a42', 7);
            this.box(-36, -15, 72, 6, '#e5bc79', 2);
            this.box(-36, 10, 72, 5, '#80542f', 2);
            for (const x of [-22, 0, 22])
                this.box(x - 1, -18, 2, 36, '#80542f', 1);
            this.text('新鲜食材', 0, 5, 11, '#fff0c0', 'center', 77);
            c.restore();
        }
        this.hit('boss', 1068, 131, 184, 166);
        this.panel(1075, timerY, 177, 30, '#4b4934ed', 9);
        const missing = g.availableFoods.filter(([id]) => g.inventory.stock[id] < stockCapacity(id)).length;
        const zh = getLanguage() === 'zh';
        const label = refill ? (zh ? { fetch: '老板取货', carry: '搬货回来', pour: '倒料补满', ready: '' } : { fetch: 'Fetching', carry: 'Carrying', pour: 'Refilling', ready: '' })[phase] + ' ' + refill.toFixed(1) + 's' :
            missing ? (zh ? `补货 · ${missing} 种不足` : `Restock · ${missing} low`) : this.refillFlash > 0 ? t('补满') : t('库存充足');
        this.text(label, 1163, timerY + 20, 13, '#ffefcd', 'center', 159);
        if (refill)
            this.box(1080, timerY + 26, 167 * (elapsed / 5), 3, '#e2c77b', 2);
    }
    drawDecor(g, portrait = false) {
        const p = g.profile, c = this.ctx, owned = (id) => p.equipped.includes(id);
        if (p.shop) {
            this.box(282, 86, 776, 16, '#815233', 3);
            for (const x of [287, 1021]) {
                this.box(x, 93, 16, 235, '#754023', 3);
                this.box(x + 4, 94, 3, 232, '#aa6c34', 1);
            }
        }
        if (owned('awning'))
            drawFixture(c, 'awning', 280, portrait ? 102 : 79, 786, portrait ? 22 : 24);
        if (owned('sign')) {
            if (portrait)
                drawFixture(c, 'sign', 1121, 102, 84, 28);
            else
                drawFixture(c, 'sign', 352, 8, 190, 68);
        }
        if (owned('plant'))
            drawFixture(c, 'plant', 994, 263, 69, 62);
        // Even at five guests, the strip between the last guest and the owner is clear in both crops.
        const themes = ['spring', 'dragon', 'autumn'];
        const pieces = themes.filter(id => owned(id)), rewards = themes.filter(id => owned(id + '-reward'));
        const pair = pieces.length > 0 && rewards.length > 0;
        const top = portrait && owned('awning') ? 125 : 104;
        const step = Math.min(56, Math.floor((263 - top) / Math.max(1, pieces.length, rewards.length)));
        pieces.forEach((id, i) => drawFixture(c, id, pair ? 993 : 1008, top + i * step, pair ? 34 : 41, step - 2));
        rewards.forEach((id, i) => drawFixture(c, `${id}-reward`, pair ? 1030 : 1007, top + i * step, pair ? 36 : 44, step - 2));
        if (!portrait)
            this.text((getLanguage() === 'zh' ? `钱包 ¥${p.wallet} · 魅力 ${charm(p)} · 等待 +` : `Wallet ¥${p.wallet} · Charm ${charm(p)} · Wait +`) + Math.round((patienceMultiplier(p) - 1) * 100) + '%', 25, 96, 11, '#ffebc4', 'left', 250);
    }
}





// Render the same working griddle and guests in a taller arrangement. The inverse
// of each drawing transform sends finger positions into the normal cooking logic.
const guests = { x: 0, y: 82, w: 720, h: 162 };
const streetCrop = { x: 280, y: 102, w: 1000, h: 225 };
const iron = { x: 0, y: 416, w: 720, h: 328 };
const multiPanIron = { x: 0, y: 450, w: 720, h: 294 };
const phoneGriddle = (g) => g.pans.length > 1 ? multiPanIron : iron;
const panCrop = { x: 364, y: 376, w: 552, h: 251 };
const portraitFoods = ['batter', 'egg', 'sweet', 'chili', 'scallion', 'cilantro', 'sesame', 'crisp', 'ham', 'pork', 'sausage', 'chicken', 'lettuce', 'youtiao'];
const touchTools = ['刮板', '铲子 · 翻面', '折叠', '纸袋', '丢弃'];
const skipBox = { x: 549, y: 325, w: 164, h: 79 };
const clawBox = { x: 200, y: 159, w: 320, h: 84 };
function contains(r, x, y) { return x >= r.x && x < r.x + r.w && y >= r.y && y < r.y + r.h; }
function mapPoint(r, source, x, y) {
    return { x: source.x + (x - r.x) * source.w / r.w, y: source.y + (y - r.y) * source.h / r.h };
}
function trayCells(g) {
    const ids = g.profile.mode === 'classic' ? portraitFoods : portraitFoods.filter(id => g.availableFoods.some(([food]) => food === id));
    const columns = ids.length > 8 ? 4 : 2;
    return ids.map((id, i) => {
        const span = columns === 4 && i >= 12 ? 2 : 1, w = 700 / columns * span;
        return { id, x: 10 + (i % columns) * w, y: 852 + Math.floor(i / columns) * 123, w, h: 122 };
    });
}
const centerOf = (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 });
function portraitPoint(g, x, y) {
    if (g.tutorial && contains(skipBox, x, y))
        return { x: 172, y: 259 };
    if (g.theft && !g.swatterActive && !g.theft.slapped && contains(clawBox, x, y)) {
        const claw = clawGeometry(g);
        if (claw)
            return { x: claw.hx, y: claw.hy };
    }
    if (contains(guests, x, y))
        return mapPoint(guests, streetCrop, x, y);
    const area = phoneGriddle(g);
    if (contains(area, x, y))
        return mapPoint(area, panCrop, x, y);
    if (y >= 744 && y < 850 && x >= 0 && x < 720)
        return centerOf(toolRect(Math.floor(x / 144)));
    const cell = trayCells(g).find(r => contains(r, x, y));
    if (cell)
        return centerOf(stationRect(foods.findIndex(([id]) => id === cell.id)));
    return { x: -100, y: -100 };
}
function phoneHeat(p, zh) {
    if (p.stage === 'empty')
        return '';
    if (p.stage === 'bagged')
        return zh ? '已装袋' : 'Packed';
    if (p.doneness === 'raw')
        return zh ? '生饼' : 'Raw';
    if (p.doneness === 'charred')
        return zh ? '已糊透' : 'Burnt';
    if (p.doneness === 'scorched')
        return zh ? '焦边' : 'Scorched';
    if (p.scorchAt - p.heat < 8)
        return zh ? '快焦了' : 'Nearly burnt';
    return zh ? '已熟' : 'Ready';
}
function drawPortrait(canvas, view, g) {
    const c = canvas.getContext('2d'), zh = getLanguage() === 'zh', p = g.cooking;
    const action = nextAction(g), source = view.canvas;
    const patch = (from, to) => c.drawImage(source, from.x, from.y, from.w, from.h, to.x, to.y, to.w, to.h);
    const box = (x, y, w, h, color, r = 10) => {
        c.beginPath();
        c.roundRect(x, y, w, h, r);
        c.fillStyle = color;
        c.fill();
    };
    const label = (s, x, y, size, w, ink = '#fff2d2', align = 'center') => {
        c.font = '600 ' + size + 'px system-ui,sans-serif';
        c.textAlign = align;
        c.fillStyle = ink;
        c.fillText(t(s), x, y, w);
    };
    c.fillStyle = '#4c3022';
    c.fillRect(0, 0, 720, 1360);
    const stats = [[g.story ? storyProgress(g.profile.story, zh) : '今日收入', '¥' + g.money], [g.tutorial ? '新手练习' : '剩余时间', g.tutorial ? action.step + ' / ' + tutorialStepCount : Math.floor(Math.ceil(g.time) / 60) + ':' + String(Math.ceil(g.time) % 60).padStart(2, '0')], ['顾客满意', g.ratings.length ? g.satisfaction + '%' : '—']];
    stats.forEach(([title, value], i) => {
        label(title, 107 + 202 * i, 29, 20, 185, '#f5c885');
        label(value, 107 + 202 * i, 65, 32, 186);
    });
    patch(streetCrop, guests);
    if (g.theft && !g.swatterActive) {
        box(clawBox.x, clawBox.y, clawBox.w, clawBox.h, g.theft.slapped ? '#44673e' : '#ae4225');
        label(g.theft.slapped ? '夹子收好啦' : '快点夹子！ ' + g.theft.remaining.toFixed(1), 360, 212, 27, 299);
    }
    else if (g.reaction) {
        const r = g.reaction;
        box(8, 119, 704, 59, '#fff1d9f7');
        label(customerComment(r.customer, r.actual, r.taste), 21, 156, 23, 482, '#733d25', 'left');
        label('¥' + r.earned + (r.bonus ? '  +' + r.bonus + (zh ? '分' : ' pts') : ''), 605, 157, 25, 182, '#416642');
    }
    // Leave the order strip visible as a customer reacts and the next order arrives.
    box(0, 245, 720, 83, '#fff1d5', 0);
    if (g.target) {
        const target = g.target, items = foods.filter(([id]) => id !== 'batter' && (target.recipe[id] || p.ingredients[id]));
        const columns = Math.ceil(items.length / (items.length > 7 ? 2 : 1)), cell = Math.min(85, 550 / Math.max(columns, 1));
        const header = ticketHeader(g, zh);
        label(header.top, 76, 278, 24, 137, '#65422e');
        label(header.bottom, 76, 310, 22, 137, header.alert ? '#a23823' : '#365d3c');
        const saved = view.ctx;
        view.ctx = c;
        try {
            items.forEach(([id], i) => {
                const x = 151 + i % columns * cell, one = items.length <= 7, y = 249 + Math.floor(i / columns) * 39;
                const state = ingredientStatus(g, id);
                box(x, y, cell - 4, one ? 74 : 36, state === 'extra' ? '#ffc8b1' : state === 'done' ? '#cce3b2' : '#efdfbb');
                if (state === 'needed')
                    box(x + 4, y + 4, 7, 7, '#bd6018', 3);
                if (one)
                    view.foodArt(id, x + cell / 2 - 24, y + 1, 44, 45);
                else
                    view.foodArt(id, x + 2, y + 1, cell * .42, 33);
                label(ticketMark(g, id), x + cell * (one ? .47 : .68), y + (one ? 67 : 26), one ? 22 : 18, cell * (one ? .9 : .5), state === 'extra' ? '#973321' : '#314a2f');
            });
        }
        finally {
            view.ctx = saved;
        }
    }
    const status = phoneHeat(p, zh), sauced = p.ingredients.sweet || p.ingredients.chili;
    const sauce = sauced && p.stage !== 'bagged' ? (p.salty ? (zh ? '偏咸' : 'Salty') : p.nearSalty ? (zh ? '快咸了' : 'Nearly salty') : p.sauceDose < .48 ? (zh ? '薄酱' : 'Light') : (zh ? '适口' : 'Balanced')) : '';
    const warning = p.salty || p.nearSalty || p.heat >= p.scorchAt - 8;
    const width = g.tutorial ? 518 : 684;
    const detail = view.toastAge > 0 && view.toast && (!g.tutorial || view.toastAge > 1.2) ? view.toast : action.detail;
    label(detail, 18, 362, 24, width, '#fff1d2', 'left');
    const prompt = t(action.key);
    label([prompt, status, sauce].filter(Boolean).join('  ·  '), 18, 396, 22, width, warning ? '#ffab75' : '#f4c581', 'left');
    if (g.tutorial) {
        box(554, 338, 153, 62, '#7c4f36');
        label('跳过教程', 630, 378, 21, 137);
    }
    patch(panCrop, phoneGriddle(g));
    box(0, 744, 720, 106, '#452b1d', 0);
    const desktop = view.ctx;
    view.ctx = c;
    try {
        toolIds.forEach((id, i) => {
            const r = toolRect(i), left = i * 144;
            if (action.focus.includes(id))
                box(left + 4, 747, 136, 99, '#85522d');
            c.save();
            c.translate(left + 72, 781);
            c.scale(1.24, 1.18);
            c.translate(-r.x - 52, -r.y - 26);
            view.drawTool(g, i, r);
            c.restore();
            label(id === 'fold' && ['folding', 'folded'].includes(p.stage) ? '展开煎饼' : touchTools[i], left + 72, 838, 21, 131);
        });
    }
    finally {
        view.ctx = desktop;
    }
    const wood = view.background, seam = Math.round(wood.naturalHeight * .595);
    c.drawImage(wood, 0, seam, wood.naturalWidth, wood.naturalHeight - seam, 0, 850, 720, 510);
    c.fillStyle = '#50261147';
    c.fillRect(0, 850, 720, 510);
    for (const cell of trayCells(g)) {
        const { id, x, y, w } = cell, focus = action.focus.includes('food:' + id);
        const aspect = id === 'batter' ? 1.14 : id === 'egg' ? 1.56 : id === 'sweet' || id === 'chili' ? 1.12 : 3.3;
        const h = aspect < 2 ? 88 : 80, fw = Math.min(w - 10, h * aspect);
        if (focus)
            box(x + 3, y + 1, w - 6, 119, '#ffcb6daa', 16);
        view.drawPhoneFood(c, g, id, { x: x + (w - fw) / 2, y: y + 3 + (90 - h) / 2, w: fw, h }, focus);
        const empty = !g.inventory.stock[id];
        const plaque = Math.min(w - 14, 164);
        box(x + (w - plaque) / 2, y + 92, plaque, 28, focus ? '#ffde92' : '#472719e5', 12);
        label(empty ? (zh ? '补货' : 'Restock') : foodLabel(id, g.profile.mode === 'tianjin'), x + w / 2, y + 114, 21, plaque - 10, focus ? '#50311c' : empty ? '#ffc9ad' : '#fff4da');
    }
}



const seasonal = [112, 145, 160, 213], prize = [754, 154, 174, 204];
const placements = {
    warmer: [22, 24, 216, 202], rotor: [282, 24, 216, 202], flipper: [542, 24, 216, 202], swatter: [802, 24, 216, 202],
    pan2: [24, 267, 283, 163], pan3: [733, 267, 283, 163], heavyPlate: [314, 327, 412, 269],
    supplyCart: [44, 447, 225, 202], meteredBrush: [771, 448, 224, 201],
    awning: [66, 16, 908, 125], sign: [311, 153, 418, 156], plant: [130, 366, 186, 167],
    shop: [336, 350, 383, 225], spring: seasonal, dragon: seasonal, autumn: seasonal,
    'spring-reward': prize, 'dragon-reward': prize, 'autumn-reward': prize,
};
const ws = (zh, en) => getLanguage() === 'zh' ? zh : en;
const brass = 'url(#ws-gold)', steel = 'url(#ws-steel)', cherry = 'url(#ws-red)', jade = 'url(#ws-jade)', grain = 'url(#ws-wood)', wsIron = 'url(#ws-iron)';
function finish(id, colors, side = false) {
    return '<linearGradient id="ws-' + id + '" x2="' + (side ? 1 : 0) + '" y2="' + (side ? 0 : 1) + '">' + colors.map((color, i) => '<stop offset="' + i / (colors.length - 1) + '" stop-color="' + color + '"/>').join('') + '</linearGradient>';
}
function workshopPaints() {
    return '<svg aria-hidden="true" class="ws-paints" width="0" height="0"><defs>' +
        finish('gold', ['#fff2ae', '#f5ba55', '#bb6e2c', '#ffe995', '#a85920']) +
        finish('steel', ['#637678', '#b5cccb', '#fffbec', '#92aaae', '#526063', '#cddfda'], true) +
        finish('red', ['#ffab55', '#e05731', '#b53223', '#74291d']) +
        finish('wood', ['#b96f3d', '#9e542b', '#663017', '#8b431f']) +
        finish('iron', ['#5e7873', '#263c41', '#11262c', '#445451']) +
        finish('jade', ['#93d3a0', '#3c9990', '#246767', '#11494a']) +
        finish('leaf', ['#d0ec72', '#629434', '#1d6236']) +
        finish('silk', ['#ffad4f', '#f44528', '#9b201f'], true) +
        '<radialGradient id="ws-moon" cx=".36" cy=".33" r=".72"><stop stop-color="#fffbd0"/><stop offset=".64" stop-color="#ffdc71"/><stop offset="1" stop-color="#d06c21"/></radialGradient></defs></svg>';
}
const many = (n, draw) => Array.from({ length: n }, (_, i) => draw(i)).join('');
const stud = (x, y, r = 4) => `<circle cx="${x}" cy="${y}" r="${r}" fill="${brass}" stroke-width="2"/>`;
function griddleArt(heavy) {
    return `<path d="M36 81V123Q43 153 149 154Q254 153 264 123V81" fill="${heavy ? cherry : jade}"/>
 <path d="M38 112Q147 160 262 112" stroke="#f6a54a" fill="none" stroke-width="6"/>
 <ellipse cx="150" cy="98" rx="116" ry="40" fill="#532a19"/>
 ${many(9, i => `<path d="M${64 + i * 21} ${111 - Math.abs(i - 4) ** 2 * .7}q-8 22 0 20q13-1 0-20" fill="#ffbb41" stroke="#e06b24" stroke-width="2"/>`)}
 <g fill="${steel}"><path d="M31 64H7V87H32M269 64H293V87H269"/>
 <path d="M23 65V84C26 152 274 152 277 84V65"/></g>
 <ellipse cx="150" cy="66" rx="128" ry="56" fill="${heavy ? brass : steel}"/>
 <ellipse cx="150" cy="65" rx="117" ry="48" fill="${wsIron}" stroke="#332a23"/>
 <path d="M43 65C48 18 214 6 254 59C214 34 96 55 43 65" stroke="none" fill="#f2f8db" opacity=".11"/>
 <path d="M44 78Q68 111 166 108M60 36Q115 13 175 18" fill="none" stroke="#f5e8bb" stroke-opacity=".52" stroke-width="2"/>
 <g transform="translate(150 144)"><rect x="-46" y="-13" width="92" height="25" rx="9" fill="${heavy ? cherry : jade}"/>
 ${stud(-35, 0)}${stud(35, 0)}<circle r="16" fill="${brass}"/><circle r="11" fill="#3c4542" stroke-width="2"/>
 <path d="M-4 -6L4 6" stroke="#fff3bb" stroke-width="4"/></g>`;
}
function machineArt(id) {
    if (['pan2', 'pan3', 'heavyPlate'].includes(id))
        return ['300 167', griddleArt(id === 'heavyPlate')];
    if (id === 'swatter')
        return ['240 185', `
  <g transform="translate(75 68) rotate(33)">
   <path d="M37 -15L83 -6H118V6H83L37 15Z" fill="${steel}"/>
   <path d="M61 -4L112 -2" stroke="#fffcde" stroke-width="3"/>
   <rect x="92" y="-15" width="82" height="30" rx="14" fill="${jade}"/>
   <path d="M111 -8H148" stroke="#bceec1" stroke-width="3"/>
   <rect x="88" y="-16" width="15" height="32" rx="5" fill="${brass}"/>
   <circle cx="159" r="7" fill="#39281e" stroke="#f1bd67" stroke-width="3"/>
   <rect x="42" y="-17" width="26" height="34" rx="9" fill="${brass}"/>
   <rect x="-55" y="-46" width="112" height="96" rx="23" fill="#883224"/>
   <rect x="-56" y="-50" width="112" height="96" rx="23" fill="${cherry}"/>
   <rect x="-45" y="-39" width="90" height="74" rx="13" fill="#672e21" stroke="#ffbd63" stroke-width="3"/>
   <g stroke="#ec7545" stroke-width="4">
    ${many(6, i => `<path d="M${i * 13 - 32.5} -37V33"/>`)}
    ${many(5, i => `<path d="M-43 ${i * 12 - 26}H43"/>`)}
   </g>
   <path d="M-49 -26Q-48 -45 -29 -45H19" stroke="#ffdf99" stroke-width="4"/>
   ${stud(60, 0, 4)}
  </g>`];
    if (id === 'warmer')
        return ['240 180', `
  <rect x="31" y="131" width="178" height="28" rx="10" fill="${wsIron}"/>
  <rect x="18" y="105" width="204" height="44" rx="13" fill="${cherry}"/>
  <rect x="57" y="126" width="125" height="15" rx="7" fill="#572c1e" stroke-width="2"/>
  ${many(7, i => `<rect x="${64 + i * 16}" y="129" width="14" height="8" rx="3" fill="#ffdc73" stroke="none"/>`)}
  ${stud(38, 131, 7)}${stud(202, 131, 7)}
  <ellipse cx="120" cy="106" rx="107" ry="22" fill="${brass}"/>
  <path d="M28 103C32 2 208 2 212 103Q120 134 28 103Z" fill="${steel}"/>
  <path d="M53 82Q64 52 95 46" fill="none" stroke="#fffae0" stroke-width="9" opacity=".85"/>
  <path d="M29 95Q120 122 211 95" fill="none" stroke="#5c4130" stroke-width="3"/>
  <ellipse cx="120" cy="33" rx="20" ry="6" fill="${brass}"/>
  <rect x="108" y="13" width="24" height="18" rx="8" fill="${cherry}"/>
  <rect x="100" y="8" width="40" height="13" rx="6" fill="${brass}"/>`];
    if (id === 'rotor')
        return ['240 185', `
  <ellipse cx="117" cy="152" rx="99" ry="22" fill="${jade}"/>
  <ellipse cx="117" cy="145" rx="99" ry="20" fill="${steel}"/>
  <path d="M41 139L46 37H84L76 143Q64 153 41 139Z" fill="${cherry}"/>
  <rect x="51" y="61" width="16" height="64" rx="7" fill="#793922"/>
  ${many(4, i => `<path d="M55 ${74 + i * 12}h8" stroke="#eea45f" stroke-width="3"/>`)}
  <rect x="130" y="44" width="20" height="71" rx="7" fill="${steel}"/>
  <rect x="116" y="47" width="48" height="28" rx="10" fill="${brass}"/>
  <path d="M43 59Q15 34 54 16Q120 3 167 17Q186 20 184 47L163 59Z" fill="${cherry}"/>
  <path d="M61 23L138 20" stroke="#ffcf82" stroke-width="5"/>
  <circle cx="62" cy="43" r="21" fill="${brass}"/>
  <circle cx="62" cy="43" r="12" fill="${jade}"/>
  <path d="M112 39h49" stroke="#632d24" stroke-width="10"/>
  <path d="M115 38h42" stroke="#fff4ab" stroke-width="4"/>
  <g transform="rotate(-10 140 121)">
   <rect x="65" y="112" width="154" height="24" rx="5" fill="${grain}"/>
   <path d="M74 118h136" stroke="#ffc27b" stroke-width="4"/>
   <rect x="123" y="102" width="32" height="24" rx="4" fill="${brass}"/>${stud(139, 115)}
  </g>`];
    if (id === 'flipper')
        return ['240 185', `
  <path d="M135 119h68l21 31v14H90v-15Z" fill="${jade}"/>
  <path d="M101 149h114" stroke="#94cdc2"/><path d="M169 151V79" stroke="#442e26" stroke-width="40"/>
  <path d="M169 149V79" stroke="#ecaa47" stroke-width="30"/>
  <path d="M168 65Q166 22 218 19V42L192 58V89Z" fill="${cherry}"/>
  <g transform="rotate(29 140 78)"><rect x="64" y="58" width="102" height="24" rx="7" fill="${steel}"/></g>
  <circle cx="164" cy="79" r="36" fill="${cherry}"/><circle cx="164" cy="79" r="25" fill="${brass}"/>
  <circle cx="164" cy="79" r="12" fill="${wsIron}"/>${stud(164, 79, 5)}
  <g transform="rotate(27 76 79)">
   <rect x="65" y="8" width="25" height="84" rx="10" fill="${grain}"/>${stud(77, 22)}
   <rect x="62" y="70" width="31" height="22" rx="4" fill="${brass}"/>
   <path d="M65 90L28 113L22 164H134L127 114L89 90Z" fill="${steel}"/>
   ${many(4, i => `<path d="M${48 + i * 20} 118v26" stroke="#495757" stroke-width="7"/>`)}
   <path d="M29 156H127" stroke="#fffad5" stroke-width="4"/>
  </g>`];
    if (id === 'supplyCart')
        return ['230 196', `
  <path d="M46 154L33 37Q30 23 8 25" stroke="#4f3427" stroke-width="20" fill="none"/>
  <path d="M46 154L33 37Q30 23 8 25" stroke="#bfc4aa" stroke-width="10" fill="none"/>
  <rect x="35" y="110" width="178" height="45" rx="9" fill="${jade}"/>
  <rect x="42" y="82" width="13" height="49" fill="${steel}"/>
  <rect x="184" y="82" width="13" height="49" fill="${steel}"/>
  <rect x="25" y="137" width="193" height="19" rx="6" fill="${brass}"/>
  ${[62, 180].map(x => `<circle cx="${x}" cy="159" r="25" fill="${wsIron}"/>${stud(x, 159, 12)}`).join('')}
  <g fill="url(#ws-leaf)">${many(7, i => `<ellipse cx="${54 + i * 13}" cy="46" rx="13" ry="${26 + i % 3 * 6}" transform="rotate(${i * 16 - 42} ${54 + i * 13} 46)"/>`)}</g>
  ${many(3, i => `<ellipse cx="${135 + i * 26}" cy="${48 - i % 2 * 8}" rx="16" ry="23" fill="${brass}"/>`)}
  <path d="M28 56H218L203 112H40Z" fill="${cherry}"/>
  <rect x="22" y="48" width="198" height="19" rx="6" fill="${grain}"/>
  <rect x="93" y="71" width="56" height="33" rx="8" fill="${brass}"/>
  <path d="M112 87h18m-9-9v18" stroke="#913e23" stroke-width="7"/>${stud(53, 84)}${stud(189, 84)}`];
    return ['225 184', `
  <path d="M23 103L45 154Q97 185 160 151L179 102Z" fill="${jade}"/>
  <path d="M41 138Q103 163 163 135" fill="none" stroke="#f5be58" stroke-width="6"/>
  <ellipse cx="101" cy="101" rx="80" ry="29" fill="${brass}"/>
  <ellipse cx="101" cy="102" rx="69" ry="21" fill="#75301e"/>
  <path d="M48 98Q75 85 107 90" fill="none" stroke="#d58241" stroke-width="5"/>
  <g transform="rotate(38 140 76)">
   <rect x="129" y="-6" width="29" height="90" rx="13" fill="${cherry}"/>${stud(143, 8)}
   <path d="M139 23v33" stroke="#ffc673"/>
   <path d="M119 65H167L182 130Q151 124 106 134Z" fill="#f1b964"/>
   ${many(6, i => `<path d="M${122 + i * 9} 94l${(i - 2) * 2} 30" stroke="#a95426" stroke-width="3"/>`)}
   <rect x="112" y="64" width="64" height="29" rx="6" fill="${steel}"/>
   <path d="M108 119Q128 129 146 116T182 119V134Q141 127 105 136Z" fill="#873729"/>
  </g>`];
}
function frontageArt(id) {
    switch (id) {
        case 'awning': return ['900 130', `
   ${many(13, i => {
                const x = i * 68 + 8, top = i * 59 + 66;
                return `<path d="M${top} 9h59L${x + 68} 85v10q-3 26-34 26t-34-26V85Z" fill="${i % 2 ? '#ffe5aa' : cherry}"/>
     <path d="M${x + 7} 84h54" stroke="#72321d" opacity=".6"/><path d="M${x + 7} 91h54" stroke="#ffdf90" opacity=".85"/>`;
            })}
   <rect x="55" y="4" width="790" height="16" rx="8" fill="${grain}"/>`];
        case 'sign': return ['420 150', `
   <path d="M85 2V50M335 2V50" stroke-width="11" stroke="#4f2917"/>
   <rect x="8" y="23" width="404" height="109" rx="20" fill="${grain}" stroke-width="7"/>
   <rect x="19" y="33" width="382" height="86" rx="16" fill="${jade}" stroke="#ffcf72" stroke-width="5"/>
   ${stud(37, 74, 6)}${stud(383, 74, 6)}
   <text x="210" y="93" fill="#fff0bb" stroke="#52321b" stroke-width="2" paint-order="stroke" text-anchor="middle" font-weight="900" font-size="${ws('46', '35')}" font-family="STKaiti,serif">${ws('手作热煎饼', 'Jianbing')}</text>`];
        case 'plant': return ['200 180', `
   <g fill="url(#ws-leaf)">${many(11, i => `<path d="M100 116Q${58 + i * 4} ${62 - (i % 3) * 12} 100 ${12 + i % 4 * 11}Q${140 - i * 3} 57 100 116" transform="rotate(${i * 15 - 75} 100 116)"/>`)}</g>
   ${[48, 101, 147].map((x, i) => `<g transform="translate(${x} ${i === 1 ? 38 : 77})">${many(5, j => `<circle cx="0" cy="-12" r="10" fill="${i === 1 ? '#ff9152' : '#fff0ce'}" transform="rotate(${j * 72})" stroke-width="2"/>`)}${stud(0, 0, 8)}</g>`).join('')}
   <path d="M41 110L54 159Q100 179 146 159L159 110Z" fill="${cherry}"/>
   <path d="M51 144Q101 163 149 144" fill="none" stroke="#ffcd73" stroke-width="6"/>
   <rect x="33" y="102" width="134" height="23" rx="10" fill="${brass}"/>`];
        case 'shop': return ['360 214', `
   <rect x="31" y="53" width="298" height="138" rx="4" fill="${grain}"/>
   <rect x="46" y="87" width="268" height="94" fill="#f6b556"/>
   <path d="M54 142H308M112 83V188M249 83V188" stroke="#75432e" stroke-width="9"/>
   <path d="M132 98H224V187H132Z" fill="${jade}"/>
   <path d="M177 104V184" stroke="#803f1f" stroke-width="5"/>${stud(161, 146)}${stud(193, 146)}
   ${many(9, i => `<path transform="translate(${18 + i * 36} 0)" d="M7 36H37L36 73Q18 94 0 73V58Z" fill="${i % 2 === 0 ? cherry : '#ffe9ba'}"/>`)}
   <path d="M13 60Q45 59 62 18Q180 2 298 18Q315 59 347 60Z" fill="${jade}"/>
   <rect x="127" y="13" width="106" height="42" rx="7" fill="${grain}" stroke="#f5b845"/>
   <path d="M146 35h68" stroke="#ffd879" stroke-width="6"/>
   <rect x="18" y="184" width="324" height="21" rx="6" fill="${brass}"/>`];
        case 'spring': return ['160 210', `
   <path d="M80 3V188" stroke="#854b20" stroke-width="8"/>
   <path d="M74 153L63 194Q82 201 98 194L87 153Z" fill="${brass}"/>
   <rect x="51" y="24" width="58" height="140" rx="8" fill="${brass}"/>
   <ellipse cx="80" cy="94" rx="69" ry="60" fill="url(#ws-silk)"/>
   <ellipse cx="80" cy="94" rx="45" ry="60" fill="none" stroke="#96271a"/>
   <ellipse cx="80" cy="94" rx="16" ry="60" fill="none" stroke="#8b291b"/>
   <path d="M28 76Q36 60 58 51" stroke="#ffe485" fill="none" stroke-width="7"/>
   <rect x="46" y="24" width="68" height="14" rx="6" fill="${brass}"/>
   <rect x="46" y="150" width="68" height="14" rx="6" fill="${brass}"/>`];
        case 'dragon': return ['160 210', `
   <path d="M80 0V180" stroke="#804938" stroke-width="7"/>
   <path d="M81 29Q121 66 152 145Q83 175 10 146Q38 63 81 29Z" fill="url(#ws-leaf)"/>
   <path d="M34 91Q71 132 149 144Q63 118 108 61L56 155" fill="${jade}" stroke="#f4b633" stroke-width="7"/>
   <path d="M72 156L65 190H98L86 156Z" fill="${cherry}"/>${stud(81, 161, 9)}`];
        case 'autumn': return ['160 210', `
   <path d="M80 0V193" stroke="#b8672c" stroke-width="7"/>
   <circle cx="80" cy="98" r="68" fill="url(#ws-moon)"/>
   <g fill="#fff5d1"><ellipse cx="64" cy="76" rx="11" ry="30" transform="rotate(-21 64 76)"/>
   <ellipse cx="93" cy="75" rx="11" ry="32" transform="rotate(18 93 75)"/>
   <ellipse cx="80" cy="108" rx="35" ry="29"/></g>
   <path d="M67 105v3M93 105v3M77 115q3 5 7 0" stroke="#623b25" stroke-width="5" fill="none"/>${stud(80, 171, 8)}`];
        case 'spring-reward': return ['180 205', `
   <path d="M90 0V190" stroke="#853420" stroke-width="6"/>
   <path d="M90 14L174 98L90 182L6 98Z" fill="${cherry}"/>
   <path d="M90 27L161 98L90 169L19 98Z" fill="none" stroke="#ffca55"/>
   <text x="90" y="122" text-anchor="middle" font-size="66" font-weight="900" fill="#ffde70" stroke-width="1">福</text>`];
        case 'dragon-reward': return ['170 194', `
   <path d="M85 0V33" stroke-width="7"/>
   ${many(5, i => `<path d="M85 27Q${20 + 30 * i} 30 ${31 + i * 27} 89l${i * 4 - 9} ${52 + i % 2 * 29}" fill="none" stroke="${['#da4d2a', '#df9f30', '#4c9770', '#366ba8', '#af5583'][i]}" stroke-width="17"/>`)}
   ${stud(85, 32, 17)}`];
        case 'autumn-reward': return ['170 194', `
   ${many(3, i => `<path d="M${36 + i * 49} 0v${i === 1 ? 127 : 63}" stroke="#805722" stroke-width="5"/>
    <path transform="translate(${36 + i * 49},${i === 1 ? 129 : 67}) scale(${i === 1 ? 1.3 : 1})" fill="url(#ws-moon)" d="M0-36L11-12L36-9L17 9L23 33L0 22L-23 33L-17 9L-36-9L-11-12Z"/>`)}`];
        default: return machineArt(id);
    }
}
function upgradeArt(id) {
    const [size, body] = frontageArt(id);
    return `<svg class="ws-art" aria-hidden="true" focusable="false" viewBox="0 0 ${size}" fill="none" stroke="#492d22" stroke-width="4.5" stroke-linejoin="round" stroke-linecap="round">${body}</svg>`;
}
// Use the same street and counter as service. Hardware and decorations stay separate from the wood.
function paintRoom(canvas, street, room) {
    const c = canvas.getContext('2d'), decor = room === 'shop', seam = Math.round(street.naturalHeight * .595);
    const fill = (x, y, w, h, color) => {
        c.fillStyle = color;
        c.fillRect(x, y, w, h);
    };
    const wood = (x, y, w, h) => {
        const g = c.createLinearGradient(x, y, x + (w < h ? w : 0), y + (w < h ? 0 : h));
        for (const [n, s] of ['#6a341e', '#d9904f', '#9b5229', '#884124', '#49271e'].entries())
            g.addColorStop(n / 4, s);
        c.fillStyle = g;
        c.beginPath();
        c.roundRect(x, y, w, h, 5);
        c.fill();
        c.lineWidth = 3;
        c.strokeStyle = '#4b291d';
        c.stroke();
    };
    const bolt = (x, y) => {
        c.fillStyle = '#593322';
        c.beginPath();
        c.arc(x, y, 7, 0, Math.PI * 2);
        c.fill();
        c.fillStyle = '#eab562';
        c.beginPath();
        c.arc(x - 1, y - 2, 5, 0, Math.PI * 2);
        c.fill();
    };
    const floor = decor ? 456 : 168;
    c.save();
    c.filter = 'blur(2px)';
    c.drawImage(street, 0, decor ? 0 : 56, street.naturalWidth, seam - (decor ? 0 : 90), -5, -5, 1050, floor + 10);
    c.restore();
    fill(0, 0, 1040, floor, decor ? '#5e342a49' : '#51291b5c');
    c.drawImage(street, 0, seam, street.naturalWidth, street.naturalHeight - seam, 0, floor, 1040, 680 - floor);
    if (!decor) {
        c.drawImage(street, 0, seam, street.naturalWidth, street.naturalHeight - seam, 0, 248, 1040, 480);
        wood(-5, 214, 1050, 33);
        const shadow = c.createLinearGradient(0, 247, 0, 306);
        shadow.addColorStop(0, '#431a0ed9');
        shadow.addColorStop(1, '#702b0d00');
        fill(0, 247, 1040, 60, shadow);
        for (const x of [21, 343, 700, 1018])
            bolt(x, 228);
        wood(-10, 655, 1060, 34);
    }
    else {
        for (const x of [44, 940]) {
            wood(x, 0, 56, 470);
            for (const y of [112, 411]) {
                wood(x - 4, y, 64, 26);
                bolt(x + 28, y + 13);
            }
        }
        wood(-5, 3, 1050, 50);
        wood(79, 122, 880, 33);
        for (const x of [108, 925])
            bolt(x, 138);
        wood(17, 534, 1006, 64);
        fill(0, 587, 1040, 93, '#402619');
    }
    if (!decor) {
        wood(-6, -10, 1052, 31);
        for (const x of [-8, 1015])
            wood(x, 0, 33, 196);
    }
    const vignette = c.createRadialGradient(520, 345, 113, 520, 341, 648);
    vignette.addColorStop(0, '#ffd17216');
    vignette.addColorStop(.58, '#c57d3812');
    vignette.addColorStop(1, '#32120aa6');
    fill(0, 0, 1040, 680, vignette);
}
function workshopSlot(item, selected, installed) {
    const [x, y, w, h] = placements[item.id];
    const state = !item.owned ? 'locked' : item.active ? 'active' : 'off';
    const symbol = item.requirement ? (item.reward ? '★' : '<svg width="1em" height="1em" viewBox="0 0 20 20" fill="none" stroke="currentColor" stroke-width="2.5"><rect x="4" y="9" width="12" height="9" rx="2" fill="currentColor"/><path d="M6 10V6a4 4 0 0 1 8 0v4"/></svg>') : !item.owned ? '+' : item.active ? '✓' : 'Ⅱ';
    const status = item.requirement || (!item.owned ? '¥' + item.cost : item.active ? ws('已装好', 'Installed') : ws('未启用', 'Off'));
    return `<button type="button" class="ws-slot ${installed ? 'ws-install' : ''}" id="ws-slot-${item.id}" data-slot="${item.id}" data-state="${state}"
  aria-pressed="${selected}" aria-label="${item.name} · ${status}" title="${item.name} · ${status}"
  style="left:${x / 10.4}%;top:${y / 6.8}%;width:${w / 10.4}%;height:${h / 6.8}%">
  ${upgradeArt(item.id)}<span class="ws-tag" aria-hidden="true"><b>${symbol}</b><span class="ws-tag-name">${item.label}</span><span class="ws-preview-label">${ws('预览', 'Preview')}</span></span>
  ${installed ? '<i></i><i></i><i></i><i></i>' : ''}
 </button>`;
}
function festivalMenu(g) {
    return '<div class="ws-themes" role="group" aria-label="' + ws('节日活动', 'Festivals') + '">' +
        ['spring', 'dragon', 'autumn'].map((f, i) => `<button data-festival="${f}" aria-pressed="${g.profile.festival === f}">${[ws('春节', 'Spring'), ws('端午', 'Dragon Boat'), ws('中秋', 'Mid-Autumn')][i]} <small>${Math.min(6, g.profile.events[f])}/6</small></button>`).join('') + '</div>';
}
function workshopDetails(g, room, item, justInstalled) {
    const { id, cost, active, owned, requirement, toggle } = item;
    const p = g.profile, decor = room === 'shop', fixed = owned && !toggle;
    const disabled = fixed || !!requirement || (!owned && p.wallet < cost);
    const action = owned ? active ? 'disable' : 'enable' : 'buy';
    const state = owned ? (id === 'shop' ? ws('已开店', 'Open') : active ? ws('已安装', 'Installed') : decor ? ws('已收起', 'Off') : ws('已关闭', 'Off')) : requirement ? ws('待解锁', 'Locked') : ws('升级预览', 'Preview');
    let button = owned ? fixed ? state : active ? decor ? ws('收起装饰', 'Put away') : ws('关闭设备', 'Turn off') : decor ? ws('摆上装饰', 'Display') : ws('开启设备', 'Turn on') :
        (id === 'shop' ? ws('开店', 'Open shop') : decor ? ws('装上', 'Install') : ws('升级', 'Upgrade')) + '  ¥' + cost;
    if (requirement)
        button = requirement;
    const missing = !owned && !requirement && p.wallet < cost;
    const hint = missing ? ws('还差 ¥', 'Need ¥') + (cost - p.wallet) + ws('', ' more') :
        justInstalled ? (id === 'shop' ? ws('小店开张！', 'Shop opened!') : ws('已装好！', 'Installed!')) :
            !owned && !requirement ? ws('买完还剩 ¥', 'After purchase ¥') + (p.wallet - cost) : decor ?
                ws('魅力 ', 'Charm ') + charm(p) + '  ·  ' + ws('耐心 +', 'Patience +') + Math.round((patienceMultiplier(p) - 1) * 100) + '%' :
                id === 'pan2' || id === 'pan3' ? ws('已有 ' + p.panCount + ' 口锅', p.panCount + ' / 3 pans') :
                    active ? ws('下次营业生效', 'Ready for next shift') : ws('随时可重新开启', 'Turn on anytime');
    const dose = id === 'meteredBrush' && owned && active ? `<label class="ws-dose">${ws('出酱量', 'Dose')}
   <select id="brush-dose">${[ws('薄酱', 'Light'), ws('标准', 'Regular'), ws('浓酱', 'Rich')].map((s, i) => `<option value="${i + 1}" ${p.brushSetting === i + 1 ? 'selected' : ''}>${s}</option>`).join('')}</select></label>` : '';
    const attr = id === 'pan2' || id === 'pan3' ? 'id="buy-pan"' : id === 'rotor' ? 'id="' + (owned ? 'rotor-switch' : 'buy-rotor') + '"' :
        id === 'warmer' ? 'data-action="warmer"' : id === 'flipper' ? 'id="flipper"' : decor ? 'data-item="' + id + '"' : 'data-kitchen="' + id + '"';
    return `<div class="ws-sample">${upgradeArt(id)}</div>
  <div class="ws-info" aria-live="polite" aria-atomic="true"><div class="ws-state">${state}${requirement && !item.reward ? ' · ¥' + cost : ''}</div>
  <h3>${item.name}</h3><p>${item.description}</p></div>
  <div class="ws-actions">${dose}
   ${id === 'rotor' ? '<button class="ws-secondary" data-trial>' + ws('免费试用', 'Free trial') + '</button>' : ''}
   ${decor && !owned ? '<button class="ws-secondary" data-preview aria-controls="ws-slot-' + id + '" aria-pressed="false">' + ws('预览效果', 'Preview') + '</button>' : ''}
   <span class="ws-hint" data-short="${missing}" role="status">${hint}</span>
   <button class="ws-confirm" data-confirm="${action}" data-target="${id}" ${attr} ${disabled ? 'disabled' : ''}>${button}</button>
  </div>`;
}
// The shop and the working stall use the same art. Only installed objects need a canvas image.
const fixtureImages = new Map();
function drawFixture(c, id, x, y, w, h) {
    const key = getLanguage() + id;
    let image = fixtureImages.get(key);
    if (!image) {
        const defs = workshopPaints().match(/<defs>.*<\/defs>/)[0];
        const svg = upgradeArt(id).replace('<svg ', '<svg xmlns="http://www.w3.org/2000/svg" width="480" height="300" preserveAspectRatio="none" ').replace('>', () => '>' + defs);
        image = new Image();
        image.src = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
        fixtureImages.set(key, image);
    }
    if (image.complete && image.naturalWidth)
        c.drawImage(image, x, y, w, h);
}











const portal = globalThis.stallPortal;
const shell = document.querySelector('#game-shell');
const phoneCanvas = document.querySelector('#portrait');
const tall = globalThis.matchMedia?.('(orientation: portrait)');
let portrait = false;
let pendingDiscard = null;
let discardDeadline = 0;

const canvas = document.querySelector('#game');
const languageButton = document.querySelector('#language');
const pauseButton = document.querySelector('#pause');
const soundButton = document.querySelector('#sound');
const help = document.querySelector('#accessible');
const titleKey = document.title, ariaKey = canvas.getAttribute('aria-label'), helpKey = help.textContent;
const scene = new Scene(canvas), sound = new Sound();
const loading = document.querySelector('#loading');
const saves = new ProfileStore(() => localStorage), profile = saves.profile;
let game = new Game(Math.random, profile), dragging = false, eggDragging = false, returnToYolk = false, foldDragging = false, activePointer = null, last = { x: 0, y: 0 }, saved = false;
let savedLanguage = null;
try {
    savedLanguage = localStorage.getItem('jianbing-legend:language');
    sound.muted = localStorage.getItem('jianbing-legend:muted') === 'true';
}
catch { }
setLanguage(initialLanguage(savedLanguage, globalThis.navigator?.language || 'zh'));
scene.tutorialDone = profile.tutorial;
let screen = 'home';
let lobbyBackdrop = '';
const element = (id) => document.querySelector('#' + id);
function streetCard(zh, summary) {
    const state = profile.story, card = element('street-card'), choice = element('street-choice');
    card.hidden = screen === 'service' || (summary && game.tutorial);
    if (card.hidden)
        return;
    element('street-day').textContent = state.step <= 5 ? bi('街坊五日', 'The neighborhood') + '  ' + state.step + '/5' : bi('自由经营', 'Free play');
    element('street-title').textContent = storyProgress(state, zh);
    const report = summary && game.story ? game.story.report(zh) : '';
    element('street-intro').textContent = [report, storyIntro(state, zh)].filter(Boolean).join(' ');
    choice.hidden = state.step !== 4 || state.served !== 0;
    for (const signature of ['egg', 'crisp']) {
        const button = element('special-' + signature);
        button.textContent = storySignature({ ...state, signature }, zh);
        button.setAttribute('aria-pressed', String(signature === state.signature));
    }
}
element('street-choice').addEventListener('click', e => {
    const signature = e.target.closest('button')?.dataset.signature;
    if (screen === 'service' || profile.story.step !== 4 || profile.story.served !== 0)
        return;
    if (signature !== 'egg' && signature !== 'crisp')
        return;
    profile.story.signature = signature;
    saveProgress();
    streetCard(getLanguage() === 'zh', screen === 'summary');
});
function toolbar() {
    const live = screen === 'service';
    saveNotice();
    shell.setAttribute('data-screen', screen);
    portrait = live && !!tall?.matches;
    phoneCanvas.hidden = !portrait;
    canvas.hidden = portrait;
    phoneCanvas.setAttribute('aria-label', t(ariaKey));
    if (!live || game.paused)
        sound.stopReview();
    element('lobby').hidden = live;
    const home = screen === 'home', summary = screen === 'summary', cn = getLanguage() === 'zh';
    const paused = live && game.paused;
    element('pause-menu').hidden = !paused;
    element('toolbar').hidden = !live || paused;
    element('pause-title').textContent = t('休息一下');
    element('pause-report').textContent = game.tutorial ? bi('练习不限时，可随时继续', 'Untimed practice') : bi('已出餐 ' + game.served + ' 份　今日收入 ¥' + game.money, game.served + ' served · ¥' + game.money + ' earned');
    element('resume-service').textContent = t('继续营业');
    element('end-day').hidden = !live || !game.paused || game.tutorial || game.ended;
    element('end-day').textContent = bi('提前收摊并结算', 'Close early and settle');
    element('pause-settings').hidden = !game.paused;
    element('pause-settings').textContent = bi('设置', 'Settings');
    element('leave-practice').hidden = !game.paused || !game.tutorial;
    element('leave-practice').textContent = bi('退出练习', 'Leave practice');
    const shownDay = summary && !game.tutorial ? Math.max(1, profile.days - 1) : profile.days;
    document.documentElement.lang = cn ? 'zh-CN' : 'en';
    document.title = t(titleKey);
    canvas.setAttribute('aria-label', t(ariaKey));
    help.textContent = t(helpKey);
    element('lobby-day').textContent = bi('第 ' + shownDay + ' 天', 'DAY ' + shownDay) + '   ·   ¥' + profile.wallet;
    element('lobby-title').textContent = home ? bi('煎饼摊传奇', 'Jianbing Legend') : summary ? (game.tutorial ? bi('练习完成', 'Practice complete') : bi('今日收摊', 'Stall closed')) : bi('我的摊位', 'My stall');
    const receipt = element('day-receipt'), goal = element('festival-goal');
    receipt.hidden = !summary || game.tutorial;
    goal.hidden = home || live || (summary && game.tutorial);
    if (summary) {
        element('lobby-summary').textContent = game.tutorial ? bi('手艺练好了，开摊吧！', 'Ready for your first shift!') : bi('今日收入 ¥', 'Earned ¥') + game.money;
        const rating = game.ratings.length ? game.satisfaction + '%' : '—';
        const fields = [
            [bi('出餐', 'Served'), game.served], [bi('满意度', 'Rating'), rating],
            [bi('完美出餐', 'Perfect'), game.cleanServed], [bi('离开', 'Left'), game.lost],
            [bi('最高连对', 'Best streak'), game.bestStreak], [bi('连单分', 'Combo pts'), game.bonusPoints],
        ];
        receipt.innerHTML = fields.map(([title, value]) => '<div>' + title + '<b>' + value + '</b></div>').join('');
    }
    else {
        element('lobby-summary').textContent = bi(profile.mode === 'classic' ? '普通模式' : '天津模式', profile.mode === 'classic' ? 'Classic recipes' : 'Tianjin recipes') + '   ·   ' + bi(profile.panCount + ' 口煎锅', profile.panCount + ' griddle' + (profile.panCount > 1 ? 's' : ''));
    }
    if (!goal.hidden) {
        const reward = decorations.find(item => item.id === profile.festival + '-reward');
        const name = cn ? reward.zh : reward.en, count = profile.events[profile.festival];
        goal.textContent = count < 6 ? bi(name + '　正确出餐 ' + count + '/6', name + ' · ' + count + '/6 correct') : bi(name + ' 已解锁', name + ' unlocked');
        if (screen === 'hub' && profile.recordStreak)
            goal.textContent += bi('　连对纪录 ' + profile.recordStreak, ' · Record ' + profile.recordStreak);
    }
    streetCard(cn, summary);
    element('open-day').textContent = home ? bi('开始营业', 'Open the stall') : bi('第 ' + profile.days + ' 天 · 开摊', 'Open day ' + profile.days);
    element('hub-open').hidden = !home;
    element('hub-open').textContent = bi('摊位经营', 'Manage stall');
    element('learn').hidden = !home;
    element('settings-open').hidden = !home;
    const homeButton = element('home-open'), homeLabel = bi('返回主菜单', 'Return to main menu');
    homeButton.hidden = home || live;
    homeButton.title = homeLabel;
    homeButton.setAttribute('aria-label', homeLabel);
    for (const id of ['equipment-open', 'shop-open', 'mode-open'])
        element(id).hidden = home;
    element('equipment-open').textContent = bi('设备商店', 'Equipment');
    element('shop-open').textContent = bi('装饰与经营', 'Decor & business');
    element('mode-open').textContent = bi('玩法模式', 'Recipe mode');
    element('learn').textContent = bi('新手练习', 'Practice');
    element('settings-open').textContent = bi('设置', 'Settings');
    element('settings-title').textContent = bi('设置', 'Settings');
    element('settings-close').textContent = bi('返回', 'Back');
    languageButton.textContent = bi('语言　中文 / English', 'Language　English / 中文');
    soundButton.textContent = bi('游戏音效　', 'Game sound　') + (sound.muted ? bi('关', 'Off') : bi('开', 'On'));
    soundButton.setAttribute('aria-pressed', String(!sound.muted));
    element('pans').setAttribute('aria-label', bi('煎锅', 'Griddles'));
    pauseButton.textContent = game.paused ? '▶' : 'Ⅱ';
    pauseButton.setAttribute('aria-label', t(game.paused ? '继续营业' : '暂停'));
    renderPanControls();
}
let panControlState = '';
function renderPanControls() {
    const live = screen === 'service' && !game.tutorial && !game.paused;
    element('pans').hidden = !live || game.pans.length < 2;
    if (!live || game.pans.length < 2) {
        panControlState = '';
        return;
    }
    const cn = getLanguage() === 'zh';
    const labels = { empty: ['空锅', 'Empty'], batter: ['摊糊', 'Batter'], egg: ['鸡蛋', 'Egg'], flipped: ['加料', 'Fill'], folding: ['折饼', 'Fold'], folded: ['待装袋', 'Pack'], bagged: ['待交餐', 'Serve'] };
    const markup = game.pans.map((p, i) => {
        const warning = p.stage !== 'empty' && p.stage !== 'bagged' && p.heat >= p.scorchAt - 8;
        const state = warning ? (p.doneness === 'ready' ? bi('快焦了', 'Hot') : p.doneness === 'charred' ? bi('糊透', 'Burnt') : bi('焦边', 'Scorched')) : labels[p.stage][cn ? 0 : 1];
        const name = (cn ? '锅' : 'Pan ') + (i + 1);
        const short = state === 'Scorched' ? 'Scorch' : state;
        return `<button aria-label="${name} · ${state}" data-pan="${i}" data-hot="${warning}" aria-pressed="${game.activePan === i}"><span>${name}</span><span>${short}</span></button>`;
    }).join('');
    if (markup !== panControlState) {
        element('pans').innerHTML = markup;
        panControlState = markup;
    }
}
const equipmentDialog = document.querySelector('#equipment-dialog');
let benchGame = null, benchScene = null, benchPaused = false, benchPointer = null, benchLast = { x: 0, y: 0 };
const shopDialog = document.querySelector('#shop-dialog');
function saveNotice() {
    const messages = {
        ok: '',
        restored: bi('已从本机备份恢复进度', 'Progress recovered from a local backup'),
        unavailable: t('浏览器无法保存，进度仅在本次打开期间保留'),
        invalid: bi('存档损坏，已保留原档。本次进度不会保存', 'Save unreadable. Original kept. This session will not save.'),
        newer: bi('存档来自更新版本，已停止写入。请刷新游戏', 'Newer save found. Reload before continuing.'),
        changed: bi('其他窗口已更新存档。请刷新以继续保存', 'Progress changed in another tab. Reload to resume saving.'),
        'no-backup': bi('进度已保存，本机备份空间不足', 'Progress saved. Local backup unavailable.')
    };
    element('save-status').textContent = messages[saves.status];
}
function saveProgress() { const saved = saves.save(); saveNotice(); return saved; }
function stopGesture() { scene.dragging = false; dragging = false; eggDragging = false; returnToYolk = false; foldDragging = false; game.cooking.releaseFold(); game.cooking.releaseEgg(); activePointer = null; game.cooking.endStroke(); }
function begin(tutorial = false) {
    if ((screen === 'service' && (!game.tutorial || tutorial)) || portal?.blocked)
        return;
    screen = 'service';
    pendingDiscard = null;
    stopGesture();
    game = tutorial ? new Game(Math.random, profile, true) : Game.openStall(profile);
    game.started = true;
    game.newCustomer();
    saved = false;
    scene.effects = [];
    scene.flipAge = 1;
    scene.toastAge = 0;
    scene.touchAge = 0;
    scene.refillPrevious = 0;
    scene.refillFlash = 0;
    scene.pointer = { x: -100, y: -100 };
    scene.arrivals.clear();
    scene.previousCustomers = [];
    scene.tutorialDone = profile.tutorial && !tutorial;
    scene.departures = [];
    previous = performance.now();
    sound.start();
    toolbar();
    drawService(0);
    portal?.start();
}
const bi = (zh, en) => getLanguage() === 'zh' ? zh : en;
const modeDialog = document.querySelector('#mode-dialog');
const settings = document.querySelector('#settings-dialog');
function modeOptions() {
    element('mode-title').textContent = bi('玩法模式', 'Recipe mode');
    element('mode-close').textContent = bi('返回', 'Back');
    element('mode-options').innerHTML = ['classic', 'tianjin'].map(m => `<button data-mode="${m}" aria-pressed="${profile.mode === m}">${m === 'classic' ? bi('普通模式 · 全部配料', 'Classic · All ingredients') : bi('天津模式 · 果子、果篦儿与传统小料', 'Tianjin · Youtiao, guobier and traditional toppings')}</button>`).join('');
}
element('mode-open').addEventListener('click', () => { if (screen === 'service')
    return; modeOptions(); modeDialog.showModal(); });
element('mode-options').addEventListener('click', e => { const m = e.target.closest('button')?.dataset.mode; if (screen !== 'service' && (m === 'classic' || m === 'tianjin')) {
    game.switchMode(m);
    saveProgress();
    modeOptions();
    toolbar();
} });
element('mode-close').addEventListener('click', () => modeDialog.close());
element('settings-open').addEventListener('click', () => settings.showModal());
element('end-day').addEventListener('click', () => { if (screen === 'service' && game.closeDay()) {
    stopGesture();
    toolbar();
} });
element('pause-settings').addEventListener('click', () => { if (game.paused)
    settings.showModal(); });
element('leave-practice').addEventListener('click', () => { if (!game.paused || !game.tutorial)
    return; stopGesture(); game = new Game(Math.random, profile); screen = 'hub'; toolbar(); });
element('settings-close').addEventListener('click', () => settings.close());
element('hub-open').addEventListener('click', () => { screen = 'hub'; toolbar(); });
element('home-open').addEventListener('click', () => { screen = 'home'; toolbar(); });
let breakOffered = false;
element('open-day').addEventListener('click', async () => {
    if (portal?.blocked || screen === 'service')
        return;
    // Let the player read their receipt. A timer or an early close never calls the ad API.
    if (portal && screen === 'summary' && !game.tutorial && !game.closedEarly && game.money > 0 && !breakOffered) {
        breakOffered = true;
        await portal.betweenDays();
    }
    begin(false);
});
element('retry').addEventListener('click', () => location.reload());
tall?.addEventListener('change', () => { stopGesture(); toolbar(); if (screen === 'service')
    drawService(0); });
function pauseService(paused) {
    if (screen !== 'service' || game.ended || game.paused === paused)
        return;
    game.paused = paused;
    pendingDiscard = null;
    stopGesture();
    toolbar();
    if (paused) {
        sound.activity(false);
        sound.motorActivity(false);
    }
    else
        previous = performance.now();
    element(paused ? 'resume-service' : 'pause').focus({ preventScroll: true });
}
element('resume-service').addEventListener('click', () => pauseService(false));
element('pans').addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button || activePointer !== null)
        return;
    if (game.switchPan(Number(button.dataset.pan))) {
        stopGesture();
        pendingDiscard = null;
        scene.toastAge = 0;
        scene.touchAge = 0;
        drawService(0);
        renderPanControls();
    }
});
let room = 'equipment';
let selected = 'warmer';
const roomDialog = () => room === 'equipment' ? equipmentDialog : shopDialog;
function resetTrial() {
    benchGame = null;
    benchScene = null;
    benchPaused = false;
    benchPointer = null;
}
function leaveRoom() {
    resetTrial();
    const dialog = roomDialog();
    if (dialog.open)
        dialog.close();
    element(room + '-body').replaceChildren();
    dialog.querySelector('nav')?.remove();
}
function openRoom(next) {
    if (screen === 'service' || !equipmentPreparation(game) || portal?.blocked)
        return;
    stopGesture();
    if (roomDialog().open)
        leaveRoom();
    room = next;
    const list = upgradeItems(game, room);
    selected = (list.find(v => !v.owned && !v.requirement && v.cost <= profile.wallet) ||
        list.filter(v => !v.owned && !v.requirement).sort((a, b) => a.cost - b.cost)[0] || list[0]).id;
    renderRoom();
    roomDialog().showModal();
}
function renderRoom(installed) {
    const isKitchen = room === 'equipment', dialog = roomDialog(), back = element(room + '-close');
    dialog.classList.add('stall-room');
    element(room + '-title').textContent = isKitchen ? bi('厨具升级', 'Equipment') : bi('装饰与经营', 'Decor & business');
    back.setAttribute('aria-label', bi('返回经营中心', 'Back to management'));
    back.innerHTML = '<svg aria-hidden="true" width="23" height="23" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.6" stroke-linecap="round" stroke-linejoin="round"><path d="M20 12H4m7-7-7 7 7 7"/></svg>';
    let nav = dialog.querySelector('nav');
    if (!nav) {
        nav = document.createElement('nav');
        back.after(nav);
    }
    nav.innerHTML = `<button data-room="equipment" aria-pressed="${isKitchen}">${bi('厨具升级', 'Equipment')}</button>
  <button data-room="shop" aria-pressed="${!isKitchen}">${bi('装饰与经营', 'Decor')}</button>
  <span class="ws-wallet" aria-label="${bi('钱包', 'Wallet')} ¥${profile.wallet}"><b>¥</b>${profile.wallet}</span>`;
    const items = upgradeItems(game, room);
    if (!items.some(item => item.id === selected))
        selected = items[0].id;
    element(room + '-body').innerHTML = workshopPaints() + `<div class="ws-layout">
  <div class="ws-stage" role="group" aria-label="${bi('点实物查看升级', 'Select an item to see upgrades')}">
   <canvas width="1040" height="680" aria-hidden="true"></canvas>
   ${items.map(v => workshopSlot(v, v.id === selected, v.id === installed)).join('')}
   ${isKitchen ? '' : festivalMenu(game)}
  </div>
  <aside class="ws-note"></aside>
 </div>`;
    paintRoom(dialog.querySelector('.ws-stage canvas'), scene.background, room);
    selectUpgrade(selected, !!installed);
}
function selectUpgrade(id, installed = false) {
    const item = upgradeItems(game, room).find(v => v.id === id);
    if (!item)
        return;
    selected = id;
    const dialog = roomDialog();
    dialog.querySelectorAll('[data-slot]').forEach(slot => {
        slot.setAttribute('aria-pressed', String(slot.dataset.slot === id));
        slot.classList.remove('ws-preview');
    });
    dialog.querySelector('.ws-note').innerHTML = workshopDetails(game, room, item, installed);
    showSaveWarning();
}
function showSaveWarning() {
    if (saves.status === 'ok' || saves.status === 'restored')
        return;
    const hint = roomDialog().querySelector('.ws-hint');
    if (hint) {
        hint.dataset.short = 'true';
        hint.textContent = element('save-status').textContent;
    }
}
function returnToTools() {
    resetTrial();
    renderRoom();
    equipmentDialog.querySelector('[data-trial]')?.focus({ preventScroll: true });
}
function roomClick(e) {
    const btn = e.target.closest('button');
    if (!btn || btn.disabled || !roomDialog().open || !roomDialog().contains(btn) || portal?.blocked || screen === 'service')
        return;
    const d = btn.dataset;
    if (btn.id === room + '-close') {
        leaveRoom();
        toolbar();
        element(room + '-open').focus();
        return;
    }
    if (d.room) {
        if (room !== d.room)
            openRoom(d.room);
        else if (benchGame)
            returnToTools();
        return;
    }
    if (d.slot) {
        selectUpgrade(d.slot);
        return;
    }
    if (d.festival && ['spring', 'dragon', 'autumn'].includes(d.festival)) {
        if (profile.festival === d.festival)
            return;
        profile.festival = d.festival;
        selected = profile.festival;
        saveProgress();
        toolbar();
        renderRoom();
        roomDialog().querySelector('[data-festival="' + d.festival + '"]')?.focus();
        return;
    }
    if (d.preview !== undefined) {
        const slot = roomDialog().querySelector('[data-slot="' + selected + '"]');
        const on = slot.classList.toggle('ws-preview');
        btn.setAttribute('aria-pressed', String(on));
        btn.textContent = on ? bi('结束预览', 'End preview') : bi('预览效果', 'Preview');
        return;
    }
    if (d.trial !== undefined) {
        renderTrial();
        return;
    }
    if (d.return !== undefined) {
        returnToTools();
        return;
    }
    if (d.confirm && d.target === selected) {
        const buy = d.confirm === 'buy';
        if (!applyUpgrade(game, room, selected, d.confirm))
            return;
        saveProgress();
        toolbar();
        sound.start();
        sound.play(buy ? 'coin' : 'fold');
        renderRoom(buy ? selected : undefined);
        // A double tap on Buy must not also press Turn off in the same spot.
        const off = buy && roomDialog().querySelector('[data-confirm="disable"]:enabled');
        if (off) {
            off.disabled = true;
            setTimeout(() => { if (off.isConnected)
                off.disabled = false; }, 360);
        }
        roomDialog().querySelector('[data-slot="' + selected + '"]')?.focus({ preventScroll: true });
    }
}
for (const [id, dialog] of [['equipment', equipmentDialog], ['shop', shopDialog]]) {
    element(id + '-open').addEventListener('click', () => openRoom(id));
    dialog.addEventListener('click', roomClick);
    dialog.addEventListener('cancel', e => {
        e.preventDefault();
        if (benchGame)
            returnToTools();
        else {
            leaveRoom();
            toolbar();
            element(room + '-open').focus();
        }
    });
}
equipmentDialog.addEventListener('change', e => {
    const select = e.target;
    if (select.id === 'brush-dose' && selected === 'meteredBrush' && setBrushDose(game, Number(select.value))) {
        saveProgress();
        showSaveWarning();
    }
});
function benchReset() { if (!benchGame)
    return; benchGame.cooking = new Cooking(); benchGame.inventory.stock.batter = 8; benchGame.addFood('batter'); benchPaused = false; benchPointer = null; if (benchScene)
    benchScene.dragging = false; }
function renderTrial() {
    if (!benchGame) {
        benchGame = new Game(() => .5, { ...profile, owned: [...profile.owned], equipped: [...profile.equipped], events: { ...profile.events }, rotorOwned: true, rotorOn: true });
        benchGame.started = true;
        benchReset();
    }
    benchPointer = null;
    benchGame.cooking.endStroke();
    const auto = benchGame.profile.rotorOn;
    if (benchScene) {
        benchScene.dragging = false;
        element('bench-auto').setAttribute('aria-pressed', String(auto));
        element('bench-manual').setAttribute('aria-pressed', String(!auto));
        element('bench-pause').textContent = benchPaused ? bi('继续试用', 'Resume trial') : bi('暂停试用', 'Pause trial');
        updateBenchStatus();
        benchScene.drawWorkshop(benchGame, 0);
        return;
    }
    element('equipment-body').innerHTML = `<div class="ws-trial">
 <button data-return>‹ ${bi('返回厨具', 'Back to tools')}</button>
 <canvas id="equipment-preview" width="1280" height="720" aria-label="${bi('旋转刮板免费试用台', 'Free rotating-spreader trial')}"></canvas>
 <div class="bench-controls" role="group" aria-label="${bi('选择试用方式', 'Choose trial method')}"><button id="bench-auto" aria-pressed="${auto}">${bi('自动试用', 'Try automatic')}</button><button id="bench-manual" aria-pressed="${!auto}">${bi('手动试用', 'Try manual')}</button><button id="bench-pour">${bi('倒面糊重试', 'Pour and retry')}</button><button id="bench-pause">${benchPaused ? bi('继续试用', 'Resume trial') : bi('暂停试用', 'Pause trial')}</button></div><p id="bench-status" role="status"></p></div>`;
    const el = document.querySelector('#equipment-preview');
    benchScene = new Scene(el, scene);
    const point = (e) => { const r = el.getBoundingClientRect(); return trialPoint((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height); };
    el.addEventListener('pointerdown', e => { if (!benchGame || !benchScene || benchPaused || benchGame.profile.rotorOn || benchPointer !== null)
        return; const p = point(e); if (!insideGriddle(p.x, p.y))
        return; benchGame.cooking.endStroke(); benchPointer = e.pointerId; benchLast = p; benchScene.dragging = true; benchScene.pointer = p; el.setPointerCapture(e.pointerId); });
    el.addEventListener('pointermove', e => { if (!benchGame || !benchScene || benchPaused || benchPointer !== e.pointerId)
        return; const p = point(e); benchScene.pointer = p; benchGame.cooking.drag(p.x, p.y, Math.hypot(p.x - benchLast.x, p.y - benchLast.y)); benchLast = p; });
    const release = (e) => { if (benchPointer === null || benchPointer === e.pointerId) {
        benchPointer = null;
        benchGame?.cooking.endStroke();
        if (benchScene)
            benchScene.dragging = false;
    } };
    for (const name of ['pointerup', 'pointercancel', 'lostpointercapture'])
        el.addEventListener(name, release);
    const select = (auto) => { if (!benchGame)
        return; benchGame.profile.rotorOn = auto; benchReset(); renderTrial(); };
    document.querySelector('#bench-auto').addEventListener('click', () => select(true));
    document.querySelector('#bench-manual').addEventListener('click', () => select(false));
    document.querySelector('#bench-pour').addEventListener('click', () => { benchReset(); renderTrial(); });
    document.querySelector('#bench-pause').addEventListener('click', () => { benchPaused = !benchPaused; renderTrial(); });
    updateBenchStatus();
    benchScene.drawWorkshop(benchGame, 0);
    equipmentDialog.querySelector('[data-return]')?.focus({ preventScroll: true });
}
function updateBenchStatus() { if (!benchGame)
    return; const message = benchPaused ? bi('试用已暂停，面糊与设备保持当前位置', 'Trial paused: batter and machine stay in place') : benchGame.cooking.stage === 'egg' ? bi('摊好了！可以换一种方式比较，或倒面糊重试。', 'Batter spread! Compare the other method, or pour again.') : benchGame.profile.rotorOn ? bi('正在自动摊糊，等待刮板绕完一圈', 'Spreading automatically; let the blade complete its circle') : bi('按住试用铁板绕圈摊开面糊', 'Hold and circle the trial griddle to spread the batter'); const status = document.querySelector('#bench-status'); if (status && status.textContent !== message)
    status.textContent = message; }
document.querySelector('#learn').addEventListener('click', () => { if (screen !== 'service')
    begin(true); });
toolbar();
languageButton.addEventListener('click', () => { setLanguage(getLanguage() === 'zh' ? 'en' : 'zh'); toolbar(); try {
    localStorage.setItem('jianbing-legend:language', getLanguage());
}
catch { } });
pauseButton.addEventListener('click', () => pauseService(true));
let mutedByPlayer = sound.muted;
soundButton.addEventListener('click', () => { mutedByPlayer = !mutedByPlayer; sound.muted = mutedByPlayer; if (!sound.muted)
    sound.start(); toolbar(); try {
    localStorage.setItem('jianbing-legend:muted', String(sound.muted));
}
catch { } });
function position(e) {
    const r = (portrait ? phoneCanvas : canvas).getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    return portrait ? portraitPoint(game, x * 720, y * 1360) : { x: x * 1280, y: y * 720 };
}
function onPress(e) {
    if (e.button !== 0 || portal?.blocked || !e.isPrimary)
        return;
    if (activePointer !== null || screen !== 'service')
        return;
    const p = position(e);
    last = p;
    scene.pointer = p;
    const hit = [...scene.hits].reverse().find(h => p.x >= h.x && p.x < h.x + h.w && p.y >= h.y && p.y < h.y + h.h);
    if (!game.started || game.ended || game.paused)
        return;
    if (hit?.id !== 'discard')
        pendingDiscard = null;
    if (hit?.id === 'skip' && game.tutorial) {
        begin(false);
        return;
    }
    sound.start();
    if (game.cooking.heldEgg && (insideGriddle(p.x, p.y) || game.cooking.heldEgg.phase === 'cracked' && Math.abs(p.x - game.cooking.heldEgg.x) <= 85 && Math.abs(p.y - (game.cooking.heldEgg.y - 20)) <= 65)) {
        const held = game.cooking.heldEgg, focus = held.phase === 'held' ? 'egg:crack' : 'egg:open';
        if (!tutorialAllows(game, focus))
            return;
        if (game.cooking.beginEgg(p.x, p.y)) {
            if (focus === 'egg:crack') {
                scene.crackEgg(game.cooking);
                sound.play('egg');
            }
            game.message = '按住蛋壳，向左或右拉开';
            scene.notify(game.message);
            eggDragging = true;
            activePointer = e.pointerId;
            e.currentTarget.setPointerCapture(e.pointerId);
        }
        else
            scene.notify(held.phase === 'held' ? '点饼面中央敲蛋，边缘容易滑落' : '按住蛋壳，向左或右拉开');
        return;
    }
    if (hit?.id === 'fold:edge' && tutorialAllows(game, 'fold:edge')) {
        if (game.cooking.beginFold(p.x, p.y)) {
            foldDragging = true;
            activePointer = e.pointerId;
            e.currentTarget.setPointerCapture(e.pointerId);
        }
        else
            scene.notify('按住饼的下沿，向上拖拢');
        return;
    }
    let effect = '', success = true;
    if (hit) {
        const id = hit.id;
        if (!tutorialAllows(game, id)) {
            scene.notify('请先完成箭头指向的步骤');
            return;
        }
        if (id.startsWith('food:')) {
            const food = id.slice(5), before = game.inventory.stock[food], held = game.cooking.heldEgg;
            game.message = game.addFood(food);
            success = food === 'egg' ? held !== game.cooking.heldEgg : game.inventory.stock[food] < before;
            effect = success && food !== 'egg' ? id : '';
            scene.touchFocus = id;
            scene.touchAge = 1.5;
        }
        else if (id.startsWith('customer:')) {
            const oldPan = game.activePan;
            if (!game.selectCustomer(Number(id.split(':')[1])))
                return;
            if (oldPan !== game.activePan) {
                scene.toastAge = 0;
                scene.touchAge = 0;
                drawService(0);
                renderPanControls();
                return;
            }
            if (game.cooking.stage === 'bagged') {
                success = game.serve();
                const review = game.reaction;
                if (review && (review.taste.salty || review.taste.doneness !== 'ready'))
                    sound.speakReview(customerComment(review.customer, review.actual, review.taste), getLanguage());
                effect = success ? 'serve' : '';
                sound.play(success ? 'coin' : 'error');
                if (success && game.tutorial) {
                    game.ended = true;
                    scene.tutorialDone = true;
                    toolbar();
                }
                saveProgress();
            }
            else
                game.message = '已接单，请看铁板上方的完整订单';
        }
        else if (id === 'boss') {
            success = game.inventory.request();
            game.message = success ? (game.inventory.refillSeconds === 3 ? bi('老板：推车来了，三秒补齐！', 'Supply cart coming. Three seconds!') : '老板：来了来了，五秒补齐！') : '老板：库存还满着，或正在路上！';
            if (success)
                sound.play('fold');
        }
        else if (id === 'flip') {
            const requiresAnother = game.needsEgg;
            if (game.cooking.stage === 'egg' && game.cooking.eggSpread >= 1 && requiresAnother) {
                scene.notify('至少还要一颗蛋，按订单补齐再翻面');
                sound.play('error');
                return;
            }
            success = game.cooking.flip(game.target?.recipe.egg);
            game.message = success && !game.tutorial ? '翻面完成，开始刷酱加配料' : nextAction(game).detail;
            effect = success ? id : '';
        }
        else if (id === 'fold') {
            const undo = ['folding', 'folded'].includes(game.cooking.stage);
            success = undo ? game.cooking.undoFold() : game.cooking.fold();
            game.message = success ? (undo ? '已展开，可以重新折饼' : '按住饼的下沿，向上拖拢') : nextAction(game).detail;
        }
        else if (id === 'bag') {
            success = game.cooking.bag();
            effect = success ? 'bag' : '';
            game.message = success ? '装袋完成，点击顾客交餐' : game.cooking.stage === 'folded' ? '饼边还在合拢，马上就能装袋' : '先把饼折好再装袋';
        }
        else if (id === 'discard') {
            if (game.cooking.stage === 'empty') {
                scene.notify('这口锅还空着');
                return;
            }
            if (pendingDiscard !== game.cooking || performance.now() > discardDeadline) {
                pendingDiscard = game.cooking;
                discardDeadline = performance.now() + 2000;
                scene.notify('再点一次丢弃这张饼');
                scene.toastAge = 2;
                return;
            }
            pendingDiscard = null;
            stopGesture();
            game.cooking = game.newPan();
            game.message = '清空铁板，已用食材不会退回';
        }
        else if (id === 'slap') {
            success = game.slap();
            if (success)
                sound.play('slap');
        }
        else if (id === 'scrape')
            game.message = nextAction(game).detail;
        else if (id.startsWith('order:')) {
            scene.touchFocus = id;
            scene.touchAge = 2;
            return;
        }
        if (!id.startsWith('order:')) {
            scene.notify(game.message, effect, game);
            if (success && effect && effect !== 'serve')
                scene.toastAge = .78;
            if (!effect && (id.startsWith('food:') || ['scrape', 'flip', 'fold', 'bag', 'discard'].includes(id))) {
                scene.touchFocus = id;
                scene.touchAge = 1.5;
            }
            if (!success)
                sound.play('error');
            else if (id.startsWith('food:') && id !== 'food:egg')
                sound.play(id === 'food:crisp' ? 'crisp' : id === 'food:batter' || id === 'food:sweet' || id === 'food:chili' ? 'pour' : 'sprinkle');
            else if (id === 'flip' || id === 'bag')
                sound.play(id);
        }
    }
    if (!game.cooking.heldEgg && game.cooking.stage !== 'folding' && insideGriddle(p.x, p.y) && tutorialAllows(game, 'scrape')) {
        game.cooking.endStroke();
        game.cooking.beginBrush(p.x, p.y);
        dragging = true;
        activePointer = e.pointerId;
        e.currentTarget.setPointerCapture(e.pointerId);
    }
}
function moveGesture(e) {
    if (portal?.blocked || screen !== 'service' || game.paused)
        return;
    if (activePointer !== null && activePointer !== e.pointerId)
        return;
    const p = position(e), pan = game.cooking, canCook = game.started && !game.ended;
    scene.pointer = p;
    if (foldDragging && canCook && pan.pullFold(p.x, p.y)) {
        foldDragging = false;
        game.message = '折好了，装进纸袋吧';
        scene.notify(game.message);
        sound.play('fold');
    }
    if (eggDragging && canCook) {
        const eggPull = p.x - (pan.eggGrabX ?? p.x);
        if (pan.pullEgg(p.x, p.y, game.inventory)) {
            eggDragging = false;
            returnToYolk = true;
            scene.dropEgg(pan, eggPull);
            game.message = '鸡蛋落到饼上了，从蛋黄开始摊匀';
            scene.notify(game.message);
            sound.play('eggDrop');
        }
    }
    else if (returnToYolk && canCook) {
        // Opening the shell is a separate movement. Only pick up the yolk on
        // the way back, and never connect the pull to the first coating stroke.
        const yolk = pan.eggLayers[pan.eggLayers.length - 1];
        if (yolk && Math.hypot(p.x - yolk.x, (p.y - yolk.y) * 2.2) < 38 && tutorialAllows(game, 'scrape')) {
            returnToYolk = false;
            dragging = true;
            pan.beginBrush(p.x, p.y);
        }
    }
    else if (dragging && canCook) {
        if (insideGriddle(p.x, p.y))
            pan.drag(p.x, p.y, Math.min(65, Math.hypot(p.x - last.x, p.y - last.y)));
        else
            pan.endStroke();
    }
    if (dragging)
        scene.toolAngle += ((Math.max(-.5, Math.min(.5, (p.x - last.x) * .04))) - scene.toolAngle) * .25;
    last = p;
    (portrait ? phoneCanvas : canvas).style.cursor = scene.hits.some(h => p.x >= h.x && p.x < h.x + h.w && p.y >= h.y && p.y < h.y + h.h) ? 'pointer' : insideGriddle(p.x, p.y) ? 'crosshair' : 'default';
}
for (const surface of [canvas, phoneCanvas]) {
    surface.addEventListener('pointerdown', onPress);
    surface.addEventListener('pointermove', e => {
        const samples = activePointer === e.pointerId ? e.getCoalescedEvents?.() : undefined;
        if (samples?.length) {
            for (const sample of samples)
                moveGesture(sample);
        }
        else
            moveGesture(e);
    });
    surface.addEventListener('pointerup', e => {
        if (activePointer !== e.pointerId)
            return;
        const p = position(e);
        if (p.x !== last.x || p.y !== last.y)
            moveGesture(e);
        stopGesture();
    });
    surface.addEventListener('pointerleave', () => { if (activePointer === null)
        scene.pointer = { x: -100, y: -100 }; });
    for (const type of ['pointercancel', 'lostpointercapture']) {
        surface.addEventListener(type, e => { if (activePointer === e.pointerId)
            stopGesture(); });
    }
}
document.addEventListener('keydown', e => {
    if (e.key === 'Escape' && !e.repeat && !portal?.blocked && !settings.open && !modeDialog.open && !shopDialog.open && !equipmentDialog.open)
        pauseService(!game.paused);
});
function silence() {
    stopGesture();
    sound.stopReview();
    sound.activity(false);
    sound.motorActivity(false);
    if (benchGame) {
        benchGame.cooking.endStroke();
        benchPointer = null;
        if (benchScene)
            benchScene.dragging = false;
    }
}
document.addEventListener('visibilitychange', () => {
    if (!document.hidden) {
        previous = performance.now();
        sound.muted = !!portal?.blocked || mutedByPlayer;
        return;
    }
    silence();
    sound.muted = true;
    if (equipmentDialog.open && benchGame) {
        benchPaused = true;
        renderTrial();
    }
    if (!portal?.blocked)
        pauseService(true);
});
if (portal) {
    portal.onBlock = blocked => {
        if (blocked)
            silence();
        document.body.inert = blocked;
        sound.muted = document.hidden || blocked || mutedByPlayer;
        previous = performance.now();
    };
}
function drawService(dt) {
    scene.dragging = dragging;
    scene.muted = sound.muted;
    scene.draw(game, dt, portrait);
    if (portrait)
        drawPortrait(phoneCanvas, scene, game);
}
function settle() {
    saved = true;
    screen = 'summary';
    stopGesture();
    silence();
    if (!game.tutorial) {
        game.story?.settle();
        profile.days++;
        const stored = saveProgress();
        const receipt = { version: 2, money: game.money, served: game.served, satisfaction: game.satisfaction, bonusPoints: game.bonusPoints, bestStreak: game.bestStreak, perfect: game.cleanServed, date: new Date().toISOString() };
        if (stored)
            try {
                localStorage.setItem('jianbing-legend:last-day', JSON.stringify(receipt));
            }
            catch { }
    }
    toolbar();
    breakOffered = false;
}
let previous = performance.now();
function frame(now) {
    const dt = Math.min(.1, Math.max(0, (now - previous) / 1000));
    previous = now;
    if (!document.hidden && !portal?.blocked) {
        const trying = equipmentDialog.open && benchGame && benchScene;
        if (trying && benchGame && benchScene && !benchPaused) {
            tickRotor(benchGame, dt);
            if (benchGame.cooking.stage === 'batter')
                benchGame.cooking.tick(dt);
            benchScene.drawWorkshop(benchGame, dt);
            updateBenchStatus();
        }
        if (screen === 'service') {
            if (game.ended && !saved)
                settle();
            else if (!game.paused) {
                const wasRefilling = game.inventory.refill > 0;
                const wasSpreadingEgg = game.cooking.stage === 'egg', wasBlocked = game.theft?.slapped;
                game.tick(dt);
                if (wasSpreadingEgg && game.cooking.stage === 'flipped') {
                    stopGesture();
                    sound.play('flip');
                    scene.notify('自动翻面完成', 'flip', game);
                    scene.toastAge = .72;
                    scene.touchAge = 0;
                }
                if (!wasBlocked && game.swatterActive && game.theft?.slapped)
                    sound.play('slap');
                if (wasRefilling && !game.inventory.refill)
                    sound.play('sprinkle');
                if (game.ended && !saved)
                    settle();
                else {
                    sound.tick(dt, !['empty', 'bagged', 'folded'].includes(game.cooking.stage), dragging, game.cooking.stage === 'flipped');
                    lobbyBackdrop = '';
                    drawService(dt);
                    renderPanControls();
                }
            }
        }
        sound.motorActivity(trying && benchGame ? (!benchPaused && rotorWorking(benchGame)) : screen === 'service' && !game.paused && rotorWorking(game));
        if (screen !== 'service' && lobbyBackdrop !== screen) {
            scene.drawLobby(screen === 'summary');
            lobbyBackdrop = screen;
        }
        if (!loading.hidden)
            loading.hidden = true;
    }
    requestAnimationFrame(frame);
}
const artwork = [scene.background, scene.neighbors, scene.kitchen, scene.foodAtlas, scene.hands, scene.market, scene.trayFood];
const loadingBar = document.querySelector('#loading-progress');
const loadingPercent = document.querySelector('#loading-percent');
const loadingStatus = document.querySelector('#loading-status');
function showLoadingProgress(value) {
    portal?.progress(value);
    loadingBar.value = value;
    loadingPercent.textContent = value + '%';
}
let decoded = 0;
loadingStatus.textContent = bi('正在摆好摊位…', 'Setting up the stall…');
showLoadingProgress(90);
Promise.all(artwork.map(async (image) => {
    await image.decode();
    showLoadingProgress(90 + Math.round(++decoded * 10 / artwork.length));
})).then(async () => {
    if (portal) {
        await portal.ready();
        portal.onBlock?.(portal.blocked);
    }
    previous = performance.now();
    requestAnimationFrame(frame);
}, () => { loadingStatus.textContent = bi('美术加载失败', 'Artwork could not load'); element('retry').textContent = bi('重新加载', 'Retry'); element('retry').hidden = false; });
})(document.currentScript.stallArt);