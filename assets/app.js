/* =====================================================================
   CANDLEISM app.js v1.0
   ページ共通ロジック。body[data-page] で振り分ける。
   夏希がこのファイルを編集する必要はない。
   ===================================================================== */
(function(){
  "use strict";
  var D = window.CANDLEISM || {SITE:{},PAY:{},CATS:[],ITEMS:[]};
  var $ = function(s,r){ return (r||document).querySelector(s); };
  var $$ = function(s,r){ return Array.prototype.slice.call((r||document).querySelectorAll(s)); };

  /* ---------- helpers ---------- */
  function esc(s){
    return String(s==null?"":s)
      .replace(/&/g,"&amp;").replace(/</g,"&lt;").replace(/>/g,"&gt;")
      .replace(/"/g,"&quot;").replace(/'/g,"&#39;");
  }
  function ytId(url){
    if(!url) return "";
    url = String(url).trim();
    var m;
    m = url.match(/[?&]v=([\w-]{6,})/);      if(m) return m[1];
    m = url.match(/youtu\.be\/([\w-]{6,})/); if(m) return m[1];
    m = url.match(/embed\/([\w-]{6,})/);     if(m) return m[1];
    m = url.match(/shorts\/([\w-]{6,})/);    if(m) return m[1];
    m = url.match(/live\/([\w-]{6,})/);      if(m) return m[1];
    if(/^[\w-]{6,}$/.test(url)) return url;
    return "";
  }
  /* ローソク足グリフ：hollow=陽線 / filled=陰線（日本の慣習・単色） */
  function candle(kind,h){
    h = h||28;
    var bodyH = Math.round(h*0.5), top = Math.round((h-bodyH)/2);
    var fill = kind==="filled" ? 'fill="currentColor"' : 'fill="none"';
    return '<svg viewBox="0 0 12 '+h+'" width="11" height="'+h+'" aria-hidden="true">'
      +'<line x1="6" y1="1" x2="6" y2="'+(h-1)+'" stroke="currentColor" stroke-width="1.2"/>'
      +'<rect x="2.5" y="'+top+'" width="7" height="'+bodyH+'" '+fill+' stroke="currentColor" stroke-width="1.3"/></svg>';
  }
  function candleRow(){
    var hs=[16,22,13,25,18,23,15,20];
    var ks=["hollow","filled","hollow","hollow","filled","hollow","filled","hollow"];
    var s="";
    for(var i=0;i<hs.length;i++){
      s+='<span class="'+(i===3?"lit":"")+'">'+candle(ks[i],hs[i])+'</span>';
    }
    return s;
  }
  /* テキスト本文の軽量レンダラ（## 見出し / - 箇条書き / ``` コード / 段落） */
  function renderBody(src){
    var lines = String(src||"").split(/\r?\n/);
    var out=[], para=[], list=null, code=null;
    function flushPara(){
      if(para.length){ out.push("<p>"+para.map(esc).join("<br>")+"</p>"); para=[]; }
    }
    function flushList(){
      if(list){ out.push("<ul>"+list.map(function(t){return "<li>"+esc(t)+"</li>";}).join("")+"</ul>"); list=null; }
    }
    for(var i=0;i<lines.length;i++){
      var L=lines[i];
      if(code!==null){
        if(/^```/.test(L)){ out.push("<pre>"+code.map(esc).join("\n")+"</pre>"); code=null; }
        else code.push(L);
        continue;
      }
      if(/^```/.test(L)){ flushPara(); flushList(); code=[]; continue; }
      if(/^###\s+/.test(L)){ flushPara(); flushList(); out.push("<h3>"+esc(L.replace(/^###\s+/,""))+"</h3>"); continue; }
      if(/^##\s+/.test(L)){ flushPara(); flushList(); out.push("<h2>"+esc(L.replace(/^##\s+/,""))+"</h2>"); continue; }
      if(/^-\s+/.test(L)){ flushPara(); if(!list) list=[]; list.push(L.replace(/^-\s+/,"")); continue; }
      if(/^\s*$/.test(L)){ flushPara(); flushList(); continue; }
      flushList(); para.push(L);
    }
    if(code!==null){ out.push("<pre>"+code.map(esc).join("\n")+"</pre>"); }
    flushPara(); flushList();
    return out.join("");
  }
  function tierBadge(t){
    if(t==="free")   return '<span class="badge free">FREE</span>';
    if(t==="vip")    return '<span class="badge vip">VIP</span>';
    return '<span class="badge member">MEMBER</span>';
  }
  function typeBadge(t){
    return t==="video" ? '<span class="badge video">動画</span>' : '<span class="badge text">テキスト</span>';
  }
  function catById(id){
    for(var i=0;i<D.CATS.length;i++){ if(D.CATS[i].id===id) return D.CATS[i]; }
    return null;
  }
  function itemsOf(cat){
    return D.ITEMS.filter(function(it){ return it.cat===cat; });
  }
  function pubCount(cat){
    return itemsOf(cat).filter(function(it){ return it.status==="published"; }).length;
  }

  /* ---------- 共通：フッター・決済ボタン・LINEボタン ---------- */
  function wireLinks(){
    /* LINE CTA */
    $$("[data-line]").forEach(function(el){
      if(D.SITE.line){
        el.setAttribute("href", D.SITE.line);
        el.setAttribute("target","_blank");
        el.setAttribute("rel","noopener");
      }else{
        el.classList.add("hold");
        el.removeAttribute("href");
        el.textContent = el.getAttribute("data-hold-label") || "LINE登録（準備中）";
      }
    });
    /* 決済ボタン */
    $$("[data-pay]").forEach(function(el){
      var key = el.getAttribute("data-pay");
      var url = D.PAY[key] || "";
      if(url){
        el.setAttribute("href", url);
        el.setAttribute("target","_blank");
        el.setAttribute("rel","noopener");
        el.textContent = "参加する";
        el.classList.remove("hold");
      }else{
        el.classList.add("hold");
        el.removeAttribute("href");
        el.textContent = "決済準備中";
      }
    });
    /* フッターSNS */
    var box = $("#footLinks");
    if(box){
      var map = [
        ["YouTube","youtube"],["Instagram","instagram"],["Threads","threads"],
        ["TikTok","tiktok"],["note","note"],["Coconala","coconala"],["LINE","line"]
      ];
      var html = "";
      map.forEach(function(p){
        var url = D.SITE[p[1]];
        if(url) html += '<a href="'+esc(url)+'" target="_blank" rel="noopener">'+p[0]+"</a>";
      });
      box.innerHTML = html;
    }
  }

  /* =====================================================================
     MOTION（v1.1）短く・意味のある動きだけ。reduced-motion では止める。
     ===================================================================== */
  var REDUCED = window.matchMedia && window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  var ICON_CHECK = '<svg class="ico-check" viewBox="0 0 16 16" width="14" height="14" aria-hidden="true"><path d="M3 8.5l3.2 3L13 4.5" fill="none" stroke="currentColor" stroke-width="1.8" stroke-linecap="round" stroke-linejoin="round"/></svg>';

  /* 21 トースト通知 */
  function toast(msg){
    var host = $(".toast-host");
    if(!host){
      host=document.createElement("div");
      host.className="toast-host"; host.setAttribute("role","status"); host.setAttribute("aria-live","polite");
      document.body.appendChild(host);
    }
    var t=document.createElement("div");
    t.className="toast";
    t.innerHTML='<svg viewBox="0 0 12 28" width="9" height="20" aria-hidden="true"><line x1="6" y1="1" x2="6" y2="27" stroke="currentColor" stroke-width="1.2"/><rect x="2.5" y="7" width="7" height="14" fill="none" stroke="currentColor" stroke-width="1.3"/></svg><span></span>';
    t.querySelector("span").textContent=msg;
    host.appendChild(t);
    setTimeout(function(){
      t.classList.add("out");
      setTimeout(function(){ t.remove(); }, 320);
    }, 2600);
  }

  /* 50 コラプシングヘッダー + 進捗バー + 46 パララックス */
  function initScroll(){
    var nav=$("#nav"), bar=$("#scrollProgress"), bg=$(".hero-bg-img"), hero=$(".hero");
    var ticking=false;
    function update(){
      ticking=false;
      var y=window.pageYOffset||document.documentElement.scrollTop;
      if(nav) nav.classList.toggle("scrolled", y>12);
      if(bar){
        var max=document.documentElement.scrollHeight-window.innerHeight;
        bar.style.transform="scaleX("+(max>0?Math.min(1,y/max):0)+")";
      }
      if(bg && hero && !REDUCED && y<hero.offsetHeight){
        bg.style.translate="0 "+(y*0.22).toFixed(1)+"px";
      }
    }
    window.addEventListener("scroll", function(){
      if(!ticking){ ticking=true; requestAnimationFrame(update); }
    }, {passive:true});
    update();
  }

  /* 17 カウントアップ */
  function countUp(el){
    var to=parseInt(el.getAttribute("data-count"),10)||0;
    if(REDUCED || to===0){ el.textContent=to; return; }
    var dur=1400, t0=null;
    function step(ts){
      if(!t0) t0=ts;
      var p=Math.min(1,(ts-t0)/dur);
      var e=1-Math.pow(1-p,4);
      el.textContent=Math.round(to*e);
      if(p<1) requestAnimationFrame(step);
    }
    requestAnimationFrame(step);
  }

  /* 47 スクロールリビール + 61 スタガード */
  function initReveal(){
    var els=$$(".reveal, .hr-candle");
    els.forEach(function(el){
      var sib=Array.prototype.filter.call(el.parentNode.children, function(c){ return c.classList.contains("reveal"); });
      var i=sib.indexOf(el);
      if(i>0) el.style.setProperty("--d",(Math.min(i,6)*0.09)+"s");
    });
    $$(".hr-candle").forEach(function(row){
      $$("span",row).forEach(function(sp,i){ sp.style.transitionDelay=(i*0.06)+"s"; });
    });
    if(!("IntersectionObserver" in window) || REDUCED){
      els.forEach(function(el){ el.classList.add("in"); });
      $$("[data-count]").forEach(countUp);
      return;
    }
    var io=new IntersectionObserver(function(entries){
      entries.forEach(function(en){
        if(!en.isIntersecting) return;
        en.target.classList.add("in");
        $$("[data-count]", en.target).forEach(countUp);
        io.unobserve(en.target);
      });
    },{rootMargin:"0px 0px -8% 0px",threshold:0.12});
    els.forEach(function(el){ io.observe(el); });
  }

  /* 67 スポットライト（カーソルに光が追従） */
  function initSpot(){
    if(REDUCED || !window.matchMedia("(hover:hover)").matches) return;
    $$(".spot").forEach(function(el){
      el.addEventListener("pointermove", function(e){
        var r=el.getBoundingClientRect();
        el.style.setProperty("--mx",(e.clientX-r.left)+"px");
        el.style.setProperty("--my",(e.clientY-r.top)+"px");
      });
    });
  }

  /* 準備中ボタンは押したら理由をトーストで返す */
  function initHold(){
    document.addEventListener("click", function(e){
      var el=e.target.closest && e.target.closest(".btn.hold");
      if(!el) return;
      e.preventDefault();
      if(el.hasAttribute("data-pay")) toast("決済リンクは準備中です。");
      else if(el.hasAttribute("data-line")) toast("LINE登録は準備中です。");
      else toast("準備中です。");
    });
  }

  function initMotion(){
    initScroll();
    initHold();
  }

  /* =====================================================================
     LANDING PAGE
     ===================================================================== */
  function initLanding(){
    /* ヒーローのローソク足トレイル */
    var host = $("#heroChart");
    if(host){
      var W=820,H=230,n=13;
      var s='<svg viewBox="0 0 '+W+' '+H+'" role="img" aria-label="上昇するローソク足のチャート">';
      s+='<defs><linearGradient id="trail" x1="0" y1="1" x2="1" y2="0">'
        +'<stop offset="0" stop-color="#C9A468" stop-opacity="0"/>'
        +'<stop offset=".55" stop-color="#C9A468" stop-opacity=".45"/>'
        +'<stop offset="1" stop-color="#C9A468" stop-opacity=".9"/></linearGradient></defs>';
      s+='<path d="M20 '+(H-26)+' C '+(W*0.35)+' '+(H-40)+', '+(W*0.55)+' '+(H*0.62)+', '+(W-30)+' 30" fill="none" stroke="url(#trail)" stroke-width="1.4"/>';
      for(var i=0;i<n;i++){
        var t=i/(n-1);
        var x=28+t*(W-70);
        var cy=(H-38)-Math.pow(t,1.35)*(H-72);
        var h=26+Math.sin(i*2.1)*7+t*16;
        var bh=h*0.52, top=cy-bh/2;
        var filled=(i%3===1);
        var col = (i===n-1)?"#C9A468":(i%4===0?"#7B5EA7":"#4A4553");
        s+='<g stroke="'+col+'" '+(i===n-1?'class="last-candle"':'')+'>'
          +'<line x1="'+x+'" y1="'+(cy-h/2-6)+'" x2="'+x+'" y2="'+(cy+h/2+6)+'" stroke-width="1.3"/>'
          +'<rect x="'+(x-5)+'" y="'+top+'" width="10" height="'+bh+'" fill="'+(filled?col:"none")+'" stroke-width="1.5"/>'
          +'</g>';
        if(i===n-1){
          s+='<circle class="flame" cx="'+x+'" cy="'+(cy-h/2-12)+'" r="3" fill="#C9A468"/>';
        }
      }
      s+="</svg>";
      host.innerHTML=s;
    }
    /* 区切りグリフ */
    $$(".hr-candle").forEach(function(el){ el.innerHTML = candleRow(); });
    /* 柱のグリフ */
    $$("[data-glyph]").forEach(function(el){
      var k = el.getAttribute("data-glyph");
      if(k==="single") el.innerHTML = '<span class="lit">'+candle("hollow",34)+"</span>";
      if(k==="pair")   el.innerHTML = candle("filled",26)+'<span class="lit" style="margin-left:6px;display:inline-block">'+candle("hollow",34)+"</span>";
      if(k==="row")    el.innerHTML = candleRow();
    });
    /* カリキュラム一覧（content.jsと自動同期） */
    var grid = $("#curGrid");
    if(grid){
      var groups={}, order=[];
      D.CATS.forEach(function(c){
        if(!groups[c.group]){ groups[c.group]=[]; order.push(c.group); }
        groups[c.group].push(c);
      });
      var html="";
      order.forEach(function(g){
        html+='<div class="cur-group"><h4>'+esc(g)+"</h4>";
        groups[g].forEach(function(c){
          var total=itemsOf(c.id).length;
          html+='<div class="cur-row"><span class="n">全'+total+'本</span><span class="nm">'+esc(c.name)+"</span></div>";
        });
        html+="</div>";
      });
      grid.innerHTML=html;
      $$(".cur-group",grid).forEach(function(g){ g.classList.add("reveal","spot"); });
    }
    /* 数字の帯 */
    var nc=$("[data-count-cats]"); if(nc) nc.setAttribute("data-count", D.CATS.length);
    var ni=$("[data-count-items]"); if(ni) ni.setAttribute("data-count", D.ITEMS.length);
    $$("[data-count]").forEach(function(el){
      el.textContent = REDUCED ? el.getAttribute("data-count") : "0";
    });
    wireLinks();
    initReveal();
    initSpot();
  }

  /* =====================================================================
     MEMBER PLATFORM
     ===================================================================== */
  var MEM = { cat:null, q:"" };

  function initMember(){
    MEM.cat = D.CATS.length ? D.CATS[0].id : null;
    renderRail();
    renderMain();
    var sr = $("#search");
    if(sr){
      sr.addEventListener("input", function(){
        MEM.q = sr.value.trim();
        renderMain();
      });
    }
    $("#readerBack").addEventListener("click", closeReader);
    $("#readerClose").addEventListener("click", closeReader);
    document.addEventListener("keydown", function(e){
      if(e.key==="Escape") closeReader();
    });
    wireLinks();
  }

  function renderRail(){
    var rail = $("#rail");
    rail.innerHTML="";
    var done={};
    D.CATS.forEach(function(c){
      if(!done[c.group]){
        var l=document.createElement("div");
        l.className="lbl"; l.textContent=c.group;
        rail.appendChild(l); done[c.group]=1;
      }
      var b=document.createElement("button");
      b.className = (c.id===MEM.cat && !MEM.q) ? "on" : "";
      b.innerHTML = '<span>'+esc(c.name)+'</span><span class="cnt">'+pubCount(c.id)+"/"+itemsOf(c.id).length+"</span>";
      b.addEventListener("click", function(){
        MEM.cat=c.id; MEM.q="";
        var sr=$("#search"); if(sr) sr.value="";
        renderRail(); renderMain();
        window.scrollTo(0,0);
      });
      rail.appendChild(b);
    });
  }

  function renderMain(){
    var head = $("#mainHead"), sub = $("#mainSub"), cards = $("#cards");
    var list, c;
    if(MEM.q){
      var q = MEM.q.toLowerCase();
      list = D.ITEMS.filter(function(it){
        return it.title.toLowerCase().indexOf(q)>=0;
      });
      head.innerHTML = '<h2>検索結果</h2><span class="en">SEARCH</span>';
      sub.textContent = '「'+MEM.q+'」に一致：'+list.length+"件";
    }else{
      c = catById(MEM.cat);
      list = itemsOf(MEM.cat);
      head.innerHTML = '<h2>'+esc(c.name)+'</h2><span class="en">'+esc(c.en)+"</span>";
      sub.textContent = "公開 "+pubCount(c.id)+" 本 ／ 全 "+list.length+" 本";
    }
    if(!list.length){
      cards.innerHTML = '<div class="empty">このカテゴリにはまだコンテンツがありません。</div>';
      return;
    }
    cards.innerHTML = "";
    list.forEach(function(it,idx){
      var pub = it.status==="published";
      var b=document.createElement("button");
      b.className = "card "+(pub?"pub":"draft");
      var catName = MEM.q ? ('<span class="badge">'+esc((catById(it.cat)||{}).name||"")+"</span>") : "";
      b.innerHTML =
        '<span class="candle-mark">'+candle(pub?"hollow":"filled",22)+'</span>'
        +'<span class="row">'+tierBadge(it.tier)+typeBadge(it.type)
        +(pub?"":'<span class="badge draft">準備中</span>')+catName+"</span>"
        +"<h3>"+esc(it.title)+"</h3>"
        +'<span class="meta">'+(it.date?esc(it.date):"—")+"</span>";
      b.addEventListener("click", function(){ openReader(it); });
      if(!REDUCED){ b.classList.add("enter"); b.style.setProperty("--d",(Math.min(idx,12)*0.035)+"s"); }
      cards.appendChild(b);
    });
  }

  function openReader(it){
    var body = $("#readerBody");
    $("#readerTitle").textContent = it.title;
    var meta = '<div class="reader-meta">'+tierBadge(it.tier)+typeBadge(it.type)
      +(it.status==="published"?"":'<span class="badge draft">準備中</span>')
      +'<span class="date">'+(it.date?esc(it.date):"")+"</span></div>";
    var html = meta;
    if(it.status!=="published"){
      html += '<div class="draft-note">この講義は準備中です。<br>公開の順番はカリキュラムに従います。</div>';
    }else if(it.type==="video"){
      var id = ytId(it.youtube);
      if(id){
        html += '<div class="videobox"><iframe src="https://www.youtube-nocookie.com/embed/'+esc(id)
          +'" title="'+esc(it.title)+'" allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture; web-share" allowfullscreen></iframe></div>';
      }else{
        html += '<div class="draft-note">動画URLが未設定です。content.js の youtube 欄に貼ってください。</div>';
      }
      if(it.body) html += '<div class="prose">'+renderBody(it.body)+"</div>";
    }else{
      html += '<div class="prose">'+(it.body?renderBody(it.body):"<p>本文が未設定です。</p>")+"</div>";
    }
    body.innerHTML = html;
    $("#readerBack").classList.add("open");
    $("#reader").classList.add("open");
    document.body.style.overflow="hidden";
    $("#readerClose").focus();
  }
  function closeReader(){
    $("#readerBack").classList.remove("open");
    $("#reader").classList.remove("open");
    document.body.style.overflow="";
    var frame = $("#readerBody iframe");
    if(frame) frame.src = frame.src; /* 動画停止 */
  }

  /* =====================================================================
     ADMIN（投稿コード生成）
     ===================================================================== */
  var AD = { type:"video", tier:"member", status:"published" };

  function initAdmin(){
    /* カテゴリselect */
    var sel = $("#aCat");
    D.CATS.forEach(function(c){
      var o=document.createElement("option");
      o.value=c.id; o.textContent=c.name+"（"+c.group+"）";
      sel.appendChild(o);
    });
    /* セグメント */
    function seg(rootId, key, onchange){
      var root=$(rootId);
      $$("button",root).forEach(function(b){
        b.addEventListener("click", function(){
          $$("button",root).forEach(function(x){x.classList.remove("on");});
          b.classList.add("on");
          AD[key]=b.getAttribute("data-v");
          if(onchange) onchange();
        });
      });
    }
    seg("#segType","type",toggleFields);
    seg("#segTier","tier");
    seg("#segStatus","status");
    /* カテゴリ選択でティア初期値を追従 */
    sel.addEventListener("change", function(){
      var c=catById(sel.value);
      if(c){
        AD.tier=c.tier;
        $$("#segTier button").forEach(function(b){
          b.classList.toggle("on", b.getAttribute("data-v")===c.tier);
        });
      }
    });
    /* 日付初期値 */
    var d=new Date(), z=function(n){return (n<10?"0":"")+n;};
    $("#aDate").value = d.getFullYear()+"-"+z(d.getMonth()+1)+"-"+z(d.getDate());
    toggleFields();
    $("#aGen").addEventListener("click", generate);
    $("#aCopy").addEventListener("click", copyOut);
  }
  function toggleFields(){
    $("#rowYt").style.display   = AD.type==="video" ? "" : "none";
    $("#rowBody").style.display = AD.type==="text"  ? "" : "none";
  }
  function generate(){
    var cat=$("#aCat").value;
    var title=$("#aTitle").value.trim();
    if(!title){
      $("#aOut").textContent="タイトルを入れてください。";
      var ti=$("#aTitle"); ti.classList.remove("shake"); void ti.offsetWidth; ti.classList.add("shake"); ti.focus();
      return;
    }
    var id = cat.slice(0,2)+"-"+Date.now().toString(36);
    var yt = AD.type==="video" ? $("#aYt").value.trim() : "";
    var body = AD.type==="text" ? $("#aBody").value : "";
    var date = $("#aDate").value || "";
    var snippet =
      '  { id:'+JSON.stringify(id)+', cat:'+JSON.stringify(cat)+', title:'+JSON.stringify(title)+',\n'
      +'    type:'+JSON.stringify(AD.type)+', tier:'+JSON.stringify(AD.tier)+', status:'+JSON.stringify(AD.status)+',\n'
      +'    youtube:'+JSON.stringify(yt)+',\n'
      +'    body:'+JSON.stringify(body)+',\n'
      +'    date:'+JSON.stringify(date)+' },';
    $("#aOut").textContent = snippet;
    $("#aCopied").textContent="";
    toast("コードを生成しました。");
  }
  function copyOut(){
    var t=$("#aOut").textContent;
    if(!t || t.indexOf("{")<0) return;
    function done(){
      var btn=$("#aCopy");
      if(!btn.querySelector(".ico-check")) btn.insertAdjacentHTML("afterbegin", ICON_CHECK);
      btn.classList.add("copied-state");
      setTimeout(function(){ btn.classList.remove("copied-state"); }, 1800);
      toast("コードをコピーしました。content.js に貼り付けてください。");
    }
    if(navigator.clipboard && navigator.clipboard.writeText){
      navigator.clipboard.writeText(t).then(done, fallback);
    }else{ fallback(); }
    function fallback(){
      var ta=document.createElement("textarea");
      ta.value=t; document.body.appendChild(ta); ta.select();
      try{ document.execCommand("copy"); done(); }catch(e){}
      document.body.removeChild(ta);
    }
  }

  /* ---------- boot ---------- */
  document.addEventListener("DOMContentLoaded", function(){
    var page = document.body.getAttribute("data-page");
    initMotion();
    if(page==="landing") initLanding();
    if(page==="member")  initMember();
    if(page==="admin")   initAdmin();
  });
})();
