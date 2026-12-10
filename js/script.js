/* ===== 資料：圖片路徑（把圖片放進 images 資料夾，檔名要和這裡一致） ===== */
var CERTS={
  "AZ-900":"images/az900.jpg",
  "TOEIC：藍色證書":"images/toeic.jpg",
  "iPAS AI 應用規劃師":"images/ipas.jpg",
  "數位內容設計銀牌獎":"images/silver-medal.jpg",
  "AI應用規劃師培訓證書":"images/AI應用規劃師培訓證書.jpg",
  "勞工培力訓練組":"images/專題_勞工培力訓練組_page-0001.jpg",
  "產學合作組":"images/專題_產學合作組_page-0001.jpg",
  "AWS 參訪證明":"images/吳宜臻_AWS_certificate_page-0001.jpg",
  "元宇宙工作坊":"images/元宇宙工作坊.jpg",
  "黑客松競賽獎狀":"images/黑客松競賽獎狀.jpg",
  "群益實習證明":"images/群益實習證明.jpg",
  "群益服務證明":"images/群益服務證明.jpg",
  "冰映萬物・瞳照真我":"images/pixai-ice-eyes.jpg",
  "兔子生存大作戰・展示影片 QR":"images/qr-rabbit.jpg",
  "大學生的日常生活・展示影片 QR":"images/qr-college.jpg",
  "姊姊們的計畫・Figma 成果展示 QR":"images/qr-cinderella.jpg",
  "東吳租屋系統・Figma 成果展示 QR":"images/qr-sa.jpg",
  "東吳租屋系統・Figma 作業展示 QR":"images/qr-sa-hw.jpg"
};

/* ===== 資料：課程作品（有詳細說明的） ===== */
var COURSE=[
 {t:"東吳租屋系統",c:"系統分析與設計",sem:"大二下",g:90,
  d:"課程中做出東吳租屋系統的 Figma 介面設計、Access 資料庫關聯圖，並與助教討論後完成 FDD、Diagram 0~5、ERD 等圖表，最終完成一百多頁的系統報告書，學期成績為全班前三名。",
  r:"FDD、資料庫關聯圖與 ERD 圖",tags:["Figma","Access","FDD","ERD"],
  qr:[["東吳租屋系統・Figma 成果展示 QR","Figma 成果展示","https://www.figma.com/proto/MnQEPxcKegPYYKE4fD8m1J/%E6%9C%9F%E6%9C%ABProject-Figma_A01?node-id=245-40&node-type=frame&t=5EJMhhS43DsoYfOE-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=245%3A40&show-proto-sidebar=1"],["東吳租屋系統・Figma 作業展示 QR","Figma 作業展示","https://www.figma.com/proto/3r6pGXhmM8DxVHOhBm0EkV/figma_10156127%E5%90%B3%E5%AE%9C%E8%87%BB?node-id=12-9&node-type=frame&t=Ao4mA1KpCeCdvhtr-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=12%3A9"]]},
 {t:"大學生的日常生活",c:"行動平台應用開發",sem:"大二下",g:92,
  d:"使用 Android Studio 開發的冒險遊戲。玩家扮演主角，面對下課後外出用餐或遊玩等各種抉擇，每個選擇都會影響遊戲進程並導向不同結局。",
  r:"介面設計與故事線",tags:["Android Studio","AVG 遊戲"],
  qr:[["大學生的日常生活・展示影片 QR","展示影片","https://www.youtube.com/watch?v=ABLTbL534nE"]]},
 {t:"兔子生存大作戰",c:"視窗環境程式設計",sem:"大二上",g:90,
  d:"以 Visual Studio 開發的遊戲，玩家引導兔子在蘿蔔園避開野獸與障礙物並吃完所有胡蘿蔔。設有三種難度，難度越高野獸越快，並記錄最佳通關時間與目前進度。",
  r:"遊戲畫面設計",tags:["Visual Studio","遊戲開發"],
  qr:[["兔子生存大作戰・展示影片 QR","展示影片","https://www.youtube.com/watch?v=RYQfdAzGNhU&feature=youtu.be"]]},
 {t:"姊姊們的計畫",c:"數位內容設計",sem:"大三上",g:92,
  d:"期末專案以 Photoshop、Illustrator 設計主題海報，用 Figma 製作手機介面，並以 PPT 製作動畫與簡報。經評審講評後，作品獲得銀牌獎。",
  r:"RPG 遊戲人物繪製、PPT 與海報設計",tags:["Photoshop","Illustrator","Figma","銀牌獎"],img:"數位內容設計銀牌獎",
  qr:[["姊姊們的計畫・Figma 成果展示 QR","Figma 成果展示","https://www.figma.com/proto/DuVOPAat1GOqDWLPy1B9x3/%E5%A7%8A%E5%A7%8A%E5%80%91%E7%9A%84%E8%A8%88%E7%95%AB?node-id=124-56&node-type=frame&t=13hUadTDxdct5VwU-1&scaling=scale-down&content-scaling=fixed&page-id=0%3A1&starting-point-node-id=124%3A56&show-proto-sidebar=1"]]},
 {t:"中美晶片戰對台灣的影響",c:"資料工程實務與應用",sem:"大三上",g:90,
  d:"以 Python 網路爬蟲抓取中美晶片戰期間晶片製造商的股價，預處理後建立 ERD 並存入資料庫，再用 Power BI 視覺化不同時間段的波動，並對照新聞，發現股價還受其他多種因素影響。",
  r:"爬蟲、資料預處理與資料庫、視覺化分析",tags:["Python","爬蟲","Power BI","資料庫"],qr:[]},
 {t:"AWS 應用",c:"雲端運算之規劃與管理",sem:"大三下",g:98,
  d:"期末專案串接 AWS 的 EC2、S3 與 RDS，把資料放入 MySQL 後串接 EC2，並用 PuTTY 放入 HTML 程式碼，完成整份網站架構。",
  r:"RDS 串接（MySQL 資料庫）",tags:["AWS","EC2","S3","RDS"],qr:[]}
];
var MORE=[
 {t:"臺灣吸菸人口分布",c:"資料視覺化",sem:"大二上",g:98,d:"將資料做視覺化呈現"},
 {t:"圖像分析",c:"多媒體系統",sem:"大二下",g:98,d:"了解圖像處理技術"},
 {t:"專利資料處理",c:"資料庫應用系統開發",sem:"大三上",g:91,d:"了解如何連線資料庫並取出所需資料"},
 {t:"二手車價格分析",c:"資料科學與機器學習",sem:"大三上",g:90,d:"用機器學習技術建立準確的二手車價格預測模型"},
 {t:"OpenCart 電商平台",c:"Linux 系統與網路管理實務",sem:"大四上",g:95,d:"Linux 系統操作、伺服器配置，與資料庫管理整合"}
];

