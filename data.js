const GAMES = [
  {
    id:"uchunan", page:"games/uchunan.html", title:"宇宙でなんとか生きてます。", logo:["うちゅなん"], nick:"うちゅなん",
    genre:"ドット絵のサバイバル", status:"play", statusText:"ブラウザで遊べます",
    price:"0円", c:"#17113d", c2:"#2b2370", f:"#ffffff", l:"#ffcf5a",
    cover:"img/uchunan.png", pixel:true,
    desc:"船が壊れた！ 残り60秒で船の中を走り回り、食料と水と相方をかき集めて脱出ポッドへ。そのあとは自動で進む10年の旅を、持ち出したものだけでなんとか生きのびます。",
    spec:[["遊び方","ドット絵のサバイバル"],["遊べる機械","PC・スマホのブラウザ"],["流れ","60秒の脱出 → 10年の旅"]],
    keys:"PC：<kbd>WASD</kbd>か<kbd>矢印キー</kbd>で移動　スマホ：画面左下のスティック",
    play:"play/uchunan/",
    media:[["img/uchunan-escape.png","脱出の60秒",true],["img/uchunan.png","タイトル画面",true]]
  },
  {
    id:"kaomen", page:"games/kaomen.html", title:"顔面スマホよけ", logo:["顔面","スマホよけ"],
    genre:"寝転びスマホの回避ゲーム", status:"play", statusText:"ブラウザで遊べます",
    price:"0円", c:"#f5d531", c2:"#ffe979", f:"#2a2200", l:"#2a2200",
    cover:"img/kaomen.jpg",
    desc:"寝転んでスマホを見ていたら、手が滑って顔に落ちてくる。あの「あるある」を一人称で避けるミニゲームです。いつ落ちてくるかわからないスマホを、ギリギリでよける。顔まで何ミリだったかがスコアになります。",
    spec:[["遊び方","一人称の3D回避ゲーム"],["遊べる機械","スマホ・PCのブラウザ"],["スコア","顔まで◯ミリ（近いほど高得点）"]],
    keys:"スマホ：画面をタップしてよける　PC：クリックか<kbd>Enter</kbd>",
    play:"play/kaomen-sumaho-yoke/",
    media:[["img/kaomen.jpg","落ちてくる前のスマホ"],["img/kaomen-result.jpg","顔まで何ミリだったか"]]
  },
  {
    id:"jimoto", page:"games/jimoto.html", title:"地元ガチャ", logo:["地元","ガチャ"],
    genre:"市区町村ガチャ", status:"play", statusText:"ブラウザで遊べます",
    price:"0円", c:"#141a3c", c2:"#26306a", f:"#ffffff", l:"#e2b85a",
    cover:"img/jimoto-10ren.jpg",
    desc:"日本全国1,741の市区町村から、無料で何回でもガチャを引けます。人口が少ない街ほどレア。自分の地元が出るまで何連かかったかを記録して、引いた街で日本地図を塗りつぶしていきます。登録はいりません。",
    spec:[["遊び方","市区町村を集めるガチャ"],["遊べる機械","スマホ・PCのブラウザ"],["集めるもの","全国1,741市区町村のカード"]],
    keys:"「1連」か「10連」を押して引く",
    play:"https://jimoto-gacha.sugisugikun.com/",
    media:[["img/jimoto-10ren.jpg","10連ガチャの結果"],["img/jimoto-home.jpg","地元が出たとき"],["img/jimoto-map.jpg","塗りつぶした日本地図"]]
  },
  {
    id:"lasboss", title:"いきなりラスボス！？", logo:["いきなり","ラスボス！？"],
    genre:"3Dボスバトルアクション", status:"dev", statusText:"開発中・Steamで発売予定",
    price:"Steam", c:"#1a1030", c2:"#3a1f5c", f:"#ffffff", l:"#ff3b3b",
    cover:"img/lasboss.jpg",
    desc:"起動した瞬間から最終決戦。玉座に座る全高70mの魔王に、剣・機関銃・魔導書のどれか1つで挑む3Dボスバトルアクション。巨大な手を地面で殴り、手に乗って眼を斬り、胸の魔核を砕け。",
    spec:[["遊び方","3Dボスバトルアクション"],["1回の挑戦","3〜5分"],["遊べる場所","Steam（予定）"]],
    media:[["img/lasboss.jpg","手に乗って魔王の眼の高さへ"],["img/lasboss-boss.jpg","玉座の魔王"],["img/lasboss-phase2.jpg","最終決戦の祭壇"]]
  },
  {
    id:"hoshimeguri", title:"うちゅなん 星めぐり", logo:["星めぐり"],
    genre:"操縦席から見るシューティング", status:"dev", statusText:"開発中・近日公開",
    price:"近日", c:"#231d63", c2:"#3b33a0", f:"#ffffff", l:"#8fd3ff",
    cover:"img/hoshimeguri.png", pixel:true,
    desc:"うちゅなんのアルとイルが、戦闘機に乗って星をめぐります。アルの操縦席から、奥から迫ってくる隕石や機雷を左右によけて、イルが撃つ。全6面、それぞれの面の終わりにボスが待っています。",
    spec:[["遊び方","操縦席から見るシューティング"],["乗る人","アル（操縦）とイル（射撃）"],["ボリューム","全6面"]],
    media:[["img/hoshimeguri.png","隕石をよける",true],["img/hoshimeguri-poster.png","開発中の画面",true]]
  },
  {
    id:"kamisama", title:"カミサマのいるところ", logo:["カミサマ"],
    genre:"3Dのロープ登山アクション", status:"dev", statusText:"Steamで発売予定",
    price:"Steam", c:"#d9ecfc", c2:"#a9d0f3", f:"#16324e", l:"#f2bd3a",
    cover:"img/kamisama-08_swing.jpg",
    desc:"一本のロープと自分の腕だけで、雲海に浮かぶ島から高さ600mの神殿を目指します。ロープをかけて、振って、離して、次の岩へ。うまくつなぐほど、空を飛ぶように登れます。",
    spec:[["遊び方","3Dのロープ登山アクション"],["ボリューム","5つのエリア・高さ600m"],["遊べる場所","Steam（予定）"]],
    media:[["img/kamisama-08_swing.jpg","ロープで登る"],["img/kamisama-04_area2.jpg","山岳地帯"],["img/kamisama.jpg","タイトル画面"]]
  },
  {
    id:"skycarnival", title:"スカイカーニバル", logo:["スカイ","カーニバル"],
    genre:"撃ち合いのエアレース", status:"dev", statusText:"開発中（画像は試作のものです）",
    price:"Steam", c:"#e8402f", c2:"#ff7a3a", f:"#ffffff", l:"#ffffff",
    cover:"img/skycarnival.jpg",
    desc:"8機の戦闘機で、空に浮かぶトンネルを3周。機銃と必殺技とアイテムで撃ち合いながら、1位でゴールを目指すレースです。オンラインで友だちとも飛べるように作っています。",
    spec:[["遊び方","撃ち合いのエアレース"],["人数","8機（CPU・オンライン）"],["遊べる場所","Steam（予定・基本無料）"]],
    media:[["img/skycarnival.jpg","トンネルの中"],["img/skycarnival-poster.jpg","試作のレース"]]
  }

];
const NEXT = {id:null, logo:["新作"], price:"－－", c:"#dfe3e8", c2:"#f4f6f8", f:"#8a929b", l:"#b9c0c8"};

