const bank=JSON.parse(document.getElementById('bank').textContent)
const game=document.getElementById('game')
const speaker=document.getElementById('speaker')
const brand=document.getElementById('brand')
const embed=document.getElementById('embedded-audio')
const files=embed ? JSON.parse(embed.textContent) :
  bank.map((_,i)=>new URL(game.dataset.date+'/'+String(i+1).padStart(2,'0')+'.mp3',document.baseURI).href)
let sound=true, current=-1, pos=0, order=[], missed=new Set(), practice=false, locked=false
let ticket=0, context, active, fallback=new Audio()
const cache=new Map()
function stop(){
  ticket++
  if(active){active.onended=null; active.stop(); active=null}
  fallback.pause()
  fallback.onended=null
  const play=document.getElementById('repeat')
  if(play)play.classList.remove('reading')
}
function unlock(){
  if(!sound)return
  try{
    const Engine=window.AudioContext||window.webkitAudioContext
    if(!context&&Engine)context=new Engine()
    if(context&&context.state!=='running')context.resume().catch(()=>{})
  }catch(e){context=null}
}
function load(i){
  if(!cache.has(i)){
    const loading=fetch(files[i]).then(r=>{
      if(!r.ok)throw Error('audio')
      return r.arrayBuffer()
    }).then(buffer=>context.decodeAudioData(buffer))
    cache.set(i,loading)
    loading.catch(()=>cache.delete(i))
  }
  return cache.get(i)
}
async function read(){
  stop()
  if(!sound||current<0||locked||document.hidden)return
  const turn=ticket, i=current, button=document.getElementById('repeat')
  const done=()=>{if(turn===ticket){active=null;button.classList.remove('reading')}}
  button.classList.add('reading')
  try{
    if(!context || context.state==='closed')throw Error('no context')
    const buffer=await load(i)
    if(ticket!==turn)return
    if(context.state!=='running')throw Error('blocked')
    active=context.createBufferSource()
    active.buffer=buffer
    active.connect(context.destination)
    active.onended=done
    active.start()
    if(pos+1<order.length)load(order[pos+1]).catch(()=>{})
  }catch(e){
    if(ticket!==turn)return
    fallback.src=files[i]
    fallback.onended=done
    try{await fallback.play()}catch(err){
      if(ticket!==turn)return
      done()
      document.getElementById('note').textContent='소리를 들으려면 다시 듣기를 눌러 주세요.'
    }
  }
}
function setSound(value){
  sound=value
  speaker.innerHTML=soundIcon(sound)+'<span>'+(sound?'소리 켜짐':'소리 꺼짐')+'</span>'
  speaker.setAttribute('aria-pressed',String(sound))
  if(!value)stop()
}
speaker.onclick=()=>{setSound(!sound);if(sound&&!locked){unlock();read()}}
document.addEventListener('visibilitychange',()=>{if(document.hidden) stop()})
window.addEventListener('pagehide',stop)
function start(retry=false){
  unlock()
  order=retry?[...missed]:bank.map((_,i)=>i)
  missed=new Set()
  practice=retry
  pos=0
  ask()
}
function intro(){
  current=-1
  game.innerHTML='<section class="intro"><div class="art">'+bot()+pixelStar()+pixelStar()+'</div>'+
    '<div class="ribbon">원버스 토요 수업</div><h1><span>AI</span> 퀴즈</h1>'+
    '<p>문제를 듣고 정답을 터치해요.</p>'+
    '<button id="begin" class="primary">'+playIcon+'퀴즈 시작</button>'+
    '<div class="hint">모두 '+bank.length+'문제 <b>·</b> 시간 제한 없어요</div></section>'
  document.getElementById('begin').onclick=()=>start()
}
function ask(){
  current=order[pos]
  locked=false
  const item=bank[current], kind=item.choices.length===2?'OX 퀴즈':item.choices.length===0?'주관식':current>=11?'힌트 퀴즈':'세 가지 보기'
  const text=kind==='힌트 퀴즈'||kind==='주관식'
  game.innerHTML='<section class="panel"><div class="progress"><span>'+(practice?'다시 풀기':'문제')+' <b>'+(pos+1)+'</b> / '+order.length+'</span>'+
    '<div class="rail" aria-hidden="true"><div style="width:'+((pos+1)/order.length*100)+'%"></div></div>'+
    '<div class="stars" aria-label="첫 시도에 맞힌 문제 수">'+pixelStar()+'<span>'+(pos-missed.size)+'</span></div></div>'+
    '<div class="tools"><strong>'+kind+'</strong><button id="repeat">'+againIcon+'다시 듣기</button></div>'+
    '<h2 tabindex="-1" class="'+(text?'long':'')+'"></h2>'+
    '<div class="choices"></div><div id="note" role="status"></div></section>'
  const h=game.querySelector('h2')
  h.textContent=item.q
  const list=game.querySelector('.choices')
  if(item.choices.length){
    const ox=item.choices.length===2
    list.classList.toggle('ox',ox)
    item.choices.forEach((str,i)=>{
      const btn=document.createElement('button')
      btn.className='choice'
      if(!ox){
        const num=document.createElement('span')
        num.textContent=i+1
        num.className='key'
        btn.append(num)
      }
      const name=document.createElement('span')
      name.textContent=str
      btn.append(name)
      btn.onclick=()=>answer(i===item.answer,btn)
      list.append(btn)
    })
  }else wordGame(list,item.answer)
  document.getElementById('repeat').onclick=()=>{
    if(locked)return
    setSound(true); unlock(); read()
  }
  h.focus({preventScroll:true})
  window.scrollTo(0,0)
  read()
}
function wordGame(list,answers){
  list.innerHTML='<form autocomplete="off"><div class="type"><input type="text" aria-label="컴퓨터 이름" maxlength="16" enterkeyhint="done" placeholder="정답을 입력하세요" spellcheck="false"><button type="button" id="erase" aria-label="한 글자 지우기">⌫</button></div>'+
    '<div class="letters" aria-label="글자를 눌러 답 만들기"></div><button class="primary" type="submit">정답 확인</button></form>'
  const form=list.querySelector('form'),input=form.querySelector('input')
  const reset=()=>{form.classList.remove('wrong');document.getElementById('note').textContent=''}
  input.oninput=reset
  for(const letter of ['니','컴','크','에','악','터']){
    const key=document.createElement('button')
    key.textContent=letter; key.type='button'
    key.onclick=()=>{
      if(locked)return
      if(form.classList.contains('wrong'))input.value=''
      reset()
      if(input.value.length<16) input.value+=letter
    }
    form.querySelector('.letters').append(key)
  }
  document.getElementById('erase').onclick=()=>{if(!locked){reset();input.value=input.value.slice(0,-1)}}
  form.onsubmit=e=>{
    e.preventDefault()
    const v=input.value.normalize('NFKC').toLowerCase().replace(/[.\s·]/g,'')
    if(!v){document.getElementById('note').textContent='글자를 골라서 이름을 만들어 봐요.';return}
    input.blur()
    answer(answers.includes(v),form)
  }
}
function answer(ok,el){
  if(locked)return
  const note=document.getElementById('note')
  if(!ok){
    missed.add(current)
    el.classList.add('wrong')
    if(el.matches('button')) el.disabled=true
    note.textContent='아쉬워요! 한 번 더 도전해 봐요.'
    note.className='oops'
    return
  }
  locked=true
  stop()
  unlock()
  game.querySelectorAll('button,input').forEach(node=>node.disabled=true)
  el.classList.add('right')
  document.getElementById('repeat').classList.remove('reading')
  note.className='yay'
  note.textContent='정답이에요!'
  if(!missed.has(current))game.querySelector('.stars span').textContent=pos+1-missed.size
  setTimeout(()=>{
    pos++
    if(pos===order.length)finish()
    else ask()
  },720)
}
function finish(){
  stop()
  current=-1
  locked=false
  const score=order.length-missed.size
  game.innerHTML='<section class="panel results"><div class="art">'+bot()+pixelStar()+pixelStar()+'</div>'+
    '<h2 tabindex="-1">'+(practice?'다시 풀기 완료!':'퀴즈 완료!')+'</h2>'+
    '<p>'+order.length+'문제를 모두 풀었어요.</p>'+
    '<div class="score">'+pixelStar()+' 처음에 맞힌 문제 <b>'+score+' / '+order.length+'</b></div>'+
    (missed.size?'<button class="primary" id="retry">틀렸던 '+missed.size+'문제 다시 풀기</button>':'')+
    '<button id="restart" class="'+(missed.size?'link':'primary')+'">처음부터 다시 풀기</button></section>'
  if(missed.size)document.getElementById('retry').onclick=()=>start(true)
  document.getElementById('restart').onclick=()=>start()
  game.querySelector('h2').focus({preventScroll:true})
  window.scrollTo(0,0)
}
document.addEventListener('keydown',e=>{
  if(e.repeat||e.altKey||e.ctrlKey||e.metaKey||locked||current<0||e.target.matches('input'))return
  const btn=game.querySelectorAll('.choice')[Number(e.key)-1]
  if(btn)btn.click()
})
brand.insertAdjacentHTML('afterbegin',homeIcon)
background()
setSound(true)
intro()