/* ===== 資料：年表（d=排序用日期，c=分類，img=對應上面的圖片名稱） ===== */
var JOB=["企業內部系統的日常維護與管理","看盤軟體的測試"];
var T=[
 {d:"2026-11-06",c:"競賽",t:"獎金獵人競賽",s:"2026/11/06",img:"冰映萬物・瞳照真我",pdf:"files/submission-certificate.pdf",b:["372 件投稿中取得第 14 名","作品：《冰映萬物・瞳照真我》"]},
 {d:"2026-10-19",c:"作品",t:"《冰映萬物・瞳照真我》",s:"2026/10/19・2026 PixAI 四週年創世幻想祭",img:"冰映萬物・瞳照真我",b:["於 PixAI 發布的 AI 繪圖作品"]},
 {d:"2026-10",c:"作品",t:"設計提問的兩套解決方案",s:"2026/10・研究所「互動媒體設計專題」",b:["兩套遊戲化方案，回應同一個設計提問：如何協助時間緊迫的研究生克服運動前的認知抗拒","Pain-Free Exercise × Gamification：主打不離開辦公桌就能運動","Move//Sync：主打走出家門、解鎖未曾探索過的地區"]},
 {d:"2026-09",c:"作品",t:"留白島",s:"2026/09/19・IxDA 會員日工作坊",b:["透過敲擊鍵盤切換不同的音樂，場景也會隨著節奏變換的互動式網站"]},
 {d:"2025-08",c:"工作",t:"群益金鼎股份有限公司｜資訊部專員",s:"2025/08 ~ 2026/07",img:"群益服務證明",b:JOB},
 {d:"2025-07",c:"證照",t:"iPAS AI 應用規劃師",s:"2025/07/25",img:"iPAS AI 應用規劃師",b:["經濟部產業人才能力鑑定・初級能力鑑定"]},
 {d:"2025-05",c:"研習",t:"AI 應用規劃師培訓課程",s:"2025/03 ~ 2025/05",img:"AI應用規劃師培訓證書",b:["完成培訓並取得培訓證書"]},
 {d:"2025-02",c:"工作",t:"群益金鼎股份有限公司｜工讀生",s:"2025/02 ~ 2025/06",img:"群益實習證明",b:JOB},
 {d:"2024-11-07",c:"研習",t:"AWS 參訪活動（東吳大學資管系）",s:"2024/11/07",img:"AWS 參訪證明",b:["參加資管系舉辦的 AWS 參訪活動"]},
 {d:"2024-08",c:"證照",t:"TOEIC 藍色證書",s:"2024/08/25",img:"TOEIC：藍色證書",b:[]},
 {d:"2024-06",c:"競賽",t:"資訊應用服務創新競賽（第 29 屆）勞工培力訓練組",s:"113 年",img:"勞工培力訓練組",b:["第二名","得獎作品：VeRy easy《元》你職夢"]},
 {d:"2024-05",c:"競賽",t:"資訊應用服務創新競賽（第 29 屆）產學合作組",s:"113 年",img:"產學合作組",b:["佳作","得獎作品：VeRy easy《元》你職夢"]},
 {d:"2024-04",c:"競賽",t:"AI 時代：校園智慧創新黑客松競賽（第 2 屆）",s:"113 年",img:"黑客松競賽獎狀",b:["第二名","得獎作品：VeRy easy《元》你職夢"]},
 {d:"2023-08",c:"社團",t:"基層文化服務團｜總秘長",s:"2023/08 ~ 2025/06",b:["資金管理與記錄，並審核預算需求，確保資金合理分配","核對收據和發票，確認支出符合預算"]},
 {d:"2022-09-04",c:"證照",t:"Microsoft Azure Fundamentals（AZ-900）",s:"2022/09/04",img:"AZ-900",b:[]},
 {d:"2022-09",c:"社團",t:"基層文化服務團｜服務員",s:"2022/09 ~ 2023/07",b:["兩次進行四天三夜的營隊活動","根據活動企劃書，設計活動流程，主持遊戲關卡"]},
 {d:"2022-08-17",c:"研習",t:"元宇宙工作坊",s:"2022/08/17 ~ 2022/08/19（三天）",img:"元宇宙工作坊",b:["參加為期三天的元宇宙工作坊"]},
 {d:"2022-07",c:"工作",t:"東吳大學推廣部電腦班｜工讀生",s:"2022/07 ~ 2025/07",b:["協助課程老師進行授課","解決電腦軟硬體各項設備問題"]}
];

