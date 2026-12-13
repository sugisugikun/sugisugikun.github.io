/* 7案共通：詳細シート（--sh-bg, --sh-ink, --sh-accent でページごとに色を変える） */
(function(){
const css = `
#shScrim{position:fixed;inset:0;background:rgba(0,0,0,.55);z-index:50}
#sh{position:fixed;z-index:51;left:0;right:0;bottom:0;max-height:90vh;overflow-y:auto;overscroll-behavior:contain;
  background:var(--sh-bg,#fffdf7);color:var(--sh-ink,#222);border-radius:20px 20px 0 0;padding:10px 18px max(24px,env(safe-area-inset-bottom));
  box-shadow:0 -10px 30px rgba(0,0,0,.35);animation:shUp .3s cubic-bezier(.2,1,.3,1);font-family:"Zen Kaku Gothic New",sans-serif}
@media (min-width:760px){#sh{left:50%;right:auto;bottom:auto;top:50%;width:640px;transform:translate(-50%,-50%);border-radius:16px;max-height:88vh;animation:none}}
@keyframes shUp{from{transform:translateY(100%)}}
#sh .grab{width:44px;height:5px;border-radius:3px;background:currentColor;opacity:.2;margin:0 auto 10px}
#sh .top{display:flex;gap:10px;align-items:flex-start}
#sh h2{flex:1;font:400 clamp(20px,5.6vw,26px)/1.25 "Dela Gothic One"}
#sh .g{display:block;font:13px "DotGothic16";color:var(--sh-accent,#e0452e)}
#sh .x{flex:0 0 auto;width:44px;height:44px;border-radius:50%;border:0;background:rgba(127,127,127,.18);color:inherit;font:900 18px sans-serif;cursor:pointer}
#sh .hero{padding:0;max-width:none;margin:12px 0 0;border-radius:10px;width:100%;aspect-ratio:16/9;object-fit:cover;display:block;background:#000}
#sh .px{image-rendering:pixelated}
#sh p.d{font-size:15px;line-height:1.85;margin-top:12px}
#sh dl{display:grid;grid-template-columns:auto 1fr;gap:6px 14px;font-size:14px;margin-top:14px;padding-top:12px;border-top:1px dashed rgba(127,127,127,.4)}
#sh dt{opacity:.65;font-weight:700}
#sh .keys{font-size:13.5px;background:rgba(127,127,127,.12);padding:10px 12px;border-radius:6px;line-height:1.8;margin-top:12px}
#sh kbd{font:12px "DotGothic16";background:#fff;color:#222;border:1px solid #aaa;border-bottom-width:3px;border-radius:4px;padding:0 5px}
#sh .shots{display:flex;gap:8px;overflow-x:auto;margin-top:12px;max-width:100%}
#sh .shots img{flex:0 0 46%;width:46%;min-width:0;max-width:46%;height:auto;aspect-ratio:16/10;object-fit:cover;border-radius:6px;display:block}
#sh img{max-width:100%}
#sh .go{display:block;text-align:center;margin-top:18px;padding:15px;border-radius:10px;background:var(--sh-accent,#e0452e);color:#fff;font:400 18px "Dela Gothic One";text-decoration:none}
#sh .more{display:block;text-align:center;margin-top:16px;padding:13px;border-radius:10px;border:1px solid currentColor;color:inherit;font:700 15px "Zen Kaku Gothic New";text-decoration:none}
#sh .go.off{background:rgba(127,127,127,.2);color:inherit;font:700 15px "Zen Kaku Gothic New"}
`;
const st = document.createElement("style"); st.textContent = css; document.head.appendChild(st);
let sh, scrim, lastFocus;
window.openSheet = function(id, push=true){
  const g = GAMES.find(x=>x.id===id); if(!g) return;
  if(!sh){ scrim=document.createElement("div"); scrim.id="shScrim"; sh=document.createElement("div"); sh.id="sh"; sh.setAttribute("role","dialog"); sh.setAttribute("aria-modal","true"); sh.setAttribute("aria-labelledby","shT"); document.body.append(scrim,sh); scrim.onclick=()=>closeSheet(); }
  lastFocus = document.activeElement;
  sh.innerHTML = `<div class="grab"></div><div class="top"><h2 id="shT"><span class="g">${esc(g.genre)}</span>${esc(g.title)}</h2><button class="x" aria-label="閉じる">✕</button></div>
    <img class="hero ${g.pixel?"px":""}" src="${coverOf(g)}" alt="">
    <p class="d">${esc(g.desc)}</p>
    <dl>${g.spec.map(s=>`<dt>${esc(s[0])}</dt><dd>${esc(s[1])}</dd>`).join("")}<dt>状態</dt><dd>${esc(g.statusText)}</dd></dl>
    ${g.keys?`<p class="keys">${g.keys}</p>`:""}
    ${g.media.length>1?`<div class="shots">${g.media.map(m=>`<img src="${m[0]}" alt="${esc(m[1])}" class="${m[2]?"px":""}" loading="lazy">`).join("")}</div>`:""}
    ${g.page?`<a class="more" href="${g.page}">遊び方・くわしい紹介を読む →</a>`:""}
    ${g.play?`<a class="go" href="${g.play}" target="_blank" rel="noopener">▶ いますぐ遊ぶ</a>`:`<span class="go off">${esc(g.statusText)}</span>`}`;
  sh.hidden=false; scrim.hidden=false; sh.scrollTop=0;
  sh.querySelector(".x").onclick=()=>closeSheet(); sh.querySelector(".x").focus();
  if(push) history.pushState(null,"","#"+id);
};
window.closeSheet = function(push=true){
  if(!sh||sh.hidden) return;
  sh.hidden=true; scrim.hidden=true;
  if(push && location.hash) history.pushState(null,"",location.pathname+location.search);
  lastFocus && lastFocus.focus && lastFocus.focus({preventScroll:true});
};
addEventListener("keydown",e=>{ if(e.key==="Escape") closeSheet(); });
addEventListener("popstate",()=>{ const id=location.hash.slice(1); id?openSheet(id,false):closeSheet(false); });
addEventListener("load",()=>{ if(location.hash) openSheet(location.hash.slice(1),false); });
window.playLabel = g => g.status==="play" ? "遊べる" : g.price==="近日" ? "近日" : "開発中";
})();
