/* ===== المساجد القريبة مني — بيانات OpenStreetMap عبر Overpass، خريطة Leaflet ===== */
(function(){
"use strict";
/* خوادم Overpass العالمية: تُجرّب معًا ويُؤخذ أول ردّ صحيح فيه بيانات، فلا يعطّل خادمٌ متعطّل البحث. مهلة كل خادم قصيرة، ثم محاولة ثانية بنطاق أقرب لأن الخوادم ترفض النطاقات الكبيرة في المدن المزدحمة */
var OVP_GLOBAL=["https://maps.vk.com/osm/tools/overpass/api/interpreter","https://overpass-api.de/api/interpreter","https://overpass.private.coffee/api/interpreter"];
/* خوادم إقليمية يومية التحديث: تُجرّب أولًا عندما يقع مركز المنطقة داخل تغطيتها */
var OVP_REGIONAL=[{s:-35,n:37.5,w:-18,e:34.5,url:"https://ovp.dresel.systems/api-af/interpreter"},{s:5,n:78,w:34.5,e:180,url:"https://ovp.dresel.systems/api-as/interpreter"}];
/* نطاق لقطة مصر المحفوظة مع الموقع (شبكة أمان عند تعذّر كل الخوادم) */
var EG_BOX={s:22,n:31.8,w:24.7,e:36.9};
var NOM="https://nominatim.openstreetmap.org/search";
var TILE_URL="https://tile.openstreetmap.org/{z}/{x}/{y}.png";
var TILE_ATTR='&copy; <a href="https://www.openstreetmap.org/copyright">مساهمو OpenStreetMap</a>';
var LFT_CSS="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
var LFT_CSS_SRI="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
var LFT_JS="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
var LFT_JS_SRI="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";
var RADII=[[1,"١ كم"],[3,"٣ كم"],[5,"٥ كم"],[10,"١٠ كم"],[25,"أوسع"]];
var CACHE_TTL=24*3600*1000;

var MQ={lat:null,lng:null,label:"",radius:5,mode:"list",list:[],loading:false,err:"",note:"",map:null,leafletOk:null,searched:false};

/* ---------- أدوات ---------- */
function hav(a,b,c,d){var R=6371,p=Math.PI/180,dLa=(c-a)*p,dLo=(d-b)*p;
 var h=Math.sin(dLa/2)*Math.sin(dLa/2)+Math.cos(a*p)*Math.cos(c*p)*Math.sin(dLo/2)*Math.sin(dLo/2);
 return 2*R*Math.asin(Math.sqrt(h));}
function fmtD(km){return km<1?n(Math.round(km*1000))+" م":String(n(Math.round(km*10)/10)).replace(".","٫")+" كم";}
/* شبكة تقريبية ~5.5 كم: يُطلب من Overpass مركز الخلية لا الموقع الدقيق، بتغطية تكفي النطاق من أي طرف */
function gridOf(lat,lng){return [Math.round(lat*20)/20,Math.round(lng*20)/20];}
function cacheGet(k,stale){try{var x=JSON.parse(localStorage.getItem("wird.mq."+k)||"null");if(x&&(stale||Date.now()-x.at<(x.ttl||CACHE_TTL)))return x.v;}catch(e){}return null;}
function cacheSet(k,v,ttl){try{localStorage.setItem("wird.mq."+k,JSON.stringify({at:Date.now(),ttl:ttl||0,v:v}));}catch(e){}}
function qs(s,r){return (r||document).querySelector(s);}
function qsa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}

/* ---------- جلب بيانات المساجد من Overpass مع تدوير الخوادم ---------- */
function ovpQuery(lat,lng,rKm){
 return "[out:json][timeout:25];nwr(around:"+(rKm*1000)+","+lat+","+lng+")[amenity=place_of_worship][religion=muslim];out tags center;";
}
async function ovpFetch(lat,lng,rKm){
 var g=gridOf(lat,lng),need=rKm+0.5,key=g[0]+","+g[1];
 var cached=cacheGet(key);
 if(cached&&cached.cov>=need)return {els:cached.els,fromCache:true};
 var q=ovpQuery(g[0],g[1],need);
 /* الأولوية للبلاطات المحفوظة (نفس موقع التطبيق، فورية وتعمل من أي بلد)، ثم تحديث حي في الخلفية */
 var tl=null;try{tl=await tilesFor(lat,lng,need);}catch(e){tl=null;}
 if(tl)return {els:tl.els,tiles:true,date:tl.ts,refresh:function(){return ovpLive(g[0],g[1],q).then(function(j){var e2=(j.elements||[]).map(normEl).filter(Boolean);cacheSet(key,{cov:need,els:e2},e2.length?0:600000);return e2;});}};
 try{
  var j=await ovpLive(g[0],g[1],q);
  var els=(j.elements||[]).map(normEl).filter(Boolean);
  cacheSet(key,{cov:need,els:els},els.length?0:600000);
  return {els:els,fromCache:false,narrow:j.__narrow||0};
 }catch(e){
  /* كل الخوادم تعذّرت: اللقطة المحفوظة مسبقًا تغطي مصر كشبكة أمان */
  if(lat>=EG_BOX.s&&lat<=EG_BOX.n&&lng>=EG_BOX.w&&lng<=EG_BOX.e){
   var els2=await egyptSnapshot(g,need);
   cacheSet(key,{cov:need,els:els2},els2.length?0:600000);
   return {els:els2,snapshot:true};
  }
  throw e;
 }
}
function ovpEndpoints(lat,lng){
 var list=OVP_GLOBAL.slice();
 OVP_REGIONAL.forEach(function(r){if(lat>=r.s&&lat<=r.n&&lng>=r.w&&lng<=r.e)list.unshift(r.url);});
 return list;
}
function ovpTry(url,q,ms){
 return new Promise(function(resolve,reject){
  var ctl=new AbortController();
  var to=setTimeout(function(){ctl.abort();},ms||8000);
  fetch(url,{method:"POST",body:"data="+encodeURIComponent(q),headers:{"Content-Type":"application/x-www-form-urlencoded"},signal:ctl.signal})
  .then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.json();})
  .then(function(jj){clearTimeout(to);if(!jj||!jj.elements)throw new Error("bad");var ts=jj.osm3s&&jj.osm3s.timestamp_osm_base,ok=typeof ts==="string"&&/^20\d\d-\d\d-\d\dT\d\d:\d\d/.test(ts),dt=ok?Date.parse(ts):NaN;if(!ok||!(dt>0)||Math.abs(Date.now()-dt)>7*864e5)throw new Error("stale");resolve(jj);})
  .catch(function(e){clearTimeout(to);reject(e);});
 });
}
function ovpRace(eps,q,ms){
 return new Promise(function(resolve,reject){
  var left=eps.length,settled=false,err=null,empty=null;
  if(!left)return reject(new Error("no endpoints"));
  eps.forEach(function(u){
   ovpTry(u,q,ms).then(function(j){
    if(settled)return;
    if(j&&j.elements&&j.elements.length){settled=true;resolve(j);return;}
    /* ردّ فارغ لا يُعتمد إلا إذا فرغت كل الخوادم: قد يكون خادمًا ناقص البيانات */
    empty=j;left--;if(left<=0&&!settled){settled=true;if(empty)resolve(empty);else reject(err||new Error("overpass"));}
   }).catch(function(e){
    err=e;left--;if(left<=0&&!settled){settled=true;if(empty)resolve(empty);else reject(err||new Error("overpass"));}
   });
  });
 });
}
async function ovpLive(gLat,gLng,q){
 var eps=ovpEndpoints(gLat,gLng),err=null,narrow=null;
 var wide=ovpRace(eps,q,12000);
 /* في المدن المزدحمة ترفض الخوادم النطاق الواسع: نبدأ محاولة بنطاق ٤ كم بعد ٦ ثوانٍ بدل الانتظار حتى نهاية المهلة */
 var timer=setTimeout(function(){narrow=ovpRace(eps,ovpQuery(gLat,gLng,4),12000);narrow.then(function(j){if(j)j.__narrow=4;}).catch(function(){});},6000);
 try{var jw=await wide;clearTimeout(timer);return jw;}catch(e){err=e;}
 clearTimeout(timer);
 if(!narrow){narrow=ovpRace(eps,ovpQuery(gLat,gLng,4),12000);narrow.then(function(j){if(j)j.__narrow=4;}).catch(function(){});}
 try{var j=await narrow;if(j)j.__narrow=4;return j;}catch(e2){err=e2;}
 throw err||new Error("overpass");
}
/* بلاطات مساجد العالم: ملفات ثابتة 1°×1° داخل الموقع، يُحمَّل منها ما يغطي النطاق فقط */
function tilesFor(lat,lng,need){
 if(!MQ._cov)MQ._cov=fetch("tiles/cover.json").then(function(r){if(!r.ok)throw new Error("cov");return r.json();}).catch(function(){MQ._cov=null;throw new Error("cov");});
 return MQ._cov.then(async function(cv){
  var dLa=need/111,dLo=need/(111*Math.max(0.2,Math.cos(lat*Math.PI/180)));
  var a=Math.floor(lat-dLa),b=Math.floor(lat+dLa),c=Math.floor(lng-dLo),d=Math.floor(lng+dLo),ks=[];
  if(a<-90||b>89||c<-180||d>179)return null;
  if((b-a+1)*(d-c+1)>40)return null;
  for(var i=a;i<=b;i++)for(var j=c;j<=d;j++){
   var bk=(Math.floor(i/5)*5)+"_"+(Math.floor(j/5)*5);
   if(cv.done.indexOf(bk)<0)return null;
   ks.push(i+"_"+j);
  }
  var parts=await Promise.all(ks.map(function(k){return fetch("tiles/"+k+".json").then(function(r){if(r.status===404)return {e:[]};if(!r.ok)throw new Error("tile");return r.json();});}));
  var els=[];
  parts.forEach(function(p){(p.e||[]).forEach(function(r){var t=r[5]?Object.assign({},r[5]):{};if(r[4])t.name=r[4];els.push({id:["node","way","relation"][r[0]]+"/"+r[1],name:r[4]||"",lat:r[2],lng:r[3],tags:t});});});
  return {els:els,ts:cv.ts};
 });
}
/* لقطة OpenStreetMap لمساجد مصر، مخزنة على جهاز المستخدم بعد أول تحميل */
async function egyptSnapshot(g,need){
 if(!MQ._egP){
  MQ._egP=new Promise(function(resolve,reject){
   var c=cacheGet("egsnap-v1");
   if(c){resolve(c);return;}
   fetch("mosques-eg.json").then(function(r){if(!r.ok)throw new Error("snap");return r.json();})
   .then(function(j){cacheSet("egsnap-v1",j,30*864e5);resolve(j);}).catch(reject);
  });
  MQ._egP.catch(function(){MQ._egP=null;});
 }
 var j=await MQ._egP;
 return (j.elements||[]).map(normEl).filter(Boolean).filter(function(el){return hav(g[0],g[1],el.lat,el.lng)<=need+2;});
}
function normEl(el){
 var lat=el.lat!=null?el.lat:(el.center&&el.center.lat),lng=el.lon!=null?el.lon:(el.center&&el.center.lon);
 if(lat==null||lng==null)return null;
 var t=el.tags||{};
 return {id:el.type+"/"+el.id,name:t["name:ar"]||t.name||"",lat:lat,lng:lng,tags:t};
}