var $=function(s,r){return(r||document).querySelector(s)};
var $$=function(s,r){return[].slice.call((r||document).querySelectorAll(s))};

/* ===== 中英文切換（字典在 js/i18n.js） ===== */
var LANG='zh',ORIG=new WeakMap(),CJK=/[\u3400-\u9fff]/;
var KEYS=Object.keys(EN).filter(function(k){return k.length>=3}).sort(function(a,b){return b.length-a.length});
function tx(s){
  if(LANG!=='en'||!CJK.test(s))return s;
  var t=s.trim();
  if(Object.prototype.hasOwnProperty.call(EN,t))return s.replace(t,function(){return EN[t]});
  var o=s;KEYS.forEach(function(k){if(o.indexOf(k)>=0)o=o.split(k).join(EN[k])});
  return o;
}
function applyLang(root){
  var w=document.createTreeWalker(root,NodeFilter.SHOW_TEXT,{acceptNode:function(n){
    var p=n.parentNode;
    if(!p||/^(SCRIPT|STYLE|NOSCRIPT|TEXTAREA)$/.test(p.nodeName))return NodeFilter.FILTER_REJECT;
    if(p.closest&&p.closest('#typ,#tout'))return NodeFilter.FILTER_REJECT;
    return NodeFilter.FILTER_ACCEPT}}),n,list=[];
  while((n=w.nextNode()))list.push(n);
  list.forEach(function(n){
    var o=ORIG.get(n);
    if(o===undefined){if(!CJK.test(n.nodeValue))return;o=n.nodeValue;ORIG.set(n,o)}
    n.nodeValue=LANG==='en'?tx(o):o;
  });
}
function setLang(l){
  LANG=l;document.documentElement.lang=l==='en'?'en':'zh-Hant';
  document.title=l==='en'?EN["吳宜臻｜個人網站"]:"吳宜臻｜個人網站";
  var md=$('meta[name=description]');
  if(md){if(!md.dataset.zh)md.dataset.zh=md.content;md.content=l==='en'?'Portfolio of Wu Yi-Chen, Information Management student at Soochow University: interactive media, AI and immersive experiences.':md.dataset.zh}
  applyLang(document.body);
  $$('[data-f]').forEach(function(b){b.textContent=tx(document.getElementById(b.dataset.f).firstChild?'收起預覽':'預覽網站')});
  if(RM)$('#typ').textContent=tx('以互動媒體、智慧應用與沉浸式體驗驅動創新設計');
  $('#lang').textContent=l==='en'?'中':'EN';
  $('#lang').setAttribute('aria-label',l==='en'?'切換為中文':'Switch to English');
  if(L.relabel)L.relabel();
  if(window.termReset)window.termReset();
  try{localStorage.setItem('lang',l)}catch(e){}
}

/* ===== 捲動顯示動畫 ===== */
var io=('IntersectionObserver' in window)?new IntersectionObserver(function(es){
  es.forEach(function(e){if(e.isIntersecting){e.target.classList.add('in');io.unobserve(e.target)}})
},{threshold:.1}):null;
function reveal(){$$('.rv:not(.in)').forEach(function(el){io?io.observe(el):el.classList.add('in')})}

/* ===== 分頁切換 ===== */
var btns=$$('#nav button'),secs=$$('section.page');
function show(id){
  if(!document.getElementById(id))id='about';
  secs.forEach(function(s){s.classList.toggle('on',s.id===id)});
  btns.forEach(function(b){var on=b.dataset.p===id;b.classList.toggle('on',on);b.setAttribute('aria-selected',on);b.tabIndex=on?0:-1});
  window.scrollTo(0,0);reveal();if(typeof labToggle==='function')labToggle(id==='lab');
}
btns.forEach(function(b,i){
  b.setAttribute('role','tab');b.onclick=function(){location.hash=b.dataset.p};
  b.onkeydown=function(e){var k=e.key,n=k==='ArrowRight'?i+1:k==='ArrowLeft'?i-1:k==='Home'?0:k==='End'?btns.length-1:-1;
    if(n<0)return;n=(n+btns.length)%btns.length;btns[n].focus();location.hash=btns[n].dataset.p;e.preventDefault()};
});
window.addEventListener('hashchange',function(){show(location.hash.slice(1))});

