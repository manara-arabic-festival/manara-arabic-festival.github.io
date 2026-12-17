const folios=[
['كتاب صور الكواكب الثابتة','عبد الرحمن الصوفي','أواخر القرن الخامس عشر الميلادي','فَلَك','رَسَمَ الصُّوفِيُّ كُلَّ مَجْمُوعَةٍ مِنَ النُّجُومِ مَرَّتَيْنِ. تُشْبِهُ إِحْدَى الصُّورَتَيْنِ صُورَةَ الأُخْرَى فِي المِرْآةِ.','وصف الصوفي في كتابه ٤٨ كوكبة. تظهر كلّ كوكبة في رسمين متعاكسين، أحدهما كما تبدو في السماء والآخر كما تُرسم على سطح كرة النجوم.','تخيّل نجومًا مرسومة على زجاج نافذة. إذا انتقلت إلى الجهة الأخرى انعكس اليمين واليسار.','446297','https://images.metmuseum.org/CRDImages/is/original/DP232535.jpg'],
['ورقة ساعة الفيل','بديع الزمان الجزري','٧١٥هـ / ١٣١٥م','حِيَل هندسيّة','عَلَى ظَهْرِ الفِيلِ بُرْجٌ صَغِيرٌ. تَجْتَمِعُ أَجْزَاءُ السَّاعَةِ فِي صُورَةٍ وَاحِدَةٍ.','هذه ورقة من نسخة لكتاب الجزري في الحِيَل. نسخها فرّخ بن عبد اللطيف. يساعد الرسم القارئ على تتبّع مواضع الأجزاء التي يصفها النصّ.','ابدأ من جسم الفيل ثم اصعد بعينيك إلى أعلى البرج. يَجمع الرسم في مساحة صغيرة ما يحتاج وصفه إلى أسطر كثيرة.','451402','https://collectionapi.metmuseum.org/api/collection/v1/iiif/451402/888001/main-image'],
['ورقة من كتاب الحشائش','ديسقوريدس · ترجمة عربيّة','القرن الثالث عشر الميلادي','نَبَات','يَرْسُمُ الفَنَّانُ النَّبَاتَ مِنْ جُذُورِهِ إِلَى أَزْهَارِهِ. تَشْرَحُ الصُّورَةُ مَا تَصِفُهُ الكَلِمَاتُ.','انتقل كتاب ديسقوريدس من اليونانية إلى العربية. تجمع هذه الورقة وصف النبات ورسمه، وتكشف عن عناية الرسّام بالتوازن بين جانبي الساق.','تتبّع الساق من أسفل إلى أعلى، ثم قارن اتجاه الأوراق عن يمينها وشمالها.','451825','https://collectionapi.metmuseum.org/api/collection/v1/iiif/451825/879217/main-image'],
['ورقة من المصحف الأزرق','خطّ بالذهب على رَقّ مصبوغ','من النصف الثاني للقرن التاسع إلى منتصف العاشر الميلادي','خَطّ وتذهيب','حُرُوفٌ ذَهَبِيَّةٌ تُضِيءُ صَفْحَةً زَرْقَاءَ. الرَّقُّ جِلْدٌ هُيِّئَ لِلْكِتَابَةِ.','صُبغ الرَّقّ بالنِّيل، وكُتبت الحروف بالذهب، واستُعملت الفضّة لفواصل الآيات. ينسب المتحف الورقة إلى تونس، وربّما إلى القيروان.','في الورقة الأصلية، لاحظ امتداد بعض الحروف أفقياً ليقترب طول السطور بعضها من بعض.','454662','https://collectionapi.metmuseum.org/api/collection/v1/iiif/454662/865540/main-image']
]
const scholars=[
['الخليل بن أحمد الفراهيدي','كتاب العين','القرن الثاني الهجري','الأصوات والمعجم','رَتَّبَ الخَلِيلُ الحُرُوفَ بِحَسَبِ مَخَارِجِهَا. وَبَدَأَ بِحَرْفِ العَيْنِ.','يرتبط اسم الخليل بمعجم «العين». يتبع ترتيب الحروف فيه مخارج أصواتها، فيبدأ بالعين من الحلق ويتدرّج نحو الشفتين.','انطق «عَ» ثم «مَ» ببطء. يخرج حرف العين من الحلق، وتلتقي الشفتان عند نطق الميم.',['عَ','مَ'],['من الحلق','من الشفتين']],
['سِيبَوَيْهِ','الكتاب','القرن الثاني الهجري','النحو','تَعَلَّمَ سِيبَوَيْهِ مِنَ الخَلِيلِ. وَجَمَعَ فِي كِتَابِهِ أَمْثِلَةً مِنْ كَلَامِ العَرَبِ.','تتلمذ سيبويه على الخليل في البصرة. درس في «الكتاب» تركيب الجملة وأصوات العربية، واستشهد بالشعر والكلام المسموع.','ثبّت ترتيب الكلمات وبدّل حركاتها. تتغيّر هوية مَن قام بالفعل، ولو بقي كلّ اسم في مكانه.',['سَاعَدَ خَالِدٌ سَلِيمًا','سَاعَدَ خَالِدًا سَلِيمٌ'],['خالدٌ هو الفاعل','سليمٌ هو الفاعل']],
['ابن منظور','لسان العرب','توفّي ٧١١هـ / ١٣١١م','صناعة المعجم','جَمَعَ ابْنُ مَنْظُورٍ كَلِمَاتٍ كَثِيرَةً وَشَرَحَ مَعَانِيَهَا فِي مُعْجَمٍ كَبِيرٍ.','جمع ابن منظور في «لسان العرب» مادّة خمسة مصادر سابقة. تلتقي الألفاظ المشتقّة من جذر واحد في مادّة معجميّة واحدة.','تجتمع هذه الكلمات في مادّة «كتب». في ترتيب لسان العرب الأصلي تجدها في باب الباء، فصل الكاف.',['كَاتِب','مَكْتَبَة','مَكْتُوب'],['مَن يكتب','مكان الكتب','ما جرت كتابته']]
]
const wonders=[
['سحر الحركة','ثلاثة أحرف، ثلاثة معانٍ','ع ل م','التَّشْكِيل','تَتَغَيَّرُ الحَرَكَاتُ فَيَتَغَيَّرُ المَعْنَى.','تظلّ العين واللام والميم في مواضعها، لكنّ ضبطها ينقلنا من اسم إلى آخر أو من اسم إلى فعل.','المس كلّ صيغة لتتغيّر الجملة.',['عَلَم','عِلْم','عَلِمَ'],['رَفْرَفَ عَلَمُ المَدْرَسَةِ.','العِلْمُ نُورٌ.','عَلِمَ الطِّفْلُ الخَبَرَ.']],
['حكاية نقطة','من الحبر إلى الخبر','ح ج خ','الإِعْجَام','تَحْتَ الحَرْفِ نُقْطَةٌ، أَوْ فَوْقَهُ نُقْطَةٌ، أَوْ لَا نُقَطَ!','يتشابه رسم الحاء والجيم والخاء. يتغيّر الحرف الأوّل بإضافة نقطة أو نقلها، وتتغيّر الحركات تبعاً للكلمة التي نقرؤها.','راقب أوّل حرف في كلّ كلمة.',['حِبْر','جَبْر','خَبَر'],['كَتَبْتُ بِحِبْرٍ أَزْرَقَ.','تَعَلَّمْتُ الجَبْرَ فِي دَرْسِ الرِّيَاضِيَّاتِ.','وَصَلَنِي خَبَرٌ سَعِيدٌ.']],
['مرآة الكلمات','رحلة في اتجاهين','ل ي ل','تَرْتِيبُ الحُرُوف','نَقْرَأُ «لَيْل» مِنَ الجِهَتَيْنِ فَتَبْقَى الحُرُوفُ نَفْسَهَا.','قد يظلّ ترتيب الحروف نفسه عند عكسه، وقد ينتج لفظ آخر. هنا ننظر إلى الحروف وحدها من دون الحركات.','اضغط على «اعكس» لتشاهد الحروف تنتقل إلى مواضعها الجديدة.',['ليل','ملح','درب'],['يبقى الليل ليلاً.','مِلْحُ الطَّعَامِ وَحُلْمُ النَّائِمِ.','دَرْبٌ نَسْلُكُهُ وَبَرْدٌ نَشْعُرُ بِهِ.']]
]
halls.push(['أعلام العربية'],['عجائب اللغة'])
collections.push({lab:'ستّة أعلام من تراثنا'},{lab:'حرّك الحروف واكتشف المعنى'})
function gallery(i,all=false,index=0){
 const oldLeaf=M?.i===1&&M.bookcase?M.index:null;screen(2);visitHall(i)
 let arr=exhibits[i],item=arr[index],book=i===1,m=M={bookcase:true,i,all,index,part:0,time:0,speaking:false,run:all,sub:0,flip:false}
 let nav=halls.map((r,k)=>`<button aria-current="${i===k}" onclick="room(${k})"><span>٠${num(k+1)}</span> ${r[0]}</button>`).join('')
 area.innerHTML=`<div class="museum expanded"><div class="mrow headingM"><button onclick="museum()">→　بهو المتحف</button><div class="mnav">${nav}</div></div>
 <div class="mrow cabinetTitle"><div><small>القاعة ٠${num(i+1)}　·　${num(arr.length)} ${book?'قطع من المخطوطات':'محطّات'}</small><h1>${halls[i][0]}</h1></div>${tabs()}</div>
 <div class="shelves ${book?'four':''}">${arr.map((o,n)=>`<button aria-pressed="${index===n}" onclick="gallery(${i},${all},${n});M.run=false;syncAuto()">${book?'<img class="leaf" alt="" referrerpolicy="no-referrer" src="'+sourceURL(n)+'" onerror="retryLeaf(this,'+n+')">':'<b>'+num(n+1)+'</b>'}<span>${o[0]}<small>${o[1]}</small></span></button>`).join('')}</div>
 <section class="caseView"><div class="showpiece">${book?`<button class="enlarge" id="primary" onclick="original()"><span class="badge">تحميل صورة القطعة…</span></button><small id="originLabel">يُطلب الأصل من مجموعة المتروبوليتان للفنون</small><div class="mrow"><bdi class="shelfmark">${records[index][0]}</bdi><a target="_blank" rel="noopener noreferrer" href="https://www.metmuseum.org/art/collection/search/${item[7]}">سجلّ المتروبوليتان ↗</a></div>`:`<div class="magic"><span class="scene s${i}"></span><div><small>${item[1]}</small><strong id="bigWord"></strong><p id="meaning"></p></div></div><div class="wordButtons">${item[7].map((v,k)=>`<button onclick="wordAt(${k})">${v}</button>`).join('')}${i===5&&index===2?'<button class="gold" onclick="reverseWord()">اعكس ⇄</button>':''}</div>`}</div>
 <article><small>${item[3]}　✦　${item[2]}</small><h2>${item[0]}</h2><strong>${item[1]}</strong><p id="words">${item[easy?4:5]}</p><div class="look">${item[6]}</div>${book?metadata(index):''}<div class="mrow"><button id="readaloud" onclick="narrate()">استمع للنصّ</button>${book?'<button onclick="room(1,false,true)">تجربة المتن والهامش</button>':''}</div><small id="msg" role="status"></small></article></section>
 <div class="barM"><button onclick="advance(-1)">→ السابقة</button><button class="gold" id="auto" onclick="stopVoice();M.run=!M.run;syncAuto()"></button><progress value="0" max="12" id="elapsed"></progress><button onclick="advance(1)">التالية ←</button></div></div>`
 returnButton()
 if(i===6&&index===3)sundial();if(i===4&&index===5||i===6&&index<2)document.querySelector(".caseView").classList.add("poetic")
 if(book){
 decorateBook(index,oldLeaf)
 $('readaloud').insertAdjacentHTML('afterend','<button onclick="compareLeaves(M.index)">قارن قطعتين</button>')
 const btn=$('primary'),caption=$('originLabel'),pic=new Image()
 pic.alt=item[0];pic.referrerPolicy='no-referrer'
 pic.onload=()=>{if(!btn.isConnected)return;enableLens(btn,pic);btn.replaceChildren(pic);btn.insertAdjacentHTML('beforeend','<span class="badge">⤢　تكبير الأصل</span>');caption.textContent='صورة من مجموعة المتروبوليتان للفنون · ملكيّة عامّة'}
 pic.onerror=()=>{if(retryLeaf(pic,index))return;btn.querySelector('.badge').textContent='أعد طلب الأصل';btn.onclick=()=>gallery(1,false,index);caption.textContent='تعذّر تحميل الأصل. افتح سجلّ المتحف للاطّلاع عليه.'}
 pic.src=sourceURL(index)
 }else wordAt(0,true)
 if(i===4||i===6)mountArt(i,index)
 syncAuto()
 let prev=performance.now()
 function tick(now){if(M!==m)return;window.movieFrame=requestAnimationFrame(tick);let dt=(now-prev)/1000;prev=now;if(!m.run||document.hidden)return;m.time+=Math.min(.5,dt);$('elapsed').value=m.time
 if(m.time>=12){advance(1);return}
 if(!book){let k=Math.floor(m.time*item[7].length/12);if(k!==m.sub)wordAt(k,true)}}
 window.movieFrame=requestAnimationFrame(tick)
}
function syncAuto(){if($('auto'))$('auto').textContent=M.run?'Ⅱ إيقاف':'▶ متابعة العرض'}
function advance(d){
 let {i,index,all,run}=M,n=index+d,len=exhibits[i].length
 if(n>=0&&n<len){gallery(i,all,n);M.run=run;syncAuto()}
 else if(n<0)exhibits[i-1]?gallery(i-1,false,exhibits[i-1].length-1):room(i-1)
 else if(i===6&&run){M.run=false;M.time=0;syncAuto();$('msg').textContent='اكتملت جولتك في متحف المنارة.'}else if(i===6)museum()
 else room(i+1,all&&run)
}
function wordAt(k,auto=false){
 let m=M,o=exhibits[m.i][m.index]
 document.querySelector('.magic').classList.toggle('verse',m.i===6&&((m.index===0&&k<2)||(m.index===1&&k===2)));if(!auto){m.run=false;m.time=k*12/exhibits[m.i][m.index][7].length;syncAuto()}m.sub=k;m.flip=false;k%=o[7].length
 $('bigWord').textContent=o[7][k];$('meaning').textContent=o[8][k]
 document.querySelectorAll('.wordButtons button:not(.gold)').forEach((b,n)=>b.setAttribute('aria-pressed',n===k))
}
function reverseWord(){M.run=false;syncAuto();M.flip=!M.flip;let letters=[...$('bigWord').textContent];$('bigWord').textContent=letters.reverse().join('');$('bigWord').animate([{transform:'scale(.76)',opacity:.3},{transform:'scale(1)',opacity:1}],{duration:350})}
function artDialog(content){
 stopVoice();M.run=false;syncAuto();let d=document.createElement('dialog');d.className='largeArt';d.innerHTML='<div class="mrow"><strong>'+folios[M.index][0]+'</strong><button onclick="this.closest(\'dialog\').close()">إغلاق ×</button></div>'+content;d.onclose=()=>d.remove();document.body.append(d);d.showModal();return d
}
const records=[
 ['13.160.10','منسوب إلى إيران','حبر وذهب على ورق، وتجليد من الجلد','مخطوط','903176'],
 ['57.51.23','سورية أو العراق، على الأرجح','حبر وألوان مائية معتمة وذهب على ورق','ورقة من مخطوط','903999'],
 ['65.271.1','منسوبة إلى العراق','ألوان مائية معتمة على ورق','ورقة من مخطوط','879217'],
 ['2004.88','تونس، وربّما القيروان','ذهب وفضّة على رَقّ مصبوغ بالنِّيل','ورقة من مصحف','894474']
]
function sourceURL(n){return 'https://collectionapi.metmuseum.org/api/collection/v1/iiif/'+folios[n][7]+'/'+records[n][4]+'/main-image'}
function retryLeaf(el,i){if(!el.dataset.retry&&folios[i][8]!==sourceURL(i)){el.dataset.retry=1;el.src=folios[i][8];return true}el.hidden=true;return false}
function metadata(n){
 let r=records[n]
 return '<details class="record"><summary>بطاقة الفهرسة</summary><dl>'+['نوع القطعة','تاريخ النسخة','مكان الصنع','المادّة','رقم الحفظ'].map((label,i)=>'<dt>'+label+'</dt><dd><bdi>'+[r[3],folios[n][2],r[1],r[2],r[0]][i]+'</bdi></dd>').join('')+'</dl></details>'
}
function original(){
 let n=M.index,o=folios[n]
 let d=artDialog('<div class="lightbox"><img alt="'+o[0]+'" referrerpolicy="no-referrer" draggable="false"></div><div class="lens"><button aria-label="تصغير" id="less">−</button><output id="scale"></output><button aria-label="تكبير" id="more">＋</button><button id="fit">ملاءمة</button></div><div id="helpZoom">اسحب الصورة بعد تكبيرها، أو استخدم الأسهم.</div><a target="_blank" rel="noopener noreferrer" href="https://www.metmuseum.org/art/collection/search/'+o[7]+'">المتروبوليتان · <bdi>'+records[n][0]+'</bdi> ↗</a>')
 let frame=d.querySelector('.lightbox'),img=frame.querySelector('img'),x=0,y=0,z=1,mouse
 frame.tabIndex=0
 function refresh(){
 if(!d.isConnected)return
 let dx=Math.max(0,(img.offsetWidth*z-frame.clientWidth)/2),dy=Math.max(0,(img.offsetHeight*z-frame.clientHeight)/2)
 x=Math.max(-dx,Math.min(x,dx));y=Math.max(-dy,Math.min(y,dy));img.style.transform='translate('+x+'px,'+y+'px) scale('+z+')';$('scale').textContent=num(Math.round(z*100))+'٪';$('less').disabled=z===1;$('more').disabled=z>=5
 }
 img.onload=refresh;img.onerror=()=>{if(!retryLeaf(img,n))$('helpZoom').textContent='تعذّر تحميل الأصل. افتح سجلّ المتحف أدناه.'}
 img.src=$('primary').querySelector('img')?.currentSrc||sourceURL(n)
 $('more').onclick=()=>{z=Math.min(5,z+.5);refresh()};$('less').onclick=()=>{z=Math.max(1,z-.5);refresh()};$('fit').onclick=()=>{z=1;refresh()}
 frame.onpointerdown=e=>{mouse=[e.clientX-x,e.clientY-y];frame.setPointerCapture(e.pointerId)}
 frame.onpointermove=e=>{if(mouse){x=e.clientX-mouse[0];y=e.clientY-mouse[1];refresh()}}
 frame.onlostpointercapture=frame.onpointerup=()=>mouse=null
 frame.onkeydown=e=>{if(!e.key.startsWith('Arrow'))return;e.preventDefault();x+=e.key==='ArrowRight'?-55:e.key==='ArrowLeft'?55:0;y+=e.key==='ArrowUp'?55:e.key==='ArrowDown'?-55:0;refresh()}
 refresh()
}