/* ---------- بحث يدوي عن منطقة (Nominatim) ---------- */
async function areaSearch(q){
 var key="nom:"+q,c=cacheGet(key);if(c)return c;
 var r=await fetch(NOM+"?format=jsonv2&accept-language=ar&limit=6&q="+encodeURIComponent(q));
 var j=await r.json();
 var out=(j||[]).map(function(x){return {name:x.display_name,lat:+x.lat,lng:+x.lon};});
 cacheSet(key,out,out.length?0:600000);return out;
}

/* ---------- Leaflet كسول التحميل ---------- */
function loadLeaflet(){
 if(window.L)return Promise.resolve();
 if(MQ.leafletOk===false)return Promise.reject(new Error("leaflet"));
 if(MQ._lftP)return MQ._lftP;
 MQ._lftP=new Promise(function(res,rej){
  var l=document.createElement("link");l.rel="stylesheet";l.href=LFT_CSS;l.integrity=LFT_CSS_SRI;l.crossOrigin="";document.head.appendChild(l);
  var s=document.createElement("script");s.src=LFT_JS;s.integrity=LFT_JS_SRI;s.crossOrigin="";
  s.onload=function(){res();};s.onerror=function(){MQ.leafletOk=false;rej(new Error("leaflet"));};
  document.head.appendChild(s);
 });
 return MQ._lftP;
}