/* ===== 年表 ===== */
function src(k){return encodeURI(CERTS[k])}
T.sort(function(a,b){return b.d.localeCompare(a.d)});
var h='',y='';
T.forEach(function(x){
  var yr=x.d.slice(0,4);
  if(yr!==y){if(y)h+='</div>';h+='<h3 class="yr rv" data-y="'+yr+'">'+yr+'</h3><div class="tl" data-y="'+yr+'">';y=yr}
  h+='<article class="tc rv" data-c="'+x.c+'">'
   +(x.img?'<button class="cert th" data-c="'+x.img+'" aria-label="查看圖片"><img src="'+src(x.img)+'" alt="" loading="lazy" onerror="this.parentNode.classList.add(\'no\')"></button>':'')
   +'<small>'+x.s+'</small><h3>'+x.t+'</h3><p style="margin:0"><em>'+x.c+'</em>'
   +(x.img?'<button class="cert" data-c="'+x.img+'">查看圖片</button>':'')
   +(x.pdf?' <a class="plink" href="'+x.pdf+'" target="_blank" rel="noopener">投稿憑證 PDF ↗</a>':'')+'</p>'
   +(x.b.length?'<ul>'+x.b.map(function(t){return'<li>'+t+'</li>'}).join('')+'</ul>':'')+'</article>';
});
$('#tl').innerHTML=h+'</div>';

/* 作品集的圖片牆（data-k 填圖片名稱，用逗號分隔） */
$$('.gal').forEach(function(g){g.innerHTML=g.dataset.k.split(',').map(function(k){
  return'<button class="cert gt" data-c="'+k+'"><img src="'+src(k)+'" alt="" loading="lazy" onerror="this.remove()"><span>'+k+'</span></button>'}).join('')});

/* 課程作品卡片 */
$('#cw').innerHTML=COURSE.map(function(x){
  return'<div class="card rv" data-lv="大學"><span class="lv lv-u">大學</span><small class="meta">'+x.sem+'・'+x.c+'・學期成績 '+x.g+'</small><h3>'+x.t+'</h3><p style="margin:6px 0">'+x.d+'</p><p style="margin:6px 0"><b>我負責：</b>'+x.r+'</p>'
  +x.tags.map(function(t){return'<span class="tag">'+t+'</span>'}).join('')
  +(x.img?'<button class="cert" data-c="'+x.img+'">查看獎項</button>':'')
  +(x.qr.length?'<div class="qrs">'+x.qr.map(function(q){return'<div class="qr"><button class="cert" data-c="'+q[0]+'" aria-label="放大 QR code"><img src="'+src(q[0])+'" alt=""></button><a href="'+q[2].replace(/&/g,'&amp;')+'" target="_blank" rel="noopener">'+q[1]+' ↗</a></div>'}).join('')+'</div>':'')+'</div>'}).join('');
$('#cm').innerHTML=MORE.map(function(x){
  return'<div class="card rv" data-lv="大學"><span class="lv lv-u">大學</span><small class="meta">'+x.sem+'・'+x.c+'・'+x.g+'</small><h3>'+x.t+'</h3><p style="margin:0">'+x.d+'</p></div>'}).join('');

$$('.chips button').forEach(function(b){b.onclick=function(){
  $$('.chips button').forEach(function(x){x.classList.toggle('on',x===b)});
  var c=b.dataset.c;
  $$('.tc').forEach(function(t){t.hidden=(c!=='全部'&&t.dataset.c!==c)});
  $$('.tl').forEach(function(g){
    var any=$$('.tc:not([hidden])',g).length>0;
    g.hidden=!any;$('.yr[data-y="'+g.dataset.y+'"]').hidden=!any;
  });
}});

/* ===== 作品集：大學／研究所篩選 ===== */
$$('#lvchips button').forEach(function(b){b.onclick=function(){
  $$('#lvchips button').forEach(function(x){x.classList.toggle('on',x===b);x.setAttribute('aria-pressed',x===b)});
  var c=b.dataset.c;
  $$('#work [data-lv]').forEach(function(e){e.hidden=(c!=='全部'&&e.dataset.lv!==c)});
}});

/* ===== 作品集：網站預覽 ===== */
$$('[data-f]').forEach(function(b){b.onclick=function(){
  var box=document.getElementById(b.dataset.f);
  if(box.firstChild){box.innerHTML='';b.textContent=tx('預覽網站');return}
  box.innerHTML='<iframe class="frame" loading="lazy" src="'+b.dataset.u+'"></iframe>';b.textContent=tx('收起預覽');
}});

/* ===== 圖片彈出視窗（找不到圖片時會顯示該放的檔名） ===== */
var m=$('#modal'),op=null;
function closeM(){m.classList.remove('on');if(op)op.focus()}
document.addEventListener('click',function(e){
  var b=e.target.closest&&e.target.closest('.cert');if(!b)return;op=b;
  var n=b.dataset.c,box=$('#mb');
  $('#mt').textContent=tx(n);box.innerHTML='';
  var im=new Image();im.alt=n;im.src=src(n);
  im.onerror=function(){var d=document.createElement('div');d.className='ph';d.textContent=tx('找不到圖片，請放入：')+CERTS[n];im.replaceWith(d)};
  box.appendChild(im);
  if(/QR$/.test(n)){var q=document.createElement('p');q.className='meta';q.textContent=tx('請用手機相機掃描上方 QR code');box.appendChild(q)}
  m.classList.add('on');$('#mx').focus();
});
$('#mx').onclick=function(){closeM()};
m.onclick=function(e){if(e.target===m)closeM()};
document.addEventListener('keydown',function(e){if(e.key==='Escape')closeM();if(e.key==='Tab'&&m.classList.contains('on')){e.preventDefault();$('#mx').focus()}});

