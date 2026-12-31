const $=q=>document.querySelector(q), all=q=>[...document.querySelectorAll(q)],en=document.documentElement.lang==='en'
const menu=$('#menu'),header=$('header')
function nav(open){header.classList.toggle('open',open);menu.setAttribute('aria-expanded',String(open))}
menu.onclick=()=>nav(!header.classList.contains('open'))
header.addEventListener('click',e=>{if(e.target.closest('a'))nav(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape')nav(false)})
const dialog=$('dialog')
all('[data-video]').forEach(a=>a.onclick=e=>{
 if(e.ctrlKey||e.metaKey||e.shiftKey)return
 e.preventDefault()
 let f=document.createElement('iframe');f.title=a.textContent;f.src='https://www.youtube-nocookie.com/embed/'+a.dataset.video+'?autoplay=1&rel=0';f.allow='autoplay; fullscreen; picture-in-picture'
 $('#player').replaceChildren(f);$('dialog a').href=a.href;dialog.showModal()
})
$('dialog button').onclick=()=>dialog.close();dialog.onclose=()=>$('#player').replaceChildren()
if($('#lab')){
 const ratios=all('#ratios button'),slider=$('input[type=range]'),photo=$('#photo')
 let width=0
 function crop(i){ratios.forEach((r,j)=>r.setAttribute('aria-pressed',String(i===j)));width=[16/9,4/5,9/16][i]/2;$('#crop').style.width=width*100+'%';slider.oninput()}
 slider.oninput=()=>$('#crop').style.left=Number(slider.value)*(1-width)+'%'
 ratios.forEach((b,i)=>b.onclick=()=>crop(i));crop(0)
 function move(e){let r=photo.getBoundingClientRect();slider.value=100*((e.clientX-r.left)/r.width-width/2)/(1-width);slider.oninput()}
 photo.onpointerdown=e=>{photo.setPointerCapture(e.pointerId);move(e)}
 photo.onpointermove=e=>{if(photo.hasPointerCapture(e.pointerId))move(e)}
}
if($('.hero')){
 if(location.hash==='#lab')location.replace((en?'/en/':'/')+'services/social/#lab')
 function select(group,n){group.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===n)))}
 const genres=all('#genres button')
 genres.forEach((b,i)=>b.onclick=()=>{select(genres,i);all('.episode').forEach(card=>card.hidden=i!==0&&!card.dataset.cats.split(' ').includes(b.dataset.genre))})
 const filters=all('#filters button')
 filters.forEach((b,i)=>b.onclick=()=>{select(filters,i);all('.workEntry').forEach(a=>a.hidden=!!i&&Number(a.dataset.kind)!==i)})
 const form=$('form'),service=$('select'),statusBox=$('[role=status]')
 const slug=new URLSearchParams(location.search), choices=$('#choices')
 const list=JSON.parse(form.dataset.options),pick=slug.get('service'),ref=slug.get('ref')
 const project=all('.project').find(a=>a.getAttribute('href').split('/').at(-2)===ref)
 if(project){
  service.value=ref==='chicken-battle'?'brand':['island','fei-bike'].includes(ref)?'technology':['hip-hop-never-dies','caotun-boyz','dacome','moon-session','rap-battle','star-avenue','strawberry-generation'].includes(ref)?'music':ref==='tainan-hq-tour'?'public':'social'
  $('textarea').value=(en?'Reference: ':'參考作品　')+project.querySelector('h3').textContent+' '+project.href+'\n'
 }else if(['guandu','tainan'].includes(ref)){
  service.value='social'
  $('textarea').value=(en?'Reference: ':'參考作品　')+location.origin+(en?'/en':'')+'/work/'+ref+'/\n'
 }else if([...service.options].some(o=>o.value===pick))service.value=pick
 const interests={ads:['品牌廣告','Brand campaign'],live:['實拍與紀實','Live action'],ai:['AI 寫實影像與特效','AI cinema and VFX'],mv:['MV 動態與後製','Music video post'],originals:['原創節目與 IP','Originals and IP'],systems:['AI 系統與互動科技','Interactive technology']}
 const interest=slug.get('interest')
 if(!ref&&Object.hasOwn(interests,interest))$('textarea').value=(en?'Project type — ':'合作方向　')+interests[interest][Number(en)]+'\n'
 if(slug.get('plan')==='film'&&!ref){
  $('#procurement').open=true
  $('textarea').value=en?'Project objective — \nAudience — \nMain film duration — \nSocial cutdowns — \nContact — ':'影片目標　\n主要觀眾　\n主片長度　\n短版需求　\n聯絡窗口　'
 }
 const study=slug.get('study'),studyBriefs=JSON.parse(form.dataset.studies||'{}')
 if(!ref&&Object.hasOwn(studyBriefs,study)){
  const [topic,needs,category]=studyBriefs[study]
  service.value=category
  $('textarea').value=(en?'Project type — ':'企劃類型　')+topic+'\n'+(en?'Reference — ':'參考案例　')+location.origin+location.pathname+'#study-'+study+'\n'+(en?'Details to discuss — ':'待討論　')+needs+'\n'
 }
 function offerFields(){
  const data=list[service.selectedIndex]
  $('fieldset').hidden=!data
  choices.replaceChildren()
  if(!data)return
  for(const item of data.split(/、|, /)){
   const label=document.createElement('label'),box=document.createElement('input')
   box.type='checkbox';box.value=item;label.append(box,item);choices.append(label)
  }
 }
 service.onchange=offerFields;offerFields()
 const brief=()=>[...form.querySelectorAll('select,fieldset,input:not([type=checkbox]),textarea')].filter(e=>!e.hidden&&!e.closest('[hidden]')&&(!e.closest('#procurement')||e.value.trim())).map(el=>{
  const label=el.tagName==='FIELDSET'?el.querySelector('legend').textContent:el.parentNode.firstChild.textContent
  const value=el===service?service.selectedOptions[0].textContent:el.tagName==='FIELDSET'?[...el.querySelectorAll('input:checked')].map(t=>t.value).join(en?', ':'、'):el.value.trim()
  return label+' — '+(value||(en?'To discuss':'待討論'))
 }).join('\n')
 $('#savebrief').onclick=()=>{
  const a=document.createElement('a')
  a.download='Yes100-Brief.txt'
  a.href=URL.createObjectURL(new Blob(['\ufeffYes100 AI Visual Lab\nyes100.aa@gmail.com\n\n',brief()],{type:'text/plain;charset=utf-8'}))
  document.body.append(a);a.click();a.remove();setTimeout(()=>URL.revokeObjectURL(a.href),5000)
 }
 let notice
 async function copy(value){
  try{await navigator.clipboard.writeText(value);statusBox.textContent=en?'Copied':'已複製';clearTimeout(notice);notice=setTimeout(()=>statusBox.textContent='',2200)}
  catch{window.prompt(en?'Copy this text':'請複製以下文字',value)}
 }
 $('#copy').onclick=()=>copy($('.mail').textContent);$('#brief').onclick=()=>copy(brief())
 form.onsubmit=e=>{e.preventDefault();location.href='mailto:'+$('.mail').textContent+'?subject='+encodeURIComponent('Yes100 / '+service.selectedOptions[0].textContent)+'&body='+encodeURIComponent(brief())}
}
if($('#findWork')){
 const input=$('#findWork'),clear=$('#clearWork'),list=all('.archiveGrid article'),kinds=all('#kinds button')
 const sections=all('.workGroup'),platforms=all('#platforms button')
 const url=new URL(location.href)
 const subtype=$('#subtype'),subgroups=[...subtype.options].map(o=>o.value).filter(Boolean)
 const initial=url.searchParams.get('category')
 let group=kinds.some(b=>b.dataset.category===initial)||subgroups.includes(initial)?initial:'',source=''
 platforms.forEach(b=>b.onclick=()=>{source=b.dataset.source;filterWork()})
 function filterWork(){
  const keywords=input.value.toLowerCase().trim().split(/\s+/)
  let count=0
  for(const item of list){
   const {primary,tags,keys,platform}=item.dataset
   const matches=group==='films'?primary!=='systems':!group||group===primary||tags.split(' ').includes(group)
   const data=(item.textContent+' '+keys).toLowerCase()
   item.hidden=!matches||Boolean(source&&source!==platform)||!keywords.every(k=>data.includes(k))
   if(!item.hidden)count++
  }
  for(const section of sections){
   const n=section.querySelectorAll('article:not([hidden])').length
   section.hidden=!n
   section.querySelector('h2 span').textContent=String(n).padStart(2,'0')
  }
  subtype.value=subgroups.includes(group)?group:''
  kinds.forEach(b=>b.setAttribute('aria-pressed',String(b.dataset.category===group)))
  platforms.forEach(b=>b.setAttribute('aria-pressed',String(source===b.dataset.source)))
  clear.hidden=!source&&!group&&!input.value
  $('#found').textContent=count?(en?count+' projects':'顯示 '+count+' 件作品'):(en?'No results. Try a different name or category.':'沒有符合的作品，請更換關鍵字或類別。')
 }
 function selectCategory(value){
  group=value
  if(group)url.searchParams.set('category',group)
  else url.searchParams.delete('category')
  history.replaceState(null,'',url)
  filterWork()
 }
 subtype.onchange=()=>{source="";selectCategory(subtype.value)}
 input.oninput=filterWork
 kinds.forEach(b=>b.onclick=()=>{source='';selectCategory(b.dataset.category)})
 clear.onclick=()=>{source='';input.value='';selectCategory('');input.focus()}
 filterWork()
}