/* ---------- الحالة والموقع ---------- */
function useCurLoc(){
 var L=curLoc();
 if(L&&!L.def){MQ.lat=L.lat;MQ.lng=L.lng;MQ.label=L.name||"موقعك";return true;}
 return false;
}
function explainThenLocate(){
 var m=modal('<h3>تحديد موقعك</h3><p class="muted" style="line-height:2">نحتاج موقعك لعرض أقرب المساجد إليك مرتبة بالمسافة الفعلية. موقعك الدقيق يبقى على جهازك ولا يُحفظ ولا يُرسل لأي جهة؛ خوادم خرائط OpenStreetMap العامة تستقبل مركز منطقة تقريبية (نحو ٥ كم) لجلب بيانات المساجد فقط، ولا تستقبل موقعك الدقيق. ولا يُرسل موقعك الدقيق لخدمة خارجية إلا إذا ضغطت «الاتجاهات» صراحة، وسيظهر تنبيه يوضح ذلك قبل الإرسال. يمكنك بدلًا من ذلك كتابة اسم منطقتك يدويًا.</p><div class="row"><button class="btn" id="mqGo" style="flex:1">تحديد موقعي</button><button class="btn soft" id="mqMan" style="flex:1">كتابة المنطقة يدويًا</button></div>');
 qs("#mqGo",m).onclick=function(){m.close();locateLive();};
 qs("#mqMan",m).onclick=function(){m.close();manualArea();};
}
async function locateLive(){
 MQ.loading=true;MQ.err="";render();
 try{
  var p=await new Promise(function(res,rej){navigator.geolocation.getCurrentPosition(res,rej,{enableHighAccuracy:true,timeout:20000,maximumAge:60000});});
  MQ.lat=p.coords.latitude;MQ.lng=p.coords.longitude;MQ.label="موقعك الحالي";
  loadMosques();
 }catch(e){
  MQ.loading=false;
  MQ.err=(e&&e.code===1)?"رُفض إذن الموقع. يمكنك السماح من إعدادات المتصفح، أو كتابة منطقتك يدويًا.":"تعذّر تحديد الموقع. يمكنك كتابة منطقتك يدويًا.";
  render();
 }
}
function manualArea(){
 var m=modal('<h3>ابحث عن منطقتك</h3><p class="muted">اكتب اسم المنطقة أو المدينة (مثال: دمياط الجديدة).</p><input id="mqQ" style="width:100%;padding:10px;border:1px solid var(--line);border-radius:12px;font:inherit" placeholder="اسم المنطقة أو العنوان"><div id="mqRes" style="margin-top:8px"></div>');
 qs("#mqQ",m).addEventListener("keydown",async function(e){
  if(e.key!=="Enter")return;
  var q=e.target.value.trim();if(!q)return;
  qs("#mqRes",m).innerHTML='<p class="muted">جارٍ البحث…</p>';
  try{
   var r=await areaSearch(q);
   qs("#mqRes",m).innerHTML=r.length?r.map(function(c,i){return '<button class="btn soft" style="width:100%;margin:4px 0;text-align:start" data-i="'+i+'">'+esc(c.name)+'</button>';}).join(""):'<p class="muted">لا نتائج. جرّب اسمًا أدق.</p>';
   qsa("#mqRes button",m).forEach(function(b){b.onclick=function(){
    var c=r[+b.dataset.i];MQ.lat=c.lat;MQ.lng=c.lng;MQ.label=c.name.split("،")[0];m.close();loadMosques();
   };});
  }catch(e){qs("#mqRes",m).innerHTML='<p class="muted">تعذّر البحث، تأكد من الاتصال.</p>';}
 });
}

/* ---------- تحميل المساجد ---------- */
async function loadMosques(){
 MQ.loading=true;MQ.err="";MQ.note="";MQ.searched=true;render();
 try{
  var out=await ovpFetch(MQ.lat,MQ.lng,MQ.radius);
  MQ.list=out.els.map(function(el){el.d=hav(MQ.lat,MQ.lng,el.lat,el.lng);return el;})
   .filter(function(el){return el.d<=MQ.radius+0.05;})
   .sort(function(a,b){return a.d-b.d;});
  if(out.tiles)MQ.note="بيانات OpenStreetMap المحفوظة مسبقًا ("+out.date+")، ويجري تحديثها من الخوادم الحية في الخلفية.";
  if(out.narrow&&!out.tiles)MQ.note="المنطقة مزدحمة ببيانات كثيرة، فعُرِضت المساجد ضمن نطاق "+n(out.narrow)+" كم. وسّع النطاق أو أعد المحاولة لاحقًا.";
  if(out.snapshot)MQ.note="بيانات محفوظة: تعذّر الوصول لخوادم الخرائط الآن، وتُعرض بيانات OpenStreetMap المحفوظة مسبقًا لمصر (آخر تحديث ٣٠ نوفمبر ٢٠٢٦). قد لا تشمل كل المساجد، والمسافات محسوبة من موقعك الحالي.";
  MQ.err=MQ.list.length?"":(out.tiles?"لا توجد مساجد موثقة في OpenStreetMap ضمن هذا النطاق. جرّب نطاقًا أوسع.":out.snapshot?"لا توجد مساجد في البيانات المحفوظة مسبقًا ضمن هذا النطاق. جرّب نطاقًا أوسع، أو أعد المحاولة لاحقًا.":"لا توجد مساجد موثقة في OpenStreetMap ضمن هذا النطاق. جرّب نطاقًا أوسع.");
 }catch(e){
  var g2=gridOf(MQ.lat,MQ.lng),st=cacheGet(g2[0]+","+g2[1],true);
  if(st&&st.els&&st.els.length){
   MQ.list=st.els.map(function(el){el.d=hav(MQ.lat,MQ.lng,el.lat,el.lng);return el;})
    .filter(function(el){return el.d<=MQ.radius+0.05;})
    .sort(function(a,b){return a.d-b.d;});
   MQ.err=MQ.list.length?"":"تعذّر جلب بيانات المساجد الآن (ضغط على خوادم الخرائط أو ضعف اتصال). أعد المحاولة بعد قليل.";
   MQ.note=MQ.list.length?"تعذّر التحديث الآن — تُعرض نتائج سابقة محفوظة على جهازك.":"";
  }else{
   MQ.list=[];MQ.err="تعذّر جلب بيانات المساجد الآن (ضغط على خوادم الخرائط أو ضعف اتصال). أعد المحاولة بعد قليل.";MQ.note="";
   /* محاولة تلقائية واحدة بعد ثلاث ثوانٍ: خوادم الخرائط كثيرًا ما تتعافى فورًا */
   if(!MQ.autoTried){MQ.autoTried=true;setTimeout(function(){if(location.hash.indexOf("#/mosques")===0)loadMosques();},3000);}
  }
 }
 MQ.loading=false;render();
 if(out&&out.tiles&&out.refresh){
  var tok=MQ._tok=(MQ._tok||0)+1,la=MQ.lat,ln=MQ.lng,rd=MQ.radius;
  out.refresh().then(function(e2){
   if(tok!==MQ._tok||la!==MQ.lat||ln!==MQ.lng||rd!==MQ.radius)return;
   var l2=e2.map(function(el){el.d=hav(MQ.lat,MQ.lng,el.lat,el.lng);return el;}).filter(function(el){return el.d<=MQ.radius+0.05;}).sort(function(a,b){return a.d-b.d;});
   MQ.list=l2;MQ.err=l2.length?"":"لا توجد مساجد موثقة في OpenStreetMap ضمن هذا النطاق. جرّب نطاقًا أوسع.";MQ.note="تم تحديث القائمة من خوادم OpenStreetMap الحية.";render();
  }).catch(function(){});
 }
}