/* ===== 成績長條圖 ===== */
var g=[85.45,79.27,88.91,90.08,85.79,90.58,92.00,93.66],l=['一上','一下','二上','二下','三上','三下','四上','四下'];
$('#bars').innerHTML=g.map(function(v,i){
  return'<div style="height:'+((v-70)/25*100)+'%"><span>'+v+'</span><small>'+l[i]+'</small></div>'}).join('');

/* ===== 深淺色切換（預設深色） ===== */
var R=document.documentElement;
try{R.dataset.theme=localStorage.getItem('th')||'dark'}catch(e){R.dataset.theme='dark'}
$('#theme').onclick=function(){
  R.dataset.theme=R.dataset.theme==='light'?'dark':'light';
  try{localStorage.setItem('th',R.dataset.theme)}catch(e){}
};

/* ===== 游標微光與卡片聚光 ===== */
var gl=$('#glow');
document.addEventListener('pointermove',function(e){
  gl.style.transform='translate('+(e.clientX-200)+'px,'+(e.clientY-200)+'px)';
  var c=e.target.closest&&e.target.closest('.card,.tc,.stat');
  if(c){var r=c.getBoundingClientRect();c.style.setProperty('--mx',(e.clientX-r.left)+'px');c.style.setProperty('--my',(e.clientY-r.top)+'px')}
},{passive:true});

/* ===== 捲動進度條 ===== */
window.addEventListener('scroll',function(){
  var d=document.documentElement;
  $('#prog').style.width=(d.scrollTop/Math.max(1,d.scrollHeight-d.clientHeight)*100)+'%';
},{passive:true});

/* ===== 打字效果 ===== */
var W=['互動媒體','智慧應用','沉浸式體驗'],WE=['Interactive Media','Smart Applications','Immersive Experiences'],wi=0,ci=0,del=false,tp=$('#typ');
(function tick(){
  if(matchMedia('(prefers-reduced-motion:reduce)').matches){tp.textContent='以互動媒體、智慧應用與沉浸式體驗驅動創新設計';return}
  var w=(LANG==='en'?WE:W)[wi];if(ci>w.length)ci=w.length;ci+=del?-1:1;
  tp.innerHTML=LANG==='en'?'Driving innovation with <b>'+w.slice(0,ci)+'</b><i></i>':'以 <b>'+w.slice(0,ci)+'</b><i></i> 驅動創新設計';
  if(!del&&ci===w.length){del=true;setTimeout(tick,1300)}
  else if(del&&ci===0){del=false;wi=(wi+1)%W.length;setTimeout(tick,300)}
  else setTimeout(tick,del?60:120);
})();

/* ===== 首頁立方體：跟著滑鼠轉動 ===== */
var RM=matchMedia('(prefers-reduced-motion:reduce)').matches;
(function(){
  var hero=$('.hero'),cube=$('.cube');if(!hero||!cube)return;
  var tx=0,ty=0,cx=0,cy=0,sp=0,vis=true;
  new IntersectionObserver(function(es){vis=es[0].isIntersecting}).observe(hero);
  hero.addEventListener('pointermove',function(e){
    var r=hero.getBoundingClientRect();
    ty=((e.clientX-r.left)/r.width-.5)*300;tx=-((e.clientY-r.top)/r.height-.5)*300;
  });
  hero.addEventListener('pointerleave',function(){tx=ty=0});
  (function loop(){
    requestAnimationFrame(loop);if(!vis)return;
    if(!RM)sp+=.25;
    cx+=(tx-cx)*.08;cy+=(ty-cy)*.08;
    cube.style.transform='rotateX('+(cx+sp*.6)+'deg) rotateY('+(cy+sp)+'deg)';
  })();
})();

/* ===== 3D 互動展間（Three.js） ===== */
var NODES=[
 {name:"UI/UX · Figma",title:"UI/UX 與數位內容設計",text:"數位內容設計期末專案（姊姊們的計畫）獲銀牌獎；系統分析與設計中完成東吳租屋系統的 Figma 介面。",go:"work"},
 {name:"VR · Unity",title:"VR 沉浸式體驗",text:"與四位組員以 Unity 與 Meta Quest 2 開發 VR 模擬面試系統，並在資訊應用服務創新競賽取得佳績。",go:"work"},
 {name:"雲端 · Azure / AWS",title:"雲端服務",text:"取得 AZ-900；專題用 Azure 做文本分析與語音轉換；AWS 應用課程串接 EC2、S3、RDS。",go:"about"},
 {name:"資料 · Python",title:"資料工程與視覺化",text:"以 Python 爬蟲搭配資料庫與 Power BI，分析中美晶片戰期間的股價；資料視覺化課程成績 98。",go:"work"},
 {name:"AI · Gemini",title:"AI 應用",text:"取得 iPAS AI 應用規劃師；專題運用 Gemini 生成面試官的即時回覆，並參加 AI 黑客松獲第二名。",go:"about"},
 {name:"互動 · 留白島",title:"互動音樂網站",text:"在 IxDA 會員日工作坊做出留白島：敲擊鍵盤切換音樂，場景隨節奏變換。",go:"work"}
];
var L={sel:-1,ready:false,looping:false,run:false};
function showNode(i){
  L.sel=i;var n=NODES[i];
  $('#nodeinfo').innerHTML='<h3>'+n.title+'</h3><p style="margin:0 0 6px">'+n.text+'</p><button class="btn" id="nodego">前往相關內容 →</button>';
  $('#nodego').onclick=function(){location.hash=n.go};
  applyLang($('#nodeinfo'));
  $$('#nodechips button').forEach(function(b,k){b.classList.toggle('on',k===i);b.setAttribute('aria-pressed',k===i)});
}
$('#nodechips').innerHTML=NODES.map(function(n,i){return'<button aria-pressed="false">'+n.name+'</button>'}).join('');
$$('#nodechips button').forEach(function(b,i){b.onclick=function(){showNode(i)}});