const DIARY = [
  {no:"#3", title:"遊べる形にする編", date:"2026.11.04", url:"https://note.com/sugisugikun/n/nbc5029bf0fec"},
  {no:"#2", title:"環境づくり編", date:"2026.11.01", url:"https://note.com/sugisugikun/n/n2af9fce2ff0e"},
  {no:"#1", title:"構想編", date:"2026.10.27", url:"https://note.com/sugisugikun/n/nb16bd3eb8e6c"}
];
const LINKS = [
  {label:"note", url:"https://note.com/sugisugikun", main:true},
  {label:"X", url:"https://x.com/sugisugikun_"},
  {label:"Threads", url:"https://www.threads.com/@sugisugikun_"},
  {label:"itch.io", url:"https://sugisugikun.itch.io/"}
];

const $ = s => document.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const YEAR = {lasboss:"未定", uchunan:"2026.10", hoshimeguri:"近日", kamisama:"未定", skycarnival:"未定", kaomen:"未定", jimoto:"2026.11"};
const KIND = {lasboss:"Steam", uchunan:"ブラウザ", hoshimeguri:"ブラウザ", kamisama:"Steam", skycarnival:"Steam", kaomen:"ブラウザ", jimoto:"ブラウザ"};
const FACE_SVG = `<svg viewBox="0 0 100 80" xmlns="http://www.w3.org/2000/svg"><rect width="100" height="80" fill="#f5d531"/><g transform="translate(20 4)"><ellipse cx="30" cy="50" rx="22" ry="17" fill="#ffe2bf" stroke="#2a2200" stroke-width="2.5"/><circle cx="22" cy="48" r="2.4" fill="#2a2200"/><circle cx="38" cy="48" r="2.4" fill="#2a2200"/><path d="M25 57q5 4 10 0" stroke="#2a2200" stroke-width="2" fill="none" stroke-linecap="round"/><g transform="rotate(-14 30 14)"><rect x="16" y="2" width="28" height="21" rx="3" fill="#2a2200"/><rect x="19" y="5" width="22" height="15" rx="1.5" fill="#7fd0ff"/></g><path d="M10 30l-6 3M50 30l6 3M30 28v6" stroke="#2a2200" stroke-width="2.5" stroke-linecap="round"/></g></svg>`;
const FACE_URL = "data:image/svg+xml;charset=utf-8," + encodeURIComponent(FACE_SVG);
const coverOf = g => g.cover || FACE_URL;