/* ---------- العرض ---------- */
function mosqueCard(el){
 var t=el.tags,addr=t["addr:full"]||[t["addr:street"],t["addr:district"],t["addr:city"]].filter(Boolean).join("، ");
 return '<div class="card mq-item" data-id="'+esc(el.id)+'">'
 +'<div class="row sp"><b>'+(el.name?esc(el.name):'مسجد <span class="muted" style="font-weight:400">(بدون اسم موثق)</span>')+'</b><span class="pill">'+fmtD(el.d)+'</span></div>'
 +(addr?'<p class="muted" style="margin:4px 0 0">'+esc(addr)+'</p>':'')
 +'<div class="row" style="margin-top:8px;gap:6px"><button class="btn soft sm" data-mqdet="'+esc(el.id)+'">التفاصيل</button><button class="btn soft sm" data-mqfav="'+esc(el.id)+'" title="حفظ في المفضلة">'+(favIs(el.id)?"★":"☆")+'</button></div></div>';
}
function radiusChips(){
 return RADII.map(function(r){return '<button class="ak-chip'+(MQ.radius===r[0]?" main":"")+'" data-r="'+r[0]+'">'+r[1]+'</button>';}).join("");
}
function render(){
 var view=qs("#app");if(!view)return;
 var h='<button class="ak-back" id="mqback">← المزيد</button><h1>المساجد القريبة مني</h1>';
 h+='<div class="card"><div class="row sp"><div><b>'+(MQ.label?esc(MQ.label):"لم يُحدد الموقع بعد")+'</b>'
  +(MQ.label?'<div class="muted" style="font-size:12.5px">المسافات تُحسب من هذا الموقع</div>':'<div class="muted" style="font-size:12.5px">حدد موقعك لعرض أقرب المساجد بالمسافة الفعلية</div>')
  +'</div><button class="btn sm" id="mqloc">تحديد موقعي</button></div>'
  +(MQ.label?'<div class="row" style="margin-top:8px;gap:6px"><button class="btn soft sm" id="mqref">تحديث الموقع</button><button class="btn soft sm" id="mqman">تغيير المنطقة</button></div>':'')
  +'</div>';
 if(MQ.lat!=null){
  h+='<div class="row" style="gap:6px;flex-wrap:wrap;margin:10px 0">'+radiusChips()+'</div>';
  h+='<div class="tabs" style="display:flex;gap:6px;margin-bottom:10px"><button data-md="list" class="'+(MQ.mode==="list"?"on":"")+'">القائمة</button><button data-md="map" class="'+(MQ.mode==="map"?"on":"")+'">الخريطة</button><button data-md="fav" class="'+(MQ.mode==="fav"?"on":"")+'">المفضلة</button></div>';
  if(MQ.loading){h+='<div class="card"><p class="muted" style="margin:0">جارٍ البحث عن المساجد القريبة…</p></div>';}
  else if(MQ.mode==="fav"){h+=favView();}
  else if(MQ.err){h+='<div class="card"><p class="muted" style="margin:0 0 8px">'+esc(MQ.err)+'</p><button class="btn soft sm" id="mqretry">إعادة المحاولة</button></div>';}
  else if(MQ.mode==="map"){h+='<div id="mqmap" style="height:60vh;border-radius:18px;border:1px solid var(--line);overflow:hidden"></div><div id="mqmapnote"></div>';}
  else{h+=MQ.note?'<p class="muted" style="font-size:12px">'+esc(MQ.note)+'</p>':'';h+=MQ.list.map(mosqueCard).join("");h+='<div class="card" style="text-align:center"><div class="row" style="gap:6px;justify-content:center;flex-wrap:wrap"><button class="btn soft sm" id="mqassist">اسأل مساعد المساجد</button><button class="btn soft sm" id="mqsuggest">الإبلاغ أو اقتراح مسجد</button></div></div>';}
 }
 view.innerHTML=h;
 qs("#mqback").onclick=function(){location.hash="#/more";};
 qs("#mqloc").onclick=explainThenLocate;
 var rf=qs("#mqref");if(rf)rf.onclick=locateLive;
 var mn=qs("#mqman");if(mn)mn.onclick=manualArea;
 qsa("[data-r]",view).forEach(function(b){b.onclick=function(){MQ.radius=+b.dataset.r;if(MQ.lat!=null)loadMosques();else render();};});
 qsa("[data-md]",view).forEach(function(b){b.onclick=function(){MQ.mode=b.dataset.md;render();};});
 qsa("[data-mqdet]",view).forEach(function(b){b.onclick=function(){showDetail(b.dataset.mqdet);};});
 qsa("[data-mqfav]",view).forEach(function(b){b.onclick=function(){favToggle(b.dataset.mqfav);};});
 qsa("[data-mqopen]",view).forEach(function(b){b.onclick=function(){openSaved(b.dataset.mqopen);};});
 var cr=qs("#mqclearrec");if(cr)cr.onclick=function(){try{localStorage.removeItem("wird.mq.recent");}catch(e){}render();};
 var rt2=qs("#mqretry");if(rt2)rt2.onclick=function(){loadMosques();};
 var as=qs("#mqassist");if(as)as.onclick=assistantModal;
 var sg=qs("#mqsuggest");if(sg)sg.onclick=function(){reportModal(null);};
 if(MQ.mode==="map"&&MQ.lat!=null&&!MQ.loading&&!MQ.err)renderMap();
}

