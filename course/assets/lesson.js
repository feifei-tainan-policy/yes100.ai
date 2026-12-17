'use strict';
const $ = id => document.getElementById(id);
const all = selector => [...document.querySelectorAll(selector)];
const media = $('film');
const icon = name => '<svg aria-hidden="true" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round">'+shapes[name].map(([tag,attrs])=>'<'+tag+' '+Object.entries(attrs).map(([k,v])=>k+'="'+v+'"').join(' ')+'/>').join('')+'</svg>';
all('[data-icon]').forEach(el => el.outerHTML = icon(el.dataset.icon));
const slides = [
 [
  ['先看收件匣','「研習通知」只說了主題。讀者還要打開信，才知道是否需要回覆。','先想：收件人讀完，要做什麼？'],
  ['先寫行動，再補事項','讓對方回信就寫「請回覆」，只分享資訊可寫「供參考」。事項要明確到能直接處理。','請回覆｜研習出席名單'],
  ['用明確日期收尾','把「盡快」換成期限。回覆期限寫在主旨，活動日期留在內文。','請回覆｜研習出席名單｜6 月 12 日前']
 ],
 [
  ['開頭先提出請求','把目的和請求放在第一段。截止時間寫到幾點，讓收件人能直接安排工作。','為統計研習人數，請在 6 月 12 日下午 5 點前回覆出席名單。'],
  ['活動資訊獨立成段','把活動的日期、時間和地點放在一起。標明是研習當天，讓讀者能跟回覆期限分開看。','研習時間：6 月 20 日上午 9 點。地點：301 會議室。'],
  ['提供可以照著寫的格式','說明回覆管道、欄位及無人出席的處理方式。附件名稱要和實際檔名一致。','請直接回覆本信，列出姓名、單位。無人出席也請回覆「無」。']
 ],
 [
  ['分清楚收件人與副本','需採取行動的人放「收件人」，僅需知悉的放「副本」。遇到同名同事時，核對單位和完整信箱。','確認：這位林小安是研習組的承辦人嗎？'],
  ['打開檔案，對照日期','確認「研習議程.pdf」是核定版本，並逐項核對主旨、內文和附件的日期。','6 月 12 日下午 5 點前回覆，6 月 20 日上午 9 點參加研習。'],
  ['用收件人的權限測試','分享連結前，確認指定對象能開啟。只需閱讀的文件，開放檢視即可。','最後看一遍：回覆什麼、怎麼回覆、最晚何時回覆？']
 ]
];
const summaries = [
 [
  ['先說行動','要對方回信就寫「請回覆」，只分享資訊則用「供參考」。'],
  ['寫明事項','把「研習通知」改成「研習出席名單」，讓對方知道要準備什麼。'],
  ['加上期限','改寫後的主旨是「請回覆｜研習出席名單｜6 月 12 日前」。']
 ],
 [
  ['第一段寫目的','說明為何需要回覆，並將期限交代到幾月幾日、幾點。'],
  ['第二段寫活動','研習在 6 月 20 日上午 9 點舉行，地點為 301 會議室。'],
  ['第三段寫做法','直接回覆姓名和單位。無人參加也要回覆「無」。']
 ],
 [
  ['核對對象','確認收件人和副本的角色，並核對同名同事的單位與信箱。'],
  ['打開附件','檢查名稱、版本和日期，分清回覆截止日與研習日。'],
  ['測試權限','分享連結前先確認對方能開啟，僅需閱讀時就設定為檢視。']
 ]
];
const quizItems = [
 ['要在指定日期前收齊出席名單，哪一個主旨最清楚？',['研習相關事項','請回覆｜研習出席名單｜6 月 12 日前','重要！請立即查看'],1,'主旨同時寫明行動、事項和回覆期限。'],
 ['文件只供同仁閱讀，不需要回覆。主旨適合用什麼開頭？',['請回覆','請填報','供參考'],2,'「供參考」讓讀者知道只需閱讀。'],
 ['「請盡快補交」少了哪項有助安排工作的資訊？',['明確的截止日期','寄件者的職稱','附件的檔案大小'],0,'用具體日期和時間取代「盡快」。'],
 ['哪一句最適合放在邀請回覆的第一段？',['本單位歷年辦理多場研習。','為統計人數，請於 6 月 12 日下午 5 點前回覆出席名單。','相關資料請自行參考。'],1,'先說目的和請求，再補充背景。'],
 ['研習在 6 月 20 日舉行，6 月 12 日前收齊名單。主旨應優先放哪個日期？',['6 月 20 日','寄信當日','6 月 12 日'],2,'收件人的第一個行動是回覆名單，主旨要凸顯回覆期限。'],
 ['哪一種回覆說明最能減少再次追問？',['請直接回信列出姓名、單位，無人出席請回覆「無」。','請配合辦理。','有意參加的人請聯絡。'],0,'交代回覆管道、必填欄位和無人出席的情況。'],
 ['主管只需知悉，承辦人負責提供名單。通常應如何安排？',['主管放收件人，承辦人放副本','承辦人放收件人，主管放副本','兩人都只放副本'],1,'需要行動的人列為收件人，只需知悉的人列入副本。'],
 ['通訊錄出現兩位姓名相同的同仁，應該怎麼選？',['選最近聯絡的人','把兩人都加進收件人','核對單位及完整電子信箱'],2,'核對實際身分和信箱，可降低誤寄機會。'],
 ['資料夾裡有多份研習議程，寄出前最可靠的做法是什麼？',['打開實際附上的檔案，對照核定版本與日期。','只檢查副檔名。','選檔案最大的一份。'],0,'檔名相近仍可能是不同版本，要核對附件內容。'],
 ['收件人只需閱讀雲端講義，哪個設定最合適？',['任何人皆可編輯','指定對象可檢視，並以相同權限測試能否開啟。','只確認擁有者能打開即可。'],1,'只開放需要的權限，並從收件人的角度實測。']
];
const pad = n => String(n).padStart(2,'0');
const formatTime = t => pad(Math.floor(t/60))+':'+pad(Math.floor(t%60));
const total = curriculum.reduce((s,c)=>s+c.duration,0);
const key = 'dingzhan.mail.v1';
let persistent = true;
let saved;
try {
 localStorage.setItem(key+'.test','1');
 localStorage.removeItem(key+'.test');
 saved = JSON.parse(localStorage.getItem(key) || 'null');
} catch { persistent=false }
const state = saved && Array.isArray(saved.times) && Array.isArray(saved.viewed) && Array.isArray(saved.answers) ? saved :
 {index:0,times:[0,0,0],viewed:[[],[],[]],cc:true,rate:1,answers:[],quizFinished:false,split:false};
