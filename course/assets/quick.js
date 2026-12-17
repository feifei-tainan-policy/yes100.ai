'use strict';
(()=>{
 const tour=$('quickTour'), clip=$('qFilm'), launch=$('quickEntry'), next=$('qAdvance');
 const autoButton=$('qPause'), repeat=$('qReplay'), sound=$('qSound');
 const stages=all('[data-stage]'), panes=all('.qPane'), marks=all('[data-cue]');
 const words=all('[data-word]'), answers=all('[data-answer]');
 let step=0, active=false, paused=false, done=false, textOnly=false, audioReady=false;
 let spent=0, changed=0, timer=0, lastCue=-1, hasUserChoice=false, selected=-1;
 let nextAuto=7.7, own=false, requested=false, playSeq=0, stall=0;
 const spans=[7.7,8,7], before=[0,7.7,15.7], length=22.7;
 // A small, independent player leaves the regular course and test untouched.
 const file='assets/brief.mp4';
 function loadBrief(){
  if(requested)return;
  requested=true;
  const attach=src=>{
   clip.src=src;clip.load();audioReady=true;
   if(active&&step===0&&!paused&&!textOnly)playClip();
  };
  if(location.protocol==='file:'){attach(file);return}
  fetch(file,{priority:'high'}).then(r=>{
   if(!r.ok)throw new Error('preview');
   return r.blob();
  }).then(b=>attach(URL.createObjectURL(b.type==='video/mp4'?b:b.slice(0,b.size,'video/mp4'))))
    .catch(()=>{requested=false;if(active&&step===0)useText()});
 }
 function soundUI(){
  sound.innerHTML=icon(clip.muted?'VolumeX':'Volume2');
  sound.setAttribute('aria-label',clip.muted?'開啟聲音':'靜音');
  sound.title=sound.getAttribute('aria-label');
 }
 function useText(){
  if(!active||step!==0)return;
  ++playSeq;clip.pause();textOnly=true;
  $('qSlow').hidden=false;sound.hidden=true;
  $('qStatus').textContent=paused?'已暫停':'文字示範中';
 }
 function playClip(){
  if(textOnly||paused||!active||step!==0||!audioReady)return;
  const n=++playSeq;
  clip.play().catch(e=>{
   if(playSeq!==n||!active||paused||step!==0||e.name==='AbortError')return;
   if(!clip.muted&&e.name==='NotAllowedError'){
    clip.muted=true;soundUI();playClip();
   }else useText();
  });
 }
 function cue(t){
  const n=t<2.94?-1:t<3.98?0:t<5.55?1:2;
  if(n===lastCue)return;
  lastCue=n;
  $('qSpoken').textContent=['現在把三段合在一起。','請回覆','研習出席名單','6 月 12 日前'][n+1];
  marks.forEach((m,k)=>m.classList.toggle('lit',k===n));
 }
 function syncButtons(){
  autoButton.hidden=done;
  autoButton.innerHTML=icon(paused?'Play':'Pause')+(paused?'繼續':'暫停');
  autoButton.setAttribute('aria-label',paused?'繼續自動示範':'暫停自動示範');
  repeat.hidden=!done;
  next.textContent=step===0?'試寫主旨':step===1?'進入測驗':'回到完整課程';
  $('qStatus').textContent=done?(own?'體驗完成':'示範完成，可自行作答'):paused?'已暫停，可自行操作':step===0?(textOnly?'文字示範中':'自動示範中，可隨時操作'):step===1?'可點選，也可看示範':'試答 1 題，不列入成績';
 }
 function meter(){
  const pct=done?100:Math.min(100,(before[step]+Math.min(spans[step],spent))/length*100);
  $('qFill').style.width=pct+'%';
 }
 function pause(flag){
  paused=flag;
  if(step===0){
   if(paused){++playSeq;clip.pause()}
   else playClip();
  }
  changed=performance.now();syncButtons();
 }
 function choose(i,demo=false){
  hasUserChoice=true;selected=i;
  const w=$('qWord');
  w.textContent=words[i].textContent;
  w.classList.toggle('good',i===1);
  words.forEach((b,k)=>{
   b.setAttribute('aria-pressed',String(k===i));
   b.classList.toggle('good',i===1&&k===i);
   b.classList.toggle('bad',i===0&&k===i)
  });
  $('qTip').textContent=(demo?'示範｜':'')+(i===1?'期限清楚，收件人知道最晚哪天要補交。':'「儘快」沒有說明日期。試試另一個選項。');
  if(!demo){
   nextAuto=spent+(i?3.8:6);
   if(!paused)$('qStatus').textContent=i?'接著試答一題':'可再選一次';
  }
 }
 function answer(i,demo=false){
  done=true;own=!demo;
  const box=$('qResult');
  answers.forEach((b,j)=>{
   b.classList.toggle('good',j===0);b.classList.toggle('bad',i===1&&j===1);
   b.setAttribute('aria-pressed',String(!demo&&i===j));
  });
  box.classList.toggle('retry',i===1);
  const title=demo?'解答示範｜選 A':i===0?'答對了！':'再看一次｜正確答案是 A';
  box.innerHTML='<strong>'+title+'</strong>6 月 12 日是回覆期限，應寫在主旨。6 月 20 日是研習日，放在內文即可。';
  syncButtons();meter();
 }
 function show(i,manual=false){
  ++playSeq;clip.pause();step=i;spent=stall=0;lastCue=-2;changed=performance.now();
  done=own=textOnly=hasUserChoice=false;selected=-1;nextAuto=spans[i];
  stages.forEach((button,k)=>{
   if(k===i)button.setAttribute('aria-current','step');else button.removeAttribute('aria-current');
   panes[k].hidden=k!==i;
  });
  if(i===0){
   $('qSlow').hidden=true;sound.hidden=false;cue(0);soundUI();
   if(!requested)loadBrief();
   if(audioReady){clip.currentTime=0;playClip()}
  }else{
   (i===1?words:answers).forEach(b=>{b.classList.remove('good','bad');b.setAttribute('aria-pressed','false')});
   if(i===1){
    $('qWord').textContent='請選擇';$('qWord').classList.remove('good');
    $('qTip').textContent='同仁最晚需在 6 月 10 日補交資料。';
   }else{
    $('qResult').textContent='選一個答案，立即看解析。';
    $('qResult').classList.remove('retry');
   }
  }
  if(manual&&i===2)nextAuto=9;
  tour.scrollTop=0;
  syncButtons();meter();
 }
 function tick(){
  const now=performance.now(),delta=Math.min(.5,(now-changed)/1000);changed=now;
  if(!active||!tour.open||paused||done||document.hidden)return;
  if(step===0){
   if(!textOnly){
    if(clip.currentTime>spent+.001)stall=0;else stall+=delta;
    if(audioReady)spent=Math.max(spent,clip.currentTime);
    if(stall>2.4)useText();
   }else spent+=delta;
   cue(spent);
   if(spent>=7.66||(!textOnly&&clip.ended))show(1);
  }else{
   spent+=delta;
   if(step===1){
    if(!hasUserChoice&&spent>=4)choose(1,true);
    if(spent>=nextAuto){
     if(selected===0){choose(1,true);nextAuto=spent+2.5}
     else show(2);
    }
   }else if(spent>=nextAuto)answer(0,true);
  }
  meter();
 }
 autoButton.onclick=()=>pause(!paused);
 sound.onclick=()=>{clip.muted=!clip.muted;soundUI();if(!paused&&clip.paused)playClip()};
 stages.forEach((b,i)=>b.onclick=()=>{if(done)paused=false;show(i,true)});
 next.onclick=()=>{if(step===2)tour.close();else show(step+1,true)};
 repeat.onclick=()=>{paused=false;show(0);autoButton.focus({preventScroll:true})};
 words.forEach((b,i)=>b.onclick=()=>choose(i));
 answers.forEach((b,i)=>b.onclick=()=>answer(i));
 launch.onclick=()=>{
  showDialog('quickTour');active=true;paused=false;clip.muted=media.muted;
  show(0);clearInterval(timer);timer=setInterval(tick,70);
 };
 tour.addEventListener('close',()=>{
  active=false;++playSeq;clearInterval(timer);clip.pause();launch.focus({preventScroll:true});
 });
 clip.addEventListener('error',()=>{if(active&&step===0&&!textOnly)useText()});
 document.addEventListener('visibilitychange',()=>{if(active&&document.hidden&&!done)pause(true)});
 window.addEventListener('pagehide',()=>{if(tour.open)tour.close()});
 loadBrief();
})();