/* ---------- الخريطة ---------- */
async function renderMap(){
 try{await loadLeaflet();}catch(e){
  var elx=qs("#mqmap");if(elx)elx.innerHTML='<div class="card" style="margin:0"><p class="muted" style="margin:0">تعذّر تحميل الخريطة. القائمة تعمل بشكل كامل.</p></div>';return;
 }
 var el=qs("#mqmap");if(!el)return;
 if(MQ.map){MQ.map.remove();MQ.map=null;}
 var z=MQ.radius<=1?15:MQ.radius<=3?14:MQ.radius<=5?13:MQ.radius<=10?12:11;
 var map=L.map(el,{attributionControl:true}).setView([MQ.lat,MQ.lng],z);
 MQ.map=map;
 L.tileLayer(TILE_URL,{maxZoom:19,attribution:TILE_ATTR}).addTo(map);
 L.circleMarker([MQ.lat,MQ.lng],{radius:8,color:"#fff",weight:2,fillColor:"#b18a2e",fillOpacity:1}).addTo(map).bindTooltip("موقعك");
 MQ.list.forEach(function(m){
  var mk=L.circleMarker([m.lat,m.lng],{radius:7,color:"#fff",weight:1.5,fillColor:"#15574e",fillOpacity:.95}).addTo(map);
  mk.bindTooltip((m.name||"مسجد")+" — "+fmtD(m.d));
  mk.on("click",function(){showDetail(m.id);});
 });
 if(MQ.list.length)map.fitBounds(map.getBounds().pad(0.05));
 var note=qs("#mqmapnote");
 if(note)note.innerHTML='<p class="muted" style="font-size:12.5px;text-align:center;margin:8px 0 0">'+n(MQ.list.length)+' مسجدًا ضمن النطاق · بيانات OpenStreetMap</p>';
}

/* ---------- التفاصيل ---------- */
function showDetail(id){
 var m=MQ.list.find(function(x){return x.id===id;})||favGet().find(function(x){return x.id===id;})||recGet().find(function(x){return x.id===id;});
 if(m)showDetailObj(m);
}
function showDetailObj(m){
 recPush(m);
 var t=m.tags||{},rows=[];
 function row(k,v){if(v)rows.push('<div class="row sp" style="border-bottom:1px solid var(--line);padding:6px 0"><span class="muted">'+k+'</span><b style="text-align:end">'+v+'</b></div>');}
 row("الاسم",m.name?esc(m.name):"غير موثق");
 if(m.d!=null)row("المسافة",fmtD(m.d));
 row("العنوان",t["addr:full"]||[t["addr:street"],t["addr:district"],t["addr:city"]].filter(Boolean).map(esc).join("، ")||null);
 row("الهاتف",t.phone?esc(t.phone):null);
 row("الموقع الإلكتروني",t.website?'<a href="'+esc(t.website)+'" target="_blank" rel="noopener">رابط</a>':null);
 row("مواعيد العمل",t.opening_hours?esc(t.opening_hours):null);
 row("مصلى للنساء",t.female==="yes"?"موثق في الخريطة":t.female==="no"?"لا يوجد حسب الخريطة":null);
 row("دورات مياه",t.toilets==="yes"?"موثق في الخريطة":null);
 row("دخول كراسي متحركة",t.wheelchair==="yes"?"موثق في الخريطة":null);
 var acts='<div class="row" style="margin-top:10px;gap:6px;flex-wrap:wrap">'
 +'<button class="btn sm" id="mqRoute">الاتجاهات</button>'
 +'<button class="btn soft sm" id="mqFav">'+(favIs(m.id)?"★ في المفضلة":"☆ حفظ")+'</button>'
 +'<button class="btn soft sm" id="mqShare">مشاركة</button>'
 +'<button class="btn soft sm" id="mqCopy">نسخ الموقع</button>'
 +'<button class="btn soft sm" id="mqRep">الإبلاغ عن خطأ</button></div>';
 var md=modal('<h3>'+(m.name?esc(m.name):"مسجد")+'</h3>'+rows.join("")+acts+'<p class="muted" style="font-size:12px;margin-top:8px">المصدر: OpenStreetMap — تُعرض المرافق فقط عند توثيقها.</p>');
 qs("#mqRoute",md).onclick=function(){md.close();routeModal(m);};
 qs("#mqFav",md).onclick=function(){md.close();favToggle(m.id,m);};
 qs("#mqShare",md).onclick=function(){shareMosque(m);};
 qs("#mqCopy",md).onclick=function(){copyMosque(m);};
 qs("#mqRep",md).onclick=function(){md.close();reportModal(m);};
}

/* ---------- المفضلة والأخيرة (محليًا على الجهاز فقط) ---------- */
function favGet(){try{return JSON.parse(localStorage.getItem("wird.mq.fav")||"[]");}catch(e){return [];}}
function favSet(a){try{localStorage.setItem("wird.mq.fav",JSON.stringify(a.slice(0,50)));}catch(e){}}
function favIs(id){return favGet().some(function(x){return x.id===id;});}
function favToggle(id,obj){var a=favGet(),i=a.findIndex(function(x){return x.id===id;});
 if(i>=0){a.splice(i,1);toast("أُزيل من المفضلة.");}
 else{var m=obj||MQ.list.find(function(x){return x.id===id;})||recGet().find(function(x){return x.id===id;});
  if(!m)return;a.unshift({id:m.id,name:m.name,lat:m.lat,lng:m.lng,tags:m.tags,at:Date.now()});toast("حُفظ في المفضلة.");}
 favSet(a);render();}