const persist = () => {
 try {localStorage.setItem(key, JSON.stringify(state))} catch {persistent=false}
};
let index = state.index;
let elapsed=0;
let tab='tabSummary';
let slide=-1;
let tick=-1;
let quietTimer;
let loading=false;
let subtitles=[];
let nativeTrack;
let nativeMode=false;
const chapter = () => curriculum[index];
const currentSlide = () => Math.floor(chapter().cues.reduce((last,entry,k)=>entry.at<=media.currentTime+.01?k:last,0)/3);
const watched = i => state.viewed[i].length;
function renderNavigation(){
 $('chapterList').innerHTML=curriculum.map((ch,i)=>{
  const current=i===index;
  const checked=watched(i)>=ch.duration-1;
  return '<button class="chapter" data-lesson="'+i+'" aria-current="'+current+'"><span class="circle">'+(current?icon(media.paused?'Play':'Pause'):pad(i+1))+'</span><span><b>'+ch.title+'</b><small>'+formatTime(ch.duration)+'</small></span>'+(checked?'<span aria-label="已看完" class="ok">'+icon('CircleCheck')+'</span>':'')+'</button>';
 }).join('');
 $('prevChapter').disabled=index===0;
 const last=index===curriculum.length-1;
 $('nextChapter').querySelector('span').textContent=last?'課後測驗':'下一章';
 $('nextChapter').setAttribute('aria-label',last?'開始課後測驗':'下一章');
 progress();
}
function progress(){
 const seconds=state.viewed.reduce((n,values)=>n+values.length,0);
 const pct=seconds===total?100:Math.floor(seconds/total*100);
 $('percent').textContent=pct+'%';
 document.querySelector('.progress>div').style.width=pct+'%';
 document.querySelector('.progress').setAttribute('aria-valuenow',pct);
}
function mode(compare){
 state.split=compare;
 $('courseGrid').classList.toggle('split',compare);
 $('outline').hidden=compare;
 $('material').hidden=!compare;
 $('plain').setAttribute('aria-pressed',!compare);
 $('compare').setAttribute('aria-pressed',compare);
 slide=-1;
 syncSlides();
 persist();
}
$('plain').onclick=()=>mode(false);
$('compare').onclick=()=>mode(true);
function syncSlides(){
 if(!state.split)return;
 const now=currentSlide();
 if(slide===now)return;
 slide=now;
 const [label,body,sample]=slides[index][slide];
 $('slideNo').textContent=pad(slide+1)+' / 03';
 $('slideContent').innerHTML='<small>第 '+pad(index+1)+' 章　'+chapter().title+'</small><h3>'+label+'</h3><p>'+body+'</p><blockquote>'+sample+'</blockquote>';
 $('slideDots').innerHTML=slides[index].map((_,i)=>'<i class="'+(i===slide?'active':'')+'"></i>').join('');
 $('prevSlide').disabled=slide===0;
 $('nextSlide').disabled=slide===2;
}
$('prevSlide').onclick=()=>seekTo(chapter().cues[(slide-1)*3].at);
$('nextSlide').onclick=()=>seekTo(chapter().cues[(slide+1)*3].at);
function notes(id){
 tab=id;
 all('#tabs button').forEach(n=>{n.setAttribute('aria-selected',n.id===tab);n.tabIndex=n.id===tab?0:-1});
 $('content').setAttribute('aria-labelledby',tab);
 if(tab==='tabSummary') $('content').innerHTML='<ul class="takeaways">'+summaries[index].map(([title,desc])=>'<li><div><b>'+title+'</b>'+desc+'</div></li>').join('')+'</ul>';
 if(tab==='tabSummary'&&index===0){
  $('content').insertAdjacentHTML('beforeend','<button class="exercise" id="rewrite">'+icon('ListChecks')+'動手改寫主旨'+icon('ChevronRight')+'</button>');
  $('rewrite').onclick=buildMail;
 }
 if(tab==='tabScript'){
  $('content').innerHTML='<div class="transcript">'+chapter().cues.map(({t,at},i)=>'<button data-at="'+i+'"><time>'+formatTime(at)+'</time><span>'+t+'</span></button>').join('')+'</div>';
  updateTranscript();
 }
 if(tab==='tabAbout') $('content').innerHTML='<p><b>課程簡介</b>　一步步改寫一封研習通知，從收件匣看到的主旨，練習到寄出前的最後檢查。</p><p><b>學習目標</b>　能用行動、事項與期限改寫主旨，安排回覆資訊，並在寄出前核對收件人、附件、日期與權限。</p><p><b>適用對象</b>　需要以電子郵件辦理通知、報名或跨單位聯繫的同仁。</p><p><b>課程安排</b>　3 章影片，共 4 分 03 秒。可下載單頁講義，並透過 10 題單選練習檢視理解程度。觀看進度只計算播放過的影片秒數。</p><p><b>教材製作</b>　鼎湛企業有限公司。課程採虛構研習情境，示範版的進度與分數只供個人練習。</p>';
}
function updateTranscript(){
 if(tab!=='tabScript')return;
 const act=chapter().cues.reduce((last,c,k)=>c.at<=media.currentTime+.01?k:last,0);
 const items=all('[data-at]');
 if(items[act]?.classList.contains('reading'))return;
 items.forEach((b,i)=>b.classList.toggle('reading',i===act));
 const row=items[act];
 if(row){const parent=row.parentElement;parent.scrollTop=Math.max(0,row.offsetTop-items[0].offsetTop-42)}
}
$('tabs').onclick=e=>{const b=e.target.closest('button');if(b)notes(b.id)};
$('tabs').onkeydown=e=>{
 if(!['ArrowRight','ArrowLeft'].includes(e.key))return;
 e.preventDefault();
 const tabs=all('#tabs button'),n=tabs.findIndex(el=>el.id===tab);
 const next=tabs[(n+(e.key==='ArrowRight'?1:2))%3];notes(next.id);next.focus();
};
$('content').onclick=e=>{
 const b=e.target.closest('[data-at]');
 if(b){seekTo(chapter().cues[+b.dataset.at].at);start();revealPlayer()}
};
function revealPlayer(){
 if($('player').getBoundingClientRect().top<0)$('player').scrollIntoView({block:'start',behavior:'smooth'});
}
function prepareSubtitles(){
 const cuts=[];
 chapter().cues.forEach(({t,at},i)=>{
  const end=chapter().cues[i+1]?.at??chapter().duration;
  const chunks=t.match(/[^，。！？；]+[，。！？；]?/g)||[t];
  const lines=[];
  for(const piece of chunks){
   const last=lines.at(-1);
   if(last&&last.length+piece.length<=21)lines[lines.length-1]+=piece;
   else lines.push(piece);
  }
  let offset=0;
  for(const part of lines){
   const s=at+(end-at)*offset/t.length;
   offset+=part.length;
   cuts.push({s,e:at+(end-at)*offset/t.length,t:part});
  }
 });
 subtitles=cuts;
 if(!window.VTTCue || !media.addTextTrack)return;
 try{
  if(!nativeTrack)nativeTrack=media.addTextTrack('subtitles','繁體中文','zh-TW');
  nativeTrack.mode='hidden';
  for(const cue of Array.from(nativeTrack.cues||[]))nativeTrack.removeCue(cue);
  cuts.forEach(c=>nativeTrack.addCue(new VTTCue(c.s,c.e,c.t)));
 }catch{nativeTrack=null}
}
function captions(){
 const sub=subtitles.find(c=>c.s<=media.currentTime&&c.e>media.currentTime);
 const on=state.cc && sub && !nativeMode && $('endPanel').hidden && $('poster').hidden;
 $('caption').hidden=!on;
 if(on && $('caption').textContent!==sub.t)$('caption').textContent=sub.t;
 $('cc').setAttribute('aria-pressed',state.cc);
 const wanted=nativeMode&&state.cc?'showing':'hidden';if(nativeTrack&&nativeTrack.mode!==wanted)nativeTrack.mode=wanted;
}
media.addEventListener('webkitbeginfullscreen',()=>{nativeMode=true;captions()});
media.addEventListener('webkitendfullscreen',()=>{nativeMode=false;captions()});
$('cc').onclick=()=>{state.cc=!state.cc;captions();persist()};
function syncTime(){
 const t=media.currentTime||0;
 const len=chapter().duration;
 $('duration').textContent=formatTime(t)+' / '+formatTime(len);
 $('seek').value=t;
 $('seek').style.setProperty('--amount',Math.min(100,t*100/len)+'%');
 $('seek').setAttribute('aria-valuetext',formatTime(t)+'，全長 '+formatTime(len));
 if(!loading){
  state.times[index]=t;
  if(t>.05)$('poster').hidden=true;
 }
 if(!media.paused && !media.seeking && !loading){
  const sec=Math.min(len-1,Math.floor(t));
  if(sec!==tick){
   tick=sec;
   if(!state.viewed[index].includes(sec)){state.viewed[index].push(sec);progress()}
   persist();
  }
 }
 syncSlides();captions();updateTranscript();
}
function seekTo(t){
 if(loading){elapsed=t;return}
 $('endPanel').hidden=true;
 $('poster').hidden=true;
 media.currentTime=Math.max(0,Math.min(chapter().duration,t));
 syncTime();showTools();
}
function start(){
 if(loading&&!media.hasAttribute('src')){
  pendingPlay=true;hint.textContent='正在準備影片…';hint.hidden=false;return;
 }
 hint.hidden=true;
 if(media.ended||media.currentTime>=chapter().duration-.05)seekTo(0);
 $('endPanel').hidden=true;
 $('errorNotice').hidden=true;
 $('poster').hidden=true;
 media.play().catch(e=>{
  if(e.name==='AbortError')return;
  if(e.name==='NotAllowedError'){hint.textContent='輕觸影片開始播放';hint.hidden=false;showTools();return}
  $('errorNotice').hidden=false;
 });
}
function playPause(){if(media.paused)start();else media.pause()}
function showTools(){
 $('player').classList.remove('quiet');
 window.clearTimeout(quietTimer);
 if(!media.paused && $('speedMenu').hidden)quietTimer=setTimeout(()=>{
  if($('speedMenu').hidden && !media.paused && !$('controls').matches(':focus-visible') && !document.querySelector('#controls :focus-visible')){
   if($('controls').contains(document.activeElement))document.activeElement.blur();
   $('player').classList.add('quiet');
  }
 },2300)
}
function playStyle(){
 $('player').classList.toggle('playing',!media.paused);
 $('play').innerHTML=icon(media.paused?'Play':'Pause');
 const verb=media.paused?'播放':'暫停';
 $('play').setAttribute('aria-label',verb);$('play').title=verb;
 $('screenPlay').setAttribute('aria-label',verb+'影片');
 const circle=document.querySelector('.chapter[aria-current=true] .circle');
 if(circle)circle.innerHTML=icon(media.paused?'Play':'Pause');
 showTools();
}
// Serve each short chapter from a local Blob. This keeps seeking available
// on static hosts that reply to byte-range requests with the whole file.
const clips=new Map();
let selectedRequest=0, pendingPlay=false;
const hint=document.createElement('span');
hint.setAttribute('role','status');
hint.style.cssText='position:absolute;z-index:3;left:50%;bottom:29%;transform:translateX(-50%);pointer-events:none;font-size:14px;white-space:nowrap;padding:4px 12px;border-radius:6px;color:white;background:#092c3bea';
hint.hidden=true;
$('player').appendChild(hint);
function getVideo(i){
 const url='assets/lesson'+(i+1)+'.mp4';
 if(location.protocol==='file:')return url;
 if(clips.has(i))return clips.get(i);
 const ctl=new AbortController();
 const timer=setTimeout(()=>ctl.abort(),45000);
 const fetchClip=fetch(url,{signal:ctl.signal}).then(async response=>{
  if(!response.ok)throw new Error('Chapter unavailable');
  const blob=await response.blob();
  if(!blob.size)throw new Error('Empty file');
  const videoUrl=URL.createObjectURL(blob.type==='video/mp4'?blob:blob.slice(0,blob.size,'video/mp4'));
  clips.set(i,videoUrl);
  return videoUrl;
 }).catch(e=>{clips.delete(i);throw e}).finally(()=>clearTimeout(timer));
 clips.set(i,fetchClip);
 return fetchClip;
}
function setChapter(i,auto=false,at=0){
 if(i<0 || i>=curriculum.length)return;
 media.pause();
 loading=true;
 elapsed=at;
 index=i;state.index=i;slide=-1;tick=-1;
 $('chapterKicker').textContent='第 '+pad(i+1)+' 章';
 $('coverHeading').textContent=['寫清楚主旨','安排內文與\n回覆方式','寄出前的\n最後檢查'][index];
 $('coverDesc').textContent=chapter().line;
 $('seek').max=chapter().duration;
 $('poster').hidden=at>0;
 $('endPanel').hidden=true;$('errorNotice').hidden=true;$('caption').hidden=true;
 const request=++selectedRequest;
 pendingPlay=auto;hint.hidden=true;
 media.removeAttribute('src');
 media.setAttribute('aria-label',chapter().title);
 media.load();media.playbackRate=state.rate;
 renderNavigation();notes(tab);playStyle();syncTime();
 const connect=src=>{
  if(request!==selectedRequest)return;
  hint.hidden=true;
  media.src=src;media.load();media.playbackRate=state.rate;
  if(pendingPlay&&!document.querySelector('dialog[open]'))start();
  pendingPlay=false;
 };
 const source=getVideo(i);
 if(typeof source==='string')connect(source);
 else{
  const timer=setTimeout(()=>{if(request===selectedRequest){hint.textContent='正在準備影片…';hint.hidden=false}},400);
  source.then(connect).catch(()=>{if(request===selectedRequest){loading=false;hint.hidden=true;$('errorNotice').hidden=false}}).finally(()=>clearTimeout(timer));
 }
 persist();
}
media.addEventListener('loadedmetadata',()=>{
 const at=elapsed;loading=false;
 if(index<curriculum.length-1&&location.protocol!=='file:'&&!navigator.connection?.saveData){
  const next=getVideo(index+1);if(typeof next!=='string')next.catch(()=>{});
 }
 if(at>0&&at<chapter().duration-.25){media.currentTime=at;$('poster').hidden=true}
 media.playbackRate=state.rate;
 prepareSubtitles();syncTime();
});
media.addEventListener('timeupdate',syncTime);
media.addEventListener('seeked',syncTime);
media.addEventListener('play',()=>{playStyle();syncTime()});
media.addEventListener('pause',()=>{playStyle();persist()});
media.addEventListener('error',()=>{$('errorNotice').hidden=false});
$('retry').onclick=()=>setChapter(index,true);
media.addEventListener('ended',()=>{
 $('endName').textContent=chapter().title;
 $('continue').textContent=index===2?'開始課後測驗':'下一章 · '+curriculum[index+1].title;
 $('endPanel').hidden=false;
 $('caption').hidden=true;
 state.times[index]=0;persist();renderNavigation();playStyle();
});
$('again').onclick=()=>{seekTo(0);start()};
$('continue').onclick=()=>advance(true);
$('prevChapter').onclick=()=>{setChapter(index-1,!media.paused);revealPlayer()};
$('nextChapter').onclick=()=>advance(!media.paused);
function advance(auto){
 if(index===2){if(document.fullscreenElement||document.webkitFullscreenElement||$('player').classList.contains('expanded'))toggleFullscreen();openQuiz();return}
 setChapter(index+1,auto);revealPlayer();
}
$('chapterList').onclick=e=>{
 const b=e.target.closest('.chapter');if(!b)return;
 const n=Number(b.dataset.lesson);
 if(n===index)playPause();else setChapter(n,true);
 revealPlayer();
};
$('screenPlay').onclick=()=>{if($('player').classList.contains('quiet') && matchMedia('(pointer:coarse)').matches)showTools();else playPause()};
$('play').onclick=playPause;
$('back').onclick=()=>seekTo(media.currentTime-10);
$('volume').onclick=()=>{
 media.muted=!media.muted;
 $('volume').innerHTML=icon(media.muted?'VolumeX':'Volume2');
 $('volume').title=media.muted?'開啟聲音':'靜音';
 $('volume').setAttribute('aria-label',$('volume').title);
};
$('seek').oninput=e=>seekTo(Number(e.target.value));
function speedMenu(show){
 $('speedMenu').hidden=!show;$('rate').setAttribute('aria-expanded',show);
 $('rate').textContent=state.rate+'×';
 $('speedMenu').innerHTML=[.75,1,1.25,1.5,1.75,2].map(v=>'<button aria-pressed="'+(v===state.rate)+'" data-speed="'+v+'">'+v+'×</button>').join('');
 showTools()
}
$('rate').onclick=()=>speedMenu($('speedMenu').hidden);
$('speedMenu').onclick=e=>{
 const b=e.target.closest('[data-speed]');if(!b)return;
 state.rate=Number(b.dataset.speed);media.playbackRate=state.rate;speedMenu(false);persist()
};
document.addEventListener('click',e=>{if(!e.target.closest('.speeds')&&!$('speedMenu').hidden)speedMenu(false)});
$('player').onpointermove=e=>{if(e.pointerType==='mouse')showTools()};
$('player').addEventListener('focusin',showTools);
function syncFull(){
 const isFull=!!(document.fullscreenElement||document.webkitFullscreenElement||$('player').classList.contains('expanded'));
 $('full').innerHTML=icon(isFull?'Minimize':'Maximize');
 $('full').title=isFull?'離開全螢幕':'全螢幕';
 $('full').setAttribute('aria-label',$('full').title);
 showTools()
}
async function toggleFullscreen(){
 const el=$('player');
 try{
  if(el.classList.contains('expanded'))el.classList.remove('expanded');
  else if(document.fullscreenElement||document.webkitFullscreenElement)await (document.exitFullscreen||document.webkitExitFullscreen).call(document);
  else if(el.requestFullscreen||el.webkitRequestFullscreen)await (el.requestFullscreen||el.webkitRequestFullscreen).call(el);
  else if(media.webkitEnterFullscreen)media.webkitEnterFullscreen();
  else el.classList.add('expanded');
 }catch{el.classList.toggle('expanded')}
 syncFull();
}
document.addEventListener('fullscreenchange',syncFull);
document.addEventListener('webkitfullscreenchange',syncFull);
$('full').onclick=toggleFullscreen;
document.addEventListener('keydown',e=>{
 if(document.querySelector('dialog[open]'))return;
 if(e.key==='Escape'){
  if(!$('speedMenu').hidden)speedMenu(false);
  else if($('player').classList.contains('expanded'))toggleFullscreen();
 }
 if(e.target.matches('button,input,a')||e.altKey||e.ctrlKey||e.metaKey)return;
 if(e.key===' '){e.preventDefault();playPause()}
 if(e.key==='ArrowRight'||e.key==='ArrowLeft'){e.preventDefault();seekTo(media.currentTime+(e.key==='ArrowRight'?5:-5))}
});
window.addEventListener('pagehide',persist);

