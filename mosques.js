/* ===== المساجد القريبة مني — بيانات OpenStreetMap عبر Overpass، خريطة Leaflet ===== */
(function(){
"use strict";
var OVP=[["https://maps.mail.ru/osm/tools/overpass/api/interpreter","POST"],["https://overpass-api.de/api/interpreter","POST"],["https://overpass.kumi.systems/api/interpreter","POST"],["https://overpass.private.coffee/api/interpreter","POST"],["https://overpass.osm.ch/api/interpreter","GET"],["https://overpass.openstreetmap.ru/api/interpreter","GET"]];
var NOM="https://nominatim.openstreetmap.org/search";
var TILE_URL="https://tile.openstreetmap.org/{z}/{x}/{y}.png";
var TILE_ATTR='&copy; <a href="https://www.openstreetmap.org/copyright">مساهمو OpenStreetMap</a>';
var LFT_CSS="https://unpkg.com/leaflet@1.9.4/dist/leaflet.css";
var LFT_CSS_SRI="sha256-p4NxAoJBhIIN+hmNHrzRCf9tD/miZyoHS5obTRR9BMY=";
var LFT_JS="https://unpkg.com/leaflet@1.9.4/dist/leaflet.js";
var LFT_JS_SRI="sha256-20nQCchB9co0qIjJZRGuk2/Z9VM+kNiyxNV1lvTlZBo=";
var RADII=[[1,"١ كم"],[3,"٣ كم"],[5,"٥ كم"],[10,"١٠ كم"],[25,"أوسع"]];
var CACHE_TTL=24*3600*1000;

var MQ={lat:null,lng:null,label:"",radius:5,mode:"list",list:[],loading:false,err:"",map:null,leafletOk:null,searched:false};

/* ---------- أدوات ---------- */
function hav(a,b,c,d){var R=6371,p=Math.PI/180,dLa=(c-a)*p,dLo=(d-b)*p;
 var h=Math.sin(dLa/2)*Math.sin(dLa/2)+Math.cos(a*p)*Math.cos(c*p)*Math.sin(dLo/2)*Math.sin(dLo/2);
 return 2*R*Math.asin(Math.sqrt(h));}
function fmtD(km){return km<1?n(Math.round(km*1000))+" م":String(n(Math.round(km*10)/10)).replace(".","٫")+" كم";}
/* شبكة تقريبية ~5.5 كم: يُطلب من Overpass مركز الخلية لا الموقع الدقيق، بتغطية تكفي النطاق من أي طرف */
function gridOf(lat,lng){return [Math.round(lat*20)/20,Math.round(lng*20)/20];}
function cacheGet(k){try{var x=JSON.parse(localStorage.getItem("wird.mq."+k)||"null");if(x&&Date.now()-x.at<(x.ttl||CACHE_TTL))return x.v;}catch(e){}return null;}
function cacheSet(k,v,ttl){try{localStorage.setItem("wird.mq."+k,JSON.stringify({at:Date.now(),ttl:ttl||0,v:v}));}catch(e){}}
function qs(s,r){return (r||document).querySelector(s);}
function qsa(s,r){return Array.prototype.slice.call((r||document).querySelectorAll(s));}

/* ---------- جلب بيانات المساجد من Overpass مع تدوير الخوادم ---------- */
function ovpQuery(lat,lng,rKm){
 return "[out:json][timeout:25];nwr(around:"+(rKm*1000)+","+lat+","+lng+")[amenity=place_of_worship][religion=muslim];out tags center;";
}
async function ovpFetch(lat,lng,rKm){
 var g=gridOf(lat,lng),need=rKm+4,key=g[0]+","+g[1];
 var cached=cacheGet(key);
 if(cached&&cached.cov>=need)return {els:cached.els,fromCache:true};
 var q=ovpQuery(g[0],g[1],need);
 /* سباق بين الخوادم: أول رد ناجح يكسب (الخوادم العامة تضغط أحيانًا) */
 var j=await new Promise(function(resolve,reject){
  var pending=OVP.length,fails=[];
  OVP.forEach(function(ep){
   var u=ep[0],m=ep[1];
   var ctl=new AbortController();
   var to=setTimeout(function(){ctl.abort();},25000);
   fetch(m==="GET"?u+"?data="+encodeURIComponent(q):u,m==="GET"?{signal:ctl.signal}:{method:"POST",body:"data="+encodeURIComponent(q),headers:{"Content-Type":"application/x-www-form-urlencoded"},signal:ctl.signal})
   .then(function(r){if(!r.ok)throw new Error("HTTP "+r.status);return r.json();})
   .then(function(jj){clearTimeout(to);if(!jj||!jj.elements)throw new Error("bad");var ts=jj.osm3s&&jj.osm3s.timestamp_osm_base,ok=typeof ts==="string"&&/^20\d\d-\d\d-\d\dT\d\d:\d\d/.test(ts),dt=ok?Date.parse(ts):NaN;if(!ok||!(dt>0)||Math.abs(Date.now()-dt)>7*864e5)throw new Error("stale");resolve(jj);})
   .catch(function(e){clearTimeout(to);fails.push(e);if(--pending===0)reject(fails[0]||new Error("overpass"));});
  });
 });
 var els=(j.elements||[]).map(normEl).filter(Boolean);
 cacheSet(key,{cov:need,els:els},els.length?0:600000);
 return {els:els,fromCache:false};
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
 MQ.loading=true;MQ.err="";MQ.searched=true;render();
 try{
  var out=await ovpFetch(MQ.lat,MQ.lng,MQ.radius);
  MQ.list=out.els.map(function(el){el.d=hav(MQ.lat,MQ.lng,el.lat,el.lng);return el;})
   .filter(function(el){return el.d<=MQ.radius+0.05;})
   .sort(function(a,b){return a.d-b.d;});
  MQ.err=MQ.list.length?"":"لا توجد مساجد موثقة في OpenStreetMap ضمن هذا النطاق. جرّب نطاقًا أوسع.";
 }catch(e){
  MQ.list=[];MQ.err="تعذّر جلب بيانات المساجد الآن (ضغط على خوادم الخرائط أو ضعف اتصال). أعد المحاولة بعد قليل.";
 }
 MQ.loading=false;render();
}

/* ---------- العرض ---------- */
function mosqueCard(el){
 var t=el.tags,addr=t["addr:full"]||[t["addr:street"],t["addr:district"],t["addr:city"]].filter(Boolean).join("، ");
 return '<div class="card mq-item" data-id="'+esc(el.id)+'">'
 +'<div class="row sp"><b>'+(el.name?esc(el.name):'مسجد <span class="muted" style="font-weight:400">(بدون اسم موثق)</span>')+'</b><span class="pill">'+fmtD(el.d)+'</span></div>'
 +(addr?'<p class="muted" style="margin:4px 0 0">'+esc(addr)+'</p>':'')
 +'<div class="row" style="margin-top:8px;gap:6px"><button class="btn soft sm" data-mqdet="'+esc(el.id)+'">التفاصيل</button></div></div>';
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
  h+='<div class="tabs" style="display:flex;gap:6px;margin-bottom:10px"><button data-md="list" class="'+(MQ.mode==="list"?"on":"")+'">القائمة</button><button data-md="map" class="'+(MQ.mode==="map"?"on":"")+'">الخريطة</button></div>';
  if(MQ.loading){h+='<div class="card"><p class="muted" style="margin:0">جارٍ البحث عن المساجد القريبة…</p></div>';}
  else if(MQ.err){h+='<div class="card"><p class="muted" style="margin:0">'+esc(MQ.err)+'</p></div>';}
  else if(MQ.mode==="map"){h+='<div id="mqmap" style="height:60vh;border-radius:18px;border:1px solid var(--line);overflow:hidden"></div><div id="mqmapnote"></div>';}
  else{h+=MQ.list.map(mosqueCard).join("");}
 }
 view.innerHTML=h;
 qs("#mqback").onclick=function(){location.hash="#/more";};
 qs("#mqloc").onclick=explainThenLocate;
 var rf=qs("#mqref");if(rf)rf.onclick=locateLive;
 var mn=qs("#mqman");if(mn)mn.onclick=manualArea;
 qsa("[data-r]",view).forEach(function(b){b.onclick=function(){MQ.radius=+b.dataset.r;if(MQ.lat!=null)loadMosques();else render();};});
 qsa("[data-md]",view).forEach(function(b){b.onclick=function(){MQ.mode=b.dataset.md;render();};});
 qsa("[data-mqdet]",view).forEach(function(b){b.onclick=function(){showDetail(b.dataset.mqdet);};});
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
 var m=MQ.list.find(function(x){return x.id===id;});if(!m)return;
 var t=m.tags,rows=[];
 function row(k,v){if(v)rows.push('<div class="row sp" style="border-bottom:1px solid var(--line);padding:6px 0"><span class="muted">'+k+'</span><b style="text-align:end">'+v+'</b></div>');}
 row("الاسم",m.name?esc(m.name):"غير موثق");
 row("المسافة",fmtD(m.d));
 row("العنوان",t["addr:full"]||[t["addr:street"],t["addr:district"],t["addr:city"]].filter(Boolean).map(esc).join("، ")||null);
 row("الهاتف",t.phone?esc(t.phone):null);
 row("الموقع الإلكتروني",t.website?'<a href="'+esc(t.website)+'" target="_blank" rel="noopener">رابط</a>':null);
 row("مواعيد العمل",t.opening_hours?esc(t.opening_hours):null);
 row("مصلى للنساء",t.female==="yes"?"موثق في الخريطة":t.female==="no"?"لا يوجد حسب الخريطة":null);
 row("دورات مياه",t.toilets==="yes"?"موثق في الخريطة":null);
 row("دخول كراسي متحركة",t.wheelchair==="yes"?"موثق في الخريطة":null);
 if(!rows.length)rows.push('<p class="muted">لا تفاصيل موثقة لهذا المسجد في OpenStreetMap بعد.</p>');
 modal('<h3>'+(m.name?esc(m.name):"مسجد")+'</h3>'+rows.join("")+'<p class="muted" style="font-size:12px;margin-top:8px">المصدر: OpenStreetMap — تُعرض المرافق فقط عند توثيقها.</p>');
}

/* ---------- نقطة الدخول ---------- */
window.pgMosques=function(){
 if(MQ.lat==null)useCurLoc();
 if(MQ.lat!=null&&!MQ.searched)loadMosques();else render();
};
/* تحميل مباشر على رابط #/mosques: يعمل هذا الملف بعد استدعاء route الأول */
if(/^#\/?mosques(\/|$)/.test(location.hash))window.pgMosques([]);
})();
