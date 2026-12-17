const $=id=>document.getElementById(id),area=$('area'),hero=$('hero'),grades='الأول الثاني الثالث الرابع الخامس السادس السابع الثامن التاسع'.split(' '),letters=[...'منارة'],num=i=>String(i).replace(/\d/g,x=>'٠١٢٣٤٥٦٧٨٩'[x]),labels=['جزيرة الكنز','قلعة الضاد','دار الحكمة','تحدّي العائلة','غرفة الفنار']
let g=-1,marks=[],mem={},visited=[],task=-1,stage=0,sequence=[],digits=[],resume=false
function read(key,d){try{return JSON.parse(localStorage.getItem(key))||mem[key]||d}catch{return mem[key]||d}}
function save(key,val){mem[key]=val;try{localStorage.setItem(key,JSON.stringify(val))}catch{}}

function screen(n,show=false){
 document.querySelector("dialog.detail17[open]")?.close()
 if(n!==2)tourReturn=null
 leaveMuseum()
 readingMode(n)
 document.body.classList.toggle("junior",n===1&&g>=0&&g<3);document.body.dataset.page=n;cancelAnimationFrame(window.movieFrame);document.body.classList.toggle('night',n===2);document.querySelectorAll('nav button').forEach((b,i)=>{b.classList.toggle('active',n===i);if(n===i)b.setAttribute('aria-current','page');else b.removeAttribute('aria-current')})
 hero.style.display=show?'':'none';hero.classList.remove('lit');scrollTo(0,0)
}
function home(){
 screen(0,true);$('story').textContent='أبحر في رحلة الضاد، وتجوّل بين المخطوطات والنجوم، واصنع هديّةً بحروفك.';$('go').textContent=player&&g>=0?'تابع مغامرتك':'ابدأ المغامرة'
 area.innerHTML=menu()
}
function selectGrade(){
 if(!player)return showPass()
 if(g>=0)return map()
 screen(1)
 const bands=['الصفوف الأولى','الصفوف المتوسطة','الصفوف الإعدادية']
 area.innerHTML='<section class="grade-picker"><div class="grade-top"><div><h1>اختر صفّك الدراسي</h1><p>اجمع حروف «منارة» وفكّ رمز الفنار.</p></div><button onclick="home()">الرئيسية</button></div><div class="grade-bands">'+bands.map((title,n)=>'<section class="grade-band band-'+n+'"><h2>'+title+'</h2><div class="grade-list">'+grades.slice(n*3,n*3+3).map((v,j)=>'<button class="grade" onclick="start('+(n*3+j)+')"><b>'+num(n*3+j+1)+'</b><span>الصفّ '+v+'</span></button>').join('')+'</div></section>').join('')+'</div></section>'
}
function journey(){if(g>=0){if(resume)step();else map()}else selectGrade()}
function start(i){if(!player)return showPass();g=i;resume=false;player.grade=g;player.marks=marks=[];keep();map()}
function map(){
 resume=false;let won=marks.length===5;screen(1,true);hero.classList.toggle('lit',won)
 $('story').textContent=won?'أرسلتَ إشارة العبور، وأبحرت السفينة بأمان. شهادتك بانتظارك.':'اجمع الحروف الأربعة الأولى. اكتشف الكنز وفكّ الشيفرة واقرأ الدليل وتعاون مع عائلتك، وفي غرفة الفنار ينتظرك القفل الأخير.'
 $('go').textContent=won?'شهادتي ↓':'محطّاتي ↓'
 area.innerHTML='<div class="panel"><div class="line"><button onclick="showPass()">جوازي · تبديل الطالب</button><h2>الصفّ '+grades[g]+' · جواز الضاد</h2><div>'+letters.map((l,i)=>'<span class="stamp '+(marks.includes(i)?'done':'')+'">'+(marks.includes(i)?l:'؟')+'</span>').join('')+'</div></div>'+(won?'<p> <button class="gold" onclick="cert()">حفظ الشهادة ↓</button></p>':'')+'<div class="grid trail">'+labels.map((l,i)=>'<button class="station station-'+i+' '+(marks.includes(i)?'good':'')+'" onclick="play('+i+')" '+(i===4&&marks.length<4?'disabled':'')+'><span class="station-image"><span class="medal">'+(marks.includes(i)?'✓':num(i+1))+'</span></span><span class="station-title">'+l+'<small>'+['اكتشف الكلمة','فكّ الشيفرة','اقرأ الدليل','تعاونوا معاً',marks.length<4?'تُفتح بعد جمع أربعة حروف':'رتّب الرسالة وافتح القفل'][i]+'</small></span></button>').join('')+'</div><p><small>لكلّ جواز صفّ واحد. لتغيير الصفّ أنشئ جوازًا جديدًا. <button onclick="resetGame()">بدء من جديد</button></small></p></div>'
 area.scrollIntoView({block:'start'})
}
function resetGame(){if(confirm('إعادة رحلتك ومسح وسامها فقط؟')){marks=player.marks=[];player.seals=player.seals.filter(k=>k!==0);keep();refreshPass();map()}}
function order(){
 let words=messages[g].split(' '),list=shuffle([...words]);if(list.join(' ')===messages[g])list.reverse();sequence=[]
 $('quiz').innerHTML='<h2>أَعِدْ بِنَاءَ الرِّسَالَةِ الأَصْلِيَّةِ</h2><p>اِبْدَأْ بِـ «'+words[0]+'» وَاخْتِمْ بِـ «'+words.at(-1)+'»</p><h2 id="built" class="source">…</h2><div id="tiles"></div><p id="hint" role="status"></p><button onclick="order()">إعادة الترتيب</button>'
 for(let v of list){let b=document.createElement('button');b.textContent=v;$('tiles').append(b);b.onclick=()=>{sequence.push(v);b.disabled=true;$('built').textContent=sequence.join(' ');if(sequence.length===words.length){if(sequence.join(' ')===messages[g]){fx('yes');$('hint').innerHTML='<button class="gold" onclick="stage++;step()">افتح القفل الأخير ←</button>'}else $('hint').textContent='قد يصحّ ترتيبك لغويًّا. حاول استعادة النصّ الأصليّ كما كُتب.'}}}
}
function lock(){
 const keysByGrade=['ث ب ت','ش ن ف','ي ق ج','رَاصِد رَصَدَ مَنَارَة','قَلَم مَكْتَب كُتُب','مَكَاتِب نَجْم عَالِم','رَصَدَ رَاصِد اِسْتَرْصَدَ','كَتَبَ كَاتِب كَاتَبَ','عَلِمَ عَالِم تَعَلَّمَ']
 let [clue,code]=[g<3?'عُدَّ النُّقَطَ فِي كُلِّ حَرْفٍ مِنَ اليَمِينِ.':g<6?'عدّ حروف كلّ كلمة من اليمين، من دون الحركات.':'عدّ حروف الجذر، ثمّ حروف اسم الفاعل، ثمّ الحروف الزائدة على الجذر في الفعل الأخير. احسب الشدّة حرفين.',['312','311','221','435','343','534','343','341','342'][g]]
 digits=[];$('quiz').innerHTML='<h2>رمز إشارة العبور</h2><p>'+clue+'</p><h2 class="source">'+keysByGrade[g].split(' ').join('　•　')+'</h2><div id="slots"></div><div id="keys"></div><p id="hint" role="status"></p><button onclick="lock()">مسح</button>'
 function draw(){$('slots').innerHTML=[0,1,2].map(i=>'<span class="stamp">'+(digits[i]||'؟')+'</span>').join('')}draw()
 for(let n=1;n<=5;n++){let b=document.createElement('button');b.textContent=num(n);$('keys').append(b);b.onclick=()=>{if(digits.length===3)digits=[];$('hint').textContent='';digits.push(num(n));draw();if(digits.length===3){if(digits.join('')===num(code))finish();else fx('no'),$('hint').textContent='القفل مغلق. أدخل الأرقام مجدّداً بدءاً من اليمين.'}}}
}
function finish(){
 mood("win")
 fx("badge");resume=false;if(!marks.includes(task))marks.push(task);player.marks=marks;if(marks.length===5)stampBadge(0);keep()
 $('quiz').innerHTML='<h2>أحسنت! حصلت على الحرف</h2><span class="medal">'+letters[task]+'</span><p>'+num(marks.length)+' من ٥ حروف</p><button class="gold" onclick="map()">'+(marks.length===5?'أضئ الفنار':'متابعة الرحلة')+'</button>'
}
function shuffle(a){for(let i=a.length-1;i>0;i--){let j=Math.floor(Math.random()*(i+1));[a[i],a[j]]=[a[j],a[i]]}return a}
async function cert(gold=false){
if(!player||marks.length!==5||gold&&player.seals.length!==5)return
let pupil=player.name,grade=grades[g],logo=document.querySelector('.brand img');await Promise.all([document.fonts.load('700 76px ManaraKufi'),logo.decode()]);
let c=document.createElement('canvas');c.width=1500;c.height=1050;let a=c.getContext('2d');a.fillStyle='#fffdf5';a.fillRect(0,0,1500,1050)
for(let n of [30,50]){a.strokeStyle=n===30?'#123778':'#e4b341';a.lineWidth=8;a.strokeRect(n,n,1500-n*2,1050-n*2)}
a.drawImage(logo,650,80,200,195);a.textAlign='center';a.direction='rtl'
;['مدرسة المنارة الخاصة',gold?'سفير اللغة العربية · الوسام الذهبي':'شهادة فارس الضاد',pupil,'الصفّ '+grade,gold?'لإتمام أجنحة مهرجان المنارة الخمسة':'لإتمام محطّات رحلة الضاد الخمس','اليوم العالمي للغة العربية  •  كانون الأول ٢٠٢٦'].forEach((s,i)=>{a.fillStyle=i===2?'#9d6712':'#103778';a.font='bold '+[46,76,86,46,49,38][i]+'px ManaraKufi,sans-serif';a.fillText(s,750,350+i*116,1300)})
a.fillStyle='#b88930';a.font='40px ManaraKufi';for(let x of [120,1380])for(let y of [150,925])a.fillText('✦',x,y);fx("final");awardImage(c)}
musicUI();home()
function routeFromLink(){if(location.hash==='#cards')return studio(true);if(location.hash==='#pen')return room(0);if(location.hash==='#stars')return room(2);let k=['#ornament','#scholars','#syria'].indexOf(location.hash);if(k>=0){easy=read('mLevel','full')==='easy';room([3,4,6][k]);return}if(location.hash==='#museum')museum();else if(location.hash==='#manuscripts'){easy=read('mLevel','full')==='easy';gallery(1)}}
routeFromLink();window.addEventListener('hashchange',routeFromLink)