function recGet(){try{return JSON.parse(localStorage.getItem("wird.mq.recent")||"[]");}catch(e){return [];}}
function recPush(m){try{var a=recGet().filter(function(x){return x.id!==m.id;});a.unshift({id:m.id,name:m.name,lat:m.lat,lng:m.lng,tags:m.tags,at:Date.now()});localStorage.setItem("wird.mq.recent",JSON.stringify(a.slice(0,8)));}catch(e){}}
function openSaved(id){var m=favGet().find(function(x){return x.id===id;})||recGet().find(function(x){return x.id===id;});if(m)showDetailObj(m);}
function savedCard(m){
 var d=(MQ.lat!=null)?hav(MQ.lat,MQ.lng,m.lat,m.lng):null;
 return '<div class="card mq-item"><div class="row sp"><b>'+(m.name?esc(m.name):'مسجد <span class="muted" style="font-weight:400">(بدون اسم موثق)</span>')+'</b>'+(d!=null?'<span class="pill">'+fmtD(d)+'</span>':'')+'</div>'
 +'<div class="row" style="margin-top:8px;gap:6px"><button class="btn soft sm" data-mqopen="'+esc(m.id)+'">التفاصيل</button><button class="btn soft sm" data-mqfav="'+esc(m.id)+'">'+(favIs(m.id)?"★":"☆")+'</button></div></div>';
}
function favView(){
 var favs=favGet(),recs=recGet(),h="";
 if(!favs.length&&!recs.length)return '<div class="card"><p class="muted" style="margin:0">لا مساجد محفوظة بعد. اضغط ☆ بجانب أي مسجد لحفظه هنا.</p></div>';
 if(favs.length)h+='<h3 style="margin:6px 0">المفضلة</h3>'+favs.map(savedCard).join("");
 if(recs.length)h+='<div class="row sp" style="margin-top:10px"><h3 style="margin:6px 0">شوهدت مؤخرًا</h3><button class="btn soft sm" id="mqclearrec">محو</button></div>'+recs.map(savedCard).join("");
 return h;
}

/* ---------- مشاركة ونسخ ---------- */
function mqPinUrl(m){return "https://www.openstreetmap.org/?mlat="+m.lat+"&mlon="+m.lng+"#map=18/"+m.lat+"/"+m.lng;}
function copyText(txt,ok){
 if(navigator.clipboard&&navigator.clipboard.writeText){navigator.clipboard.writeText(txt).then(function(){toast(ok);},function(){toast("تعذّر النسخ.");});}
 else{var ta=document.createElement("textarea");ta.value=txt;ta.style.position="fixed";ta.style.opacity="0";document.body.appendChild(ta);ta.select();try{document.execCommand("copy");toast(ok);}catch(e){toast("تعذّر النسخ.");}ta.remove();}
}
function shareMosque(m){
 var url=mqPinUrl(m),txt=(m.name||"مسجد")+" — "+url;
 if(navigator.share){navigator.share({title:m.name||"مسجد",text:txt,url:url}).catch(function(){});}
 else copyText(txt,"نُسخ رابط المسجد.");
}
function copyMosque(m){
 var t=m.tags||{},addr=t["addr:full"]||[t["addr:street"],t["addr:district"],t["addr:city"]].filter(Boolean).join("، ");
 copyText((m.name||"مسجد")+(addr?" — "+addr:"")+"\n"+mqPinUrl(m),"نُسخ العنوان والموقع.");
}

/* ---------- الاتجاهات (OSRM عبر خوادم FOSSGIS) ---------- */
function routeModal(m){
 if(MQ.lat==null){modal('<h3>الاتجاهات</h3><p class="muted">حدد موقعك أولًا لحساب المسار.</p>');return;}
 var mm=modal('<h3>الاتجاهات إلى '+(m.name?esc(m.name):"المسجد")+'</h3>'
 +'<p class="muted" style="line-height:2;font-size:13px">لحساب المسار تُرسل إحداثيات نقطتي البداية والنهاية فقط إلى خدمة توجيه عامة (FOSSGIS/OSRM)، وقد تحتفظ الخدمة بسجلات فنية للطلبات وفق <a href="https://routing.openstreetmap.de/about.html" target="_blank" rel="noopener">سياستها</a>. لا يغادر موقعك الدقيق جهازك إلا بعد اختيارك وسيلة التنقل. «خرائط Google» يفتح الملاحة على جهازك دون إرسال موقعك من هنا.</p>'
 +'<div class="row" style="gap:6px;flex-wrap:wrap"><button class="btn sm" data-rt="foot">مشيًا</button><button class="btn sm" data-rt="car">بالسيارة</button><button class="btn sm" data-rt="bike">بالدراجة</button><button class="btn soft sm" id="mqGmaps">فتح في خرائط Google</button></div>'
 +'<div id="mqRtOut" style="margin-top:10px"></div>');
 qsa("[data-rt]",mm).forEach(function(b){b.onclick=function(){fetchRoute(m,b.dataset.rt,qs("#mqRtOut",mm));};});
 qs("#mqGmaps",mm).onclick=function(){window.open("https://www.google.com/maps/dir/?api=1&destination="+m.lat+","+m.lng,"_blank","noopener");};
}
function fetchRoute(m,mode,out){
 out.innerHTML='<p class="muted">جارٍ حساب المسار…</p>';
 var url="https://routing.openstreetmap.de/routed-"+mode+"/route/v1/driving/"+MQ.lng+","+MQ.lat+";"+m.lng+","+m.lat+"?overview=false&steps=true";
 fetch(url).then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.json();}).then(function(j){
  var rt=j&&j.routes&&j.routes[0];if(!rt)throw new Error("no route");
  var km=rt.distance/1000,min=Math.max(1,Math.round(rt.duration/60));
  var steps=(rt.legs&&rt.legs[0]&&rt.legs[0].steps)||[];
  var modeAr=mode==="foot"?"مشيًا":mode==="bike"?"بالدراجة":"بالسيارة";
  var h='<div class="card" style="margin:0"><div class="row sp"><b>'+fmtD(km)+' '+modeAr+'</b><span class="pill">'+n(min)+' دقيقة تقريبًا</span></div>';
  var txtSteps=steps.filter(function(s){return (s.maneuver&&s.maneuver.type)!=="arrive";});
  if(txtSteps.length)h+='<ol style="margin:8px 18px 0;padding:0;line-height:2">'+txtSteps.map(function(s){return '<li>'+esc(stepAr(s))+'</li>';}).join("")+'</ol>';
  h+='<p class="muted" style="font-size:12px;margin:8px 0 0">مسافة ووقت تقديريان محسوبان من بيانات الطرق الفعلية (OSRM/FOSSGIS) — قد يختلف الواقع.</p></div>';
  out.innerHTML=h;
 }).catch(function(e){out.innerHTML='<p class="muted">تعذّر حساب المسار الآن. جرّب «فتح في خرائط Google».</p>';});
}
function stepAr(s){
 var mv=s.maneuver||{},ty=mv.type,mo=mv.modifier||"",nm=s.name||"";
 var dir={"left":"يسارًا","right":"يمينًا","slight left":"قليلًا إلى اليسار","slight right":"قليلًا إلى اليمين","sharp left":"بشدة إلى اليسار","sharp right":"بشدة إلى اليمين","uturn":"استدر وعد","straight":"مباشرة"}[mo]||"";
 switch(ty){
  case "depart":return "ابدأ"+(nm?(" في "+nm):"");
  case "arrive":return "تصل إلى وجهتك";
  case "turn":case "end of road":case "fork":return (dir?("اتجه "+dir):"اتبع الطريق")+(nm?(" إلى "+nm):"");
  case "new name":case "continue":return "تابع"+(dir?(" "+dir):"")+(nm?(" في "+nm):"");
  case "roundabout":case "rotary":return "ادخل الدوار ثم اخرج"+(nm?(" نحو "+nm):"");
  case "merge":return "اندمج"+(dir?(" "+dir):"");
  case "on ramp":case "off ramp":return "اسلك المنحدر"+(dir?(" "+dir):"");
  default:return (dir?("اتجه "+dir):"تابع")+(nm?(" إلى "+nm):"");
 }
}