if ($('#motion') && !$('#desk')) {
 const film=$('#motion'),toggle=$('#motionToggle')
 const reduced=matchMedia('(prefers-reduced-motion: reduce)')
 let enabled=!reduced.matches && !navigator.connection?.saveData,visible=true
 function label(){
  const playing=!film.paused
  toggle.classList.toggle('running',playing)
  toggle.setAttribute('aria-label',playing?(en?'Pause background':'暫停背景動畫'):(en?'Play background':'播放背景動畫'))
 }
 function sync(){
  if(!visible || !enabled || document.hidden){film.pause();return}
  if(!film.src)film.src=matchMedia('(max-width: 700px)').matches?'/looks/ink-mobile.mp4':'/looks/ink12c.mp4'
  film.muted=true
  film.play().catch(error=>{if(error.name==='NotAllowedError')enabled=false;label()})
 }
 film.onplaying=()=>{film.classList.add('ready');label()}
 film.onpause=label
 film.onerror=()=>{toggle.hidden=true;film.classList.remove('ready')}
 toggle.onclick=()=>{enabled=film.paused;sync()}
 reduced.addEventListener('change',()=>{enabled=!reduced.matches;sync()})
 document.addEventListener('visibilitychange',sync)
 new IntersectionObserver(([entry])=>{visible=entry.isIntersecting;sync()}).observe(film)
 label()
 toggle.hidden=false
 sync()
}
for (const image of all('.archiveGrid img[src^="https://i.ytimg.com/"]')) {
 function fallback(){
  const card=document.createElement('span'),mark=document.createElement('b')
  card.className='edition e2'
  mark.textContent='Yes100'
  card.append(mark)
  image.replaceWith(card)
 }
 image.addEventListener('error',fallback,{once:true})
 if(image.complete&&!image.naturalWidth)fallback()
}