function labToggle(on){L.run=on;if(on&&!L.ready)initLab();if(on&&L.ready&&L.start)L.start()}
function initLab(){
  var box=$('#stage');
  if(!window.THREE){box.innerHTML='<div class="ph">3D 元件載入失敗（需要網路連線）</div>';return}
  var TH=THREE,w=box.clientWidth,h=box.clientHeight,renderer;
  try{renderer=new TH.WebGLRenderer({antialias:true,alpha:true})}catch(e){box.innerHTML='<div class="ph">此裝置不支援 WebGL</div>';return}
  L.ready=true;
  renderer.setPixelRatio(Math.min(window.devicePixelRatio||1,2));renderer.setSize(w,h);
  var dom=renderer.domElement;dom.style.cursor='grab';dom.style.touchAction='pan-y';dom.setAttribute('aria-hidden','true');
  box.insertBefore(dom,box.firstChild);
  var scene=new TH.Scene(),cam=new TH.PerspectiveCamera(50,w/h,.1,100);cam.position.set(0,0,9.5);
  var world=new TH.Group();scene.add(world);
  var core=new TH.Mesh(new TH.IcosahedronGeometry(1.2,1),new TH.MeshBasicMaterial({color:0x4d8dff,wireframe:true}));world.add(core);
  world.add(new TH.Mesh(new TH.SphereGeometry(.55,24,24),new TH.MeshBasicMaterial({color:0xb86bff,transparent:true,opacity:.85})));
  var r1=new TH.Mesh(new TH.TorusGeometry(2,.015,8,120),new TH.MeshBasicMaterial({color:0x2de2c5}));r1.rotation.x=1.2;world.add(r1);
  var r2=new TH.Mesh(new TH.TorusGeometry(2.7,.015,8,120),new TH.MeshBasicMaterial({color:0xb86bff}));r2.rotation.set(.4,.8,0);world.add(r2);
  var pa=new Float32Array(900),k;
  for(k=0;k<300;k++){var rr=6+Math.random()*5,th=Math.random()*6.283,ph=Math.acos(2*Math.random()-1);
    pa[k*3]=rr*Math.sin(ph)*Math.cos(th);pa[k*3+1]=rr*Math.cos(ph);pa[k*3+2]=rr*Math.sin(ph)*Math.sin(th)}
  var pg=new TH.BufferGeometry();pg.setAttribute('position',new TH.BufferAttribute(pa,3));
  var pts=new TH.Points(pg,new TH.PointsMaterial({color:0x9db8ff,size:.06,transparent:true,opacity:.7}));scene.add(pts);

  function tex(t){
    var c=document.createElement('canvas');c.width=320;c.height=72;var x=c.getContext('2d');
    x.font='700 30px "Noto Sans TC","Microsoft JhengHei",sans-serif';x.textAlign='center';x.textBaseline='middle';
    x.shadowColor='#4d8dff';x.shadowBlur=10;x.fillStyle='#fff';x.fillText(t,160,36);
    return new TH.CanvasTexture(c);
  }
  function label(t){var s=new TH.Sprite(new TH.SpriteMaterial({map:tex(t),transparent:true,depthTest:false}));s.scale.set(2.5,.56,1);return s}
  L.relabel=function(){meshes.forEach(function(m,i){var mt=m.userData.sp.material;if(mt.map)mt.map.dispose();mt.map=tex(tx(NODES[i].name));mt.needsUpdate=true})};
  var cols=[0x4d8dff,0xb86bff,0x2de2c5,0xe879f9,0x7c8cff,0x38bdf8],meshes=[],n=NODES.length;
  NODES.forEach(function(nd,i){
    var y=1-(i/(n-1))*2,rr=Math.sqrt(1-y*y),a=i*2.399963;
    var pos=new TH.Vector3(Math.cos(a)*rr,y,Math.sin(a)*rr).multiplyScalar(3.4);
    var m=new TH.Mesh(new TH.SphereGeometry(.28,24,24),new TH.MeshBasicMaterial({color:cols[i%cols.length]}));
    m.position.copy(pos);m.userData.i=i;world.add(m);meshes.push(m);
    world.add(new TH.Line(new TH.BufferGeometry().setFromPoints([new TH.Vector3(),pos]),new TH.LineBasicMaterial({color:0x4d6aff,transparent:true,opacity:.35})));
    var sp=label(tx(nd.name));sp.position.copy(pos);sp.position.y+=.6;world.add(sp);m.userData.sp=sp;
  });

  var ray=new TH.Raycaster(),mv=new TH.Vector2(),hover=-1,drag=false,moved=0,lx=0,ly=0,mx=0,my=0;
  function setMv(e){var r=dom.getBoundingClientRect();mv.x=((e.clientX-r.left)/r.width)*2-1;mv.y=-((e.clientY-r.top)/r.height)*2+1;mx=mv.x;my=mv.y}
  function pick(){ray.setFromCamera(mv,cam);var hit=ray.intersectObjects(meshes);return hit.length?hit[0].object.userData.i:-1}
  dom.addEventListener('pointerdown',function(e){drag=true;moved=0;lx=e.clientX;ly=e.clientY;dom.style.cursor='grabbing';try{dom.setPointerCapture(e.pointerId)}catch(_){}});
  dom.addEventListener('pointermove',function(e){
    setMv(e);
    if(drag){var dx=e.clientX-lx,dy=e.clientY-ly;moved+=Math.abs(dx)+Math.abs(dy);lx=e.clientX;ly=e.clientY;
      world.rotation.y+=dx*.008;world.rotation.x=Math.max(-1.2,Math.min(1.2,world.rotation.x+dy*.008))}
    else{hover=pick();dom.style.cursor=hover>=0?'pointer':'grab'}
  });
  dom.addEventListener('pointerup',function(e){
    drag=false;dom.style.cursor='grab';
    if(moved<6){setMv(e);var i=pick();if(i>=0)showNode(i)}
  });
  dom.addEventListener('pointerleave',function(){hover=-1;mx=my=0});

  if('ResizeObserver' in window)new ResizeObserver(function(){
    var W=box.clientWidth,H=box.clientHeight;if(!W||!H)return;
    renderer.setSize(W,H);cam.aspect=W/H;cam.updateProjectionMatrix();
  }).observe(box);

  function frame(){
    if(!L.run){L.looping=false;return}
    requestAnimationFrame(frame);
    if(!drag&&hover<0&&!RM)world.rotation.y+=.003;
    core.rotation.y+=.004;r1.rotation.z+=.01;r2.rotation.y+=.008;pts.rotation.y-=.0006;
    cam.position.x+=(mx*1.2-cam.position.x)*.05;cam.position.y+=(my*.8-cam.position.y)*.05;cam.lookAt(0,0,0);
    meshes.forEach(function(m,i){
      var t=(i===hover||i===L.sel)?1.6:1;m.scale.x+=(t-m.scale.x)*.15;m.scale.setScalar(m.scale.x);
      m.userData.sp.material.opacity=(i===hover||i===L.sel)?1:.7;
    });
    renderer.render(scene,cam);
  }
  L.start=function(){if(!L.looping){L.looping=true;frame()}};
  L.start();
}