function showDialog(id){
 pendingPlay=false;
 if(!media.paused)media.pause();
 const d=$(id);
 if(!d.open)d.showModal();
 d.scrollTop=0;
}
function checkSystem(){
 const videoOK=!!media.canPlayType('video/mp4; codecs="avc1.4D401F, mp4a.40.2"');
 const ua=navigator.userAgent;
 const os=/Android/.test(ua)?'Android':/iP(ad|hone|od)/.test(ua)||navigator.platform==='MacIntel'&&navigator.maxTouchPoints>1?'iOS / iPadOS':/Windows/.test(ua)?'Windows':/Mac/.test(ua)?'macOS':'其他裝置';
 const browser=/Edg/.test(ua)?'Edge':/Chrome|CriOS/.test(ua)?'Chrome':/Firefox|FxiOS/.test(ua)?'Firefox':/Safari/.test(ua)?'Safari':'網頁瀏覽器';
 const rows=[
  ['使用環境',os+' · '+browser],
  ['可視範圍',innerWidth+' × '+innerHeight+' px'],
  ['JavaScript','已啟用'],
  ['MP4 影音',videoOK?'支援 H.264 及 AAC':'請實際試播確認',!videoOK],
  ['本章影片',media.error?'讀取失敗':media.videoWidth?media.videoWidth+' × '+media.videoHeight+' 已讀取':'尚未讀取，請點播放',!!media.error],
  ['全螢幕',document.fullscreenEnabled||document.webkitFullscreenEnabled?'瀏覽器支援':media.webkitEnterFullscreen?'裝置播放器':'使用放大模式'],
  ['進度儲存',persistent?'此瀏覽器可儲存':'關閉後不保留',!persistent]
 ];
 return '<ul>'+rows.map(([label,detail,issue])=>'<li>'+label+'<strong class="'+(issue?'issue':'')+'">'+detail+'</strong></li>').join('')+'</ul><div class="questionFoot"><button class="primary" id="tone">試聽提示音</button><button id="checkAgain">重新檢測</button></div><p id="toneHelp" role="status" style="margin-top:12px">請確認能聽見兩聲提示音。若無聲，請檢查音量和輸出裝置。</p>';
}
async function tone(){
 try{
  const a=new (window.AudioContext||window.webkitAudioContext)();
  await a.resume();
  for(const [i,hz] of [523,659].entries()){
   const o=a.createOscillator(),g=a.createGain(),t=a.currentTime+i*.26;
   o.frequency.value=hz;g.gain.setValueAtTime(.001,t);
   g.gain.exponentialRampToValueAtTime(.11,t+.025);g.gain.exponentialRampToValueAtTime(.001,t+.24);
   o.connect(g);g.connect(a.destination);o.start(t);o.stop(t+.25);
  }
  setTimeout(()=>a.close(),900);
  $('toneHelp').textContent='已播放兩聲提示音。若聽不到，請檢查音量或藍牙耳機。';
 }catch{if($('toneHelp'))$('toneHelp').textContent='瀏覽器未能播放提示音，請回到課程試播影片。'}
}
function openInfo(kind){
 $('infoTitle').textContent={help:'操作與介面說明',check:'環境檢測',copyright:'版權資訊'}[kind];
 const area=$('modalBody');
 if(kind==='help')area.innerHTML='<h3>開始觀看</h3><p>點影片中央的播放鍵，或從「課程章節」選一章。影片下方可以拖曳進度、倒轉 10 秒、切換聲音與 CC 字幕、調整速度或進入全螢幕。手機輕觸影片可顯示控制列。</p><h3>切換教材</h3><p>「純影片」顯示章節清單，「教材對照」顯示跟著影片翻頁的重點。電腦版在右側，手機直式在影片下方。點教材左右箭頭，影片也會跳到對應段落。</p><h3>複習與測驗</h3><p>在第一章「本章重點」下方點「動手改寫主旨」即可試寫。選「逐字稿」，點句子就能重聽。可從頁首下載講義，或進入「課後測驗」練習。觀看秒數和作答紀錄只存於目前網址的瀏覽器，不會跨裝置同步。</p><h3>鍵盤操作</h3><p>以 Tab 移動到按鈕，按 Enter 執行。在播放器外的空白區按空白鍵可播放或暫停，左右方向鍵可前後跳 5 秒。按 Esc 離開視窗。</p>';
 if(kind==='copyright')area.innerHTML='<h3>公務郵件寫作實務</h3><p>鼎湛企業有限公司製作，供數位教材功能展示與試用。研習、姓名、日期及郵件內容均為虛構教學案例，未代表任何機關發布通知或授予學習時數。</p><h3>素材與授權</h3><p>教材文稿及封面插畫使用生成式 AI 輔助製作。操作畫面為重製的示範信箱，旁白採用 Windows 繁體中文合成語音。介面圖示使用 Lucide，授權聲明收錄於 <a href="assets/icons.js" target="_blank" rel="noopener">icons.js</a>。</p><h3>資料使用</h3><p>不需登入。觀看與練習紀錄只存於本機瀏覽器，清除網站資料會一併移除。</p>';
 if(kind==='check'){
  area.innerHTML=checkSystem();$('tone').onclick=tone;$('checkAgain').onclick=()=>openInfo('check');
 }
 showDialog('info');
}
all('[data-info]').forEach(b=>b.onclick=()=>openInfo(b.dataset.info));
all('dialog').forEach(d=>{
 d.querySelector('.close').onclick=()=>d.close();
 d.addEventListener('click',e=>{
  if(e.target!==d)return;
  const r=d.getBoundingClientRect();
  if(e.clientX<r.left||e.clientX>r.right||e.clientY<r.top||e.clientY>r.bottom)d.close();
 });
});
const score = ()=>quizItems.filter((q,i)=>state.answers[i]===q[2]).length;
function updateTestState(){
 $('testState').textContent=state.quizFinished?'答對 '+score()+' / 10 題 · 查看結果':state.answers.length?'已答 '+state.answers.length+' / 10 題 · 繼續':'10 題單選題';
 $('miniTest').innerHTML=icon('ClipboardCheck')+(state.quizFinished?'查看測驗結果':state.answers.length?'繼續課後測驗':'開始課後測驗');
 persist();
}
function showResult(){
 state.quizFinished=true;updateTestState();
 const count=score();
 $('quizTitle').textContent='測驗結果';
 $('quizBody').innerHTML='<div class="score">'+count*10+' 分</div><p>答對 '+count+' 題，共 10 題。'+(count===10?'你已掌握這封研習通知的寫作重點。':'展開題目，複習正確做法。')+'</p><div class="questionFoot"><button id="returnCourse">回到課程</button><button class="primary" id="redo">再做一次</button></div>'+quizItems.map(([q,opts,ans,why],i)=>'<details '+(state.answers[i]!==ans?'open':'')+'><summary>'+(state.answers[i]===ans?'答對':'答錯')+' · '+(i+1)+'. '+q+'</summary><p>你的答案：'+opts[state.answers[i]]+'</p><p><b>正確答案：'+opts[ans]+'</b></p><p>'+why+'</p></details>').join('');
 $('redo').onclick=()=>{state.answers=[];state.quizFinished=false;updateTestState();showQuestion(0)};
 $('returnCourse').onclick=()=>$('quiz').close();
 $('quiz').scrollTop=0;$('returnCourse').focus({preventScroll:true})
}
function showQuestion(i){
 const [question,options,correct,why]=quizItems[i];
 $('quizTitle').textContent='課後測驗';
 $('quizBody').innerHTML='<small>單選題　'+pad(i+1)+' / 10</small><h3 id="questionText" tabindex="-1">'+question+'</h3><div class="answers">'+options.map((t,j)=>'<button data-option="'+j+'"><b>'+'ABC'[j]+'</b>'+t+'</button>').join('')+'</div><div id="explain" aria-live="polite"></div>';
 $('quiz').scrollTop=0;$('questionText').focus({preventScroll:true});
 const opts=all('.answers button');
 function mark(n){
  opts.forEach((b,j)=>{
   b.disabled=true;
   if(j===correct)b.classList.add('correct');
   else if(j===n)b.classList.add('incorrect')
  });
  $('explain').innerHTML='<div class="feedback"><b>'+(n===correct?'答對了！':'正確答案是 '+'ABC'[correct]+'。')+'</b><p>'+why+'</p></div><div class="questionFoot"><small>已答對 '+score()+' 題</small><button class="primary" id="nextQuestion">'+(i===9?'查看成績':'下一題')+'</button></div>';
  $('nextQuestion').onclick=()=>i===9?showResult():showQuestion(i+1);
  $('nextQuestion').focus({preventScroll:true});$('nextQuestion').scrollIntoView({block:'nearest'});
 }
 if(i<state.answers.length)mark(state.answers[i]);
 else opts.forEach((b,j)=>b.onclick=()=>{state.answers.push(j);updateTestState();mark(j)});
}
function openQuiz(){
 showDialog('quiz');
 if(state.quizFinished)showResult();else showQuestion(Math.min(9,state.answers.length))
}
$('testLink').onclick=openQuiz;
$('miniTest').onclick=openQuiz;
const resumeAt=state.times[index]||0;
setChapter(index,false,resumeAt>0&&resumeAt<chapter().duration-.35?resumeAt:0);
mode(state.split);speedMenu(false);updateTestState();

