let textStep=0,immersive=false
function readingMode(n){
 $('readerTools').hidden=n!==2
 if(n===2){textStep=Number(read('textStep',0))||0;scaleText(0)}
 else if(immersive)endCinema()
}
function scaleText(delta){
 textStep=Math.max(-1,Math.min(3,textStep+delta))
 if(delta)save('textStep',textStep)
 const percent=100+textStep*15
 document.body.style.setProperty('--readFactor',percent/100)
 $('textSize').textContent=num(percent)+'٪'
 const keys=$('readerTools').querySelectorAll('.fontTools button')
 keys[0].disabled=textStep===3;keys[1].disabled=textStep===-1
}
function cinemaUI(on){
 immersive=on;document.body.classList.toggle('cinematic',on)
 $('cinema').setAttribute('aria-pressed',on)
 $('cinema').textContent=on?'×　إنهاء العرض':'⛶　زيارة سينمائيّة'
}
function endCinema(){
 cinemaUI(false)
 if(document.fullscreenElement)document.exitFullscreen().catch(()=>{})
}
async function toggleCinema(){
 if(immersive){endCinema();return}
 cinemaUI(true);scrollTo(0,0)
 try{if(document.fullscreenEnabled)await document.documentElement.requestFullscreen()}catch{}
}
document.addEventListener('fullscreenchange',()=>{if(!document.fullscreenElement&&immersive)cinemaUI(false)})
document.addEventListener('keydown',e=>{if(e.key==='Escape'&&immersive&&!document.querySelector('dialog[open]'))endCinema()})
let rustleOn=false,soundCtx
function rustle(){
 if(!rustleOn||!soundCtx||!musicOn)return
 const ac=soundCtx,t=ac.currentTime,buf=ac.createBuffer(1,Math.round(ac.sampleRate*.42),ac.sampleRate),a=buf.getChannelData(0)
 for(let j=0;j<a.length;j++)a[j]=Math.random()*2-1
 const src=ac.createBufferSource(),filter=ac.createBiquadFilter(),gain=ac.createGain()
 src.buffer=buf;filter.type='bandpass';filter.frequency.setValueAtTime(900,t);filter.frequency.linearRampToValueAtTime(4200,t+.14);filter.frequency.linearRampToValueAtTime(750,t+.4)
 gain.gain.setValueAtTime(0,t);gain.gain.linearRampToValueAtTime(.115,t+.08);gain.gain.linearRampToValueAtTime(.02,t+.18);gain.gain.linearRampToValueAtTime(.07,t+.27);gain.gain.linearRampToValueAtTime(0,t+.41)
 src.connect(filter).connect(gain).connect(ac.destination);src.start()
}
function decorateBook(index,old){
 const root=document.querySelector('.expanded'),spread=root.querySelector('.caseView'),shelf=root.querySelector('.shelves'),page=root.querySelector('article')
 root.classList.add('library')
 root.querySelector('.cabinetTitle small').textContent='القاعة الثانية　·　دليل مصوّر لأربع قطع'
 const stage=document.createElement('div');stage.className='deskScene'
 spread.before(stage);stage.append(spread)
 const title=page.querySelector('h2')
 title.insertAdjacentHTML('beforebegin','<div class="fleur" aria-hidden="true">─　✧　❖　✧　─</div>')
 const names=['النّجوم كما رآها الصوفيّ','حين تتحوّل الآلة إلى رسم','نبات بين لغتين','ذهب على زرقة الرَّقّ']
 page.querySelector('.look').insertAdjacentHTML('afterbegin','<b>'+names[index]+'</b>')
 page.querySelector('small').textContent='القطعة ٠'+num(index+1)+'　/　'+folios[index][3]+'　·　'+folios[index][2]
 const foot=document.createElement('div');foot.className='leafTools'
 foot.innerHTML='<button id="glass" aria-pressed="false" disabled>عدسة التفاصيل</button><button id="notebook">دفتر الناسخ</button><button id="paperSound" aria-pressed="'+rustleOn+'">'+(rustleOn?'كتم الورق':'صوت الورق')+'</button>'
 $('primary').after(foot)
 $('paperSound').onclick=()=>{
 try{if(!soundCtx)soundCtx=new AudioContext();soundCtx.resume();rustleOn=!rustleOn;if(rustleOn&&!musicOn)toggleMusic();rustle()}catch{$('paperSound').disabled=true;return}
 $('paperSound').textContent=rustleOn?'كتم الورق':'صوت الورق';$('paperSound').setAttribute('aria-pressed',rustleOn)
 }
 $('notebook').onclick=notebook
 root.querySelector('.barM').before(shelf)
 const bar=document.createElement('div');bar.className='bookNav'
 bar.innerHTML='<button id="prevLeaf">→ السابقة</button><span>دليل المعروضات　<bdi>'+num(index+1)+' / ٤</bdi></span><button id="nextLeaf">التالية ←</button>'
 stage.before(bar)
 const go=delta=>{gallery(1,false,(index+delta+4)%4);$('primary').focus({preventScroll:true})}
 $('prevLeaf').onclick=()=>go(-1);$('nextLeaf').onclick=()=>go(1)
 root.querySelector('.barM button:first-child').textContent='→ '+(index===0?'ورشة الخطّاط':'القطعة السابقة')
 root.querySelector('.barM button:last-child').textContent=(index===3?'مرصد الكلمات':'القطعة التالية')+' ←'
 if(old!==null&&old!==index){
 bar.scrollIntoView({block:"start",behavior:"instant"})
 rustle()
 const forward=(old+1)%4===index
 if(!matchMedia('(prefers-reduced-motion:reduce)').matches){
 let sheet=document.createElement('div');sheet.className='turnSheet '+(forward?'forward':'backward');sheet.setAttribute('aria-hidden','true')
 spread.append(sheet);sheet.addEventListener('animationend',()=>sheet.remove(),{once:true})
 }
 }
}
function enableLens(btn,pic){
 let on=false,glass=document.createElement('span'),toggle=$('glass')
 toggle.disabled=false;glass.className='glassView';glass.setAttribute('aria-hidden','true')
 glass.style.backgroundImage='url("'+pic.currentSrc+'")'
 function move(e){
 const r=pic.getBoundingClientRect(),factor=Math.min((r.width-24)/pic.naturalWidth,(r.height-24)/pic.naturalHeight)
 const w=pic.naturalWidth*factor,h=pic.naturalHeight*factor
 const x=Math.min(w/2,Math.max(-w/2,(e?.clientX??r.left+r.width/2)-r.left-r.width/2)),y=Math.min(h/2,Math.max(-h/2,(e?.clientY??r.top+r.height/2)-r.top-r.height/2))
 const radius=glass.offsetWidth/2
 glass.style.left=Math.max(0,Math.min(r.width-2*radius,r.width/2+x-radius))+'px'
 glass.style.top=Math.max(0,Math.min(r.height-2*radius,r.height/2+y-radius))+'px'
 glass.style.backgroundSize=w*2.8+'px '+h*2.8+'px'
 glass.style.backgroundPosition=(radius-4-(w/2+x)*2.8)+'px '+(radius-4-(h/2+y)*2.8)+'px'
 }
 toggle.onclick=()=>{
 stopVoice();M.run=false;syncAuto();on=!on;toggle.setAttribute('aria-pressed',on);toggle.textContent=on?'إغلاق العدسة':'عدسة التفاصيل'
 btn.style.touchAction=on?'none':'';btn.style.cursor=on?'crosshair':'zoom-in'
 if(on){btn.append(glass);move();btn.querySelector('.badge').textContent='مرّر إصبعك أو المؤشّر'}
 else{glass.remove();btn.querySelector('.badge').textContent='⤢　تكبير الأصل'}
 }
 btn.onclick=e=>{if(!on||e.detail===0)original()}
 btn.onpointermove=e=>{if(on)move(e)}
 btn.onpointerdown=e=>{if(on){btn.setPointerCapture(e.pointerId);move(e)}}
}
function notebook(){
 const d=artDialog('<div class="scribePages"></div><div class="line"><button id="earlier">→ السابق</button><span id="leafNo"></span><button id="later">التالي ←</button></div>')
 d.classList.add('scribe');d.querySelector('strong').textContent='دفتر الناسخ · نموذج تعليمي من تأليفنا'
 const scenes=[
 ['١','العنوان','في رَصْدِ السَّماءِ','العنوان مفتاح موضوع الكتاب. في هذه الصفحة وضعناه بالمداد الأحمر لتمييزه من بقيّة الكلام.'],
 ['٢','المتن','رَقَبَ الرَّاصِدُ النُّجُومَ،<br>وَدَوَّنَ مَوَاضِعَهَا فِي دَفْتَرِهِ.','المتن هو النصّ الأساسيّ. لاحظ المساحة الواسعة التي تركها الناسخ حول السطور.'],
 ['٣','الهامش','رَقَبَ الرَّاصِدُ النُّجُومَ،<br>وَدَوَّنَ مَوَاضِعَهَا فِي دَفْتَرِهِ.','أضاف قارئ شرحًا لكلمة «رَقَبَ» خارج المتن. وقد نجد في الهوامش تصويبات أو إحالات إلى كتب أخرى.'],
 ['٤','حَرْد المتن','تَمَّ نَسْخُ هَذِهِ الوَرَقَةِ<br>عَلَى يَدِ سَلْمَى.','قد يكتب الناسخ في الختام اسمه ومكان النسخ وتاريخه. واسم الناسخ قد يختلف عن اسم المؤلّف.']
 ]
 let i=0
 function show(){
 const [n,title,line,detail]=scenes[i]
 d.querySelector('.scribePages').innerHTML='<article><small>صناعة الكتاب</small><h2>'+title+'</h2><p>'+detail+'</p></article><section class="sample">'+(i===2?'<aside>رَقَبَ<br>أيْ رَصَدَ</aside>':'')+'<div class="'+(i===0||i===3?'redInk':'')+'">'+line+'</div></section>'
 $('leafNo').textContent='الصفحة '+n+' من ٤';$('earlier').disabled=i===0;$('later').disabled=i===3
 }
 $('earlier').onclick=()=>{i--;rustle();show()};$('later').onclick=()=>{i++;rustle();show()};show()
}
