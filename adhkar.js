/* قسم الأذكار الذكي - المرحلتان 2 و3: الواجهة + العداد الذكي */
(function(){
"use strict";
var D=window.ADHKAR_DATA;
if(!D)return;
var IDX={},ALL=[];
D.cats.forEach(function(c){(D.items[c.k]||[]).forEach(function(it){it._cat=c.k;IDX[it.id]=it;ALL.push(it);});});
function catName(k){var c=D.cats.filter(function(x){return x.k===k;})[0];return c?c.n:k;}

/* حالة دائمة داخل ST (تُزامَن مع الحساب تلقائيًا) */
function AK(){if(!ST.ak||typeof ST.ak!=="object")ST.ak={};var a=ST.ak;
 if(!Array.isArray(a.fav))a.fav=[];if(!a.lists||typeof a.lists!=="object")a.lists={};
 if(!a.tgt||typeof a.tgt!=="object")a.tgt={};if(!a.set||typeof a.set!=="object")a.set={vib:true,snd:false};
 return a;}
function tgt(it){var t=AK().tgt[it.id];return(t&&t>0)?t:it.c;}
function cnt(it){return aDay().c[it.id]||0;}
function isDone(it){return cnt(it)>=tgt(it);}
function bump(it,k){var L=aDay(),v=(L.c[it.id]||0)+k;v=Math.max(0,Math.min(tgt(it),v));L.c[it.id]=v;
 var a=AK(),lg=a.log||(a.log={}),td=todayKey(),e=lg[td]||(lg[td]={c:0,d:0});
 save();
 if(k>0)e.c+=k; e.d=0; for(var i=0;i<ALL.length;i++)if(isDone(ALL[i]))e.d++;
 e.cats={}; ['morning','evening','after_prayer','sleep','waking'].forEach(function(ck){var s=catProg(ck);e.cats[ck]=s.d;});
 var ks=Object.keys(lg); if(ks.length>400)ks.sort().slice(0,ks.length-400).forEach(function(x){delete lg[x];});
 save();return v;}
function dayKeyOff(off){var d=new Date();d.setDate(d.getDate()+off);return todayKey(d);}
function akStreak(){var lg=AK().log||{},k=0,off=0;var has=function(x){var e=lg[x];return e&&e.d>0;};
 if(!has(dayKeyOff(0)))off=-1; while(has(dayKeyOff(off))){k++;off--;} return k;}
function norm(s){return String(s||"").replace(/[ً-ْٰـ]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/[^\u0600-\u06FF ]/g," ").replace(/\s+/g," ").trim();}
function vib(ms){try{if(AK().set.vib&&navigator.vibrate)navigator.vibrate(ms);}catch(e){}}
var AC=null;
function beep(){if(!AK().set.snd)return;try{AC=AC||new (window.AudioContext||window.webkitAudioContext)();var o=AC.createOscillator(),g=AC.createGain();o.frequency.value=880;g.gain.setValueAtTime(.06,AC.currentTime);g.gain.exponentialRampToValueAtTime(.0001,AC.currentTime+.07);o.connect(g);g.connect(AC.destination);o.start();o.stop(AC.currentTime+.08);}catch(e){}}
function gradeChip(it){var g=it.g||"قرآن",cls=g==="صحيح"?"s":g==="حسن"?"h":"q";return '<span class="ak-grade '+cls+'">'+g+'</span>';}
function favBtn(it){var on=AK().fav.indexOf(it.id)>=0;return '<button class="ak-fav'+(on?" on":"")+'" data-fav="'+it.id+'" title="مفضلة">'+(on?"★":"☆")+'</button>';}
function bindFav(root){$$(root+" [data-fav]").forEach(function(b){b.onclick=function(ev){ev.stopPropagation();var a=AK(),i=a.fav.indexOf(b.dataset.fav);if(i>=0)a.fav.splice(i,1);else a.fav.push(b.dataset.fav);save();b.classList.toggle("on",i<0);b.textContent=i<0?"★":"☆";};});}
var curAudio=null,curAudioBtn=null;
function stopAudio(){if(curAudio){try{curAudio.pause();}catch(e){}curAudio=null;if(curAudioBtn)curAudioBtn.textContent="▶ استماع";curAudioBtn=null;}}
function playAudio(url,btn){if(curAudio&&curAudio.src===url){stopAudio();return;}stopAudio();var a=new Audio(url);curAudio=a;curAudioBtn=btn;btn.textContent="⏸ إيقاف";a.onended=function(){stopAudio();};a.onerror=function(){stopAudio();toast("تعذر تشغيل الصوت الآن");};a.play().catch(function(){stopAudio();toast("تعذر تشغيل الصوت الآن");});}
/* صوت الأدعية القرآنية من قارئ المستخدم المفضل */
function normQ(s){return String(s||"").replace(/[\u064B-\u065F\u0670\u0640\u06D6-\u06ED]/g,"").replace(/[أإآٱ]/g,"ا").replace(/ة/g,"ه").replace(/\s+/g," ").trim();}
function quranAud(it){if(it._cat!=="quran")return null;
 var m2=String(it.r||"").match(/سُورَةُ\s+(.+?)\s+(\d+)(?:-(\d+))?\s*$/);if(!m2)return null;
 var nm2=normQ(m2[1]),si=-1;
 if(typeof SN!=="undefined"){for(var i=0;i<SN.length;i++){if(normQ(SN[i])===nm2){si=i+1;break;}}}
 if(si<0)return null;
 var rec=(ST.listen&&ST.listen.reciter)||(typeof RECITERS!=="undefined"?RECITERS[0][0]:"Alafasy_128kbps");
 var a1=+m2[2],a2=m2[3]?+m2[3]:a1,urls=[];
 for(var a=a1;a<=a2;a++)urls.push(audURL(rec,si,a));
 return urls;}
var AUDMAP=null;
function audByText(it){if(!AUDMAP){AUDMAP={};D.cats.forEach(function(c){(D.items[c.k]||[]).forEach(function(x){if(x.a)AUDMAP[normQ(x.t)]=x.a;});});}return AUDMAP[normQ(it.t)]||null;}
function itemAudUrls(it){if(it.a)return[it.a];var q=quranAud(it);if(q&&q.length)return q;var t=audByText(it);return t?[t]:[];}
/* تشغيل متتابع + وضع الترديد */
var SEQ=null;
function playItemAudio(it,btn){var urls=itemAudUrls(it);if(!urls.length)return;
 if(curAudio){stopAudio();return;}
 stopAudio();SEQ=null;
 var q=urls.slice();var btn2=btn;
 (function nx(){var u=q.shift();if(!u){stopAudio();return;}
  var a=new Audio(u);curAudio=a;curAudioBtn=btn2;btn2.textContent="⏸ إيقاف";
  a.onended=function(){nx();};a.onerror=function(){stopAudio();toast("تعذر تشغيل الصوت الآن");};
  a.play().catch(function(){stopAudio();toast("تعذر تشغيل الصوت الآن");});})();}
function startSeq(arr,repeat){stopAudio();SEQ={arr:arr,i:0,repeat:!!repeat,lastDur:4000,paused:false};renderSeqBar();playSeq();}
function endSeq(){if(SEQ&&SEQ.pauseTimer){clearTimeout(SEQ.pauseTimer);}SEQ=null;stopAudio();var b=$("#akseqbar");if(b)b.remove();}
function playSeq(){if(!SEQ)return;
 if(SEQ.i>=SEQ.arr.length){endSeq();toast("انتهى التشغيل المتتابع");return;}
 var it=SEQ.arr[SEQ.i],urls=itemAudUrls(it);
 if(!urls.length){SEQ.i++;playSeq();return;}
 renderSeqBar();
 var q=urls.slice();
 (function nx(){if(!SEQ)return;var u=q.shift();
  if(!u){if(!SEQ)return;
   if(SEQ.repeat){renderSeqBar(true);SEQ.pauseTimer=setTimeout(function(){if(!SEQ)return;SEQ.i++;playSeq();},Math.min(30000,SEQ.lastDur));}
   else{SEQ.i++;playSeq();}return;}
  var a=new Audio(u);curAudio=a;
  a.onloadedmetadata=function(){if(SEQ&&a.duration&&isFinite(a.duration))SEQ.lastDur=a.duration*1000+500;};
  a.onended=function(){nx();};a.onerror=function(){nx();};
  a.play().catch(function(){nx();});})();}
function renderSeqBar(pausing){if(!SEQ)return;var b=$("#akseqbar");
 if(!b){b=document.createElement("div");b.id="akseqbar";b.className="ak-seqbar";document.body.appendChild(b);}
 var it=SEQ.arr[Math.min(SEQ.i,SEQ.arr.length-1)];
 b.innerHTML='<div class="inf"><b>'+(pausing?"ردّدها الآن…":"يُشغَّل الآن")+'</b><span>'+esc(it?(it.t.length>60?it.t.slice(0,60)+"…":it.t):"")+'</span></div>'
 +'<div class="ops"><button id="akseqnext" title="تخطي">⏭</button><button id="akseqstop" title="إيقاف">✕</button></div>';
 $("#akseqnext").onclick=function(){if(!SEQ)return;if(SEQ.pauseTimer)clearTimeout(SEQ.pauseTimer);stopAudio();SEQ.i++;playSeq();};
 $("#akseqstop").onclick=function(){endSeq();};}

/* ====== مشاركة ====== */
function shareTextOf(it){var s=it.t;if(it.f)s+="\n\nالفضل: "+it.f;s+="\n["+(it.g||"قرآن الكريم")+" - "+it.r+"]";return s;}
function copyIt(it){var s=shareTextOf(it);function ok(){toast("تم النسخ");}
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(s).then(ok,function(){fallback();});}else fallback();
 function fallback(){var ta=document.createElement("textarea");ta.value=s;document.body.appendChild(ta);ta.select();try{document.execCommand("copy");ok();}catch(e){}ta.remove();}}
function shareIt(it){var s=shareTextOf(it);if(navigator.share){navigator.share({text:s}).catch(function(){});}else copyIt(it);}
function shareImg(it){
 var W=1080,H=1080,cv=document.createElement("canvas");cv.width=W;cv.height=H;var x=cv.getContext("2d");
 x.fillStyle="#102b27";x.fillRect(0,0,W,H);
 x.strokeStyle="#d9b45f";x.lineWidth=3;x.strokeRect(36,36,W-72,H-72);
 function wrap(t,maxW,font){x.font=font;var words=String(t).split(/\s+/),lines=[],cur="";
  words.forEach(function(w){var test=cur?cur+" "+w:w;if(x.measureText(test).width>maxW&&cur){lines.push(cur);cur=w;}else cur=test;});
  if(cur)lines.push(cur);return lines;}
 var y;
 x.direction="rtl";x.textAlign="center";x.fillStyle="#d9b45f";
 var font='"Amiri Quran","Traditional Arabic",serif';
 var size=it.t.length>260?44:it.t.length>140?52:60;
 var lines=wrap(it.t,W-200,size+'px '+font);
 var lineH=size*1.9,blockH=lines.length*lineH;
 var srcN=Math.min(4,Math.ceil((it.r||'').length/55)+1);y=(H-blockH)/2+(it.f?-40:0)-(srcN-1)*14;
 x.fillStyle="#f3ecd8";
 lines.forEach(function(l){x.fillText(l,W/2,y);y+=lineH;});
 if(it.f){x.fillStyle="#d9b45f";var fl=wrap("الفضل: "+it.f,W-260,'30px "Cairo",sans-serif');y+=26;fl.forEach(function(l){x.fillText(l,W/2,y);y+=50;});}
 x.fillStyle="#d9b45f";var srcT=(it.g||"القرآن الكريم")+" - "+it.r,sl=wrap(srcT,W-200,'600 27px "Cairo",sans-serif');if(sl.length>4){sl=sl.slice(0,4);sl[3]=sl[3].replace(/\s+\S*$/,"")+"…";}
 x.font='600 27px "Cairo",sans-serif';var sy=H-110-(sl.length-1)*40;sl.forEach(function(l){x.fillText(l,W/2,sy);sy+=40;});
 x.fillStyle="rgba(243,236,216,.7)";x.font='600 26px "Cairo",sans-serif';x.fillText("وِرْد - رفيقك اليومي",W/2,H-64);
 cv.toBlob(function(b){if(!b){toast("تعذر إنشاء الصورة");return;}
  var f=new File([b],"dhikr.png",{type:"image/png"});
  if(navigator.canShare&&navigator.canShare({files:[f]})){navigator.share({files:[f]}).catch(function(){});}
  else{var u=URL.createObjectURL(b),a=document.createElement("a");a.href=u;a.download="dhikr.png";a.click();setTimeout(function(){URL.revokeObjectURL(u);},4000);toast("تم تنزيل الصورة");}
 },"image/png");}

/* ====== عناصر مشتركة ====== */
function dkCard(it,opts){opts=opts||{};var c=Math.min(cnt(it),tgt(it)),done=isDone(it);
 var h='<div class="ak-dk'+(done?" done":"")+'" data-card="'+it.id+'"><div class="top"><div class="txt" data-open="'+it.id+'">'+esc(it.t)+'</div>'
 +'<div style="display:flex;flex-direction:column;align-items:flex-end;gap:6px">'+favBtn(it)+gradeChip(it)+'</div></div>'
 +'<div class="ctl"><span class="ak-cnt">'+n(c)+' / '+n(tgt(it))+'</span>'
 +(done?'<span style="color:var(--ok);font-weight:800;font-size:13.5px">تم ✓</span>'
   :'<button class="ak-chip main" data-bump="'+it.id+'" data-k="1">ذكرتُها</button>'
   +(tgt(it)>3?'<button class="ak-chip" data-bump="'+it.id+'" data-k="10">+١٠</button>':""))
 +(c>0?'<button class="ak-chip" data-undo="'+it.id+'" title="تراجع">−</button>':"")
 +'<button class="ak-chip" data-focus="'+it.id+'" title="وضع التركيز">⛶</button>'
 +'<button class="ak-chip" data-vt="'+it.id+'" title="قولها بصوتك">🎤</button>'
 +'</div></div>';
 return h;}
function bindCards(root){$$(root+" [data-open]").forEach(function(el){el.onclick=function(){location.hash="#/adhkar/i/"+el.dataset.open;};});
 $$(root+" [data-bump]").forEach(function(b){b.onclick=function(){var it=IDX[b.dataset.bump];if(!it)return;var v=bump(it,+b.dataset.k);vib(12);beep();if(v>=tgt(it))toast("تقبّل الله");refreshCard(b,it);};});
 $$(root+" [data-undo]").forEach(function(b){b.onclick=function(){var it=IDX[b.dataset.undo];if(!it)return;bump(it,-1);refreshCard(b,it);};});
 $$(root+" [data-focus]").forEach(function(b){b.onclick=function(){openFocus(IDX[b.dataset.focus]);};});
 $$(root+" [data-vt]").forEach(function(b){b.onclick=function(){openVT(IDX[b.dataset.vt]);};});
 bindFav(root);}
function refreshCard(el,it){var card=el.closest("[data-card]");if(!card)return;var tmp=document.createElement("div");tmp.innerHTML=dkCard(it);var nw=tmp.firstChild;card.parentNode.replaceChild(nw,card);bindCardsOne(nw);}
function bindCardsOne(nw){nw.querySelectorAll("[data-open]").forEach(function(el){el.onclick=function(){location.hash="#/adhkar/i/"+el.dataset.open;};});
 nw.querySelectorAll("[data-bump]").forEach(function(b){b.onclick=function(){var it=IDX[b.dataset.bump];if(!it)return;var v=bump(it,+b.dataset.k);vib(12);beep();if(v>=tgt(it))toast("تقبّل الله");refreshCard(b,it);};});
 nw.querySelectorAll("[data-undo]").forEach(function(b){b.onclick=function(){var it=IDX[b.dataset.undo];if(!it)return;bump(it,-1);refreshCard(b,it);};});
 nw.querySelectorAll("[data-focus]").forEach(function(b){b.onclick=function(){openFocus(IDX[b.dataset.focus]);};});
 nw.querySelectorAll("[data-vt]").forEach(function(b){b.onclick=function(){openVT(IDX[b.dataset.vt]);};});
 nw.querySelectorAll("[data-fav]").forEach(function(b){b.onclick=function(ev){ev.stopPropagation();var a=AK(),i=a.fav.indexOf(b.dataset.fav);if(i>=0)a.fav.splice(i,1);else a.fav.push(b.dataset.fav);save();b.classList.toggle("on",i<0);b.textContent=i<0?"★":"☆";};});}

/* ====== الرئيسية ====== */
function pageHome(q){AK();
 var items=ALL,tot=0,dn=0;
 items.forEach(function(it){tot++;if(isDone(it))dn++;});
 var pct=tot?Math.round(dn/tot*100):0;
 var hr=new Date().getHours(),wirdKey=hr>=4&&hr<12?"morning":hr<16?"after_prayer":hr>=16?"evening":"sleep";
 var html='<h1>الأذكار</h1>'
 +'<div class="card"><div class="row sp"><h2 style="margin:0">إنجاز اليوم</h2><span class="pill gold">'+n(dn)+' / '+n(tot)+'</span></div>'
 +'<div class="bar" style="margin-top:10px"><i style="width:'+pct+'%"></i></div>'
 +'<p class="muted" style="margin:8px 0 0">العدّادات تتصفّر تلقائيًا مع بداية كل يوم جديد.</p></div>'
 +'<div class="ak-search"><input id="akq" type="search" placeholder="ابحث في الأذكار والأدعية..." value="'+esc(q||"")+'"></div>'
 +'<div id="akres"></div>'
 +'<a class="card" style="display:block;text-decoration:none;color:inherit" href="#/adhkar/dash"><div class="row sp"><h2 style="margin:0">🕌 لوحة عباداتي اليومية</h2><span class="pill">'+(akStreak()>0?'سلسلة: '+n(akStreak())+' يوم':'ابدأ')+' ←</span></div><p class="muted" style="margin:6px 0 0">كل أوراد اليوم في مكان واحد، وتتحدث فور إنجاز أي ذكر.</p></a>'
 +'<a class="card" style="display:block;text-decoration:none;color:inherit" href="#/adhkar/'+wirdKey+'"><div class="row sp"><h2 style="margin:0">وردك الآن: '+catName(wirdKey)+'</h2><span class="pill">ابدأ ←</span></div></a>'
 +'<div class="ak-grid">'
 +'<a class="ak-cat" href="#/adhkar/gen"><h3>🧭 مولّد الورد الذكي</h3><p class="d">كوّن وردك اليومي حسب وقتك</p></a>'
 +'<a class="ak-cat" href="#/adhkar/occ"><h3>🌿 أذكار حسب المناسبة</h3><p class="d">ذكر مناسب لكل موقف</p></a>'
 +'<a class="ak-cat" href="#/adhkar/rem"><h3>⏰ التذكيرات</h3><p class="d">مواعيد أورادك اليومية</p></a>'
 +'<a class="ak-cat" href="#/adhkar/grp"><h3>🤲 الذكر الجماعي</h3><p class="d">ذكر واحد وهدف واحد مع من تحب</p></a>'
 +'</div>'
 +'<div class="ak-grid">'+D.cats.map(function(c){var arr=D.items[c.k]||[],d2=0;arr.forEach(function(it){if(isDone(it))d2++;});
   var p2=arr.length?Math.round(d2/arr.length*100):0;
   return '<a class="ak-cat" href="#/adhkar/'+c.k+'"><h3>'+esc(c.n)+'</h3>'+(c.d?'<p class="d">'+esc(c.d)+'</p>':'<p class="d"></p>')
   +'<div class="meta"><span>'+n(arr.length)+' ذكرًا</span><span>'+n(d2)+' ✓</span></div><div class="bar"><i style="width:'+p2+'%"></i></div></a>';}).join("")+'</div>'
 +'<div class="card"><div class="row sp"><h2 style="margin:0">المفضلة والقوائم</h2></div>'
 +'<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:10px"><a class="ak-icbtn" href="#/adhkar/fav">★ المفضلة ('+n(AK().fav.length)+')</a>'
 +Object.keys(AK().lists).map(function(nm){return '<a class="ak-icbtn" href="#/adhkar/list/'+encodeURIComponent(nm)+'">▤ '+esc(nm)+'</a>';}).join("")
 +'<button class="ak-icbtn" id="aknewlist">+ قائمة جديدة</button></div></div>';
 view.innerHTML=html;
 $("#aknewlist").onclick=function(){var nm=prompt("اسم القائمة الجديدة:");if(!nm)return;nm=nm.trim();if(!nm)return;var a=AK();if(!a.lists[nm])a.lists[nm]=[];save();pageHome();};
 var inp=$("#akq"),t=null;
 inp.addEventListener("input",function(){clearTimeout(t);t=setTimeout(function(){runSearch(inp.value);},160);});
 if(q)runSearch(q);
}
var AK_STOP={"ايه":1,"سوره":1,"دعاء":1,"ذكر":1,"حديث":1,"قول":1};
var AK_ALIAS={"s7":"سيد الاستغفار","m7":"سيد الاستغفار","s3":"المعوذات المعوذتين سوره الاخلاص قل هو الله","m3":"المعوذات المعوذتين سوره الاخلاص قل هو الله","p9":"المعوذات المعوذتين سوره الاخلاص قل هو الله","n5":"المعوذات المعوذتين سوره الاخلاص قل هو الله","s2":"ايه الكرسي","m2":"ايه الكرسي","p10":"ايه الكرسي","n6":"ايه الكرسي"};
function akMatch(it,toks){var hay=norm(it.t)+" "+norm(it.m||"")+" "+norm(it.h||"")+" "+norm(catName(it._cat))+" "+norm(AK_ALIAS[it.id]||"");
 return toks.every(function(t){if(hay.indexOf(t)>=0)return true;if(t.indexOf("ال")===0&&t.length>3&&hay.indexOf(t.slice(2))>=0)return true;return false;});}
var AK_INTENT=[
 [["حزن","حزين","هم","غم","قلق","ضيق","كرب","اكتئاب","تعب"],["distress"]],
 [["خوف","خايف","فزع","رعب","وساوس"],["distress","ruqyah"]],
 [["نوم","انام","ارق","كابوس","حلم","اسهر"],["sleep","waking"]],
 [["سفر","مسافر","طياره","سياره","ركوب"],["travel"]],
 [["اكل","طعام","اكله","شرب","عشاء","غداء","فطور"],["food"]],
 [["مرض","مريض","وجع","الم","شفاء","حمي","صداع"],["ruqyah","distress"]],
 [["حسد","عين","سحر","رقيه"],["ruqyah"]],
 [["استغفار","ذنب","ذنوب","توبه","معصيه"],["istighfar"]],
 [["صلاه","سلام","صلاتي","التشهد"],["prayer","after_prayer","salawat"]],
 [["مسجد","المسجد"],["masjid"]],
 [["بيت","منزل","دخول","خروج"],["home"]],
 [["وضوء","طهاره","ماء"],["wudu"]],
 [["رزق","مال","دين","قرض","فقر","كسب"],["distress","misc"]],
 [["غضب","غاضب","عصبيه"],["misc"]],
 [["صباح","الصباح","اصبح"],["morning"]],
 [["مساء","المساء","امسي"],["evening"]]
];
function intentCats(toks){var out=[];toks.forEach(function(t){AK_INTENT.forEach(function(g){if(g[0].indexOf(t)>=0||(t.indexOf("ال")===0&&g[0].indexOf(t.slice(2))>=0))g[1].forEach(function(c){if(out.indexOf(c)<0)out.push(c);});});});return out;}
function runSearch(q){var box=$("#akres");if(!box)return;q=norm(q);
 if(!q||q.length<2){box.innerHTML="";return;}
 var toks=q.split(" ").filter(function(t){return t&&!AK_STOP[t];});
 if(!toks.length){box.innerHTML="";return;}
 var res=ALL.filter(function(it){return akMatch(it,toks);}).slice(0,30);
 var ic=intentCats(toks),sug=[];
 if(ic.length){var seen={};res.forEach(function(it){seen[it.id]=1;});ic.forEach(function(ck){(D.items[ck]||[]).forEach(function(it){if(!seen[it.id]&&sug.length<12){seen[it.id]=1;sug.push(it);}});});}
 box.innerHTML='<div class="card ak-sres"><h2 style="margin:0 0 10px">نتائج البحث ('+n(res.length)+')</h2>'
 +(res.length?res.map(function(it){return dkCard(it);}).join(""):'<p class="ak-empty">لا نتائج مطابقة حرفيًا.</p>')+'</div>'
 +(sug.length?'<div class="card ak-sres"><h2 style="margin:0 0 4px">أقسام قريبة من معنى بحثك</h2><p class="muted" style="margin:0 0 10px;font-size:13px">اقتراحات من الأقسام المرتبطة بما كتبت، وهي نصوص موثقة كغيرها.</p>'+sug.map(function(it){return dkCard(it);}).join("")+'</div>':"");
 $$("#akres [data-card]").forEach(function(c){bindCardsOne(c);});}

/* ====== صفحة قسم ====== */
var catMode={};
function pageCat(k){AK();var arr=D.items[k]||[];var mode=catMode[k]||"cards";
 if(mode==="list"){pageCatList(k);return;}
 var d2=0;arr.forEach(function(it){if(isDone(it))d2++;});
 var pct=arr.length?Math.round(d2/arr.length*100):0;
 var firstUndone=arr.filter(function(it){return !isDone(it);})[0];
 var html='<button class="ak-back" id="akback">← كل الأقسام</button><h1>'+esc(catName(k))+'</h1>'
 +'<div class="card"><div class="row sp"><h2 style="margin:0">'+n(d2)+' / '+n(arr.length)+'</h2><span class="pill'+(d2===arr.length&&arr.length?" gold":"")+'">'+pct+'%</span></div>'
 +'<div class="bar" style="margin-top:10px"><i style="width:'+pct+'%"></i></div>'
 +'<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:12px">'
 +(firstUndone?'<button class="ak-chip main" id="akfocus">⛶ وضع التركيز (إتمام القسم)</button>':"")
 +'<button class="ak-chip" id="akplayall">▶ استماع متتابع</button>'
 +'<button class="ak-chip" id="akplayrep">🔁 استماع وترديد</button>'
 +'<button class="ak-chip" id="aklist">☰ كل الأذكار</button>'
 +'<button class="ak-chip" id="akrst">تصفير عدّادات القسم</button></div>'
 +(d2===arr.length&&arr.length?'<p class="muted" style="margin:10px 0 0">ما شاء الله، أتممتَ '+esc(catName(k))+' اليوم ✓</p>':"")
 +'</div>'
 +'<div id="akreadbox"></div>';
 view.innerHTML=html;
 $("#akback").onclick=function(){location.hash="#/adhkar";};
 var fb=$("#akfocus");if(fb)fb.onclick=function(){openFocus(firstUndone);};
 var pa=$("#akplayall");if(pa)pa.onclick=function(){startSeq(arr.filter(function(it){return itemAudUrls(it).length;}),false);};
 var pr=$("#akplayrep");if(pr)pr.onclick=function(){startSeq(arr.filter(function(it){return itemAudUrls(it).length;}),true);};
 $("#aklist").onclick=function(){catMode[k]="list";pageCat(k);};
 $("#akrst").onclick=function(){var L=aDay();arr.forEach(function(it){delete L.c[it.id];});save();pageCat(k);};
 var startIdx=0;
 if(firstUndone){var dk=akDeck(k);for(var j=0;j<dk.length;j++){if(dk[j].it===firstUndone){startIdx=j;break;}}}
 if(catMode[k+"_i"]!=null)startIdx=catMode[k+"_i"];
 renderReadCard(k,startIdx,false);}

function akSlides(it){var parts=(it.t||"").split(/\r?\n+/).map(function(x){return x.trim();}).filter(Boolean);
 if(parts.length<2)return [it.t];
 var out=[];
 for(var i=0;i<parts.length;i++){var p=parts[i];
  if(p.length<60&&/^(بِسْمِ|أَعُوذُ|أعوذ|بسم)/.test(p)&&i+1<parts.length){parts[i+1]=p+"\n"+parts[i+1];continue;}
  out.push(p);}
 return out;}

function akDeck(k){var arr=D.items[k]||[];var deck=[];
 arr.forEach(function(it,ai){var sl=akSlides(it);
  sl.forEach(function(part,si){deck.push({it:it,ai:ai,part:part,si:si,sn:sl.length});});});
 return deck;}

function renderReadCard(k,idx,anim){var deck=akDeck(k);if(!deck.length)return;
 idx=Math.max(0,Math.min(deck.length-1,idx));catMode[k+"_i"]=idx;
 var sl=deck[idx],it=sl.it,c=Math.min(cnt(it),tgt(it)),done=isDone(it);
 var pct=tgt(it)?Math.min(100,Math.round(c/tgt(it)*100)):0;
 var box=$("#akreadbox");if(!box)return;
 var lastSlide=sl.si===sl.sn-1;
 var center;
 if(!lastSlide){center='<button class="ak-chip main" id="akcont" style="padding:14px 26px;font-size:15px">متابعة ‹</button>';}
 else{center='<button class="ak-big'+(done?" done":"")+'" id="akbig" style="--p:'+pct+'%"><span class="in"><span class="n">'+(done?"✓":n(c))+'</span><span class="t">'+n(c)+' / '+n(tgt(it))+'</span></span></button>';}
 var h='<div class="ak-read'+(anim?" anim-in":"")+'" style="position:relative">'
 +'<div class="ak-read-top"><div class="side">'+favBtn(it)+gradeChip(it)+'</div>'
 +'<div class="side">'+(sl.sn>1?'<span class="pill" style="font-size:11.5px">جزء '+n(sl.si+1)+' من '+n(sl.sn)+'</span>':"")
 +(it.h?'<span class="muted" style="font-size:12px;margin-inline-start:6px">'+esc(it.h)+'</span>':"")
 +'</div></div>'
 +'<div class="rtxt" data-open="'+it.id+'">'+esc(sl.part)+'</div>'
 +'<div class="rmeta"><a href="#/adhkar/i/'+it.id+'" style="color:var(--g8)">المعنى والمصدر ←</a><span class="muted" style="font-size:12px"> · '+n(idx+1)+' / '+n(deck.length)+'</span></div>'
 +'<div class="ak-read-ctl">'
 +'<button class="ak-nav" id="akprev"'+(idx===0?" disabled":"")+'>‹ السابق</button>'
 +center
 +'<button class="ak-nav" id="aknext"'+(idx===deck.length-1?" disabled":"")+'>التالي ›</button>'
 +'</div>'
 +'<div class="ak-read-sub">'
 +(lastSlide&&c>0?'<button class="ak-chip" id="akrundo">− تراجع</button>':"")
 +(lastSlide&&tgt(it)>3&&!done?'<button class="ak-chip" id="akr10">+١٠</button>':"")
 +'<button class="ak-chip" id="akrfoc" title="وضع التركيز">⛶ تركيز</button>'
 +'<button class="ak-chip" id="akrvt" title="قول الذكر بصوتك">🎤 قولها بصوتك</button>'
 +'</div></div>';
 box.innerHTML=h;
 var card=box.firstChild;
 card.querySelector(".rtxt").onclick=function(){location.hash="#/adhkar/i/"+it.id;};
 bindFav("#akreadbox");
 var pv=$("#akprev");if(pv)pv.onclick=function(){if(idx>0)renderReadCard(k,idx-1,true);};
 var nx=$("#aknext");if(nx)nx.onclick=function(){if(idx<deck.length-1)renderReadCard(k,idx+1,true);};
 var ct=$("#akcont");if(ct)ct.onclick=function(){renderReadCard(k,idx+1,true);};
 var big=$("#akbig");
 if(big)big.onclick=function(){if(isDone(it))return;
  var v=bump(it,1);vib(12);beep();
  if(v>=tgt(it)){
   var f=document.createElement("div");f.className="ak-done-flash";f.textContent="تقبّل الله ✓";card.appendChild(f);
   setTimeout(function(){
    var deck2=akDeck(k);
    var nxt=-1;for(var j=idx+1;j<deck2.length;j++){if(!isDone(deck2[j].it)){nxt=j;break;}}
    if(nxt<0){for(var j2=0;j2<idx;j2++){if(!isDone(deck2[j2].it)){nxt=j2;break;}}}
    if(nxt>=0){card.classList.add("anim-out");setTimeout(function(){
     if(/^#\/adhkar\//.test(location.hash)){pageCatHeaderRefresh(k);renderReadCard(k,nxt,true);}},220);}
    else{pageCat(k);}
   },750);
  } else {renderReadCard(k,idx,false);pageCatHeaderRefresh(k);}};
 var ru=$("#akrundo");if(ru)ru.onclick=function(){bump(it,-1);renderReadCard(k,idx,false);pageCatHeaderRefresh(k);};
 var r10=$("#akr10");if(r10)r10.onclick=function(){var v=bump(it,10);vib(12);beep();if(v>=tgt(it)){if(big)big.click();}else{renderReadCard(k,idx,false);}pageCatHeaderRefresh(k);};
 var rf=$("#akrfoc");if(rf)rf.onclick=function(){openFocus(it);};
 var rv=$("#akrvt");if(rv)rv.onclick=function(){openVT(it);};}

function pageCatHeaderRefresh(k){var arr=D.items[k]||[];var d2=0;arr.forEach(function(it){if(isDone(it))d2++;});
 var pct=arr.length?Math.round(d2/arr.length*100):0;
 var card=view.querySelector(".card");if(!card)return;
 var h2=card.querySelector("h2");if(h2)h2.textContent=n(d2)+" / "+n(arr.length);
 var pill=card.querySelector(".pill");if(pill){pill.textContent=pct+"%";pill.classList.toggle("gold",d2===arr.length&&arr.length>0);}
 var bar=card.querySelector(".bar i");if(bar)bar.style.width=pct+"%";}

function pageCatList(k){AK();var arr=D.items[k]||[];var d2=0;arr.forEach(function(it){if(isDone(it))d2++;});
 var pct=arr.length?Math.round(d2/arr.length*100):0;
 var firstUndone=arr.filter(function(it){return !isDone(it);})[0];
 var html='<button class="ak-back" id="akback">← كل الأقسام</button><h1>'+esc(catName(k))+'</h1>'
 +'<div class="card"><div class="row sp"><h2 style="margin:0">'+n(d2)+' / '+n(arr.length)+'</h2><span class="pill'+(d2===arr.length&&arr.length?" gold":"")+'">'+pct+'%</span></div>'
 +'<div class="bar" style="margin-top:10px"><i style="width:'+pct+'%"></i></div>'
 +'<div class="row" style="gap:8px;flex-wrap:wrap;margin-top:12px">'
 +(firstUndone?'<button class="ak-chip main" id="akfocus">⛶ وضع التركيز (إتمام القسم)</button>':"")
 +'<button class="ak-chip" id="akplayall">▶ استماع متتابع</button>'
 +'<button class="ak-chip" id="akplayrep">🔁 استماع وترديد</button>'
 +'<button class="ak-chip" id="akcards">▦ وضع البطاقات</button>'
 +'<button class="ak-chip" id="akrst">تصفير عدّادات القسم</button></div>'
 +(d2===arr.length&&arr.length?'<p class="muted" style="margin:10px 0 0">ما شاء الله، أتممتَ '+esc(catName(k))+' اليوم ✓</p>':"")
 +'</div>'
 +arr.map(function(it){return dkCard(it);}).join("");
 view.innerHTML=html;
 $("#akback").onclick=function(){location.hash="#/adhkar";};
 var fb=$("#akfocus");if(fb)fb.onclick=function(){openFocus(firstUndone);};
 var pa=$("#akplayall");if(pa)pa.onclick=function(){startSeq(arr.filter(function(it){return itemAudUrls(it).length;}),false);};
 var pr=$("#akplayrep");if(pr)pr.onclick=function(){startSeq(arr.filter(function(it){return itemAudUrls(it).length;}),true);};
 $("#akcards").onclick=function(){catMode[k]="cards";pageCat(k);};
 $("#akrst").onclick=function(){var L=aDay();arr.forEach(function(it){delete L.c[it.id];});save();pageCat(k);};
 $$("#app [data-card]").forEach(function(c){bindCardsOne(c);});}

/* ====== صفحة الذكر ====== */
function pageItem(it){AK();var c=Math.min(cnt(it),tgt(it)),done=isDone(it);
 var html='<button class="ak-back" id="akback">← '+esc(catName(it._cat))+'</button>'
 +'<div class="card"><div class="row sp"><h2 style="margin:0;font-size:16px">'+esc(it.h||catName(it._cat))+'</h2><div style="display:flex;gap:6px;align-items:center">'+gradeChip(it)+favBtn(it)+'</div></div>'
 +'<p class="ak-page-txt">'+esc(it.t)+'</p>'
 +(it.m?'<div class="ak-box ak-mean"><div class="t">المعنى</div>'+esc(it.m)+'</div>':"")
 +(it.f?'<div class="ak-box ak-fadl"><div class="t">الفضل (من نص المصدر)</div>'+esc(it.f)+'</div>':"")
 +'<div class="ak-box ak-mean"><div class="t">التخريج</div><span class="ak-src">'+(it.g?'<b>'+it.g+'</b> - ':"")+esc(it.r)
 +(it.l?' — <a href="'+esc(it.l)+'" target="_blank" rel="noopener">المصدر ↗</a>':"")+'</span></div>'
 +'<div class="ctl" style="display:flex;gap:8px;align-items:center;margin-top:16px;flex-wrap:wrap">'
 +'<span class="ak-cnt" style="font-size:16px">'+n(c)+' / '+n(tgt(it))+'</span>'
 +(done?'<span style="color:var(--ok);font-weight:800">تم ✓</span>'
  :'<button class="ak-chip main" id="akb1">ذكرتُها</button>')
 +(c>0?'<button class="ak-chip" id="aku1">− تراجع</button>':"")
 +'<button class="ak-chip" id="akfoc">⛶ وضع التركيز</button>'
 +'</div>'
 +'<div class="row" style="gap:8px;align-items:center;margin-top:10px;flex-wrap:wrap"><span class="muted" style="font-size:13px">الهدف:</span>'
 +'<button class="ak-chip" id="akt-">−</button><b>'+n(tgt(it))+'</b><button class="ak-chip" id="akt+">+</button></div>'
 +'<div class="ak-actions">'
 +(itemAudUrls(it).length?'<button class="ak-icbtn" id="akaud">▶ استماع</button>':"")
 +'<button class="ak-icbtn" id="akvt">🎤 قولها بصوتك</button>'
 +'<button class="ak-icbtn" id="akcopy">⧉ نسخ</button>'
 +'<button class="ak-icbtn" id="akshare">↗ مشاركة</button>'
 +'<button class="ak-icbtn" id="akimg">▦ مشاركة كصورة</button>'
 +'<button class="ak-icbtn" id="aklists">▤ القوائم</button>'
 +'</div><div class="ak-lists-panel" id="aklp" style="display:none"></div></div>';
 view.innerHTML=html;
 $("#akback").onclick=function(){location.hash="#/adhkar/"+it._cat;};
 bindFav("#app");
 var b1=$("#akb1");if(b1)b1.onclick=function(){var v=bump(it,1);vib(12);beep();if(v>=tgt(it))toast("تقبّل الله");pageItem(it);};
 var u1=$("#aku1");if(u1)u1.onclick=function(){bump(it,-1);pageItem(it);};
 $("#akfoc").onclick=function(){openFocus(it);};
 $("#akt-").onclick=function(){var a=AK(),t2=tgt(it);if(t2>1){a.tgt[it.id]=t2-1;save();pageItem(it);}};
 document.getElementById("akt+").onclick=function(){var a=AK(),t2=tgt(it);if(t2<999){a.tgt[it.id]=t2+1;save();pageItem(it);}};
 var ab=$("#akaud");if(ab)ab.onclick=function(){playItemAudio(it,ab);};
 $("#akvt").onclick=function(){openVT(it);};
 $("#akcopy").onclick=function(){copyIt(it);};
 $("#akshare").onclick=function(){shareIt(it);};
 $("#akimg").onclick=function(){shareImg(it);};
 $("#aklists").onclick=function(){var p=$("#aklp");if(p.style.display!=="none"){p.style.display="none";return;}
  var a=AK(),names=Object.keys(a.lists);
  p.innerHTML='<b style="font-size:13px">قوائمي</b>'
  +(names.length?names.map(function(nm){var on=a.lists[nm].indexOf(it.id)>=0;return '<label><input type="checkbox" data-ls="'+esc(nm)+'"'+(on?" checked":"")+'> '+esc(nm)+'</label>';}).join(""):'<p class="muted" style="margin:6px 0">لا قوائم بعد.</p>')
  +'<div class="row" style="gap:6px;margin-top:6px"><input type="text" id="akln" placeholder="قائمة جديدة..."><button class="ak-chip" id="akla">إضافة</button></div>';
  p.style.display="block";
  $$("#aklp [data-ls]").forEach(function(cb){cb.onchange=function(){var a2=AK(),nm2=cb.dataset.ls,arr=a2.lists[nm2],i=arr.indexOf(it.id);if(cb.checked&&i<0)arr.push(it.id);if(!cb.checked&&i>=0)arr.splice(i,1);save();};});
  $("#akla").onclick=function(){var nm3=$("#akln").value.trim();if(!nm3)return;var a3=AK();if(!a3.lists[nm3])a3.lists[nm3]=[];if(a3.lists[nm3].indexOf(it.id)<0)a3.lists[nm3].push(it.id);save();$("#aklists").click();$("#aklists").click();};
 };}

/* ====== تقويم المحافظة والإحصاءات والأهداف ====== */
function akGoal(){var g=AK().goal||{};return (g.daily&&g.daily>0)?g.daily:10;}
function pageCal(){AK();
 var now=new Date(),Y=now.getFullYear(),Mo=now.getMonth();
 var q=(location.hash.match(/cal\/(\d{4})-(\d{2})/)||[]);if(q[1]){Y=+q[1];Mo=+q[2]-1;}
 var first=new Date(Y,Mo,1),ndays=new Date(Y,Mo+1,0).getDate();
 var startCol=(first.getDay()+6)%7; /* الأحد=0 */
 var lg=AK().log||{},goal=akGoal(),td=todayKey();
 var cells='',i;
 var wd=['أحد','اثنين','ثلاثاء','أربعاء','خميس','جمعة','سبت'];
 for(i=0;i<startCol;i++)cells+='<div></div>';
 var monthDone=0,monthAct=0,monthCnt=0;
 for(i=1;i<=ndays;i++){var k=Y+'-'+String(Mo+1).padStart(2,'0')+'-'+String(i).padStart(2,'0');
  var e=lg[k],d=e?e.d:0,cls='',st='';
  if(k>td)cls='future';
  else if(d>=goal){cls='full';}
  else if(d>0){cls='part';}
  if(k===td)cls+=' today';
  if(e&&k<=td){monthCnt+=e.c||0;if(d>0){monthAct++;monthDone+=d;}}
  cells+='<button class="ak-day '+cls+'" data-day="'+k+'">'+n(i)+(d>0?'<i>'+n(d)+'</i>':'')+'</button>';}
 var prevM=new Date(Y,Mo-1,1),nextM=new Date(Y,Mo+1,1);
 var fm=function(x){return x.getFullYear()+'-'+String(x.getMonth()+1).padStart(2,'0');};
 /* منحنى 30 يومًا */
 var pts='',max=1,arr=[];
 for(i=-29;i<=0;i++){var k2=dayKeyOff(i),e2=lg[k2],v=e2?e2.d:0;arr.push(v);if(v>max)max=v;}
 for(i=0;i<30;i++){var h=arr[i]/max*46;pts+='<rect x="'+(i*10)+'" y="'+(48-h)+'" width="7" height="'+Math.max(1,h)+'" rx="2" fill="'+(arr[i]>=goal&&goal>0?'#d9b45f':arr[i]>0?'var(--g8)':'#e4ddc9')+'"/>';}
 var weekD=0,weekC=0;for(i=-6;i<=0;i++){var e3=lg[dayKeyOff(i)];if(e3){weekD+=e3.d;weekC+=e3.c||0;}}
 var html='<button class="ak-back" id="akback">← الأذكار</button><h1>تقويم المحافظة</h1>'
 +'<div class="card"><div class="row sp"><button class="ak-chip" id="akprev">→ السابق</button><h2 style="margin:0">'+first.toLocaleDateString('ar-EG',{month:'long',year:'numeric'})+'</h2><button class="ak-chip" id="aknext">التالي ←</button></div>'
 +'<div class="ak-cal">'+wd.map(function(w){return '<b>'+w+'</b>';}).join('')+cells+'</div>'
 +'<div class="row" style="gap:12px;margin-top:10px;flex-wrap:wrap;font-size:12.5px"><span><i class="ak-dot full"></i> مكتمل (بلغ الهدف)</span><span><i class="ak-dot part"></i> جزئي</span><span><i class="ak-dot none"></i> لم يبدأ</span></div></div>'
 +'<div class="card"><h2 style="margin:0 0 10px">إحصاءات</h2>'
 +'<div class="ak-grid" style="grid-template-columns:repeat(auto-fill,minmax(140px,1fr))">'
 +'<div class="ak-cat"><h3>هذا الأسبوع</h3><p class="d">'+n(weekD)+' ذكرًا مكتملًا · '+n(weekC)+' تسبيحة</p></div>'
 +'<div class="ak-cat"><h3>هذا الشهر</h3><p class="d">'+n(monthAct)+' يوم محافظة · '+n(monthDone)+' ذكرًا</p></div>'
 +'<div class="ak-cat"><h3>متوسط اليوم النشط</h3><p class="d">'+n(monthAct?Math.round(monthDone/monthAct):0)+' ذكرًا</p></div>'
 +'<div class="ak-cat"><h3>السلسلة الحالية</h3><p class="d">'+n(akStreak())+' يوم</p></div>'
 +'</div>'
 +'<h2 style="margin:14px 0 6px">اتجاه آخر 30 يومًا</h2><svg viewBox="0 0 300 48" style="width:100%;height:60px" preserveAspectRatio="none">'+pts+'</svg></div>'
 +'<div class="card"><h2 style="margin:0 0 8px">هدفي اليومي</h2><div class="row" style="gap:8px;align-items:center;flex-wrap:wrap"><button class="ak-chip" id="akg-">−</button><b style="font-size:17px">'+n(goal)+' أذكار مكتملة</b><button class="ak-chip" id="akg+">+</button></div>'
 +'<p class="muted" style="margin:8px 0 0">تغيير الهدف يؤثر في أيامك القادمة فقط؛ سجلك السابق يبقى كما هو.</p></div>'
 +'<div class="card" id="akdayd" style="display:none"></div>';
 view.innerHTML=html;
 $("#akback").onclick=function(){location.hash="#/adhkar";};
 $("#akprev").onclick=function(){location.hash="#/adhkar/cal/"+fm(prevM);};
 $("#aknext").onclick=function(){location.hash="#/adhkar/cal/"+fm(nextM);};
 document.getElementById("akg-").onclick=function(){var a=AK();a.goal=a.goal||{};a.goal.daily=Math.max(1,akGoal()-1);save();pageCal();};
 document.getElementById("akg+").onclick=function(){var a=AK();a.goal=a.goal||{};a.goal.daily=akGoal()+1;save();pageCal();};
 $$("#app [data-day]").forEach(function(b){b.onclick=function(){var k=b.dataset.day,e=(AK().log||{})[k],box=$("#akdayd");
  if(!e){box.style.display="none";return;}
  var cats=e.cats||{},rows=Object.keys(cats).filter(function(c){return cats[c]>0;}).map(function(c){return '<div class="row sp" style="padding:3px 0"><span>'+catName(c)+'</span><b>'+n(cats[c])+'</b></div>';}).join('');
  box.innerHTML='<h2 style="margin:0 0 8px">'+new Date(k+'T12:00:00').toLocaleDateString('ar-EG',{weekday:'long',day:'numeric',month:'long'})+'</h2>'
  +'<div class="row sp"><span>أذكار مكتملة</span><b>'+n(e.d)+'</b></div><div class="row sp"><span>إجمالي العدّات</span><b>'+n(e.c||0)+'</b></div>'+(rows?'<div style="margin-top:8px">'+rows+'</div>':'');
  box.style.display="block";box.scrollIntoView({behavior:'smooth',block:'nearest'});};});}

/* ====== لوحة عباداتي اليومية + السلسلة ====== */
function catProg(k){var arr=D.items[k]||[],d2=0;arr.forEach(function(it){if(isDone(it))d2++;});return{d:d2,t:arr.length};}
function dashRow(title,k,extra,link){var st=catProg(k),pct=st.t?Math.round(st.d/st.t*100):0;
 return '<a class="ak-cat" href="'+link+'" style="min-width:100%"><div class="row sp"><h3 style="margin:0">'+title+'</h3><span class="pill'+(st.d===st.t&&st.t?' gold':'')+'">'+n(st.d)+' / '+n(st.t)+'</span></div>'
 +(extra?'<p class="d">'+extra+'</p>':'')+'<div class="bar" style="margin-top:8px"><i style="width:'+pct+'%"></i></div></a>';}
function pageDash(){AK();
 var lg=AK().log||{},streak=akStreak();
 var days='';for(var i=-6;i<=0;i++){var k=dayKeyOff(i),e=lg[k];days+='<div style="flex:1;text-align:center"><div style="height:34px;border-radius:8px;background:'+(e&&e.d>0?'var(--gold,#d9b45f)':'var(--g1)')+';display:flex;align-items:center;justify-content:center;font-weight:700;font-size:12px;color:'+(e&&e.d>0?'#102b27':'var(--g8)')+'">'+(e?n(e.d):'٠')+'</div></div>';}
 var quranWird='',H=ST.hifz;
 if(H&&H.segs){var Lg=(H.log||{})[todayKey()]||{};var np=window.__wird&&__wird.nextPortion?__wird.nextPortion(H):null;
  var due=H.segs.filter(function(g){return g.next<=todayKey();}).length;
  var revDone=Lg.rev?Object.keys(Lg.rev).length:0;
  quranWird='<a class="ak-cat" href="#/hifz" style="min-width:100%"><div class="row sp"><h3 style="margin:0">ورد القرآن: الحفظ والمراجعة</h3>'+(Lg.newDone?'<span class="pill gold">حفظ اليوم ✓</span>':'')+'</div>'
  +(np?'<p class="d">الجديد: سورة '+esc((window.SN&&SN[np.s-1])||(''+np.s))+' '+n(np.a)+'-'+n(np.b)+'</p>':'<p class="d">لا جديد متبقٍ في الخطة الحالية</p>')
  +'<p class="d">مراجعة مستحقة اليوم: '+n(due)+' مقطعًا'+(revDone?' — أُنجز منها '+n(revDone):'')+'</p></a>';}
 else quranWird='<a class="ak-cat" href="#/plan" style="min-width:100%"><h3 style="margin:0">ورد القرآن: الحفظ والمراجعة</h3><p class="d">لا خطة حفظ نشطة — أنشئي خطة من قسم الخطة</p></a>';
 var lists=Object.keys(AK().lists);
 var html='<button class="ak-back" id="akback">← الأذكار</button><h1>لوحة عباداتي اليومية</h1>'
 +'<div class="card"><div class="row sp"><h2 style="margin:0">سلسلة المحافظة</h2><span class="pill gold">'+n(streak)+(streak===1?' يوم':streak===2?' يومان':streak<=10?' أيام':' يومًا')+'</span></div>'
 +'<div class="row" style="gap:4px;margin-top:10px">'+days+'</div><p class="muted" style="margin:8px 0 0">آخر ٧ أيام — الرقم: أذكار مكتملة العدد في ذلك اليوم. <a href="#/adhkar/cal" style="color:var(--g8);font-weight:700">التقويم الكامل ←</a></p></div>'
 +'<div style="display:grid;gap:10px">'
 +dashRow('أذكار الصباح','morning','تُقال من الفجر إلى الضحى','#/adhkar/morning')
 +dashRow('أذكار المساء','evening','تُقال من العصر إلى المغرب','#/adhkar/evening')
 +dashRow('أذكار بعد الصلاة','after_prayer','','#/adhkar/after_prayer')
 +quranWird
 +dashRow('التسبيح والاستغفار','istighfar','','#/adhkar/istighfar')
 +dashRow('الصلاة على النبي ﷺ','salawat','','#/adhkar/salawat')
 +lists.map(function(nm){var ids=AK().lists[nm],d2=0;ids.forEach(function(id){var it=IDX[id];if(it&&isDone(it))d2++;});var pct=ids.length?Math.round(d2/ids.length*100):0;
   return '<a class="ak-cat" href="#/adhkar/list/'+encodeURIComponent(nm)+'" style="min-width:100%"><div class="row sp"><h3 style="margin:0">▤ '+esc(nm)+'</h3><span class="pill">'+n(d2)+' / '+n(ids.length)+'</span></div><div class="bar" style="margin-top:8px"><i style="width:'+pct+'%"></i></div></a>';}).join('')
 +'</div><p class="muted" style="margin-top:10px">تُحتسب الإنجازات من عدّادات الأقسام نفسها وتتحدث فور إتمام أي ذكر.</p>';
 view.innerHTML=html;$("#akback").onclick=function(){location.hash="#/adhkar";};}

/* ====== المفضلة والقوائم ====== */
function pageFav(){AK();var arr=AK().fav.map(function(id){return IDX[id];}).filter(Boolean);
 var html='<button class="ak-back" id="akback">← الأذكار</button><h1>المفضلة</h1>'
 +(arr.length?arr.map(function(it){return dkCard(it);}).join(""):'<div class="card"><p class="ak-empty">لا أذكار مفضلة بعد. اضغط ☆ بجانب أي ذكر لإضافته هنا.</p></div>');
 view.innerHTML=html;$("#akback").onclick=function(){location.hash="#/adhkar";};
 $$("#app [data-card]").forEach(function(c){bindCardsOne(c);});}
function pageList(nm){AK();var ids=AK().lists[nm]||[];var arr=ids.map(function(id){return IDX[id];}).filter(Boolean);
 var html='<button class="ak-back" id="akback">← الأذكار</button><h1>▤ '+esc(nm)+'</h1>'
 +'<div class="card"><div class="row" style="gap:8px"><button class="ak-chip" id="akdel">حذف القائمة</button></div></div>'
 +(arr.length?arr.map(function(it,i){return '<div class="ak-ord">'+dkCard(it)+'<div class="row" style="gap:8px;margin:-4px 0 12px;justify-content:center"><button class="ak-chip" data-up="'+it.id+'"'+(i===0?' disabled':'')+'>▲ أعلى</button><button class="ak-chip" data-dn="'+it.id+'"'+(i===arr.length-1?' disabled':'')+'>▼ أسفل</button><button class="ak-chip" data-rmv="'+it.id+'">إزالة من القائمة</button></div></div>';}).join(""):'<div class="card"><p class="ak-empty">القائمة فارغة. أضف أذكارًا من صفحة الذكر (▤ القوائم).</p></div>');
 view.innerHTML=html;$("#akback").onclick=function(){location.hash="#/adhkar";};
 function mv(id,d){var L=AK().lists[nm],i=L.indexOf(id),j=i+d;if(i<0||j<0||j>=L.length)return;var t=L[i];L[i]=L[j];L[j]=t;save();pageList(nm);}
 $$("[data-up]").forEach(function(b){b.onclick=function(){mv(b.dataset.up,-1);};});
 $$("[data-dn]").forEach(function(b){b.onclick=function(){mv(b.dataset.dn,1);};});
 $$("[data-rmv]").forEach(function(b){b.onclick=function(){var L=AK().lists[nm],i=L.indexOf(b.dataset.rmv);if(i>=0){L.splice(i,1);save();pageList(nm);}};});
 $("#akdel").onclick=function(){if(!confirm("حذف قائمة «"+nm+"»؟"))return;delete AK().lists[nm];save();location.hash="#/adhkar";};
 $$("#app [data-card]").forEach(function(c){bindCardsOne(c);});}

/* ====== وضع التركيز ====== */
var foc=null;
function openFocus(it){if(!it)return;stopAudio();var old=document.getElementById("akfov");if(old)old.remove();foc={id:it.id};
 var ov=document.createElement("div");ov.className="ak-focus";ov.id="akfov";
 ov.innerHTML='<div class="hd"><span class="nm">'+esc(catName(it._cat))+'</span><button class="x" id="akx">✕</button></div>'
 +'<div class="mid"><div class="ftxt" id="akft"></div><div class="ring" id="akring"><div class="in"><span class="num" id="aknum"></span><span class="of" id="akof"></span></div></div></div>'
 +'<div class="ft"><button class="ak-fbtn" id="akundo">تراجع</button><button class="ak-fbtn" id="akzero">تصفير</button>'
 +'<button class="ak-fbtn" id="akvib"></button><button class="ak-fbtn" id="aksnd"></button><button class="ak-fbtn" id="akfvt">🎤 قولها بصوتك</button><button class="ak-fbtn" id="aknext">تخطي ←</button></div>';
 document.body.appendChild(ov);document.body.style.overflow="hidden";
 renderFocus();
 $("#akx").onclick=closeFocus;
 $("#akundo").onclick=function(){var c=IDX[foc.id];bump(c,-1);renderFocus();};
 $("#akzero").onclick=function(){var c=IDX[foc.id];var L=aDay();L.c[c.id]=0;save();renderFocus();};
 $("#aknext").onclick=function(){var nx=nextUndone(IDX[foc.id]);if(nx){foc.id=nx.id;renderFocus();}else closeFocus();};
 $("#akfvt").onclick=function(){openVT(IDX[foc.id]);};
 $("#akvib").onclick=function(){var a=AK();a.set.vib=!a.set.vib;save();renderFocus(true);};
 $("#aksnd").onclick=function(){var a=AK();a.set.snd=!a.set.snd;save();renderFocus(true);};
 $("#akring").onclick=function(){var c=IDX[foc.id];var v=bump(c,1);vib(15);beep();
  if(v>=tgt(c)){toastMini("تقبّل الله ✓");var nx=nextUndone(c);setTimeout(function(){if(!foc)return;if(nx){foc.id=nx.id;renderFocus();}else{renderFocus();toastMini("أتممتَ القسم ✓");}},700);}
  renderFocus();};
}
function nextUndone(it){var arr=D.items[it._cat]||[],i=arr.indexOf(it);for(var j=1;j<=arr.length;j++){var c=arr[(i+j)%arr.length];if(!isDone(c))return c;}return null;}
function renderFocus(keep){if(!foc)return;var it=IDX[foc.id];if(!it){closeFocus();return;}
 var c=Math.min(cnt(it),tgt(it)),t2=tgt(it),pct=t2?Math.min(100,Math.round(c/t2*100)):0;
 $("#akft").textContent=it.t;
 $("#aknum").textContent=n(c);
 $("#akof").textContent="من "+n(t2);
 $("#akring").style.background="conic-gradient(#d9b45f "+(pct*3.6)+"deg, rgba(255,255,255,.14) 0deg)";
 $("#akring").style.borderRadius="50%";
 var vb=$("#akvib");vb.textContent="اهتزاز: "+(AK().set.vib?"تشغيل":"إيقاف");vb.classList.toggle("off",!AK().set.vib);
 var sb=$("#aksnd");sb.textContent="صوت: "+(AK().set.snd?"تشغيل":"إيقاف");sb.classList.toggle("off",!AK().set.snd);}
function toastMini(t){var ov=$("#akfov");if(!ov)return;var d=document.createElement("div");d.className="ak-toast-mini";d.textContent=t;ov.appendChild(d);setTimeout(function(){d.remove();},1400);}
function closeFocus(){foc=null;stopAudio();var ov=$("#akfov");if(ov)ov.remove();document.body.style.overflow="";
 if(/^#\/adhkar/.test(location.hash))route&&route();}

/* ====== أذكار حسب المناسبة ====== */
var OCC=[
 {t:"عند الاستيقاظ",d:"ما يقال أول اليوم",cat:"waking"},
 {t:"قبل النوم",d:"أذكار النوم والأذكار الواقية",cat:"sleep"},
 {t:"بعد الصلاة",d:"ما يقال عقب الفرائض",cat:"after_prayer"},
 {t:"الخروج من المنزل",d:"دعاء الخروج والتوكل",ids:["hm1","hm2"]},
 {t:"دخول المنزل",d:"التسمية والسلام على الأهل",ids:["hm3"]},
 {t:"الذهاب إلى المسجد ودخوله",d:"دعاء الطريق والدخول والخروج",cat:"masjid"},
 {t:"عند القلق والهم",d:"أدعية الكرب والضيق",cat:"distress"},
 {t:"عند المصيبة",d:"الاسترجاع وسؤال الأجر والخلف",ids:["kr25","g14"]},
 {t:"السفر",d:"ذكر الركوب ودعاء السفر كاملًا",cat:"travel"},
 {t:"الوضوء",d:"ما يقال قبله وبعده",cat:"wudu"},
 {t:"الطعام والشراب",d:"آداب الأكل والشرب",cat:"food"},
 {t:"عند المطر والرعد",d:"أدعية الغيث وسماع الرعد",ids:["g19","g20","g21","g22","g23","g24","g25","g17"]},
 {t:"للمريض وعيادته",d:"الرقية والدعاء بالشفاء",ids:["rq2","rq3","rq7","rq7b","g6","rq1"]},
 {t:"الرقية الشرعية",d:"الرقى الثابتة كاملة",cat:"ruqyah"},
 {t:"ثوب جديد",d:"دعاء اللباس",ids:["g1","g2","g3","g73","g4"]},
 {t:"للمتزوج",d:"التهنئة ودعاء البركة",ids:["g27","g28","g29"]},
 {t:"الحج والعمرة",d:"التلبية والطواف والسعي وعرفة",ids:["g50","g51","g52","g53","g54","g55","g56"]},
 {t:"الاستغفار والتوبة",d:"باب التوبة مفتوح",cat:"istighfar"},
 {t:"الصلاة على النبي ﷺ",d:"فضلها وصيغها",cat:"salawat"},
 {t:"رؤية الهلال",d:"دعاء أول الشهر",ids:["g26"]}];
function occItems(o){if(o.cat)return D.items[o.cat]||[];return (o.ids||[]).map(function(id){return IDX[id];}).filter(Boolean);}
function pageOcc(){AK();
 var html='<button class="ak-back" id="akback">← الأذكار</button><h1>أذكار حسب المناسبة</h1>'
 +'<div class="card"><p class="muted" style="margin:0">اختر الموقف لتظهر لك الأذكار المناسبة له، وكلها من القرآن والسنة الصحيحة بتخريجها.</p></div>'
 +'<div class="ak-grid">'+OCC.map(function(o,i){var arr=occItems(o);
   return '<a class="ak-cat" href="#/adhkar/occ/'+i+'"><h3>'+esc(o.t)+'</h3><p class="d">'+esc(o.d)+'</p><span class="pill">'+n(arr.length)+' ذكرًا</span></a>';}).join('')+'</div>';
 view.innerHTML=html;$("#akback").onclick=function(){location.hash="#/adhkar";};}
function pageOccList(idx){AK();var o=OCC[idx];if(!o)return pageOcc();var arr=occItems(o);
 var html='<button class="ak-back" id="akback">← المناسبات</button><h1>'+esc(o.t)+'</h1>'
 +(arr.length?arr.map(function(it){return dkCard(it);}).join(""):'<div class="card"><p class="ak-empty">لا أذكار هنا.</p></div>');
 view.innerHTML=html;$("#akback").onclick=function(){location.hash="#/adhkar/occ";};
 $$("#app [data-card]").forEach(function(c){bindCardsOne(c);});}

/* ====== مولد الورد الذكي ====== */
var GEN={min:10,pools:["morning","evening"],sel:null};
var GEN_POOLS=[["morning","أذكار الصباح"],["evening","أذكار المساء"],["after_prayer","أذكار بعد الصلاة"],["istighfar","الاستغفار"],["salawat","الصلاة على النبي ﷺ"],["quran","الأدعية القرآنية"],["nabawi","الأدعية النبوية"]];
function estSec2(e){var w=String(e.it.t||"").trim().split(/\s+/).length;return Math.round(w*e.c*0.9)+4;}
function genBuild(){var budget=GEN.min*60,pool=[];
 GEN.pools.forEach(function(k){(D.items[k]||[]).forEach(function(it){pool.push(it);});});
 if(!pool.length)pool=ALL.slice();
 var sel=[],used=0;
 pool.forEach(function(it){var e={it:it,c:it.c||1},s=estSec2(e);if(!sel.length||used+s<=budget){sel.push(e);used+=s;}});
 GEN.sel=sel;}
function pageGen(){AK();if(!GEN.sel)genBuild();
 var total=GEN.sel.reduce(function(s,e){return s+estSec2(e);},0);
 var mins=Math.max(1,Math.round(total/60));
 var html='<button class="ak-back" id="akback">← الأذكار</button><h1>مولّد الورد الذكي</h1>'
 +'<div class="card"><h2 style="margin:0 0 8px">كم وقتًا لديك يوميًا؟</h2><div class="row" style="gap:6px;flex-wrap:wrap">'
 +[5,10,15,20,30].map(function(m2){return '<button class="ak-chip'+(GEN.min===m2?' main':'')+'" data-min="'+m2+'">'+n(m2)+' دقيقة</button>';}).join('')+'</div>'
 +'<h2 style="margin:14px 0 8px">ماذا تحب أن يشمل؟</h2><div class="row" style="gap:6px;flex-wrap:wrap">'
 +GEN_POOLS.map(function(pp){var on=GEN.pools.indexOf(pp[0])>=0;return '<button class="ak-chip'+(on?' main':'')+'" data-pool="'+pp[0]+'">'+pp[1]+'</button>';}).join('')+'</div>'
 +'<div class="row" style="margin-top:12px"><button class="ak-chip main" id="akgen">اقترحي لي وردًا</button></div>'
 +'<p class="muted" style="margin:8px 0 0">المدة تقدير تقريبي على قدر القراءة المعتادة، ويمكنك تعديل أي ذكر أو عدده قبل الحفظ.</p></div>'
 +'<div class="card"><div class="row sp"><h2 style="margin:0">ورد مقترح · '+n(GEN.sel.length)+' ذكرًا</h2><span class="pill gold">≈ '+n(mins)+' دقيقة</span></div></div>'
 +GEN.sel.map(function(e,i){var it=e.it;
   return '<div class="card"><div class="row sp" style="gap:8px"><div style="flex:1;min-width:0"><b style="font-size:13.5px;color:var(--g8)">'+esc(catName(it._cat))+'</b><div style="margin-top:3px">'+esc(it.t.length>110?it.t.slice(0,110)+'…':it.t)+'</div></div>'
   +'<div style="display:flex;flex-direction:column;align-items:center;gap:4px"><div class="row" style="gap:4px;align-items:center"><button class="ak-chip" data-gminus="'+i+'">−</button><b>'+n(e.c)+'</b><button class="ak-chip" data-gplus="'+i+'">+</button></div><button class="ak-chip" data-gdel="'+i+'" style="font-size:11.5px">حذف</button></div></div></div>';}).join('')
 +(GEN.sel.length?'<div class="card"><button class="ak-chip main" id="aksavew" style="width:100%;padding:12px">حفظ كورد يومي خاص بي</button></div>':'');
 view.innerHTML=html;
 $("#akback").onclick=function(){location.hash="#/adhkar";};
 $$("#app [data-min]").forEach(function(b){b.onclick=function(){GEN.min=+b.dataset.min;genBuild();pageGen();};});
 $$("#app [data-pool]").forEach(function(b){b.onclick=function(){var k=b.dataset.pool,i=GEN.pools.indexOf(k);if(i>=0)GEN.pools.splice(i,1);else GEN.pools.push(k);genBuild();pageGen();};});
 $("#akgen").onclick=function(){genBuild();pageGen();};
 $$("#app [data-gplus]").forEach(function(b){b.onclick=function(){var e=GEN.sel[+b.dataset.gplus];if(e.c<999)e.c++;pageGen();};});
 $$("#app [data-gminus]").forEach(function(b){b.onclick=function(){var e=GEN.sel[+b.dataset.gminus];if(e.c>1)e.c--;pageGen();};});
 $$("#app [data-gdel]").forEach(function(b){b.onclick=function(){GEN.sel.splice(+b.dataset.gdel,1);pageGen();};});
 var sv=$("#aksavew");
 if(sv)sv.onclick=function(){var a=AK(),base="وردي",nm2=base,j=2;while(a.lists[nm2]){nm2=base+" "+j;j++;}
  a.lists[nm2]=GEN.sel.map(function(e){return e.it.id;});
  GEN.sel.forEach(function(e){if(e.c!==(e.it.c||1))a.tgt[e.it.id]=e.c;});
  save();toast("حُفظ «"+nm2+"» في قوائمك");location.hash="#/adhkar/list/"+encodeURIComponent(nm2);};}

/* ====== التذكيرات الذكية ====== */
function REM(){var a=AK();if(!a.rem||typeof a.rem!=="object")a.rem={on:false,morning:"06:00",evening:"16:30",sleep:"22:00",leftoverOn:false,leftover:"21:00"};return a.rem;}
function pageRem(){var r=REM();
 function rowTime(lbl,key){return '<div class="row sp" style="padding:8px 0"><span>'+lbl+'</span><input type="time" id="akrt_'+key+'" value="'+esc(r[key]||"")+'" style="font-family:inherit;font-size:15px;padding:6px 10px;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink)"></div>';}
 var html='<button class="ak-back" id="akback">← الأذكار</button><h1>تذكيرات الأذكار</h1>'
 +'<div class="card"><div class="row sp"><h2 style="margin:0">تفعيل التذكيرات</h2><label class="sw"><input type="checkbox" id="akron"'+(r.on?" checked":"")+'><i></i></label></div>'
 +'<p class="muted" style="margin:8px 0 0">في التطبيق تصلك التذكيرات كإشعارات نظام في وقتها ولو كان التطبيق مغلقًا. في المتصفح تصل وأنتَ داخل الموقع.</p></div>'
 +'<div class="card"><h2 style="margin:0 0 6px">مواعيد الأوراد</h2>'
 +rowTime('أذكار الصباح','morning')+rowTime('أذكار المساء','evening')+rowTime('أذكار النوم','sleep')+'</div>'
 +'<div class="card"><div class="row sp"><h2 style="margin:0">تذكير بما لم يكتمل</h2><label class="sw"><input type="checkbox" id="akrlo"'+(r.leftoverOn?" checked":"")+'><i></i></label></div>'
 +'<p class="muted" style="margin:6px 0 6px">رسالة لطيفة آخر اليوم تجول فيها على أورادك.</p>'
 +'<div class="row sp" style="padding:8px 0"><span>وقت التذكير</span><input type="time" id="akrt_leftover" value="'+esc(r.leftover||"")+'" style="font-family:inherit;font-size:15px;padding:6px 10px;border:1px solid var(--line);border-radius:10px;background:var(--paper);color:var(--ink)"></div></div>';
 view.innerHTML=html;
 $("#akback").onclick=function(){location.hash="#/adhkar";};
 $("#akron").onchange=function(e){var rr=REM();rr.on=e.target.checked;save();
  if(rr.on&&"Notification"in window&&Notification.permission==="default"){try{Notification.requestPermission();}catch(_){}}
  if(rr.on&&window.__appBridge&&window.__appBridge.sync)window.__appBridge.sync(true);
  toast(rr.on?"فعّلنا التذكيرات":"أوقفنا التذكيرات");};
 $("#akrlo").onchange=function(e){REM().leftoverOn=e.target.checked;save();};
 ['morning','evening','sleep','leftover'].forEach(function(k){var el=$("#akrt_"+k);if(el)el.onchange=function(){REM()[k]=el.value;save();if(window.__appBridge&&window.__appBridge.sync)window.__appBridge.sync(true);toast("حُفظ الوقت");};});}
/* منبّه المتصفح: يعمل والموقع مفتوح */
var remFired={};
setInterval(function(){try{
 var r=ST.ak&&ST.ak.rem;if(!r||!r.on)return;
 if(window.Capacitor&&window.Capacitor.isNativePlatform&&window.Capacitor.isNativePlatform())return;
 var nw=new Date(),hm2=String(nw.getHours()).padStart(2,'0')+":"+String(nw.getMinutes()).padStart(2,'0'),td=todayKey();
 var defs=[["morning","أذكار الصباح","حان وقت ورد الصباح"],["evening","أذكار المساء","حان وقت ورد المساء"],["sleep","أذكار النوم","قبل أن تنامي: أذكار النوم"]];
 if(r.leftoverOn)defs.push(["leftover","ورد اليوم","جولة هادئة على أوراد اليوم: أكملتَ أم بقي شيء؟"]);
 defs.forEach(function(df){
  if(r[df[0]]!==hm2||remFired[df[0]+td])return;
  remFired[df[0]+td]=1;
  if("Notification"in window&&Notification.permission==="granted"){try{notify(df[1],df[2]);}catch(e){toast(df[2]);}}
  else toast(df[1]+": "+df[2]);});
}catch(e){}},30000);

/* ====== التدريب الصوتي ===== */
function vtLev(a,b){if(a===b)return 0;var m=a.length,n2=b.length;if(!m)return n2;if(!n2)return m;
 var d=[],i,j;for(i=0;i<=m;i++)d[i]=[i];for(j=0;j<=n2;j++)d[0][j]=j;
 for(i=1;i<=m;i++)for(j=1;j<=n2;j++){var c=a[i-1]===b[j-1]?0:1;d[i][j]=Math.min(d[i-1][j]+1,d[i][j-1]+1,d[i-1][j-1]+c);}
 return d[m][n2];}
function vtSim(a,b){if(a===b)return true;var L=Math.max(a.length,b.length);return L>=4&&vtLev(a,b)<=1;}
function openVT(it){
 var SR=window.SpeechRecognition||window.webkitSpeechRecognition;
 var old=$("#akvtov");if(old)old.remove();
 var words=it.t.trim().split(/\s+/),ew=words.map(norm);
 var ov=document.createElement("div");ov.className="ak-focus";ov.id="akvtov";
 ov.innerHTML='<div class="ak-vt-in">'
  +'<div class="row sp" style="align-items:center"><b style="font-size:17px">التدريب الصوتي</b><button class="x" id="akvtx">✕</button></div>'
  +'<p class="ak-vt-txt" id="akvttxt">'+words.map(function(w,i){return '<span data-w="'+i+'">'+esc(w)+'</span>';}).join(" ")+'</p>'
  +'<p class="ak-vt-msg" id="akvtmsg"></p>'
  +'<div class="row" style="justify-content:center"><button class="ak-fbtn" id="akvtgo">🎤 ابدأ القراءة</button></div>'
  +'<p class="ak-vt-note">يقارن التطبيق صوتك بالنص مقارنة لفظية ميسّرة ليعينك على التدريب، وليس حكمًا شرعيًا على قراءتك.</p>'
  +'</div>';
 document.body.appendChild(ov);
 var msg=$("#akvtmsg"),go=$("#akvtgo");
 function say(t,c){msg.textContent=t;msg.className="ak-vt-msg"+(c?" "+c:"");}
 $("#akvtx").onclick=function(){stopVT();ov.remove();};
 if(!SR){
  say("متصفحك لا يدعم التدريب الصوتي حاليًا. جرّب متصفح كروم على أندرويد أو الكمبيوتر، ويمكنك قراءة الذكر من النص أعلاه.","warn");
  go.disabled=true;go.style.opacity=.5;return;}
 var rec=null,ptr=0,heard=[],okN=0,missN=0,live=false;
 function mark(i,st){var sp=ov.querySelector('span[data-w="'+i+'"]');if(sp)sp.className=st;}
 function cur(){for(var i=0;i<ew.length;i++){var sp=ov.querySelector('span[data-w="'+i+'"]');if(sp&&sp.className==="now"&&i!==ptr)sp.className="";}mark(ptr,"now");}
 function feed(w){
  if(ptr>=ew.length)return;
  var j=-1,lim=Math.min(ew.length,ptr+3);
  for(var i=ptr;i<lim;i++){if(vtSim(ew[i],w)){j=i;break;}}
  if(j<0)return;
  for(var k=ptr;k<j;k++){mark(k,"miss");missN++;}
  mark(j,"ok");okN++;ptr=j+1;cur();
  var sp=ov.querySelector('span[data-w="'+(ptr-1)+'"]');if(sp&&sp.scrollIntoView)sp.scrollIntoView({block:"center",behavior:"smooth"});}
 function stopVT(){if(rec){try{rec.onresult=null;rec.onend=null;rec.onerror=null;rec.stop();}catch(e){}rec=null;}}
 function finish(){if(!live)return;live=false;go.textContent="🎤 ابدأ القراءة";
  if(okN+missN>0){say("انتهت الجلسة: تطابقت "+n(okN)+" من "+n(ew.length)+" كلمة."+(missN?" راجع الكلمات المعلّمة بالخط المتموج.":""),"done");}
  else say("توقف الاستماع. اضغط الزر للبدء من جديد.","");}
 function startReal(){
  rec=new SR();rec.lang="ar-SA";rec.interimResults=true;rec.continuous=true;rec.maxAlternatives=1;
  ptr=0;okN=0;missN=0;heard=[];
  for(var i=0;i<ew.length;i++)mark(i,"");
  cur();
  rec.onresult=function(e){
   for(var i=e.resultIndex;i<e.results.length;i++){
    var alt=e.results[i][0];if(!alt)continue;
    norm(alt.transcript).split(" ").forEach(function(w){if(w)feed(w);});}};
  rec.onerror=function(e2){
   live=false;go.textContent="🎤 ابدأ القراءة";
   var er=e2&&e2.error;
   if(er==="not-allowed"||er==="service-not-allowed")say("الميكروفون غير مسموح به. اسمح بالوصول إليه من إعدادات المتصفح ثم أعد المحاولة.","warn");
   else if(er==="audio-capture")say("لم يُعثر على ميكروفون يعمل. تأكد من توصيله وأعد المحاولة.","warn");
   else if(er==="network")say("التعرّف الصوتي في المتصفح يحتاج اتصالًا بالإنترنت.","warn");
   else if(er!=="aborted")say("تعذر بدء التعرّف الصوتي، أعد المحاولة.","warn");};
  rec.onend=function(){rec=null;finish();};
  try{rec.start();live=true;go.textContent="⏹ إيقاف";say("أستمع إليك… اقرأ الذكر بصوت واضح.","live");}
  catch(e){say("تعذر بدء الميكروفون، أعد المحاولة.","warn");}}
 go.onclick=function(){
  if(live){finish();stopVT();return;}
  var a=AK();
  if(!a.vnote){
   var m=modal('<h3>قبل أن نبدأ</h3><p class="muted" style="line-height:2">يعمل التدريب الصوتي بتقنية التعرّف على الكلام المدمجة في متصفحك. في متصفح كروم تُرسل عينات الصوت إلى خدمة التعرّف الخاصة بالمتصفح (Google) لتتحول إلى نص لحظيًا، ولا يصل صوتك إلى خوادمنا ولا نسجّله ولا نحتفظ به في أي مكان.</p><div class="row"><button class="btn" id="akvtok" style="flex:1">فهمت، ابدأ</button><button class="btn ghost" id="akvtno">إلغاء</button></div>');
   m.style.zIndex="80";
   $("#akvtno",m).onclick=function(){m.close();};
   $("#akvtok",m).onclick=function(){a.vnote=1;save();m.close();startReal();};
   return;}
  startReal();};
}

/* ====== الذكر الجماعي ===== */
function FB(){return (window.__wirdFB&&window.__wirdFB.ok())?window.__wirdFB:null;}
function GRP(){var a=AK();if(!a.grps)a.grps=[];if(!a.grpn)a.grpn={};if(!a.hide)a.hide={};return a;}
var grpUnsub=null,grpCur=null,grpW=null;
function grpStopListen(){if(grpUnsub){try{grpUnsub();}catch(e){}grpUnsub=null;}}
function newCode(){var abc="ABCDEFGHJKMNPQRSTUVWXYZ23456789",out="",rnd=crypto.getRandomValues(new Uint8Array(8));for(var i=0;i<8;i++)out+=abc[rnd[i]%abc.length];return out;}
function gateUp(){return !window.__wirdAuthDone;}
var AKV="v30";
function grpDiag(){var fb=FB();return AKV+" · fb:"+(fb?1:0)+" · user:"+(fb&&fb.user()?1:0)+" · auth:"+(window.__wirdAuthDone?1:0)+" · online:"+(navigator.onLine?1:0);}
var grpWd=null;
function grpWatch(mark){clearTimeout(grpWd);grpWd=setTimeout(function(){try{if(view&&view.innerHTML.indexOf(mark)>=0)grpFail(new Error("watchdog "+grpDiag()),null,true);}catch(x){}},14000);}
function grpFail(e,back,wd){try{console.error(e);}catch(x){}
 view.innerHTML='<button class="ak-back" id="akback">← '+(back||"الأذكار")+'</button><h1>الذكر الجماعي</h1><div class="card"><h2 style="margin:0 0 6px">تعذّر عرض الصفحة</h2><p class="muted">حدث خلل غير متوقع. اضغط إعادة المحاولة، وإن استمر فأعد فتح الموقع.</p><p class="muted" style="font-size:11px;direction:ltr;text-align:left">'+esc(grpDiag()+(e&&e.message?" · "+String(e.message).slice(0,80):""))+'</p><div class="row"><button class="btn soft sm" id="akgretry">إعادة المحاولة</button></div></div>';
 $("#akback").onclick=function(){location.hash="#/adhkar";};
 $("#akgretry").onclick=function(){var b=$("#akgretry");b.textContent="…";try{location.hash="#/adhkar/grp";}catch(x){}setTimeout(function(){location.reload();},150);};}
function pageGrp(tries){try{return pageGrpI(tries);}catch(e){grpFail(e);}}
function pageGrpOne(id,tries){try{return pageGrpOneI(id,tries);}catch(e){grpFail(e,"الذكر الجماعي");}}
function pageGrpI(tries){AK();
 var fb=FB();
 var html='<button class="ak-back" id="akback">← الأذكار</button><h1>الذكر الجماعي</h1>';
 if((!fb||!fb.user())&&gateUp()&&(tries||0)<25){
  view.innerHTML=html+'<div class="card"><p class="muted">لحظة من فضلك…</p></div>';grpWatch("لحظة من فضلك");
  $("#akback").onclick=function(){location.hash="#/adhkar";};
  setTimeout(function(){if(location.hash.indexOf("#/adhkar/grp")===0&&view.innerHTML.indexOf("لحظة من فضلك")>=0)pageGrp((tries||0)+1);},400);return;}
 if(!fb||!fb.user()){
  html+='<div class="card"><h2 style="margin:0 0 6px">يلزم تسجيل الدخول</h2><p class="muted">الذكر الجماعي يجمعك مع من تحب على ذكر واحد وهدف واحد، وتتزامن العدّادات بين الأجهزة لحظة بلحظة، لذلك يحتاج إلى حساب.</p><div class="row"><button class="btn soft sm" id="akgsi">تسجيل الدخول</button></div></div>';
  view.innerHTML=html;$("#akback").onclick=function(){location.hash="#/adhkar";};
  $("#akgsi").onclick=function(){window.__wirdFB.signin();};return;}
 var g=GRP();
 html+='<div class="card"><p class="muted" style="margin:0">اجتمع مع من تحب على ذكر واحد: أنشئ مجموعة وشارك رمزها، أو انضم برمز مجموعة قائمة. يظهر مجموع الجميع وعدّاد كل واحدة فورًا، ولا يرى الرمز إلا من تشاركه معه.</p></div>';
 (g.grps||[]).forEach(function(x){x.dhikr=x.dhikr||'';x.name=x.name||'مجموعة';html+='<a class="ak-cat" style="display:block;margin-bottom:10px" href="#/adhkar/grp/'+x.id+'"><h3>'+esc(x.name)+'</h3><p class="d">'+esc(x.dhikr.length>70?x.dhikr.slice(0,70)+'…':x.dhikr)+'</p><span class="pill">الرمز: '+x.id+'</span></a>';});
 var opts='<option value="__custom">ذكر مخصص (اكتبه بنفسك)</option>';
 D.cats.forEach(function(c){opts+='<optgroup label="'+esc(c.n)+'">';(D.items[c.k]||[]).forEach(function(it){var t=it.t.replace(/\s+/g," ");opts+='<option value="'+it.id+'">'+esc(t.length>60?t.slice(0,60)+'…':t)+'</option>';});opts+='</optgroup>';});
 html+='<div class="card"><h2 style="margin:0 0 8px">إنشاء مجموعة جديدة</h2><div style="display:flex;flex-direction:column;gap:8px">'
 +'<input type="text" id="akgnm" placeholder="اسم المجموعة (مثال: استغفار العائلة)">'
 +'<select id="akgdk">'+opts+'</select>'
 +'<input type="text" id="akgcustom" placeholder="نص الذكر المخصص">'
 +'<input type="text" id="akgme" placeholder="اسمك الظاهر للمجموعة">'
 +'<input type="number" id="akgtg" min="1" placeholder="الهدف الجماعي (مثال: 10000)">'
 +'<div class="row" style="gap:6px" id="akgmode"><button class="ak-chip main" data-m="private">خاصة بدعوة</button><button class="ak-chip" data-m="open">عامة لأي أحد</button></div>'
 +'<p class="muted" id="akgmodeh" style="margin:0;font-size:12.5px">الخاصة: لا يدخلها إلا من يملك الرمز. العامة: تظهر في قائمة المجموعات العامة ويمكن لأي أحد الانضمام إليها. ويمكنك تغيير النوع لاحقًا.</p>'
 +'<button class="ak-chip main" id="akgcreate">إنشاء المجموعة</button></div></div>'
 +'<div class="card"><h2 style="margin:0 0 8px">الانضمام إلى مجموعة</h2><div style="display:flex;flex-direction:column;gap:8px">'
 +'<input type="text" id="akgjc" placeholder="رمز المجموعة (٨ أحرف)" style="text-transform:uppercase">'
 +'<input type="text" id="akgjn" placeholder="اسمك الظاهر للمجموعة">'
 +'<button class="ak-chip main" id="akgjoin">انضمام</button></div></div>'
 +'<div class="card"><div class="row sp"><h2 style="margin:0">مجموعات عامة</h2><button class="ak-chip" id="akgopenload">عرض المجموعات العامة</button></div><div id="akgopenlist" style="margin-top:8px"></div></div>';
 view.innerHTML=html;
 var ol=$("#akgopenload");
 if(ol)ol.onclick=function(){
  var box=$("#akgopenlist");box.innerHTML='<p class="muted">جارٍ التحميل…</p>';
  var fb2=FB();if(!fb2||!fb2.user()){box.innerHTML='<p class="muted">سجّل الدخول لعرض المجموعات العامة.</p>';return;}
  fb2.getDocs(fb2.query(fb2.collection(fb2.db(),"akgroups"),fb2.where("mode","==","open"),fb2.limit(50))).then(function(qs){
   var arr=[];qs.forEach(function(ds){var d=ds.data()||{};arr.push({id:ds.id,name:d.name||"مجموعة",dhikr:d.dhikr||"",target:d.target||0,at:d.createdAt||0});});
   arr.sort(function(a,b){return b.at-a.at;});
   box.innerHTML=arr.length?arr.map(function(x){return '<div class="row sp" style="padding:8px 0;border-bottom:1px solid var(--line);gap:8px"><div><b>'+esc(x.name)+'</b><div class="muted" style="font-size:12.5px">'+esc(x.dhikr.length>60?x.dhikr.slice(0,60)+"…":x.dhikr)+' · الهدف '+n(x.target)+'</div></div><button class="ak-chip main" data-ojoin="'+esc(x.id)+'">انضمام</button></div>';}).join(""):'<p class="muted">لا توجد مجموعات عامة الآن.</p>';
   $$("#akgopenlist [data-ojoin]").forEach(function(b){b.onclick=function(){$("#akgjc").value=b.dataset.ojoin;$("#akgjn").focus();toast("اكتب اسمك الظاهر ثم اضغط انضمام");$("#akgjn").scrollIntoView({block:"center"});};});
  }).catch(function(){box.innerHTML='<p class="muted">تعذر تحميل المجموعات العامة الآن.</p>';});};
 $("#akback").onclick=function(){location.hash="#/adhkar";};
 var cu=$("#akgcustom");var newMode="private";
 $$("#akgmode [data-m]").forEach(function(b){b.onclick=function(){newMode=b.dataset.m;$$("#akgmode [data-m]").forEach(function(x){x.classList.toggle("main",x.dataset.m===newMode);});};});
 function syncCustom(){cu.style.display=$("#akgdk").value==="__custom"?"":"none";}
 $("#akgdk").onchange=syncCustom;syncCustom();
 $("#akgcreate").onclick=function(){
  var name=$("#akgnm").value.trim()||"مجموعة ذكر";
  var did=$("#akgdk").value;
  var dk=did==="__custom"?$("#akgcustom").value.trim():(IDX[did]?IDX[did].t:"");
  if(!dk){toast("اختر الذكر أو اكتبه");return;}
  var nm=$("#akgme").value.trim()||"عضو";
  var tg=Math.max(1,parseInt($("#akgtg").value,10)||10000);
  var code=newCode(),b=$("#akgcreate");b.disabled=true;b.textContent="جاري الإنشاء…";
  Promise.resolve()
   .then(function(){return fb.setDoc(fb.doc(fb.db(),"akgroups",code),{name:name,dhikr:dk,target:tg,owner:fb.user().uid,createdAt:Date.now(),mode:newMode});})
   .then(function(){return fb.setDoc(fb.doc(fb.db(),"akgroups",code,"members",fb.user().uid),{name:nm,count:0,updatedAt:Date.now()});})
   .then(function(){var g2=GRP();g2.grps.push({id:code,name:name,dhikr:dk,target:tg});save();toast("أُنشئت المجموعة ✓");location.hash="#/adhkar/grp/"+code;})
   .catch(function(){b.disabled=false;b.textContent="إنشاء المجموعة";toast("تعذر الإنشاء، تحقق من الاتصال");});};
 $("#akgjoin").onclick=function(){
  var code=$("#akgjc").value.trim().toUpperCase();
  if(code.length<6){toast("اكتب رمز المجموعة كاملًا");return;}
  var nm=$("#akgjn").value.trim()||"عضو",b=$("#akgjoin");b.disabled=true;b.textContent="جاري الانضمام…";
  var gref=fb.doc(fb.db(),"akgroups",code);
  Promise.resolve()
   .then(function(){return fb.getDoc(gref);})
   .then(function(snap){
    if(!snap.exists()){b.disabled=false;b.textContent="انضمام";toast("لم نجد مجموعة بهذا الرمز");return Promise.reject("stop");}
    var d=snap.data(),mref=fb.doc(fb.db(),"akgroups",code,"members",fb.user().uid);
    return fb.getDoc(mref).then(function(ms){
     var p=ms.exists()?Promise.resolve():fb.setDoc(mref,{name:nm,count:0,updatedAt:Date.now()});
     return p.then(function(){
      var g2=GRP();
      if(!g2.grps.some(function(x){return x.id===code;})){g2.grps.push({id:code,name:d.name,dhikr:d.dhikr,target:d.target});save();}
      location.hash="#/adhkar/grp/"+code;});});})
   .catch(function(e){if(e==="stop")return;b.disabled=false;b.textContent="انضمام";toast("تعذر الانضمام، تحقق من الاتصال");});};}
function pageGrpOneI(id,tries){AK();
 var fb=FB();
 if((!fb||!fb.user())&&gateUp()&&(tries||0)<25){
  view.innerHTML='<button class="ak-back" id="akback">← الذكر الجماعي</button><h1>المجموعة</h1><div class="card"><p class="muted">لحظة من فضلك…</p></div>';
  $("#akback").onclick=function(){grpStopListen();location.hash="#/adhkar/grp";};
  setTimeout(function(){if(location.hash==="#/adhkar/grp/"+id)pageGrpOne(id,(tries||0)+1);},400);return;}
 if(!fb||!fb.user())return pageGrp();
 view.innerHTML='<button class="ak-back" id="akback">← الذكر الجماعي</button><h1>المجموعة</h1><div class="card"><p class="muted">جاري التحميل…</p></div>';
 $("#akback").onclick=function(){grpStopListen();location.hash="#/adhkar/grp";};
 fb.getDoc(fb.doc(fb.db(),"akgroups",id)).then(function(snap){
  if(!snap.exists()){toast("لم تعد هذه المجموعة موجودة");var g=GRP();g.grps=g.grps.filter(function(x){return x.id!==id;});save();location.hash="#/adhkar/grp";return;}
  var me=GRP().grpn[id]||0;
  grpCur={id:id,d:snap.data(),mine:me,members:[]};
  renderGrpOne();grpListen();})
 .catch(function(){var c=document.createElement("div");c.className="card";c.innerHTML='<p class="muted">تعذر التحميل، تحقق من الاتصال ثم أعد فتح المجموعة.</p>';view.appendChild(c);});}
function grpListen(){var fb=FB();if(!fb||!grpCur)return;grpStopListen();
 grpUnsub=fb.onSnapshot(fb.collection(fb.db(),"akgroups",grpCur.id,"members"),function(qs){
  var arr=[];qs.forEach(function(ds){var m=ds.data()||{};arr.push({uid:ds.id,name:m.name||"عضو",count:m.count||0});});
  arr.sort(function(x,y){return String(x.name).localeCompare(String(y.name),"ar");});
  grpCur.members=arr;
  var me=null;arr.forEach(function(x){if(x.uid===fb.user().uid)me=x;});
  if(me&&me.count>grpCur.mine)grpCur.mine=me.count;
  renderGrpState();},function(){});}
function renderGrpOne(){if(!grpCur)return;var d=grpCur.d;
 var html='<button class="ak-back" id="akback">← الذكر الجماعي</button><h1>'+esc(d.name)+'</h1>'
 +'<div class="card"><div class="row sp"><h2 style="margin:0">رمز الدعوة</h2><span class="pill">'+grpCur.id+'</span></div>'
 +'<p class="muted" style="margin:6px 0 8px">'+(d.mode==="open"?"مجموعة عامة: تظهر في قائمة المجموعات العامة ويمكن لأي أحد الانضمام إليها، ويمكنك أيضًا مشاركة الرمز مباشرة.":"شارك هذا الرمز مع من تريد انضمامه، فلا يدخل إلا من يملك الرمز.")+'</p>'
 +'<div class="row"><button class="ak-chip" id="akgcp">نسخ الرمز</button><span class="pill" id="akgmodepill">'+(d.mode==="open"?"مجموعة عامة":"مجموعة خاصة")+'</span></div></div>'
 +'<div class="card"><div class="ak-page-txt" style="text-align:center">'+esc(d.dhikr)+'</div></div>'
 +'<div class="card"><div class="row sp"><h2 style="margin:0">تقدّم المجموعة</h2><span class="pill gold" id="akgtot">0 / '+n(d.target)+'</span></div>'
 +'<div class="bar" style="margin-top:10px"><i id="akgbar" style="width:0%"></i></div></div>'
 +'<div class="card" style="text-align:center"><h2 style="margin:0 0 10px">عدّادي</h2>'
 +'<button class="ak-big" id="akgp1" style="width:168px;height:168px;margin:0 auto 12px;--p:0%" aria-label="اضغط للتسبيح"><span class="in"><span class="n" id="akgmine" style="font-size:46px">'+n(grpCur.mine)+'</span><span class="t">اضغط للتسبيح</span></span></button>'
 +'<div class="row" style="justify-content:center;gap:8px"><button class="ak-chip" id="akgm10">−١٠</button><button class="ak-chip" id="akgm1">−١</button><button class="ak-chip" id="akgp10">+١٠</button></div></div>'
 +'<div class="card" id="akgdone" style="display:none;text-align:center;border-color:#d9b45f"><h2 style="margin:0">تقبّل الله من الجميع ✓</h2><p class="muted" style="margin:6px 0 0">اكتمل الهدف الجماعي، ولكل مجتهد نصيب.</p></div>'
 +'<div class="card"><div class="row sp" style="margin-bottom:8px"><h2 style="margin:0">المشاركات</h2><button class="ak-chip" id="akghide"></button></div><div id="akgmem"></div></div>'
 +'<div class="card"><div class="row" id="akgops"></div></div>';
 view.innerHTML=html;
 $("#akback").onclick=function(){grpStopListen();location.hash="#/adhkar/grp";};
 $("#akgcp").onclick=function(){var t=grpCur.id;function ok(){toast("نُسخ الرمز");}
  if(navigator.clipboard&&navigator.clipboard.writeText)navigator.clipboard.writeText(t).then(ok,function(){});else ok();};
 $("#akgp1").onclick=function(){grpBump(1);};
 $("#akgp10").onclick=function(){grpBump(10);};
 $("#akgm1").onclick=function(){grpBump(-1);};
 $("#akgm10").onclick=function(){grpBump(-10);};
 var fb=FB(),isOwner=fb&&fb.user()&&grpCur.d.owner===fb.user().uid;
 $("#akghide").onclick=function(){var g=GRP();g.hide=g.hide||{};g.hide[grpCur.id]=!g.hide[grpCur.id];save();renderGrpState();};
 var ops=$("#akgops");
 if(isOwner){var tm=document.createElement("button");tm.className="ak-chip";tm.textContent=grpCur.d.mode==="open"?"تحويلها إلى خاصة":"تحويلها إلى عامة";ops.appendChild(tm);
  tm.onclick=function(){
   var toOpen=grpCur.d.mode!=="open";
   var msg=toOpen?"ستظهر المجموعة في قائمة المجموعات العامة ويمكن لأي أحد الانضمام إليها. يبقى الأعضاء الحاليون ورمز الدعوة كما هما. متابعة؟":"ستختفي المجموعة من القائمة العامة ويبقى الأعضاء الحاليون. تنبيه: رمز الدعوة لا يتغير، ومن رآه أثناء كونها عامة يستطيع الانضمام به. إن أردت قطع ذلك تمامًا فأنشئ مجموعة خاصة جديدة وادعُ إليها من تريد. متابعة؟";
   if(!confirm(msg))return;
   var nm2=toOpen?"open":"private";
   fb.setDoc(fb.doc(fb.db(),"akgroups",grpCur.id),{mode:nm2},{merge:true}).then(function(){grpCur.d.mode=nm2;toast(toOpen?"أصبحت المجموعة عامة":"أصبحت المجموعة خاصة");renderGrpOne();grpListen();}).catch(function(){toast("تعذر تغيير النوع، تحقق من الاتصال");});};}
 var lv=document.createElement("button");lv.className="ak-chip";lv.textContent=isOwner?"حذف المجموعة":"مغادرة المجموعة";ops.appendChild(lv);
 lv.onclick=function(){
  if(!confirm(isOwner?"سيتم حذف المجموعة للجميع. متأكد؟":"مغادرة المجموعة؟ يبقى عدّادك الخاص محفوظًا على جهازك."))return;
  var p;
  if(isOwner){p=fb.getDocs(fb.collection(fb.db(),"akgroups",grpCur.id,"members")).then(function(qs){var ps=[];qs.forEach(function(ds){ps.push(fb.deleteDoc(ds.ref));});return Promise.all(ps);}).then(function(){return fb.deleteDoc(fb.doc(fb.db(),"akgroups",grpCur.id));});}
  else{p=fb.deleteDoc(fb.doc(fb.db(),"akgroups",grpCur.id,"members",fb.user().uid));}
  p.then(function(){var g=GRP();g.grps=g.grps.filter(function(x){return x.id!==grpCur.id;});save();grpStopListen();grpCur=null;toast(isOwner?"حُذفت المجموعة":"غادرت المجموعة");location.hash="#/adhkar/grp";})
   .catch(function(){toast("تعذر التنفيذ، تحقق من الاتصال");});};
 renderGrpState();}
function renderGrpState(){if(!grpCur)return;
 var tot=0;grpCur.members.forEach(function(m){tot+=m.count;});
 var d=grpCur.d,tgt=d.target||1,pct=Math.min(100,Math.round(tot/tgt*100));
 var tt=$("#akgtot");if(tt)tt.textContent=n(tot)+" / "+n(d.target);
 var bb=$("#akgbar");if(bb)bb.style.width=pct+"%";var rg=$("#akgp1");if(rg)rg.style.setProperty("--p",pct+"%");
 var mm=$("#akgmine");if(mm)mm.textContent=n(grpCur.mine);
 var done=tot>=tgt;
 var dn=$("#akgdone");if(dn)dn.style.display=done?"":"none";
 if(done&&!grpCur.doneToasted){grpCur.doneToasted=true;toast("تقبّل الله، اكتمل الهدف الجماعي ✓");}
 var g=GRP(),hide=g.hide&&g.hide[grpCur.id];
 var hb=$("#akghide");if(hb)hb.textContent=hide?"إظهار الأرقام":"إخفاء الأرقام";
 var box=$("#akgmem");if(!box)return;
 var fb=FB(),myid=fb&&fb.user()?fb.user().uid:"";
 box.innerHTML=grpCur.members.length?grpCur.members.map(function(m){
  var cnt=(hide&&m.uid!==myid)?'<span class="muted" style="font-size:12px">مشارك</span>':'<b>'+n(m.count)+'</b>';
  return '<div class="row sp" style="padding:7px 0;border-bottom:1px solid var(--line)"><span>'+esc(m.name)+(m.uid===myid?' <span class="pill">أنتَ</span>':'')+'</span>'+cnt+'</div>';}).join(""):'<p class="muted">لا مشاركات بعد.</p>';}
function grpBump(k){var fb=FB();if(!fb||!grpCur)return;
 var nv=Math.max(0,grpCur.mine+k);grpCur.mine=nv;
 var g=GRP();g.grpn[grpCur.id]=nv;save();
 var mm=$("#akgmine");if(mm)mm.textContent=n(nv);
 if(k>0){vib(12);beep();}else{try{navigator.vibrate&&navigator.vibrate(10);}catch(e){}}
 clearTimeout(grpW);grpW=setTimeout(function(){
  fb.setDoc(fb.doc(fb.db(),"akgroups",grpCur.id,"members",fb.user().uid),{count:nv,updatedAt:Date.now()},{merge:true}).catch(function(){toast("تعذر حفظ العدد الآن، يُعاد إرساله مع أول تغيير");});
 },700);}

/* ====== التوجيه ====== */
window.pgAdhkar=function(p){p=p||[];AK();endSeq();grpStopListen();var r=p[0]||"";
 if(r==="cal")return pageCal();
 if(r==="grp"&&p[1])return pageGrpOne(p[1]);
 if(r==="grp")return pageGrp();
 if(r==="dash")return pageDash();
 if(r==="rem")return pageRem();
 if(r==="occ"&&p[1]!==undefined)return pageOccList(+p[1]);
 if(r==="occ")return pageOcc();
 if(r==="gen")return pageGen();
 if(r==="i"&&p[1]&&IDX[p[1]])return pageItem(IDX[p[1]]);
 if(r==="fav")return pageFav();
 if(r==="list"&&p[1])return pageList(decodeURIComponent(p[1]));
 if(r&&D.items[r])return pageCat(r);
 return pageHome();};
/* إعادة الرسم إن كان القسم معروضًا بالفعل (تحميل مباشر على رابط القسم) */
try{if(/^#\/adhkar/.test(location.hash))route();}catch(e){}
})();