if($('#featureTabs')){
 const tabs=all('#featureTabs button'),compact=matchMedia('(max-width: 900px)')
 let selectedTab=tabs[0]
 function chooseFeature(tab){
  selectedTab=tab
  for(const button of tabs){
   const selected=button===tab
   button.setAttribute('aria-pressed',String(selected))
   document.getElementById(button.getAttribute('aria-controls')).hidden=compact.matches&&!selected
  }
 }
 tabs.forEach(b=>b.onclick=()=>chooseFeature(b))
 function layoutFeatures(){chooseFeature(selectedTab);$('#featureTabs').hidden=!compact.matches}
 compact.addEventListener('change',layoutFeatures);layoutFeatures()
}

if($('#studyTabs')){
 const triggers=all('#studyTabs button')
 function selectStudy(key){
  const current=triggers.find(b=>b.dataset.study===key)||triggers[0]
  for(const button of triggers){
   button.setAttribute('aria-pressed',String(button===current))
   document.getElementById(button.getAttribute('aria-controls')).hidden=button!==current
  }
 }
 const readStudy=()=>selectStudy(location.hash.startsWith('#study-')?location.hash.slice(7):new URLSearchParams(location.search).get('study'))
 triggers.forEach(button=>button.onclick=()=>{
  selectStudy(button.dataset.study)
  const url=new URL(location.href)
  url.hash=button.getAttribute('aria-controls')
  history.replaceState(null,'',url)
 })
 readStudy()
 $('#studyTabs').hidden=false
 addEventListener('hashchange',()=>{if(location.hash.startsWith('#study-'))readStudy()})
}