/* ---------- مساعد المساجد: إجابات من البيانات الموثقة فقط ---------- */
var MQ_QS=[
 ["near","ما أقرب مسجد إليّ؟"],
 ["walk","أقرب مسجد مشيًا، كم يستغرق؟"],
 ["open","ما أقرب مسجد مفتوح الآن؟"],
 ["women","مسجد به مصلى للنساء؟"],
 ["toilets","مسجد به دورات مياه؟"],
 ["wudu","مسجد به مكان وضوء؟"],
 ["lessons","مسجد به دروس علم؟"]
];
function mBtn(m){return '<button class="btn soft sm" data-ans="'+esc(m.id)+'" style="margin:4px 4px 0 0">'+(m.name?esc(m.name):"مسجد")+' ('+fmtD(m.d)+')</button>';}
function bindAns(out){qsa("[data-ans]",out).forEach(function(b){b.onclick=function(){showDetail(b.dataset.ans);};});}
function assistantModal(){
 if(MQ.lat==null||(!MQ.list.length&&!MQ.err)){modal('<h3>مساعد المساجد</h3><p class="muted">حدد موقعك وانتظر تحميل القائمة أولًا.</p>');return;}
 var mm=modal('<h3>مساعد المساجد</h3><p class="muted" style="font-size:13px;line-height:2">يجيب فقط من بيانات OpenStreetMap الموثقة لهذه المنطقة، ويوضح حدودها بدل التخمين.</p><div style="display:flex;flex-wrap:wrap;gap:6px">'+MQ_QS.map(function(q){return '<button class="ak-chip" data-q="'+q[0]+'">'+q[1]+'</button>';}).join("")+'</div><div id="mqAns" style="margin-top:10px"></div>');
 qsa("[data-q]",mm).forEach(function(b){b.onclick=function(){answerQ(b.dataset.q,qs("#mqAns",mm));};});
}
function answerQ(k,out){
 var L=MQ.list,h="";
 if(k==="near"){
  if(!L.length)h='<p class="muted">لا مساجد موثقة ضمن النطاق الحالي. وسّع النطاق من الأزرار أعلى الصفحة.</p>';
  else{var m=L[0];h='<p style="line-height:2">أقرب مسجد إليك حسب البيانات: <b>'+(m.name?esc(m.name):"مسجد غير مسمى موثق")+'</b> على بعد '+fmtD(m.d)+'.</p>'+mBtn(m);}
 }
 else if(k==="women"||k==="toilets"){
  var tag=k==="women"?"female":"toilets",label=k==="women"?"مصلى نساء":"دورات مياه";
  var a=L.filter(function(m){return (m.tags||{})[tag]==="yes";});
  h=a.length?('<p style="line-height:2">مساجد موثق في الخريطة أن بها '+label+':</p>'+a.slice(0,5).map(mBtn).join(" "))
   :'<p class="muted" style="line-height:2">لا يوجد في القائمة مسجد موثق في OpenStreetMap أن به '+label+'. هذا لا ينفي وجوده — البيانات التطوعية غير مكتملة.</p>';
 }
 else if(k==="wudu"||k==="lessons"){
  var what=k==="wudu"?"أماكن الوضوء":"دروس العلم";
  h='<p class="muted" style="line-height:2">بيانات OpenStreetMap لا توثق '+what+' لهذه المنطقة، فلا أستطيع الجزم.</p>';
  if(L.length)h+='<p style="line-height:2">أقرب مسجد إليك يمكنك سؤال أهله:</p>'+mBtn(L[0]);
 }
 else if(k==="open"){
  var a=L.filter(function(m){var oh=(m.tags||{}).opening_hours;return oh&&ohOpen(oh);});
  var unk=L.filter(function(m){return !(m.tags||{}).opening_hours;}).length;
  h=a.length?('<p style="line-height:2">مساجد موثق في بياناتها أنها مفتوحة الآن:</p>'+a.slice(0,5).map(mBtn).join(" "))
   :'<p class="muted" style="line-height:2">لا يوجد في القائمة مسجد موثق بمواعيد عمل تؤكد أنه مفتوح الآن.</p>';
  if(unk)h+='<p class="muted" style="font-size:12px;line-height:2">'+n(unk)+' من '+n(L.length)+' مسجدًا في القائمة بلا مواعيد عمل موثقة، فلا يمكن الجزم بحالتها.</p>';
 }
 else if(k==="walk"){
  if(!L.length){out.innerHTML='<p class="muted">لا مساجد موثقة ضمن النطاق الحالي.</p>';return;}
  var m=L[0];
  out.innerHTML='<p class="muted">جارٍ حساب زمن المشي الفعلي…</p>';
  fetch("https://routing.openstreetmap.de/routed-foot/route/v1/driving/"+MQ.lng+","+MQ.lat+";"+m.lng+","+m.lat+"?overview=false")
   .then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.json();})
   .then(function(j){
    var rt=j&&j.routes&&j.routes[0];if(!rt)throw new Error("no route");
    out.innerHTML='<p style="line-height:2">أقرب مسجد مشيًا: <b>'+(m.name?esc(m.name):"مسجد غير مسمى موثق")+'</b> — '+fmtD(rt.distance/1000)+' سيرًا، نحو '+n(Math.max(1,Math.round(rt.duration/60)))+' دقيقة <span class="muted">(تقديري من بيانات الطرق الفعلية)</span>.</p>'+mBtn(m);
    bindAns(out);
   })
   .catch(function(e){out.innerHTML='<p class="muted">تعذّر حساب زمن المشي الآن. أقرب مسجد خطًا مستقيمًا: '+(m.name?esc(m.name):"مسجد")+' ('+fmtD(m.d)+').</p>';bindAns(out);});
  return;
 }
 out.innerHTML=h;bindAns(out);
}
/* قراءة محافظة لمواعيد OSM: 24/7 أو نطاق يومي بسيط مع أيام اختيارية */
var OH_DAYS=["Su","Mo","Tu","We","Th","Fr","Sa"];
function ohOpen(oh){
 oh=String(oh).trim();
 if(/24\s*\/\s*7/.test(oh))return true;
 var m=oh.match(/^(?:([A-Za-z,\-]+)\s+)?(\d{1,2}):(\d{2})-(\d{1,2}):(\d{2})$/);
 if(!m)return false;
 if(m[1]){
  var today=OH_DAYS[new Date().getDay()],toks=m[1].split(","),ok=false;
  for(var i=0;i<toks.length;i++){
   var tk=toks[i];
   if(tk.indexOf("-")>=0){var ab=tk.split("-"),a=OH_DAYS.indexOf(ab[0]),b=OH_DAYS.indexOf(ab[1]),t=OH_DAYS.indexOf(today);
    if(a>=0&&b>=0&&((a<=b&&t>=a&&t<=b)||(a>b&&(t>=a||t<=b))))ok=true;}
   else if(tk===today)ok=true;
  }
  if(!ok)return false;
 }
 var now=new Date(),mins=now.getHours()*60+now.getMinutes();
 var from=(+m[2])*60+(+m[3]),to=(+m[4])*60+(+m[5]);
 return from<=to?(mins>=from&&mins<to):(mins>=from||mins<to);
}

