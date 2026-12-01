/* جسر التطبيق: يعمل فقط داخل تطبيق الجوال (Capacitor). لا يُحمَّل في المتصفح. */
(function(){
  const C=window.Capacitor;
  if(!C||!C.isNativePlatform||!C.isNativePlatform())return;
  /* صفحة بعيدة لا تحمّل حزمة Capacitor، فنكلّم الجسر الأصلي مباشرة */
  const call=(m,o)=>C.nativePromise("LocalNotifications",m,o||{});
  const LN=typeof C.nativePromise==="function"?{checkPermissions:()=>call("checkPermissions"),requestPermissions:()=>call("requestPermissions"),getPending:()=>call("getPending"),cancel:o=>call("cancel",o),createChannel:o=>call("createChannel",o),schedule:o=>call("schedule",o),checkExactNotificationSetting:()=>call("checkExactNotificationSetting"),changeExactNotificationSetting:()=>call("changeExactNotificationSetting")}:null;
  if(!LN||typeof ST==="undefined"||typeof dayTimes!=="function")return;
  const IOS=(typeof C.getPlatform==="function"&&C.getPlatform()==="ios")||/iPhone|iPad|iPod/.test(navigator.userAgent||"");
  /* أندرويد: حتى 300 تنبيه مجدول (٣٠ يومًا). آيفون: النظام يحتفظ بـ 64 فقط، فنحجز 60 ونترك الباقي للنظام */
  const MAXN=IOS?60:300,DAYS=30,SND=IOS?{a1:"adhan_a1.caf",a4:"adhan_a4.caf"}:{a1:"adhan_a1.mp3",a4:"adhan_a4.mp3"};
  let lastSig="",busy=false,chDone={};
  const chFor=()=>{const k=ST.alarm&&ST.alarm.adhan;return SND[k]?"adhan_"+k:"adhan_beep";};
  function wanted(){
    const out=[];
    const L=curLoc();
    const ak=ST.ak&&ST.ak.rem;
    for(let d=0;d<DAYS;d++){
      const parts=localParts(Date.now()+d*864e5,L.tz);
      if(ST.alarm&&ST.alarm.on){
      const tm=dayTimes(parts);
      for(const k of FIVE){
        if(!ST.alarm.per[k]||isNaN(tm[k]))continue;
        const at=tm[k];
        if(ST.alarm.pre>0){const ap=at-ST.alarm.pre*6e4;if(ap>Date.now()+5e3)out.push({at:ap,title:"اقترب موعد "+PN[k],body:"بعد "+n(ST.alarm.pre)+" دقيقة",key:k+"p"});}
        if(at>Date.now()+5e3)out.push({at:at,title:"حان الآن موعد صلاة "+PN[k],body:fmtTime(at,L.tz),key:k});
      }
      const h=ST.hifz;
      if(h&&h.remind&&h.remind.on&&tm[h.remind.after]){const at=tm[h.remind.after]+h.remind.min*6e4;if(at>Date.now()+5e3)out.push({at:at,title:"وقت الحفظ",body:"جلسة الحفظ والمراجعة اليوم",key:"hifz"});}
      }
      if(ak&&ak.on){
        const defs=[["morning","أذكار الصباح","حان وقت ورد الصباح"],["evening","أذكار المساء","حان وقت ورد المساء"],["sleep","أذكار النوم","قبل أن تنامي: أذكار النوم"]];
        if(ak.leftoverOn)defs.push(["leftover","ورد اليوم","جولة هادئة على أوراد اليوم: أكملتَ أم بقي شيء؟"]);
        for(const df of defs){
          const tv=ak[df[0]];if(!tv)continue;
          const hm2=String(tv).split(":");const hh=+hm2[0],mm=+hm2[1];
          if(isNaN(hh)||isNaN(mm))continue;
          const off=tzOffset(L.tz,parts.year,parts.month,parts.day);
          const at=Date.UTC(parts.year,parts.month-1,parts.day)+(hh+mm/60-off)*36e5;
          if(at>Date.now()+5e3)out.push({at:at,title:df[1],body:df[2],key:"ak_"+df[0],plain:1});
        }
      }
    }
    out.sort((a,b)=>a.at-b.at);
    const res=out.slice(0,MAXN-1);
    /* آخر خانة: تنبيه تجديد قبل نفاد الجدول بيوم ونصف، لأن الجدول لا يتجدد إلا بفتح التطبيق */
    if(res.length){const last=res[res.length-1].at,rt=Math.max(Date.now()+36e5,last-36e5*36);if(rt<last)res.push({at:rt,title:"افتح وِرد لتجديد تنبيهات الأذان",body:"افتح التطبيق مرة واحدة ليستمر وصول الأذان والتذكيرات",key:"renew",plain:1});res.sort((a,b)=>a.at-b.at);}
    return res;
  }
  function nid(at,key){let h=0;const s=key+":"+Math.round(at/6e4);for(let i=0;i<s.length;i++)h=(h*31+s.charCodeAt(i))|0;return Math.abs(h)%2000000000+1;}
  async function perms(){
    let p=await LN.checkPermissions();
    if(p.display==="prompt"||p.display==="prompt-with-rationale")p=await LN.requestPermissions();
    if(p.display!=="granted")return false;
    try{if(LN.checkExactNotificationSetting){const e=await LN.checkExactNotificationSetting();if(e&&e.exact_alarm==="prompt"&&LN.changeExactNotificationSetting)await LN.changeExactNotificationSetting();}}catch(e){}
    return true;
  }
  async function sync(force){
    if(busy)return;
    const w=wanted(),sig=JSON.stringify([w.map(x=>x.key+x.at),ST.alarm&&ST.alarm.on]);
    if(!force&&sig===lastSig)return;
    busy=true;
    try{
      const pend=await LN.getPending();
      if(pend&&pend.notifications&&pend.notifications.length)await LN.cancel({notifications:pend.notifications.map(x=>({id:x.id}))});
      if(w.length){
        if(!(await perms())){lastSig="";return;}
        const CH=chFor(),snd=SND[ST.alarm.adhan];
        if(!IOS&&!chDone[CH]&&LN.createChannel){try{const o={id:CH,name:snd?"الأذان":"تنبيه الصلاة",description:"تنبيهات الأذان والتذكير",importance:5,visibility:1,vibration:true};if(snd)o.sound=snd;await LN.createChannel(o);chDone[CH]=1;}catch(e){}}
        const mk=x=>{const o={id:nid(x.at,x.key),title:x.title,body:x.body,schedule:{at:new Date(x.at).toISOString(),allowWhileIdle:true}};if(IOS){if(snd&&!x.plain)o.sound=snd;}else o.channelId=x.plain?"adhan_beep":CH;return o;};
        if(!IOS&&w.some(x=>x.plain)&&!chDone.adhan_beep&&LN.createChannel){try{await LN.createChannel({id:"adhan_beep",name:"تنبيه الصلاة",description:"تنبيهات الأذان والتذكير",importance:5,visibility:1,vibration:true});chDone.adhan_beep=1;}catch(e){}}
        await LN.schedule({notifications:w.map(mk)});
        window.__nativeAdhan=true;
      }
      lastSig=sig;
    }catch(e){console.error("app-bridge",e);}
    finally{busy=false;}
  }
  /* الأذان يصل كإشعار صوتي من النظام، فلا نشغّل ملف الصفحة معه حتى لا يتداخل صوتان */
  if(typeof playAdhan==="function"){const orig=playAdhan;window.playAdhan=function(){if(window.__nativeAdhan&&ST.alarm&&ST.alarm.on){try{alarmNote("الأذان يصلك الآن كإشعار صوتي من الجوال.");}catch(e){}return;}return orig.apply(this,arguments);};}
  window.__appBridge={sync:sync,wanted:wanted};
  setTimeout(()=>sync(true),2500);
  setInterval(()=>sync(false),30000);
  document.addEventListener("visibilitychange",()=>{if(document.visibilityState==="visible")sync(false);});
})();
