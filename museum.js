const halls=[
['ورشة الخطّاط','القصبة والدواة','مِنْ أَثَرِ القَلَمِ','يَبْدَأُ الحَرْفُ بِقَصَبَةٍ. يَبْرِي الخَطّاطُ طَرَفَها، ثُمَّ يَغْمِسُهُ فِي المِدادِ.','يترك السِّنّ العريض أثراً مختلفاً باختلاف اتّجاه حركته. في الحرف الواحد يتجاور الخطّ الرفيع والخطّ السميك.','في بعض الخطوط يقيس الخطّاط طول الألف بنقاطٍ يرسمها بسنّ قلمه. هكذا يصبح القلم نفسه أداةً للقياس.'],
['دار المخطوطات','كتاب مجلّد','رِحْلَةُ كِتَابٍ','قَبْلَ الطِّباعَةِ، كَانَ النّاسِخُ يَكْتُبُ صَفَحاتِ الكِتَابِ بِيَدِهِ، وَيَتْرُكُ حَوْلَ النَّصِّ مَسَاحَةً تُسَمَّى الهَامِشَ.','في الهوامش قد نجد تصحيحاً لكلمة، أو شرحاً لمعناها بخطّ قارئ آخر. تحمل الصفحة الواحدة أصواتاً من أزمنة مختلفة.','قد يذكر الناسخ اسمه وتاريخ فراغه من النسخ في آخر الكتاب. تُجمع الأوراق في كراريس، ثم تُخاط ويُضاف الغلاف لحمايتها.'],
['مرصد الكلمات','ذات الحِلَق','مِنَ الكَلِمَةِ إِلَى السَّمَاءِ','رَصَدَ الفَلَكِيُّ النُّجُومَ. هُوَ رَاصِدٌ، وَالمَكَانُ مَرْصَدٌ. ثَلَاثُ كَلِمَاتٍ يَجْمَعُهَا جَذْرٌ وَاحِدٌ.','أمامك نموذج مبسّط لذات الحِلَق. تمثّل الحلقات دوائر متخيّلة على الكرة السماوية، منها خطّ الاستواء السماوي.','يميل مسار الشمس الظاهريّ السنويّ على خطّ الاستواء السماويّ. يصف الفلكيّون هذه الدائرة بعبارة «دائرة البروج».'],
['ديوان الزخرفة','نجمة ثمانيّة','هَنْدَسَةُ الصَّفْحَةِ','مُرَبَّعَانِ مُتَطَابِقَانِ لَهُمَا مَرْكَزٌ وَاحِدٌ. نُدِيرُ أَحَدَهُمَا ثُمُنَ دَوْرَةٍ، فَتَظْهَرُ نَجْمَةٌ بِثَمَانِيَةِ رُؤُوسٍ.','إذا دارت النجمة الثمانيّة المنتظمة ٤٥ درجة حول مركزها عادت إلى هيئتها الأولى. يُسمّى هذا التماثل الدورانيّ.','تتكرّر الوحدات الزخرفيّة في أُطر الصفحات. أمّا التذهيب فهو تزيينٌ بالذهب، وقد نجده حول العناوين وفي أوائل الكتب.']
]
const collections=[
{heads:['من القصبة إلى القلم','سُمك الخطّ','نقطة للقياس'],kids:['يَبْرِي الخَطَّاطُ قَصَبَةً، ثُمَّ يَغْمِسُهَا فِي الحِبْرِ.','يَتَغَيَّرُ سُمْكُ الخَطِّ مَعَ حَرَكَةِ القَلَمِ.','يَرْسُمُ الخَطَّاطُ نُقَطًا لِيَقِيسَ طُولَ الحَرْفِ.'],lab:'جرّب سنّ القصبة',source:'المتروبوليتان · ورقة مكتوبة بقلم قصب',url:'https://www.metmuseum.org/art/collection/search/448369'},
{heads:['صفحة بخطّ اليد','أصوات في الهامش','من الورق إلى المجلّد'],kids:['يَكْتُبُ النَّاسِخُ الكِتَابَ بِيَدِهِ، وَيَتْرُكُ فَرَاغًا حَوْلَ السُّطُورِ.','نُسَمِّي هَذَا الفَرَاغَ هَامِشًا. قَدْ نَجِدُ فِيهِ شَرْحًا لِكَلِمَةٍ.','يَجْمَعُ المُجَلِّدُ الأَوْرَاقَ وَيَضَعُ لَهَا غِلَافًا يَحْمِيهَا.'],lab:'تصفّح طبقات المخطوط',source:'المتروبوليتان · فنون الكتاب',url:'https://www.metmuseum.org/es/essays/the-arts-of-the-book-in-the-islamic-world-1600-1800'},
{heads:['عائلة كلمة رَصَدَ','دوائر في السماء','مسار الشمس'],kids:['رَصَدَ الفَلَكِيُّ النُّجُومَ. هُوَ رَاصِدٌ، وَمَكَانُ عَمَلِهِ مَرْصَدٌ.','تُسَاعِدُنَا هَذِهِ الحَلَقَاتُ عَلَى تَخَيُّلِ دَوَائِرَ فِي السَّمَاءِ.','تُمَثِّلُ إِحْدَى الحَلَقَاتِ طَرِيقَ الشَّمْسِ بَيْنَ النُّجُومِ خِلَالَ سَنَةٍ.'],lab:'تتبّع دائرة البروج',source:'متحف غاليليو · حلقات الكرة السماوية',url:'https://catalogue.museogalileo.it/indepth/Armilla.html'},
{heads:['مربّعان ونجمة','ثُمن دورة','ذهب على الورق'],kids:['نَضَعُ مُرَبَّعًا فَوْقَ مُرَبَّعٍ، ثُمَّ نُدِيرُ أَحَدَهُمَا قَلِيلًا.','ظَهَرَتْ نَجْمَةٌ لَهَا ثَمَانِيَةُ رُؤُوسٍ!','يُزَيِّنُ الفَنَّانُ طَرَفَ الصَّفْحَةِ بِنُجُومٍ صَغِيرَةٍ وَذَهَبٍ.'],lab:'اصنع نجمة ثمانيّة',source:'المتروبوليتان · هندسة الزخرفة',url:'https://www.metmuseum.org/learn/educators/curriculum-resources/art-of-the-islamic-world/unit-three/primary-characteristics-of-islamic-geometric-decoration'}
]
let M=null, easy=false
function leaveMuseum(){
 if(!M)return
 if(M.speaking){M.speaking=false;window.speechSynthesis?.cancel()}
 M=null
}
function tabs(){return '<div class="mtabs" aria-label="مستوى القراءة">'+['قراءة مبسّطة','قراءة موسّعة'].map((t,k)=>'<button aria-pressed="'+(easy===(k===0))+'" onclick="level('+(k===0)+')">'+t+'</button>').join('')+'</div>'}
function level(b){easy=b;save('mLevel',b?'easy':'full');if(M?.guide){M.render();return}if(M?.bookcase){stopVoice();$('words').textContent=exhibits[M.i][M.index][easy?4:5];document.querySelector('.mtabs').outerHTML=tabs();return}if(M){stopVoice();M.part=-1;M.time=Math.floor(M.time/10)*10;if(M.time>=30)M.time=20;document.querySelector('.mtabs').outerHTML=tabs()}else museum()}
function museum(){
 fx("museum")
 tourReturn=null;screen(2);easy=read('mLevel','full')==='easy'
 area.innerHTML=`<div class="museum">
 <section class="front"><div><small>مُتْحَفُ المَنَارَةِ الرَّقْمِيُّ</small><h1>متحف اللغة العربية</h1><p>من سنّ القصبة إلى مزولة دمشق، اكتشف كيف كتب الناس العربيّة، ودرسوها، ولعبوا بحروفها.</p><div class="mrow"><button class="gold" onclick="guided()">▶　ابدأ الجولة</button><span>٧ قاعات　·　٢٩ مشهدًا　·　٤ دقائق و٥٠ ثانية</span></div></div></section>
 ${player?'':'<div class="mrow note">لجمع وسام مستكشف التراث، افتح جوازك قبل الجولة. <button onclick="showPass()">جواز المهرجان</button></div>'}
 <div class="mrow intro"><h2>اختر قاعتك</h2>${tabs()}</div>
 <div class="cases">${halls.map((h,i)=>`<button onclick="room(${i})"><span class="framed"><span class="scene s${i}"></span><b>٠${num(i+1)}</b></span><strong>${h[0]}</strong><span>${i===1?'مخطوط وثلاث ورقات':collections[i].lab}　←</span></button>`).join('')}</div>
 <div class="mrow note">المشاهد والمجسّمات تصوّرات تعليميّة. يمكنك الاطّلاع على الأصول من دار المخطوطات. ${resume?'<button onclick="journey()">متابعة اللعبة</button>':''}</div></div>`
}
function stopVoice(){if(M?.speaking){M.speaking=false;speechSynthesis.cancel();$('readaloud').textContent='استمع للنصّ'}}
function narrate(){
 let m=M
 if(m.speaking){stopVoice();return}
 m.run=false;if(m.bookcase)syncAuto()
 let synth=window.speechSynthesis,voice=synth?.getVoices().find(v=>/^ar/i.test(v.lang))
 if(!synth||!window.SpeechSynthesisUtterance||(synth.getVoices().length&&!voice)){$('msg').textContent='القراءة الصوتيّة غير متاحة على هذا الجهاز.';return}
 let u=new SpeechSynthesisUtterance($('words').textContent);u.lang=voice?.lang||'ar-SA';if(voice)u.voice=voice;u.rate=.86;m.speaking=true;m.utter=u;$('readaloud').textContent='إيقاف الصوت';$('msg').textContent=''
 u.onend=u.onerror=e=>{if(M!==m||!m.speaking||m.utter!==u)return;m.speaking=false;$('readaloud').textContent='استمع للنصّ';if(e.type==='error')$('msg').textContent='تعذّرت القراءة. تحقّق من توفّر صوت عربي في جهازك.'}
 synth.speak(u)
}
function jump(n){stopVoice();M.time=n;M.run=false;M.part=-1}
function togglePlay(){stopVoice();if(M.time>=30)M.time=0;M.run=!M.run}
function modeLab(lab){
 stopVoice();M.lab=lab;M.run=false;M.drag=false;M.dirty=true
 $('lab').hidden=!lab;$('modelView').hidden=lab
 $('modes').querySelectorAll('button').forEach((b,i)=>b.setAttribute('aria-pressed',String(!!i===lab)))
 if(lab)renderLab(M.i)
}
function room(i,all=false,extra=false){
 if((i===1&&!extra)||i>3)return gallery(i,all)
 screen(2);visitHall(i);let h=halls[i],info=collections[i],reduce=matchMedia('(prefers-reduced-motion: reduce)').matches
 let m=M={i,all,run:all,time:0,part:-1,angle:-.36,tilt:.14,zoom:1,dirty:true,drag:false,lab:false,spin:!reduce,speaking:false}
 window.speechSynthesis?.getVoices()
 area.innerHTML=`<div class="museum"><div class="mrow headingM"><button onclick="museum()">→　بهو المتحف</button><div class="mnav">${halls.map((r,k)=>`<button aria-current="${i===k}" onclick="room(${k},${all})"><span>٠${num(k+1)}</span> ${r[0]}</button>`).join('')}</div></div>
 <section class="view"><div class="mleft"><div id="modes" class="mtabs"><button aria-pressed="true" onclick="modeLab(false)">المجسّم</button><button aria-pressed="false" onclick="modeLab(true)">${info.lab}</button></div>
 <div id="modelView"><div class="model"><span class="scene s${i}"></span><canvas id="object" width="720" height="720" tabindex="0" aria-label="${h[1]}، اسحب أو استخدم الأسهم لتدوير المجسّم"></canvas><span class="dragTip">اسحب لتدوير القطعة</span></div>
 <div class="toolsM"><button aria-label="تكبير" onclick="zoomBy(.15)">＋</button><button aria-label="تصغير" onclick="zoomBy(-.15)">−</button><button id="spin" onclick="M.spin=!M.spin"></button><button onclick="M.angle=-.36;M.tilt=.14;M.zoom=1;M.ringCode=0;document.querySelectorAll('.mechanism input').forEach(v=>v.value=0);M.dirty=true">إعادة الضبط</button></div></div>
 <div id="lab" hidden></div></div>
 <article><small>٠${num(i+1)} / ٠٧　 ·　 ${h[0]}</small><h1>${h[1]}</h1>${tabs()}
 <div class="stepsM">${info.heads.map((t,k)=>`<button onclick="jump(${k*10})">${t}</button>`).join('')}</div>
 <p id="words"></p><div class="mrow"><button id="readaloud" onclick="narrate()">استمع للنصّ</button><a href="${info.url}" target="_blank" rel="noopener noreferrer">${info.source} ↗</a></div><small id="msg" role="status"></small></article></section>
 <div class="barM"><button class="gold" id="pause" onclick="togglePlay()"></button><input id="seek" aria-label="موضع العرض بالثواني" type="range" min="0" max="30" step=".1" oninput="jump(+this.value)"><span id="clock"></span><button onclick="${i===5?'museum()':'room('+(i+1)+','+all+')'}">${i===5?'بهو المتحف':'القاعة التالية'}　←</button></div>
 <p class="note">القراءة الصوتية تعتمد على الأصوات العربية المتاحة في جهازك. ${all?'تنتقل الجولة تلقائياً بين القاعات.':'يمكنك تشغيل مشاهد هذه القاعة أو تصفّحها بالضغط على العناوين.'}</p></div>`
 let c=$('object'),x,y,prev=performance.now(),timer=-1
 if(i===0||i===2)installInstrument(c,m);if(i===3)setEnamel(c,m)
 c.onpointerdown=e=>{m.drag=true;c.setPointerCapture(e.pointerId);x=e.clientX;y=e.clientY;m.spin=false}
 c.onpointermove=e=>{if(m.drag){m.angle+=(e.clientX-x)*.015;m.tilt=Math.max(-1.4,Math.min(1.4,m.tilt+(e.clientY-y)*.015));x=e.clientX;y=e.clientY;m.dirty=true}}
 c.onlostpointercapture=c.onpointerup=()=>m.drag=false
 c.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();m.spin=false;m.angle+=e.key==='ArrowRight'?.2:e.key==='ArrowLeft'?-.2:0;m.tilt+=e.key==='ArrowUp'?-.2:e.key==='ArrowDown'?.2:0;m.dirty=true}
 function frame(now){
 if(M!==m||!c.isConnected)return
 window.movieFrame=requestAnimationFrame(frame)
 if(now-prev<40)return
 let dt=document.hidden?0:Math.min(.6,(now-prev)/1000);prev=now
 if(m.run&&!m.drag){m.time+=dt;if(m.time>=30){if(all&&i<6){room(i+1,true);return}m.run=false;m.time=30}}
 let j=Math.min(2,Math.floor(m.time/10))
 if(m.part!==j){m.part=j;$('words').textContent=easy?info.kids[j]:h[j+3];document.querySelectorAll('.stepsM button').forEach((b,k)=>b.setAttribute('aria-pressed',k===j))}
 let state=[Math.floor(m.time*10),m.run,m.spin].join('-')
 if(timer!==state){timer=state;$('seek').value=m.time;$('clock').textContent=num(Math.floor(m.time))+' / ٣٠ ث';$('pause').textContent=m.run?'Ⅱ　إيقاف':m.time===30?'↻　إعادة':'▶　تشغيل';$('spin').textContent=m.spin?'تثبيت القطعة':'تدوير تلقائي'}
 if(!m.lab){if(m.spin&&!m.drag){m.angle+=dt*.19;m.dirty=true}if(m.dirty){drawModel(c,i,m.angle,m.tilt);m.dirty=false}}
 }
 returnButton();frame(prev+41);if(extra)modeLab(true)
}
function zoomBy(d){M.zoom=Math.max(.7,Math.min(1.45,M.zoom+d));M.dirty=true}
function restoreTiles(i){
 let a=[['مَ نَ ا رَ ة','بَ حْ ر','قَ مَ ر','نُ و ر'],['حُ رُ و ف','قَ لَ م','مَ دْ رَ سَ ة','أُ سْ رَ ة'],['مِ فْ تَ ا ح','جَ زِ ي رَ ة','مَ رْ صَ د','مَ كْ تَ بَ ة']][Math.min(g,2)][i]
 if(g>=3)a=[['كَتَبَ','القَلَمُ','هَدَى','أَسْفَار'],['مِصْبَاح','مَفَاتِيح','مُسَافِر','كُتُب'],['إِشَارَة','مَنَارَات','مَكَاتِب','مَجَالِس'],['اسْتِدْلَال','مُسْتَكْشِف','مُرَاقَبَة','تَعَاوُن'],['مُسْتَنِير','اسْتِنْتَاج','مَرَاصِد','مُتَحَابُّونَ'],['اسْتِضَاءَة','مُسْتَخْرَج','تَجَلِّيَات','اسْتِشَارَة']][g-3][i].match(/.([\u064b-\u0652]*)/gu).join(' ')
 let tiles=a.split(' '),target=tiles.join(''),list=shuffle([...tiles]),chosen=[]
 if(list.join('')===target)list.reverse()
 $('quiz').innerHTML='<h2>رَمِّمِ الكَلِمَةَ</h2><p>أَعِدِ الحُرُوفَ إِلَى تَرْتِيبِهَا. أَوَّلُهَا «'+tiles[0]+'» وَآخِرُهَا «'+tiles[tiles.length-1]+'».</p><h2 class="source" id="out">…</h2><div id="pieces"></div><button onclick="restoreTiles(task)">من جديد</button><button id="help">تلميح</button><p id="tip"></p>'
 $('help').onclick=()=>{$('tip').textContent='الحرف التالي في الأصل هو «'+tiles[chosen.findIndex((v,i)=>v!==tiles[i])<0?chosen.length:chosen.findIndex((v,i)=>v!==tiles[i])]+'»';setTimeout(()=>{if($('tip'))$('tip').textContent=''},3000)}
 for(let v of list){let b=document.createElement('button');b.textContent=v;$('pieces').append(b);b.onclick=()=>{b.disabled=true;chosen.push(v);$('out').textContent=chosen.join('');if(v!==tiles[chosen.length-1]){fx('no');mood('retry');$('tip').textContent='هذا الحرف لا يوافق موضعه. جرّب حرفًا آخر.';chosen.pop();b.disabled=false;$('out').textContent=chosen.join('')||'…';return}if(chosen.length===tiles.length){if(chosen.join('')===target)finish();else $('tip').textContent='جرّب ترتيباً آخر أو استعن بالتلميح.'}}}
}
function drawModel(canvas,id,a,t){
 if(id===0||id===2)return renderRelief(canvas,id===0?-2:-3,a,t,M.zoom,id===0?0:M.ringCode||0)
 if(id===3)return renderRelief(canvas,-1,a,-t,M.zoom,M.tone||0)
 const ctx=canvas.getContext('2d'),sin=Math.sin,cos=Math.cos,pi=Math.PI,gold='#e7a343',jade='#087568',ink='#133465',ivory='#efd5a0',faces=[]
 ctx.clearRect(0,0,720,720)
 function point([x,y,z]){
 let u=x*cos(a)+z*sin(a),v=z*cos(a)-x*sin(a),d=v*cos(t)+y*sin(t),s=250*M.zoom/(1-d*.19)
 return [360+u*s,360+(y*cos(t)-v*sin(t))*s,d]
 }
 function face(ps,color,edge=false){
 let p=ps.map(point),z=p.reduce((sum,v)=>sum+v[2],0)/p.length
 faces.push([z,p,color,edge])
 }
 function tube(f,r,col,n=48){
 let last
 for(let i=0;i<=n;i++){
 let v=f(i/n),next=f(i/n+.0001),d=next.map((m,j)=>m-v[j]),l=Math.hypot(...d)||1;d=d.map(m=>m/l)
 let b=Math.hypot(d[0],d[1])||1,U=[-d[1]/b,d[0]/b,0],V=[-d[2]*U[1],d[2]*U[0],b]
 let row=Array.from({length:6},(_,j)=>v.map((m,k)=>m+r*(U[k]*cos(j*pi/3)+V[k]*sin(j*pi/3))))
 if(last)for(let j=0;j<6;j++){let k=(j+1)%6;face([last[j],last[k],row[k],row[j]],col)}
 last=row
 }
 }
 function ring(r,b,c,th=.027,col=gold){
 tube(u=>{let x=r*cos(2*pi*u),y=r*sin(2*pi*u);return [x*cos(c)-y*cos(b)*sin(c),x*sin(c)+y*cos(b)*cos(c),y*sin(b)]},th,col)
 }
 function lathe(profile,col,x=0,slant=0){
 for(let k=1;k<profile.length;k++){
 let p=(i,j)=>{let [y,r]=profile[j];return [x+slant*y+r*cos(i*pi/16),y,r*sin(i*pi/16)]}
 for(let i=0;i<32;i++)face([p(i,k-1),p(i+1,k-1),p(i+1,k),p(i,k)],col)
 }}
 function box(w,h,z,d,col){
 let p=[[-w,-h,z],[w,-h,z],[w,h,z],[-w,h,z]],q=p.map(([x,y])=>[x,y,z+d])
 face(p,col);face(q,col);p.forEach((v,i)=>{let j=(i+1)%4;face([v,p[j],q[j],q[i]],col)})
 }
 if(id===0){
 lathe([[.9,0],[.9,.43],[.8,.6],[.32,.57],[.18,.35],[.05,.34]],ink)
 for(let k=0;k<24;k++){
 let v=k*pi/12,pt=(q,y)=>[(.612-y*.03)*cos(q),y,(.612-y*.03)*sin(q)]
 face([pt(v-.093,.58),pt(v,.42),pt(v+.093,.58),pt(v,.76)],k%2?gold:jade)
 }
 for(let [y,r] of [[.81,.59],[.38,.57],[.29,.53],[.06,.35]])lathe([[y,r],[y-.046,r+.01]],gold)
 lathe([[.06,.34],[.06,.01]],'#080e18')
 lathe([[.13,.08],[-.91,.076],[-.94,0]],'#e1a968',.09,-.47)
 for(let y of [-.27,-.73,-.78])lathe([[y,.086],[y-.023,.088]],'#823619',.09,-.47)
 }else if(id===1){
 box(.66,.86,-.13,.26,ivory)
 for(let j=0;j<8;j++)box(.664,.864,-.12+j*.032,.004,'#b18847')
 for(let z of [-.19,.14])box(.71,.9,z,.05,'#113055')
 for(let side of [-1,1]){
 let z=side*.198
 for(let x of [-.54,.54])for(let y of [-.71,.71]){
 let sx=Math.sign(x),sy=Math.sign(y)
 face([[x,y,z],[x-sx*.21,y,z],[x-sx*.10,y-sy*.10,z],[x,y-sy*.21,z]],gold)}
 for(let j=0;j<32;j++){let q=j*pi/16,pt=(b,r)=>[r*cos(b),1.4*r*sin(b),z]
 face([pt(q-.07,.4),pt(q,.44),pt(q+.07,.4),pt(q,.36)],gold)}
 for(let r of [.61,.56])for(let k=0;k<4;k++){
 let w=r,h=r+.18,p=[[-w,-h],[w,-h],[w,h],[-w,h]],v=p[k],u=p[(k+1)%4]
 tube(m=>[v[0]+m*(u[0]-v[0]),v[1]+m*(u[1]-v[1]),z],.011,gold,2)}
 for(let i=0;i<16;i++){let v=i*pi/8;face([[0,0,z],[.13*cos(v-.3),.2*sin(v-.3),z],[.37*cos(v),.53*sin(v),z],[.13*cos(v+.3),.2*sin(v+.3),z]],i%2?gold:ivory)}
 }
 }else if(id===2){
 for(let k=0;k<72;k++){let q=k*pi/36,r=k%6?.923:.884;face([[r*cos(q-.006),r*sin(q-.006),0],[.995*cos(q-.009),.995*sin(q-.009),0],[.995*cos(q+.009),.995*sin(q+.009),0],[r*cos(q+.006),r*sin(q+.006),0]],ivory)}
 ring(1,0,0,.044);ring(.89,1.56,0);ring(.89,1.56,pi/2);ring(.84,1.55,.41,.04);ring(.83,.5,pi/2,.022,ivory)
 lathe(Array.from({length:15},(_,i)=>[.23*cos(i*pi/14),.23*sin(i*pi/14)]),jade)
 }else{
 for(let k=0;k<2;k++){
 let R=(x,y,z)=>[x*cos(k*pi/4)-y*sin(k*pi/4),y*cos(k*pi/4)+x*sin(k*pi/4),z]
 for(let j=0;j<4;j++){let v=[[-.75,-.75],[.75,-.75],[.75,.75],[-.75,.75]],p=v[j],q=v[(j+1)%4]
 let line=(s,r,z)=>R((p[0]+s*(q[0]-p[0]))*r,(p[1]+s*(q[1]-p[1]))*r,z)
 for(let z of [-.1,.1]){face([line(0,1,z),line(1,1,z),line(1,.8,z),line(0,.8,z)],k?jade:gold);tube(m=>line(m,1,z),.018,ivory,3)}
 face([line(0,1,-.1),line(1,1,-.1),line(1,1,.1),line(0,1,.1)],gold)
 }}
 ring(.43,0,0,.055);ring(.32,0,0,.02,ivory);for(let i=0;i<8;i++){let q=i*pi/4;face([[0,0,.16],[.59*cos(q-.25),.59*sin(q-.25),0],[.59*cos(q+.25),.59*sin(q+.25),0]],i%2?jade:gold)}
 }
 faces.sort((a,b)=>a[0]-b[0])
 for(let [,p,col] of faces){
 let [v,u,w]=p,x=u.map((m,i)=>m-v[i]),y=w.map((m,i)=>m-v[i]),nx=(x[1]*y[2]-x[2]*y[1])*256,ny=(x[2]*y[0]-x[0]*y[2])*256,nz=x[0]*y[1]-x[1]*y[0],l=Math.hypot(nx,ny,nz)||1
 let light=Math.abs((-.45*nx-.62*ny+.65*nz)/l),rgb=parseInt(col.slice(1),16)
 ctx.fillStyle=ctx.strokeStyle='rgb('+[16,8,0].map(j=>Math.min(255,((rgb>>j)&255)*(.51+.72*light)+55*light**9)).join(',')+')'
 ctx.lineWidth=1.4;ctx.beginPath();for(let v of p)ctx.lineTo(v[0],v[1]);ctx.closePath();ctx.fill();ctx.stroke()
 }
}
function renderLab(i){
 const labels=['زاوية سنّ القلم','طبقات الصفحة','موضع الشمس على الدائرة','دوران المربّع'],max=[90,3,360,45],init=[32,1,32,18]
 $('lab').innerHTML='<canvas id="experiment" width="800" height="540" aria-label="'+collections[i].lab+'"></canvas><label for="move">'+labels[i]+'　<output id="value"></output></label><input id="move" type="range" min="'+(i===1?1:0)+'" max="'+max[i]+'" value="'+init[i]+'"><p id="detail"></p>'
 let ctx=$('experiment').getContext('2d'),pi=Math.PI
 function plot(){
 let v=+$('move').value,a=pi*v/180
 $('value').textContent=num(v)+(i===1?' من ٣':'°')
 const gold='#ffcf7e',blue='#61ddd7',navy='#0c2540',paper='#f7e7bd',ink='#172e46'
 ctx.fillStyle=i<2?paper:navy;ctx.fillRect(0,0,800,540)
 function line(x,y,u,w,c,s){ctx.strokeStyle=c;ctx.lineWidth=s;ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(u,w);ctx.stroke()}
 function text(s,x,y,size,c){ctx.fillStyle=c;ctx.textAlign='center';ctx.font='700 '+size+'px Naskh,serif';const maxWidth=Math.min(2*(Math.min(x,800-x)-14),i===1&&x===460?520:770);const width=ctx.measureText(s).width;if(width>maxWidth)ctx.font='600 '+Math.floor(size*maxWidth/width)+'px Naskh,serif';ctx.fillText(s,x,y)}
 if(i===0){
 for(let y=100;y<480;y+=70)line(45,y,755,y,'#d4bf94',1)
 for(let k=0;k<620;k++){let x=715-k,y=275+104*Math.sin(k/64);let u=35*Math.cos(a),w=35*Math.sin(a);line(x-u,y-w,x+u,y+w,ink,3)}
 line(633,92,633+78*Math.cos(a),92+78*Math.sin(a),'#ab4829',10)
 text('أثر السِّنّ العريض',400,495,36,ink)
 $('detail').textContent='حرّك المؤشّر. يبقى مسار القلم ثابتاً ويتغيّر عرض الحبر مع ميل السِّنّ.'
 }else if(i===1){
 ctx.strokeStyle='#a07835';ctx.lineWidth=3;ctx.strokeRect(186,54,550,393);ctx.strokeRect(193,61,536,379)
 text('في رَصْدِ السَّمَاءِ',460,135,47,'#952e22')
 text('رَقَبَ الرّاصِدُ النُّجُومَ',460,235,52,ink);text('وَدَوَّنَ مَوَاضِعَهَا فِي دَفْتَرِهِ.',460,317,44,ink)
 if(v>1){text('رَقَبَ',102,189,36,'#9f3721');text('أيْ رَصَدَ',102,237,34,'#9f3721');line(95,259,162,259,'#9f3721',2)}
 if(v===3)text('تَمَّ النَّسْخُ عَلَى يَدِ سَلْمَى',460,404,34,'#9f3721')
 text('صفحة تعليمية من تأليفنا',400,504,28,ink)
 $('detail').textContent=['','المتن هو النصّ الأساسي داخل الإطار. حرّك المؤشّر لتكشف ما أضافه القرّاء.','في الهامش شرحٌ لكلمة «رَقَبَ». قد يُضيفه قارئ بعد كتابة النصّ.','في آخر النصّ عبارة تُعرّف بالناسخ، وهي مثال على حرد المتن.'][v]
 }else if(i===2){
 ctx.strokeStyle='#7293aa';ctx.lineWidth=2;ctx.beginPath();ctx.arc(400,246,206,0,pi*2);ctx.stroke()
 for(let k=0;k<55;k++){ctx.fillStyle='#fff9';ctx.fillRect((k*193)%790,(k*37)%433,2,2)}
 for(let r of [0,-23.44*pi/180]){ctx.beginPath();ctx.ellipse(400,246,206,68,r,0,2*pi);ctx.strokeStyle=r?gold:blue;ctx.lineWidth=5;ctx.stroke()}
 ctx.save();ctx.translate(400,246);ctx.rotate(-23.44*pi/180);ctx.fillStyle=gold;ctx.shadowColor=gold;ctx.shadowBlur=26;ctx.beginPath();ctx.arc(206*Math.cos(a),68*Math.sin(a),16,0,2*pi);ctx.fill();ctx.restore()
 text('خطّ الاستواء السماويّ',600,510,31,blue);text('دائرة البروج',193,510,31,gold)
 $('detail').textContent='حرّك الشمس على المسار الذهبي. يلتقي المساران في نقطتَي الاعتدال. الرسم يوضّح الميل ولا يمثّل مقياساً للرصد.'
 }else{
 ctx.save();ctx.translate(400,270)
 for(let r of [0,a]){ctx.save();ctx.rotate(r);ctx.fillStyle=r?'#f6bb4a33':'#2ed6d844';ctx.strokeStyle=r?gold:blue;ctx.lineWidth=9;ctx.fillRect(-160,-160,320,320);ctx.strokeRect(-160,-160,320,320);ctx.restore()}
 ctx.restore();$('detail').textContent=v===45?'عند ٤٥° تتوزّع رؤوس النجمة الثمانية بالتساوي حول المركز.':'حرّك المربّع الذهبي من صفر إلى ٤٥ درجة وتأمّل الفراغات بين الضلوع.'
 }}
 $('move').oninput=plot;plot();if(i===0||i===3)craft(i);else document.fonts.load('700 24px Naskh').then(()=>{if($('experiment')===ctx.canvas)plot()})
}