function buildMail(){
 const rows=[
 ['行動',['供參考','請補交','溫馨提醒'],1,'希望對方補交資料，請直說要採取的行動。'],
 ['事項',['報名資料','資料','相關事項'],0,'說清楚是哪一份資料，對方才知道該找什麼。'],
 ['期限',['有空時','盡快','6 月 10 日前'],2,'回覆期限要讓對方能直接排進行事曆。']
 ];
 $('infoTitle').textContent='練習改寫主旨';
 $('modalBody').innerHTML='<p>同仁還沒交研習報名資料，最晚要在 6 月 10 日前補齊。試著把「資料補充」改成一眼就能看懂的主旨。</p><form id="composer">'+rows.map(([label,arr],i)=>'<label>'+label+'<select required id="piece'+i+'"><option value="">請選擇'+label+'</option>'+arr.map((t,k)=>'<option value="'+k+'">'+t+'</option>').join('')+'</select></label>').join('')+'<div class="mailPreview"><small>主旨預覽</small><b id="subjectLine"></b></div><div class="questionFoot"><button type="reset">重新選擇</button><button class="primary" id="checkMail">檢查主旨</button></div><div role="status" id="mailTip"></div></form>';
 const pieces=all('#composer select');
 function refresh(){
  $('checkMail').disabled=pieces.some(el=>!el.value);
  $('mailTip').textContent='';
  $('subjectLine').textContent=pieces.map((el,i)=>el.value?rows[i][1][Number(el.value)]:'（'+rows[i][0]+'）').join('｜');
 }
 $('composer').onchange=refresh;
 $('composer').onreset=()=>setTimeout(refresh,0);
 $('composer').onsubmit=e=>{
  e.preventDefault();
  const wrong=rows.filter((r,i)=>Number(pieces[i].value)!==r[2]);
  $('mailTip').innerHTML=wrong.length?'<h3>再想想「'+wrong.map(r=>r[0]).join('、')+'」</h3><p>'+wrong.map(r=>r[3]).join('')+'</p>':'<h3>寫得很清楚！</h3><p>收件人現在知道該補交什麼，以及最晚何時要交。</p><button type="button" class="primary" id="practiceDone">回到課程</button>';
  if($('practiceDone'))$('practiceDone').onclick=()=>$('info').close();
  $('mailTip').scrollIntoView({block:'nearest'})
 };
 refresh();showDialog('info');
}

