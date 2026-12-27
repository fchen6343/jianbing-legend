document.head.insertAdjacentHTML('beforeend',"<style data-play>\n#management{position:absolute;right:1.6%;top:13%;display:flex;gap:6px;flex-wrap:wrap;justify-content:flex-end;max-width:23%}#management button,dialog button{font:600 13px system-ui;background:#805239;color:#fff5dd;border:1px solid #c59d6d;border-radius:8px;padding:9px 12px;cursor:pointer}#management button{font-size:clamp(9px,1vw,13px);padding:6px 9px}button:disabled{opacity:.45;cursor:default}dialog{width:min(920px,94vw);max-height:90vh;overflow:auto;border:1px solid #d6b788;border-radius:20px;padding:25px;background:#fff5df;color:#563c2b;box-shadow:0 15px 100px #0008}dialog::backdrop{background:#21190edb}dialog h2{margin:0}dialog p{line-height:1.5;font-size:13px}dialog header{display:flex;align-items:center;justify-content:space-between;gap:12px;position:sticky;top:-25px;padding:12px 0;background:#fff5df;z-index:1}button[aria-pressed=true]{background:#b95d38!important}#save-status{position:fixed;bottom:0;background:#6d312b;color:white;font-size:12px;margin:0}@media(max-width:600px){dialog{padding:15px}dialog header{top:-15px}}\nbutton{touch-action:manipulation}dialog button{min-height:44px}#management button{min-height:32px}#equipment-preview{width:100%;height:auto;aspect-ratio:16/9;border-radius:14px;touch-action:none}.bench-controls{display:flex;gap:10px;flex-wrap:wrap;align-items:center}.bench-controls{margin-top:12px}#bench-status{min-height:20px;font-weight:600;color:#4d7444}#management button[hidden]{display:none}#game-shell{container-type:inline-size}#lobby{position:absolute;left:7%;top:10%;width:47%;height:81%;display:flex;flex-direction:column;align-items:flex-start;justify-content:center;color:#fff2db}#lobby h1{font:700 clamp(23px,5.4cqw,70px)/1.14 Georgia,\"Songti SC\",serif;letter-spacing:.02em;margin:.12em 0;color:#fff4d5}#lobby-day{font-weight:700;letter-spacing:.12em;color:#f4c57d;margin:0;font-size:1.65cqw}#lobby-summary{font-size:1.65cqw;margin:.7em 0 1.3em;color:#f0d9b4}#open-day{border:1px solid #f4b57b;background:#b7522f;color:white;border-radius:9px;font:bold 1.85cqw system-ui;padding:.65em 2.1em;cursor:pointer}#management{position:static;justify-content:flex-start;max-width:100%;gap:.65cqw;margin-top:1.5cqw}#management button{font-size:clamp(10px,1.45cqw,19px);min-height:0;background:#483527dc;color:#ffedcb;padding:.6em .85em}#settings-dialog,#mode-dialog{width:min(520px,92vw)}.settings-list{display:grid;gap:10px}.settings-list button{text-align:left}\n#pans{position:absolute;left:1.6%;top:39%;display:flex;gap:.35cqw}#pans button{font:600 clamp(9px,1.1cqw,15px) system-ui;color:#fff3d3;background:#44362bed;border:1px solid #ad906d;border-radius:7px;padding:.55em .65em}\n#home-open{position:absolute;z-index:1;top:3%;left:2%;display:grid;place-items:center;width:44px;height:44px;padding:0;border-radius:12px;border:1px solid #ad8a62;background:#453125ed;color:#ffe5b3;cursor:pointer}#home-open:hover,#home-open:focus-visible{background:#805338;color:#fff4d6;outline:2px solid #e7bc73}\n.brush-dose{font-weight:600}.brush-dose select{min-height:32px;border:1px solid #bc9970;border-radius:5px;background:#fff5df;color:#5a3b26}\nbody{user-select:none;-webkit-user-select:none;overscroll-behavior:none}\n#game-shell{isolation:isolate}\n#game-shell canvas{touch-action:none;-webkit-touch-callout:none}\nbutton,select{font:inherit;cursor:pointer;touch-action:manipulation}\nbutton:focus-visible,select:focus-visible{outline:3px solid #e8b45f;outline-offset:3px}\n#toolbar button{min-width:38px;min-height:38px;font-size:17px}\n#toolbar{right:1.6%;top:2%}\n#pause-menu{position:absolute;inset:0;display:grid;place-items:center;background:#24170eb3;z-index:5}\n.pause-paper{width:min(380px,90%);border:1px solid #fff3c9;border-radius:20px;padding:clamp(12px,2cqw,26px);background:#fff1d6;color:#502c1f;box-shadow:0 10px 34px #23130666;text-align:center}\n.pause-paper h2{margin:0;font:700 clamp(21px,3cqw,32px)/1.2 Georgia,\"Songti SC\",serif}\n#pause-report{font-size:14px;margin:10px 0 16px;color:#6b4430;font-variant-numeric:tabular-nums}\n.pause-actions{display:flex;gap:9px;margin-top:9px}\n.pause-paper button,#retry{border:1px solid #c69c6c;background:#efdab5;color:#693b25;padding:8px 12px;border-radius:10px;min-height:44px;font:600 15px system-ui}\n#resume-service{width:100%;background:#b44e2c;color:#fff8e6;border-color:#98391d}\n.pause-actions button:first-child{flex:1}\n.pause-actions button:not(:first-child){flex:2}\n#retry{display:block;margin:16px auto 0}\n#lobby{width:51%;top:9%;height:83%}\n#lobby-day{color:#ffda98;font-size:clamp(13px,1.55cqw,21px);font-variant-numeric:tabular-nums;letter-spacing:.035em}\n#lobby-summary,#festival-goal{font-size:clamp(13px,1.6cqw,21px);color:#f6e1bf;line-height:1.4;margin:.55em 0 1em}\n#festival-goal{margin:0 0 1em;color:#ffe2a6}\n#open-day{min-height:42px;border-radius:12px;font-size:clamp(15px,1.85cqw,23px);box-shadow:inset 0 1px #ffcc93,0 3px #83351f}\n#open-day:hover{background:#cb6034}\n#management{gap:clamp(6px,.75cqw,11px);margin-top:clamp(11px,1.65cqw,22px)}\n#management button{font-size:clamp(12px,1.35cqw,18px);min-height:38px;border-color:#d2a570a8;border-radius:10px}\n#management button:hover{background:#7a4429}\n#day-receipt{display:grid;width:min(100%,440px);grid-template-columns:1fr 1fr;gap:5px 18px;padding:12px 0;margin:5px 0 10px;border-block:1px dashed #f4d3a987;font-size:clamp(12px,1.5cqw,20px);font-variant-numeric:tabular-nums}\n#day-receipt div{display:flex;justify-content:space-between;align-items:baseline;color:#f6dcb5;gap:5px}\n#day-receipt b{color:#fff5dd}\n#game-shell[data-screen=\"summary\"] #lobby h1{font-size:4.4cqw}\n#game-shell[data-screen=\"summary\"] #lobby-summary{font-weight:650;color:#ffda94;margin:.22em 0;font-size:clamp(15px,2.3cqw,26px)}\n#game-shell[data-screen=\"summary\"] #festival-goal{font-size:clamp(12px,1.3cqw,17px);margin-bottom:.7em}\n/* The first guest's card starts at x=314 on a 1280px five-seat stall. */\n#pans{left:1.1%;top:auto;bottom:55.7%;width:21.8%;gap:clamp(2px,.32cqw,5px);display:grid;grid-auto-columns:minmax(0,1fr);grid-auto-flow:column}\n#pans button{min-width:0;display:flex;align-items:center;justify-content:center;gap:.24em;white-space:nowrap}\n#pans button span:first-child{color:#ffe59f;font-weight:800}\n#pans button{padding:.38em .12em;min-height:36px;font-size:clamp(10px,1.03cqw,15px)}\n@media(orientation:landscape){\n #pans button{flex-direction:column;gap:.12em;line-height:1.12;min-height:clamp(38px,4cqw,53px);font-size:clamp(10px,1.19cqw,16px)}\n}\n#pans button[data-hot=true]{border:2px solid #ffe3a7;background:#9e361a!important}\n\ndialog{overscroll-behavior:contain;touch-action:pan-y}\ndialog header{border-bottom:1px solid #dec49c;margin-bottom:12px;z-index:3}\ndialog button:hover:enabled{background:#9e5030}\ndialog h2{font-size:clamp(20px,3vw,27px)}\n#brush-dose{font-size:16px;min-height:40px;padding:3px 9px}\n#save-status:empty{display:none}\n#save-status{z-index:6;pointer-events:none;border-radius:6px;padding:4px 8px;max-width:95vw}\n@media(max-width:920px) and (orientation:landscape){\n #home-open{width:37px;height:37px;top:3%;left:1.4%}\n #lobby{left:9%;width:54%;height:95%;top:2.5%}\n #lobby h1{font-size:5cqw}\n #lobby-summary{margin:.3em 0 .8em}\n #management button{padding:.45em .6em}\n #day-receipt{padding:7px 0;margin:4px 0 7px;gap:2px 15px}\n #pans button{padding:3px 0}\n\n dialog{padding:14px}dialog header{top:-14px;padding:6px 0}\n}\n@media(orientation:portrait){\n #game-shell{width:min(100vw,52.94vh);height:min(188.89vw,100vh);width:min(100vw,52.94dvh);height:min(188.89vw,100dvh);overflow:hidden;background:#35251d}\n #game-shell:not([data-screen=\"service\"]) #game{position:absolute;width:176%;height:auto;left:-78%;top:0}\n #game-shell:not([data-screen=\"service\"])::after{content:\"\";position:absolute;inset:0;background:linear-gradient(transparent 30%,#34241c 54%);pointer-events:none}\n #game-shell[data-screen=\"summary\"]::after{background:linear-gradient(transparent 25%,#25302c 50%)}\n #home-open,#toolbar{z-index:2;top:1.1%}\n #home-open{left:3%}\n #toolbar button{height:38px;min-height:34px;min-width:36px}\n #lobby{left:5%;width:90%;top:42%;height:56%;align-items:center;text-align:center;z-index:1}\n #lobby h1,#game-shell[data-screen=\"summary\"] #lobby h1{font-size:10cqw}\n #lobby-day{font-size:4cqw}\n #lobby-summary,#festival-goal{font-size:4cqw}\n #open-day{width:90%;font-size:5cqw;min-height:46px}\n #management{width:100%;justify-content:center;gap:2cqw;margin-top:5cqw}\n #management button{padding:.65em .6em;min-height:43px;font-size:clamp(12px,3.65cqw,17px)}\n #day-receipt{font-size:3.6cqw}\n #game-shell[data-screen=\"summary\"] #lobby{top:37%;height:62%}\n #game-shell[data-screen=\"summary\"] #lobby-summary{font-size:5.3cqw}\n #game-shell[data-screen=\"summary\"] #festival-goal{font-size:3.9cqw}\n #pans{top:30%;bottom:auto;left:1.5%;width:65%;height:5.45%;gap:3px}\n #pans button{min-height:0;height:100%;padding:0;line-height:1.12;font-size:3.25cqw}\n :lang(en) #pans button{flex-direction:column;gap:0}\n\n}\n@media(prefers-reduced-motion:reduce){button{transition:none!important}}\n/* The whole counter is the upgrade menu. Each target includes artwork and its nameplate. */\ndialog.stall-room{\n --ws-height:min(98dvh,calc(100dvh - env(safe-area-inset-top,0px) - env(safe-area-inset-bottom,0px) - 6px));\n inset:env(safe-area-inset-top,0px) env(safe-area-inset-right,0px) env(safe-area-inset-bottom,0px) env(safe-area-inset-left,0px);\n max-width:calc(100vw - env(safe-area-inset-left,0px) - env(safe-area-inset-right,0px) - 6px);max-height:var(--ws-height);\n width:min(96vw,1390px,calc((var(--ws-height) - 86px)*2.07));\n padding:0;background:#543322;color:#552f22;border:3px solid #65361f;border-radius:23px;\n box-shadow:0 0 0 2px #f0b86b,0 20px 90px #160b0999;overflow:auto;scrollbar-width:thin;\n container-type:inline-size;font-weight:600;\n}\n.stall-room::backdrop{background:#20150fcb;backdrop-filter:blur(6px)}\n.stall-room header{\n position:relative;top:0;margin:0;border:0;padding:clamp(5px,1cqw,14px) 1.6cqw;gap:2cqw;\n background:linear-gradient(#72432b,#492818);box-shadow:inset 0 -3px #ac7545;z-index:2\n}\n.stall-room h2{position:absolute;clip-path:inset(50%);width:1px;height:1px;overflow:hidden}\n.stall-room button{font-weight:800;font-size:clamp(12px,1.45cqw,19px);border:0}\n.stall-room :is(button,select):focus-visible{outline:3px solid #fff3ae;outline-offset:-3px;box-shadow:0 0 0 2px #412112!important}\n.stall-room header>button{border-radius:50%;display:grid;place-items:center;flex:none;width:clamp(42px,4.2cqw,54px);aspect-ratio:1;min-height:42px;padding:0;color:#ffebbc;background:#3b2015;box-shadow:0 1px 1px #bc8559,inset 0 2px 5px #150d0990}\n.stall-room nav{flex:1;display:flex;align-items:center;gap:1cqw}\n.stall-room nav button,.ws-themes button{border-radius:10px;color:#efd1a6;background:transparent;padding:0 1.5cqw;box-shadow:none;min-height:clamp(42px,4cqw,52px)}\n.stall-room nav button[aria-pressed=true],.ws-themes button[aria-pressed=true]{background:linear-gradient(#fff2bc,#f2bf74)!important;color:#592f19;box-shadow:0 3px #85421c,inset 0 2px #fff4ce}\n.ws-wallet{display:flex;gap:.75cqw;align-items:center;margin-left:auto;padding:.3em .85em .3em .4em;background:#331d15;color:#ffde99;font-size:clamp(14px,1.9cqw,26px);border-radius:40px;box-shadow:0 1px 1px #b68052;font-variant-numeric:tabular-nums}\n.ws-wallet b{display:grid;place-items:center;border-radius:50%;width:1.55em;aspect-ratio:1;background:linear-gradient(#fff4a7,#ef9a28);border:2px solid #ffdb6b;box-shadow:inset 0 0 0 2px #e59928;color:#a95b1d;font-size:.86em}\n.ws-layout{display:grid;grid-template-columns:minmax(0,1fr) max(27%,158px);align-items:center;isolation:isolate}\n.ws-paints{position:absolute;pointer-events:none}\n.ws-stage{position:relative;width:100%;aspect-ratio:1040/680;isolation:isolate;container-type:inline-size}\n.ws-stage canvas{position:absolute;inset:0;width:100%;height:100%;pointer-events:none}\n.stall-room button.ws-slot,.stall-room button.ws-slot[aria-pressed=true]{\n display:block;position:absolute;background:none!important;min-height:0;min-width:0;padding:0;border:none;\n box-shadow:none;outline:0;isolation:isolate;border-radius:40%;transition:none;transform:none;\n}\n.ws-slot::before{\n content:\"\";position:absolute;inset:74% 7% -2%;z-index:-1;\n background:radial-gradient(ellipse,#431b0b8a,transparent 72%);pointer-events:none\n}\n.ws-slot[data-slot=awning]::before,.ws-slot[data-slot=sign]::before{opacity:0}\n.ws-slot::after{\n content:\"\";position:absolute;inset:-5% -8%;z-index:-1;pointer-events:none;\n background:radial-gradient(ellipse,#ffefad 10%,#ffe48199 41%,transparent 72%);opacity:0\n}\n.ws-art{display:block;width:100%;height:100%;overflow:visible;pointer-events:none;filter:drop-shadow(0 .55cqw .32cqw #49271085)}\n.ws-slot .ws-art{transform-origin:50% 88%;transition:transform .16s ease-out,filter .22s}\n.ws-slot[data-state=locked]:not(.ws-preview) .ws-art{filter:grayscale(1) contrast(.75) brightness(1.21) drop-shadow(0 0 2px #fffbec) drop-shadow(0 .5cqw .35cqw #4b210b88)}\n.ws-slot[data-state=off] .ws-art{filter:saturate(.55) brightness(.83) drop-shadow(0 .4cqw .2cqw #42251666)}\n.ws-slot:is([aria-pressed=true],:focus-visible)::after{opacity:1}\n.ws-slot:focus-visible{outline:3px dashed #fff7bd!important;outline-offset:0!important;z-index:2}\n.ws-slot[aria-pressed=true]{z-index:1}\n.ws-slot[data-slot=pan3][data-state=locked] .ws-tag b{font-size:1em}\n.ws-slot[aria-pressed=true] .ws-art{transform:translateY(-.55cqw) scale(1.03)}\n@media(hover:hover){\n .ws-slot:hover .ws-art{transform:translateY(-.8cqw) scale(1.045)}\n .ws-slot:hover::after{opacity:.62}\n .stall-room nav button:hover,.ws-themes button:hover{background:#98613c}\n}\n.ws-slot:active .ws-art{transform:scale(.97)}\n.ws-tag{\n position:absolute;display:flex;align-items:center;left:50%;bottom:0;transform:translate(-50%,48%);gap:.4em;\n border:1px solid #ac734c;border-radius:50px;background:linear-gradient(#64402b,#3e2318);color:#fff2cc;\n white-space:nowrap;line-height:1;padding:.16em .68em .16em .22em;font-size:clamp(10px,2.05cqw,21px);font-weight:800;\n box-shadow:0 .17em .24em #3c1e125c;pointer-events:auto\n}\n.ws-tag b{display:grid;place-items:center;width:1.48em;height:1.48em;color:#813d15;background:#f7c357;border-radius:50%;box-shadow:inset 0 1px #ffe999;font-weight:900}\n.ws-slot[data-state=active] .ws-tag b{color:white;background:#438050}\n.ws-slot[data-state=off] .ws-tag b{color:#f8e9bc;background:#745945}\n.ws-slot[aria-pressed=true] .ws-tag{box-shadow:0 0 0 .14em #fff3af,0 .24em .39em #50240b80;background:#aa3b20;border-color:#d67b46;color:white}\n.ws-slot.ws-preview .ws-tag{background:#17615d;border-style:dashed;border-color:#ffefaa;padding-inline:.65em}\n.ws-preview-label,.ws-preview .ws-tag b,.ws-preview .ws-tag-name{display:none}\n.ws-preview .ws-preview-label{display:inline}\n.ws-slot[data-slot=awning] .ws-tag{bottom:17%}\n.ws-slot[data-slot=plant] .ws-tag{bottom:1%}\n.ws-slot[data-slot=shop] .ws-tag{bottom:2%}\n@container (max-width:430px){\n .ws-slot[data-slot=sign] .ws-tag{bottom:12%}\n .ws-slot[data-slot=shop] .ws-tag{bottom:7%}\n}\n/* The lower strip occupies 12.1% of a 1040 × 680 stage. Extend it below the art on small screens. */\n.ws-stage:has(.ws-themes){margin-bottom:max(0px,calc(46px - 7.9%))}\n.ws-themes{position:absolute;display:flex;justify-content:center;align-items:center;inset:87.9% 0 0;min-height:46px;gap:1.4cqw;background:#402619}\n.ws-themes button{font-size:clamp(11px,2.2cqw,20px);min-height:40px;height:74%;padding:0 1.4cqw;white-space:nowrap}\n.ws-themes small{font-size:.86em;font-variant-numeric:tabular-nums}\n.ws-note{\n background:linear-gradient(105deg,#ecd39d66,transparent 9%),#fff1ce;align-self:stretch;\n border-left:.56cqw solid #774025;padding:2.4cqw 1.85cqw 1.9cqw;display:flex;flex-direction:column;align-items:center;\n justify-content:center;gap:1.25cqw;text-align:center;box-shadow:inset 0 0 0 .44cqw #f2dbab\n}\n.ws-sample{position:relative;width:100%;flex:1;min-height:30px;max-height:12.4cqw;background:radial-gradient(ellipse,#f9d789 0,transparent 69%)}\n.ws-sample svg{position:absolute;inset:0;margin:auto;height:100%;width:88%;filter:drop-shadow(0 .42cqw .25cqw #94572b55)}\n.ws-info{width:100%;min-width:0;overflow-wrap:anywhere}\n.ws-state{color:#a1532b;font-size:clamp(11px,1.26cqw,17px);line-height:1.3;letter-spacing:.06em;font-weight:750}\n.ws-note h3{font-size:clamp(16px,2.21cqw,32px);line-height:1.18;margin:.35em 0;color:#542e1d;text-wrap:balance}\n.ws-note p{margin:.45em 0 0;font-size:clamp(12px,1.36cqw,19px);text-wrap:pretty;line-height:1.46;font-weight:550;color:#734227}\n.ws-actions{width:100%;display:grid;gap:.8cqw;margin-top:auto}\n.ws-hint{font-size:clamp(11px,1.35cqw,19px);font-weight:750;color:#436540}\n.ws-hint[data-short=true]{color:#ae4228}\n.ws-actions button{border-radius:11px;padding:.5em .25em;min-height:clamp(40px,4.2cqw,56px);line-height:1.15}\n.ws-actions .ws-confirm{background:linear-gradient(#df6a35,#b13c20);box-shadow:inset 0 2px #ffc184,0 3px #802c1f;color:#fff3d8;font-size:clamp(14px,1.72cqw,24px)}\n.ws-actions .ws-confirm:disabled{opacity:1;background:#ddc7a1;color:#62442f;box-shadow:0 2px #ae8961}\n.ws-actions .ws-secondary,.ws-dose select{background:#f4dda9;color:#733a20;border:1px solid #c49c70;box-shadow:0 2px #bc8d5e}\n.ws-actions .ws-secondary:hover:enabled{background:#f7d48c}\n.ws-actions .ws-secondary[aria-pressed=true]{background:#17615d!important;color:#fff8d7;border-color:#154843}\n.ws-dose{font-size:clamp(11px,1.32cqw,18px);display:flex;align-items:center;justify-content:center;gap:.5em}\n.ws-dose #brush-dose{min-height:40px;max-width:100%;border-radius:8px;padding:3px;font-size:clamp(12px,1.4cqw,18px)}\n.ws-install .ws-art{animation:ws-pop .56s cubic-bezier(.2,.82,.31,1.14)}\n.ws-install i{position:absolute;pointer-events:none;left:10%;top:19%;height:4.6cqw;width:4.6cqw;background:#fffbe3;clip-path:polygon(50% 0,64% 35%,100% 50%,64% 64%,50% 100%,36% 64%,0 50%,36% 36%);opacity:0;animation:ws-star .7s ease-out}\n.ws-install i:nth-of-type(2){left:77%;top:50%;animation-delay:.12s}\n.ws-install i:nth-of-type(3){left:58%;top:10%;animation-delay:.19s}\n.ws-install i:nth-of-type(4){left:18%;top:67%;animation-delay:.08s}\n@keyframes ws-pop{0%{transform:scale(.78) translateY(-10%);filter:grayscale(1)}50%{transform:scale(1.1,.93)}80%{transform:scale(.98,1.05)}}\n@keyframes ws-star{0%{opacity:0;transform:scale(.2) translateY(80%)}35%{opacity:1}100%{opacity:0;transform:scale(1.25) translateY(-90%) rotate(35deg)}}\n.ws-trial{padding:1.1cqw 2cqw;background:#fff1ce;display:flex;flex-direction:column;align-items:center;gap:8px}\n.ws-trial #equipment-preview{max-width:min(100%,99dvh)}\n.ws-trial #bench-status{margin:0;text-align:center;line-height:1.3;text-wrap:balance}\n.ws-trial .bench-controls{justify-content:center;margin:0;gap:6px}\n@media(max-width:960px) and (orientation:landscape),(max-height:540px) and (orientation:landscape){\n dialog.stall-room{width:min(99vw,max(472px,calc((var(--ws-height) - 62px)*2.07)));border-width:2px;border-radius:14px}\n .stall-room header{padding:4px 1.6cqw}\n .ws-note{padding:1cqw 1.25cqw;gap:.65cqw}\n .ws-sample{max-height:9cqw}\n .ws-note h3{margin:.15em 0;font-size:clamp(15px,2.1cqw,21px)}\n .ws-note p{font-size:clamp(11px,1.5cqw,14px);line-height:1.27;margin-top:.3em}\n}\n@media(orientation:landscape) and (min-height:480px){\n .ws-sample{max-height:16cqw}\n .ws-note{gap:1.5cqw}\n .ws-actions{margin-top:0}\n}\n@media(orientation:landscape) and (max-height:380px){\n /* A larger share for the details keeps two-line descriptions and both actions on screen. */\n dialog.stall-room{width:min(99vw,calc((var(--ws-height) - 68px)*2.23))}\n .ws-layout{grid-template-columns:minmax(0,1fr) max(33%,162px)}\n .ws-note{padding:5px 7px 8px;gap:3px}\n .ws-note h3{font-size:14px;line-height:1.1}\n .ws-note p{margin:2px 0;line-height:1.2}\n .ws-sample{min-height:26px;max-height:8cqw}\n .ws-actions{gap:3px}\n .ws-actions button{min-height:36px;padding:.32em .1em}\n .ws-tag{padding-inline:.2em .45em;gap:.22em}\n}\n@media(max-width:960px) and (orientation:landscape) and (min-width:480px),(max-height:540px) and (orientation:landscape) and (min-width:480px){\n /* Keep the trial griddle and every control on screen together. */\n dialog.stall-room:has(.ws-trial){width:min(99vw,calc((var(--ws-height) - 80px)*16/9 + 196px))}\n .ws-trial{display:grid;grid-template-columns:minmax(0,1fr) clamp(166px,24cqw,195px);grid-template-rows:auto auto auto;gap:8px 1.4cqw;padding:1.3cqw}\n .ws-trial #equipment-preview{grid-area:1/1/-1/2;justify-self:center;max-width:min(100%,calc((var(--ws-height) - 82px)*16/9))}\n .ws-trial .bench-controls{display:grid;grid-template-columns:1fr 1fr}\n .ws-trial .bench-controls button{padding:4px 3px;line-height:1.2}\n .ws-trial #bench-status{font-size:12px;min-height:3.9em}\n}\n@media(orientation:portrait),(max-width:479px){\n dialog.stall-room{width:min(98vw,820px);border-width:2px;border-radius:16px}\n .stall-room nav button{padding:0 2cqw}\n .stall-room header{gap:1.4cqw;padding:8px 2cqw}\n .ws-wallet{padding-right:.55em}\n .ws-layout{display:flex;flex-direction:column}\n .ws-note{display:grid;grid-template-columns:27% minmax(0,1fr);border:0;text-align:left;padding:4cqw;gap:2.2cqw 4cqw}\n .ws-sample{height:23cqw;max-height:23cqw}\n .ws-state{font-size:clamp(11px,3.1cqw,18px)}\n .ws-note h3{font-size:clamp(18px,5.4cqw,30px);margin:.15em 0}\n .ws-note p{font-size:clamp(13px,3.5cqw,19px);margin:.15em 0}\n .ws-actions{grid-column:1/-1;grid-template-columns:minmax(0,1fr) minmax(0,1fr);align-items:center;gap:2cqw}\n .ws-actions button{padding:.5em .7em;min-height:44px;font-size:clamp(12px,3.4cqw,20px)}\n .ws-actions .ws-confirm{font-size:clamp(14px,3.8cqw,23px)}\n .ws-hint{font-size:clamp(11px,3.05cqw,18px)}\n .ws-actions:has(.ws-secondary,.ws-dose) .ws-hint{grid-column:1/-1;grid-row:1;text-align:center}\n .ws-dose #brush-dose{min-height:44px;font-size:16px;min-width:0}\n .ws-tag{font-size:clamp(9px,2.6cqw,16px);gap:.25em;padding:.12em .45em .12em .18em}\n .ws-themes button{padding:0 1.2cqw;font-size:clamp(10px,3.15cqw,19px)}\n .ws-trial{padding:2.5cqw}\n .ws-trial .bench-controls{width:100%;display:grid;grid-template-columns:1fr 1fr}\n .ws-trial .bench-controls button{font-size:12px;padding:5px 7px}\n}\n@media(prefers-reduced-motion:reduce){.ws-slot *{animation:none!important;transition:none!important}}\n/* Keep the note above the plate in landscape, inline above Open in portrait. */\n#street-card{box-sizing:border-box;position:absolute;left:100%;top:0;width:73%;padding:1.1em 1.25em;border-radius:12px;background:#fff0d4;color:#60381f;box-shadow:0 6px 14px #26150638;border-left:5px solid #d58a41;font:500 clamp(13px,1.27cqw,19px)/1.38 system-ui,sans-serif;text-align:left}\n.street-heading{display:flex;flex-wrap:wrap;align-items:baseline;gap:0 .75em;justify-content:space-between;line-height:1.32}\n#street-day{font-weight:700;color:#914323;font-size:.88em}\n#street-title{font-size:1.12em;color:#27584a}\n#street-intro{border-top:1px dashed #c99d70;margin:.5em 0 0;padding-top:.5em}\n#street-choice:not([hidden]){display:flex;gap:.5em;margin-top:.55em}\n#street-choice button{font-weight:700;flex:1;border-radius:8px;border:1px solid #aa7955;background:#fff7e9;color:#674029;min-height:40px}\n#street-choice button[aria-pressed=true]{background:#286553!important;color:#fff9e9;border-color:#205341}\n#street-choice button[aria-pressed=true]::before{content:\"✓ \"}\n@media(orientation:landscape) and (max-width:920px){\n #street-card{width:64%;padding:.72em .85em;top:3%;font-size:clamp(11px,1.76cqw,15px)}\n #street-choice button{min-height:36px;padding:.12em}\n}\n@media(orientation:portrait){\n #game-shell:not([data-screen=\"service\"])::after{background:linear-gradient(transparent 15%,#34241c 45%)}\n #game-shell[data-screen=\"summary\"]::after{background:linear-gradient(transparent 9%,#25302c 33%)}\n #lobby{top:31%;height:68%;overflow-y:auto;justify-content:safe center}\n #lobby>*{flex-shrink:0}\n #game-shell[data-screen=\"summary\"] #lobby{top:17%;height:82%}\n #street-card{position:static;width:100%;padding:.7em .85em;margin:0 0 .8em;font-size:clamp(12px,3.5cqw,18px)}\n #lobby-summary{margin:.18em 0 .6em}\n #management{margin-top:3.4cqw}\n #day-receipt{padding:2cqw 0;margin:1cqw 0 2cqw;gap:.6cqw 4cqw}\n}\n#start-options{display:flex;gap:clamp(7px,1cqw,15px);align-items:stretch;max-width:100%}\n#rush-start,#finish-intro,#replay,#save-beat{border:1px solid #f7cc84;background:#245f51;color:#fff7de;border-radius:12px;font:700 clamp(14px,1.65cqw,22px)/1.2 system-ui;padding:.7em 1.15em;cursor:pointer;box-shadow:inset 0 1px #e6ce94aa,0 3px #193a33}\n#rush-start:hover,#finish-intro:hover{background:#347662}\n#finish-intro{position:absolute;z-index:2;top:23%;left:3%;font-size:clamp(12px,1.42cqw,19px)}\n#beat-actions{display:flex;align-items:center;gap:.65em;flex-wrap:wrap;margin-top:.75em}\n#beat-actions[hidden]{display:none}\n#management #equipment-open[data-offer=true]{border-color:#ffda7d;color:#ffedb9;background:#226958}\n#stamps{font-size:.9em;margin:.55em 0 0;font-weight:700;color:#913b18}\n#beat-cue{color:#ffe5a3;font:700 clamp(12px,1.3cqw,19px) system-ui}\n#replay,#save-beat{font-size:clamp(13px,1.36cqw,18px);background:#5b3926;color:#ffdf9c;padding:.53em 1em;box-shadow:none;border-radius:8px}\n#replay[aria-pressed=true]{color:white}\n#save-beat{background:#3c312a80;border-color:#b59976;color:#ffeccd}\n#game-shell[data-screen=summary] #management{margin-top:1em}\n#settings-dialog{max-height:90dvh}\n@media(orientation:portrait){\n #start-options{width:100%;justify-content:center}\n #start-options #open-day,#start-options #rush-start{font-size:clamp(13px,4.2cqw,20px);padding:.65em .48em;min-height:46px;width:auto;flex:1}\n #finish-intro{top:24.6%;right:2%;left:auto;width:29%;height:5.4%;font-size:3.4cqw;padding:0 .35em}\n #replay,#save-beat{font-size:3.65cqw;min-height:40px}\n #beat-actions{width:100%;justify-content:center;margin-top:2.6cqw;gap:1.45cqw;position:relative}\n #beat-cue{position:absolute;bottom:calc(100% + 13.5cqw);background:#5d2c17;padding:5px 12px;border-radius:9px;white-space:nowrap}\n #game-shell[data-screen=summary] #management{margin-top:2.4cqw}\n}\n@media(orientation:landscape) and (max-width:800px){\n #start-options #open-day,#start-options #rush-start{font-size:clamp(11px,2cqw,16px);padding:.5em .8em}\n #replay,#save-beat{font-size:clamp(11px,1.8cqw,14px);padding:.38em .65em}\n #beat-actions{margin-top:.55em;gap:.45em}\n #game-shell[data-screen=summary] #lobby{font-size:clamp(11px,1.65cqw,15px)}\n #game-shell[data-screen=summary] #management{margin-top:.55em}\n #game-shell[data-screen=summary] #day-receipt{padding:.4em 0;margin:.2em 0;gap:.2em 1em}\n #game-shell[data-screen=summary] #festival-goal{margin:.2em 0 .5em;font-size:clamp(11px,1.7cqw,16px)}\n}\n#first-serve{position:absolute;z-index:1;top:32%;right:1.5%;width:45%;text-align:center;touch-action:none;user-select:none;-webkit-user-select:none}\n#first-pan{width:100%;height:auto;cursor:grab;filter:drop-shadow(0 10px 9px #28180953);touch-action:none}\n#first-pan:active{cursor:grabbing}\n#first-pan:focus-visible{outline:3px solid #ffcf6b;outline-offset:1px;border-radius:42%}\n#first-tip{display:inline-flex;align-items:center;gap:.58em;max-width:98%;padding:.55em 1.18em;color:#fff0ba;background:#49281ced;border:1px solid #dfad62;border-radius:2em;font:700 clamp(12px,1.5cqw,23px)/1.2 system-ui;box-shadow:0 4px 14px #34160748;pointer-events:none}\n#first-tip::before{content:\"↻\";font:700 1.33em/1 system-ui;color:#ffd166}\n#pace-recap{font-size:clamp(12px,1.4cqw,18px);line-height:1.35;color:#ffe2ac;margin:.25em 0 .8em}\n#game-shell[data-first=true] #lobby-summary{color:#ffd78c;font-weight:650;letter-spacing:.045em}\n@media(orientation:portrait){\n #first-serve{top:12%;right:1%;width:98%;z-index:2}\n #first-tip{font-size:clamp(12px,3.9cqw,19px);padding:.53em 1.15em}\n #game-shell[data-first=true] #lobby{top:42%;height:57%}\n #pace-recap{font-size:3.7cqw}\n}\n@media(orientation:landscape) and (max-width:800px){\n #first-serve{top:35%;width:43%;right:.4%}\n #first-tip{font-size:2.07cqw}\n #pace-recap{font-size:2cqw}\n}\n/* The first order sits with the controls so the guests can lean over the griddle. */\n@media(orientation:landscape){\n #game-shell[data-first=true] #lobby{width:41%;height:96%;top:2%;left:5.5%}\n #game-shell[data-first=true] #street-card{position:static;width:94%;padding:.85em 1em;margin:0 0 1.15em;font-size:clamp(11px,1.27cqw,18px)}\n #first-serve{top:38.3%;width:51%;right:0}\n #game-shell[data-first=true] #management{margin-top:1.2em}\n}\n@media(orientation:landscape) and (max-width:920px){\n #game-shell[data-first=true] #lobby{width:44%;left:3%}\n #game-shell[data-first=true] #street-card{width:100%;padding:.5em .8em;font-size:clamp(10px,1.7cqw,15px);margin-bottom:.78em}\n #game-shell[data-first=true] #street-intro{line-height:1.35;margin-top:.26em;padding-top:.26em}\n #game-shell[data-first=true] #management{margin-top:.7em}\n #game-shell[data-first=true] #management button{padding:.46em .62em}\n}\n#game-shell[data-first=true] #street-card{border:1px solid #ffe1a7;box-shadow:inset 0 -3px 0 #c292622e,0 3px 0 #764628,0 5px 18px #2d130f59;background:linear-gradient(155deg,#fff6e0,#f7dfb7)}\n#game-shell[data-first=true] h1{text-shadow:0 2px 0 #8c4d21,0 3px 0 #4f2a1b,0 5px 11px #30170a}\n#first-tip{color:#ffefbd;background:linear-gradient(#60391f,#472715);box-shadow:inset 0 2px 0 #ffffff22,0 3px 0 #2e160d,0 5px 9px #381a1177}\n#toolbar button{border:1px solid #ad7551;box-shadow:inset 0 1px 1px #ffebc466,0 2px 1px #41211988;background:linear-gradient(#684329,#41271b)}\n/* Keep the day, signature and upgrade choices together on compact phones. */\n@media(orientation:portrait) and (max-height:700px){\n #game-shell[data-screen=summary] #lobby h1{font-size:7.5cqw}\n #game-shell[data-screen=summary] #lobby-summary{margin:.06em 0}\n #game-shell[data-screen=summary] #day-receipt{padding:.95cqw 0;gap:.3cqw 4cqw}\n #game-shell[data-screen=summary] #festival-goal{margin-bottom:.4em}\n #game-shell[data-screen=summary] #street-card{padding:.42em .75em;margin-bottom:.55em}\n #game-shell[data-screen=summary] #street-intro{margin-top:.3em;padding-top:.3em}\n #game-shell[data-screen=summary] #stamps{margin-top:.22em}\n #game-shell[data-screen=summary] #beat-actions{margin-top:1.9cqw}\n}\n</style>");((art)=>{let language = 'zh';
function getLanguage() { return language; }
function setLanguage(value) { language = value; }
function initialLanguage(saved, system) {
    if (saved === 'zh' || saved === 'en')
        return saved;
    return /^zh(-|$)/i.test(system) ? 'zh' : 'en';
}
const english = {
    '还缺配料': 'Missing topping',
    '双脆咔嚓': 'Snap crisps',
    '招牌 · 双脆咔嚓': 'Special · Snap crisps',
    '招牌 · 双蛋同摊': 'Special · Twin eggs',
    '绕圈起饼，两蛋一起摊满 +¥1': 'Circle, then spread both eggs for +¥1',
    '绕圈起饼，双脆一划放齐 +¥1': 'Circle, then snap both crisps for +¥1',
    '翻面后不能补蛋': 'Too late to add eggs',
    '点对的客人交餐，错单会折价': 'Choose the matching guest to get full price',
    '点回原来的客人，或重做': 'Tap the original guest or start again',
    '回铲接饼': 'Flip catch',
    '订单在另一口锅': 'Order on another pan',
    '等客人到摊': 'Waiting for a guest',
    '点客人，回到接单的锅': 'Tap the guest to return to their pan',
    '客人来了再看订单加蛋': 'Wait for the ticket before adding eggs',
    '饼糊透了': 'Burnt through',
    '点两次丢弃，重新摊一张': 'Tap Discard twice to start again',
    '白饼多放了料': 'Plain order · Extra topping',
    '可翻面折价卖，或点两次丢弃': 'Flip for reduced pay or tap Discard twice',
    '可折价出餐，或点两次丢弃': 'Serve for reduced pay or tap Discard twice',
    '边缘焦了': 'Scorched edges',
    '快翻面，焦边没有小费': 'Flip now. No tip for scorched edges',
    '趁热出餐，焦边没有小费': 'Serve hot. No tip for scorched edges',
    '熟了自动递出': 'Serves when golden',
    '按住饼身，加快烙熟': 'Hold the wrap to cook it faster',
    '按住饼身加热，上拖给客人': 'Hold to toast, then drag to the guest',
    '直接把饼拖给客人，或点纸袋': 'Drag the wrap to the guest or tap Bag',
    '别松手，拉回起手的锅边': 'Hold and pull back to the same rim',
    '保持按住，往饼心划': 'Keep holding and swipe to the center',
    '饼底上划到客人，熟了自动递出': 'Swipe up to the guest. Serves when golden',
    '白饼 · 回铲接饼': 'Plain · Flip catch',
    '只摊面糊，翻面时试试回铲': 'Just batter. Try a flip catch!',
    '食材用完了，点两次丢弃重做': 'Out of stock. Tap Discard twice to retry',
    '锅边划到饼心，拉回接住 +¥2': 'Rim to center and back for +¥2',
    '蛋拖到饼心，横拉开壳再划回来': 'Drag an egg to the center, pull sideways, then back',
    '补齐饼边': 'Finish the edge',
    '沿发亮的缺口补一划': 'Swipe over the lit gap',
    '直接在锅里绕圈，也能从壶起手': 'Circle the iron or drag from the jug',
    '面糊用完了': 'Out of batter',
    '点右侧老板补货': 'Tap the vendor on the right',
    '补货车正在路上': 'Supplies on the way',
    '双料连撒': 'Herb swipe',
    '第 2 张 · 双料连撒': '2 · Herb swipe',
    '第 3 张 · 一笔出餐': '3 · Fold & serve',
    '第 4 张 · 双蛋同摊': '4 · Twin eggs',
    '摊好蛋，从葱花划到香菜': 'After the egg, swipe across both herbs',
    '别放香菜，饼底上划递给老李': 'No cilantro. Fold up to Mr Li',
    '从葱花划到香菜，也能分开点': 'Swipe across both herbs or tap each',
    '再来一颗蛋': 'Add another egg',
    '双蛋同摊': 'Twin eggs',
    '先打两颗蛋，再一起摊满': 'Crack both eggs, then spread together',
    '一笔出餐': 'Fold & serve',
    '从饼底向上划到老李，松手递出': 'Pull the edge up to Mr Li and release',
    '从饼底上划到客人，或用纸袋递出': 'Pull up to the guest or use the bag',
    "夹走多放的料": "Remove extra filling",
    "点小票里的红色食材，可取下一份": "Tap a red filling on the ticket to lift one off",
    "点击纸袋，或把纸袋拖给顾客": "Tap the bag or drag it to your customer",
    "点蛋盘拿蛋，饼面敲开，横拉蛋壳": "Pick an egg, tap the pancake and pull sideways",
    "可以翻面了，补满蛋液有奖": "Flip now or cover the whole base for a bonus",
    "从蛋黄起手，向饼边一圈圈摊开": "Start on the yolk and spiral outwards",
    "撒上小料": "Sprinkle toppings",
    "现在撒煎出香味，翻面后也能加": "Toast them now or sprinkle after flipping",
    "从饼侧向内一铲，或点铲子翻面": "Swipe in from the rim or tap the spatula",
    "换一把酱刷": "Switch brushes",
    "点甜酱碗换刷，不会多加酱": "Tap sweet sauce to switch. No extra portion.",
    "点辣酱碗换刷，不会多加酱": "Tap chili to switch. No extra portion.",
    "从面糊壶拖到铁板，顺势绕圈": "Drag the jug to the griddle and circle",
    "也可从纸袋起手，划过饼心递给客人": "Or swipe from the bag across the pancake to the guest",
    "两种酱各刷一笔就能拿满涂奖励": "Brush with both sauces for a bonus",
    "上中下横刷，刷满整张饼": "Sweep the top, middle and bottom to cover it",
    "横刷补空白，刷满有奖，随时可收手": "Brush across the gaps. Full coverage earns a bonus.",
    "可直接上折，也能补满酱面拿奖励": "Fold now or finish brushing for a bonus",
    "再烙一会儿": "Keep cooking",
    "等饼面金黄就能装袋": "Bag it when the pancake turns golden",
    "请先继续营业": "Resume your shift first",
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
    "点击加一份": "Tap to add one portion", "请先完成箭头指向的步骤": "Follow the arrow to finish this step first", "练习不限时，可丢弃重来": "Untimed practice. Discard to start again.", "跳过教程": "Skip tutorial", "点击面糊壶，开始制作": "Tap the batter pitcher to begin", "加入双蛋": "Add two eggs", "点击鸡蛋两次，订单需要两个蛋": "Tap eggs twice: this order needs two", "撒上葱花": "Add scallions", "点击葱花桶，加一份葱花": "Tap scallions to add one portion", "加入甜面酱": "Add sweet sauce", "点击甜面酱桶，加一份酱": "Tap sweet sauce to add one portion", "放入薄脆": "Add the crisp", "点击薄脆托盘，加一片薄脆": "Tap the crisp tray to add one cracker", "放入果篦儿": "Add guobier crisp", "点击脆片托盘，加一片果篦儿": "Tap the crisp tray to add one sheet",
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
    "无蛋自动翻面": "No egg · auto flip",
    "这单不加蛋，摊匀就会翻面": "No egg. The flipper turns the base once spread.",
    "不用加蛋": "Skip the egg",
    "这单不加蛋，点铲子翻面": "No egg. Tap the spatula to flip.",
    "这单不加蛋，先翻面": "No egg. Flip the pancake first.",
    "白饼还没熟": "Plain pancake · still raw",
    "等饼面变金黄再装袋，生饼不收钱": "Wait for golden edges before packing. Raw gets no pay.",
    "白饼可以折了": "Fold the plain pancake",
    "不用加料，从饼底向上折": "No toppings. Fold up from the lower edge.",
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
const foodEnglish = { batter: 'Batter', egg: 'Egg', scallion: 'Scallions', cilantro: 'Cilantro', sesame: 'Sesame', sweet: 'Sweet sauce', chili: 'Chili sauce', crisp: 'Crisp', ham: 'Ham', pork: 'Pork', sausage: 'Sausage', lettuce: 'Lettuce', chicken: 'Chicken', youtiao: 'Youtiao' };
const foodChinese = { batter: '面糊', egg: '鸡蛋', scallion: '葱花', cilantro: '香菜', sesame: '芝麻', sweet: '甜面酱', chili: '辣椒酱', crisp: '薄脆', ham: '火腿', pork: '里脊', sausage: '烤肠', lettuce: '生菜', chicken: '鸡柳', youtiao: '果子' };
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

function canChooseSpecial(s) {
    return (s.step === 2 || s.step === 4) && s.served === 0;
}
function specialRecipe(signature) {
    return { batter: 1, egg: 1, sweet: 1, crisp: 1, [signature]: 2 };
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
    const cn = ['', '做好四张入门单。攒够 12 元就能买保温台。', '老李要葱花薄脆，不加香菜。同事想试你的招牌，选哪款？', '三位街坊赶早班，认准标着早班的订单。', '选一款招牌，做给两位街坊尝尝。', '老李带了两位朋友来！三份' + special + '，小料各不相同。', '街坊记住了你的' + special + '饼。接下来，自由经营。'];
    const en = ['', 'Serve four starter tickets. ¥12 buys a warmer.', 'Mr Li wants scallions and a crisp. Pick a special for his friend!', 'Serve the three rush tickets before work.', 'Pick a special for two neighbors to taste.', 'Three ' + special.toLowerCase() + ' orders, each with different toppings.', 'Your ' + special.toLowerCase() + ' is a local favorite. Keep cooking!'];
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
        const base = this.step >= 4 ? specialRecipe(this.state.signature) : { batter: 1, egg: 1, sweet: 1, crisp: 1 };
        const look = [2, 1, 0][slot];
        if (this.step === 2)
            return { recipe: { ...base, scallion: 1 }, look: 2 };
        if (this.step === 3) {
            const orders = [{ ...base, scallion: 1 }, { ...base, egg: 2, cilantro: 1 }, { batter: 1, egg: 1, sweet: 1, chili: 1, youtiao: 1 }];
            return { recipe: orders[slot], look: [1, 0, 2][slot] };
        }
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
            if (state === 'ok' && raw) {
                // An otherwise intact save can have a damaged house-special field.
                // Keep its newer sales. Restore only a matching day's actual choice.
                const record = JSON.parse(raw), day = record.story;
                if (day && day.signature !== 'crisp' && day.signature !== 'egg') {
                    const backup = this.storage.getItem(backupKey);
                    if (backup && snapshotState(backup) === 'ok') {
                        const old = JSON.parse(backup).story;
                        if (old && old.step === day.step && (old.signature === 'crisp' || old.signature === 'egg')) {
                            day.signature = old.signature;
                            raw = JSON.stringify(record);
                            this.status = 'restored';
                        }
                    }
                }
            }
            else if (state === 'newer')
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

// Menu weights, ordered by amount of work. New days change the combinations
// on the ticket, without changing patience, prices or how quickly food cooks.
const orderCurve = [
    { day: 1, weights: [40, 60] },
    { day: 2, weights: [24, 34, 42] },
    { day: 3, weights: [15, 24, 31, 30] },
    { day: 5, weights: [10, 16, 22, 30, 22] },
    { day: 8, weights: [8, 10, 16, 24, 24, 18] },
    { day: 12, weights: [6, 7, 10, 18, 27, 32] },
];
function orderCard(recipe) {
    const parts = Object.entries(recipe).filter(([id, n]) => id !== 'batter' && n > 0);
    const count = parts.reduce((total, [, n]) => total + n, 0);
    return {
        recipe,
        key: parts.map(([id, n]) => id + n).sort().join(','),
        heavy: count >= 5 || (recipe.egg ?? 0) > 1 || !!(recipe.chili && recipe.sweet),
    };
}
// Curated recipes keep flavors coherent. A missing egg or sauce really is
// absent. Both menus include plain pancakes, the classic menu adds meats.
function orderMenu(classic) {
    const tiers = [
        [
            {}, { egg: 1 }, { egg: 1, scallion: 1 }, { egg: 1, sweet: 1 },
            { sweet: 1, crisp: 1 }, { scallion: 1, youtiao: 1 }
        ],
        [
            { egg: 1, sweet: 1, youtiao: 1 }, { egg: 1, sweet: 1, crisp: 1 },
            { egg: 1, scallion: 1, cilantro: 1 }, { egg: 1, scallion: 1, crisp: 1 },
            { scallion: 1, sweet: 1, crisp: 1 }, { cilantro: 1, sweet: 1, youtiao: 1 }
        ],
        [
            { egg: 1, scallion: 1, sweet: 1, youtiao: 1 }, { egg: 1, cilantro: 1, sweet: 1, crisp: 1 },
            { egg: 1, scallion: 1, chili: 1, crisp: 1 }, { egg: 1, cilantro: 1, chili: 1, youtiao: 1 },
            { scallion: 1, cilantro: 1, sweet: 1, crisp: 1 }, { scallion: 1, cilantro: 1, chili: 1, youtiao: 1 }
        ],
        [
            { egg: 2, scallion: 1, sweet: 1, crisp: 1 }, { egg: 2, cilantro: 1, sweet: 1, youtiao: 1 },
            { egg: 1, scallion: 1, sweet: 1, chili: 1, youtiao: 1 }, { egg: 1, cilantro: 1, sweet: 1, chili: 1, crisp: 1 },
            { egg: 1, scallion: 1, sweet: 1, crisp: 2 }, { egg: 1, cilantro: 1, chili: 1, youtiao: 2 }
        ],
        [
            { egg: 2, scallion: 1, cilantro: 1, sweet: 1, youtiao: 1 }, { egg: 2, cilantro: 1, sweet: 1, chili: 1, crisp: 1 },
            { egg: 1, scallion: 1, cilantro: 1, sweet: 1, crisp: 2 }, { egg: 1, scallion: 1, sweet: 1, chili: 1, youtiao: 2 },
            { egg: 1, scallion: 1, cilantro: 1, sweet: 1, chili: 1, crisp: 1 }
        ],
        [
            { egg: 2, scallion: 1, cilantro: 1, sweet: 1, chili: 1, crisp: 1 }, { egg: 2, scallion: 1, cilantro: 1, sweet: 1, chili: 1, youtiao: 1 },
            { egg: 1, scallion: 1, cilantro: 1, sweet: 1, chili: 1, crisp: 2 }, { egg: 2, scallion: 1, cilantro: 1, sweet: 1, youtiao: 2 }
        ]
    ];
    if (classic) {
        tiers[0].push({ egg: 1, sesame: 1 }, { egg: 1, ham: 1 });
        tiers[1].push({ egg: 1, sweet: 1, ham: 1 }, { egg: 1, sesame: 1, sausage: 1 }, { lettuce: 1, ham: 1, sweet: 1 });
        tiers[2].push({ egg: 1, lettuce: 1, sweet: 1, chicken: 1 }, { egg: 1, sesame: 1, chili: 1, pork: 1 }, { egg: 1, scallion: 1, sweet: 1, sausage: 1 }, { sesame: 1, sweet: 1, lettuce: 1, crisp: 1 });
        tiers[3].push({ egg: 2, sesame: 1, sweet: 1, ham: 1 }, { egg: 1, lettuce: 1, sweet: 1, chili: 1, chicken: 1 }, { egg: 1, scallion: 1, sweet: 1, crisp: 1, pork: 1 }, { egg: 1, sesame: 1, chili: 1, lettuce: 1, sausage: 1 });
        tiers[4].push({ egg: 1, sesame: 1, lettuce: 1, chili: 1, crisp: 1, chicken: 1 }, { egg: 2, scallion: 1, sweet: 1, chili: 1, pork: 1 }, { egg: 1, lettuce: 1, sweet: 1, chili: 1, crisp: 1, sausage: 1 }, { egg: 2, cilantro: 1, sweet: 1, lettuce: 1, ham: 1 });
        tiers[5].push({ egg: 1, scallion: 1, sesame: 1, sweet: 1, chili: 1, lettuce: 1, chicken: 1 }, { egg: 2, sesame: 1, sweet: 1, crisp: 1, lettuce: 1, pork: 1 }, { egg: 2, scallion: 1, sweet: 1, chili: 1, crisp: 1, sausage: 1 }, { egg: 1, sesame: 1, cilantro: 1, sweet: 1, crisp: 1, lettuce: 1, ham: 1 });
    }
    return tiers.map(tier => tier.map(dish => orderCard({ batter: 1, ...dish })));
}
const orderMenus = { classic: orderMenu(true), tianjin: orderMenu(false) };
class OrderDeck {
    constructor(random) {
        this.random = random;
        this.recent = [];
        this.walkIns = 0;
    }
    // Story orders also influence the next arrival. Keep a snapshot so that
    // changing a guest's live ticket cannot silently rewrite prior difficulty.
    remember(recipe) {
        this.recent.push(orderCard({ ...recipe }));
        if (this.recent.length > 2)
            this.recent.shift();
    }
    next(day, mode) {
        const menu = orderMenus[mode];
        const last = this.recent[this.recent.length - 1];
        const rest = this.recent.length === 2 && this.recent.every(card => card.heavy);
        // Introduce filled eggless orders on day two. Later, ensure an early
        // eggless option even when the first two walk-ins both wanted eggs.
        const skipEgg = (day === 2 && this.walkIns === 0) || (day > 2 && this.walkIns === 2 && this.recent.every(card => card.recipe.egg));
        let weights = orderCurve[0].weights;
        for (const row of orderCurve)
            if (day >= row.day)
                weights = row.weights;
        let roll = this.random() * 100, tier = 0;
        while (tier < weights.length - 1 && roll >= weights[tier]) {
            roll -= weights[tier];
            tier++;
        }
        if (rest)
            tier = Math.min(1, tier);
        // Filter before drawing. Even a constant random stream cannot repeat
        // either of the two previous recipes or get stuck retrying a roll.
        const pool = skipEgg ? [...menu[0], ...menu[1]] : menu[tier];
        const choices = pool.filter(card => {
            if (this.recent.some(p => p.key === card.key))
                return false;
            if (skipEgg)
                return !card.recipe.egg && card.key !== '';
            return !last || last.recipe.egg || card.recipe.egg;
        });
        const card = choices[Math.min(choices.length - 1, Math.floor(this.random() * choices.length))];
        this.walkIns++;
        this.remember(card.recipe);
        return { ...card.recipe };
    }
}

const stampLevels = [3, 5, 10];
// A saved record owns all stamps up to that level. Only a new crossing
// earns the animation, without another wallet credit or a new save field.
function streakStamp(streak, record) {
    return streak > record ? stampLevels.find(level => level === streak) ?? 0 : 0;
}
function stampName(level, zh) {
    switch (level) {
        case 3: return zh ? '初露锋芒' : 'Rising Star';
        case 5: return zh ? '街坊好评' : 'Local Favorite';
        case 10: return zh ? '金牌摊主' : 'Golden Chef';
        default: return '';
    }
}
const deductionLabels = {
    wrong: ['错单', 'wrong order'], cold: ['放凉', 'cold'],
    scorched: ['焦边', 'scorched'], raw: ['生饼', 'raw'], charred: ['糊透', 'burnt']
};
function moveTip(move) { return move === 'catch' ? 2 : 1; }
function moveLabel(move, zh) {
    const names = { herbs: ['双料连撒', 'Herb swipe'], sweep: ['一笔出餐', 'Fold & serve'], eggs: ['双蛋同摊', 'Twin eggs'], catch: ['回铲接饼', 'Flip catch'] };
    return names[move][zh ? 0 : 1];
}
// Deductions change the base first. A full spread is a bonus, never a repair bill.
function priceOrder({ base, correct, taste, warmth, charring, streak, full = false, practice, move, special }) {
    if (practice)
        return { base: 0, deductions: [], tip: 0, craft: 0, earned: 0, practice: true };
    const deductions = [];
    let price = base;
    const reduceTo = (reason, next) => {
        if (next < price)
            deductions.push({ reason, amount: price - next });
        price = next;
    };
    if (taste.doneness === 'raw' || taste.doneness === 'charred') {
        reduceTo(taste.doneness, 0);
    }
    else {
        if (!correct)
            reduceTo('wrong', 3);
        else
            reduceTo('cold', Math.round(base * (.8 + .2 * warmth / 100)));
        const normalPrice = price;
        if (taste.doneness === 'scorched')
            reduceTo('scorched', Math.max(1, Math.round(normalPrice * (.78 - .35 * charring))));
    }
    const clean = correct && taste.doneness === 'ready';
    const craft = clean && full ? 1 : 0;
    const tip = clean ? Math.min(5, Math.max(0, streak - 1)) : 0;
    // A trick is credited only when the matching ticket is served cleanly.
    const bill = { base, deductions, tip, craft, earned: price + tip + craft, practice: false };
    if (clean && special) {
        bill.special = special;
        bill.earned++;
    }
    if (clean && move) {
        bill.move = move;
        bill.earned += moveTip(move);
    }
    return bill;
}
function receiptParts(bill, zh) {
    const { base, deductions, tip, craft, earned, practice, move, special } = bill;
    const paid = (zh ? '实收 ¥' : 'Paid ¥') + earned;
    if (practice)
        return { paid: zh ? '练习 · 不计收入' : 'Practice · No earnings', parts: [], tricks: [] };
    if (!deductions.length && !tip && !craft && !move && !special)
        return { paid, parts: [], tricks: [] };
    const parts = [(zh ? '原价 ¥' : '¥') + base];
    for (const { reason, amount } of deductions) {
        const label = deductionLabels[reason][zh ? 0 : 1];
        parts.push(zh ? label + '−' + amount : '−' + amount + ' ' + label);
    }
    if (craft)
        parts.push(zh ? '手艺+1' : '+1 skill');
    if (tip)
        parts.push(zh ? '小费+' + tip : '+' + tip + ' tip');
    const tricks = [];
    if (special)
        tricks.push(zh ? (special === 'egg' ? '双蛋同摊+1' : '双脆咔嚓+1') : '+1 special');
    if (move)
        tricks.push(zh ? moveLabel(move, true) + '+' + moveTip(move) : '+' + moveTip(move) + ' ' + moveLabel(move, false));
    return { paid, parts, tricks };
}
function receiptLine(reaction, zh) {
    const { paid, parts, tricks } = receiptParts(reaction.receipt, zh);
    return parts.length ? [...parts, ...tricks].join(' ') + ' = ¥' + reaction.receipt.earned : paid;
}

// The same tickets on each retry make a personal best comparable. First try
// sauce and egg separately, then combine both on a standard pancake.
const rushOpening = [
    { sweet: 1, crisp: 1 },
    { egg: 1, scallion: 1 },
    { egg: 1, sweet: 1, crisp: 1 },
];
// Alternate a challenge with a lighter order, including across the loop.
// Both menus ask for the same number of portions and the same brush/egg work.
function rushMenu(mode) {
    const classic = mode === 'classic';
    return [
        { sweet: 1, chili: 1, youtiao: 1 },
        classic ? { egg: 1, ham: 1 } : { egg: 1, youtiao: 1 },
        { egg: 2, sweet: 1, scallion: 1, crisp: 1 },
        classic ? { chili: 1, chicken: 1 } : { chili: 1, crisp: 1 },
        { egg: 1, sweet: 1, chili: 1, scallion: 1, youtiao: 1 },
        classic ? { egg: 1, sesame: 1, lettuce: 1 } : { egg: 1, cilantro: 1, crisp: 1 },
        { egg: 2, sweet: 1, chili: 1, crisp: 1 },
        classic ? { sweet: 1, pork: 1, lettuce: 1 } : { sweet: 1, scallion: 1, youtiao: 1 },
        { egg: 2, cilantro: 1, chili: 1, youtiao: 1 },
        classic ? { egg: 1, sweet: 1, sausage: 1 } : { egg: 1, sweet: 1, youtiao: 1 },
    ];
}
class RushRun {
    constructor(mode) {
        this.duration = 90;
        this.score = 0;
        this.orders = 0;
        this.correct = 0;
        this.perfect = 0;
        this.chain = 0;
        this.bestChain = 0;
        this.menu = rushMenu(mode);
    }
    ticketAt(number) {
        const index = number - rushOpening.length;
        const ticket = index < 0 ? rushOpening[number] : this.menu[index % this.menu.length];
        return { batter: 1, ...ticket };
    }
    nextRecipe() { return this.ticketAt(this.orders); }
    peekNext() { return this.ticketAt(this.orders + 1); }
    // Use the identical value for the live display and the final score.
    speedBonus(seconds) {
        const saved = Number.isFinite(seconds) && seconds >= 0 ? Math.floor(18 - seconds + 1e-6) : 0;
        return Math.max(0, Math.min(12, saved)) * 2;
    }
    // Only the service clock decides when the run ends. Pauses must be excluded
    // from seconds. One delivery consumes one ticket, even on a miss.
    deliver(correct, full, seconds) {
        this.orders++;
        if (!correct) {
            this.chain = 0;
            return 0;
        }
        this.correct++;
        if (full)
            this.perfect++;
        this.chain++;
        this.bestChain = Math.max(this.bestChain, this.chain);
        const combo = Math.min(5, this.chain - 1) * 10;
        // Full coating is worth more than the entire speed bonus.
        const earned = 100 + (full ? 50 : 0) + combo + this.speedBonus(seconds);
        this.score += earned;
        return earned;
    }
}
const rushCalls = [
    ['一摊，二翻，三开饭！', 'Spread, flip, dig in!'],
    ['锅边儿响，满街香！', 'Hear that sizzle!'],
    ['出锅喽，趁热走！', 'Hot off the griddle!'],
    ['饼一叠，香一街！', 'Fold it up, serve it hot!'],
    ['手一抬，下一位来！', 'Next up, step right up!'],
    ['拿稳喽，烫手哟！', 'Careful, it’s hot!'],
];
function rushCall(chain, zh) {
    if (!Number.isInteger(chain) || chain < 1)
        return '';
    return rushCalls[(chain - 1) % rushCalls.length][zh ? 0 : 1];
}

const paceLimit = 32; // A 90-second shift at four seconds per pancake fits easily.
const paceMilestones = [150, 350, 550, 750];
const tenths = (seconds) => Math.round(seconds * 10 + 1e-8);
function validPaceScore(score) {
    return Number.isSafeInteger(score) && score >= 0 && score <= paceLimit * 224;
}
function validSplit(row, previous) {
    if (!Array.isArray(row) || row.length !== 2)
        return false;
    const [time, points] = row;
    if (!validPaceScore(points))
        return false;
    const gain = points - (previous?.[1] ?? 0);
    return Number.isInteger(time) && time > (previous?.[0] ?? 0) && time <= 900 &&
        (gain === 0 || gain >= 100 && gain <= 224);
}
function readSplits(mode, best, raw) {
    if (!best || !raw || raw.length > 1024)
        return [];
    try {
        const saved = JSON.parse(raw);
        if (saved?.v !== 1 || saved.mode !== mode)
            return [];
        const rows = saved.splits;
        if (!Array.isArray(rows) || !rows.length || rows.length > paceLimit)
            return [];
        for (let i = 0; i < rows.length; i++)
            if (!validSplit(rows[i], rows[i - 1]))
                return [];
        // A stale trail (e.g. the score saved but quota blocked the second write)
        // must never be presented as a comparison against the new personal best.
        return rows[rows.length - 1][1] === best ? rows : [];
    }
    catch {
        return [];
    }
}
class Pace {
    constructor(mode, bestScore = 0, raw = null) {
        this.mode = mode;
        this.splits = [];
        this.best = validPaceScore(bestScore) ? bestScore : 0;
        this.previous = readSplits(mode, this.best, raw);
    }
    record(orders, score, elapsed) {
        if (orders !== this.splits.length + 1 || orders > paceLimit || !Number.isFinite(elapsed) || elapsed > 90)
            return false;
        const split = [tenths(elapsed), score];
        if (!validSplit(split, this.splits[orders - 2]))
            return false;
        this.splits.push(split);
        return true;
    }
    // Compare the next handoff to the elapsed time of that same ticket in
    // the best run. Waiting and retries use the same clock as the score.
    chase(orders, elapsed) {
        const row = this.previous[orders];
        if (!row || orders !== this.splits.length || !Number.isFinite(elapsed) || elapsed < 0 || elapsed > 90)
            return null;
        const now = tenths(elapsed);
        if (now < (this.splits[orders - 1]?.[0] ?? 0))
            return null;
        const [time, score] = row;
        const missed = score === (this.previous[orders - 1]?.[1] ?? 0);
        return { seconds: (time - now) / 10, missed };
    }
    get firstMiss() {
        return this.splits.findIndex(([, score], i) => score === (this.splits[i - 1]?.[1] ?? 0)) + 1;
    }
    // Positive values mean faster or more points at the same handoff.
    get delta() {
        const i = this.splits.length - 1, prior = this.previous[i];
        if (!prior)
            return null;
        const [time, score] = this.splits[i];
        return { seconds: (prior[0] - time) / 10, points: score - prior[1] };
    }
    get score() { return this.splits[this.splits.length - 1]?.[1] ?? 0; }
    get goal() {
        const score = this.score;
        // A single fully coated order reaches the first milestone. Favor a
        // nearer personal best when it is within reach. All bonuses are even.
        const milestone = paceMilestones.find(n => n > score) ?? 250 * (1 + Math.floor(score / 250));
        const beat = 2 * (Math.floor(this.best / 2) + 1);
        const personal = this.best > 0 && score <= this.best && beat <= milestone;
        const target = personal ? beat : milestone;
        return { target, remaining: target - score, personal };
    }
    finish(closedEarly, latestBest = this.best) {
        if (closedEarly || !this.score || !validPaceScore(latestBest) || this.score < Math.max(this.best, latestBest))
            return null;
        // A tie can fill in missing splits for a score-only save, but must not
        // replace a known trail or one that another tab just set.
        if (this.score === this.best && this.previous.length)
            return null;
        if (this.score === latestBest && latestBest > this.best)
            return null;
        return JSON.stringify({ v: 1, mode: this.mode, splits: this.splits });
    }
}
// The best score and its splits live outside the campaign profile. A failed
// write can be retried at the next finish without losing the better run.
class RushRecord {
    constructor(mode, storage) {
        this.storage = storage;
        this.best = 0;
        this.trail = null;
        this.sessionOnly = false;
        this.dirtyTrail = false;
        this.scoreKey = 'jianbing-legend:rush:' + mode;
        this.trailKey = 'jianbing-legend:pace:' + mode;
        this.refresh();
    }
    refresh() {
        try {
            const store = this.storage();
            const value = Number(store.getItem(this.scoreKey));
            if (!validPaceScore(value))
                return 0;
            if (value > this.best) {
                this.best = value;
                this.trail = null;
                this.dirtyTrail = false;
            }
            if (value === this.best) {
                this.sessionOnly = false;
                if (!this.dirtyTrail)
                    this.trail = store.getItem(this.trailKey);
            }
            return value;
        }
        catch {
            return null;
        }
    }
    finish(score, pace) {
        if (!validPaceScore(score))
            return false;
        const stored = this.refresh(), isRecord = score > this.best;
        const splits = pace?.finish(false, this.best);
        if (isRecord) {
            this.best = score;
            this.sessionOnly = true;
            this.trail = null;
            this.dirtyTrail = false;
        }
        if (splits && score === this.best && !this.dirtyTrail) {
            this.trail = splits;
            this.dirtyTrail = true;
        }
        // If reading failed, we cannot rule out a higher score in another tab.
        if (stored === null || !this.best)
            return isRecord;
        try {
            const store = this.storage();
            if (this.sessionOnly && stored < this.best)
                store.setItem(this.scoreKey, String(this.best));
            if (Number(store.getItem(this.scoreKey)) !== this.best)
                return isRecord;
            this.sessionOnly = false;
            if (this.trail && this.dirtyTrail) {
                store.setItem(this.trailKey, this.trail);
                this.dirtyTrail = false;
            }
        }
        catch { /* Keep pending records in memory while storage is unavailable. */ }
        return isRecord;
    }
}









const foods = [
    ['batter', '面糊', '#efcf84'], ['egg', '鸡蛋', '#ffca46'], ['scallion', '葱花', '#74a638'], ['cilantro', '香菜', '#397842'], ['sesame', '芝麻', '#f6dd9c'], ['sweet', '甜面酱', '#814127'], ['chili', '辣椒酱', '#ce472c'], ['crisp', '薄脆', '#e5a243'], ['ham', '火腿', '#d97d70'], ['pork', '里脊', '#b97945'], ['sausage', '烤肠', '#a94d30'], ['lettuce', '生菜', '#83ad43'], ['chicken', '鸡柳', '#dca154'], ['youtiao', '果子', '#dba751']
];
const ticketPrice = (recipe) => 8 + Object.values(recipe).reduce((sum, n) => sum + (n || 0), 0);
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
// Work in the plane of the pancake. The renderer uses these exact footprints
// too, so the progress never depends on time spent rubbing one spot.
const pancakeFace = { x: 640, y: 502, rx: 202, ry: 88 };
const faceRatio = pancakeFace.ry / pancakeFace.rx;
const rows = 8;
const eggAreas = [{ x: 640, y: 502 }, ...Array.from({ length: rows }, (_, i) => {
        const n = (i + 1) * 6, r = (i + 1) / (rows + .22);
        return Array.from({ length: n }, (_, j) => {
            const angle = (j + (i % 2) * .5) / n * Math.PI * 2;
            return { x: 640 + Math.cos(angle) * 202 * r, y: 502 + Math.sin(angle) * 88 * r };
        });
    }).flat()];
// A surface is append-only. Until the measured area changes, the same gap
// remains the best hint. The key is local to one egg or one pan's sauce.
const eggNeighbors = eggAreas.map(a => eggAreas.map((b, index) => {
    const distance = Math.hypot(b.x - a.x, (b.y - a.y) / faceRatio);
    return { index, distance };
}).filter(n => n.distance > 0 && n.distance < 36).sort((a, b) => a.distance - b.distance));
const gapCache = new WeakMap();
function coatingGap(covered, progress) {
    if (progress < .7 || progress >= 1)
        return null;
    const old = gapCache.get(covered);
    if (old?.progress === progress)
        return old.target;
    const seen = covered.slice();
    let largest = [];
    for (let i = 0; i < seen.length; i++) {
        if (seen[i])
            continue;
        const group = [i];
        seen[i] = true;
        for (const index of group) {
            for (const neighbor of eggNeighbors[index]) {
                if (seen[neighbor.index])
                    continue;
                seen[neighbor.index] = true;
                group.push(neighbor.index);
            }
        }
        if (group.length > largest.length)
            largest = group;
    }
    if (!largest.length)
        return null;
    // An arc's centroid can be on already-painted dough. Snap it to a real gap.
    let x = 0, y = 0;
    for (const i of largest) {
        x += eggAreas[i].x;
        y += eggAreas[i].y;
    }
    x /= largest.length;
    y /= largest.length;
    const distance = (i) => (eggAreas[i].x - x) ** 2 + ((eggAreas[i].y - y) / faceRatio) ** 2;
    const nearest = largest.reduce((a, b) => distance(a) <= distance(b) ? a : b);
    const target = { ...eggAreas[nearest] };
    gapCache.set(covered, { progress, target });
    return target;
}
// The raised rim fans the outer half of the coating out to the edge. Keep
// the inner side in contact with the same spot as the finger.
function coatingStamp(x, y, kind) {
    const dx = x - 640, dy = y - 502, r = Math.hypot(dx, dy / faceRatio);
    const radius = kind === 'egg' ? 61 : kind === 'metered' ? 63 : 56;
    const fan = Math.max(0, Math.min(25, (r - 42) * .48, (206 - r - radius) * .5));
    const shift = r ? fan / r : 0;
    return { x: x + dx * shift, y: y + dy * shift, rx: radius + fan, ry: (radius + fan) * faceRatio };
}
function paintCoverage(covered, x, y, kind) {
    const stamp = coatingStamp(x, y, kind);
    let gaps = 0;
    for (let i = 0; i < eggAreas.length; i++) {
        if (covered[i])
            continue;
        const spot = eggAreas[i];
        if (((spot.x - stamp.x) / stamp.rx) ** 2 + ((spot.y - stamp.y) / stamp.ry) ** 2 <= 1)
            covered[i] = true;
        else
            gaps++;
    }
    return coatingProgress(covered, gaps);
}
function coatingProgress(covered, gaps) {
    // Let a thin seam flow closed; the painter fills only the remaining holes.
    if (gaps <= 5) {
        covered.fill(true);
        return 1;
    }
    return 1 - gaps / covered.length;
}
// A finger can be on the iron just beyond the dough. Project that short
// overshoot back to the edge. Going off the iron always ends the stroke.
function coatingPoint(x, y) {
    if (!Number.isFinite(x + y) || ((x - 640) / 205) ** 2 + ((y - 505) / 94) ** 2 > 1)
        return null;
    const r = Math.max(1, Math.hypot((x - 640) / 202, (y - 502) / 88));
    return { x: 640 + (x - 640) / r, y: 502 + (y - 502) / r };
}
const swatAt = 3 - .42;
function theftReach(remaining) { return remaining < .8 ? Math.max(0, remaining / .8) : Math.min(1, (3 - remaining) / 1.1); }
const eggSettleTime = .28;
const cookTimes = { ready: 4, scorch: 48, char: 78 };
const pressHeatRate = 3;
class Cooking {
    get eggsTogether() { return this.mixedFor !== undefined && this.eggLayers.length === 2 && this.eggSpread === 1; }
    mixedEggsFor(id) { return this.eggsTogether && this.mixedFor === id; }
    constructor(meteredBrush = false, heavyPlate = false, brushLimit = 1, orderId) {
        this.meteredBrush = meteredBrush;
        this.heavyPlate = heavyPlate;
        this.brushLimit = brushLimit;
        this.orderId = orderId;
        this.herbPairFor = 0;
        this.snappedFor = 0;
        // A catch lives on this pancake and belongs to the guest at lift-off.
        this.caughtFor = 0;
        this.twoFreshEggs = false;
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
        this.brushTravel = 0;
        this.brushTail = [];
        this.sauceTravel = { sweet: 0, chili: 0 };
        // A saturated cell can still take a different glaze. Brushing never adds a portion.
        this.sauceVisits = new Map();
        this.brushRun = 0;
        // A quick swipe may begin and end before the yolk touches the dough. Keep
        // completed swipes separate so a second tap cannot overwrite the first.
        this.settlingStrokes = new Map();
        this.releasedStrokes = new Map();
        this.sauceCovered = eggAreas.map(() => false);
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
    secondsUntilReady(pressing = false) {
        const rate = pressing && this.stage === 'folded' ? pressHeatRate : 1;
        return Math.max(0, cookTimes.ready - this.heat) / rate;
    }
    get scorchAt() { return cookTimes.scorch + (this.heavyPlate ? 20 : 0); }
    get charAt() { return cookTimes.char + (this.heavyPlate ? 25 : 0); }
    get doneness() { return this.heat < cookTimes.ready ? 'raw' : this.heat < this.scorchAt ? 'ready' : this.heat < this.charAt ? 'scorched' : 'charred'; }
    get brushReach() { return Math.max(100, (this.brushLimit - .08) * 1000); }
    get activeSauce() { return this.loadedSauce ?? (this.ingredients.sweet ? 'sweet' : this.ingredients.chili ? 'chili' : undefined); }
    saucePool(id) { return this.ingredients[id] ? Math.max(0, 1 - this.sauceTravel[id] / 310) : 0; }
    // Selecting an existing portion on the ticket reloads the brush without buying another scoop.
    selectSauce(id) {
        if (this.stage !== 'flipped' || !this.ingredients[id])
            return false;
        this.loadedSauce = id;
        this.brushTip = null;
        return true;
    }
    get browning() { return Math.min(1, this.heat / 12); }
    get charring() { return Math.max(0, Math.min(1, (this.heat - (this.scorchAt - 10)) / (this.charAt - this.scorchAt + 10))); }
    get eggSpread() { return this.eggLayers.length ? Math.min(...this.eggLayers.map(e => e.spread)) : 0; }
    get gapTarget() {
        if (this.stage === 'flipped' && this.activeSauce)
            return coatingGap(this.sauceCovered, this.sauce);
        if (this.stage !== 'egg' || this.heldEgg || !this.eggLayers.length)
            return null;
        const least = this.eggLayers.reduce((a, b) => a.spread <= b.spread ? a : b);
        return coatingGap(least.covered, least.spread);
    }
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
        if (id === 'sweet' || id === 'chili') {
            this.selectSauce(id);
            this.sauceTravel[id] = 0;
        }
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
        this.heldEgg = { phase: 'held', x: 640, y: 490, open: 0, side: 0 };
        this.finishStroke();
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
        egg.recoil = undefined;
        egg.open = 0;
        egg.side = 0;
        this.eggGrabX = x;
        return true;
    }
    pullEgg(x, y, inventory) {
        const held = this.heldEgg;
        if (!held || held.phase !== 'cracked' || this.eggGrabX === null || !Number.isFinite(x) || !Number.isFinite(y) || Math.abs(y - held.y) > 85)
            return false;
        held.side = Math.sign(x - this.eggGrabX);
        held.open = Math.min(1, Math.abs(x - this.eggGrabX) / 42);
        if (held.open < 1)
            return false;
        // Stock and recipe change together only after a complete manual opening.
        if (!inventory.take('egg')) {
            this.heldEgg = null;
            this.releaseEgg();
            return false;
        }
        const first = this.eggLayers[0];
        this.twoFreshEggs = this.eggLayers.length === 1 && !first.broken && !this.releasedStrokes.get(first)?.broken;
        this.ingredients.egg = (this.ingredients.egg || 0) + 1;
        this.underside.egg = (this.underside.egg || 0) + 1;
        this.eggLayers.push({ x: held.x, y: held.y, age: 0, spread: 0, broken: false, loaded: false, covered: eggAreas.map(() => false), strokes: [], painted: new Set() });
        this.heldEgg = null;
        this.releaseEgg();
        this.finishStroke();
        return true;
    }
    releaseEgg() {
        this.eggGrabX = null;
        const egg = this.heldEgg;
        if (egg && egg.open > 0) {
            // A partial pull springs shut visually, but is never carried into the next grab.
            egg.recoil = { from: egg.open, age: 0 };
            egg.open = 0;
        }
    }
    releaseStroke() {
        this.settlingStrokes.clear();
        this.brushTip = null;
        this.batterTip = null;
        this.eggStrokeBreak = true;
        this.eggLast = null;
        this.batterAngle = null;
        for (const egg of this.eggLayers)
            egg.loaded = false;
    }
    finishStroke() {
        for (const [egg, preview] of this.settlingStrokes) {
            const start = this.releasedStrokes.get(egg)?.strokes.length ?? 0;
            const first = preview.strokes[start];
            // Ignore taps and tiny wobbles. Measure the actual path away from the
            // first picked-up point, never a reported distance or the shell pull.
            if (!first || !preview.strokes.some((s, i) => i > start &&
                (s.x - first.x) ** 2 + ((s.y - first.y) / faceRatio) ** 2 >= 18 ** 2))
                continue;
            preview.loaded = false;
            this.releasedStrokes.set(egg, preview);
        }
        this.releaseStroke();
    }
    // Interrupted input, leaving the iron and switching pans cancel any
    // uncommitted motion. Only a normal pointer release uses finishStroke.
    endStroke() { this.releasedStrokes.clear(); this.releaseStroke(); }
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
    prepareFallingEggs() {
        this.settlingStrokes.clear();
        for (const egg of this.eggLayers) {
            if (egg.age >= eggSettleTime)
                continue;
            // The path may reach this yolk between pointer samples, including when
            // the stroke began on the other egg. Pickup still requires real contact.
            const source = this.releasedStrokes.get(egg) ?? egg;
            this.settlingStrokes.set(egg, { ...source, loaded: false, covered: source.covered.slice(),
                strokes: source.strokes.slice(), painted: new Set(source.painted) });
        }
    }
    beginBrush(x, y) {
        if (this.heldEgg)
            return;
        // Remember contact, but don't paint a tap. A fast finger may move several
        // sectors by the first pointermove, especially on the small title iron.
        if (this.stage === 'batter') {
            const dx = (x - 640) / 205, dy = (y - 505) / 94, r = Math.hypot(dx, dy);
            this.batterAngle = r >= .18 && r <= 1 ? Math.atan2(dy, dx) : null;
            return;
        }
        const point = coatingPoint(x, y);
        if (!point) {
            this.endStroke();
            return;
        }
        // The pointer can already be past the yolk by the first move event.
        if (this.stage === 'egg' && this.eggLayers.length) {
            this.eggLast = point;
            this.eggStrokeBreak = false;
            this.prepareFallingEggs();
        }
        if (this.stage === 'flipped') {
            this.brushRun++;
            this.brushTip = point;
        }
    }
    brushSauce(x, y, distance) {
        const sauce = this.activeSauce, point = coatingPoint(x, y);
        if (!sauce || !point || !Number.isFinite(distance)) {
            this.brushTip = null;
            return;
        }
        if (distance <= 0)
            return;
        const last = this.brushTip;
        if (!last) {
            this.brushRun++;
            this.brushTip = point;
            return;
        }
        const dx = point.x - last.x, dy = point.y - last.y, length = Math.hypot(dx, dy);
        if (length < 3)
            return;
        this.brushTip = point;
        const count = Math.ceil(length / 7), angle = Math.atan2(dy, dx);
        this.sauceTravel[sauce] += length;
        // A neighboring stroke of another color may cover a saturated cell.
        // Start tracking coats again on the first actual stroke of the new color.
        if (this.strokes.length && this.strokes[this.strokes.length - 1].sauce !== sauce)
            this.sauceVisits.clear();
        for (let i = 1; i <= count; i++) {
            const px = last.x + dx * i / count, py = last.y + dy * i / count;
            this.brushTravel += length / count;
            if (this.meteredBrush)
                this.brushTail.push({ x: px, y: py, angle, travel: this.brushTravel, sauce });
            const key = Math.floor((py - 410) / 7) * 64 + Math.floor((px - 435) / 8), top = this.sauceVisits.get(key);
            const lastCoat = top?.sauce === sauce ? top : undefined;
            if (lastCoat && (lastCoat.coats >= (this.meteredBrush ? 1 : 4) || this.brushTravel - lastCoat.travel < 32))
                continue;
            const coat = (lastCoat?.coats || 0) + 1, thin = this.meteredBrush;
            this.sauceVisits.set(key, { travel: this.brushTravel, coats: coat, sauce });
            const incomplete = this.sauce < 1;
            if (incomplete)
                this.sauce = paintCoverage(this.sauceCovered, px, py, thin ? 'metered' : 'free');
            this.strokes.push({ x: px, y: py, angle, thin, coat, run: this.brushRun, sauce, complete: incomplete && this.sauce === 1 });
        }
        if (this.meteredBrush)
            this.brushTail = this.brushTail.filter(mark => this.brushTravel - mark.travel < this.brushReach);
    }
    spreadEgg(x, y, distance) {
        const point = coatingPoint(x, y);
        // Both samples must be on this iron. Even a sparse event can cross its
        // entire diameter, but larger reported jumps cannot be an in-pan stroke.
        if (!point || !Number.isFinite(distance) || distance > 410) {
            this.endStroke();
            return;
        }
        if (distance <= 0)
            return;
        x = point.x;
        y = point.y;
        const last = this.eggStrokeBreak ? null : this.eggLast;
        const length = last ? Math.hypot(x - last.x, (y - last.y) / faceRatio) : 0;
        if (last && length < .5)
            return;
        const connected = !!last;
        const steps = connected ? Math.max(1, Math.ceil(length / 9)) : 1;
        if (!last)
            this.prepareFallingEggs();
        const finished = this.eggSpread === 1, joined = [];
        for (const layer of this.eggLayers) {
            const egg = layer.age >= eggSettleTime ? layer : connected ? this.settlingStrokes.get(layer) : undefined;
            if (!egg || egg.spread >= 1 && (!finished || layer !== this.eggLayers[this.eggLayers.length - 1]))
                continue;
            if (!connected)
                egg.loaded = false;
            let move = !connected || !egg.loaded;
            for (let n = connected && !egg.loaded ? 0 : 1; n <= steps; n++) {
                const px = connected ? last.x + (x - last.x) * n / steps : x, py = connected ? last.y + (y - last.y) * n / steps : y;
                const near = (ax, ay) => (px - ax) ** 2 + ((py - ay) / faceRatio) ** 2 < 42 ** 2;
                // After a yolk is broken the tool carries enough egg to restart in a
                // bare patch. An isolated sample after a lift still draws no bridge.
                if (!egg.loaded && (near(egg.x, egg.y) || egg.broken && connected)) {
                    // Attribute buffered strokes at pickup, not at a later settling tick.
                    if (!egg.broken)
                        egg.pickedFor = this.orderId?.() ?? 0;
                    egg.loaded = true;
                    egg.broken = true;
                    move = true;
                }
                if (!egg.loaded)
                    continue;
                // Store a stable, spatially bounded layer. Scrubbing a small patch can
                // never push the first stroke out of a length-limited history.
                const cell = Math.floor((py - 410) / 4) * 64 + Math.floor((px - 435) / 7);
                if (egg.painted.has(cell)) {
                    move = true;
                    continue;
                }
                egg.painted.add(cell);
                if (egg.spread < 1)
                    egg.spread = paintCoverage(egg.covered, px, py, 'egg');
                egg.strokes.push({ x: px, y: py, move });
                move = false;
            }
            if (egg === layer && egg.loaded && !finished)
                joined.push(egg);
        }
        if (joined.length > 1)
            this.mixEggs(joined);
        this.eggLast = { x, y };
        this.eggStrokeBreak = false;
    }
    mixEggs(joined) {
        // Two yolks picked up by the same sweep flow together. A completed
        // earlier egg cannot give a newly cracked egg its finished mask.
        // Capture the order once, on contact between two fresh yolks. Merely
        // finishing two independent masks or changing guests cannot earn it.
        if (this.twoFreshEggs && joined.length === 2 && this.mixedFor === undefined) {
            this.mixedFor = joined[0].pickedFor === joined[1].pickedFor ? joined[0].pickedFor ?? 0 : 0;
        }
        const covered = joined[0].covered;
        for (const egg of joined) {
            if (egg.covered === covered)
                continue;
            for (let i = 0; i < covered.length; i++)
                if (egg.covered[i])
                    covered[i] = true;
        }
        const spread = coatingProgress(covered, covered.reduce((sum, painted) => sum + Number(!painted), 0));
        for (const egg of joined) {
            egg.covered = covered;
            egg.spread = spread;
        }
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
        const mark = (a) => {
            const positive = (a + Math.PI * 2) % (Math.PI * 2);
            this.batterSectors[Math.floor(positive / (Math.PI * 2) * 16) % 16] = true;
        };
        mark(angle);
        if (this.batterAngle !== null) {
            const delta = angle - this.batterAngle, turn = Math.atan2(Math.sin(delta), Math.cos(delta));
            if (Math.abs(turn) <= Math.PI / 2 + .00001) {
                const steps = Math.ceil(Math.abs(turn) / (Math.PI / 32));
                for (let i = 0; i < steps; i++)
                    mark(this.batterAngle + turn * i / steps);
            }
        }
        this.batterAngle = angle;
        this.spread = this.batterSectors.filter(Boolean).length / 16;
        if (this.spread === 1)
            this.stage = 'egg';
    }
    canFlip(requiredEggs = 1, complete = false) {
        if (this.stage !== 'egg' || this.spread < 1 || this.heldEgg)
            return false;
        const count = this.ingredients.egg || 0;
        // A zero-egg ticket still needs a complete base. Any egg actually
        // cracked on it has to be spread before the pan can turn.
        return count === 0 ? requiredEggs === 0 : count >= requiredEggs && this.eggLayers.length === count &&
            this.eggLayers.every(egg => egg.broken && egg.spread >= (complete ? 1 : .65));
    }
    flip(requiredEggs = 1, complete = false) { if (!this.canFlip(requiredEggs, complete))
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
        const held = this.heldEgg;
        if (held?.recoil && (held.recoil.age += dt) >= .2)
            held.recoil = undefined;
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
            if (egg.age < eggSettleTime || (!this.settlingStrokes.size && !this.releasedStrokes.size))
                continue;
            const preview = this.settlingStrokes.get(egg) ?? this.releasedStrokes.get(egg);
            if (!preview)
                continue;
            this.settlingStrokes.delete(egg);
            this.releasedStrokes.delete(egg);
            // Commit once, whether the pointer is still held or has just lifted.
            if (preview.broken) {
                Object.assign(egg, preview, { age: egg.age });
                const joined = this.eggLayers.filter(other => other === egg || other.broken && other.spread < 1);
                if (joined.length > 1)
                    this.mixEggs(joined);
            }
        }
        if (this.stage !== 'empty' && this.stage !== 'bagged')
            this.heat += dt;
        if (this.stage === 'folded' || this.stage === 'bagged')
            this.foldTime += dt;
    }
}
// One drag folds the two wings and then the lower flap. The input stays on the lower edge.
const foldTarget = { x: 640, y: 572, tx: 640, ty: 470, w: 252, h: 58 };
function isPlain(recipe) {
    return !foods.some(([id]) => id !== 'batter' && recipe[id]);
}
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
        return zh ? '边烤糊了点，给我便宜些吧。' : 'The edges are burnt. How about a discount?';
    if (!expected.egg && actual.egg)
        return zh ? '我这份不加鸡蛋呀。' : 'I asked for no egg.';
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
    if (isPlain(expected))
        return zh ? '就喜欢这股麦香！' : 'Just the way I like it. Toasty and simple!';
    if (!expected.egg)
        return zh ? '没加蛋，记得真清楚！' : 'You remembered to skip the egg!';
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
// Only a real brush stroke counts. On a mixed order both colors must touch
// the pancake, but the player can split the area between them in any ratio.
function missingBrush(p) {
    return ['sweet', 'chili'].find(id => p.ingredients[id] && !p.strokes.some(mark => mark.sauce === id));
}
function craftResult(p, recipe) {
    const egg = recipe.egg ? p.eggSpread : null;
    const sauce = recipe.sweet || recipe.chili ? p.sauce : null;
    const allSauces = ['sweet', 'chili'].every(id => !recipe[id] ||
        ((p.ingredients[id] || 0) >= recipe[id] && p.strokes.some(mark => mark.sauce === id)));
    const full = (egg !== null || sauce !== null) && (egg === null || (egg === 1 && p.eggLayers.length >= recipe.egg)) &&
        (sauce === null || (sauce === 1 && allSauces));
    return { egg, sauce, full };
}
// A loose filling can be lifted before the pancake is sealed. Loose herbs,
// a cracked egg and a coat of sauce cannot be picked back out reliably.
const removableFillings = ['crisp', 'youtiao', 'ham', 'sausage', 'pork', 'chicken', 'lettuce'];
class Game {
    get rushSpeed() { return this.rush?.speedBonus(this.orderTime) ?? 0; }
    static rushHour(mode, best = 0, trail = null) {
        // Keep the challenge identical for new players and owners of three griddles.
        const guest = freshProfile();
        guest.mode = mode;
        const run = new Game(Math.random, guest);
        run.rush = new RushRun(mode);
        run.time = run.rush.duration;
        run.pace = new Pace(mode, best, trail);
        return run;
    }
    get fixedExtra() {
        const p = this.cooking, c = this.target;
        if (!c)
            return;
        return foods.find(([id]) => !removableFillings.includes(id) && (p.ingredients[id] || 0) > (c.recipe[id] || 0))?.[0];
    }
    get catchAvailable() {
        return this.started && !this.paused && !this.ended && !this.tutorial && !this.rush &&
            !this.guidedOrder && !this.flipperActive && !!this.target &&
            this.cooking.heat < this.cooking.scorchAt && !this.fixedExtra;
    }
    get matchesTicket() {
        const p = this.cooking, c = this.target;
        return !!c && foods.every(([id]) => (p.ingredients[id] || 0) === (c.recipe[id] || 0));
    }
    get canCarryFold() {
        return this.started && !this.paused && !this.ended && !this.tutorial &&
            this.cooking.stage === 'folded' && this.matchesTicket;
    }
    get canPressFold() { return !this.rush && this.cooking.doneness === 'raw' && this.canCarryFold; }
    // Tie the invitation to the real story ticket, not total sales or streak.
    // A mistake repeats this ticket, and a reload restores it from the story mask.
    get openingMove() {
        if (!this.guidedOrder || this.story?.step !== 1 || this.tutorial || this.rush)
            return null;
        const c = this.target;
        if (!c || c.storySlot !== this.openingCompleted)
            return null;
        if (c.storySlot === 1 && c.recipe.scallion && c.recipe.cilantro)
            return 'herbs';
        if (c.storySlot === 2)
            return 'sweep';
        if (c.storySlot === 3 && c.recipe.egg === 2)
            return 'eggs';
        return null;
    }
    // The next ticket is already on the counter. Quote it using the same
    // arithmetic as a real handoff, without advancing the streak or wallet.
    get openingCeiling() {
        const move = this.openingMove, c = this.target;
        if (!move || !c)
            return null;
        return priceOrder({ base: ticketPrice(c.recipe), move, correct: true, taste: { doneness: 'ready' },
            warmth: 100, charring: 0, streak: this.streak + 1, full: true, practice: false }).earned;
    }
    get houseTrick() {
        const c = this.target, p = this.cooking;
        if (!c?.special || this.rush || this.tutorial)
            return;
        if (c.special === 'egg' && p.mixedEggsFor(c.id))
            return 'egg';
        if (c.special === 'crisp' && p.snappedFor === c.id && p.ingredients.crisp === 2)
            return 'crisp';
    }
    get achievedMove() {
        const move = this.openingMove, p = this.cooking;
        if (this.catchAvailable && p.caughtFor === this.target?.id)
            return 'catch';
        if (move === 'herbs' && p.herbPairFor === this.target?.id)
            return move;
        if (move === 'eggs' && this.target && p.mixedEggsFor(this.target.id))
            return move;
        return undefined;
    }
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
        this.next = this.customers.find(c => c.id === old)?.id ?? this.freeCustomer()?.id ?? 0;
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
        this.rushLive = false;
        this.orderTime = 0;
        this.crafted = 0;
        this.swept = 0;
        this.reaction = null;
        this.cleanServed = 0;
        this.movesEarned = 0;
        this.catches = 0;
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
        this.plainPending = false;
        this.colleaguePending = false;
        this.houseRegulars = false;
        this.deck = new OrderDeck(random);
        this.houseRegulars = storyMode && !tutorial && profile.story.step === 6;
        this.colleaguePending = storyMode && !tutorial && profile.story.step === 2 && profile.story.served === 0;
        if (storyMode && !tutorial && profile.story.step <= 5) {
            this.story = new StoryShift(profile.story);
            if (openingService) {
                this.openingCompleted = storyCount(profile.story);
                // The fifth guest is a one-time invitation after completing the intro.
                // A restored, completed shift resumes the normal deck, even on roll zero.
                if (this.story.complete)
                    this.deck.remember({ batter: 1 });
            }
        }
        if (openingService)
            this.time = 240;
        if (tutorial)
            this.time = 180;
        this.inventory = new Inventory(!tutorial && profile.kitchenEnabled.includes('supplyCart') ? 3 : 5);
        this.pans = Array.from({ length: tutorial ? 1 : profile.panCount }, () => this.newPan());
    }
    newPan() {
        const enabled = this.profile.kitchenEnabled;
        const owner = () => pan === this.cooking ? this.target?.id ?? 0 : this.panOrders[this.pans.indexOf(pan)] ?? 0;
        const pan = new Cooking(!this.tutorial && enabled.includes('meteredBrush'), !this.tutorial && enabled.includes('heavyPlate'), [.62, 1, 1.32][this.profile.brushSetting - 1], owner);
        return pan;
    }
    closeDay() {
        if (!this.started || this.ended || !this.paused || this.tutorial)
            return false;
        this.closedEarly = true;
        this.paused = false;
        this.time = 0;
        this.ended = true;
        return true;
    }
    // Only the fillings still possible on this side can reopen a pancake.
    // Use the actual ticket, so a double portion and both sauces work too.
    get foldOmissions() {
        const p = this.cooking, c = this.target;
        if (!this.started || this.paused || this.ended || this.tutorial || !c || p.foldDragging ||
            (p.stage !== 'folded' && p.stage !== 'folding'))
            return [];
        return foods.filter(([id]) => id !== 'batter' && id !== 'egg' &&
            (p.ingredients[id] || 0) < (c.recipe[id] || 0)).map(([id]) => id);
    }
    get missedEgg() {
        const stage = this.cooking.stage;
        return !!this.target && this.needsEgg && (stage === 'flipped' || stage === 'folding' || stage === 'folded' || stage === 'bagged');
    }
    get requiredEggs() { const ticket = this.target; return ticket ? (ticket.recipe.egg ?? 0) : 1; }
    // A second touch can reload an existing brush. It must not silently
    // order another scoop or spend the last portion of an ingredient.
    reloadSauce(food) {
        if (this.ended || this.paused || (food !== 'sweet' && food !== 'chili'))
            return false;
        if ((this.cooking.ingredients[food] || 0) < (this.target?.recipe[food] || 1))
            return false;
        return this.cooking.selectSauce(food);
    }
    canLiftExtra(id) {
        const p = this.cooking, c = this.target;
        return !!c && this.started && !this.paused && !this.ended && !this.tutorial && p.stage === 'flipped' &&
            removableFillings.includes(id) && (p.ingredients[id] || 0) > (c.recipe[id] || 0);
    }
    get extraFilling() {
        return removableFillings.find(id => this.canLiftExtra(id));
    }
    liftExtra(id) {
        if (!this.canLiftExtra(id))
            return false;
        const parts = this.cooking.ingredients, left = parts[id] - 1;
        if (left)
            parts[id] = left;
        else
            delete parts[id];
        if (id === 'crisp' && left < 2)
            this.cooking.snappedFor = 0;
        // Anything that has touched the griddle stays out of the fresh tray.
        return true;
    }
    discard() {
        if (!this.started || this.paused || this.ended || this.cooking.stage === 'empty')
            return false;
        this.cooking = this.newPan();
        // Rush has no supply button. A retry never resets the clock or the ticket.
        if (this.rush)
            this.inventory = new Inventory();
        return true;
    }
    get needsEgg() { return this.requiredEggs > (this.cooking.ingredients.egg || 0); }
    get shortShiftAvailable() {
        return this.started && !this.tutorial && !this.rush && !this.ended && !this.paused && this.time > 0 &&
            !!this.story?.complete && this.story.step === this.profile.story.step &&
            this.pans.every(pan => pan.stage === 'empty');
    }
    finishIntro() {
        if (!this.shortShiftAvailable)
            return false;
        this.time = 0;
        this.ended = true;
        this.closedEarly = true;
        return true;
    }
    get guidedOrder() { return this.openingService && this.openingCompleted < 4; }
    get availableFoods() { return foods.filter(([id]) => this.profile.mode !== 'tianjin' || ['batter', 'egg', 'scallion', 'cilantro', 'sweet', 'chili', 'crisp', 'youtiao'].includes(id)); }
    get protectRaw() {
        return this.tutorial || !!this.rush || this.guidedOrder ||
            (this.story?.step === 1 && this.target && isPlain(this.target.recipe));
    }
    addFood(id) {
        if (this.ended || this.paused)
            return '请先继续营业';
        if (id === 'egg' && this.missedEgg)
            return '翻面后不能补蛋';
        if (id === 'egg' && !this.cooking.heldEgg && this.pans.filter(p => p.heldEgg).length >= this.inventory.stock.egg)
            return '用完了，叫右侧老板补货';
        if (this.target && !this.requiredEggs && this.cooking.stage === 'egg' &&
            !this.cooking.heldEgg && ['sweet', 'chili', 'youtiao', 'crisp', 'chicken', 'sausage', 'ham', 'pork', 'lettuce'].includes(id))
            return '这单不加蛋，先翻面';
        if (!this.availableFoods.some(f => f[0] === id))
            return '天津模式不提供这种配料';
        if (this.foldOmissions.includes(id)) {
            if (this.inventory.stock[id] < 1)
                return '用完了，叫右侧老板补货';
            this.cooking.undoFold();
        }
        const message = this.cooking.add(id, this.inventory, this.flipperActive && !!this.target);
        if (this.rush && id === 'batter' && this.cooking.stage === 'batter')
            this.rushLive = true;
        return this.profile.mode === 'tianjin' ? message.replace('薄脆', '果篦儿') : message;
    }
    makeRecipe() {
        if (this.rush)
            return this.rush.nextRecipe();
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
        return this.deck.next(this.profile.days, this.profile.mode);
    }
    newCustomer(keepSchedule = false) {
        if (this.ended || this.time <= 0 || this.paused || (this.rush && this.customers.length))
            return;
        // An early walk-in fills an idle griddle without postponing the next
        // scheduled arrival. Fast cooks can still build a queue for other pans.
        if (!keepSchedule || this.spawn <= 0)
            this.spawn = this.story?.rush ? 3 : this.profile.shop ? 5 : 9;
        if (this.guidedOrder && this.customers.length)
            return;
        const slot = this.story?.nextSlot(this.customers);
        const special = slot !== undefined && !this.guidedOrder ? this.story?.ticket(slot) : undefined;
        // A quiet fifth order teaches the egg-free path without replacing the
        // double egg or cilantro requests in the four introductory tickets.
        const firstPlain = this.plainPending;
        this.plainPending = false;
        // Li's friend takes the next open place in the queue. This is a paid
        // walk-in, never a second story requirement or a reason to delay closing.
        const visiting = slot === undefined && (this.colleaguePending || this.houseRegulars && this.serial % 4 === 3);
        if (visiting)
            this.colleaguePending = false;
        const signature = visiting || (special && (this.story?.step ?? 0) >= 4) ? this.profile.story.signature : undefined;
        const recipe = firstPlain ? { batter: 1 } : special?.recipe ?? (visiting ? specialRecipe(this.profile.story.signature) : this.makeRecipe());
        if (firstPlain || special || visiting || this.guidedOrder)
            this.deck.remember(recipe);
        const look = special?.look ?? (visiting && this.story?.step === 2 ? 0 : this.guidedOrder ? [1, 0, 2, 1][this.openingCompleted] : (this.serial + 1) % 3);
        const max = 100 * patienceMultiplier(this.profile);
        const c = { id: ++this.serial, look, storySlot: slot, special: signature, recipe, patience: max, max, noCilantro: !recipe.cilantro && !isPlain(recipe) && (this.rush ? !!recipe.egg && !!recipe.scallion && this.rush.orders > 1 : !this.guidedOrder || this.openingCompleted >= 2) };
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
        return this.customers.find(c => !this.panOrders.some((id, i) => i !== this.activePan && id === c.id && this.pans[i].stage !== 'empty'));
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
    serve(oneStroke = false) {
        const p = this.cooking, c = this.target;
        if (p.stage !== 'bagged' || !c || this.ended || this.paused) {
            this.message = '先折叠装袋，再点顾客交餐';
            return false;
        }
        const actual = { ...p.ingredients }, taste = { doneness: p.doneness };
        const correct = this.matchesTicket;
        const refused = taste.doneness === 'raw' || taste.doneness === 'charred', accepted = correct && !refused;
        const cleanOrder = accepted && taste.doneness === 'ready';
        const craft = craftResult(p, c.recipe);
        const points = this.rush?.deliver(cleanOrder, craft.full, this.orderTime) ?? 0;
        if (this.rush)
            this.pace?.record(this.rush.orders, this.rush.score, this.rush.duration - this.time);
        this.orderTime = 0;
        const base = ticketPrice(c.recipe);
        const rating = refused ? 0 : Math.max(5, (correct ? Math.round(65 + 25 * c.patience / c.max + 10 * this.servingWarmth / 100) : 20) - (taste.doneness === 'scorched' ? 19 : 0));
        this.streak = cleanOrder && !this.tutorial ? this.streak + 1 : 0;
        this.bestStreak = Math.max(this.bestStreak, this.streak);
        const stamp = this.rush ? 0 : streakStamp(this.streak, this.profile.recordStreak);
        if (cleanOrder && !this.tutorial) {
            this.cleanServed++;
            if (oneStroke)
                this.swept++;
            if (craft.full)
                this.crafted++;
            if (!this.rush)
                this.profile.recordStreak = Math.max(this.profile.recordStreak, this.streak);
        }
        const chain = Math.max(0, this.streak - 1), bonus = this.rush ? 0 : Math.min(4, chain) * 10;
        const move = oneStroke && this.openingMove === 'sweep' ? 'sweep' : this.achievedMove;
        const receipt = priceOrder({ base, move, special: this.houseTrick, correct, taste, warmth: this.servingWarmth, charring: p.charring, streak: this.streak, full: craft.full, practice: this.tutorial || !!this.rush });
        if (receipt.special)
            this.movesEarned++;
        if (receipt.move)
            this.movesEarned += moveTip(receipt.move);
        if (receipt.move === 'catch')
            this.catches++;
        const earned = receipt.earned;
        this.bonusPoints += bonus;
        const zh = getLanguage() === 'zh';
        const shout = this.streak && oneStroke ? (zh ? '一笔出餐，趁热拿！' : 'One sweep, served hot!') :
            this.streak && (this.rush || this.streak === 1 || this.streak % 3 === 0 || stamp) ? rushCall(this.streak, zh) : '';
        this.reaction = { craft, shout, points, customer: c, actual, taste, earned, bonus, receipt, stamp, slot: this.customers.indexOf(c), age: 0 };
        if (!this.tutorial && !this.rush) {
            this.money += earned;
            rewardService(this.profile, earned, accepted);
        }
        else if (this.tutorial && accepted)
            this.profile.tutorial = true;
        if (accepted)
            this.story?.record(c);
        if (accepted && this.guidedOrder) {
            this.openingCompleted++;
            this.plainPending = !this.guidedOrder;
        }
        this.served++;
        this.ratings.push(rating);
        const remark = customerComment(c, actual, taste);
        if (this.rush)
            this.message = points ? (zh ? '+' + points + ' 分 · ' + shout : '+' + points + ' pts · ' + shout) : remark;
        else if (this.tutorial)
            this.message = accepted ? (zh ? '完成练习，准备正式开摊！' : 'Practice complete!') : remark;
        else {
            const summary = zh ? `实收 ¥${earned} · 满意度 ${rating}` : `Earned ¥${earned} · Rating ${rating}`;
            this.message = summary + (!correct ? ' · ' + recipeFeedback(c.recipe, actual) : '') + (bonus ? (zh ? ` · 连单 +${bonus} 分` : ` · Combo +${bonus} pts`) : '');
        }
        this.customers = this.customers.filter(v => v.id !== c.id);
        this.panOrders[this.activePan] = 0;
        this.next = this.freeCustomer()?.id || 0;
        this.cooking = this.newPan();
        if (this.theft?.customer === c.id)
            this.theft = null;
        if (this.rush) {
            // A fresh mise en place per ticket. No dead time, no inherited stock.
            this.inventory = new Inventory();
            this.newCustomer();
        }
        else if (this.started && !this.tutorial && !this.next) {
            // All guests left in the queue, if any, are cooking on other irons.
            // Starter tickets and the three-person early shift keep their own pace.
            this.newCustomer(!this.guidedOrder && !this.plainPending && !this.story?.rush);
        }
        return accepted;
    }
    get flipperActive() { return !this.tutorial && this.profile.flipperOwned && this.profile.flipperOn; }
    get swatterActive() { return !this.tutorial && this.profile.kitchenOwned.includes('swatter') && this.profile.kitchenEnabled.includes('swatter'); }
    slap() { if (this.paused || this.ended || !this.theft || this.theft.slapped)
        return false; this.theft.reach = theftReach(this.theft.remaining); this.theft.slapped = true; this.theft.remaining = .65; this.message = this.swatterActive ? '啪！苍蝇拍护住了食材' : '叮！夹子收回去，想吃得先点单！'; return true; }
    tick(dt, press) {
        if (!this.started || this.ended || this.paused || !Number.isFinite(dt) || dt <= 0)
            return;
        // Charge the full visible frame to the rush clock, never more than the
        // remaining shift. Other modes retain their original frame cap.
        dt = Math.min(dt, this.rush ? this.time : .1);
        if (this.reaction && (this.reaction.age += dt) > (this.rush ? 1.65 : 2.8))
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
        if (this.rush) {
            if (!this.rushLive)
                return;
            const steps = Math.max(1, Math.ceil(dt / .1)), step = Math.min(.1, dt / steps);
            for (let i = 0; i < steps; i++) {
                this.cooking.tick(step);
                this.inventory.tick(step);
            }
            this.orderTime += dt;
            this.time = Math.max(0, this.time - dt);
            if (this.time < 1e-7) {
                this.time = 0;
                this.ended = true;
            }
            return;
        }
        this.time = Math.max(0, this.time - dt);
        this.inventory.tick(dt);
        for (const [index, pan] of this.pans.entries()) {
            tickRotor(this, dt, pan);
            pan.tick(dt);
            const order = index === this.activePan ? this.target : this.customers.find(c => c.id === this.panOrders[index]);
            if (this.flipperActive && order)
                pan.flip(order.recipe.egg ?? 0, true);
        }
        // The spatula speeds up contact only until the centre is cooked.
        // Do not advance the rest of the kitchen, age the ticket or heat another iron.
        if (press && press.pan === this.cooking && this.canPressFold && press.guest === this.target?.id) {
            press.pan.heat = Math.min(cookTimes.ready, press.pan.heat + (pressHeatRate - 1) * dt);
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
    get warmthSeconds() { return this.warmingActive ? 15 : 3; }
    get warmRemaining() { return this.cooking.stage === 'bagged' ? Math.max(0, Math.ceil(this.warmthSeconds - this.cooking.foldTime)) : 0; }
    get servingWarmth() { const grace = this.warmthSeconds; return Math.max(35, 100 - Math.max(0, this.cooking.foldTime - grace) * 5); }
    get satisfaction() { return this.ratings.length ? Math.round(this.ratings.reduce((a, b) => a + b, 0) / this.ratings.length) : 100; }
}
function recipeText(c) { return foods.filter(([id]) => id !== 'batter' && c.recipe[id]).map(([id, label]) => `${foodLabel(id)} ×${c.recipe[id]}`).join(' · '); }


// The counter on the title is a real first order. It shares the same pan,
// stock and gesture rules with service. No clock runs while reading the menu.
function offerFirstPan(profile) {
    return profile.days === 1 && profile.story.step === 1 && profile.story.served === 0 &&
        !profile.rotorOn && profile.panCount === 1;
}
const firstView = { x: 340, y: 360, w: 600, h: 284 };
function firstPoint(u, v) {
    const x = u * firstView.w + firstView.x, y = v * firstView.h + firstView.y;
    return batterPoint(x, y);
}
// The same small overshoot is allowed on both the title and the working iron.
function batterPoint(x, y) {
    const r = Math.hypot((x - 640) / 205, (y - 505) / 94);
    if (!Number.isFinite(r) || r > 1.4)
        return null;
    // A thumb may follow the outside edge of the iron. Keep its real angle.
    const k = Math.max(1, r / .94);
    return { x: 640 + (x - 640) / k, y: 505 + (y - 505) / k };
}
class FirstPan {
    constructor(profile) {
        this.last = null;
        this.claimed = false;
        this.held = false;
        this.order = Game.openStall(profile);
        this.order.addFood('batter');
    }
    get pan() { return this.order.cooking; }
    get ready() { return this.pan.spread === 1; }
    down(point) {
        if (this.claimed || this.held)
            return false;
        this.held = true;
        this.pan.beginBrush(point.x, point.y);
        this.last = point;
        return true;
    }
    move(point) {
        if (!this.held || this.claimed || this.ready)
            return;
        if (!point || !this.last) {
            this.pan.endStroke();
            this.last = point;
            return;
        }
        const distance = Math.hypot(point.x - this.last.x, point.y - this.last.y);
        if (distance > 0)
            this.pan.drag(point.x, point.y, distance);
        this.last = point;
    }
    release() { this.held = false; this.last = null; this.pan.endStroke(); }
    take() {
        this.release();
        if (this.claimed || !this.pan.spread)
            return null;
        this.claimed = true;
        return this.order;
    }
}
// A direct start is another way to take a single portion, never a free
// automatic spread. The rush clock still starts on the explicit first pour.
function circleToPour(g) {
    return g.started && !g.paused && !g.ended && !g.tutorial && (!g.rush || g.rushLive) &&
        !g.profile.rotorOn && g.cooking.stage === 'empty' && !!g.target && g.inventory.stock.batter > 0;
}
function armPoint(p) {
    const sample = batterPoint(p.x, p.y);
    if (!sample)
        return null;
    // Keep the unprojected coordinates for detecting straight sweeps. Clipping
    // a chord to the ellipse could otherwise invent a curve.
    const x = (p.x - 640) / 205, y = (p.y - 505) / 94;
    return Math.hypot(x, y) < .18 ? null : { ...sample, xn: x, yn: y };
}
function angleBetween(a, b) {
    return Math.atan2(a.xn * b.yn - a.yn * b.xn, a.xn * b.xn + a.yn * b.yn);
}
class PourArc {
    constructor(g, start) {
        this.path = [];
        this.pan = g.cooking;
        this.guest = g.target;
        this.valid = circleToPour(g) && !!batterPoint(start.x, start.y);
        const anchor = armPoint(start);
        if (anchor)
            this.path.push(anchor);
    }
    // Signed angle for the chalk guide only. A preview cannot spend stock.
    get previewTurn() {
        if (!this.valid)
            return null;
        return this.path.length < 2 ? 0 : angleBetween(this.path[0], this.path[this.path.length - 1]);
    }
    advance(g, p) {
        if (!this.valid || this.pan !== g.cooking || this.guest !== g.target || !circleToPour(g) || !batterPoint(p.x, p.y)) {
            this.valid = false;
            return false;
        }
        const to = armPoint(p), path = this.path, last = path[path.length - 1];
        if (!to) {
            path.length = 0;
            return false;
        }
        if (!last || Math.abs(angleBetween(last, to)) > Math.PI / 2 + .001) {
            this.path = [to];
            return false;
        }
        if (Math.hypot(to.xn - last.xn, to.yn - last.yn) < .034)
            return false;
        path.push(to);
        if (path.length > 48)
            path.shift();
        const start = path[0], turn = angleBetween(start, to);
        if (path.length < 3 || Math.abs(turn) < .65)
            return false;
        // An offset straight wipe also changes polar angle. Require a real
        // bend around the hub, measured over the whole stroke so a few pixels
        // of fingertip wobble cannot masquerade as two turning segments.
        const dx = to.xn - start.xn, dy = to.yn - start.yn, length = Math.hypot(dx, dy);
        // A stroke aimed through the centre is a wipe, even when it wobbles.
        const mx = (to.xn + start.xn) / 2, my = (to.yn + start.yn) / 2;
        if (Math.abs(mx * dx + my * dy) > .6 * length * Math.hypot(mx, my))
            return false;
        let bulge = 0, samples = 0, left = 0, right = 0, top = 0, bottom = 0, near = Infinity, far = 0;
        for (const q of path) {
            const r = Math.hypot(q.xn, q.yn);
            near = Math.min(near, r);
            far = Math.max(far, r);
            const x = q.xn - start.xn, y = q.yn - start.yn;
            left = Math.min(left, x);
            right = Math.max(right, x);
            top = Math.min(top, y);
            bottom = Math.max(bottom, y);
            const along = (x * dx + y * dy) / (length * length);
            if (along < .2 || along > .8)
                continue;
            bulge += x * dy - y * dx;
            samples++;
        }
        // Scale the footprint down for a small thumb circle. A steady radius
        // lets a clean arc start sooner. Noisier paths need a clearer bend.
        const radius = (Math.hypot(to.xn, to.yn) + Math.hypot(start.xn, start.yn)) / 2;
        if (!samples || Math.min(right - left, bottom - top) < Math.min(.24, radius / 2))
            return false;
        const bend = bulge * Math.sign(turn) / (length * samples);
        if (bend < Math.max(far - near < .05 ? .056 : .115, .07 * Math.abs(turn) * length))
            return false;
        this.valid = false;
        g.addFood('batter');
        if (this.pan.stage !== 'batter')
            return false;
        // Replay only actual contact, including the initial undecided arc.
        this.pan.beginBrush(start.x, start.y);
        for (let i = 1; i < path.length; i++) {
            const a = path[i - 1], b = path[i];
            this.pan.drag(b.x, b.y, Math.hypot(b.x - a.x, b.y - a.y));
        }
        return true;
    }
}
function wantsHerbPair(g) {
    const p = g.cooking, r = g.target?.recipe;
    return g.started && !g.ended && !g.paused && !!r && !g.tutorial && !g.target?.noCilantro && !p.heldEgg &&
        (p.stage === 'egg' || p.stage === 'flipped') && !!r.scallion && !!r.cilantro &&
        !p.ingredients.scallion && !p.ingredients.cilantro &&
        g.inventory.stock.scallion > 0 && g.inventory.stock.cilantro > 0;
}
// The first box is still a regular tap. A matching slide can add exactly
// one other herb, and never travels into the next pan, ticket or gesture.
function beginHerbSlide(g, id) {
    if (id !== 'scallion' && id !== 'cilantro')
        return null;
    const guest = g.target, pan = g.cooking, other = id === 'scallion' ? 'cilantro' : 'scallion';
    if (!guest)
        return null;
    // Repeating the last swipe in reverse must not spoil Mr Li's order.
    // Point out the exception on these starter tickets and let a continuous
    // gesture reach the requested tray. It never counts as two toppings.
    const redirect = id === 'cilantro' && g.guidedOrder && guest.noCilantro && !!guest.recipe.scallion &&
        g.started && !g.ended && !g.paused && !pan.heldEgg && (pan.stage === 'egg' || pan.stage === 'flipped');
    if (!redirect && !wantsHerbPair(g))
        return null;
    let spent = false;
    return { other, redirect, finish() {
            if (spent)
                return false;
            spent = true;
            if (!g.started || g.ended || g.paused || g.cooking !== pan || g.target !== guest ||
                (!redirect && (guest.noCilantro || !pan.ingredients[id])) || !guest.recipe[other] || pan.ingredients[other])
                return false;
            g.addFood(other);
            if (!pan.ingredients[other])
                return false;
            if (!redirect)
                pan.herbPairFor = guest.id;
            return true;
        } };
}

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
        { id: 'meteredBrush', name: say('宽头酱刷', 'Wide brush'), label: say('宽头刷', 'Brush'), ...installed('meteredBrush'),
            description: say('刷头更宽，更快涂满整张饼。可调刷痕长短。', 'A wider stroke covers more pancake per pass. Adjust the trail length.') },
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



// 《趁热来一张》 — 24 original bars in D major pentatonic, 4/4 at 108 BPM.
// Each row pairs a bass root (MIDI) with eight lightly swung eighth notes.
// F is F sharp. Lowercase marks the upper octave, dots let the strings ring.
const marketNotes = { D: 62, E: 64, F: 66, A: 69, B: 71, d: 74, e: 76, f: 78 };
const marketTune = [
    [50, 'F.AAB.F.'], [47, 'E.DFA...'], [43, 'F.AAB.dB'], [45, 'A.E.D..E'],
    [50, 'F.AAB.F.'], [47, '.EDFA.B.'], [43, 'd.BAB.AE'], [50, 'D.......'],
    [47, 'B.d.e.dB'], [42, 'A..AF.E.'], [43, '.FABd.BA'], [45, 'E.A...EF'],
    [47, 'B.d.efd.'], [42, 'A.F.E.FA'], [43, 'B.AFd.B.'], [45, 'A...E...'],
    // A quieter exchange between the bass and the stallkeeper.
    [50, '....F.AD'], [47, '....E.F.'], [43, '..ABd..B'], [45, 'A...E..D'],
    [50, 'F.AAB.F.'], [47, 'E.DFA..F'], [43, 'B.dBA.FE'], [50, 'D.......']
];
const marketStep = 30 / 108;
const marketOffset = (i) => (i + (i % 2 ? .075 : 0)) * marketStep;
const marketInstruments = {
    // Reference note and buffer length. One reusable attack per instrument.
    lute: [69, 1.12], bass: [50, .94], block: [78, .15], drum: [38, .32], shaker: [69, .098], rim: [74, .31]
};
const kitchenAccent = { egg: 66, flip: 69, crisp: 71, bag: 69, coin: 74 };
// Each move has a pitched answer and an audible physical signature in playback.
const marketMoves = {
    pour: [62, 'drum', 36], spread: [64, 'shaker', 58], egg: [66, 'block', 81], eggDrop: [69, 'drum', 47],
    sprinkle: [71, 'shaker', 74], flip: [74, 'drum', 43], brush: [69, 'shaker', 65], crisp: [71, 'block', 86],
    fold: [66, 'block', 69], bag: [69, 'shaker', 60], coin: [74, 'block', 90], slap: [62, 'drum', 51], error: [64, 'block', 62]
};
// Synthesise once, then pitch the shared samples on Web Audio's own clock.
// Slightly stretched partials and two body reflections soften the pick attack.
function makeMarketSample(ctx, kind) {
    const rate = Math.min(24000, ctx.sampleRate);
    const buffer = ctx.createBuffer(1, Math.ceil(marketInstruments[kind][1] * rate), rate);
    marketWave(kind, rate, buffer.getChannelData(0));
    return buffer;
}
function marketWave(kind, rate, data = new Float32Array(Math.ceil(marketInstruments[kind][1] * rate))) {
    const [key, seconds] = marketInstruments[kind];
    const hz = 440 * 2 ** ((key - 69) / 12), tau = 2 * Math.PI;
    const early = Math.round(.023 * rate), late = Math.round(.047 * rate);
    let seed = 263, prior = 0;
    for (let i = 0; i < data.length; i++) {
        const t = i / rate, w = tau * hz * t;
        let sample = 0;
        switch (kind) {
            case 'lute': {
                const phase = w - 1.38 * (1 - Math.exp(-69 * t)) + .08 * Math.sin(.012 * w);
                seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
                const pick = (seed / 2147483648 - 1) * .145 * Math.exp(-60 * t);
                const body = Math.sin(phase) + .16 * Math.sin(phase * 1.008) * Math.exp(-2 * t);
                const strings = .56 * Math.exp(-2.6 * t) * Math.sin(2.002 * phase) + .41 * Math.exp(-4 * t) * Math.sin(3.006 * phase) +
                    .30 * Math.exp(-7 * t) * Math.sin(4.012 * phase) + .24 * Math.exp(-11 * t) * Math.sin(5.023 * phase) +
                    .15 * Math.exp(-16 * t) * Math.sin(7.06 * phase) + .09 * Math.exp(-23 * t) * Math.sin(8.08 * phase);
                sample = .53 * Math.exp(-2.9 * t) * (body + strings) + pick;
                if (i >= early)
                    sample += data[i - early] * .12;
                if (i >= late)
                    sample += data[i - late] * .075;
                break;
            }
            case 'bass':
                sample = .76 * Math.exp(-4.8 * t) * (Math.sin(w) + .4 * Math.sin(2 * w) + .12 * Math.sin(3 * w));
                break;
            case 'block':
                sample = .78 * Math.exp(-34 * t) * (Math.sin(w) + .38 * Math.sin(1.61 * w));
                break;
            case 'rim':
                // A spatula hitting the iron lip. The short inharmonic clink dies away
                // before the two slightly detuned, quieter modes of the griddle.
                sample = .59 * Math.exp(-15 * t) * (Math.sin(w) + .23 * Math.sin(1.009 * w)) +
                    .235 * Math.exp(-43 * t) * Math.sin(2.39 * w) + .116 * Math.exp(-72 * t) * Math.sin(4.21 * w);
                break;
            case 'drum':
                sample = .91 * Math.exp(-14 * t) * Math.sin(w + tau * 2.55 * (1 - Math.exp(-44 * t)));
                break;
            case 'shaker': {
                seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
                const tap = seed / 2147483648 - 1;
                sample = .68 * (tap - prior) * Math.exp(-33 * t);
                prior = tap;
                break;
            }
        }
        const attack = kind === 'bass' ? .009 : kind === 'lute' ? .002 : .0015;
        data[i] = sample * Math.min(1, t / attack, (seconds - t) / .03);
    }
    return data;
}
const beatHookAt = marketStep * 24, beatDuration = marketStep * 32;
const marketSpeed = (kind, note) => 2 ** ((note - marketInstruments[kind][0]) / 12);
function beatSlot(i, count) {
    const spacing = count <= 12 ? 2 : 1;
    return count === 1 ? 0 : Math.round(i / (count - 1) * (24 / spacing - 1)) * spacing;
}
function beatMove(steps, i, count) {
    return steps[count === 1 ? 0 : Math.round(i / (count - 1) * (steps.length - 1))];
}
// Hold each caption through rests. The same swung grid schedules the notes.
// No per-frame score objects, even when the log contains hundreds of actions.
function beatStep(steps, elapsedSeconds) {
    if (!steps.length || !Number.isFinite(elapsedSeconds) || elapsedSeconds < 0 || elapsedSeconds >= beatDuration)
        return null;
    if (elapsedSeconds >= beatHookAt)
        return 'hook';
    const count = Math.min(24, steps.length);
    let i = count - 1;
    while (i > 0 && marketOffset(beatSlot(i, count)) > elapsedSeconds)
        i--;
    return beatMove(steps, i, count);
}
function arrangeBeat(steps, play) {
    // Three bars of the player's work. For long shifts, thin the log evenly
    // in order, keeping both the first action and the final handoff.
    const count = Math.min(24, steps.length);
    let i = 0;
    for (let slot = 0; slot < 24; slot++) {
        const at = marketOffset(slot);
        const cue = i < count && slot === beatSlot(i, count) ? beatMove(steps, i++, count) : null;
        if (slot % 4 === 0) {
            play('bass', [50, 45, 47, 42, 43, 45][slot / 4], at, .035);
            play('drum', 38, at, .035);
        }
        if (slot % 4 === 2)
            play('block', 74, at, .016);
        if (slot % 2 === 1)
            play('shaker', 67, at, .012);
        const phrase = marketTune[slot < 8 ? 0 : slot < 16 ? 1 : 4][1], note = marketNotes[phrase[slot % 8]];
        if (note && (!cue || slot >= 16))
            play('lute', note, at, slot >= 16 ? .039 : .031);
        if (cue)
            replayMove(cue, at, !!note && slot >= 16, play);
    }
    // The last bar leaves the middle register clear for the spoken refrain.
    const finish = beatHookAt;
    for (const slot of [0, 4])
        play('bass', 50, finish + slot * marketStep, .038);
    play('drum', 38, finish, .045);
    play('lute', 69, finish, .026);
    play('lute', 74, finish + 4 * marketStep, .038);
}
function replayMove(cue, at, underHook, play) {
    const [note, voice, pitch] = marketMoves[cue];
    play('lute', note, at, underHook ? .016 : .044);
    play(voice, pitch, at, voice === 'shaker' ? .034 : .047);
    // Close pairs read as shell cracks and crumbles. Paper and brushing drag
    // a softer tail, and the coin rings in a higher register.
    if (cue === 'egg' || cue === 'crisp')
        play(voice, pitch - 4, at + .058, .026);
    if (cue === 'bag' || cue === 'brush' || cue === 'sprinkle')
        play('shaker', 62, at + .084, .021);
    if (cue === 'coin')
        play('lute', 81, at + .073, .027);
}
function playMarketCall(at, play) {
    const pitches = [66, 69, 69, 71, 66], positions = [0, 2, 3, 4, 6];
    for (let i = 0; i < pitches.length; i++)
        play('lute', pitches[i], at + .012 + positions[i] * marketStep / 2, .043);
}
// An isolated, deterministic render. It never opens an audio device or a
// speech service. Use the same instrument waveforms, pitches and score as live.
async function beatWav(steps) {
    if (!steps.length)
        throw new RangeError('No actions to play');
    const rate = 24000, mix = new Float32Array(Math.round(beatDuration * rate));
    const samples = new Map();
    const play = (kind, note, offset, volume) => {
        let data = samples.get(kind);
        if (!data) {
            data = marketWave(kind, rate);
            samples.set(kind, data);
        }
        const speed = marketSpeed(kind, note);
        for (let i = Math.round(offset * rate), p = 0; i < mix.length && p < data.length - 1; i++, p += speed) {
            const k = Math.floor(p);
            mix[i] += (data[k] + (data[k + 1] - data[k]) * (p - k)) * volume;
        }
    };
    arrangeBeat(steps, play);
    playMarketCall(beatHookAt, play);
    const wav = new DataView(new ArrayBuffer(44 + mix.length * 2));
    const label = (at, s) => { for (let i = 0; i < s.length; i++)
        wav.setUint8(at + i, s.charCodeAt(i)); };
    const word = (at, n) => wav.setUint16(at, n, true), size = (at, n) => wav.setUint32(at, n, true);
    label(0, 'RIFF');
    size(4, wav.byteLength - 8);
    label(8, 'WAVEfmt ');
    size(16, 16);
    word(20, 1);
    word(22, 1);
    size(24, rate);
    size(28, rate * 2);
    word(32, 2);
    word(34, 16);
    label(36, 'data');
    size(40, mix.length * 2);
    // Preserve headroom and bound the gain even on sparse takes.
    let peak = 0;
    for (const x of mix)
        peak = Math.max(peak, Math.abs(x));
    const scale = 32767 * Math.min(8, .84 / Math.max(peak, .001));
    for (let i = 0; i < mix.length; i++)
        wav.setInt16(44 + 2 * i, Math.round(mix[i] * scale), true);
    return new Blob([wav.buffer], { type: 'audio/wav' });
}
class Sound {
    constructor() {
        this.ctx = null;
        this.silent = false;
        this.beat = 0;
        this.clock = 0;
        this.musicEnabled = true;
        this.callsEnabled = true;
        this.voices = new Map();
        this.samples = new Map();
        this.replayUntil = 0;
        this.callUntil = 0;
        this.lastAccent = -1;
        this.lastCue = new Map();
        this.lastReward = new Map();
        this.motor = null;
        this.motorGain = null;
        this.noise = null;
        this.sizzle = null;
        this.heatGain = null;
        this.heatFilter = null;
        this.requestedVoices = false;
        this.calling = false;
    }
    get muted() { return this.silent; }
    set muted(value) { this.silent = value; if (value)
        this.hush(); }
    get musicOn() { return this.musicEnabled; }
    set musicOn(value) { this.musicEnabled = value; if (!value)
        this.stopMusic(); }
    get callsOn() { return this.callsEnabled; }
    set callsOn(value) {
        this.callsEnabled = value;
        if (!value) {
            if (this.calling)
                this.stopReview();
            this.cancelLayer('call');
            this.callUntil = 0;
        }
    }
    // Create or resume inside the user gesture. Replay can wait for audio to
    // become available while ordinary cooking input continues synchronously.
    async start() {
        if (this.muted)
            return;
        try {
            if (!this.requestedVoices && typeof speechSynthesis !== 'undefined') {
                this.requestedVoices = true;
                speechSynthesis.getVoices();
            }
        }
        catch { /* Some devices disable speech independently of Web Audio. */ }
        try {
            const Context = globalThis.AudioContext || globalThis.webkitAudioContext;
            if ((!this.ctx || this.ctx.state === 'closed') && Context)
                this.ctx = new Context();
            const ctx = this.ctx;
            if (ctx && ctx.state !== 'running' && ctx.state !== 'closed')
                await ctx.resume();
        }
        catch { /* Cooking remains playable without audio support. */ }
    }
    // Service pauses, visibility changes and portal breaks must silence even
    // sources already scheduled ahead of the current animation frame.
    hush() {
        this.replayUntil = 0;
        this.stopReview();
        this.stopMusic();
        this.cancelLayer();
        this.activity(false);
        this.motorActivity(false);
        this.lastCue.clear();
        this.lastReward.clear();
        this.lastAccent = -1;
    }
    stopMusic() {
        if (this.ctx && this.origin !== undefined && this.beat > 0 && this.origin + marketOffset(this.beat - 1) > this.ctx.currentTime)
            this.beat--;
        this.origin = undefined;
        this.clock = 0;
        this.cancelLayer('music');
    }
    cancelLayer(layer) {
        for (const [voice, entry] of this.voices) {
            if (layer && entry.layer !== layer)
                continue;
            try {
                voice.stop();
            }
            catch { /* Already ended. */ }
            entry.release();
        }
    }
    schedule(src, nodes, at, end, layer = 'cue', done) {
        const release = () => {
            if (!this.voices.delete(src))
                return;
            src.onended = null;
            src.disconnect();
            for (const node of nodes)
                node.disconnect();
            return true;
        };
        this.voices.set(src, { layer, release });
        src.onended = () => { if (release())
            done?.(); };
        src.start(at);
        src.stop(end);
    }
    // A button-triggered miniature uses its own layer. Playback works with
    // background music off and one hush() cancels the music, speech and markers.
    replay(steps, lang) {
        const ctx = this.ctx;
        if (!steps.length || this.muted || !ctx || ctx.state !== 'running')
            return 0;
        this.hush();
        const start = ctx.currentTime, end = start + beatDuration;
        this.replayUntil = end;
        const finish = start + beatHookAt;
        arrangeBeat(steps, (kind, note, offset, volume) => this.instrument(kind, note, start + offset, volume, 'replay'));
        this.replayMarker(finish, () => {
            if (this.replayUntil === end && ctx.currentTime < end - 1)
                this.callout(rushCall(1, /^zh/i.test(lang)), lang);
        });
        this.replayMarker(end, () => {
            if (this.replayUntil === end) {
                this.replayUntil = 0;
                this.stopReview();
            }
        });
        return beatDuration;
    }
    // A silent Web Audio marker follows the render clock even on the results
    // screen, which has no gameplay tick. It cannot outlive its scheduled layer.
    replayMarker(at, done) {
        const ctx = this.ctx, marker = ctx.createOscillator(), gain = ctx.createGain();
        gain.gain.value = 0;
        marker.connect(gain).connect(ctx.destination);
        this.schedule(marker, [gain], at - .01, at, 'replay', done);
    }
    speakReview(text, lang) {
        if (this.muted || !text.trim())
            return;
        this.stopReview();
        this.say(text, lang, false);
    }
    callout(text, lang, instrumental = true) {
        if (this.muted || !this.callsOn || !text.trim() || this.currentLine || this.callUntil > (this.ctx?.currentTime ?? 0))
            return;
        if (!this.say(text, lang, true, instrumental) && instrumental)
            this.callTune();
    }
    say(text, lang, call, instrumental = false) {
        if (typeof speechSynthesis === 'undefined' || typeof SpeechSynthesisUtterance === 'undefined')
            return false;
        try {
            const language = lang.toLowerCase().split(/[-_]/)[0];
            const local = speechSynthesis.getVoices().filter(v => v.localService && v.lang.toLowerCase().split(/[-_]/)[0] === language);
            const voice = local.find(v => v.lang.toLowerCase() === (language === 'zh' ? 'zh-cn' : 'en-us')) || local[0];
            if (!voice)
                return false;
            const line = new SpeechSynthesisUtterance(text);
            line.voice = voice;
            line.lang = voice.lang;
            line.volume = call ? .59 : .65;
            if (call) {
                line.rate = language === 'zh' ? 1.07 : 1.03;
                line.pitch = 1.13;
            }
            const finish = (failed) => {
                if (this.currentLine !== line)
                    return;
                this.currentLine = undefined;
                this.calling = false;
                if (failed && call && instrumental)
                    this.callTune();
            };
            line.onend = () => finish(false);
            line.onerror = () => finish(true);
            this.currentLine = line;
            this.calling = call;
            speechSynthesis.speak(line);
            return true;
        }
        catch {
            this.currentLine = undefined;
            this.calling = false;
            return false;
        }
    }
    stopReview() {
        if (this.currentLine) {
            this.currentLine = undefined;
            this.calling = false;
            try {
                speechSynthesis.cancel();
            }
            catch { }
        }
        this.cancelLayer('call');
        this.callUntil = 0;
    }
    callTune() {
        const ctx = this.ctx;
        if (!ctx || this.muted || !this.callsOn || ctx.state !== 'running')
            return;
        // An instrumental version of the same call for offline devices with no local voice.
        this.callUntil = ctx.currentTime + 2.192;
        playMarketCall(ctx.currentTime, (kind, note, at, volume) => this.instrument(kind, note, at, volume, 'call'));
    }
    instrument(kind, note, at, volume, layer = 'music') {
        const ctx = this.ctx;
        let sample = this.samples.get(kind);
        if (!sample) {
            sample = makeMarketSample(ctx, kind);
            this.samples.set(kind, sample);
        }
        const src = ctx.createBufferSource(), gain = ctx.createGain();
        src.buffer = sample;
        const speed = marketSpeed(kind, note);
        src.playbackRate.value = speed;
        const duck = layer === 'music' && (this.currentLine || at < this.callUntil);
        gain.gain.setValueAtTime(volume * (duck ? .42 : 1), at);
        src.connect(gain).connect(ctx.destination);
        this.schedule(src, [gain], at, at + marketInstruments[kind][1] / speed + .01, layer);
    }
    playStep(step, at, streak, rush) {
        const bar = Math.floor(step / 8) % marketTune.length, slot = step % 8;
        const [root, phrase] = marketTune[bar], note = marketNotes[phrase[slot]];
        const quiet = bar >= 16 && bar < 20 && !rush, cadence = bar % 8 === 7;
        const groove = !quiet && (streak >= 3 || rush), lift = !quiet && (streak >= 5 || rush);
        if (note) {
            const strength = (slot % 2 ? .029 : .036) * (quiet ? .8 : 1);
            this.instrument('lute', note, at, strength);
            if ((bar === 12 || bar === 22) && slot === 2 && at > this.ctx.currentTime + .05)
                this.instrument('lute', note - 3, at - .05, .016);
            if (bar % 4 === 0 && slot === 4 && note === 71 && at > this.ctx.currentTime + .045)
                this.instrument('lute', 69, at - .045, .015);
        }
        if (slot === 0 || slot === 4 && !cadence) {
            const bass = slot === 0 ? root : root + (bar % 2 === 0 ? 7 : 12);
            this.instrument('bass', bass, at, .027);
            if (!quiet && (slot === 0 || lift))
                this.instrument('drum', 38, at, .024);
        }
        if (cadence && slot >= 4)
            return;
        if (!quiet && (slot === 2 || slot === 6))
            this.instrument('block', slot === 2 ? 78 : 74, at, .020);
        if (!groove && !quiet && slot === 7 && bar % 2 === 0)
            this.instrument('lute', root + 19, at, .012);
        if (!quiet && bar % 4 === 1 && slot === 5)
            this.instrument('block', 74, at, .009);
        if (groove && (slot === 3 || slot === 7)) {
            this.instrument('lute', root + 12, at, .012);
            this.instrument('lute', root + 19, at + .018, .009);
        }
        if (lift && slot % 2 === 1 && !(slot === 7 && bar % 2 === 0))
            this.instrument('shaker', slot === 5 ? 68 : 66, at, slot === 5 ? .016 : .010);
        if (streak >= 10 && !quiet && !note && slot === 5)
            this.instrument('lute', root + 24, at, .016);
        if (rush && (slot === 3 || slot === 7)) {
            this.instrument('drum', 45, at, .017);
            if (bar % 2 === 1 && slot === 7)
                this.instrument('block', 81, at + marketStep * .45, .014);
        }
    }
    music(streak, rush) {
        const ctx = this.ctx;
        if (!ctx || this.muted || !this.musicOn || ctx.state !== 'running' || ctx.currentTime < this.replayUntil)
            return;
        const now = ctx.currentTime;
        if (this.origin === undefined)
            this.origin = now + .035 - marketOffset(this.beat);
        // Real time, not frame count, drives tempo. Skip missed notes after a long
        // frame rather than playing a burst. Look ahead less than one eighth note.
        this.beat = Math.max(this.beat, Math.floor((now - this.origin) / marketStep));
        while (this.origin + marketOffset(this.beat) < now - .025)
            this.beat++;
        while (this.origin + marketOffset(this.beat) < now + .17) {
            this.playStep(this.beat, Math.max(now + .002, this.origin + marketOffset(this.beat)), streak, rush);
            this.beat++;
        }
        this.clock = this.origin + marketOffset(this.beat) - now;
    }
    answer(cue) {
        const note = kitchenAccent[cue], now = this.ctx.currentTime;
        if (!note || this.origin === undefined || now - this.lastAccent < .115 || this.currentLine || now < this.callUntil)
            return;
        this.lastAccent = now;
        // Only the quiet musical answer joins the next sixteenth. Real impacts
        // below always fire at the gesture, never after waiting for a beat.
        const grid = marketStep / 2;
        const at = this.origin + Math.ceil((now + .025 - this.origin) / grid) * grid;
        this.instrument('lute', note, at, .017);
    }
    tone(f = 440, d = .1, volume = .035, delay = 0) {
        const ctx = this.ctx;
        if (!ctx || this.muted || ctx.state !== 'running')
            return;
        const o = ctx.createOscillator(), g = ctx.createGain(), at = ctx.currentTime + delay;
        o.type = 'triangle';
        o.frequency.setValueAtTime(f, at);
        g.gain.setValueAtTime(.0001, at);
        g.gain.linearRampToValueAtTime(Math.min(.12, volume), at + .006);
        g.gain.exponentialRampToValueAtTime(.0001, at + d);
        o.connect(g).connect(ctx.destination);
        this.schedule(o, [g], at, at + d + .01);
    }
    noiseBuffer() {
        const ctx = this.ctx;
        if (!this.noise) {
            this.noise = ctx.createBuffer(1, ctx.sampleRate, ctx.sampleRate);
            const data = this.noise.getChannelData(0);
            // The noise generator never consumes gameplay randomness.
            let seed = 431, previous = 0;
            for (let i = 0; i < data.length; i++) {
                seed = (Math.imul(seed, 1664525) + 1013904223) >>> 0;
                previous = previous * .12 + (seed / 2147483648 - 1) * .88;
                data[i] = previous;
            }
        }
        return this.noise;
    }
    burst(duration, frequency, volume, delay = 0, band = false) {
        const ctx = this.ctx;
        if (!ctx || this.muted)
            return;
        const src = ctx.createBufferSource(), filter = ctx.createBiquadFilter(), gain = ctx.createGain(), at = ctx.currentTime + delay;
        src.buffer = this.noiseBuffer();
        filter.type = band ? 'bandpass' : 'highpass';
        filter.frequency.value = frequency;
        filter.Q.value = .7;
        gain.gain.setValueAtTime(.0001, at);
        gain.gain.linearRampToValueAtTime(volume, at + .008);
        gain.gain.exponentialRampToValueAtTime(.0001, at + duration);
        src.connect(filter).connect(gain).connect(ctx.destination);
        this.schedule(src, [filter, gain], at, at + duration + .015);
    }
    // Each finished surface earns one more tap, starting immediately even with
    // music disabled. Keep these marks off the player's recorded action track.
    reward(kind, streak = 0) {
        const ctx = this.ctx;
        if (!ctx || this.muted || ctx.state !== 'running' || ctx.currentTime < this.replayUntil)
            return;
        const now = ctx.currentTime;
        if (now - (this.lastReward.get(kind) ?? -1) < .15)
            return;
        this.lastReward.set(kind, now);
        const level = (this.currentLine || now < this.callUntil) ? .60 : 1;
        const strike = (note, slot, gain) => this.instrument('rim', note, now + slot * marketStep / 4, gain * level, 'cue');
        if (kind === 'batter') {
            strike(74, 0, .057);
        }
        else if (kind === 'egg') {
            strike(78, 0, .043);
            strike(81, 1, .051);
        }
        else if (kind === 'sauce') {
            strike(81, 0, .042);
            strike(83, 1, .032);
            strike(86, 3, .049);
        }
        else {
            // Double the coin jingle one octave below it. Extend the answer at
            // streak milestones, keeping the last accent within half a beat.
            strike(69, 0, .041);
            strike(74, 1, .044);
            if (streak >= 3)
                strike(78, 2, .035);
            if (streak >= 5)
                strike(81, 3, .031);
            if (streak >= 10)
                strike(86, 4, .044);
        }
    }
    catchPan() {
        if (this.muted || !this.ctx || this.ctx.state !== 'running')
            return;
        // Short metal contact, followed by the softer landing on the iron.
        this.burst(.04, 3760, .049, 0, true);
        this.burst(.065, 1350, .047, .022, true);
        this.burst(.14, 460, .070, .06);
    }
    play(cue) {
        if (this.muted || !this.ctx || this.ctx.state !== 'running')
            return;
        const now = this.ctx.currentTime;
        if (now - (this.lastCue.get(cue) ?? -1) < .038)
            return;
        this.lastCue.set(cue, now);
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
                this.burst(.06, 1750, .035, 0, true);
                for (let n = 0; n < 4; n++)
                    this.burst(.045 + n * .015, 2400 + n * 500, .06 - n * .009, .34 + n * .046);
                break;
            case 'spread':
                this.burst(.15, 820, .041, 0, true);
                break;
            case 'brush':
                this.burst(.11, 1020, .035, 0, true);
                this.burst(.07, 1340, .019, .075, true);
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
                this.tone(880, .2, .03);
                this.tone(1174.66, .28, .023, .075);
                this.tone(1479.98, .17, .013, .14);
                break;
            case 'slap':
                this.burst(.1, 550, .08, 0, true);
                break;
            case 'error':
                this.tone(160, .13, .025);
                break;
        }
        this.answer(cue);
    }
    activity(cooking, dragging = false, sauce = false, pan) {
        const ctx = this.ctx;
        if (!ctx)
            return;
        if (!cooking || this.muted || ctx.state !== 'running') {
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
        // Modulate the same noise loop as the batter dries. The crackles use pan time
        // so a heavy griddle stays quiet longer and pausing cuts every pop at once.
        const heat = pan?.heat ?? cookTimes.ready;
        const wet = Math.max(0, 1 - heat / cookTimes.ready);
        const warning = pan ? Math.min(1, Math.max(0, 1 - (pan.scorchAt - heat) / 8)) : 0;
        const burn = pan ? Math.min(1, Math.max(0, (heat - pan.scorchAt) / (pan.charAt - pan.scorchAt))) : 0;
        const pop = Math.max(0, Math.sin(heat * 26 + 1.6 * Math.sin(heat * 8))) ** 8;
        const crackle = (.003 + .009 * wet + .044 * warning) * (1 - burn) * pop;
        const frequency = dragging ? (sauce ? 900 : 1500) : 2600 - 1450 * wet + 1260 * warning - 2950 * burn;
        const volume = (dragging ? .026 : .010) + wet * .007 + warning * .005 + crackle;
        this.heatFilter.frequency.setTargetAtTime(frequency, ctx.currentTime, .06);
        this.heatGain.gain.setTargetAtTime(volume * (1 - burn * .85), ctx.currentTime, crackle > .005 ? .009 : .04);
    }
    motorActivity(on) {
        const ctx = this.ctx;
        if (!ctx)
            return;
        if (!on || this.muted || ctx.state !== 'running') {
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
    tick(_dt, cooking, dragging = false, sauce = false, pan, streak = 0, rush = false) {
        this.activity(cooking, dragging, sauce, pan);
        this.music(streak, rush);
    }
}







{ foldTarget };
function rushGoalText(g, zh) {
    const pace = g.pace;
    if (!pace)
        return zh ? '挑战得分' : 'Rush score';
    const delta = pace.delta;
    if (g.reaction && delta && g.cooking.stage === 'empty') {
        // A faster miss must not look like a lead. Compare points first.
        if (delta.points < 0)
            return zh ? '同单差 ' + (-delta.points) + ' 分' : delta.points + ' vs best';
        if (!g.reaction.points)
            return zh ? '同单失手' : 'Missed order';
        if (delta.points > 0)
            return zh ? '同单 +' + delta.points + ' 分' : '+' + delta.points + ' vs best';
        if (delta.seconds !== 0) {
            const seconds = Math.abs(delta.seconds).toFixed(1);
            return zh ? '同单' + (delta.seconds > 0 ? '快 ' : '慢 ') + seconds + ' 秒' : seconds + 's ' + (delta.seconds > 0 ? 'ahead' : 'behind');
        }
        return zh ? '追平同单' : 'On pace';
    }
    const chase = g.rush && !g.ended && g.target && pace.chase(g.rush.orders, g.rush.duration - g.time);
    if (chase) {
        if (chase.missed)
            return zh ? '这单可追分' : 'Chance to gain!';
        const seconds = Math.abs(chase.seconds).toFixed(1);
        if (!g.rushLive)
            return zh ? '首单目标 ' + seconds + ' 秒' : 'First goal ' + seconds + 's';
        if (chase.seconds < 0)
            return zh ? '同单慢 ' + seconds + ' 秒' : seconds + 's behind';
        return zh ? '追平还剩 ' + seconds + ' 秒' : 'Match in ' + seconds + 's';
    }
    const { target, remaining, personal } = pace.goal;
    if (personal)
        return zh ? '差 ' + remaining + ' 分破纪录' : remaining + ' to beat best';
    return zh ? '目标 ' + target + ' 分' : 'Goal ' + target;
}
function rushResultText(g, zh) {
    if (!g.pace || !g.rush)
        return '';
    if (!g.rush.orders)
        return zh ? '先试一张甜酱薄脆，刷满能拿 150 分起' : 'Try a fully brushed crisp for 150+';
    const missed = g.pace.firstMiss;
    if (missed)
        return zh ? '第 ' + missed + ' 单没得分，下次看准配料和火候' : 'Order ' + missed + ' scored 0. Check toppings and heat.';
    if (g.rush.perfect < g.rush.correct)
        return zh ? '下次刷满蛋和酱，每单多拿 50 分' : 'Cover the egg and sauce for +50';
    if (g.rush.correct < g.rush.orders)
        return zh ? '先对小票，连对两单多拿 10 分' : 'Check each ticket for a +10 chain';
    const goal = g.pace.goal;
    if (goal.personal)
        return zh ? '再拿 ' + goal.remaining + ' 分，刷新纪录' : 'Just ' + goal.remaining + ' points from a record';
    return zh ? '再拿 ' + goal.remaining + ' 分，冲到 ' + goal.target + ' 分' : goal.remaining + ' more points to reach ' + goal.target;
}
function coatingStatus(p, zh) {
    const egg = p.stage === 'egg' && p.eggLayers.length;
    const sauce = ['flipped', 'folding', 'folded'].includes(p.stage) && p.activeSauce;
    if (!egg && !sauce && p.stage !== 'batter')
        return null;
    const value = egg ? p.eggSpread : sauce ? p.sauce : p.spread;
    const label = egg ? (zh ? '摊蛋' : 'Egg') : sauce ? (zh ? '刷酱' : 'Sauce') : (zh ? '面糊' : 'Batter');
    const missing = sauce && value === 1 && missingBrush(p);
    const text = label + ' ' + Math.floor(value * 100) + '%' + (missing ? (missing === 'chili' ? (zh ? ' · 还缺辣' : ' · Add chili') : (zh ? ' · 还缺甜' : ' · Add sweet')) : value === 1 ? ' ✓' : '');
    return { text, value };
}
function coatingReview(r, zh) {
    const { egg, sauce, full } = r.craft;
    if (full || (!r.points && (!r.earned || r.receipt.deductions.some(d => d.reason !== 'cold'))))
        return '';
    const gaps = [];
    if (egg !== null && egg < 1)
        gaps.push((zh ? '蛋 ' : 'Egg ') + Math.floor(100 * egg) + '%');
    if (sauce !== null && sauce < 1)
        gaps.push((zh ? '酱 ' : 'Sauce ') + Math.floor(100 * sauce) + '%');
    if (!gaps.length && sauce === 1)
        return zh ? '双酱各刷一笔' : 'Brush with both sauces';
    return gaps.join(' · ');
}
function serviceLine(g, r, zh) {
    if (!g.rush)
        return receiptLine(r, zh);
    if (!r.points)
        return zh ? '本单 0 分 · 再来一张！' : '0 points · Try the next one!';
    const combo = Math.min(5, g.rush.chain - 1) * 10, skill = r.craft.full ? 50 : 0, speed = r.points - 100 - combo - skill;
    return ['+' + r.points + (zh ? ' 分' : ' pts'), skill ? (zh ? '涂满 +50' : 'Full +50') : '', speed ? (zh ? '快手 +' : 'Speed +') + speed : '', combo ? (zh ? '连单 +' : 'Chain +') + combo : ''].filter(Boolean).join(' · ');
}
function showReview(g) {
    // The next pan is playable immediately. Don't keep pitching it once the
    // player has accepted it, or change the duration in the timed challenge.
    return !!g.rush || g.tutorial || g.cooking.stage === 'empty';
}
// At most one achievable reward on the next real service. A previously
// earned sticker, a skipped streak or a practice ticket cannot promise one.
function nextReward(g, zh) {
    if (!g.started || g.tutorial || g.rush || g.ended || g.guidedOrder || !g.target || g.cooking.stage !== 'empty')
        return '';
    const stamp = stampLevels.find(n => n === g.streak + 1 && n > g.profile.recordStreak);
    if (stamp)
        return zh ? '再连对 1 张 · ' + stampName(stamp, true) : 'Chain +1 · ' + stampName(stamp, false);
    const { events, festival, owned } = g.profile;
    if (events[festival] === 5 && !owned.includes(festival + '-reward')) {
        const gift = decorations.find(d => d.id === festival + '-reward');
        return zh ? '再做对 1 张 · 得' + gift.zh.split(' · ').pop() : '1 more · ' + gift.en.split(' · ').pop();
    }
    return '';
}
function serviceBadge(g, r, zh) {
    if (g.rush || g.tutorial)
        return '';
    if (r.stamp)
        return '★ ' + stampName(r.stamp, zh) + (r.bonus ? '  ·  +' + r.bonus + (zh ? ' 连单分' : ' combo pts') : '');
    if (r.receipt.special)
        return zh ? '招牌做对啦！' : 'House special!';
    if (g.target?.special && r.customer.storySlot === 0 && g.story?.step === 2) {
        return g.target.special === 'egg' ? (zh ? '同事来了，试试双蛋同摊' : 'Next · Twin eggs') : (zh ? '同事来了，试试双脆咔嚓' : 'Next · Snap crisps');
    }
    if (r.customer.storySlot === 0 && g.openingMove === 'herbs' && g.streak === 1) {
        return (zh ? '下一张最高 ¥' : 'Next up to ¥') + g.openingCeiling + (zh ? ' · 连对有小费' : ' · Chain tip!');
    }
    const combo = r.bonus ? '+' + r.bonus + (zh ? ' 连单分' : ' combo pts') : '';
    if (combo && g.streak === 2 && g.profile.recordStreak < 3 && g.openingMove === 'sweep') {
        return combo + (zh ? ' · 再对一张拿贴纸' : ' · 1 more for ★');
    }
    return combo;
}
function serviceStats(g, step, zh) {
    const seconds = Math.ceil(g.time);
    const clock = Math.floor(seconds / 60) + ':' + String(seconds % 60).padStart(2, '0');
    if (g.rush)
        return [[zh ? '挑战得分' : 'Rush score', String(g.rush.score)], ['剩余时间', g.rushLive ? clock : zh ? '倒糊开表' : 'Pour to start'], [zh ? '连续出餐' : 'Chain', '×' + g.rush.chain]];
    return [['今日收入', '¥ ' + g.money], [g.tutorial ? '新手练习' : '剩余时间', g.tutorial ? step + ' / ' + tutorialStepCount : clock], ['顾客满意', g.ratings.length ? g.satisfaction + '%' : '—']];
}
// Use the same projection for the zoomed-in griddle and pointer coordinates.
const trialView = { x: 332, y: 322, w: 640, h: 360 };
function trialPoint(u, v) {
    return { x: trialView.x + u * trialView.w, y: trialView.y + v * trialView.h };
}
const griddle = { x: 640, y: 505, rx: 205, ry: 94 };
function insideGriddle(x, y) { return ((x - griddle.x) / griddle.rx) ** 2 + ((y - griddle.y) / griddle.ry) ** 2 <= 1; }
function rimGrab(p) {
    const edge = Math.abs(p.x - griddle.x);
    return edge >= griddle.rx - 2 && edge <= griddle.rx + 49 && Math.abs(p.y - griddle.y) <= 54;
}
function rimSweep(start, end) {
    const inward = (end.x - start.x) * Math.sign(griddle.x - start.x);
    return rimGrab(start) && inward >= 74 && Math.abs(end.y - start.y) < 65 && insideGriddle(end.x, end.y);
}
class CrispSnap {
    constructor(pan, guest) {
        this.pan = pan;
        this.guest = guest;
        this.origin = null;
        this.done = false;
    }
    // The initial press already added one piece. A single tap must always
    // stay a single tap, even on tickets that ask for two.
    static start(g) {
        return !g.rush && !g.tutorial && g.target?.recipe.crisp === 2 &&
            g.cooking.ingredients.crisp === 1 && g.inventory.stock.crisp > 0 && g.cooking.stage === 'flipped' ?
            new CrispSnap(g.cooking, g.target.id) : null;
    }
    get aimed() { return !!this.origin; }
    advance(g, point) {
        if (this.done || this.pan !== g.cooking || g.target?.id !== this.guest ||
            !g.started || g.ended || g.paused || this.pan.stage !== 'flipped' ||
            this.pan.ingredients.crisp !== 1 || !g.inventory.stock.crisp) {
            this.done = true;
            return false;
        }
        const { x, y } = point;
        if (!insideGriddle(x, y)) {
            this.origin = null;
            return false;
        }
        if (!this.origin) {
            if (Math.abs(x - 640) < 46 && Math.abs(y - 502) < 46)
                this.origin = { x, y };
            return false;
        }
        if (Math.abs(y - this.origin.y) > 48) {
            this.origin = null;
            return false;
        }
        if (Math.abs(x - this.origin.x) < 72 || Math.abs(x - 640) < 66)
            return false;
        this.done = true;
        const stock = g.inventory.stock.crisp;
        g.addFood('crisp');
        if (g.inventory.stock.crisp !== stock - 1)
            return false;
        this.pan.snappedFor = this.guest;
        return true;
    }
}
// The ordinary inward stroke always flips. Keeping that same finger down
// through the centre and drawing the blade back under the pancake is optional.
class FlipReturn {
    constructor(pan, guest, side) {
        this.pan = pan;
        this.guest = guest;
        this.side = side;
        this.finished = false;
        this.reached = false;
    }
    static start(g, from, to) {
        return g.catchAvailable && g.target && g.cooking.canFlip(g.requiredEggs) && rimSweep(from, to) ?
            new FlipReturn(g.cooking, g.target, Math.sign(from.x - griddle.x)) : null;
    }
    live(g) {
        return !this.finished && g.catchAvailable && this.pan === g.cooking && this.guest === g.target &&
            this.pan.stage === 'flipped' && this.pan.flippedFor <= FlipReturn.windowSeconds && !this.pan.caughtFor;
    }
    advance(g, p) {
        const depth = (p.x - griddle.x) * this.side;
        if (!this.live(g) || !Number.isFinite(p.x + p.y) || Math.abs(p.y - griddle.y) > 64 || Math.abs(depth) > 266) {
            this.finished = true;
            return false;
        }
        if (depth <= FlipReturn.reach)
            this.reached = true;
        if (!this.reached || depth < FlipReturn.back)
            return false;
        this.finished = true;
        this.pan.caughtFor = this.guest.id;
        return true;
    }
}
FlipReturn.windowSeconds = .95;
FlipReturn.reach = 48;
FlipReturn.back = 139;
// Only a stroke which already touched the iron can use the small lip.
// Leaving it completely still breaks contact and prevents a painted bridge.
function brushContact(p) {
    const r = Math.hypot((p.x - 640) / 205, (p.y - 505) / 94);
    if (!Number.isFinite(r) || r > 1.12)
        return null;
    if (r <= 1)
        return p;
    return { x: 640 + (p.x - 640) * .998 / r, y: 505 + (p.y - 505) * .998 / r };
}
// A swift tray-to-iron motion can pass through the centre between samples.
// Project the contact onto that actual path. The player still has to pull
// the shell apart and return to the yolk to start spreading the egg.
const eggDistance = (p) => Math.hypot(p.x - 640, (p.y - 502) * 1.45);
function carriedEggContact(start, end) {
    if (!insideGriddle(end.x, end.y))
        return null;
    const dx = end.x - start.x, dy = (end.y - start.y) * 1.45;
    const k = Math.max(0, Math.min(1, ((640 - start.x) * dx + (502 - start.y) * 1.45 * dy) / (dx * dx + dy * dy || 1)));
    const x = start.x + k * dx, y = start.y + k * (end.y - start.y);
    return eggDistance({ x, y }) < 34 ? { x, y } : null;
}
// The first contact cracks the shell once. While a tray drag is still
// approaching the centre, move its anchor to the closest point the finger
// actually reached. Otherwise slow drags leave the yolk on the entry rim.
function carryEgg(pan, from, to, crack) {
    const held = pan.heldEgg;
    if (!held)
        return false;
    const hit = carriedEggContact(from, to);
    if (held.phase === 'held')
        return !hit || crack(hit);
    if (!hit || pan.eggGrabX === null)
        return false;
    if (eggDistance(hit) < eggDistance(held)) {
        held.x = pan.eggGrabX = hit.x;
        held.y = hit.y;
    }
    return true;
}
function yolkCrossing(start, end, yolk) {
    // A fast return through the yolk can fall between two pointer samples.
    if (!insideGriddle(start.x, start.y) || !insideGriddle(end.x, end.y))
        return null;
    const dx = end.x - start.x, dy = (end.y - start.y) * 2.2;
    const k = Math.max(0, Math.min(1, ((yolk.x - start.x) * dx + (yolk.y - start.y) * 2.2 * dy) / (dx * dx + dy * dy || 1)));
    const x = start.x + k * dx, y = start.y + k * (end.y - start.y);
    return Math.hypot(x - yolk.x, (y - yolk.y) * 2.2) < 38 ? { x, y } : null;
}
function edgeDirection(start, end) {
    const across = Math.abs(end.x - start.x), up = start.y - end.y;
    if (Math.hypot(across, up) < 9)
        return 'pending';
    return up > across * 1.15 ? 'fold' : 'brush';
}
// A bag can pick up a complete pancake in one upward sweep. Keep the
// ordinary fold available even on an unfinished or deliberately wrong order.
function canSweep(g) {
    const p = g.cooking;
    return g.started && !g.ended && !g.paused && !g.tutorial && p.canFold() && !missingBrush(p) && g.matchesTicket;
}
// The folded bundle is shorter than the full pancake. Keep the tool rail,
// the next pan and the ticket strip outside this direct pickup area.
function onFold(p) {
    return Math.abs(p.x - 640) <= 125 && Math.abs(p.y - 503) <= 69;
}
// The bag has to touch the pancake. Interpolate at the crease so an angled
// throw to a guest is judged on the folding part of its path only.
function sweepFold(p, from, to) {
    if (!Number.isFinite(from.x + from.y + to.x + to.y))
        return false;
    const edge = foldTarget.y, end = edge - 92;
    const cross = (y) => from.x + (to.x - from.x) * (from.y - y) / (from.y - to.y || 1);
    if (p.stage === 'flipped') {
        if (!insideGriddle(to.x, to.y) || to.y > edge || from.y < edge || to.y >= from.y)
            return false;
        if (!p.beginFold(cross(edge), edge))
            return false;
    }
    if (!p.foldDragging)
        return false;
    if (to.y <= end && from.y > end)
        return p.pullFold(cross(end), end);
    return p.pullFold(to.x, to.y);
}
const stations = {
    batter: { x: 18, y: 330, w: 148, h: 130 }, sweet: { x: 174, y: 370, w: 89, h: 81 }, chili: { x: 274, y: 370, w: 89, h: 81 },
    scallion: { x: 17, y: 469, w: 174, h: 67 }, cilantro: { x: 17, y: 543, w: 174, h: 65 }, sesame: { x: 17, y: 615, w: 174, h: 64 },
    egg: { x: 202, y: 466, w: 162, h: 107 }, crisp: { x: 203, y: 579, w: 157, h: 51 }, pork: { x: 203, y: 637, w: 157, h: 49 },
    chicken: { x: 944, y: 329, w: 314, h: 69 }, ham: { x: 944, y: 403, w: 314, h: 65 }, sausage: { x: 944, y: 473, w: 314, h: 65 },
    lettuce: { x: 944, y: 543, w: 314, h: 67 }, youtiao: { x: 944, y: 615, w: 314, h: 67 },
};
function stationRect(index) { return stations[foods[index][0]]; }
// Require a deliberate entry into the other tray, not a tremor on its rim.
function inHerbTray(food, x, y, box = stations[food]) {
    const u = (x - box.x) / box.w, v = (y - box.y) / box.h;
    return u >= .12 && u <= .88 && v >= .14 && v <= .86;
}
// Swiping up a wet, unfinished order paints the bottom instead of sealing
// the pancake with food still missing. The fold tool is always available.
function brushBeforeFold(g) {
    const p = g.cooking;
    return p.stage === 'flipped' && !!p.activeSauce && p.sauce < 1 && !canSweep(g);
}
function pullToGuest(p, from, to) {
    const grab = p.foldGrab;
    if (!grab)
        return false;
    const crease = grab.y - 92;
    if (from.y > crease && to.y < crease) {
        const x = from.x + (to.x - from.x) * (from.y - crease) / (from.y - to.y);
        return p.pullFold(x, crease);
    }
    return p.pullFold(to.x, to.y);
}
const ticketSpace = { x: 386, y: 329, w: 508, h: 59 };
const toolIds = ['scrape', 'flip', 'fold', 'bag', 'discard'];
function toolRect(index) { return { x: 369 + index * 111, y: 631, w: 101, h: 51 }; }
// The last wet edges are the actual unpainted sectors. Never advance the
// dough from the hint, or assume the remaining two sectors are adjacent.
function batterGaps(p) {
    if (p.stage !== 'batter' || p.spread < 14 / 16)
        return [];
    const gaps = [];
    p.batterSectors.forEach((painted, i) => { if (!painted)
        gaps.push(i); });
    return gaps;
}
// A short, skippable demonstration in the same coordinate system as input.
// These points are only drawn. They never enter the player's stroke history.
function idleGesture(g, seconds, action = nextAction(g)) {
    if (!Number.isFinite(seconds) || seconds < 2.4 || !g.started || g.ended || g.paused)
        return null;
    const t = (seconds - 2.4) % 6;
    if (t >= 1.85)
        return null;
    const p = g.cooking, held = p.heldEgg, path = [];
    let duration = 1.38;
    const point = (x, y) => path.push({ x, y });
    if (held) {
        if (held.phase === 'held') {
            point(640, 490);
            point(640, 504);
        }
        else {
            point(held.x, held.y - 19);
            point(held.x + (held.x > 650 ? -89 : 89), held.y - 19);
        }
    }
    else if (action.focus.includes('flip') && g.catchAvailable && p.canFlip(g.requiredEggs) && !action.focus.includes('scrape')) {
        duration = 1.02;
        point(414, 505);
        point(640, 505);
        point(447, 505);
    }
    else if (action.focus.includes('fold:edge')) {
        point(foldTarget.x, foldTarget.y);
        point(foldTarget.x, foldTarget.y - 110);
    }
    else if (action.focus.includes('scrape')) {
        const gap = p.gapTarget;
        if (p.stage === 'batter') {
            const first = Math.max(0, p.batterSectors.indexOf(false)), small = batterGaps(p).length > 0;
            const angle = (first + .5) * Math.PI / 8;
            const steps = small ? 6 : 32;
            for (let i = 0; i <= steps; i++) {
                const a = angle + (small ? (i - 3) * .115 : i * Math.PI / 16);
                point(640 + 143 * Math.cos(a), 505 + 62 * Math.sin(a));
            }
        }
        else if (gap) {
            point(640 + (gap.x - 640) * .55, 502 + (gap.y - 502) * .55);
            point(gap.x, gap.y);
        }
        else if (p.stage === 'egg' && p.eggLayers.length && p.eggSpread < 1) {
            const egg = p.eggLayers.reduce((a, b) => a.spread <= b.spread ? a : b);
            point(egg.x, egg.y);
            for (const [width, height] of [[145, 63], [73, 32]]) {
                for (let i = 0; i <= 24; i++) {
                    const a = i * Math.PI / 12;
                    point(640 + Math.cos(a) * width, 502 + Math.sin(a) * height);
                }
            }
            point(640, 502);
        }
        else if (p.stage === 'flipped' && p.activeSauce) {
            point(510, 458);
            point(770, 458);
            point(813, 488);
            point(467, 488);
            point(469, 518);
            point(811, 518);
            point(766, 548);
            point(514, 548);
        }
    }
    if (path.length < 2)
        return null;
    const opacity = Math.min(1, t * 6, (1.85 - t) * 4);
    return { path, progress: Math.min(1, Math.max(0, (t - .16) / duration)), opacity };
}
function nextAction(g, turn, queued = false) {
    if (g.tutorial)
        return tutorialAction(g);
    if (turn?.live(g))
        return { step: 2, key: '回铲接饼', detail: turn.reached ? '别松手，拉回起手的锅边' : '保持按住，往饼心划', focus: [], progress: 0 };
    const p = g.cooking, c = g.target;
    if (p.heldEgg)
        return eggAction(g, 2);
    if (g.started && !g.ended && !c && (p.stage === 'empty' || p.stage === 'egg')) {
        const reserved = g.customers[0];
        return { step: p.stage === 'empty' ? 1 : 2, key: reserved ? '订单在另一口锅' : '等客人到摊',
            detail: reserved ? '点客人，回到接单的锅' : '客人来了再看订单加蛋', focus: reserved ? ['customer:' + reserved.id] : [], progress: 0 };
    }
    if (c && g.missedEgg && p.doneness !== 'charred') {
        const change = g.customers.length > 1;
        return { step: p.stage === 'flipped' ? 3 : 4, key: '翻面后不能补蛋', detail: p.stage === 'bagged' ? '点对的客人交餐，错单会折价' : change ? '点回原来的客人，或重做' : '可折价出餐，或点两次丢弃',
            focus: [], progress: 0 };
    }
    if (c && !g.guidedOrder && !g.rush && (p.stage === 'flipped' || p.stage === 'egg' && p.canFlip(g.requiredEggs))) {
        const flip = p.stage === 'egg', focus = flip ? ['flip'] : ['fold:edge'];
        if (p.doneness === 'charred')
            return { step: 3, key: '饼糊透了', detail: '点两次丢弃，重新摊一张', focus: ['discard'], progress: 0 };
        if (g.fixedExtra && !g.extraFilling && isPlain(c.recipe))
            return { step: flip ? 2 : 3, key: '白饼多放了料',
                detail: flip ? '可翻面折价卖，或点两次丢弃' : '可折价出餐，或点两次丢弃', focus, progress: 1 };
        if (p.doneness === 'scorched' && (flip || isPlain(c.recipe)))
            return { step: flip ? 2 : 3, key: '边缘焦了',
                detail: flip ? '快翻面，焦边没有小费' : '趁热出餐，焦边没有小费', focus, progress: 1 };
    }
    if (p.stage === 'empty') {
        if (!g.inventory.stock.batter && !g.rush)
            return { step: 1, key: '面糊用完了', detail: g.inventory.refill ? '补货车正在路上' : '点右侧老板补货', focus: ['boss'], progress: 0 };
        const move = g.openingMove;
        const pour = circleToPour(g);
        if (c && pour && g.catchAvailable && isPlain(c.recipe)) {
            return { step: 1, key: '白饼 · 回铲接饼', detail: '只摊面糊，翻面时试试回铲', focus: ['food:batter'], progress: 0 };
        }
        if (c?.special && pour)
            return { step: 1, key: c.special === 'egg' ? '招牌 · 双蛋同摊' : '招牌 · 双脆咔嚓',
                detail: c.special === 'egg' ? '绕圈起饼，两蛋一起摊满 +¥1' : '绕圈起饼，双脆一划放齐 +¥1', focus: ['food:batter'], progress: 0 };
        const [key, detail] = !pour ? ['倒入面糊', '从面糊壶拖到铁板，顺势绕圈'] :
            move === 'herbs' ? ['第 2 张 · 双料连撒', '摊好蛋，从葱花划到香菜'] :
                move === 'sweep' ? ['第 3 张 · 一笔出餐', '别放香菜，饼底上划递给老李'] :
                    move === 'eggs' ? ['第 4 张 · 双蛋同摊', '先打两颗蛋，再一起摊满'] :
                        ['摊开煎饼', '直接在锅里绕圈，也能从壶起手'];
        return { step: 1, key, detail, focus: ['food:batter'], progress: 0 };
    }
    if (p.stage === 'batter' && rotorWorking(g))
        return { step: 1, key: '自动摊开中', detail: '旋转刮板正在绕圈，可先接单或补货', focus: [], progress: p.spread };
    if (batterGaps(p).length)
        return { step: 1, key: '补齐饼边', detail: '沿发亮的缺口补一划', focus: ['scrape'], progress: p.spread };
    if (p.stage === 'batter')
        return { step: 1, key: '摊开煎饼', detail: '按住铁板绕圈移动，让面糊铺满', focus: ['scrape'], progress: p.spread };
    if (p.stage === 'egg') {
        if ((g.openingMove === 'eggs' || c?.special === 'egg') && g.needsEgg && p.eggSpread === 0)
            return {
                step: 2, key: p.eggLayers.length ? '再来一颗蛋' : '双蛋同摊', detail: '先打两颗蛋，再一起摊满', focus: ['food:egg'], progress: 0
            };
        if (c && !g.requiredEggs && !p.ingredients.egg) {
            return g.flipperActive ?
                { step: 2, key: '无蛋自动翻面', detail: '这单不加蛋，摊匀就会翻面', focus: [], progress: 1 } :
                { step: 2, key: '不用加蛋', detail: g.catchAvailable ? '锅边划到饼心，拉回接住 +¥2' : '从饼侧向内一铲，或点铲子翻面', focus: ['flip'], progress: 1 };
        }
        if (g.flipperActive && c) {
            if (g.needsEgg)
                return { step: 2, key: '按订单加蛋', detail: '摊匀所有鸡蛋后自动翻面', focus: ['food:egg'], progress: 0 };
            return { step: 2, key: '摊匀后自动翻面', detail: '从蛋黄开始拖动，小料翻面后也能加', focus: ['scrape'], progress: p.eggSpread };
        }
        if (g.needsEgg)
            return { step: 2, key: '按订单加蛋', detail: g.openingMove === 'herbs' ? '蛋拖到饼心，横拉开壳再划回来' : '点蛋盘拿蛋，饼面敲开，横拉蛋壳', focus: ['food:egg'], progress: 0 };
        if (p.eggLayers.length && p.eggSpread < 1) {
            const ready = p.canFlip(g.requiredEggs);
            return { step: 2, key: '抹匀鸡蛋', detail: ready ? '可以翻面了，补满蛋液有奖' : '从蛋黄起手，向饼边一圈圈摊开', focus: ready ? ['scrape', 'flip'] : ['scrape'], progress: p.eggSpread };
        }
        if (wantsHerbPair(g))
            return { step: 2, key: '双料连撒', detail: '从葱花划到香菜，也能分开点', focus: ['food:scallion', 'food:cilantro'], progress: 1 };
        const herbs = foods.filter(([id]) => ['scallion', 'sesame', 'cilantro'].includes(id) && (c?.recipe[id] || 0) > (p.ingredients[id] || 0)).map(([id]) => 'food:' + id);
        return herbs.length ? { step: 2, key: '撒上小料', detail: '现在撒煎出香味，翻面后也能加', focus: herbs, progress: 1 } :
            { step: 2, key: '可以翻面了', detail: g.catchAvailable ? '锅边划到饼心，拉回接住 +¥2' : '从饼侧向内一铲，或点铲子翻面', focus: ['flip'], progress: 1 };
    }
    if (p.stage === 'flipped') {
        const extra = g.extraFilling;
        if (extra)
            return { step: 3, key: '夹走多放的料', detail: '点小票里的红色食材，可取下一份', focus: ['order:' + extra], progress: 0 };
        if (c && isPlain(c.recipe) && !p.ingredients.egg) {
            if (g.protectRaw && canSweep(g) && p.doneness === 'raw')
                return { step: 3, key: '一笔出餐', detail: '饼底上划到客人，熟了自动递出', focus: ['fold:edge', 'bag'], progress: 0 };
            return p.doneness === 'raw' ?
                { step: 3, key: '白饼还没熟', detail: '等饼面变金黄再装袋，生饼不收钱', focus: [], progress: 0 } :
                { step: 3, key: '白饼可以折了', detail: '不用加料，从饼底向上折', focus: ['fold', 'fold:edge'], progress: 0 };
        }
        const needed = foods.filter(([id]) => id !== 'batter' && (c?.recipe[id] || 0) > (p.ingredients[id] || 0)).map(([id]) => 'food:' + id);
        const missing = missingBrush(p);
        if (missing && missing !== p.activeSauce && p.strokes.some(m => m.sauce === p.activeSauce)) {
            return { step: 3, key: '换一把酱刷', detail: missing === 'sweet' ? '点甜酱碗换刷，不会多加酱' : '点辣酱碗换刷，不会多加酱', focus: ['food:' + missing, 'order:' + missing], progress: p.sauce };
        }
        if (p.activeSauce && (missing || p.sauce < .65)) {
            if (p.sauce === 1 && missing)
                return { step: 3, key: '刷匀酱料', detail: '两种酱各刷一笔就能拿满涂奖励', focus: ['scrape'], progress: p.sauce };
            return sauceBrushAction(p.sauce, 3);
        }
        if (wantsHerbPair(g))
            return { step: 3, key: '双料连撒', detail: '从葱花划到香菜，也能分开点', focus: needed, progress: 0 };
        if (c?.recipe.crisp === 2 && !g.rush && !g.tutorial && needed.includes('food:crisp') &&
            needed.every(k => k === 'food:crisp') && !p.ingredients.crisp && g.inventory.stock.crisp >= 2) {
            return { step: 3, key: '双脆咔嚓', detail: getLanguage() === 'zh' ? '拖' + foodLabel('crisp', g.profile.mode === 'tianjin') + '到饼心，再横划' : 'Drag to center, then swipe across', focus: needed, progress: 0 };
        }
        if (!needed.length && canSweep(g) && g.openingMove === 'sweep') {
            return { step: 3, key: '一笔出餐', detail: '从饼底向上划到老李，松手递出', focus: ['fold:edge'], progress: 0 };
        }
        if (!needed.length && canSweep(g) && (!p.activeSauce || p.sauce === 1) && (g.rush || g.served)) {
            return { step: 3, key: '向上折饼', detail: '从饼底上划到客人，或用纸袋递出', focus: ['fold:edge', 'bag'], progress: 0 };
        }
        return { step: 3, key: needed.length ? '补齐订单配料' : '向上折饼', detail: needed.length ? '发光的食材是这张订单还缺的' : p.activeSauce && p.sauce < 1 ? '可直接上折，也能补满酱面拿奖励' : '按住饼的下沿，向上拖拢', focus: needed.length ? needed : ['fold', 'fold:edge'], progress: 0 };
    }
    const missed = g.foldOmissions;
    if (missed.length && !p.foldDragging) {
        const id = missed[0], name = foodLabel(id, g.profile.mode === 'tianjin'), zh = getLanguage() === 'zh';
        if (missed.some(food => !g.inventory.stock[food])) {
            if (g.rush)
                return { step: 3, key: '还缺配料', detail: '食材用完了，点两次丢弃重做', focus: ['discard'], progress: 0 };
            return { step: 3, key: '还缺配料', detail: g.inventory.refill ? '补货车正在路上' : '点右侧老板补货', focus: ['boss'], progress: 0 };
        }
        return { step: 3, key: '还缺配料', detail: zh ? '点' + name + '，展开补上' : 'Tap ' + name + ' to unfold and add it',
            focus: [...missed.map(food => 'food:' + food), 'fold'], progress: 0 };
    }
    if (p.stage === 'folding')
        return foldAction(g);
    if (g.canPressFold)
        return { step: 4, key: queued ? '熟了自动递出' : '再烙一会儿',
            detail: queued ? '按住饼身，加快烙熟' : '按住饼身加热，上拖给客人', focus: [], progress: p.heat / cookTimes.ready };
    if (p.stage === 'folded' && g.protectRaw && p.doneness === 'raw')
        return queued ?
            { ...waitForHeat(g), detail: '熟了自动递出' } : waitForHeat(g);
    if (p.stage === 'folded')
        return { step: 4, key: p.foldTime < .22 ? '正在折叠' : '装进纸袋', detail: p.foldTime < .22 ? '稍等一下，热煎饼马上包好' : g.canCarryFold ? '直接把饼拖给客人，或点纸袋' : '点击纸袋，或把纸袋拖给顾客', focus: p.foldTime < .22 ? [] : ['bag'], progress: Math.min(1, p.foldTime / .22) };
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
    if (isPlain(r))
        return { top: zh ? '白饼一张' : 'Plain', bottom: extra ? (zh ? '多放 ' + extra + ' 份' : extra + ' extra') : (zh ? '不加蛋和料' : 'No toppings'), alert: true };
    const top = [!r.egg ? (zh ? '不要鸡蛋' : 'No egg') : eggText, crispText].filter(Boolean).join(' + ') || (zh ? '当前订单' : 'Order');
    const bottom = avoid ? (zh ? '不要香菜' : 'No cilantro') : extra ? (zh ? '多放 ' + extra + ' 份' : extra + ' extra') : missing ? (zh ? '还缺 ' + missing + ' 份' : missing + ' to add') : (zh ? '配料已齐' : 'All set');
    return { top, bottom, alert: avoid || extra > 0 || !r.egg };
}
function ticketMark(g, id) {
    const count = g.cooking.ingredients[id] || 0, need = g.target?.recipe[id] || 0;
    return count > need ? '! +' + (count - need) : count === need ? '✓ ' + count + '/' + need : count + '/' + need;
}
function waitForHeat(g) { return { step: g.tutorial ? 10 : 4, key: '再烙一会儿', detail: '等饼面金黄就能装袋', focus: [], progress: Math.min(1, g.cooking.heat / cookTimes.ready) }; }
function toolEnabled(g, id) { const p = g.cooking; if (p.heldEgg)
    return id === 'discard'; return id === 'discard' ? p.stage !== 'empty' : id === 'scrape' ? ['batter', 'egg', 'flipped'].includes(p.stage) : id === 'flip' ? p.canFlip(g.requiredEggs, g.tutorial) : id === 'fold' ? (['folding', 'folded'].includes(p.stage) || p.canFold()) : id === 'bag' ? p.stage === 'folded' && p.foldTime >= .22 && !(g.protectRaw && p.doneness === 'raw') : true; }
function customerX(index, shop) { return shop ? 373 + index * 137 : 445 + index * 190; }
function eggAction(g, step) { const egg = g.cooking.heldEgg; return { step, key: egg.phase === 'held' ? '敲开鸡蛋' : '拉开蛋壳', detail: egg.phase === 'held' ? '点饼面中央敲蛋，再按住向两侧拉开' : '按住蛋壳，向左或右拉开', focus: [egg.phase === 'held' ? 'egg:crack' : 'egg:open'], progress: 0 }; }
function sauceBrushAction(progress, step) { return { step, key: '刷匀酱料', detail: step === 7 ? '上中下横刷，刷满整张饼' : '横刷补空白，刷满有奖，随时可收手', focus: ['scrape'], progress }; }
function foldAction(g) { return { step: g.tutorial ? 9 : 4, key: '向上折饼', detail: '按住饼的下沿，向上拖拢', focus: ['fold:edge'], progress: g.cooking.foldProgress }; }
const tutorialSteps = [
    ['倒入面糊', '点击面糊壶，开始制作', 'food:batter'],
    ['摊开煎饼', '沿铁板上的环形轨道拖动，补齐亮点附近的缺口', 'scrape'],
    ['拿一颗鸡蛋', '点击蛋盘拿一颗鸡蛋', 'food:egg'],
    ['抹匀鸡蛋', '从蛋黄开始拖动，把蛋液涂到整张饼', 'scrape'],
    ['可以翻面了', '点击铲子，把煎饼翻过来', 'flip'],
    ['加一份甜面酱', '点甜面酱，先把酱放到饼上', 'food:sweet'],
    ['刷匀酱料', '上中下横刷，刷满整张饼', 'scrape'],
    ['放入果篦儿', '点击脆片托盘，加一片果篦儿', 'food:crisp'],
    ['向上折饼', '按住饼的下沿，向上拖拢', 'fold'],
    ['装进纸袋', '点击纸袋，或把纸袋拖给顾客', 'bag'],
    ['交给这位顾客', '点击橙色名牌的顾客交餐', 'customer'],
];
const tutorialStepCount = tutorialSteps.length;
function tutorialAction(g) {
    const p = g.cooking;
    if (p.heldEgg)
        return eggAction(g, 3);
    if (p.stage === 'folding')
        return foldAction(g);
    if (p.stage === 'folded' && p.doneness === 'raw')
        return waitForHeat(g);
    const indexByStage = {
        empty: 0,
        batter: 1,
        egg: !p.ingredients.egg ? 2 : p.eggSpread < 1 ? 3 : 4,
        flipped: !p.ingredients.sweet ? 5 : p.sauce < 1 ? 6 : !p.ingredients.crisp ? 7 : 8,
        folded: 9,
        bagged: 10,
    };
    const i = indexByStage[p.stage];
    if (i === 6)
        return sauceBrushAction(p.sauce, 7);
    if (i === 7 && g.profile.mode === 'classic')
        return { step: 8, key: '放入薄脆', detail: '点击薄脆托盘，加一片薄脆', focus: ['food:crisp'], progress: 0 };
    const [key, detail, target] = tutorialSteps[i];
    const focus = target === 'customer' ? (g.target ? ['customer:' + g.target.id] : []) : target === 'fold' ? ['fold', 'fold:edge'] : [target];
    const progress = i === 1 ? p.spread : i === 3 ? p.eggSpread : 0;
    return { step: i + 1, key, detail, focus: p.stage === 'folded' && p.foldTime < .22 ? [] : focus, progress };
}
function tutorialAllows(g, id) { return !g.tutorial || (id === 'scrape' && g.cooking.stage === 'flipped' && !!g.cooking.ingredients.sweet) || (id === 'fold' && ['folding', 'folded'].includes(g.cooking.stage)) || (id === 'food:egg' && !!g.cooking.heldEgg) || ['discard', 'boss'].includes(id) || tutorialAction(g).focus.includes(id); }
// Let each of the first four guests say what changed. The itemized ticket
// remains the authoritative list of all ingredients.
function openingRequest(g, zh) {
    if (!g.guidedOrder || !g.target)
        return '';
    const order = g.target.recipe;
    if (order.egg === 2)
        return zh ? '双蛋加葱！' : 'Two eggs + scallions';
    if (order.cilantro)
        return zh ? '葱花香菜都要！' : 'Both herbs, please!';
    if (order.scallion)
        return zh ? '葱花，别放香菜' : 'No cilantro!';
    return g.profile.mode === 'tianjin' ? (zh ? '单蛋甜酱果篦儿' : 'Egg, sweet, guobier') : (zh ? '单蛋甜酱加薄脆' : 'Egg, sweet, crisp');
}
function restockStatus(g, zh) {
    const low = g.availableFoods.filter(([id]) => g.inventory.stock[id] <= 2).length;
    if (low)
        return zh ? '补货 · ' + low + ' 种不足' : 'Restock · ' + low + ' low';
    if (g.availableFoods.some(([id]) => g.inventory.stock[id] < stockCapacity(id)))
        return zh ? '点我补货' : 'Tap to restock';
    return '';
}
function restockPhase(remaining) { return remaining <= 0 ? 'ready' : remaining > 3.7 ? 'fetch' : remaining > 2.5 ? 'carry' : 'pour'; }
function clawGeometry(g) { const th = g.theft; if (!th)
    return null; const ci = g.customers.findIndex(c => c.id === th.customer), sx = customerX(Math.max(0, ci), g.profile.shop), sy = 286, r = stationRect(foods.findIndex(f => f[0] === th.food)); const extension = th.slapped ? Math.max(0, th.remaining / .65) * (th.reach ?? 1) : theftReach(th.remaining), e = extension * extension * (3 - 2 * extension); return { sx, sy, hx: sx + (r.x + r.w / 2 - sx) * e, hy: sy + (r.y + r.h / 2 - sy) * e, extension }; }

// 192 px busts. The two rows of leaning poses have broader elbows than
// the seated poses. Split through the gutters, not through the mug.
const claySeam = 612 / 941;
const poses = { order: 0, smell: 1, happy: 2, watch: 3, worried: 4 };
function bustFrame(look, pose) {
    const row = look === 3 ? (pose === 'watch' ? 4 : 3) : poses[pose];
    const cuts = row >= 3 ? [1, 191, 369, 570, 768] : [0, 192, 371, 576];
    const left = cuts[look] + 1, right = cuts[look + 1] - 1;
    return { x: left, y: 192 * row + 1, w: right - left, h: row >= 3 ? 188 : 185 };
}
function customerPose(guest, pan, active, age, reduce = false) {
    if (guest.patience < guest.max * .23 || active && pan.doneness === 'charred')
        return 'worried';
    if (!active || pan.stage === 'empty')
        return 'order';
    if (pan.stage === 'bagged' || pan.stage === 'folded')
        return 'order';
    if (!reduce) {
        // Irregular anticipation, then the longer sniff just after the flip.
        if (pan.stage === 'flipped' && pan.flippedFor > .36 && pan.flippedFor < 1.03)
            return 'smell';
        const phase = (age + guest.id * .73) % 5.7;
        if (phase > 5.48)
            return 'smell';
    }
    return 'watch';
}
function handoffPose(r) {
    return r.taste.doneness === 'ready' && (r.receipt.practice ? r.points > 0 : !r.receipt.deductions.some(d => d.reason === 'wrong')) ? 'happy' : 'worried';
}
function paintBust(c, image, look, pose, x, y, w, h) {
    if (!image.complete || !image.naturalWidth)
        return;
    const f = bustFrame(look, pose);
    const scale = Math.min(w / f.w, h / f.h), width = f.w * scale, height = f.h * scale;
    c.drawImage(image, f.x, f.y, f.w, f.h, x - width / 2, y + h - height, width, height);
}
const clayCuts = {
    iron: [86, 0, 1079, 428], wheat: [42, 430, 567, 523], omelette: [617, 430, 598, 523],
    rake: [12, 953, 300, 298], blade: [321, 953, 326, 300], pail: [657, 958, 290, 287], coin: [956, 957, 288, 286]
};
function claySprite(c, im, id, x, y, w, h) {
    const [sx, sy, sw, sh] = clayCuts[id], k = im.naturalWidth / 1254;
    if (!k)
        return;
    c.drawImage(im, sx * k, sy * k, sw * k, sh * k, x, y, w, h);
}
// A thin, pressed enamel rim and a flower transfer matching Mr Li's mug.
// The existing liquid is painted into the hollow, so stock still drains.
function enamelCup(c) {
    const glaze = c.createLinearGradient(7, 56, 94, 56);
    for (const [u, color] of [[0, '#997559'], [.14, '#f6deba'], [.33, '#fff4d9'], [.63, '#ffe3b9'], [.9, '#d6ac83'], [1, '#805239']])
        glaze.addColorStop(u, color);
    c.beginPath();
    c.moveTo(3, 30);
    c.lineTo(12, 75);
    c.bezierCurveTo(15, 104, 85, 104, 88, 75);
    c.lineTo(97, 30);
    c.closePath();
    c.fillStyle = glaze;
    c.fill();
    c.strokeStyle = '#5e3322';
    c.lineWidth = 1.5;
    c.stroke();
    c.save();
    c.translate(49, 80);
    c.rotate(-.11);
    for (const s of [-1, 1]) {
        c.beginPath();
        c.ellipse(s * 4, 6.6, 4.4, 1.8, s * .5, 0, Math.PI * 2);
        c.fillStyle = '#426649';
        c.fill();
    }
    for (let n = 0; n < 5; n++) {
        const a = n * 2 * Math.PI / 5;
        c.beginPath();
        c.ellipse(5 * Math.cos(a), 4 * Math.sin(a) - 2, 4, 3.4, a, 0, Math.PI * 2);
        c.fillStyle = '#bd3726';
        c.fill();
    }
    c.beginPath();
    c.arc(0, -2, 2, 0, Math.PI * 2);
    c.fillStyle = '#fdb741';
    c.fill();
    c.restore();
    const inner = c.createLinearGradient(50, 5, 50, 69);
    inner.addColorStop(0, '#8f6951');
    inner.addColorStop(.46, '#e8cba6');
    inner.addColorStop(1, '#fff1d3');
    c.beginPath();
    c.ellipse(50, 34, 46, 34, 0, 0, 2 * Math.PI);
    c.fillStyle = inner;
    c.fill();
    c.strokeStyle = '#303746';
    c.lineWidth = 4;
    c.stroke();
    c.beginPath();
    c.ellipse(50, 34, 47, 35, 0, Math.PI * .99, Math.PI * 1.55);
    c.strokeStyle = '#fff9e1';
    c.lineWidth = 1.35;
    c.stroke();
}

// A crêpe bends along the shoulder of the spatula. u is distance along
// the dough, not screen x. Integrate fixed-length links in the plane
// normal to the blade, then project the ribs through the pan's camera.
const sheetRadius = 210, foreshortening = 88 / 202, bearing = .098;
const fore = Math.sin(bearing), across = Math.cos(bearing);
const between = (u) => Math.max(0, Math.min(1, u));
function ramp(u) { const t = between(u); return t * t * (3 - 2 * t); }
function chain(begin, end, step, bend) {
    let run = begin, height = 0;
    const points = [];
    for (let u = begin; u < end; u += step) {
        const angle = bend(u + step * .5);
        points.push({ run, height, angle });
        run += step * Math.cos(angle);
        height += step * Math.sin(angle);
    }
    points.push({ run, height, angle: points[points.length - 1].angle });
    return points;
}
// Rest on the iron at the far edge. Rise along the blade and droop
// over its lip. The last few centimetres lag behind the wrist in flight.
function bladeArc(strength, phase) {
    const t = between(phase), tilt = t * Math.PI, air = Math.sin(tilt), hold = (1 - t) ** 3;
    const links = chain(-sheetRadius, sheetRadius, 5, u => {
        const shoulder = ramp((u + 30) / 110) * (1 - ramp((u - 131) / 41));
        const lip = ramp((u - 134) / 36);
        const launch = strength * hold * (.898 * shoulder - .97 * lip);
        const drag = air * (.48 * u / sheetRadius * Math.cos(tilt) + .20 * Math.sin(.029 * u - tilt));
        return tilt + launch - drag;
    });
    // Rotate around the centre of mass, keeping the low side above the iron.
    const middle = links[(links.length - 1) / 2];
    const low = Math.min(...links.map(p => p.height));
    const shift = middle.run, up = low - 21 * air;
    for (const point of links) {
        point.run -= shift;
        point.height -= up;
    }
    return links;
}
// A thicker stack has a larger bend radius. The lip curls over first
// while the hinge stays in contact with the iron.
function foldArc(progress, thickness) {
    const turn = Math.PI * between(progress), rise = Math.sin(turn);
    return chain(0, 210, 5, u => {
        const hinge = between(u / (10 + 1.35 * thickness));
        return hinge * (turn + rise * (1.44 * (u / 210 - .5) + .16 * Math.sin(u / 30)));
    });
}
function doughCanvas() {
    const canvas = document.createElement('canvas');
    canvas.width = canvas.height = 420;
    return canvas;
}
class DoughSurface {
    constructor() {
        this.front = doughCanvas();
        this.back = doughCanvas();
        this.lit = doughCanvas();
    }
    // Texture coordinates refer to the live pan, including the strokes and
    // the portion of egg actually applied. No pixel readback is needed.
    capture(surface, side, under, paint) {
        const c = surface.getContext('2d');
        c.clearRect(0, 0, 420, 420);
        c.save();
        c.translate(210, 210);
        if (under)
            c.scale(-1, 1);
        c.transform(side * across, -side * fore, fore / foreshortening, across / foreshortening, 0, 0);
        c.translate(-640, -502);
        try {
            paint(c, !under);
        }
        finally {
            c.restore();
        }
    }
    draw(c, side, strength, phase, paint) {
        const links = bladeArc(strength, phase), wave = Math.sin(phase * Math.PI);
        // At lift-off the near end is supported by the handle. The far
        // corner trails behind. Pull the camera back slightly during the toss.
        const pitch = .982 - .697 * Math.sqrt(wave);
        const tip = links[(links.length - 1) / 2].height;
        const droop = (1 - phase) ** 4;
        const arch = (v) => 1 - droop * (.729 - .824 * ramp((v + 179) / 332));
        // Keep the airborne rim below the ticket and inside the portrait
        // crop. The lift and landing positions and hit coordinates stay fixed.
        const x0 = 640 - side * 16 * wave, y0 = 502 + Math.max(0, pitch * tip - 4 * wave);
        const back = (l) => foreshortening * Math.cos(l.angle) < fore * pitch * Math.sin(l.angle);
        // Adjacent ribs change the incidence of the warm skylight. Shade the
        // material before projection, including its paper-thin toasted edge.
        const ink = this.lit.getContext('2d');
        for (const underside of [false, true]) {
            if (!links.some(l => back(l) === underside))
                continue;
            const source = underside ? this.back : this.front;
            this.capture(source, side, underside, paint);
            ink.clearRect(0, 0, 420, 420);
            ink.drawImage(source, 0, 0);
            ink.save();
            ink.globalCompositeOperation = 'source-atop';
            const light = ink.createLinearGradient(0, 0, 420, 0);
            links.forEach(({ angle }, i) => {
                const diffuse = (underside ? -1 : 1) * (.75 * Math.cos(angle) + .57 * Math.sin(angle));
                const shade = diffuse - .75;
                light.addColorStop(i / (links.length - 1), shade > 0 ? 'rgba(255,249,167,' + shade * 1.22 + ')' : 'rgba(104,39,5,' + Math.min(.29, -shade * .47) + ')');
            });
            ink.fillStyle = light;
            ink.fillRect(0, 0, 420, 420);
            ink.restore();
            if (!underside && phase < .25) {
                const sheen = ink.createLinearGradient(284, 0, 409, 0);
                const bright = (1 - phase * 4) * .56 * strength;
                sheen.addColorStop(0, '#f6a01c00');
                sheen.addColorStop(.38, '#efa02189');
                sheen.addColorStop(.60, '#fff9d9df');
                sheen.addColorStop(.81, '#ffb40966');
                sheen.addColorStop(1, '#edac4600');
                ink.save();
                ink.globalCompositeOperation = 'source-atop';
                ink.globalAlpha = bright;
                ink.fillStyle = sheen;
                ink.fillRect(282, 0, 132, 420);
                ink.restore();
            }
            const original = c.getTransform();
            for (let i = 0; i < links.length - 1; i++) {
                const a = links[i], b = links[i + 1];
                if (back(a) !== underside)
                    continue;
                const run = (b.run - a.run) / 5, rise = (b.height - a.height) / 5;
                const dx = side * across * run;
                // The free corners sag away from the blade. Subdivide only the raised
                // ribs. Shared endpoints keep the surface continuous around the arch.
                const span = droop > .005 && a.height + b.height > .4 ? 30 : 420;
                const far = span === 420 ? 210 : Math.min(210, 30 * Math.ceil(Math.sqrt(Math.max(0, 210 ** 2 - (5 * i - 208) ** 2)) / 30) + 30);
                for (let v = -far; v < far; v += span) {
                    const start = arch(v), end = arch(v + span);
                    const dy = foreshortening * fore * run - pitch * rise * (start + end) / 2;
                    const dv = foreshortening * across - pitch * (a.height + b.height) * .5 * (end - start) / span;
                    c.setTransform(original);
                    c.transform(dx, dy, -side * fore, dv, x0 + side * (across * a.run - fore * v), y0 + foreshortening * (fore * a.run + across * v) - pitch * a.height * start);
                    // Overlap a fraction of a pixel on scaled displays.
                    c.drawImage(this.lit, i * 5 - .68, v + 209, 6.36, span + 2, -.68, -1, 6.36, span + 2);
                }
            }
            c.setTransform(original);
        }
    }
}
// Project the free half of the tucked sheet. The opposite face is the
// matching toasted lid; the two meet without a jump at the closing pose.
function rollLid(c, strip, lid, close, thickness, grip) {
    if (close >= 1) {
        c.drawImage(lid, 430, 407);
        return;
    }
    const arc = foldArc(close, thickness), lift = Math.sin(close * Math.PI);
    const settle = ramp((close - .78) / .22);
    const project = (i) => {
        const { run, height } = arc[i];
        return 502 + (1 - settle) * (run * 95 / 210 - height * .51) - settle * i * 95 / 42;
    };
    const original = c.getTransform();
    for (let i = 0; i < 42; i++) {
        const y = project(i), dy = project(i + 1) - y;
        const source = dy >= 0 ? strip : lid;
        const skew = -.079 * grip * lift * i / 42;
        c.setTransform(original);
        c.translate(640, y);
        c.transform(1, skew, 0, 1, 0, 0);
        c.drawImage(source, 106, dy >= 0 ? 95 + i * 95 / 42 : 95 - (i + 1) * 95 / 42, 208, 95 / 42, -104, dy >= 0 ? -.51 : -Math.abs(dy) - .51, 208, Math.abs(dy) + 1.02);
    }
    c.setTransform(original);
}



const frames = {
    tray: [600, 2, 310, 142], jug: [917, 2, 152, 174],
    carton: [600, 149, 210, 134], cutlet: [816, 179, 220, 104], egg: [1084, 150, 52, 66],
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
    contactShadow(c, 354, 585, 576, 53);
    claySprite(c, atlas, 'iron', 364, 387, 552, 240);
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
    enamelCup(c);
    if (level > 0) {
        c.save();
        c.globalAlpha = Math.min(1, level / .055);
        c.beginPath();
        c.ellipse(50, 34, 43.4, 31.8, 0, 0, turn);
        c.clip();
        const cx = 50, cy = 53 - 19 * level, rx = 13 + 29.4 * Math.sqrt(level), ry = 8.2 + 23.7 * Math.sqrt(level);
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
    scallion: { w: 12, h: 8, flight: .155, settle: .112 },
    cilantro: { w: 18, h: 12, flight: .236, settle: .066 },
    sesame: { w: 6, h: 3.5, flight: .137, settle: .128 },
};
const herbs = Object.keys(herbStyles);
const sprinkleTime = .26;
function pinchPoint(u) {
    return { x: 466 + 348 * u, y: 446 - 21 * Math.sin(Math.PI * u) };
}
// A pinch covers all four quarters. Choose the sparsest of several candidate
// spots, including previous pinches, instead of stamping concentric rings.
function scatterPlan(id) {
    let seed = (herbs.indexOf(id) + 1) * 7933;
    const random = () => { seed = seed * 16807 % 2147483647; return seed / 2147483647; };
    const used = [];
    return Array.from({ length: 5 }, () => Array.from({ length: 25 }, (_, i) => {
        const quadrant = (i - 1) % 4;
        let x = 0, y = 0, best = -1;
        for (let j = 0; j < 7; j++) {
            const a = (quadrant + random()) * Math.PI / 2;
            const r = i === 0 ? .04 + .105 * random() : i <= 4 ? .86 + .08 * random() : Math.sqrt(.038 + .82 * random());
            const px = Math.cos(a) * r, py = Math.sin(a) * r;
            let space = 4;
            for (const point of used)
                space = Math.min(space, (point.x - px) ** 2 + (point.y - py) ** 2);
            if (space > best) {
                best = space;
                x = px;
                y = py;
            }
        }
        used.push({ x, y });
        const u = Math.min(1, Math.max(0, .5 + .46 * x + .10 * (random() - .5)));
        return { x: 640 + 190 * x, y: 502 + 79 * y, angle: (random() - .5) * (id === 'scallion' ? .94 : 3.1),
            size: .78 + .36 * random(), delay: sprinkleTime * u, origin: pinchPoint(u), spin: (random() < .5 ? -1 : 1) * (.65 + .35 * random()) };
    }).sort((a, b) => a.delay - b.delay));
}
const herbPlans = new Map();
function herbScatter(id, portion) {
    if (!herbPlans.has(id))
        herbPlans.set(id, scatterPlan(id));
    return herbPlans.get(id)[portion];
}
// Stagger adjacent lanes so the scored sausages stay visible on either side
// of the center stick. Each triple is the local center and tilt of one slice.
const fillingLanes = {
    ham: { points: [[-98, -19, -.24], [0, -22, -.025], [97, -19, .23]], w: 73, h: 27 },
    pork: { points: [[-101, 26, .07], [5, 24, -.11], [105, 27, -.06]], w: 65, h: 22 },
    sausage: { points: [[-139, 6, -.20], [-31, 13, .08], [139, 7, .18]], w: 61, h: 20 },
    chicken: { points: [[-81, 43, .13], [3, 47, -.05], [84, 42, -.16]], w: 64, h: 23 },
    lettuce: { points: [[-104, -36, -.16], [-53, -42, .07], [0, -39, -.11], [54, -41, .15], [105, -37, -.06]], w: 66, h: 36 },
    crisp: { points: [[-85, -1, .09], [4, -2, -.09], [86, 1, .13]], w: 61, h: 32 },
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
function placeFilling(id, portion) {
    const offset = [0, 14, -18, 8, -8][portion];
    if (id === 'youtiao')
        return [{ x: 640 + offset * .8, y: 502 + [0, 23, -24, 39, -39][portion],
                w: 169, h: 22, angle: offset * .004, mirror: false, variant: 0 }];
    const { points, w, h } = fillingLanes[id];
    return points.map(([dx, dy, tilt], i) => {
        // The first row stays where it landed. The second fans out on the other
        // side, and ingredients already close to the center need a wider step.
        const across = portion % 2 === 1;
        const row = id === 'crisp' ? dy + [0, 27, -27, 44, -44][portion] :
            id === 'sausage' ? dy + [0, -26, 20, -43, 36][portion] : dy * [1, -1, .39, -.48, .74][portion];
        const shade = 1 + .04 * Math.sin(i * 7 + portion * 3);
        const width = w * shade, height = h * shade, angle = tilt * (across ? -1 : 1) + offset * .004;
        // Reserve room for the tilted corners on the curved edge.
        const hMax = Math.abs(Math.sin(angle)) * width / 2 + height / 2;
        const wMax = Math.abs(Math.sin(angle)) * height / 2 + width / 2;
        const end = 201 * Math.sqrt(1 - ((Math.abs(row) + hMax) / 87) ** 2) - wMax;
        const x = 640 + Math.max(-end, Math.min(end, dx + offset));
        return { x, y: 502 + row, w: width, h: height, angle, mirror: id === 'lettuce' ? x < 640 : across, variant: (i + portion) % 3 };
    });
}
const fillingPlans = new Map(fillingOrder.map(id => [id, Array.from({ length: 5 }, (_, i) => placeFilling(id, i))]));
function fillingPieces(id, portion) { return fillingPlans.get(id)[portion]; }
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
            const yOffset = id === 'youtiao' ? (piece.y - 502 - (count === 2 ? 11.5 : 0)) * (count > 2 ? .26 : .39) : (piece.y - 502) * .18;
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
const sauceShades = {
    sweet: ['#8b3716', '#6a2610', '#4c190a'],
    chili: ['#d43c16', '#b6230e', '#8b190a'],
};
// Fixed hot spots keep expanding bubbles anchored to the dough across frames.
const batterBubbles = Array.from({ length: 24 }, (_, i) => {
    const a = i * 2.39996, r = Math.sqrt((i + .5) / 24);
    return { x: 640 + Math.cos(a) * 182 * r, y: 502 + Math.sin(a) * 77 * r, r: 3.5 + (i * 7 % 5), phase: i * .618, period: 1.05 + (i % 5) * .18 };
});
function coatingSurface() {
    const surface = document.createElement('canvas');
    surface.width = 410;
    surface.height = 184;
    return surface;
}
// Pigment is opaque in this small mask; its translucency is applied once at
// composition. Even slow, densely sampled strokes leave an even layer.
function depositCoating(c, stamp, color, complete) {
    c.fillStyle = color;
    c.beginPath();
    c.ellipse(stamp.x - 435, stamp.y - 410, stamp.rx, stamp.ry, 0, 0, Math.PI * 2);
    c.fill();
    if (complete) {
        // Fill the last pinholes behind existing paint. Never tint earlier colors.
        c.globalCompositeOperation = 'destination-over';
        c.fillRect(0, 0, 410, 184);
        c.globalCompositeOperation = 'source-over';
    }
}
class Scene {
    crunch(dish, x) { this.crumbs = { dish, at: this.clock, x }; }
    setBlade(pan, x) {
        this.blade = { pan, side: x < 640 ? -1 : 1, since: this.clock - .3 };
    }
    catchLanded(pan, side) {
        // Unfolding resets the pan's flip animation. The catch itself happens only once.
        this.landing = { pan, side, at: this.clock + Math.max(0, .30 - pan.flippedFor) };
    }
    constructor(canvas, source) {
        this.canvas = canvas;
        this.carrying = false;
        this.sweeping = false;
        this.priming = null;
        this.reduced = false;
        this.ringGuide = true;
        this.pressing = false;
        this.queued = false;
        this.lifting = false;
        this.crispAim = null;
        this.returning = null;
        this.idleSeconds = 0;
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
        this.wetLips = new WeakMap();
        this.eggTexture = new WeakMap();
        this.sauceTexture = new WeakMap();
        this.sauceStamps = {};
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
    panel(x, y, w, h, color = '#fff3d9', r = 16) {
        const c = this.ctx;
        c.save();
        const light = parseInt(color.slice(1, 3), 16) > 210;
        c.shadowColor = '#391f13a1';
        c.shadowBlur = 9;
        c.shadowOffsetY = 4;
        this.box(x, y + 2, w, h, light ? '#b98c5d' : '#432014', r);
        c.shadowColor = 'transparent';
        this.box(x, y, w, h, color, r);
        const glaze = c.createLinearGradient(x, y, x + w * .12, y + h);
        glaze.addColorStop(0, '#fff7d729');
        glaze.addColorStop(.35, '#fff5db04');
        glaze.addColorStop(1, '#783b0b12');
        c.fillStyle = glaze;
        c.fill();
        c.lineWidth = 1.5;
        c.strokeStyle = light ? '#fff3d7d4' : '#fedfad72';
        c.beginPath();
        c.roundRect(x + 1, y + 1, w - 2, h - 2, r);
        c.stroke();
        c.restore();
    }
    text(s, x, y, size = 18, color = '#452e25', align = 'center', maxWidth = 1180, bold = false) { const c = this.ctx; c.font = `${bold || size >= 22 ? '600 ' : ''}${size}px system-ui,-apple-system,sans-serif`; c.fillStyle = color; c.textAlign = align; c.fillText(t(s), x, y, maxWidth); }
    ellipse(x, y, rx, ry, color) { const c = this.ctx; c.fillStyle = color; c.beginPath(); c.ellipse(x, y, Math.max(0, rx), Math.max(0, ry), 0, 0, Math.PI * 2); c.fill(); }
    path(points, fill, stroke = '#704632', width = 2) { const c = this.ctx; c.beginPath(); points.forEach(([x, y], i) => i ? c.lineTo(x, y) : c.moveTo(x, y)); c.closePath(); c.fillStyle = fill; c.fill(); c.strokeStyle = stroke; c.lineWidth = width; c.stroke(); }
    hit(id, x, y, w, h) { this.hits.push({ id, x, y, w, h }); }
    hovered(id) { const h = this.hits.find(v => v.id === id); return !!h && this.pointer.x >= h.x && this.pointer.x <= h.x + h.w && this.pointer.y >= h.y && this.pointer.y <= h.y + h.h; }
    sprite(index, x, y, w, h = w) {
        if (index === 20) {
            this.foodArt('youtiao', x, y, w, h);
            return;
        }
        const id = index === 13 ? 'rake' : index === 14 ? 'blade' : index === 17 ? 'pail' : 'coin';
        claySprite(this.ctx, this.kitchen, id, x, y, w, h);
    }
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
    person(look, x, y, w = 182, h = 208, pose = 'order') {
        paintBust(this.ctx, this.neighbors, look, pose, x, y, w, h);
    }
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
        }
    }
    drawPhoneFood(c, g, id, r, focus) {
        this.phoneStock.bind(g.inventory);
        const held = id === 'egg' ? g.pans.filter(pan => pan.heldEgg).length : 0;
        this.phoneStock.draw(c, this.market, this.trayFood, id, g.inventory.stock[id] - held, r, this.clock, food => this.servingSprite(food), focus);
    }
    drawTool(g, i, r) {
        const c = this.ctx, p = g.cooking, id = toolIds[i], enabled = toolEnabled(g, id) || id === 'bag' && canSweep(g);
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
        const street = this.background, seam = Math.round(street.naturalHeight * claySeam), counterY = 327;
        const sky = Math.round(seam * .18);
        c.drawImage(street, 0, sky, street.naturalWidth, seam - sky, 0, 0, 1280, counterY);
        const shade = c.createLinearGradient(0, 0, 0, 400);
        shade.addColorStop(0, '#35251b55');
        shade.addColorStop(1, '#6c432000');
        c.fillStyle = shade;
        c.fillRect(0, 0, 1280, 400);
        if (!g.rush)
            this.drawDecor(g, portrait);
        const isChinese = getLanguage() === 'zh';
        this.panel(20, 17, 310, 65, '#452d24ed', 15);
        this.text(g.rush ? (isChinese ? '早市快手' : 'Morning rush') : '煎饼摊传奇', 42, 49, 25, '#ffe4b2', 'left', 268);
        const day = (isChinese ? '第 ' + g.profile.days + ' 天 · ' : 'DAY ' + g.profile.days + ' · ') + (g.story ? storyProgress(g.profile.story, isChinese) : g.profile.mode === 'tianjin' ? t('纯血天津人模式') : t(g.profile.shop ? '街角小店' : '街角煎饼摊'));
        this.text(g.rush ? rushGoalText(g, isChinese) : day, 43, 69, g.rush ? 15 : 12, '#efd2a2', 'left', 260);
        if (g.streak > 1 && !portrait && !g.rush)
            this.text((isChinese ? '连对 ' + g.streak + ' 单 · 连单分 ' + g.bonusPoints : g.streak + ' in a row · ' + g.bonusPoints + ' combo pts'), 42, 113, 13, '#fff1ae', 'left', 232);
        const p = g.cooking;
        if (this.landing && (this.landing.pan !== p || p.stage !== 'flipped' || this.clock - this.landing.at > .85))
            this.landing = undefined;
        const action = nextAction(g, this.returning, this.queued);
        const stats = serviceStats(g, action.step, isChinese).map(([label, value], i) => [label, value, 567 + 149 * i]);
        for (const [label, value, x] of stats) {
            this.panel(x, 19, 136, 60, '#fff2dceF', 13);
            this.text(label, x + 16, 40, 13, '#8c6a4c', 'left', 106);
            this.text(value, x + 16, 66, 23, g.time < 30 && label === '剩余时间' ? '#b34e3a' : '#553529', 'left', x === 567 && !g.rush ? 75 : 106);
            if (x === 567 && !g.rush && !g.tutorial)
                this.sprite(19, x + 93, 35, 34, 34);
        }
        const customers = g.started ? g.customers : ([{ id: -1, look: 0, patience: 100, max: 100 }, { id: -2, look: 1, patience: 100, max: 100 }, { id: -3, look: 2, patience: 100, max: 100 }]);
        for (const old of this.previousCustomers)
            if (!customers.some(v => v.id === old.id)) {
                if (!customers.some((_, i) => customerX(i, g.profile.shop) === old.x))
                    this.departures.push({ look: old.look, x: old.x, age: 0 });
            }
        // The portrait crop starts at y=102. Keep a full row for the canvas fringe above the nameplates.
        const awningOnPhone = portrait && g.profile.equipped.includes('awning');
        const nameY = awningOnPhone ? 125 : 104, nameH = portrait ? 36 : 27, personY = nameY + nameH + 4;
        const guestWidth = g.profile.shop ? 144 : customers.length === 1 ? 251 : 190;
        const hitHalf = g.profile.shop ? 67 : customers.length === 1 ? 107 : 91;
        customers.forEach((v, i) => {
            const x = customerX(i, g.profile.shop), age = (this.arrivals.get(v.id) ?? 0) + dt;
            this.arrivals.set(v.id, age);
            const enter = Math.min(1, age / (g.rush ? .15 : .24)), selected = v.id === g.target?.id;
            const guest = 'special' in v && v.special && (!('storySlot' in v) || v.storySlot === undefined) ?
                (v.special === 'egg' ? (isChinese ? '招牌双蛋' : 'Twin eggs') : (isChinese ? '招牌双脆' : 'Two crisps')) :
                g.story && 'storySlot' in v && typeof v.storySlot === 'number' ? storyGuest(g.story.step, v.storySlot, getLanguage() === 'zh') : '';
            c.save();
            c.globalAlpha = this.reduced ? 1 : .55 + .45 * enter;
            const active = selected && g.started;
            if (active)
                this.ellipse(x, 305, g.profile.shop ? 65 : 88, 19, '#ffe0a060');
            const who = (isChinese ? ['学生', '骑手', '老李'] : ['Student', 'Rider', 'Mr Li'])[v.look];
            if (portrait) {
                const short = 'special' in v && v.special ?
                    v.special === 'egg' ? (isChinese ? '双蛋' : '2 eggs') : (isChinese ? '双脆' : '2 crisps') :
                    guest ? guest.split(' · ')[0] : active ? (isChinese ? '制作中' : 'Cooking') : who;
                const width = g.profile.shop ? 119 : 143;
                this.panel(x - width / 2, nameY, width, nameH, active ? '#a54325' : '#fff3ddee', 11);
                this.text(short, x, nameY + 27, 27, active ? '#fff8d5' : '#683319', 'center', width - 11, true);
            }
            else if (active) {
                this.panel(x - 70, nameY, 140, nameH, '#b24e30', 9);
                this.text(guest ? '▸ ' + guest : '正在制作', x, nameY + nameH / 2 + 6, 16, '#fff5d6', 'center', 129, true);
            }
            else {
                this.panel(x - 55, nameY, 110, nameH, '#fff1d7e8', 9);
                this.text(guest || who, x, nameY + nameH / 2 + 6, 15, '#74513c', 'center', 100, true);
            }
            const pose = 'recipe' in v ? customerPose(v, p, selected, age, this.reduced) : 'order';
            const waiting = pose === 'order' || pose === 'smell';
            const breathe = this.reduced ? 0 : Math.sin(this.clock * 2.6 + i) * (waiting ? 1.6 : .7);
            const rise = selected && customers.length === 1 ? 7 : 0;
            const lean = !this.reduced && pose === 'watch' ? 4 : 0;
            const top = personY - rise + (this.reduced ? 0 : (1 - enter) * 20) + breathe;
            this.person(v.look, x + lean, top, guestWidth, 331 - personY + rise, pose);
            if (g.started) {
                if (!g.rush) {
                    this.box(x - 53, 320, 106, 5, '#503c2b80', 3);
                    this.box(x - 53, 320, 106 * Math.max(0, v.patience / v.max), 5, v.patience < 30 ? '#c6563f' : '#8ea968', 3);
                    if (v.patience < 25)
                        this.text('!', x + (g.profile.shop ? 54 : 66), personY + 36, 24, '#fff1cc');
                }
                if (g.rush) {
                    const focus = g.cooking.stage === 'bagged', large = portrait ? 1.34 : 1;
                    this.panel(x - 70 * large, 315 - 35 * large, 140 * large, 35 * large, '#2f5146f5', 9);
                    const str = focus ? (isChinese ? '递给我！' : 'Serve here') : g.rushLive ? (isChinese ? '快手 +' : 'Speed +') + g.rushSpeed : (isChinese ? '第 1 单' : 'Order 1');
                    this.text(str, x, 315 - 11 * large, 17 * large, '#ffebbd', 'center', 127 * large);
                }
                else if (g.guidedOrder && selected) {
                    const width = g.profile.shop ? 133 : portrait ? 181 : 162;
                    this.panel(x - width / 2, portrait ? 261 : 269, width, portrait ? 49 : 38, '#fff1d8f5', 10);
                    const deliver = g.cooking.stage === 'bagged' || this.carrying || g.openingMove === 'sweep' && canSweep(g);
                    const words = deliver ? (isChinese ? '递给我！' : 'Serve here') : openingRequest(g, isChinese);
                    this.text(words, x, portrait ? 293 : 294, portrait ? 23 : 18, '#71381b', 'center', width - 12, true);
                }
                else if ('recipe' in v) {
                    const entries = Object.entries(v.recipe).filter(([id]) => id !== 'batter');
                    this.panel(x - 59, 281, 118, 34, '#fff1d8fa', 8);
                    if (!entries.length)
                        this.text(getLanguage() === 'zh' ? '只要白饼' : 'Plain only', x, 304, 15, '#704124', 'center', 108, true);
                    if (entries.length > 3)
                        this.text('+' + (entries.length - 2), x + 39, 304, 16, '#7d4423', 'center', 32, true);
                    entries.slice(0, entries.length > 3 ? 2 : 3).forEach(([id, n], k) => { this.foodArt(id, x - 53 + k * 37, 282, 25, 22); this.text(String(n), x - 25 + k * 37, 308, 9, '#65462e'); });
                }
                this.hit('customer:' + v.id, x - hitHalf, 102, 2 * hitHalf, 224);
                if (selected && (g.cooking.stage === 'bagged' || this.carrying)) {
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
        if (g.rush)
            this.drawRushPreview(g, portrait);
        else
            this.drawRestock(g, dt, portrait);
        // The near edge of the same street painting hides the feet of the people behind the counter.
        c.drawImage(street, 0, seam, street.naturalWidth, street.naturalHeight - seam, 0, counterY, 1280, 720 - counterY);
        drawIron(c, this.kitchen);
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
        if (!portrait && g.started && !g.ended && p.stage !== 'empty')
            this.drawCookingStatus(p);
        if (circleToPour(g))
            this.drawPourGuide(g);
        if (!portrait && action.key === '双料连撒' && !g.paused)
            this.drawHerbLink(c, ['scallion', 'cilantro'].map(id => stationRect(foods.findIndex(([f]) => f === id))));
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
            const ready = action.focus.includes('flip') && p.canFlip(g.requiredEggs, g.tutorial) && !g.flipperActive &&
                (!p.ingredients.egg || p.eggSpread === 1) && (!this.dragging || this.lifting);
            if (ready && this.blade?.pan !== p)
                this.blade = { pan: p, side: 1, since: this.clock };
            const inFlight = turn < 1 && !this.reduced;
            const contact = this.landing?.pan === p ? this.clock - this.landing.at : -1;
            const springBack = !this.reduced && contact >= 0 && contact < .23 ? Math.sin(contact / .23 * Math.PI) : 0;
            const settle = p.stage === 'flipped' && turn === 1 ? 1 - Math.min(1, (p.flippedFor - .38) / .10) : 0;
            c.translate(640, 505 - 9 * springBack);
            c.scale(1 + .025 * settle, 1 - .08 * settle);
            c.translate(-640, -505);
            if (p.stage === 'bagged') {
                if (g.warmingActive)
                    this.drawWarmer();
                if (!this.carrying)
                    this.drawFilledBag(p);
            }
            else if (p.stage === 'folding' || p.stage === 'folded') {
                const spring = p.stage === 'folded' && p.foldTime < .22 ? Math.sin(p.foldTime / .22 * Math.PI) * (1 - p.foldTime / .22) : 0;
                c.translate(640, 516);
                c.scale(1 + .045 * spring, 1 - .08 * spring);
                c.translate(-640, -516);
                if (this.pressing && !this.reduced) {
                    c.translate(640, 543);
                    c.scale(1.035, .9);
                    c.translate(-640, -543);
                }
                if (!this.carrying)
                    this.drawWrapped(p, this.visibleFold);
            }
            else if (ready || inFlight)
                this.drawBladeLift(p, ready ? 0 : turn);
            else
                this.drawPancake(p);
            c.restore();
            if (p.stage !== 'bagged')
                this.drawVapour(p);
        }
        if (p.stage === 'bagged' && !g.tutorial && !g.rush && !this.carrying) {
            const temperature = Math.round(g.servingWarmth);
            const zh = getLanguage() === 'zh', warm = g.warmRemaining;
            const heatLabel = warm ? (zh ? '保温 ' + warm + ' 秒' : 'Hot for ' + warm + 's') : (zh ? '温度 ' + temperature + '%' : 'Heat ' + temperature + '%');
            this.panel(718, 551, 153, 29, '#4b3427f3', 8);
            this.text(heatLabel, 794, 571, 16, temperature >= 75 ? '#ffe8ac' : '#ffc6a0', 'center', 141, true);
        }
        if (g.canPressFold && !this.carrying && p.foldTime >= .16)
            this.drawPress(p);
        if (p.stage === 'egg')
            this.drawEggOpening(p, !g.tutorial);
        if (p.stage === 'flipped' && (this.crispAim || this.crumbs?.dish === p))
            this.drawCrunch(p);
        if (this.sweeping && p.stage === 'flipped') {
            c.save();
            c.lineCap = 'round';
            c.setLineDash([7, 8]);
            c.lineWidth = 4;
            c.strokeStyle = '#ffe9ada6';
            c.beginPath();
            c.moveTo(747, 619);
            c.quadraticCurveTo(628, 554, 620, 440);
            c.stroke();
            c.setLineDash([]);
            this.path([[609, 458], [619, 435], [635, 453]], '#ffe28d', '#774430', 2);
            c.restore();
        }
        if (p.stage === 'flipped' && !p.activeSauce) {
            if (this.returning || this.landing?.pan === p)
                this.drawFlipCatch(p);
            else if (p.flippedFor >= .091 && p.flippedFor < .42 && !this.reduced) {
                const u = (p.flippedFor - .091) / .329, side = this.blade?.pan === p ? this.blade.side : 1;
                c.save();
                c.globalAlpha = Math.min(1, u * 6, (1 - u) * 4);
                c.translate(640 + side * (85 + 125 * u), 520 + 40 * u);
                c.scale(side, 1);
                c.rotate(1.32 + .33 * u);
                this.sprite(14, -35, -97, 132, 116);
                c.restore();
            }
        }
        // Tools sit in a single physical rail and reveal names on hover/touch.
        this.panel(362, 627, 561, 57, '#5c3523fa', 12);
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
            const auto = rotorWorking(g);
            if (this.ringGuide || g.tutorial || auto)
                this.drawBatterRing(p, auto ? p.rotorAngle : undefined);
            if (!auto)
                this.drawWetEdge(p);
        }
        this.drawRotor(g);
        if (!g.paused && !this.lifting && p.stage === 'egg' && this.blade?.pan === p && toolEnabled(g, 'flip') && !this.dragging) {
            c.save();
            c.lineCap = 'round';
            c.lineJoin = 'round';
            for (const direction of [-1, 1]) {
                const x = 640 + direction * (229 + 4 * Math.cos(this.clock * 5)), y = 503;
                c.beginPath();
                c.moveTo(x + direction * 12, y);
                c.lineTo(x - direction * 13, y);
                c.moveTo(x - direction * 5, y - 8);
                c.lineTo(x - direction * 13, y);
                c.lineTo(x - direction * 5, y + 8);
                c.strokeStyle = '#532914ca';
                c.lineWidth = 8;
                c.stroke();
                c.strokeStyle = '#ffe9ac';
                c.lineWidth = 4;
                c.stroke();
            }
            c.restore();
        }
        const gap = p.gapTarget;
        if (gap && !g.paused && !this.dragging) {
            c.save();
            c.lineWidth = 2;
            c.strokeStyle = '#773d19';
            c.fillStyle = '#ffedaa';
            c.beginPath();
            c.arc(gap.x, gap.y, 5 + Math.sin(this.clock * 4), 0, 2 * Math.PI);
            c.fill();
            c.stroke();
            c.restore();
        }
        this.drawFoldGuide(g, !brushBeforeFold(g) && (action.focus.includes('fold:edge') || (!g.tutorial && p.canFold())));
        const brushing = p.stage === 'flipped' && !!(p.ingredients.sweet || p.ingredients.chili);
        if (brushing && this.dragging && insideGriddle(this.pointer.x, this.pointer.y)) {
            this.drawSauceBrush(this.pointer.x, this.pointer.y, this.toolAngle, p.activeSauce === 'chili' ? '#ae321a' : '#60301e', p);
        }
        const demo = !this.ringGuide && !g.tutorial && p.stage === 'batter' ? null : idleGesture(g, this.idleSeconds, action);
        if (demo)
            this.drawGesture(demo, brushing ? p.activeSauce : undefined);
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
                    if (p.stage !== 'batter') {
                        c.restore();
                        return false;
                    }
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
        const feedback = this.returning ? action.detail : this.toastAge > 0 ? this.toast : hint;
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
            this.text(getLanguage() === 'zh' ? '找亮点补空白 · 向上拖饼底收边' : 'Fill the dot · Pull up to fold', 40, 215, 14, '#855632', 'left', 265);
        }
        if (g.rush) {
            this.text(isChinese ? '出餐 ' + g.rush.orders + '  ·  涂满 ' + g.rush.perfect : g.rush.orders + ' served · ' + g.rush.perfect + ' full', 29, 699, 14, '#ffedcc', 'left', 275);
            this.text(isChinese ? '做对 +100 · 涂满 +50 · 连单加分' : 'Correct +100 · Full +50 · Chain bonus', 1248, 704, 14, '#fff3d6', 'right', 280, true);
        }
        else
            this.text('出餐 ' + g.served + '  ·  离开 ' + g.lost, 29, 699, 12, '#ffedcc', 'left', 280);
        if (!g.rush && !g.tutorial && g.profile.events[g.profile.festival] < 6) {
            const total = g.profile.events[g.profile.festival];
            this.text(getLanguage() === 'zh' ? '节日奖励 · 正确出餐 ' + total + '/6' : 'Festival reward · ' + total + '/6 correct', 1248, 704, 15, '#fff3d6', 'right', 280, true);
        }
        if (!portrait && (g.guidedOrder || g.rush || !g.target || g.foldOmissions.length || g.canCarryFold || g.missedEgg || g.target?.special && p.stage !== 'empty' ||
            p.doneness === 'scorched' || p.doneness === 'charred' || g.fixedExtra && g.target && isPlain(g.target.recipe) || g.catchAvailable && (action.focus.includes('flip') || action.key === '一笔出餐')) && !g.tutorial && !g.paused && !g.ended && action.key !== '刷匀酱料') {
            this.panel(20, 124, 305, 96, '#fff4dbf2', 13);
            this.text(action.key, 40, 158, 23, '#973e27', 'left', 263, true);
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
                this.text(getLanguage() === 'zh' ? '补齐亮点，再放' + foodLabel('crisp', g.profile.mode === 'tianjin') : 'Fill the dot, then add a crisp', 40, 231, 14, '#855632', 'left', 265);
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
        if (!portrait && g.reaction && showReview(g) && !g.ended && !g.paused) {
            const reaction = g.reaction, x = customerX(reaction.slot, g.profile.shop);
            c.save();
            c.globalAlpha = Math.min(1, (2.8 - reaction.age) * 3);
            const zh = getLanguage() === 'zh', badge = serviceBadge(g, reaction, zh);
            const noteX = g.rush ? 631 : g.customers.length <= 1 ? 741 : Math.max(485, Math.min(965, x));
            const portraitRoom = !g.rush && g.customers.length <= 1;
            this.panel(noteX - (portraitRoom ? 184 : 157), 149, portraitRoom ? 383 : 314, badge ? 77 : 55, '#fff5dff7', 13);
            if (portraitRoom)
                this.person(reaction.customer.look, noteX - 147, 151, badge ? 72 : 58, badge ? 73 : 52, handoffPose(reaction));
            const messageX = noteX + (portraitRoom ? 42 : 0);
            const title = reaction.shout || customerComment(reaction.customer, reaction.actual, reaction.taste);
            this.text([title, coatingReview(reaction, zh)].filter(Boolean).join(' · '), messageX, 170, 14, '#583b2d', 'center', 294, true);
            this.text(serviceLine(g, reaction, zh), messageX, 192, 14, '#27543d', 'center', 294, true);
            if (badge)
                this.text(badge, messageX, 215, 14, '#a13c1a', 'center', 294, true);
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
        const zh = getLanguage() === 'zh', header = ticketHeader(g, zh);
        if (!items.length) {
            this.panel(465, r.y, 350, r.h, '#fff3ddf8', 11);
            this.text(header.top, 520, r.y + 24, 16, '#63361d', 'center', 95, true);
            this.text(header.bottom, 520, r.y + 45, 14, '#a13d2a', 'center', 95, true);
            this.text(zh ? '摊匀  ›  翻面  ›  折饼递出' : 'Spread  ›  Flip  ›  Fold and serve', 683, r.y + 35, 16, '#815026', 'center', 215, true);
            return;
        }
        const tagWidth = zh ? 94 : 116;
        const cell = Math.min(55, (r.w - tagWidth - 14) / Math.max(1, columns)), w = tagWidth + cell * columns + 14, x = r.x + (r.w - w) / 2;
        this.panel(x, r.y, w, r.h, '#fff3ddf8', 10);
        this.text(header.top, x + 11, r.y + 25, 15, '#63361d', 'left', tagWidth - 16, true);
        this.text(header.bottom, x + 11, r.y + 45, 14, header.alert ? '#a13d2a' : '#365d3c', 'left', tagWidth - 16, true);
        items.forEach(([id], i) => {
            const status = ingredientStatus(g, id), left = x + tagWidth + (i % columns) * cell, top = r.y + 5 + Math.floor(i / columns) * 25;
            const color = status === 'extra' ? '#a53c22' : '#355236', height = rows === 1 ? 47 : 23;
            this.hit('order:' + id, left, top, cell - 3, height);
            this.box(left, top, cell - 3, height, status === 'done' ? '#e3eacb' : status === 'extra' ? '#f5d4c6' : '#eee1c3', 7);
            if (status === 'extra' && g.canLiftExtra(id))
                this.focusRing({ x: left + 2, y: top + 2, w: cell - 7, h: height - 4 }, '#c95128');
            if (p.stage === 'flipped' && p.activeSauce === id)
                this.box(left + 4, top + 1, cell - 11, 3, id === 'chili' ? '#c1391c' : '#6b3820', 2);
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
    preparePlate(refresh) {
        if (this.plate)
            return;
        const photo = new Image();
        this.plate = photo;
        photo.decoding = 'async';
        photo.fetchPriority = 'low';
        photo.src = "./plate-b239265fffe0.webp";
        photo.decode().then(refresh, () => {
            // Optional art. Keep the street and the regulars visible offline.
            if (this.plate === photo)
                this.plate = undefined;
        });
    }
    drawLobby(night, interactive = false) {
        const c = this.ctx;
        this.hits = [];
        c.clearRect(0, 0, 1280, 720);
        const narrow = globalThis.matchMedia?.('(orientation:portrait)').matches;
        const horizon = narrow ? 204 : 303;
        const street = this.background, seam = Math.round(street.naturalHeight * claySeam);
        if (interactive) {
            c.drawImage(street, 0, 0, street.naturalWidth, seam, 0, 0, 1280, horizon);
        }
        else
            c.drawImage(this.background, 0, 0, 1280, 720);
        const shade = c.createLinearGradient(0, 0, 1170, 120);
        shade.addColorStop(0, night ? '#202a2bf9' : '#39281efa');
        shade.addColorStop(.45, night ? '#27302ce9' : '#453025eb');
        shade.addColorStop(1, night ? '#28323b81' : '#75452a24');
        if (interactive) {
            const y = narrow ? 9 : 57, size = narrow ? 197 : 248;
            this.person(0, narrow ? 1130 : 1140, y + 15, size - 24, size - 13, 'order');
            this.person(2, narrow ? 748 : 710, y + 5, size - 3, size, 'watch');
            this.person(1, narrow ? 942 : 928, y, size, size + 4, 'watch');
            c.drawImage(street, 0, seam, street.naturalWidth, street.naturalHeight - seam, 0, horizon, 1280, 720 - horizon);
            if (!narrow) {
                const vignette = c.createLinearGradient(200, 0, 734, 0);
                vignette.addColorStop(0, '#2e180ddd');
                vignette.addColorStop(.57, '#341b0cba');
                vignette.addColorStop(1, '#32190900');
                c.fillStyle = vignette;
                c.fillRect(0, 0, 1280, 720);
            }
            return;
        }
        c.fillStyle = shade;
        c.fillRect(0, 0, 1280, 720);
        const photo = this.plate;
        if (photo?.complete && photo.naturalWidth) {
            const x = narrow ? 931 : 935, w = narrow ? (night ? 328 : 442) : 468;
            const y = narrow ? (night ? 5 : 41) : 310, h = w * 2 / 3;
            c.save();
            c.translate(x, y);
            this.ellipse(0, h * .82, w * .39, h * .1, '#21110b80');
            c.shadowColor = '#23140bb5';
            c.shadowBlur = 18;
            c.shadowOffsetY = 10;
            c.drawImage(photo, -w / 2, 0, w, h);
            c.restore();
        }
        else {
            const y = narrow ? 4 : 316, size = narrow ? 211 : 260;
            this.person(2, 820, y, size, size, 'happy');
            this.person(0, 1045, y + 5, size, size, 'happy');
        }
    }
    drawFirstPan(p, dt, reduced) {
        const c = this.ctx;
        this.clock += dt;
        c.clearRect(0, 0, this.canvas.width, this.canvas.height);
        c.save();
        c.translate(-firstView.x, -firstView.y);
        drawIron(c, this.kitchen);
        this.drawPancake(p);
        if (p.stage === 'batter' && this.ringGuide) {
            const index = p.batterSectors.indexOf(false);
            const a = this.dragging || p.spread || reduced ? (index + .5) * Math.PI / 8 : this.clock * 2.7;
            c.lineCap = 'round';
            for (let i = 0; i < 16; i++) {
                c.beginPath();
                c.ellipse(640, 505, 143, 62, 0, i * Math.PI / 8 + .04, (i + 1) * Math.PI / 8 - .04);
                c.lineWidth = 5;
                c.strokeStyle = p.batterSectors[i] ? '#608742' : '#ffe9b5b0';
                c.stroke();
            }
            const x = 640 + Math.cos(a) * 143, y = 505 + Math.sin(a) * 62;
            if (!this.dragging && !p.spread) {
                c.beginPath();
                c.ellipse(640, 505, 143, 62, 0, a - 1.18, a);
                c.strokeStyle = '#ffcd63';
                c.lineWidth = 7;
                c.stroke();
                this.handArt(0, x - 34, y - 25, 124, 112);
            }
            if (!batterGaps(p).length) {
                this.ellipse(x, y, 10, 10, '#86431b');
                this.ellipse(x, y, 7, 7, '#fff8bf');
            }
        }
        this.drawWetEdge(p, reduced);
        c.restore();
    }
    drawWetEdge(p, reduced = this.reduced) {
        const gaps = batterGaps(p);
        if (!gaps.length)
            return;
        // Glints sit on the exposed iron inside the actual indentation. They
        // remain visible with the ring hidden, even on a small touch screen.
        const c = this.ctx, light = reduced ? .82 : .76 + .21 * Math.sin(this.clock * 6);
        c.save();
        c.lineCap = 'round';
        for (const sector of gaps) {
            const a = (sector + .5) * Math.PI / 8;
            c.beginPath();
            c.ellipse(640, 502, 173, 75, 0, a - .115, a + .115);
            c.lineWidth = 13;
            c.strokeStyle = '#74390eac';
            c.stroke();
            c.globalAlpha = light;
            c.lineWidth = 8;
            c.strokeStyle = '#ffce5a';
            c.stroke();
            c.globalAlpha = 1;
            this.ellipse(640 + Math.cos(a) * 173, 502 + Math.sin(a) * 75, 5, 4, '#fff8c3');
        }
        c.restore();
    }
    drawBatterRing(p, rotor) {
        const c = this.ctx;
        c.save();
        c.lineWidth = 3;
        for (let i = 0; i < 16; i++) {
            c.strokeStyle = p.batterSectors[i] ? '#c7e5a0' : '#ffe9b580';
            c.beginPath();
            c.ellipse(640, 505, 146, 65, 0, i * Math.PI / 8 + .035, (i + 1) * Math.PI / 8 - .035);
            c.stroke();
        }
        if (rotor !== undefined || !batterGaps(p).length) {
            const a = rotor ?? (p.batterSectors.indexOf(false) + .5) * Math.PI / 8;
            this.ellipse(640 + Math.cos(a) * 146, 505 + Math.sin(a) * 65, 6, 6, '#fff5c1');
            c.strokeStyle = '#795339';
            c.lineWidth = 2;
            c.stroke();
        }
        c.restore();
    }
    drawWorkshop(g, dt) {
        // Match the cooktop in service, enlarged for the trial. Hints and controls are live HTML.
        const c = this.ctx, p = g.cooking, wood = this.background;
        this.clock += dt;
        const seam = Math.round(wood.naturalHeight * claySeam);
        c.drawImage(wood, 0, seam, wood.naturalWidth, wood.naturalHeight - seam, 0, 0, c.canvas.width, c.canvas.height);
        c.save();
        c.scale(c.canvas.width / trialView.w, c.canvas.height / trialView.h);
        c.translate(-trialView.x, -trialView.y);
        drawIron(c, this.kitchen);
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
    drawGesture({ path, opacity, progress }, sauce) {
        const c = this.ctx, origin = path[0];
        const lengths = path.slice(1).map((pt, i) => Math.hypot(pt.x - path[i].x, pt.y - path[i].y));
        let run = progress * lengths.reduce((total, n) => total + n, 0);
        let x = origin.x, y = origin.y;
        c.save();
        c.globalAlpha = .82 * opacity;
        c.lineCap = 'round';
        c.lineJoin = 'round';
        c.beginPath();
        c.moveTo(x, y);
        for (let i = 0; i < lengths.length; i++) {
            const a = path[i], b = path[i + 1], k = Math.min(1, run / (lengths[i] || 1));
            x = a.x + (b.x - a.x) * k;
            y = a.y + (b.y - a.y) * k;
            c.lineTo(x, y);
            run -= lengths[i];
            if (run <= 0)
                break;
        }
        c.setLineDash([4, 9]);
        c.strokeStyle = '#763912';
        c.lineWidth = 6;
        c.stroke();
        c.strokeStyle = '#ffe691';
        c.lineWidth = 3;
        c.stroke();
        c.setLineDash([]);
        this.ellipse(origin.x, origin.y, 7, 7, '#89471e');
        this.ellipse(origin.x, origin.y, 4, 4, '#ffdc79');
        if (sauce)
            this.drawSauceBrush(x, y, .16, sauce === 'chili' ? '#ae321a' : '#60301e');
        else {
            this.ellipse(x, y, 16, 16, '#ffe8ab88');
            this.ellipse(x, y, 10, 10, '#fff9df');
            c.strokeStyle = '#863a15';
            c.lineWidth = 3;
            c.stroke();
        }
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
    }
    makeSauceStamp(hot) {
        const stamp = document.createElement('canvas');
        stamp.width = 48;
        stamp.height = 28;
        const tip = stamp.getContext('2d');
        tip.scale(1, 28 / 48);
        const glaze = tip.createRadialGradient(24, 24, 1, 24, 24, 24);
        glaze.addColorStop(0, hot ? '#b7371e' : '#5c301b');
        glaze.addColorStop(.72, hot ? '#ad3b23cc' : '#6c3820cc');
        glaze.addColorStop(1, '#9b552500');
        tip.fillStyle = glaze;
        tip.fillRect(0, 0, 48, 48);
        return stamp;
    }
    drawSauce(p) {
        var _a, _b;
        const c = this.ctx, face = pancakeFace;
        c.save();
        c.beginPath();
        c.ellipse(face.x, face.y, face.rx, face.ry, 0, 0, Math.PI * 2);
        c.clip();
        for (const kind of ['sweet', 'chili']) {
            const pool = p.saucePool(kind);
            if (pool <= 0)
                continue;
            const hot = kind === 'chili', drops = this.ingredientArrivals.get(p)?.get(kind);
            const lastArrival = drops?.[drops.length - 1] ?? -1;
            const age = this.clock - lastArrival, fall = Math.min(1, age / .26);
            const x = 640 + (hot ? 35 : -35), y = 503 - 38 * (1 - fall * fall);
            const spread = Math.sqrt(pool) * (.54 + .46 * Math.min(1, Math.max(0, (age - .25) / .18)));
            const tint = c.createRadialGradient(x - 8, y - 5, 1, x, y, 34);
            tint.addColorStop(0, hot ? '#bd633b' : '#a2633d');
            tint.addColorStop(.50, hot ? '#943521' : '#6a341e');
            tint.addColorStop(1, hot ? '#5a2219' : '#3f2418');
            c.fillStyle = tint;
            c.beginPath();
            c.ellipse(x, y, 33 * spread, 14 * spread, -.09, 0, Math.PI * 2);
            c.fill();
            this.ellipse(x - 6 * spread, y - 3 * spread, 7 * spread, 1.5 * spread, '#ffcf8f62');
            if (hot)
                for (let i = 0; i < 7; i++)
                    this.ellipse(x + Math.sin(i * 2.2) * 11 * spread, y + Math.cos(i * 3) * 3 * spread, 1.5 * spread, .8 * spread, '#eab349');
        }
        if (p.strokes.length) {
            // Append in brush order. Selecting another bowl never invalidates earlier dry paint.
            let texture = this.sauceTexture.get(p);
            if (!texture) {
                texture = { surface: coatingSurface(), detail: coatingSurface(), painted: 0 };
                this.sauceTexture.set(p, texture);
            }
            const base = texture.surface.getContext('2d'), ink = texture.detail.getContext('2d');
            for (; texture.painted < p.strokes.length; texture.painted++) {
                const { x, y, angle, thin, coat, run, sauce, complete } = p.strokes[texture.painted], i = texture.painted;
                depositCoating(base, coatingStamp(x, y, thin ? 'metered' : 'free'), sauceShades[sauce][Math.min(coat - 1, 2)], complete);
                const a = Math.atan2(Math.sin(angle) / .56, Math.cos(angle)), r = thin ? 31 : 27;
                ink.save();
                ink.translate(x - 435, y - 410);
                ink.scale(1, .56);
                ink.rotate(a);
                // Repeated sweeps deepen the glaze locally without removing earlier paint.
                ink.fillStyle = sauceShades[sauce][Math.min(coat - 1, 2)];
                ink.beginPath();
                ink.ellipse(0, 0, r * .85, r * (.95 + .04 * Math.sin(i)), 0, 0, Math.PI * 2);
                ink.globalAlpha = thin ? .018 : .03;
                ink.fill();
                ink.beginPath();
                ink.ellipse(0, 0, r * .66, r * .81, 0, 0, Math.PI * 2);
                ink.globalAlpha = thin ? .023 : .04;
                ink.fill();
                // Match the previous bristle tips in pan space so the grooves bend through turns.
                const prev = p.strokes[i - 1], ux = prev ? prev.x - x : 0, uy = prev ? (prev.y - y) / .56 : 0;
                const delta = prev ? Math.atan2(Math.sin(prev.angle) / .56, Math.cos(prev.angle)) - a : 0;
                const linked = prev && prev.run === run && prev.sauce === sauce && Math.hypot(ux, uy) < 22 && Math.cos(delta) > -.12;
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
                    ink.lineWidth = j % 2 ? 2.15 : 1.5;
                    ink.strokeStyle = j % 2 ? '#4e180a' : '#ffcd83';
                    ink.globalAlpha = (thin ? .13 : .34) * (.63 + .37 * Math.cos(i * .25 + j));
                    ink.stroke();
                }
                // The same stroke leaves small pools of roasted sauce and a glint
                // along the wet lip. Store them with the pigment, including on replay.
                const spot = Math.sin(i * 2.39996) * 18;
                ink.fillStyle = sauce === 'chili' ? '#8a1506' : '#501707';
                ink.globalAlpha = thin ? .28 : .49;
                ink.beginPath();
                ink.ellipse(-2, spot, 1.1 + .9 * Math.cos(i), 1.15, .16, 0, 7);
                ink.fill();
                if (i % 3 === 0) {
                    ink.fillStyle = '#ffe8aa';
                    ink.globalAlpha = thin ? .33 : .72;
                    ink.beginPath();
                    ink.ellipse(1, spot - 1.2, 2.8 + 1.8 * Math.cos(i), 1.17, .05, 0, 7);
                    ink.fill();
                }
                if (sauce === 'chili' && i % 3 === 0) {
                    ink.fillStyle = '#f9b344';
                    ink.globalAlpha = .72;
                    ink.beginPath();
                    ink.ellipse(4, -7, 2.2, 1.2, .3, 0, 7);
                    ink.fill();
                }
                ink.restore();
            }
            c.save();
            // The browned flour should still show through a full coat.
            c.globalCompositeOperation = 'multiply';
            c.globalAlpha *= p.meteredBrush ? .29 + p.brushLimit * .24 : .57;
            c.drawImage(texture.surface, 435, 410);
            c.restore();
            // The metered brush carries a fixed wet charge. Its thicker edge travels over a thin base coat.
            if (p.meteredBrush && p.brushTail.length) {
                if (!texture.wet) {
                    texture.wet = coatingSurface();
                }
                if (texture.lastTravel !== p.brushTravel) {
                    const wet = texture.wet.getContext('2d');
                    wet.clearRect(0, 0, 410, 184);
                    for (const mark of p.brushTail) {
                        const age = p.brushTravel - mark.travel;
                        wet.globalAlpha = .10 * Math.min(1, Math.max(0, (p.brushReach - age) / (.22 * p.brushReach)));
                        const stamp = (_a = this.sauceStamps)[_b = mark.sauce] ?? (_a[_b] = this.makeSauceStamp(mark.sauce === 'chili'));
                        wet.drawImage(stamp, mark.x - 435 - 24, mark.y - 410 - 14);
                    }
                    texture.lastTravel = p.brushTravel;
                }
                c.drawImage(texture.wet, 435, 410);
            }
            c.save();
            c.globalAlpha *= .84;
            c.drawImage(texture.detail, 435, 410);
            c.restore();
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
    drawCrunch(p) {
        const c = this.ctx;
        if (this.crispAim && this.crispAim.pan === p) {
            const aimed = this.crispAim.aimed, zh = getLanguage() === 'zh';
            c.save();
            c.lineJoin = 'round';
            c.lineCap = 'round';
            c.beginPath();
            if (aimed) {
                c.moveTo(536, 497);
                c.lineTo(744, 497);
                for (const s of [-1, 1]) {
                    c.moveTo(640 + s * 88, 486);
                    c.lineTo(640 + s * 104, 497);
                    c.lineTo(640 + s * 88, 508);
                }
            }
            else
                c.ellipse(640, 502, 58, 34, 0, 0, Math.PI * 2);
            c.lineWidth = 9;
            c.strokeStyle = '#66350f';
            c.stroke();
            c.lineWidth = 4;
            c.strokeStyle = '#fff2bf';
            c.stroke();
            this.box(552, 422, 176, 32, '#462619ef', 13);
            this.text(aimed ? (zh ? '横划，咔嚓！' : 'Swipe across!') : (zh ? '拖到饼心' : 'To the center'), 640, 445, 18, '#fff2bf', 'center', 158, true);
            c.restore();
        }
        if (this.reduced || !this.crumbs || this.crumbs.dish !== p)
            return;
        const u = (this.clock - this.crumbs.at) / .39;
        if (u < 0 || u >= 1)
            return;
        const x = 640 + (this.crumbs.x - 640) * .32;
        for (let i = 0; i < 17; i++) {
            const s = i % 2 ? 1 : -1, k = i * 2.39996;
            c.save();
            c.globalAlpha = 1 - u * u;
            c.translate(x + s * (29 + Math.sin(k) * 65) * u, 515 - (175 + Math.cos(k) * 87) * u + 244 * u * u);
            c.rotate(k + u * 8);
            this.path([[-4, 1], [0, -4], [5, 2]], i % 3 ? '#ffdf7f' : '#fff0b6', '#b46621', 1);
            c.restore();
        }
    }
    drawPress(p) {
        const c = this.ctx, zh = getLanguage() === 'zh', ratio = Math.min(1, p.heat / cookTimes.ready);
        c.save();
        if (this.pressing) {
            const x = Math.min(720, Math.max(560, this.pointer.x));
            this.ellipse(x, 526, 51, 14, '#5522004d');
            c.save();
            c.translate(x, 510);
            c.rotate(.67);
            this.sprite(14, -46, -85, 144, 125);
            c.restore();
            if (!this.reduced) {
                c.lineWidth = 3;
                c.lineCap = 'round';
                for (let n = 0; n < 6; n++) {
                    const t = (p.foldTime * 2.3 + n * .41) % 1, s = n % 2 ? 1 : -1, x = 640 + s * (94 + 26 * t), y = 523 - t * 58;
                    c.globalAlpha = Math.sin(t * Math.PI) * .74;
                    c.strokeStyle = '#fff4ce';
                    c.beginPath();
                    c.moveTo(x, y);
                    c.quadraticCurveTo(x + s * 11, y - 12, x + s * 6, y - 19);
                    c.stroke();
                }
                c.globalAlpha = 1;
            }
        }
        const label = this.pressing ? (zh ? '滋啦！' : 'Sizzle!') : (zh ? '按住饼身快烙' : 'Hold to toast');
        this.box(552, 568, 176, 45, '#40241beb', 12);
        this.text(label, 640, 592, 19, '#ffebb8', 'center', 162, true);
        this.box(566, 599, 148, 6, '#986741', 3);
        this.box(566, 599, 148 * ratio, 6, '#ffc755', 3);
        c.restore();
    }
    drawFlipCatch(p) {
        const c = this.ctx, drag = this.returning, land = this.landing?.pan === p ? this.landing : null;
        const side = drag?.side ?? land?.side ?? 1, age = land ? this.clock - land.at : -1;
        if (!drag && age > .85)
            return;
        c.save();
        c.lineCap = 'round';
        c.lineJoin = 'round';
        if (drag) {
            const tx = 640 + side * (drag.reached ? FlipReturn.back + 23 : 0);
            const from = 640 + side * (drag.reached ? 6 : 168), y = 504;
            const step = drag.reached ? side : -side;
            c.beginPath();
            c.moveTo(from, y);
            c.lineTo(tx, y);
            c.moveTo(tx - 15 * step, y - 10);
            c.lineTo(tx, y);
            c.lineTo(tx - 15 * step, y + 10);
            c.strokeStyle = '#65300fca';
            c.lineWidth = 10;
            c.stroke();
            c.strokeStyle = '#ffedab';
            c.lineWidth = 4;
            c.stroke();
            c.beginPath();
            c.arc(tx, y, 23, -Math.PI / 2, Math.PI * (1.5 - 2 * p.flippedFor / FlipReturn.windowSeconds));
            c.strokeStyle = '#a65018';
            c.lineWidth = 6;
            c.stroke();
            c.strokeStyle = '#ffe790';
            c.lineWidth = 3;
            c.stroke();
            this.box(568, 422, 144, 34, '#452917ee', 17);
            const zh = getLanguage() === 'zh';
            this.text(drag.reached ? (zh ? '拉回锅边！' : 'Pull back!') : (zh ? '划到饼心' : 'To center'), 640, 446, 20, '#ffe9ab', 'center', 133, true);
        }
        if (drag || age < .21) {
            const tip = drag ? Math.max(444, Math.min(836, this.pointer.x)) : 640 + side * (135 + Math.max(0, age) * 210);
            c.save();
            if (!drag)
                c.globalAlpha = Math.min(1, (.21 - age) * 8);
            c.translate(tip, 533);
            c.scale(-side, 1);
            c.rotate(-2.51);
            this.sprite(14, -31, -64, 108, 96);
            c.restore();
        }
        if (land && age >= 0) {
            c.globalAlpha = Math.min(1, (.85 - age) * 5);
            if (!this.reduced && age < .32) {
                const u = age / .32, x = 640 + side * 150;
                c.save();
                c.globalAlpha = 1 - u;
                for (let i = 0; i < 9; i++) {
                    const a = i * Math.PI * 2 / 9, r = 12 + u * 50;
                    c.beginPath();
                    c.moveTo(x + Math.cos(a) * r, 507 + Math.sin(a) * r);
                    c.lineTo(x + Math.cos(a) * (r + 11), 507 + Math.sin(a) * (r + 11));
                    c.strokeStyle = i % 2 ? '#ffe179' : '#fff8d0';
                    c.lineWidth = 5;
                    c.stroke();
                }
                c.restore();
            }
            this.box(555, 426, 170, 39, '#205844ed', 19);
            this.text(getLanguage() === 'zh' ? '回铲接住！' : 'Nice catch!', 640, 453, 22, '#fff1bc', 'center', 157, true);
        }
        c.restore();
    }
    drawPourGuide(g) {
        const c = this.ctx, move = g.openingMove, zh = getLanguage() === 'zh', teach = g.guidedOrder;
        const tracing = this.priming !== null, arc = this.priming ?? .84;
        const a = tracing ? Math.atan2((this.pointer.y - 505) / 94, (this.pointer.x - 640) / 205) :
            this.reduced ? -.48 : this.clock * 2.8;
        const x = 640 + Math.cos(a) * 146, y = 505 + Math.sin(a) * 65;
        c.save();
        c.lineCap = 'round';
        const deal = g.target?.special;
        const goal = deal ? (deal === 'egg' ? (zh ? '双蛋同摊 +¥1' : 'Twin eggs +¥1') : (zh ? '双脆咔嚓 +¥1' : 'Snap crisps +¥1')) : nextReward(g, zh), plain = g.catchAvailable && g.target && isPlain(g.target.recipe);
        c.globalAlpha = teach || tracing || goal || plain ? 1 : .62;
        if (this.ringGuide) {
            c.lineWidth = 2.6;
            c.strokeStyle = '#ffedb575';
            for (let i = 0; i < 16; i++) {
                c.beginPath();
                c.ellipse(640, 505, 146, 65, 0, i * Math.PI / 8 + .038, (i + 1) * Math.PI / 8 - .038);
                c.stroke();
            }
            c.shadowColor = '#271303';
            c.shadowBlur = 4;
            c.lineWidth = 4;
            c.strokeStyle = '#ffde89';
            c.beginPath();
            c.ellipse(640, 505, 146, 65, 0, a - arc, a, arc < 0);
            c.stroke();
            this.ellipse(x, y, tracing ? 11 : 7, tracing ? 8 : 6, '#fff1af');
        }
        if (teach || tracing || goal || plain) {
            const start = plain ? (zh ? '绕圈摊白饼' : 'Circle for plain') : zh ? (teach && !g.openingCompleted ? '绕圈摊第一张' : '绕圈再摊一张') : 'Circle to start';
            const line = move ? moveLabel(move, zh) + ' +¥1' : goal || (plain ? (zh ? '回铲接饼 +¥2' : 'Flip catch +¥2') : '');
            this.text(tracing ? (zh ? '顺着圈滑动' : 'Keep circling') : start, 640, line ? 502 : 513, 23, '#fff6de', 'center', 240, true);
            if (line)
                this.text(line, 640, 531, 18, '#ffdc8b', 'center', 226, true);
        }
        c.restore();
    }
    drawHerbLink(c, boxes) {
        if (boxes.length !== 2)
            return;
        const [a, b] = boxes, down = b.y > a.y;
        // Run the cue between the real tray centres on either layout, clear of labels.
        const x = down ? a.x + a.w * .48 : (a.x + a.w + b.x) / 2;
        const y = down ? (a.y + a.h + b.y) / 2 : a.y + a.h * .37;
        const d = down ? 21 : 40;
        c.save();
        c.translate(x, y);
        if (down)
            c.rotate(Math.PI / 2);
        c.lineCap = 'round';
        c.lineJoin = 'round';
        c.beginPath();
        c.moveTo(-d, 0);
        c.lineTo(d, 0);
        c.moveTo(d - 10, -9);
        c.lineTo(d, 0);
        c.lineTo(d - 10, 9);
        c.strokeStyle = '#653819';
        c.lineWidth = 10;
        c.stroke();
        c.strokeStyle = '#ffdd78';
        c.lineWidth = 5;
        c.stroke();
        const u = this.reduced ? 0 : Math.min(1, (this.clock % 1.4) * 1.05);
        c.beginPath();
        c.arc(-d + 2 * d * u, 0, 6, 0, Math.PI * 2);
        c.fillStyle = '#fff6c8';
        c.fill();
        c.strokeStyle = '#9b521c';
        c.lineWidth = 2;
        c.stroke();
        c.restore();
    }
    drawCookingStatus(p) {
        const zh = getLanguage() === 'zh', state = p.doneness;
        const labels = { raw: zh ? '生饼' : 'Raw', ready: zh ? '已熟' : 'Ready', scorched: zh ? '焦边' : 'Scorched', charred: zh ? '焦糊' : 'Burnt through' };
        if (state === 'raw' && p.stage !== 'bagged')
            labels.raw = (zh ? '再烙 ' : 'Cook ') + Math.max(.1, p.secondsUntilReady(this.pressing)).toFixed(1) + 's';
        const coating = coatingStatus(p, zh);
        this.box(567, 82, coating ? 339 : 146, 21, '#483222ee', 6);
        const near = state === 'ready' && p.heat >= p.scorchAt - 8 && p.stage !== 'bagged';
        const ink = near || state === 'scorched' || state === 'charred' ? '#ffad82' : '#ffedc5';
        if (near)
            labels.ready = (zh ? '快焦了 ' : 'Hot · ') + Math.ceil(p.scorchAt - p.heat) + 's';
        this.text((zh ? '火候 · ' : 'Griddle · ') + labels[state], 578, 97, 13, ink, 'left', 130, true);
        if (coating) {
            const ink = coating.value === 1 ? '#aff29c' : '#ffebc5';
            this.text(coating.text, 713, 97, 14, ink, 'left', 118, true);
            this.box(836, 90, 57, 5, '#8d765e', 2);
            if (coating.value > 0)
                this.box(836, 90, 57 * coating.value, 5, ink, 2);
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
    drawVapour(p) {
        const c = this.ctx, smoke = p.charring;
        const folded = p.stage === 'folded', width = folded ? 43 : 30 + 26 * p.spread;
        const strength = Math.min(1, p.heat / .8) * (.26 + .34 * smoke);
        c.save();
        c.lineCap = 'round';
        c.strokeStyle = smoke > .48 ? '#91857b' : '#fff8dd';
        for (let n = 0; n < 4; n++) {
            const f = (this.clock * (.35 + smoke * .24) + n * .25) % 1;
            const x = 640 + (n - 1.5) * width, y = (folded ? 490 : 473 - 27 * p.spread) - f * (43 + smoke * 18);
            const sway = 13 + smoke * 11;
            c.globalAlpha = Math.sin(f * Math.PI) * strength * .65;
            c.lineWidth = 2 + f * 4 + smoke * 3;
            c.beginPath();
            c.moveTo(x, y);
            c.bezierCurveTo(x - sway, y - 18, x + sway, y - 33, x, y - 48);
            c.stroke();
            c.globalAlpha *= .4;
            c.lineWidth *= 3.6;
            c.stroke();
        }
        c.restore();
    }
    drawBubbles(p) {
        const life = Math.min(1, p.heat * 2, 1 - (p.heat - cookTimes.ready) / 3);
        if (life <= 0 || p.stage === 'folding' || p.stage === 'folded' || p.stage === 'bagged')
            return;
        const c = this.ctx;
        c.save();
        c.lineCap = 'round';
        for (const b of batterBubbles) {
            const f = (p.heat / b.period + b.phase) % 1;
            if (f > .83)
                continue;
            const r = b.r * Math.sin(Math.min(1, f / .72) * Math.PI * .5);
            c.globalAlpha = life * Math.min(1, f * 5, (.83 - f) * 7);
            this.ellipse(b.x, b.y + 1, r + .4, r * .53, '#b275364a');
            if (f < .69) {
                this.ellipse(b.x, b.y, r, r * .5, '#ffe8af');
                c.beginPath();
                c.ellipse(b.x, b.y, r * .72, r * .38, 0, 3.4, 5.1);
                c.lineWidth = 1.7;
                c.strokeStyle = '#fffdf0';
                c.stroke();
            }
            else {
                c.beginPath();
                c.ellipse(b.x, b.y, r * (1 + f - .69), r * .5, 0, 0, Math.PI * 2);
                c.lineWidth = 1.4;
                c.strokeStyle = '#fff0b7';
                c.stroke();
            }
        }
        c.restore();
    }
    drawBladeLift(p, phase) {
        const c = this.ctx, blade = this.blade?.pan === p ? this.blade : null;
        const side = blade?.side ?? 1;
        const grip = this.lifting ? Math.max(0, Math.min(1, (228 - side * (this.pointer.x - 640)) / 74)) : 0;
        const level = this.reduced ? .84 : easeFold((this.clock - (blade?.since ?? this.clock)) / .18) *
            (1 + .046 * Math.sin(this.clock * 3.4) + grip * .18);
        const wave = Math.sin(Math.PI * phase);
        c.save();
        const shadow = c.createRadialGradient(0, 0, 16, 0, 0, 210);
        shadow.addColorStop(0, '#140a05b0');
        shadow.addColorStop(.83, '#1a0c05a8');
        shadow.addColorStop(1, '#22100300');
        c.translate(640 + side * 5, 506);
        c.scale(1 - .09 * wave, .448);
        c.globalAlpha = 1 - .4 * wave;
        c.fillStyle = shadow;
        c.fillRect(-210, -210, 420, 420);
        c.restore();
        if (phase < .24 && blade && !this.returning && this.landing?.pan !== p) {
            c.save();
            c.globalAlpha = 1 - easeFold(phase / .24);
            c.translate(640 + side * (89 - grip * 22 - 80 * phase), 509 - level * 47);
            c.scale(side, 1);
            c.rotate(1.487 + .09 * grip);
            this.sprite(14, -43, -134, 159, 145);
            c.restore();
        }
        const sheet = this.sheet ?? (this.sheet = new DoughSurface());
        sheet.draw(c, side, level, phase, (surface, egg) => {
            const current = this.ctx;
            this.ctx = surface;
            try {
                this.drawPancake(p, egg);
            }
            finally {
                this.ctx = current;
            }
        });
    }
    drawDough(p) {
        const c = this.ctx;
        c.save();
        c.beginPath();
        if (p.stage === 'batter') {
            const points = Array.from({ length: 32 }, (_, i) => {
                const a = (i + .5) * Math.PI / 16, k = Math.floor(i / 2), covered = Number(p.batterSectors[k]) * .5 + Number(p.batterSectors[(k + 15) % 16]) * .25 + Number(p.batterSectors[(k + 1) % 16]) * .25, r = 58 + 144 * covered;
                return { x: 640 + Math.cos(a) * r, y: 502 + Math.sin(a) * r * .435 };
            });
            c.moveTo((points[31].x + points[0].x) / 2, (points[31].y + points[0].y) / 2);
            points.forEach((point, i) => { const n = points[(i + 1) % 32]; c.quadraticCurveTo(point.x, point.y, (point.x + n.x) / 2, (point.y + n.y) / 2); });
            c.closePath();
        }
        else {
            for (let n = 0; n < 160; n++) {
                const a = n * Math.PI / 80;
                const r = 201 + 1.8 * Math.sin(7 * a) + Math.cos(19 * a) + 1.6 * Math.sin(37 * a) + .9 * Math.sin(65 * a);
                c.lineTo(640 + Math.cos(a) * r, 502 + Math.sin(a) * r * 88 / 202);
            }
            c.closePath();
        }
        c.fillStyle = '#f6e4b9';
        c.fill();
        c.strokeStyle = '#c8a377';
        c.lineWidth = 2;
        c.stroke();
        c.clip();
        c.globalAlpha = (p.stage === 'batter' ? .09 + .18 * p.spread : .79) + .21 * Math.min(1, p.heat / 5);
        claySprite(c, this.kitchen, 'wheat', 430, 409, 420, 186);
        c.globalAlpha = 1;
        // The current path is still the real dough silhouette, including a partial pour.
        // Toast its lip first, then let the dark blisters spread inwards.
        const gold = Math.min(1, p.heat / cookTimes.ready);
        c.globalAlpha = gold * gold * .85;
        c.lineWidth = 9;
        c.strokeStyle = '#e7a342';
        c.stroke();
        c.globalAlpha = gold * gold * .66;
        c.lineWidth = 3.5;
        c.strokeStyle = '#a0571c';
        c.stroke();
        if (p.charring > 0) {
            const edge = Math.max(0, Math.min(1, 1 - (p.scorchAt - p.heat) / 8));
            c.globalAlpha = p.charring;
            c.drawImage(this.toastedSurface(), 435, 412);
            c.globalAlpha = edge * .8;
            c.strokeStyle = p.heat >= p.charAt ? '#201714' : '#5c2a13';
            c.lineWidth = 4 + 24 * p.charring;
            c.stroke();
        }
        c.globalAlpha = 1;
        this.drawBubbles(p);
        if (p.stage === 'batter')
            this.drawBatterTrail(p);
        c.restore();
    }
    drawPancake(p, showEggSide = p.stage === 'egg', outside = false) {
        this.drawDough(p);
        if (outside && p.ingredients.egg && p.eggSpread === 1) {
            this.ctx.save();
            this.ctx.globalAlpha = .88;
            claySprite(this.ctx, this.kitchen, 'omelette', 428, 410, 424, 184);
            this.ctx.restore();
        }
        if (showEggSide && !outside)
            this.drawEggs(p);
        if (!showEggSide && (p.ingredients.sweet || p.ingredients.chili))
            this.drawSauce(p);
        const pinchAge = this.drawHerbs(p, showEggSide);
        if (!outside) {
            this.drawFillings(p, showEggSide);
            if (pinchAge < sprinkleTime + .086 && !this.dragging && !p.heldEgg &&
                (p.stage === 'egg' || (p.stage === 'flipped' && p.flippedFor >= .24))) {
                const hand = pinchPoint(Math.min(1, pinchAge / sprinkleTime));
                const leave = easeFold((pinchAge - sprinkleTime) / .086);
                const c = this.ctx;
                c.save();
                c.globalAlpha *= easeFold(pinchAge / .048) * (1 - leave);
                c.translate(hand.x + 16 * leave, hand.y - 12 * leave);
                c.rotate(.12 * Math.sin(2 * Math.PI * pinchAge / sprinkleTime));
                this.handArt(2, -8, -25, 78, 88);
                c.restore();
            }
        }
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
                const leaf = id === 'lettuce', drop = Math.min(1, age / (leaf ? .23 : .16));
                const bounce = Math.sin(Math.PI * Math.min(1, Math.max(0, (age - (leaf ? .23 : .16)) / .095)));
                const air = 1 - drop, spin = i % 2 ? 1 : -1;
                const rise = (leaf ? 39 : 29) * (1 - drop * drop) + bounce * (id === 'crisp' ? 3 : 1.6);
                const { w, h, x, y, angle, mirror, variant } = piece;
                this.ellipse(x + 2, y + h * .26, w * (.44 - .15 * air), h * .33, drop < .68 ? '#50311b17' : '#50311b38');
                c.save();
                c.translate(x + spin * air * (leaf ? 13 : 18), y - rise);
                c.rotate(angle + spin * (leaf ? .41 : .24) * air);
                c.scale(mirror ? -1 : 1, 1 - (leaf ? .37 : .12) * air - .06 * bounce);
                this.drawServingPiece(id, w, h, variant);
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
    drawServingPiece(id, w, h, variant = 0) {
        if (!this.foodAtlas.naturalWidth)
            return;
        if (id === 'chicken') {
            drawProp(this.ctx, this.market, 'cutlet', -w / 2, -h / 2, w, h);
            return;
        }
        const c = this.ctx, sprite = this.servingSprite(id);
        if (id !== 'crisp') {
            c.drawImage(sprite, -w / 2, -h / 2, w, h);
            return;
        }
        // Each section breaks at a different notch. A pale interior edge sits
        // against the darker fried crust, with a small loose fragment beside it.
        const cut = w * (.29 + .045 * variant);
        c.save();
        c.beginPath();
        c.moveTo(-w / 2, -h / 2);
        c.lineTo(cut, -h / 2);
        c.lineTo(cut - w * .09, -h * .20);
        c.lineTo(cut + w * .045, -h * .07);
        c.lineTo(cut - w * .11, h * .16);
        c.lineTo(cut - w * .07, h * .5);
        c.lineTo(-w / 2, h * .5);
        c.closePath();
        c.clip();
        c.drawImage(sprite, -w / 2, -h / 2, w, h);
        c.lineWidth = 2;
        c.strokeStyle = '#ffde85';
        c.stroke();
        c.restore();
        this.path([[cut + 1, h * .12], [cut + w * .07, h * .24], [cut - 1, h * .32]], '#f5b349', '#b95f1f', .7);
    }
    drawHerbs(p, showEggSide) {
        const c = this.ctx, times = this.ingredientArrivals.get(p);
        let newest = Infinity;
        for (const id of herbs) {
            const total = p.ingredients[id] || 0, under = p.underside[id] || 0;
            const from = showEggSide ? 0 : under, to = showEggSide ? under : total;
            const style = herbStyles[id];
            for (let n = from; n < to; n++) {
                const age = this.clock - (times?.get(id)?.[n] ?? -1), pieces = herbScatter(id, n);
                newest = Math.min(newest, age);
                for (const piece of pieces) {
                    const elapsed = age - piece.delay;
                    if (elapsed < 0)
                        break;
                    let { x, y, angle } = piece;
                    const w = style.w * piece.size, h = style.h * piece.size;
                    if (elapsed < style.flight + style.settle) {
                        const fall = Math.min(1, elapsed / style.flight), air = 1 - fall;
                        const land = 1 - easeFold((elapsed - style.flight) / style.settle);
                        const arc = Math.sin(Math.PI * fall), hop = Math.sin(Math.PI * land), spin = piece.spin;
                        x += (piece.origin.x - x) * air;
                        y += (piece.origin.y - y) * (1 - fall * fall) - arc * 14;
                        if (id === 'cilantro') {
                            x += spin * 11 * Math.sin(2 * Math.PI * fall);
                            y -= hop * 1.5;
                            angle += spin * (air * 4 + hop * .16);
                        }
                        else if (id === 'scallion') {
                            x -= spin * 8 * fall * land;
                            y -= hop * 3;
                            angle -= spin * (air * 1.7 + land * 1.3);
                        }
                        else {
                            x += spin * (arc * 24 + fall * land * 4);
                            y -= hop * 5;
                            angle += spin * (air * 5 + land * 2);
                        }
                        this.ellipse(piece.x, piece.y + 1, w * .43, h * .37, '#49372128');
                    }
                    c.save();
                    c.translate(x, y);
                    c.rotate(angle);
                    this.drawServingPiece(id, w, h);
                    c.restore();
                }
            }
        }
        return newest;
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
            if (layer.mirror)
                c.scale(-1, 1);
            this.drawServingPiece(id, w * .93, Math.min(h * .78, depth + (id === 'lettuce' ? 12 : 5)), layer.variant);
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
        const crease = 502;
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
        rollLid(c, strip, lid, close, shape.thickness, ((p.foldGrab?.x ?? 640) - 640) / 74);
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
    drawHandOff(surface, p, touch) {
        // Draw directly in the display's coordinates. The portrait guest and
        // griddle crops are separated by the ticket and hint strip.
        const saved = this.ctx, c = surface.getContext('2d');
        c.save();
        this.ctx = c;
        try {
            const scale = touch.over ? .62 : .75;
            c.translate(Math.max(55, Math.min(surface.width - 55, touch.x)), Math.max(75, touch.y - 34));
            if (touch.over) {
                c.shadowColor = '#ffdf70';
                c.shadowBlur = 16;
                this.ellipse(0, -4, 60, 48, '#f8d67475');
            }
            c.scale(scale, scale);
            c.rotate(-.075);
            c.translate(-640, -504);
            this.drawFilledBag(p, true);
        }
        finally {
            this.ctx = saved;
            c.restore();
        }
    }
    drawFilledBag(p, held = false) {
        const c = this.ctx, { shape } = this.foldSurfaces(p);
        const pose = packingPose(held ? 1 : p.foldTime, shape.thickness);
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
        // The handle still accepts an immediate fold while the flip settles.
        if (p.foldDragging || this.returning ||
            (p.stage === 'flipped' && (p.flippedFor < .42 || this.landing?.pan === p && this.clock - this.landing.at < .32)))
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
        if (this.dragging || filling) {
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
    drawEggLips(egg, layer, multiple) {
        if (egg.age < .2)
            return;
        const c = this.ctx, second = layer % 2 === 1;
        c.save();
        c.scale(1, 1 / 2.2);
        c.lineCap = 'round';
        const light = second ? '#fffbe4' : '#fff4b4', shade = second ? '#d67826ad' : '#a86917ad';
        if (!egg.broken) {
            // The second yolk gets the opposite crescent even at the same crack point.
            const start = second ? .2 : Math.PI + .2;
            c.globalAlpha = Math.min(1, (egg.age - .2) * 9) * (.87 + .1 * Math.sin(egg.age * 5));
            c.beginPath();
            c.ellipse(egg.x, egg.y * 2.2, 29, 31, 0, start, start + 2.48);
            c.strokeStyle = shade;
            c.lineWidth = 6;
            c.stroke();
            c.strokeStyle = light;
            c.lineWidth = 3;
            c.stroke();
            c.restore();
            return;
        }
        let lips = this.wetLips.get(egg);
        if (!lips) {
            if (egg.spread >= 1) {
                c.restore();
                return;
            }
            lips = { near: new Uint8Array(eggAreas.length), seen: new Float32Array(eggAreas.length) };
            this.wetLips.set(egg, lips);
        }
        let remaining = false;
        for (let i = 0; i < eggAreas.length; i++) {
            if (egg.spread < 1 && !egg.covered[i]) {
                for (const neighbor of eggNeighbors[i]) {
                    if (!egg.covered[neighbor.index])
                        continue;
                    lips.near[i] = neighbor.index + 1;
                    lips.seen[i] = egg.age;
                    break;
                }
            }
            const fade = 1 - (egg.age - lips.seen[i]) / .16;
            if (!lips.near[i] || fade <= 0)
                continue;
            remaining = true;
            const gap = eggAreas[i], edge = eggAreas[lips.near[i] - 1];
            const vx = edge.x - gap.x, vy = 2.2 * (edge.y - gap.y);
            const length = Math.hypot(vx, vy), dx = vx / length, dy = vy / length;
            const offset = length * .45 + (multiple ? (second ? 3.5 : -3.5) : 0);
            const x = gap.x + dx * offset, y = gap.y * 2.2 + dy * offset, r = 9 * fade;
            c.globalAlpha = .73 * fade;
            c.beginPath();
            c.moveTo(x - dy * r, y + dx * r);
            c.quadraticCurveTo(x - dx * r * .95, y - dy * r * .95, x + dy * r, y - dx * r);
            c.strokeStyle = shade;
            c.lineWidth = 4;
            c.stroke();
            c.strokeStyle = light;
            c.lineWidth = 2.2;
            c.stroke();
        }
        if (!remaining && egg.spread >= 1)
            this.wetLips.delete(egg);
        c.restore();
    }
    drawEggCoating(egg) {
        let layer = this.eggTexture.get(egg);
        if (!layer) {
            layer = { surface: coatingSurface(), detail: coatingSurface(), painted: 0 };
            this.eggTexture.set(egg, layer);
        }
        const base = layer.surface.getContext('2d'), detail = layer.detail.getContext('2d');
        detail.lineCap = 'round';
        for (; layer.painted < egg.strokes.length; layer.painted++) {
            const i = layer.painted, point = egg.strokes[i], prev = egg.strokes[i - 1];
            depositCoating(base, coatingStamp(point.x, point.y, 'egg'), '#ffce4d', egg.spread === 1 && i === egg.strokes.length - 1);
            if (!prev || point.move)
                continue;
            // Keep the yolk drag visible on top without repeatedly darkening the base.
            detail.save();
            detail.scale(1, .45);
            detail.beginPath();
            detail.moveTo(prev.x - 435, (prev.y - 410) / .45);
            detail.lineTo(point.x - 435, (point.y - 410) / .45);
            detail.strokeStyle = '#f6961406';
            detail.lineWidth = 58;
            detail.stroke();
            detail.strokeStyle = '#fff1a90f';
            detail.lineWidth = 30;
            detail.stroke();
            detail.restore();
        }
        const c = this.ctx;
        c.save();
        c.globalAlpha *= .74;
        c.drawImage(layer.surface, 435, 410);
        c.drawImage(layer.detail, 435, 410);
        c.restore();
    }
    drawEggs(p) {
        const c = this.ctx, face = pancakeFace;
        c.save();
        c.beginPath();
        c.ellipse(face.x, face.y, face.rx, face.ry, 0, 0, Math.PI * 2);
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
            if (egg.strokes.length)
                this.drawEggCoating(egg);
            if (spread < 1) {
                const size = (egg.broken ? Math.max(0, 1 - spread * 1.8) : 1) * (.62 + .38 * settle);
                const yolk = c.createRadialGradient(egg.x - 4, egg.y - 4, 1, egg.x, egg.y, 17);
                yolk.addColorStop(0, '#fff2a4');
                yolk.addColorStop(.3, '#ffc83d');
                yolk.addColorStop(1, '#e79816');
                this.ellipse(egg.x, egg.y + 2, 17 * size, 10 * size, '#bb841d55');
                this.ellipse(egg.x, egg.y, 16 * size, 10 * size, yolk);
                this.ellipse(egg.x - 5 * size, egg.y - 3 * size, 4 * size, 2 * size, '#fff5ce');
            }
        }
        if (p.eggLayers.length && p.eggSpread === 1) {
            c.globalAlpha = .69;
            claySprite(c, this.kitchen, 'omelette', 429, 409, 422, 186);
            c.globalAlpha = 1;
        }
        if (p.eggLayers.length && p.charring > 0) {
            c.globalAlpha = .68 * p.charring;
            c.drawImage(this.toastedSurface(), 435, 412);
            c.globalAlpha = 1;
        }
        if (!p.heldEgg && p.stage === 'egg') {
            for (let i = 0; i < p.eggLayers.length; i++) {
                const egg = p.eggLayers[i];
                if (!p.eggLayers.some((other, j) => j < i && other.covered === egg.covered))
                    this.drawEggLips(egg, i, p.eggLayers.length > 1);
            }
        }
        c.restore();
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
    drawRushPreview(g, portrait) {
        // One passive ticket. The waiting neighbor never steals the active guest's hit box.
        const zh = getLanguage() === 'zh', r = g.rush.peekNext();
        const entries = foods.filter(([id]) => id !== 'batter' && r[id]);
        const x = portrait ? 673 : 790, y = portrait ? 134 : 150, scale = portrait ? 1.31 : 1;
        const width = 291 * scale;
        this.person((g.serial + 1) % 3, 1153, 142 + 2 * Math.sin(this.clock * 2.5), 155, 185);
        this.panel(x, y, width, 99 * scale, '#28493fe9', 13);
        this.text(zh ? '下一单' : 'Up next', x + 17 * scale, y + 29 * scale, 19 * scale, '#fff3c8', 'left', 126 * scale, true);
        const eggs = r.egg === 2 ? (zh ? '双蛋' : 'Double egg') : r.egg ? (zh ? '单蛋' : '1 egg') : (zh ? '无蛋' : 'No egg');
        this.text(eggs, x + width - 16 * scale, y + 28 * scale, 16 * scale, '#fee2a0', 'right', 116 * scale, true);
        const step = Math.min(52, 265 / entries.length);
        entries.forEach(([id], i) => {
            const left = x + scale * (15 + i * step);
            this.box(left, y + 40 * scale, (step - 4) * scale, 47 * scale, '#fff0ce', 7);
            this.foodArt(id, left + 3 * scale, y + 43 * scale, (step - 10) * scale, 40 * scale);
            if (r[id] > 1) {
                this.ellipse(left + (step - 9) * scale, y + 79 * scale, 10 * scale, 10 * scale, '#a74322');
                this.text(String(r[id]), left + (step - 9) * scale, y + 84 * scale, 15 * scale, 'white');
            }
        });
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
        const timerY = portrait ? 265 : 263;
        this.person(3, bossX, timerY - 154 + bob, 169, 161, refill ? 'watch' : 'order');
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
        this.panel(1075, timerY, 177, portrait ? 45 : 33, '#393e2df7', 9);
        const zh = getLanguage() === 'zh';
        const label = refill ? (zh ? { fetch: '老板取货', carry: '搬货回来', pour: '倒料补满', ready: '' } : { fetch: 'Fetching', carry: 'Carrying', pour: 'Refilling', ready: '' })[phase] + ' ' + refill.toFixed(1) + 's' :
            restockStatus(g, zh) || (this.refillFlash > 0 ? t('补满') : t('库存充足'));
        const stock = restockStatus(g, zh);
        const short = refill ? (zh ? '补货 ' : '') + refill.toFixed(1) + 's' : stock ? (zh ? '补货' : 'Restock') : (zh ? '已满' : 'Full');
        this.text(portrait ? short : label, 1163, timerY + (portrait ? 32 : 23), portrait ? 29 : 17, '#ffefcd', 'center', 159, true);
        if (refill)
            this.box(1080, timerY + (portrait ? 39 : 28), 167 * (elapsed / 5), 3, '#e2c77b', 2);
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
function phoneHerbHit(g, id, x, y) {
    const cell = trayCells(g).find(box => box.id === id);
    return !!cell && inHerbTray(id, x, y, cell);
}
const centerOf = (r) => ({ x: r.x + r.w / 2, y: r.y + r.h / 2 });
// The order strip is not a crop of the wide canvas. Share exact cell bounds
// between painting and taps, including the second row on large tickets.
function portraitTicketCells(g) {
    const target = g.target, p = g.cooking;
    if (!target)
        return [];
    const items = foods.filter(([id]) => id !== 'batter' && (target.recipe[id] || p.ingredients[id]));
    const one = items.length <= 7, columns = Math.ceil(items.length / (one ? 1 : 2)), cell = Math.min(85, 550 / Math.max(columns, 1));
    return items.map(([id], i) => ({ id, one, cell, x: 151 + i % columns * cell, y: 249 + Math.floor(i / columns) * 39, w: cell - 4, h: one ? 74 : 36 }));
}
function portraitTicketFood(g, x, y) {
    if (y < 245 || y >= 328)
        return;
    return portraitTicketCells(g).find(r => contains(r, x, y))?.id;
}
// The ticket separates the iron from the street. Extend the iron only for
// the direction and length of the pull. Never use this for a delivery hit.
function portraitPull(g, x, y) {
    return mapPoint(phoneGriddle(g), panCrop, x, y);
}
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
function phoneHeat(p, zh, pressing) {
    if (p.stage === 'empty')
        return '';
    if (p.stage === 'bagged')
        return zh ? '已装袋' : 'Packed';
    if (p.doneness === 'raw')
        return (zh ? '再烙 ' : 'Cook ') + Math.max(.1, p.secondsUntilReady(pressing)).toFixed(1) + 's';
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
    const action = nextAction(g, view.returning, view.queued), source = view.canvas;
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
    const stats = serviceStats(g, action.step, zh);
    if (g.rush)
        stats[0][0] = rushGoalText(g, zh);
    else if (g.story)
        stats[0][0] = storyProgress(g.profile.story, zh);
    stats.forEach(([title, value], i) => {
        label(title, 107 + 202 * i, 29, 20, 185, '#f5c885');
        label(value, 107 + 202 * i, 65, 32, 186, i === 1 && !g.tutorial && g.time < 15 ? '#ffa080' : '#fff2d2');
    });
    patch(streetCrop, guests);
    if (g.theft && !g.swatterActive) {
        box(clawBox.x, clawBox.y, clawBox.w, clawBox.h, g.theft.slapped ? '#44673e' : '#ae4225');
        label(g.theft.slapped ? '夹子收好啦' : '快点夹子！ ' + g.theft.remaining.toFixed(1), 360, 212, 27, 299);
    }
    else if (g.reaction && showReview(g)) {
        const r = g.reaction;
        const title = r.shout || customerComment(r.customer, r.actual, r.taste);
        const review = [title, coatingReview(r, zh)].filter(Boolean).join(' · ');
        if (g.rush) {
            // The next ticket ends at y=199. Briefly use the speed tag's row
            // for the last handoff, leaving both faces and the preview in sight.
            const split = !r.points ? 407 : r.craft.full ? 248 : 339;
            box(0, 201, 720, 44, r.points ? '#1e4d40' : '#763925', 0);
            label(review, 14, 231, 22, split - 26, '#ffdf98', 'left');
            box(split, 210, 2, 26, '#ffefc577', 0);
            label(serviceLine(g, r, zh), 706, 231, 22, 694 - split, '#fffaee', 'right');
        }
        else if (g.customers.length <= 1) {
            // During the first orders the street between the guest and the stall
            // owner is empty. Keep their faces, order and restock status visible.
            const badge = serviceBadge(g, r, zh);
            const { paid, parts, tricks } = receiptParts(r.receipt, zh);
            // Four short baselines instead of squeezing a long formula into one.
            // The faces on either side stay clear, including at 320 CSS pixels.
            box(203, 90, 365, 144, '#fff1d9fa', 15);
            paintBust(c, view.neighbors, r.customer.look, handoffPose(r), 248, 97, 79, 80);
            label(review, 423, 119, 21, 267, '#70321c');
            label(paid, tricks.length ? 355 : 425, 154, r.receipt.practice ? 22 : 28, tricks.length ? 135 : 267, '#1f5540');
            if (tricks.length)
                label(tricks[0], 493, 152, 21, 130, '#91391b');
            label(parts.join('  '), 386, 190, 22, 344, '#4b3926');
            if (badge || tricks[1])
                label([tricks[1], badge].filter(Boolean).join(' · '), 386, 220, 22, 346, '#963618');
        }
        else {
            // A crowded queue needs its faces, orders and the restock button free.
            const { paid, parts, tricks } = receiptParts(r.receipt, zh);
            box(0, 82, 720, 40, '#fff2dafa', 0);
            label(paid, 12, 111, 27, 141, '#214f3a', 'left');
            label([...parts, ...tricks].join(' '), 164, 110, 22, 402, '#724423', 'left');
            const reward = r.stamp ? '★ ' + stampName(r.stamp, zh) : r.bonus ? '+' + r.bonus + (zh ? ' 连单分' : ' combo pts') : '';
            if (reward)
                label(reward, 643, 110, 21, 137, '#993a1d');
        }
    }
    // Leave the order strip visible as a customer reacts and the next order arrives.
    box(0, 245, 720, 83, '#fff1d5', 0);
    if (g.target) {
        const cells = portraitTicketCells(g);
        if (!cells.length)
            label(zh ? '摊匀  ›  翻面  ›  折饼递出' : 'Spread  ›  Flip  ›  Fold and serve', 428, 296, 26, 524, '#876134');
        const header = ticketHeader(g, zh);
        label(header.top, 76, 278, 24, 137, '#65422e');
        label(header.bottom, 76, 310, 22, 137, header.alert ? '#a23823' : '#365d3c');
        const saved = view.ctx;
        view.ctx = c;
        try {
            cells.forEach(({ id, x, y, cell, one }) => {
                const state = ingredientStatus(g, id);
                box(x, y, cell - 4, one ? 74 : 36, state === 'extra' ? '#ffc8b1' : state === 'done' ? '#cce3b2' : '#efdfbb');
                if (state === 'extra' && g.canLiftExtra(id))
                    view.focusRing({ x: x + 3, y: y + 3, w: cell - 10, h: one ? 68 : 30 }, '#c95128');
                if (p.stage === 'flipped' && p.activeSauce === id)
                    box(x + 6, y + 2, cell - 16, 5, id === 'chili' ? '#c1391c' : '#6b3820', 2);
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
    const status = phoneHeat(p, zh, view.pressing), coat = coatingStatus(p, zh), sauce = coat?.text;
    const warning = p.heat >= p.scorchAt - 8;
    const width = g.tutorial ? 518 : g.shortShiftAvailable ? 465 : 684;
    const firstPour = g.rush && !g.rushLive && p.stage === 'empty';
    const detail = firstPour ? (zh ? '按下面糊壶开表，拖到锅里绕一圈' : 'Press the jug to start, then circle the griddle') :
        view.toastAge > 0 && view.toast && (!g.tutorial || view.toastAge > 1.2) ? view.toast : action.detail;
    label(detail, 18, 362, 24, width, '#fff1d2', 'left');
    const prompt = firstPour ? (view.toastAge > 0 && view.toast === g.message ? view.toast :
        zh ? '做对 +100 · 涂满 +50 · 连单加分' : 'Correct +100 · Full +50 · Chain bonus') : t(action.key);
    label([prompt, status, sauce].filter(Boolean).join('  ·  '), 18, 396, 22, width, warning ? '#ffab75' : '#f4c581', 'left');
    if (g.tutorial) {
        box(554, 338, 153, 62, '#7c4f36');
        label('跳过教程', 630, 378, 21, 137);
    }
    if (coat && coat.value > 0) {
        box(18, 405, width - 8, 5, '#866146', 2);
        box(18, 405, (width - 8) * coat.value, 5, coat.value === 1 ? '#a9e39f' : '#f4c581', 2);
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
    const wood = view.background, seam = Math.round(wood.naturalHeight * claySeam);
    c.drawImage(wood, 0, seam, wood.naturalWidth, wood.naturalHeight - seam, 0, 850, 720, 510);
    c.fillStyle = '#50261147';
    c.fillRect(0, 850, 720, 510);
    const trays = trayCells(g);
    for (const cell of trays) {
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
    if (action.key === '双料连撒' && !g.paused)
        view.drawHerbLink(c, trays.filter(r => r.id === 'scallion' || r.id === 'cilantro'));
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
    const c = canvas.getContext('2d'), decor = room === 'shop', seam = Math.round(street.naturalHeight * claySeam);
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
    const dose = id === 'meteredBrush' && owned && active ? `<label class="ws-dose">${ws('刷痕长度', 'Trail')}
   <select id="brush-dose">${[ws('短', 'Short'), ws('标准', 'Regular'), ws('长', 'Long')].map((s, i) => `<option value="${i + 1}" ${p.brushSetting === i + 1 ? 'selected' : ''}>${s}</option>`).join('')}</select></label>` : '';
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
const firstCanvas = document.querySelector('#first-pan');
const firstScene = new Scene(firstCanvas, scene);
const reducedMotion = globalThis.matchMedia?.('(prefers-reduced-motion: reduce)');
let first = null, firstFinger = null, firstChant = null;
let firstPaint = -Infinity;
let pendingEdge = null;
let pickup = null;
let sweepPan = null;
let circleStart = null, herbSlide = null;
let edgePass = null;
let snap = null;
let rimStart = null;
let flipReturn = null;
let queuedBag = null;
let deliveryPoint = null;
let replayUntil = 0, replayRequest = 0;
let replayStart = 0;
let currentBeat = '';
const beatWords = {
    pour: ['下锅', 'Pour'], spread: ['摊匀', 'Spread'], egg: ['敲蛋', 'Crack'], eggDrop: ['开壳', 'Split'],
    flip: ['翻面', 'Flip'], brush: ['刷酱', 'Brush'], sprinkle: ['撒料', 'Sprinkle'], crisp: ['放脆', 'Crunch'],
    fold: ['收边', 'Fold'], bag: ['装袋', 'Bag'], coin: ['收钱', 'Ching'], slap: ['啪', 'Tap'], error: ['哎呀', 'Oops']
};
const beatLog = [];
function rememberBeat(cue) {
    if (beatLog.length >= 300)
        beatLog.shift();
    beatLog.push(cue);
}
function cookSound(cue) {
    if (cue !== 'error' && cue !== 'slap')
        rememberBeat(cue);
    sound.play(cue);
}
const rushRecords = {
    classic: new RushRecord('classic', () => localStorage),
    tianjin: new RushRecord('tianjin', () => localStorage)
};
let newRushBest = false;
const loading = document.querySelector('#loading');
const saves = new ProfileStore(() => localStorage), profile = saves.profile;
let game = new Game(Math.random, profile), dragging = false, eggDragging = false, returnToYolk = false, foldDragging = false, activePointer = null, last = { x: 0, y: 0 }, saved = false;
let savedLanguage = null;
try {
    savedLanguage = localStorage.getItem('jianbing-legend:language');
    sound.muted = localStorage.getItem('jianbing-legend:muted') === 'true';
    sound.musicOn = localStorage.getItem('jianbing-legend:music') !== 'false';
    sound.callsOn = localStorage.getItem('jianbing-legend:calls') !== 'false';
    scene.ringGuide = firstScene.ringGuide = localStorage.getItem('jianbing-legend:ring-guide') !== 'false';
}
catch { }
setLanguage(initialLanguage(savedLanguage, globalThis.navigator?.language || 'zh'));
scene.tutorialDone = profile.tutorial;
let screen = 'home';
let lobbyBackdrop = '';
const element = (id) => document.querySelector('#' + id);
function streetCard(zh, summary) {
    const state = profile.story, card = element('street-card'), choice = element('street-choice');
    card.hidden = screen === 'service' || (summary && (game.tutorial || !!game.rush));
    if (card.hidden)
        return;
    element('street-day').textContent = state.step <= 5 ? bi('街坊五日', 'The neighborhood') + '  ' + state.step + '/5' : bi('自由经营', 'Free play');
    element('street-title').textContent = storyProgress(state, zh);
    const report = summary && game.story ? game.story.report(zh) : '';
    element('street-intro').textContent = first && screen === 'home' ?
        bi('“老板，一个蛋，甜面酱，加' + foodLabel('crisp', profile.mode === 'tianjin') + '！” 蛋和酱涂满，第一张就能赚 ¥13。', '“One egg, sweet sauce and a crisp!” Spread both layers all the way for ¥13.') :
        [report, storyIntro(state, zh)].filter(Boolean).join(' ');
    const stamps = stampLevels.filter(n => n <= profile.recordStreak);
    element('stamps').hidden = screen === 'home' || !stamps.length;
    element('stamps').textContent = stamps.map(n => '★ ' + stampName(n, zh)).join('　');
    choice.hidden = !canChooseSpecial(state);
    for (const signature of ['egg', 'crisp']) {
        const button = element('special-' + signature);
        button.textContent = signature === 'egg' ? bi('双蛋同摊', 'Twin eggs') : bi('双脆咔嚓', 'Snap crisps');
        button.setAttribute('aria-pressed', String(signature === state.signature));
    }
}
element('street-choice').addEventListener('click', e => {
    const signature = e.target.closest('button')?.dataset.signature;
    if (screen === 'service' || !canChooseSpecial(profile.story))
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
        stopReplay();
    element('lobby').hidden = live;
    const home = screen === 'home', summary = screen === 'summary', cn = getLanguage() === 'zh';
    const rushSummary = summary ? game.rush : undefined, record = rushRecords[profile.mode];
    const showFirst = home && offerFirstPan(profile);
    if (showFirst)
        first ?? (first = new FirstPan(profile));
    else {
        stopFirst();
        first = null;
    }
    element('first-serve').hidden = !showFirst;
    shell.setAttribute('data-first', String(showFirst));
    element('pace-recap').hidden = !rushSummary;
    if (rushSummary)
        element('pace-recap').textContent = (game.swept ? bi('一笔出餐 ' + game.swept + ' 次 · ', game.swept + ' one-sweep · ') : '') + rushResultText(game, cn);
    if (showFirst) {
        firstCaption();
        firstPaint = -Infinity;
    }
    const paused = live && game.paused;
    const offerWarmer = summary && game.story?.step === 1 && !profile.warmerOwned && profile.wallet >= warmerCost;
    element('pause-menu').hidden = !paused;
    element('toolbar').hidden = !live || paused;
    element('pause-title').textContent = t('休息一下');
    element('pause-report').textContent = game.rush ? bi('早市快手　' + game.rush.score + ' 分　剩余 ' + Math.ceil(game.time) + ' 秒', 'Rush · ' + game.rush.score + ' pts · ' + Math.ceil(game.time) + 's left') : game.tutorial ? bi('练习不限时，可随时继续', 'Untimed practice') : bi('已出餐 ' + game.served + ' 份　今日收入 ¥' + game.money, game.served + ' served · ¥' + game.money + ' earned');
    element('resume-service').textContent = t('继续营业');
    element('end-day').hidden = !live || !game.paused || game.tutorial || game.ended;
    element('end-day').textContent = game.rush ? bi('退出挑战，不计纪录', 'Quit without saving score') : bi('提前收摊并结算', 'Close early and settle');
    element('pause-settings').hidden = !game.paused;
    element('pause-settings').textContent = bi('设置', 'Settings');
    element('leave-practice').hidden = !game.paused || !game.tutorial;
    element('leave-practice').textContent = bi('退出练习', 'Leave practice');
    const shownDay = summary && !game.tutorial ? Math.max(1, profile.days - 1) : profile.days;
    document.documentElement.lang = cn ? 'zh-CN' : 'en';
    document.title = t(titleKey);
    canvas.setAttribute('aria-label', t(ariaKey));
    help.textContent = t(helpKey);
    element('lobby-day').textContent = rushSummary ? bi('早市快手 · 90 秒', 'Morning rush · 90s') : bi('第 ' + shownDay + ' 天', 'DAY ' + shownDay) + '   ·   ¥' + profile.wallet;
    element('lobby-title').textContent = rushSummary ? (game.closedEarly ? bi('挑战结束', 'Run ended') : record.sessionOnly ? bi('纪录仅本次有效', 'Session best only') : newRushBest ? bi('新纪录！', 'New record!') : bi('早市收摊', 'Time’s up!')) : home ? bi('煎饼摊传奇', 'Jianbing Legend') : summary ? (game.tutorial ? bi('练习完成', 'Practice complete') : bi('今日收摊', 'Stall closed')) : bi('我的摊位', 'My stall');
    const receipt = element('day-receipt'), goal = element('festival-goal');
    receipt.hidden = !summary || game.tutorial;
    goal.hidden = home || live || (summary && game.tutorial) || !!rushSummary;
    if (summary) {
        element('lobby-summary').textContent = rushSummary ? rushSummary.score + bi(' 分', ' points') + (game.closedEarly ? bi(' · 提前结束，不计纪录', ' · Unranked') : '') : game.tutorial ? bi('手艺练好了，开摊吧！', 'Ready for your first shift!') : bi('今日收入 ¥', 'Earned ¥') + game.money;
        const rating = game.ratings.length ? game.satisfaction + '%' : '—';
        const fields = rushSummary ? [
            [bi('出餐', 'Served'), rushSummary.orders], [bi('做对', 'Correct'), rushSummary.correct],
            [bi('满涂', 'Full spread'), rushSummary.perfect], [bi('最高连单', 'Best chain'), rushSummary.bestChain],
            [record.sessionOnly ? bi('本次最佳', 'Session best') : bi('本机最佳', 'Local best'), record.best || '—'], [bi('菜单', 'Menu'), profile.mode === 'classic' ? bi('普通', 'Classic') : bi('天津', 'Tianjin')],
        ] : [
            [bi('出餐', 'Served'), game.served], [bi('满意度', 'Rating'), rating],
            [bi('做对', 'Correct'), game.cleanServed], [bi('离开', 'Left'), game.lost],
            game.movesEarned ? [bi('满涂 · 手艺', 'Full · Skill'), game.crafted + ' · +¥' + game.crafted] : [bi('满涂', 'Full spread'), game.crafted],
            game.movesEarned ? [bi('新招奖励', 'Move bonus'), '+¥' + game.movesEarned] : [bi('手艺奖励', 'Skill bonus'), '¥' + game.crafted],
            [bi('最高连对', 'Best streak'), game.bestStreak], [bi('连单分', 'Combo pts'), game.bonusPoints],
        ];
        if (!rushSummary && game.catches)
            fields.push([bi('回铲接饼', 'Flip catches'), game.catches], [bi('其中回铲', 'From catches'), '+¥' + game.catches * moveTip('catch')]);
        receipt.innerHTML = fields.map(([title, value]) => '<div>' + title + '<b>' + value + '</b></div>').join('');
    }
    else {
        element('lobby-summary').textContent = bi(profile.mode === 'classic' ? '普通模式' : '天津模式', profile.mode === 'classic' ? 'Classic recipes' : 'Tianjin recipes') + '   ·   ' + bi(profile.panCount + ' 口煎锅', profile.panCount + ' griddle' + (profile.panCount > 1 ? 's' : ''));
    }
    if (home && first)
        element('lobby-summary').textContent = rushCall(1, cn);
    if (home && record.best) {
        const label = record.sessionOnly ? bi('本次最佳', 'Session best') : bi('早市最佳', 'Morning best');
        element('lobby-summary').textContent = label + ' · ' + record.best + bi(' 分', ' pts');
    }
    if (!goal.hidden) {
        const reward = decorations.find(item => item.id === profile.festival + '-reward');
        const name = cn ? reward.zh : reward.en, count = profile.events[profile.festival];
        goal.textContent = count < 6 ? bi(name + '　正确出餐 ' + count + '/6', name + ' · ' + count + '/6 correct') : bi(name + ' 已解锁', name + ' unlocked');
        if (offerWarmer)
            goal.textContent = bi('保温台能把装袋保温时间从 3 秒延长到 15 秒', 'A warming tray keeps bags hot for 15s, up from 3s.');
        if (screen === 'hub' && profile.recordStreak)
            goal.textContent += bi('　连对纪录 ' + profile.recordStreak, ' · Record ' + profile.recordStreak);
    }
    streetCard(cn, summary);
    element('rush-start').hidden = !home && !rushSummary;
    element('rush-start').textContent = rushSummary ? bi('再战 90 秒', 'Retry · 90s') : bi('早市快手 · 90 秒', 'Morning rush · 90s');
    const playBeats = summary && !game.tutorial && !!beatLog.length;
    element('beat-actions').hidden = !playBeats;
    element('replay').hidden = !playBeats;
    element('save-beat').hidden = !playBeats || !!portal || !URL.createObjectURL;
    element('save-beat').textContent = bi('保存节拍', 'Save beat');
    element('save-beat').title = bi('仅保存本局的器乐版 WAV 到本机', 'Download this instrumental as a WAV file');
    element('beat-cue').hidden = true;
    replayLabel();
    element('finish-intro').textContent = bi('已达标 · 收摊', 'Goal met · Close');
    element('open-day').textContent = rushSummary ? bi('去经营', 'Open stall') : home ? bi('开始营业', 'Open the stall') : bi('第 ' + profile.days + ' 天 · 开摊', 'Open day ' + profile.days);
    element('hub-open').hidden = !home;
    element('hub-open').textContent = bi('摊位经营', 'Manage stall');
    element('learn').hidden = !home;
    element('settings-open').hidden = !home;
    const homeButton = element('home-open'), homeLabel = bi('返回主菜单', 'Return to main menu');
    homeButton.hidden = home || live;
    homeButton.title = homeLabel;
    homeButton.setAttribute('aria-label', homeLabel);
    for (const id of ['equipment-open', 'shop-open', 'mode-open'])
        element(id).hidden = home || !!rushSummary;
    element('equipment-open').setAttribute('data-offer', String(!!offerWarmer));
    element('equipment-open').textContent = offerWarmer ? bi('看保温台 · ¥', 'Warmer · ¥') + warmerCost : bi('设备商店', 'Equipment');
    element('shop-open').textContent = bi('装饰与经营', 'Decor & business');
    element('mode-open').textContent = bi('玩法模式', 'Recipe mode');
    element('learn').textContent = bi('新手练习', 'Practice');
    element('settings-open').textContent = bi('设置', 'Settings');
    element('settings-title').textContent = bi('设置', 'Settings');
    element('settings-close').textContent = bi('返回', 'Back');
    languageButton.textContent = bi('语言　中文 / English', 'Language　English / 中文');
    soundButton.textContent = bi('全部声音　', 'All sound　') + (sound.muted ? bi('关', 'Off') : bi('开', 'On'));
    soundButton.setAttribute('aria-pressed', String(!sound.muted));
    for (const [id, label, on] of [['music', bi('背景音乐', 'Background music'), sound.musicOn], ['calls', bi('摊主叫卖', 'Stall calls'), sound.callsOn],
        ['ring-guide', bi('摊饼圆环', 'Spreading guide'), scene.ringGuide]]) {
        element(id).textContent = label + '　' + (on ? bi('开', 'On') : bi('关', 'Off'));
        element(id).setAttribute('aria-pressed', String(on));
    }
    element('pans').setAttribute('aria-label', bi('煎锅', 'Griddles'));
    pauseButton.textContent = game.paused ? '▶' : 'Ⅱ';
    pauseButton.setAttribute('aria-label', t(game.paused ? '继续营业' : '暂停'));
    renderPanControls();
}
let panControlState = '';
function renderPanControls() {
    const live = screen === 'service' && !game.tutorial && !game.paused;
    element('finish-intro').hidden = !live || !game.shortShiftAvailable;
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
function stopGesture(released = false) {
    flipReturn = null;
    scene.returning = null;
    circleStart = null;
    herbSlide = null;
    snap = null;
    edgePass = null;
    pendingEdge = null;
    pickup = null;
    rimStart = null;
    deliveryPoint = null;
    sweepPan = null;
    scene.sweeping = false;
    scene.carrying = false;
    scene.dragging = false;
    dragging = false;
    eggDragging = false;
    returnToYolk = false;
    foldDragging = false;
    const pan = game.cooking;
    pan.releaseFold();
    pan.releaseEgg();
    activePointer = null;
    if (released)
        pan.finishStroke();
    else {
        pan.endStroke();
        queuedBag = null;
    }
}
function begin(tutorial = false, rush = false) {
    if ((screen === 'service' && (!game.tutorial || tutorial)) || portal?.blocked)
        return;
    const carry = screen === 'home' && !tutorial && !rush ? first?.take() : null;
    stopReplay();
    beatLog.length = 0;
    queuedBag = null;
    newRushBest = false;
    const record = rushRecords[profile.mode];
    if (rush)
        record.refresh();
    scene.idleSeconds = 0;
    screen = 'service';
    pendingDiscard = null;
    stopGesture();
    game = rush ? Game.rushHour(profile.mode, record.best, record.trail) : tutorial ? new Game(Math.random, profile, true) : carry ?? Game.openStall(profile);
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
    // Opening from the button and from the title pan share one call-and-response.
    // A practice turn, an automatic flip or a returning stall has its own cues.
    firstChant = !tutorial && !rush && offerFirstPan(profile) && !game.flipperActive ? game.cooking : null;
    scene.departures = [];
    previous = performance.now();
    sound.start();
    toolbar();
    if (carry) {
        rememberBeat('pour');
        progressCues();
    }
    if (rush) {
        scene.notify(bi('倒面糊开始 90 秒 · 做对 +100，涂满再加 50', 'Pour to start 90s · Correct +100 · Full +50'));
        scene.toastAge = 5;
    }
    drawService(0);
    portal?.start();
    scene.preparePlate(() => { lobbyBackdrop = ''; });
}
const bi = (zh, en) => getLanguage() === 'zh' ? zh : en;
function firstCaption() {
    if (!first)
        return;
    const p = first.pan;
    const hint = first.ready ? bi('松手开摊！', 'Release to open!') : p.spread ?
        bi('补齐饼边 · ' + Math.floor(p.spread * 100) + '%', 'Fill the gaps · ' + Math.floor(p.spread * 100) + '%') :
        bi('在锅上划一圈，直接开摊', 'Circle the griddle to start');
    element('first-tip').textContent = hint;
    firstCanvas.setAttribute('aria-label', bi('摊开第一张饼，或按回车直接开摊', 'Spread your first pancake, or press Enter to open'));
}
function firstPosition(e) {
    const r = firstCanvas.getBoundingClientRect();
    return firstPoint((e.clientX - r.left) / r.width, (e.clientY - r.top) / r.height);
}
function stopFirst() {
    if (firstFinger !== null) {
        first?.release();
        sound.activity(false);
    }
    firstFinger = null;
    firstScene.dragging = false;
}
function moveFirst(e) {
    if (!first || firstFinger !== e.pointerId)
        return;
    const before = first.pan.spread;
    first.move(firstPosition(e));
    if (before !== first.pan.spread)
        firstCaption();
}
firstCanvas.addEventListener('pointerdown', e => {
    if (!first || screen !== 'home' || !e.isPrimary || e.button !== 0 || firstFinger !== null || portal?.blocked)
        return;
    const point = firstPosition(e);
    if (!point || !first.down(point))
        return;
    firstFinger = e.pointerId;
    firstCanvas.setPointerCapture(e.pointerId);
    firstScene.dragging = true;
    sound.start();
    sound.play(first.pan.spread ? 'spread' : 'pour');
});
firstCanvas.addEventListener('pointermove', e => {
    if (firstFinger !== e.pointerId)
        return;
    const samples = e.getCoalescedEvents?.();
    if (samples?.length)
        for (const sample of samples)
            moveFirst(sample);
    else
        moveFirst(e);
});
firstCanvas.addEventListener('pointerup', e => {
    if (!first || firstFinger !== e.pointerId)
        return;
    moveFirst(e);
    stopFirst();
    if (first.ready)
        begin();
    else if (!first.pan.spread)
        element('first-tip').textContent = firstScene.ringGuide ?
            bi('按住亮点，沿圆圈拖动', 'Hold the dot and trace the circle') : bi('沿铁板边缘绕一圈', 'Circle the iron');
});
for (const kind of ['pointercancel', 'lostpointercapture'])
    firstCanvas.addEventListener(kind, e => {
        if (firstFinger === e.pointerId)
            stopFirst();
    });
firstCanvas.addEventListener('keydown', e => {
    if (first && screen === 'home' && (e.key === 'Enter' || e.key === ' ')) {
        e.preventDefault();
        begin();
    }
});
const modeDialog = document.querySelector('#mode-dialog');
const settings = document.querySelector('#settings-dialog');
function modeOptions() {
    if (replayUntil)
        stopReplay();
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
element('rush-start').addEventListener('click', () => { if (screen !== 'service')
    begin(false, true); });
element('finish-intro').addEventListener('click', () => { if (screen === 'service' && activePointer === null && game.finishIntro())
    settle(); });
function playBeatLabel() {
    const seconds = (sound.ctx?.currentTime ?? 0) - replayStart;
    const step = beatStep(beatLog, seconds);
    if (currentBeat === step)
        return;
    currentBeat = step ?? '';
    const cue = element('beat-cue'), zh = getLanguage() === 'zh';
    cue.hidden = !step;
    if (step)
        cue.textContent = step === 'hook' ? rushCall(1, zh) : beatWords[step][zh ? 0 : 1];
}
function replayLabel() {
    const active = replayUntil > 0;
    if (!active) {
        currentBeat = '';
        element('beat-cue').hidden = true;
    }
    element('replay').setAttribute('aria-pressed', String(active));
    element('replay').textContent = active ? bi('■　停止播放', '■　Stop') : sound.muted ? bi('♪　已静音 · 声音设置', '♪　Muted · Settings') : bi('♪　听听这局', '♪　Play my beat');
}
function stopReplay() {
    replayRequest++;
    sound.hush();
    replayUntil = 0;
    replayLabel();
}
element('replay').addEventListener('click', async () => {
    if (screen !== 'summary' || portal?.blocked)
        return;
    if (sound.muted) {
        settings.showModal();
        return;
    }
    if (replayUntil) {
        stopReplay();
        return;
    }
    const request = ++replayRequest, result = game;
    await sound.start();
    if (request !== replayRequest || screen !== 'summary' || result !== game || sound.muted || document.hidden || portal?.blocked)
        return;
    const duration = sound.replay(beatLog, getLanguage());
    if (duration) {
        replayUntil = performance.now() + duration * 1000;
        replayStart = sound.ctx?.currentTime ?? 0;
        replayLabel();
        playBeatLabel();
    }
    else
        element('replay').textContent = bi('声音未就绪 · 再试一次', 'Audio unavailable · Retry');
});
element('save-beat').addEventListener('click', async () => {
    const button = element('save-beat');
    if (button.disabled || screen !== 'summary' || !beatLog.length || portal)
        return;
    const result = game;
    button.disabled = true;
    try {
        const wave = await beatWav(beatLog.slice());
        if (result !== game || screen !== 'summary')
            return;
        const a = document.createElement('a'), url = URL.createObjectURL(wave);
        a.href = url;
        a.download = bi('我的煎饼节拍', 'Jianbing-beat') + '-' + (game.rush ? game.rush.score + bi('分', 'pts') : game.served + bi('单', 'orders')) + '.wav';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(() => URL.revokeObjectURL(url), 30000);
    }
    catch {
        button.textContent = bi('保存失败 · 重试', 'Try saving again');
    }
    finally {
        button.disabled = false;
    }
});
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
element('home-open').addEventListener('click', () => { if (game.rush)
    game = new Game(Math.random, profile); screen = 'home'; toolbar(); });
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
tall?.addEventListener('change', () => { lobbyBackdrop = ''; stopFirst(); queuedBag = null; stopGesture(); toolbar(); if (screen === 'service')
    drawService(0); });
function pauseService(paused) {
    if (screen !== 'service' || game.ended || game.paused === paused)
        return;
    game.paused = paused;
    pendingDiscard = null;
    queuedBag = null;
    stopGesture();
    toolbar();
    if (!paused) {
        previous = performance.now();
        sound.start();
    }
    element(paused ? 'resume-service' : 'pause').focus({ preventScroll: true });
}
element('resume-service').addEventListener('click', () => pauseService(false));
element('pans').addEventListener('click', e => {
    const button = e.target.closest('button');
    if (!button || activePointer !== null)
        return;
    if (game.switchPan(Number(button.dataset.pan))) {
        queuedBag = null;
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
    if (replayUntil)
        stopReplay();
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
// A fast swipe immediately before the pause tap can suppress the
// synthesized click. Touch the actual pause button to stop on contact.
pauseButton.addEventListener('pointerdown', e => {
    if (e.pointerType === 'touch' && e.isPrimary && e.button === 0) {
        e.preventDefault();
        pauseService(true);
    }
});
pauseButton.addEventListener('click', () => pauseService(true));
let mutedByPlayer = sound.muted;
soundButton.addEventListener('click', () => { mutedByPlayer = !mutedByPlayer; sound.muted = mutedByPlayer; if (!sound.muted)
    sound.start(); toolbar(); try {
    localStorage.setItem('jianbing-legend:muted', String(sound.muted));
}
catch { } });
for (const id of ['music', 'calls', 'ring-guide'])
    element(id).addEventListener('click', () => {
        let on;
        if (id === 'music')
            on = sound.musicOn = !sound.musicOn;
        else if (id === 'calls')
            on = sound.callsOn = !sound.callsOn;
        else
            on = firstScene.ringGuide = scene.ringGuide = !scene.ringGuide;
        try {
            localStorage.setItem('jianbing-legend:' + id, String(on));
        }
        catch { }
        toolbar();
    });
function position(e, pull = false) {
    const r = (portrait ? phoneCanvas : canvas).getBoundingClientRect();
    const x = (e.clientX - r.left) / r.width, y = (e.clientY - r.top) / r.height;
    return portrait ? (pull ? portraitPull : portraitPoint)(game, x * 720, y * 1360) : { x: x * 1280, y: y * 720 };
}
function pointerHit(p, e) {
    if (portrait && e) {
        const r = phoneCanvas.getBoundingClientRect();
        const id = portraitTicketFood(game, (e.clientX - r.left) * 720 / r.width, (e.clientY - r.top) * 1360 / r.height);
        if (id)
            return 'order:' + id;
    }
    return [...scene.hits].reverse().find(h => p.x >= h.x && p.x < h.x + h.w && p.y >= h.y && p.y < h.y + h.h)?.id;
}
function capture(e) {
    activePointer = e.pointerId;
    e.currentTarget.setPointerCapture(e.pointerId);
}
function hint(message, seconds = 1.15, effect = '') {
    game.message = message;
    scene.notify(message, effect, game);
    scene.toastAge = seconds;
}
function serveTicket(oneStroke = false) {
    if (game.cooking.stage !== 'bagged' || !game.target || game.ended || game.paused)
        return;
    const opening = firstChant === game.cooking;
    const accepted = game.serve(oneStroke), r = game.reaction;
    if (opening)
        firstChant = null;
    if (!r)
        return;
    const win = game.rush ? r.points > 0 : accepted;
    if (r.shout)
        sound.callout(opening ? bi('三开饭！', 'Dig in!') : r.shout, getLanguage());
    else if (r.taste.doneness !== 'ready')
        sound.speakReview(customerComment(r.customer, r.actual, r.taste), getLanguage());
    cookSound(win ? 'coin' : 'error');
    if (win && !game.tutorial && r.taste.doneness === 'ready')
        sound.reward('serve', game.streak);
    if (win && game.tutorial) {
        game.ended = true;
        scene.tutorialDone = true;
    }
    if (!game.rush)
        saveProgress();
    // The review is above the next order. Leave the griddle and instruction strip clear.
    scene.notify(game.message, win && !game.rush ? 'serve' : '', game);
    scene.toastAge = 0;
    scene.touchAge = 0;
    if (game.ended) {
        settle();
        if (win && game.tutorial)
            sound.reward('serve');
    }
    else {
        drawService(0);
        renderPanControls();
    }
}
function turnPancake() {
    const pan = game.cooking;
    if (!pan.flip(game.requiredEggs, game.tutorial)) {
        hint(pan.stage === 'egg' && pan.eggSpread >= 1 && game.needsEgg ? '至少还要一颗蛋，按订单补齐再翻面' : nextAction(game).detail);
        sound.play('error');
        return;
    }
    cookSound('flip');
    if (pan === firstChant) {
        sound.callout(bi('二翻！', 'Flip!'), getLanguage(), false);
        hint(bi('二翻！拿甜酱刷匀', 'Flip! Spread the sweet sauce'), 1.35, 'flip');
    }
    else if (flipReturn)
        scene.toastAge = scene.touchAge = 0;
    else
        hint(nextAction(game).detail, .65, 'flip');
    drawService(0);
}
function packPancake() {
    if (!toolEnabled(game, 'bag') || !game.cooking.bag())
        return false;
    cookSound('bag');
    hint('装袋完成，点击顾客交餐', .8, 'bag');
    drawService(0);
    return true;
}
function checkQueuedBag() {
    const order = queuedBag;
    if (!order)
        return;
    const { pan, guest, sweep } = order;
    if (pan !== game.cooking || pan.stage !== 'folded' || game.ended || game.paused || guest && guest !== game.target?.id) {
        queuedBag = null;
        return;
    }
    if ((guest || sweep) && pan.doneness === 'raw')
        return;
    if (!packPancake())
        return;
    queuedBag = null;
    if (guest)
        serveTicket(sweep);
}
function pressingFold() {
    return edgePass?.fromFold && edgePass.pan === game.cooking && edgePass.guest === game.target?.id &&
        game.canPressFold && onFold(scene.pointer) ? edgePass : undefined;
}
function bagPress(e) {
    const pan = game.cooking;
    queuedBag = null;
    if (e && canSweep(game)) {
        pickup = 'wrap';
        sweepPan = pan;
        capture(e);
        hint(bi('沿饼底向上划，一口气递给客人', 'Swipe up through the pancake to your guest'), 1.35);
        return;
    }
    const brownFirst = sweepPan === pan && pan.doneness === 'raw';
    if (pan.stage !== 'bagged' && (brownFirst || !packPancake())) {
        if (pan.stage !== 'folded') {
            hint('先把饼折好再装袋');
            return;
        }
        if (game.protectRaw && pan.heat < cookTimes.ready - 1 && sweepPan !== pan) {
            hint(bi('再烙 ' + Math.ceil(cookTimes.ready - pan.heat) + ' 秒就能装袋', 'Cook ' + Math.ceil(cookTimes.ready - pan.heat) + 's longer'));
            return;
        }
        // Buffer a deliberate early tap through the last fold frames and final browning.
        queuedBag = { pan, sweep: sweepPan === pan };
        const wait = pan.secondsUntilReady();
        if (sweepPan === pan && wait > .35)
            hint(bi('拖到客人，熟了自动递出', 'Drop on a guest to serve when cooked'), wait);
        else
            hint(bi('纸袋就位，马上装好', 'Bag ready · Packing soon'), .6);
    }
    pickup = 'bag';
    if (e)
        capture(e);
}
function openShell(p) {
    const pan = game.cooking, held = pan.heldEgg;
    if (!held)
        return false;
    const intact = held.phase === 'held';
    if (!tutorialAllows(game, intact ? 'egg:crack' : 'egg:open') || !pan.beginEgg(p.x, p.y))
        return false;
    if (intact) {
        scene.crackEgg(pan);
        cookSound('egg');
    }
    hint('按住蛋壳，向左或右拉开', .85);
    eggDragging = true;
    return true;
}
function startStroke(p) {
    const pan = game.cooking;
    pan.finishStroke();
    pan.beginBrush(p.x, p.y);
    dragging = true;
}
function onPress(e) {
    if (e.button !== 0 || portal?.blocked || !e.isPrimary || activePointer !== null)
        return;
    if (screen !== 'service' || !game.started || game.ended || game.paused)
        return;
    const p = position(e), pan = game.cooking;
    last = p;
    scene.pointer = p;
    scene.idleSeconds = 0;
    let id = pointerHit(p, e);
    if (id?.startsWith('order:') && game.foldOmissions.includes(id.slice(6)))
        id = 'food:' + id.slice(6);
    if (id !== 'discard')
        pendingDiscard = null;
    if (id === 'skip' && game.tutorial) {
        begin(false);
        return;
    }
    sound.start();
    if (pan.heldEgg && (insideGriddle(p.x, p.y) || pan.heldEgg.phase === 'cracked' && Math.abs(p.x - pan.heldEgg.x) <= 85 && Math.abs(p.y - (pan.heldEgg.y - 20)) <= 65)) {
        if (openShell(p))
            capture(e);
        else
            hint(pan.heldEgg.phase === 'held' ? '点饼面中央敲蛋，边缘容易滑落' : '按住蛋壳，向左或右拉开');
        return;
    }
    if (id === 'fold:edge' && tutorialAllows(game, id)) {
        if (canSweep(game))
            edgePass = { pan, guest: game.target.id };
        if (pan.stage === 'flipped' && pan.activeSauce) {
            pendingEdge = p;
            capture(e);
        }
        else if (pan.beginFold(p.x, p.y)) {
            foldDragging = true;
            capture(e);
        }
        else
            hint('按住饼的下沿，向上拖拢');
        return;
    }
    if (!id && onFold(p) && game.canCarryFold) {
        edgePass = { pan, guest: game.target.id, fromFold: true };
        capture(e);
        scene.toastAge = scene.touchAge = 0;
        if (!game.canPressFold && !queuedBag)
            hint(bi('往上拖给客人', 'Drag up to the guest'), .65);
        return;
    }
    if (pan.stage === 'bagged' && Math.abs(p.x - 640) < 108 && p.y >= 416 && p.y < 602) {
        pickup = 'bag';
        capture(e);
        return;
    }
    if (!id && rimGrab(p) && toolEnabled(game, 'flip') && tutorialAllows(game, 'flip')) {
        pickup = 'flip';
        rimStart = p;
        scene.setBlade(pan, p.x);
        capture(e);
        return;
    }
    if (!id) {
        const ironTouch = Math.hypot((p.x - 640) / 205, (p.y - 505) / 94) <= 1.17;
        if (ironTouch && circleToPour(game)) {
            circleStart = new PourArc(game, p);
            capture(e);
            return;
        }
        if (pan.stage === 'empty' && insideGriddle(p.x, p.y)) {
            if (!game.inventory.stock.batter) {
                hint(nextAction(game).detail);
                return;
            }
            hint(bi('先拖面糊壶到锅里，再绕一圈', 'Drag the batter jug onto the griddle, then circle'), 1.2);
            return;
        }
        if (!pan.heldEgg && (insideGriddle(p.x, p.y) || pan.stage === 'batter' && ironTouch) && toolEnabled(game, 'scrape') && tutorialAllows(game, 'scrape')) {
            startStroke(p);
            capture(e);
        }
        return;
    }
    if (id.startsWith('order:') || id === 'food:sweet' || id === 'food:chili') {
        const food = id.split(':')[1], ticket = id.startsWith('order:');
        scene.touchFocus = id;
        scene.touchAge = 1.3;
        if (ticket && game.liftExtra(food)) {
            hint(game.rush ? bi('已夹走一份', 'Extra portion removed') : bi('夹走一份 · 不退回食材盘', 'Removed · Used stock stays spent'), .85);
            sound.play('sprinkle');
            drawService(0);
            return;
        }
        if ((food === 'sweet' || food === 'chili') && (ticket ? pan.selectSauce(food) : game.reloadSauce(food))) {
            hint(food === 'sweet' ? bi('换回甜酱刷 · 不加量', 'Sweet brush · No extra portion') : bi('换回辣酱刷 · 不加量', 'Chili brush · No extra portion'), .8);
            pickup = 'spread';
            capture(e);
            return;
        }
        if (ticket)
            return;
    }
    if (!tutorialAllows(game, id) && !(id === 'bag' && pan.stage === 'folded')) {
        hint('请先完成箭头指向的步骤');
        return;
    }
    if (id.startsWith('food:')) {
        const food = id.slice(5), before = game.inventory.stock[food], held = pan.heldEgg;
        const link = beginHerbSlide(game, food);
        if (link?.redirect) {
            if (!pan.ingredients.scallion && game.inventory.stock.scallion) {
                herbSlide = link;
                capture(e);
                hint(bi('这单不要香菜，滑到葱花', 'No cilantro. Slide to scallions'), .92);
            }
            else
                hint(bi('这单不要香菜', 'No cilantro on this one'), .9);
            return;
        }
        const topUp = game.foldOmissions.includes(food);
        const startingClock = !!game.rush && !game.rushLive;
        const message = game.addFood(food);
        if (startingClock && game.rushLive)
            previous = performance.now();
        const success = food === 'egg' ? held !== pan.heldEgg : game.inventory.stock[food] < before;
        if (!success) {
            hint(message);
            sound.play('error');
            return;
        }
        if (topUp)
            queuedBag = null;
        const toFold = game.guidedOrder && canSweep(game) && pan.sauce === 1;
        const response = toFold ? nextAction(game).detail : topUp ? bi('展开补上啦！', 'Added to the open pancake!') : message;
        hint(response, toFold ? 1.15 : game.rush ? .38 : .62, food === 'egg' ? '' : id);
        if (food === 'egg' && pan.heldEgg) {
            pickup = 'egg';
            last = position(e, true);
        }
        if (food !== 'egg') {
            const liquid = food === 'batter' || food === 'sweet' || food === 'chili';
            cookSound(food === 'crisp' ? 'crisp' : liquid ? 'pour' : 'sprinkle');
            if (liquid)
                pickup = 'spread';
        }
        herbSlide = link;
        if (food === 'crisp')
            snap = CrispSnap.start(game);
        if (pickup || herbSlide || snap)
            capture(e);
        drawService(0);
        return;
    }
    if (id.startsWith('customer:')) {
        const oldPan = game.activePan, selected = Number(id.slice(9));
        if (!game.selectCustomer(selected))
            return;
        if (oldPan !== game.activePan) {
            queuedBag = null;
            scene.toastAge = 0;
            scene.touchAge = 0;
            drawService(0);
            renderPanControls();
            return;
        }
        if (pan.stage === 'bagged')
            serveTicket();
        else if (queuedBag?.pan === pan) {
            if (queuedBag.guest && queuedBag.guest !== selected)
                queuedBag = null;
            else
                queuedBag.guest = selected;
        }
        else
            hint('已接单，请看铁板上方的完整订单');
        return;
    }
    if (id === 'flip') {
        turnPancake();
        return;
    }
    if (id === 'bag') {
        bagPress(e);
        return;
    }
    if (id === 'boss') {
        if (game.rush)
            return;
        const success = game.inventory.request();
        hint(success ? (game.inventory.refillSeconds === 3 ? bi('老板：推车来了，三秒补齐！', 'Supply cart coming. Three seconds!') : '老板：来了来了，五秒补齐！') : '老板：库存还满着，或正在路上！');
        sound.play(success ? 'fold' : 'error');
    }
    else if (id === 'fold') {
        queuedBag = null;
        const undo = ['folding', 'folded'].includes(pan.stage), success = undo ? pan.undoFold() : pan.fold();
        hint(success ? (undo ? '已展开，可以重新折饼' : '按住饼的下沿，向上拖拢') : nextAction(game).detail);
        if (!success)
            sound.play('error');
    }
    else if (id === 'discard') {
        if (pan.stage === 'empty') {
            hint('这口锅还空着');
            return;
        }
        if (pendingDiscard !== pan || performance.now() > discardDeadline) {
            pendingDiscard = pan;
            discardDeadline = performance.now() + 2000;
            hint('再点一次丢弃这张饼', 2);
            return;
        }
        pendingDiscard = null;
        queuedBag = null;
        stopGesture();
        if (game.discard())
            hint(game.rush ? bi('重做这一单，计时继续', 'Same ticket · Clock still running') : '清空铁板，已用食材不会退回');
    }
    else if (id === 'slap') {
        if (game.slap()) {
            sound.play('slap');
            hint(game.message);
        }
    }
    else if (id === 'scrape') {
        hint(nextAction(game).detail);
        if (toolEnabled(game, 'scrape') && (pan.stage === 'batter' || (pan.stage === 'egg' && pan.eggLayers.length) || pan.activeSauce)) {
            pickup = 'spread';
            capture(e);
        }
    }
    drawService(0);
}
// Emit one musical accent for each physical milestone, even if an input
// event and the next animation frame both observe completion.
const finishes = new WeakMap();
function progressCues() {
    const pan = game.cooking;
    if (pan.stage === 'empty')
        return;
    let prior = finishes.get(pan);
    if (!prior) {
        prior = { batter: false, eggs: 0, sauce: false };
        finishes.set(pan, prior);
    }
    if (pan.spread === 1 && !prior.batter) {
        prior.batter = true;
        cookSound('spread');
        sound.reward('batter');
        scene.toastAge = 0;
        scene.touchAge = 0;
        if (pan === firstChant) {
            sound.callout(bi('一摊！', 'Spread!'), getLanguage(), false);
            hint(bi('一摊！点鸡蛋，在饼上敲开', 'Spread! Pick an egg and crack it on the pancake'), 1.6);
        }
    }
    if (pan.eggSpread === 1 && pan.eggLayers.length > prior.eggs) {
        prior.eggs = pan.eggLayers.length;
        cookSound('spread');
        if (!game.needsEgg) {
            sound.reward('egg');
            if (wantsHerbPair(game))
                hint(bi('摊蛋 100% · 从葱花划到香菜', 'Egg 100% · Swipe across both herbs'), .84);
            else if (game.achievedMove === 'eggs' || game.houseTrick === 'egg')
                hint(bi('摊蛋 100% · 双蛋同摊！', 'Egg 100% · Twin eggs!'), .84);
            else if (nextAction(game).key === '撒上小料')
                hint(bi('摊蛋 100% · 趁热撒小料', 'Egg 100% · Sprinkle the herbs'), .65);
            else
                hint(bi('摊蛋 100% · 可以翻面', 'Egg 100% · Ready to flip'), .65);
        }
    }
    if (pan.sauce === 1 && !prior.sauce && !missingBrush(pan) && (!game.target?.recipe.chili || pan.ingredients.chili) && (!game.target?.recipe.sweet || pan.ingredients.sweet)) {
        prior.sauce = true;
        cookSound('brush');
        sound.reward('sauce');
        const next = nextAction(game);
        hint(next.key === '双脆咔嚓' ? bi('刷酱 100% · ', 'Sauce 100% · ') + next.detail : bi('刷酱 100% · 涂匀了！', 'Sauce 100% · Even coat!'), .63);
    }
}
function hitNextHerb(e, point, id) {
    if (!portrait)
        return inHerbTray(id, point.x, point.y);
    const r = phoneCanvas.getBoundingClientRect();
    return phoneHerbHit(game, id, (e.clientX - r.left) * 720 / r.width, (e.clientY - r.top) * 1360 / r.height);
}
function updateDelivery(e) {
    const surface = portrait ? phoneCanvas : canvas, r = surface.getBoundingClientRect();
    deliveryPoint = { x: (e.clientX - r.left) * surface.width / r.width, y: (e.clientY - r.top) * surface.height / r.height,
        over: pointerHit(position(e), e) === 'customer:' + game.target?.id };
}
function moveGesture(e) {
    if (portal?.blocked || screen !== 'service' || game.paused)
        return;
    if (activePointer !== null && activePointer !== e.pointerId)
        return;
    const p = position(e, !!edgePass || pickup === 'wrap' || pickup === 'egg' || !!snap), pan = game.cooking, canCook = game.started && !game.ended;
    scene.pointer = p;
    if (canCook && activePointer === e.pointerId) {
        if (circleStart) {
            if (circleStart.advance(game, p)) {
                circleStart = null;
                dragging = true;
                cookSound('pour');
                hint(bi('顺着圈继续摊', 'Keep circling'), .48, 'food:batter');
            }
            last = p;
            return;
        }
        if (snap) {
            if (snap.advance(game, p)) {
                snap = null;
                scene.crunch(pan, p.x);
                cookSound('crisp');
                hint(game.houseTrick ? bi('咔嚓！招牌做对多赚 ¥1', 'Snap! +¥1 on a correct special') : bi('咔嚓！两份放齐了', 'Snap! Both crisps in'), .78, 'food:crisp');
                drawService(0);
            }
            last = p;
            return;
        }
        if (herbSlide && hitNextHerb(e, p, herbSlide.other)) {
            const link = herbSlide;
            herbSlide = null;
            if (link.finish()) {
                cookSound('sprinkle');
                const reward = game.achievedMove === 'herbs';
                hint(link.redirect ? bi('只撒葱花，正合适！', 'Just scallions!') : reward ? bi('双料连撒！做对多拿 ¥1', 'Herb swipe! +¥1 if served right') : bi('葱花香菜，一划撒齐！', 'Two herbs in one swipe!'), .94, 'food:' + link.other);
                drawService(0);
            }
        }
        if (pickup === 'wrap' && sweepPan === pan) {
            if (sweepFold(pan, last, p)) {
                cookSound('fold');
                pickup = null;
                bagPress();
            }
        }
        if (pickup === 'bag')
            updateDelivery(e);
        if (pendingEdge) {
            const direction = edgeDirection(pendingEdge, p);
            if (direction === 'pending')
                return;
            const start = pendingEdge;
            pendingEdge = null;
            if (direction === 'fold')
                foldDragging = pan.beginFold(start.x, start.y);
            else {
                edgePass = null;
                startStroke({ x: start.x, y: Math.min(570, start.y) });
            }
        }
        if (pickup === 'flip' && rimStart && rimSweep(rimStart, p)) {
            flipReturn = FlipReturn.start(game, rimStart, p);
            pickup = null;
            rimStart = null;
            turnPancake();
        }
        else if (pickup === 'spread' && insideGriddle(p.x, p.y)) {
            pickup = null;
            startStroke(p);
        }
        else if (pickup === 'egg') {
            if (!carryEgg(pan, last, p, openShell))
                pickup = null;
        }
        if (flipReturn) {
            if (flipReturn.advance(game, p)) {
                scene.catchLanded(pan, flipReturn.side);
                sound.catchPan();
                hint(bi('接住了！做对这张多赚 ¥2', 'Caught! Serve it right for +¥2'), .95);
            }
            if (!flipReturn.live(game))
                flipReturn = null;
        }
    }
    if (foldDragging && canCook && (edgePass ? pullToGuest(pan, last, p) : pan.pullFold(p.x, p.y))) {
        foldDragging = false;
        cookSound('fold');
        hint(edgePass ? bi('继续拖到客人，松手递出', 'Keep dragging to your guest') : nextAction(game).detail, .6);
        drawService(0);
    }
    if (edgePass?.pan === pan && pan.stage === 'folded' && edgePass.guest === game.target?.id) {
        updateDelivery(e);
    }
    if (eggDragging && canCook) {
        const eggPull = p.x - (pan.eggGrabX ?? p.x);
        if (pan.pullEgg(p.x, p.y, game.inventory)) {
            pickup = null;
            eggDragging = false;
            returnToYolk = true;
            scene.dropEgg(pan, eggPull);
            if ((game.openingMove === 'eggs' || game.target?.special === 'egg') && game.needsEgg)
                hint(bi('先别摊，再敲一颗！', 'Crack another before spreading!'), .85);
            else
                hint('鸡蛋落到饼上了，从蛋黄开始摊匀', .55);
            cookSound('eggDrop');
        }
    }
    else if (returnToYolk && canCook) {
        // Opening the shell is a separate movement. Only pick up the yolk on
        // the way back, and never connect the pull to the first coating stroke.
        const yolk = pan.eggLayers[pan.eggLayers.length - 1];
        const crossed = yolk && yolkCrossing(last, p, yolk);
        if (crossed && tutorialAllows(game, 'scrape')) {
            returnToYolk = false;
            dragging = true;
            pan.beginBrush(crossed.x, crossed.y);
            pan.drag(p.x, p.y, Math.hypot(p.x - crossed.x, p.y - crossed.y));
        }
    }
    else if (dragging && canCook) {
        const point = pan.stage === 'batter' ? batterPoint(p.x, p.y) : brushContact(p);
        if (point) {
            scene.pointer = point;
            pan.drag(point.x, point.y, Math.hypot(p.x - last.x, p.y - last.y));
            progressCues();
        }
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
        if (snap || herbSlide || edgePass || pickup === 'wrap' || pickup === 'egg' || p.x !== last.x || p.y !== last.y)
            moveGesture(e);
        // A regular release leaves the folded pancake on the iron. Only a
        // deliberate drop on the same guest requests bagging and handoff.
        if (edgePass && edgePass.pan === game.cooking && edgePass.pan.stage === 'folded' &&
            !game.paused && !game.ended && edgePass.guest === game.target?.id && pointerHit(p, e) === 'customer:' + edgePass.guest) {
            // A second pickup is a convenient handoff, not a one-stroke bonus.
            // Pressing an already queued sweep must not revoke its original credit.
            queuedBag = { pan: edgePass.pan, guest: edgePass.guest, sweep: !edgePass.fromFold ||
                    queuedBag?.pan === edgePass.pan && queuedBag.guest === edgePass.guest && queuedBag.sweep };
            scene.toastAge = scene.touchAge = 0;
            checkQueuedBag();
        }
        if (pickup === 'bag' && !game.paused && !game.ended) {
            const id = pointerHit(p, e);
            if (id === 'customer:' + game.target?.id) {
                if (queuedBag) {
                    queuedBag.guest = game.target.id;
                    scene.toastAge = 0;
                }
                else
                    serveTicket(sweepPan === game.cooking);
            }
            else if (deliveryPoint && game.cooking.stage === 'bagged') {
                hint(bi('再把袋子拖到橙色名牌的客人那里', 'Drag the bag to the guest with the orange tag'), 1.25);
            }
        }
        stopGesture(true);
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
    stopFirst();
    stopGesture();
    stopReplay();
    queuedBag = null;
    if (benchGame) {
        benchGame.cooking.endStroke();
        benchPointer = null;
        if (benchScene)
            benchScene.dragging = false;
    }
}
globalThis.addEventListener?.('blur', () => {
    stopFirst();
    if (screen === 'summary')
        stopReplay();
    if (screen === 'service' && !portal?.blocked && !game.paused)
        pauseService(true);
});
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
    scene.lifting = !!rimStart;
    scene.crispAim = snap?.pan === game.cooking ? snap : null;
    scene.returning = flipReturn?.live(game) ? flipReturn : null;
    scene.pressing = !!pressingFold();
    scene.queued = !!queuedBag?.guest && queuedBag.pan === game.cooking && queuedBag.guest === game.target?.id;
    scene.priming = circleStart?.previewTurn ?? null;
    scene.idleSeconds = activePointer !== null || game.paused || reducedMotion?.matches ? 0 : scene.idleSeconds + dt;
    scene.dragging = dragging;
    scene.muted = sound.muted;
    scene.sweeping = pickup === 'wrap';
    scene.reduced = !!reducedMotion?.matches;
    scene.carrying = !!deliveryPoint && (game.cooking.stage === 'bagged' ||
        (edgePass?.pan === game.cooking && game.cooking.stage === 'folded' && (deliveryPoint.over || deliveryPoint.y < (portrait ? 420 : 409))));
    scene.draw(game, dt, portrait);
    if (portrait)
        drawPortrait(phoneCanvas, scene, game);
    if (scene.carrying && deliveryPoint)
        scene.drawHandOff(portrait ? phoneCanvas : canvas, game.cooking, deliveryPoint);
}
function settle() {
    saved = true;
    screen = 'summary';
    stopGesture();
    silence();
    if (game.rush) {
        if (!game.closedEarly)
            newRushBest = rushRecords[profile.mode].finish(game.rush.score, game.pace);
    }
    else if (!game.tutorial) {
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
    const elapsed = Math.max(0, (now - previous) / 1000), dt = Math.min(.1, elapsed);
    previous = Math.max(previous, now);
    if (!document.hidden && !portal?.blocked) {
        if (replayUntil && now >= replayUntil) {
            replayUntil = 0;
            replayLabel();
        }
        else if (replayUntil)
            playBeatLabel();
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
                const wasSpreadingEgg = game.cooking.stage === 'egg' || game.cooking.stage === 'batter', wasBlocked = game.theft?.slapped;
                game.tick(game.rush ? elapsed : dt, pressingFold());
                if (!game.ended) {
                    progressCues();
                    checkQueuedBag();
                }
                if (wasSpreadingEgg && game.cooking.stage === 'flipped') {
                    stopGesture();
                    cookSound('flip');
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
                else if (!game.ended) {
                    sound.tick(dt, !['empty', 'bagged'].includes(game.cooking.stage), dragging || !!pressingFold(), game.cooking.stage === 'flipped', game.cooking, game.streak, !!game.rush);
                    lobbyBackdrop = '';
                    drawService(dt);
                    renderPanControls();
                }
            }
        }
        sound.motorActivity(trying && benchGame ? (!benchPaused && rotorWorking(benchGame)) : screen === 'service' && !game.paused && rotorWorking(game));
        if (screen !== 'service' && lobbyBackdrop !== screen) {
            scene.drawLobby(screen === 'summary', !!first);
            lobbyBackdrop = screen;
        }
        if (screen === 'home' && first && (!Number.isFinite(firstPaint) || firstFinger !== null || now - firstPaint > 45)) {
            const elapsed = Number.isFinite(firstPaint) ? Math.min(.08, (now - firstPaint) / 1000) : 0;
            firstScene.drawFirstPan(first.pan, elapsed, !!reducedMotion?.matches);
            firstPaint = now;
            if (firstFinger !== null)
                sound.activity(true, true, false, first.pan);
        }
        if (!loading.hidden) {
            loading.hidden = true;
            // A returning player can see the finished dish on the menu. New
            // players won't even request it until they enter a shift.
            if (!first)
                requestAnimationFrame(() => scene.preparePlate(() => { lobbyBackdrop = ''; }));
        }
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