if($('#overview') && $('#quickOpen') && typeof $('#overview').showModal==='function'){
 const viewer=$('#overview'),run=$('#reviewRun'),slides=all('.reviewSlide'),keys=all('.reviewNav div button')
 let current=0,timer=null,finished=false
 function paint(index){
  current=index
  slides.forEach((s,i)=>{s.hidden=i!==current;keys[i].setAttribute('aria-pressed',String(i===current))})
 }
 function pause(){
  clearTimeout(timer);timer=null
  run.textContent=finished?(en?'Replay':'重播'):(en?'Play':'播放')
 }
 function playGallery(){
  pause()
  if(finished){finished=false;paint(0)}
  run.textContent=en?'Pause':'暫停'
  timer=setTimeout(()=>{
   if(current===slides.length-1){finished=true;pause();return}
   paint(current+1);playGallery()
  },5000)
 }
 function pickSlide(i){
  finished=false;pause();paint((i+slides.length)%slides.length)
 }
 $('#quickOpen').onclick=e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return
  e.preventDefault()
  pickSlide(0);viewer.showModal()
  if(!matchMedia('(prefers-reduced-motion: reduce)').matches)playGallery()
 }
 keys.forEach((b,i)=>b.onclick=()=>pickSlide(i))
 run.onclick=()=>timer===null?playGallery():pause()
 viewer.addEventListener('keydown',e=>{
  if(['ArrowLeft','ArrowRight'].includes(e.key)){e.preventDefault();pickSlide(current+(e.key==='ArrowRight'?1:-1));keys[current].focus()}
  if(e.key==='Tab')pause()
 })
 viewer.addEventListener('close',pause)
 document.addEventListener('visibilitychange',()=>{if(document.hidden)pause()})
 $('#stopReview').onclick=()=>viewer.close()
}

// A fixed field of glints on long arcs. The film controls the drift.
if($('#tide')&&!$('#desk')){
 const canvas=$('#tide'),ctx=canvas.getContext('2d')
 function drawTide(){
  const {clientWidth:w,clientHeight:h}=canvas
  if(!ctx||!w||!h)return
  const d=Math.min(2,devicePixelRatio||1,2500/w)
  canvas.width=w*d;canvas.height=h*d;ctx.scale(d,d)
  let seed=100
  const rand=()=>((seed=seed*16807%2147483647)/2147483647)
  const narrow=innerWidth<=700
  const fade=ctx.createLinearGradient(0,0,w,0)
  fade.addColorStop(0,'#4577cb44');fade.addColorStop(.35,'#5488e40b');fade.addColorStop(.68,'#75b3ff66');fade.addColorStop(.92,'#badfffaa');fade.addColorStop(1,'#5488e455')
  function y(x,t){
   return h*((narrow?.49:.77)+.10*Math.sin(5*x-1.9)-.40*Math.pow(x,5)+t*(.08+.11*Math.cos(x*5+.5)))
  }
  ctx.strokeStyle=fade;ctx.fillStyle=fade
  for(let i=0;i<45;i++){
   const t=rand()*2-1
   ctx.globalAlpha=.045+rand()*.19;ctx.lineWidth=.35+rand()*.4;ctx.beginPath()
   for(let k=0;k<=200;k++)ctx.lineTo(w*k/200,y(k/200,t))
   ctx.stroke()
  }
  for(let k=0;k<8500;k++){
   const x=rand(),t=(rand()-.5)*2,r=Math.pow(rand(),5)
   ctx.globalAlpha=.18+rand()*.78
   ctx.beginPath();ctx.arc(w*x,y(x,t)+(rand()-.5)*h*.25*r,.28+rand()**6*1.02,0,Math.PI*2);ctx.fill()
  }
  for(let k=0;k<570;k++){
   ctx.globalAlpha=rand()*.67
   ctx.fillRect(rand()*w,rand()*h,1.1,1.1)
  }
 }
 new ResizeObserver(drawTide).observe(canvas);drawTide()
}