/* ===== 終端機風格互動履歷 ===== */
(function(){
  var out=$('#tout'),inp=$('#tin'),hist=[],hi=0;
  var ALIAS={az900:"AZ-900",toeic:"TOEIC：藍色證書",ipas:"iPAS AI 應用規劃師",silver:"數位內容設計銀牌獎",train:"AI應用規劃師培訓證書",intern:"群益實習證明",service:"群益服務證明",aws:"AWS 參訪證明",meta:"元宇宙工作坊",hack:"黑客松競賽獎狀",labor:"勞工培力訓練組",industry:"產學合作組"};
  function line(t,c){var d=document.createElement('div');d.className='tm-line '+(c||'');d.textContent=tx(t);out.appendChild(d);return d}
  function aliasOf(k){for(var a in ALIAS)if(ALIAS[a]===k)return a}
  function items(cat){
    var l=T.filter(function(x){return x.c===cat});
    if(!l.length)return line('（沒有資料）','tm-d');
    l.forEach(function(x){
      line('▸ '+tx(x.t)+'  ['+tx(x.s)+']','tm-h');
      x.b.forEach(function(b){line('   · '+tx(b),'tm-d')});
      if(x.img&&aliasOf(x.img))line('   📎 輸入 open '+aliasOf(x.img)+' 查看圖片','tm-c');
    });
  }
  function openImg(n){var b=document.createElement('button');b.className='cert';b.dataset.c=n;b.hidden=true;document.body.appendChild(b);b.click();b.remove()}
  var C={
   help:['列出所有指令',function(){Object.keys(C).forEach(function(k){line('  '+(k+'            ').slice(0,12)+C[k][0],'tm-d')})}],
   whoami:['我是誰',function(){line('吳宜臻 (WU YI-CHEN)','tm-b');line('東吳大學資訊管理學系｜互動媒體 × 智慧應用 × 沉浸式體驗')}],
   about:['自我介紹',function(){line('大學期間完成「元宇宙模擬面試系統」專題，結合雲端運算、AI 與沉浸式平台，培養跨領域整合程式設計、UI/UX 與使用者體驗的能力。熱衷於互動媒體與智慧應用，以創新設計驅動沉浸式體驗。')}],
   edu:['學歷與成績',function(){line('▸ 東吳大學 資訊管理學系  [2021/06 ~ 2025/09]','tm-h');line('   · 在校成績前 7%，累積系排名 10/132，學業成績平均 87.45','tm-d');line('   · 優異科目：資料視覺化 98、多媒體系統 98、雲端運算之規劃與管理 98','tm-d')}],
   skills:['專業技能',function(){line('設計：Figma、數位內容設計（期末專案獲銀牌獎）');line('系統：系統分析與設計（學期成績全班前三名）');line('資料：Python、資料工程、機器學習、資料庫管理');line('沉浸式與雲端：Unity、Azure、AWS')}],
   exp:['工作經驗',function(){items('工作')}],
   awards:['競賽經驗',function(){items('競賽')}],
   certs:['證照',function(){items('證照')}],
   training:['研習與活動',function(){items('研習')}],
   clubs:['社團經歷',function(){items('社團')}],
   projects:['專題與作品',function(){line('▸ 大學畢業專題：VeRy easy《元》你職夢  [VR × AI 模擬面試系統]','tm-h');line('   · Unity、Azure、Gemini、Meta Quest 2；校內全系競賽第二名','tm-d');items('作品');line('更多課程作品請輸入 courses','tm-c')}],
   courses:['課程作品',function(){COURSE.forEach(function(x){line('▸ '+tx(x.t)+'  ['+tx(x.sem)+'・'+tx(x.c)+'・'+x.g+']','tm-h');line('   '+tx('我負責：')+tx(x.r),'tm-d')});MORE.forEach(function(x){line('  · '+tx(x.t)+'（'+tx(x.c)+'）','tm-d')})}],
   open:['查看圖片：open <名稱>',function(a){
     var k=ALIAS[a[0]];
     if(!k&&a[0])for(var n in CERTS)if(n.toLowerCase().indexOf(a.join(' ').toLowerCase())>=0&&!/QR$/.test(n)){k=n;break}
     if(k){line('開啟：'+k,'tm-c');setTimeout(function(){openImg(k)},60)}
     else{line('可用名稱：'+Object.keys(ALIAS).join('、'),'tm-d')}
   }],
   contact:['聯絡方式',function(){
     $$('#contact .card').forEach(function(c){
       var a=$('a',c),d=document.createElement('div');d.className='tm-line';
       d.append(c.querySelector('h3').textContent+'：');
       var l=document.createElement('a');l.href=a.href;l.textContent=a.textContent;l.target='_blank';l.rel='noopener';d.appendChild(l);out.appendChild(d);
     });
   }],
   goto:['切換分頁：goto about|work|lab|contact',function(a){
     if(['about','work','lab','contact'].indexOf(a[0])<0)return line('用法：goto about|work|lab|contact','tm-e');
     line(tx('前往')+' '+a[0],'tm-c');location.hash=a[0];
   }],
   theme:['切換主題：theme dark|light',function(a){
     if(a[0]!=='dark'&&a[0]!=='light')return line('用法：theme dark|light','tm-e');
     R.dataset.theme=a[0];try{localStorage.setItem('th',a[0])}catch(e){}line(LANG==='en'?'Switched to '+a[0]+' mode':'已切換為 '+a[0]+' 模式','tm-c');
   }],
   resume:['下載履歷 PDF',function(){var a=$('#dl');if(!a)return;var d=document.createElement('div');d.className='tm-line';var l=document.createElement('a');l.href=a.href;l.download='resume.pdf';l.textContent='→ '+tx('下載履歷 PDF');d.appendChild(l);out.appendChild(d)}],
   clear:['清除畫面',function(){out.innerHTML=''}]
  };
  function run(s){
    s=s.trim();if(!s)return;
    var d=line('yichen@portfolio:~$ '+s,'tm-b');
    hist.push(s);hi=hist.length;
    var p=s.split(/\s+/),c=p[0].toLowerCase();
    if(Object.prototype.hasOwnProperty.call(C,c))C[c][1](p.slice(1));else line(tx('找不到指令：')+p[0]+tx('（輸入 help 查看可用指令）'),'tm-e');
    out.scrollTop=out.scrollHeight;
  }
  inp.addEventListener('keydown',function(e){
    if(e.key==='Enter'){e.preventDefault();run(inp.value);inp.value=''}
    else if(e.key==='ArrowUp'){if(hi>0){hi--;inp.value=hist[hi]}e.preventDefault()}
    else if(e.key==='ArrowDown'){hi=Math.min(hi+1,hist.length);inp.value=hist[hi]||'';e.preventDefault()}
    else if(e.key==='Tab'){
      var v=inp.value.toLowerCase(),m=Object.keys(C).filter(function(k){return v&&k.indexOf(v)===0});
      if(m.length===1)inp.value=m[0]+' ';else if(m.length>1)line(m.join('  '),'tm-d');
      e.preventDefault();
    }
  });
  $('#tbox').addEventListener('click',function(e){if(!window.getSelection().toString()&&e.target.tagName!=='A')inp.focus()});
  $('#tchips').innerHTML=['help','about','edu','skills','exp','awards','certs','training','clubs','projects','courses','contact','resume','clear'].map(function(k){return'<button>'+k+'</button>'}).join('');
  $$('#tchips button').forEach(function(b){b.onclick=function(){run(b.textContent);inp.focus({preventScroll:true})}});
  function banner(){line('YI-CHEN TERMINAL v1.0','tm-b');line('輸入 help 查看可用指令；Tab 自動補全，↑↓ 查看歷史。手機可直接點下方按鈕。','tm-d')}
  window.termReset=function(){out.innerHTML='';banner()};
  banner();
})();

show(location.hash.slice(1));

$('#lang').onclick=function(){setLang(LANG==='en'?'zh':'en')};
var sl=null;try{sl=localStorage.getItem('lang')}catch(e){}
setLang(sl||(/^zh/i.test(navigator.language||'')?'zh':'en'));