/* ---------- الإبلاغ وتحديث البيانات (مراجعة يدوية قبل الاعتماد) ---------- */
var MQ_REP_TYPES=[["wrong","موقع خاطئ"],["closed","مغلق أو غير موجود"],["new","اقتراح مسجد جديد"],["fac","تحديث مرافق"],["contact","تصحيح هاتف أو عنوان"]];
function reportModal(m){
 var mm=modal('<h3>الإبلاغ وتحديث البيانات</h3>'
 +'<p class="muted" style="font-size:13px;line-height:2">تُراجع البلاغات يدويًا قبل أي اعتماد ولا يُنشر شيء تلقائيًا. البيانات الأصلية مصدرها OpenStreetMap، ويمكنك تحسينها هناك مباشرة أيضًا.</p>'
 +(m?'<p style="margin:4px 0"><b>'+(m.name?esc(m.name):"مسجد")+'</b></p>':'')
 +'<div style="display:flex;flex-wrap:wrap;gap:6px">'+MQ_REP_TYPES.map(function(t,i){return '<button class="ak-chip'+(i===0?" main":"")+'" data-rt2="'+t[0]+'">'+t[1]+'</button>';}).join("")+'</div>'
 +'<textarea id="mqRepTxt" rows="3" style="width:100%;margin-top:8px;padding:10px;border:1px solid var(--line);border-radius:12px;font:inherit" placeholder="اكتب التفاصيل هنا…"></textarea>'
 +'<div class="row" style="margin-top:8px;gap:6px"><button class="btn sm" id="mqRepSend" style="flex:1">إرسال للمراجعة</button></div>'
 +'<div id="mqRepOut" style="margin-top:8px"></div>');
 var kind=MQ_REP_TYPES[0][0];
 qsa("[data-rt2]",mm).forEach(function(b){b.onclick=function(){kind=b.dataset.rt2;qsa("[data-rt2]",mm).forEach(function(x){x.classList.remove("main");});b.classList.add("main");};});
 qs("#mqRepSend",mm).onclick=function(){
  var txt=qs("#mqRepTxt",mm).value.trim(),out=qs("#mqRepOut",mm);
  if(!txt){out.innerHTML='<p class="muted">اكتب التفاصيل أولًا.</p>';return;}
  var rec={kind:kind,text:txt,mosqueId:m?m.id:null,mosqueName:m?(m.name||null):null,lat:m?m.lat:(MQ.lat||null),lng:m?m.lng:(MQ.lng||null),area:MQ.label||null,at:Date.now(),status:"pending"};
  submitReport(rec,out);
 };
}
function submitReport(rec,out){
 var FB=window.__wirdFB,u=FB&&FB.ok&&FB.ok()?FB.user():null;
 if(!u){
  out.innerHTML='<p class="muted" style="line-height:2">الإرسال يحتاج تسجيل الدخول حتى يمكن التحقق من البلاغ ومتابعته.</p><div class="row" style="gap:6px;margin-top:6px"><button class="btn sm" id="mqRepSignin">تسجيل الدخول</button><button class="btn soft sm" id="mqRepCopy">نسخ نص البلاغ</button></div>';
  var si=qs("#mqRepSignin",out);if(si)si.onclick=function(){try{FB.signin();}catch(e){}};
  var cp=qs("#mqRepCopy",out);if(cp)cp.onclick=function(){copyText("["+rec.kind+"] "+(rec.mosqueName||"مسجد جديد")+" ("+(rec.lat||"")+","+(rec.lng||"")+")\n"+rec.text,"نُسخ نص البلاغ.");};
  return;
 }
 out.innerHTML='<p class="muted">جارٍ الإرسال…</p>';
 rec.uid=u.uid;
 var id="mq"+Date.now().toString(36)+Math.random().toString(36).slice(2,7);
 FB.setDoc(FB.doc(FB.db(),"mqreports",id),rec).then(function(){
  out.innerHTML='<p style="line-height:2">أُرسل بلاغك للمراجعة. شكرًا لك.</p>';
 }).catch(function(e){
  out.innerHTML='<p class="muted" style="line-height:2">تعذّر الإرسال الآن. جرّب بعد قليل.</p>';
 });
}

/* ---------- نقطة الدخول ---------- */
window.pgMosques=function(){
 if(MQ.lat==null)useCurLoc();
 if(MQ.lat!=null&&!MQ.searched)loadMosques();else render();
};
/* تحميل مباشر على رابط #/mosques: يعمل هذا الملف بعد استدعاء route الأول */
if(/^#\/?mosques(\/|$)/.test(location.hash))window.pgMosques([]);
})();