if(document.querySelector('.routes')){
 const params=new URLSearchParams(location.search),sel=$('#contact select'),note=$('#contact textarea')
 const workshop=en?'Team / audience — \nNumber of attendees — \nPreferred date and duration — \nLocation or online — \nLearning goals — \nContact — ':'團隊與學員背景　\n人數　\n日期與時數　\n地點或線上　\n希望學會的內容　\n聯絡窗口　'
 const tender=en?'Project / agency — \nExisting assets — \nShoot / first cut / acceptance dates — \nDeliverables and AI restrictions — \nContact — ':'案名與機關　\n現有素材　\n拍攝、初剪與驗收日期　\n交件規格與 AI 限制　\n聯絡窗口　'
 const tasks=all('#tenders input'),quote=$('#bidQuote')
 const sync=()=>{
  const checks=all('#choices input')
  tasks.forEach((t,i)=>{if(checks[i])checks[i].checked=t.checked})
  const count=tasks.filter(t=>t.checked).length
  $('#bidCount').textContent=count?(en?count+' selected':'已選 '+count+' 項'):''
 }
 function prepare(){
  if(sel.value!=='tender'){sel.value='tender';sel.dispatchEvent(new Event('change'))}
  $('#procurement').open=true
  if(!note.value)note.value=tender
  sync()
 }
 tasks.forEach(t=>t.onchange=prepare)
 for(const link of [quote,$('#termsLink')])link.addEventListener('click',e=>{
  if(e.ctrlKey||e.metaKey||e.shiftKey)return
  e.preventDefault();prepare();const dest=link===quote?'contact':'priorities';location.hash=dest;$('#'+dest).scrollIntoView()
 })
 $('#choices').addEventListener('change',()=>{
  if(sel.value!=='tender')return
  all('#choices input').forEach((box,i)=>tasks[i].checked=box.checked);sync()
 })
 function trainingFields(){
  $('#priorities').hidden=sel.value!=='tender'
  const active=sel.value==='training'
  if(active&&!note.value)note.value=workshop
  if(!active&&note.value===workshop)note.value=''
  if(sel.value!=='tender'&&note.value===tender)note.value=''
  if(sel.value==='tender'){if(!note.value)note.value=tender;$('#procurement').open=true;sync()}
  $('#procurement').hidden=active
 }
 sel.addEventListener('change',trainingFields);trainingFields()
 if(params.get('plan')==='tender')prepare()
 const clips=all('#concepts video')
 clips.forEach(v=>v.addEventListener('play',()=>clips.forEach(other=>{if(other!==v)other.pause()})))
}

if(document.querySelector('.routes')){
 const selectSong=$('#contact select'),box=$('#contact textarea'),track=new URLSearchParams(location.search).get('track')
 const types={theme:0,'film-song':1,lyrics:4}
 const prompts=en?['Event, audience and theme','Film length and key scenes','Existing track, lyrics and intended platforms']:['活動名稱、對象與主題','影片秒數與關鍵畫面','歌曲、歌詞與使用平台']
 let example=''
 function showSong(){
  if(selectSong.value!=='songs'){if(example&&box.value===example)box.value='';return}
  if(!Object.hasOwn(types,track))return
  const choice=all('#choices input')[types[track]]
  if(choice)choice.checked=true
  example=prompts[['theme','film-song','lyrics'].indexOf(track)]+(en?' — \nStyle — \nUsage term — \nContact — ':'　\n參考風格　\n使用期間　\n聯絡窗口　')
  if(!box.value)box.value=example
 }
 showSong();selectSong.addEventListener('change',showSong)
}
