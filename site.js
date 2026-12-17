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
if($('.hero')){
 function select(group,n){group.forEach((b,i)=>b.setAttribute("aria-pressed",String(i===n)))}
 const genres=all('#genres button')
 genres.forEach((b,i)=>b.onclick=()=>{select(genres,i);all('.episode').forEach(card=>card.hidden=i!==0&&!card.dataset.cats.split(' ').includes(b.dataset.genre))})
 const filters=all('#filters button')
 filters.forEach((b,i)=>b.onclick=()=>{select(filters,i);all('.workEntry').forEach(a=>a.hidden=!!i&&Number(a.dataset.kind)!==i)})
 const ratios=all('#ratios button'),slider=$('input[type=range]'),photo=$('#photo')
 let width=0
 function crop(i){select(ratios,i);width=[16/9,4/5,9/16][i]/2;$('#crop').style.width=width*100+'%';slider.oninput()}
 slider.oninput=()=>$('#crop').style.left=Number(slider.value)*(1-width)+'%'
 ratios.forEach((b,i)=>b.onclick=()=>crop(i));crop(0)
 function move(e){let r=photo.getBoundingClientRect();slider.value=100*((e.clientX-r.left)/r.width-width/2)/(1-width);slider.oninput()}
 photo.onpointerdown=e=>{photo.setPointerCapture(e.pointerId);move(e)}
 photo.onpointermove=e=>{if(photo.hasPointerCapture(e.pointerId))move(e)}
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
 const brief=()=>[...form.querySelectorAll('select,fieldset,input:not([type=checkbox]),textarea')].filter(e=>!e.hidden).map(el=>{
  const label=el.tagName==='FIELDSET'?el.querySelector('legend').textContent:el.parentNode.firstChild.textContent
  const value=el===service?service.selectedOptions[0].textContent:el.tagName==='FIELDSET'?all('#choices input:checked').map(t=>t.value).join(en?', ':'、'):el.value.trim()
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
 let group=0
 function filterWork(){
  const keywords=input.value.toLowerCase().trim().split(/\s+/)
  let count=0
  for(const item of list){
   const data=(item.textContent+' '+item.dataset.keys).toLowerCase()
   item.hidden=Boolean(group&&Number(item.dataset.group)!==group)||!keywords.every(k=>data.includes(k))
   if(!item.hidden)count++
  }
  kinds.forEach((b,i)=>b.setAttribute('aria-pressed',String(i===group)))
  clear.hidden=!group&&!input.value
  $('#found').textContent=count?(en?count+' of '+list.length+' projects':'顯示 '+count+' 件，共 '+list.length+' 件作品'):(en?'No results. Try a different name or category.':'沒有符合的作品，請更換關鍵字或類別。')
 }
 input.oninput=filterWork
 kinds.forEach((b,i)=>b.onclick=()=>{group=i;filterWork()})
 clear.onclick=()=>{group=0;input.value='';filterWork();input.focus()}
 filterWork()
}
