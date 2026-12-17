let round=[],pageText=''
function choose(row,n=4){
 const deck=player.picks[row]??={bag:[],last:-1}
 if(!deck.bag.length){deck.bag=shuffle(Array.from({length:n},(_,i)=>i));if(deck.bag.at(-1)===deck.last)deck.bag.unshift(deck.bag.pop())}
 return deck.last=deck.bag.pop()

}
function play(i){
 if(!player||i===4&&marks.length<4)return
 task=i;stage=0;resume=true
 round=lessons[g].slice(i*2,i*2+2).map((r,k)=>r[choose(i*2+k)])
 if(i===2){
 let [p,...items]=passages[g],idx=choose('read'),[q,...opts]=items[idx].split('|')
 round.unshift([q,readingNotes[g][idx],...opts]);pageText=p
 }
 keep();step()
}
function step(){
 screen(1);let i=task,last=i===4,count=last?2:3
 area.innerHTML='<div class="panel game"><div class="line"><strong>'+labels[i]+' · '+grades[g]+'</strong><button onclick="map()">ترك المحطّة</button></div><progress max="'+count+'" value="'+(stage+1)+'"></progress><small>الخطوة '+num(stage+1)+' من '+num(count)+'</small><div id="quiz"></div></div>'
 decorateQuiz();if(last)return stage?lock():order()
 if(stage===2&&i!==2)return i===0?treasure():i===1?restoreTiles(i):pairs()
 const [prompt,reason,correct,...rest]=round[stage]
 $('quiz').innerHTML=(i===2&&!stage?'<p class="source">'+pageText+'</p>':i===3?'<p class="source">'+(stage?'دور رفيق الرحلة · اقرأ السؤال بصوت عالٍ':'دور الطالب · شارك رفيقك في الحلّ')+'</p>':'')+'<h2>'+prompt+'</h2><div id="opts"></div><p role="status" id="hint"></p>'
 if(g<3&&pictureFor(prompt))document.querySelector(".buddy b").textContent=pictureFor(prompt)
 for(let v of shuffle([correct,...rest])){
 const b=document.createElement('button');b.className='answer';b.textContent=v;$('opts').append(b)
 b.onclick=()=>{if(v!==correct){fx('no');mood('retry');b.classList.add('wrong');b.disabled=true;$('hint').textContent='جرّب من جديد. '+reason;return}
 fx('yes');mood('win');$('opts').innerHTML='<h2 class="good">✓ '+correct+'</h2>'; $('hint').innerHTML=reason+'<br><button class="gold" id="nextStep">'+(stage===2?'استلم الحرف':'الخطوة التالية ←')+'</button>'
 $('nextStep').onclick=()=>stage===2?finish():(stage++,step());$('nextStep').focus()}
 }
}
function treasure(){
 const pool=[['ب ت ث ن','س ش ص ض'],['بَ بُ بِ بْ','مَا مِي مُو مَ'],['شَمْس قَمَر نَجْم بَدْر','بَحْر نَهْر مَوْج بَرّ'],['سَارَ سُور سَيْر سَارِعْ','رَمَى رامٍ رَمْي مَرْمًى'],['كتب كاتب كتاب مكتوب','رسم رسّام رسوم مرسوم'],['سَمِعَ سَمْع سَامِع مَسْمُوع','عَلَم عِلْم عَلِمَ عَلَّمَ'],['كَتَبَ كُتِبَ كُتُب كَتَبْنَ','وَعَدَ وَعْد يَعِدُ عِدْ'],['عَالِم عَلِيم مَعْلُوم تَعْلِيم','قَارِئ قِرَاءَة مَقْرُوء قُرّاء'],['مُسْتَخْرِج مُسْتَخْرَج خَارِج مَخْرَج','مُعَلِّم مُعَلَّم مُتَعَلِّم عِلْم']]
 let row=shuffle(pool[g])[0].split(' '),target=shuffle(row)[0],n=0
 $('quiz').innerHTML='<h2>ابحث عن الكنوز الثلاثة المطابقة لـ«'+target+'»</h2><div class="treasure"></div><p id="tip" role="status">تأمّل الحروف والحركات.</p>'
 for(let word of shuffle([...row,...row,...row])){
 let b=document.createElement('button');b.textContent=word;b.onclick=()=>{if(word!==target){fx('no');mood('retry');$('tip').textContent='دقّق في «'+word+'» وقارنها بـ«'+target+'».';return}fx('yes');mood('win');b.disabled=true;b.classList.add('found');$('tip').textContent=num(++n)+' من ٣';if(n===3)finish()};document.querySelector('.treasure').append(b)}
}
function pairs(){
 const rows=['ب:بَاب|ق:قَمَر|ن:نُور','قَلَم:أَقْلَام|بَيْت:بُيُوت|نَجْم:نُجُوم','فَرِح:سَعِيد|رَجَعَ:عَادَ|بَيْت:مَنْزِل','حِصَان:صَهِيل|عصفور:زقزقة|أسد:زئير','قلم:قلمان|كتاب:كتابان|سفينة:سفينتان','كان:فعل ناقص|إنّ:حرف ناسخ|لن:حرف نصب للمضارع','وعد:مثال|قال:أجوف|سعى:ناقص','تشارك:تفاعل|اجتمع:افتعل|انطلق:انفعل','ابتسم الليل:استعارة مكنيّة|العلم نور:تشبيه بليغ|نور وظلام:طباق إيجاب']
 let list=rows[g].split('|').map(p=>p.split(':')),sel=null,n=0
 $('quiz').innerHTML='<h2>ثنائيّ العائلة</h2><p>اختَر من اليمين، وليجد رفيقك الشريك المقابل من اليسار.</p><div class="duo"><div></div><div></div></div><p id="tip" role="status"></p>'
 document.querySelectorAll('.duo div').forEach((col,j)=>shuffle([...list]).forEach(pair=>{let b=document.createElement('button');b.textContent=pair[j];col.append(b);b.onclick=()=>{if(!j){sel?.b.classList.remove('found');sel={b,pair};b.classList.add('found');$('tip').textContent='ابحث عن شريك «'+pair[0]+'»'}else if(sel?.pair===pair){fx('yes');mood('win');sel.b.disabled=b.disabled=true;b.classList.add('found');sel=null;$('tip').textContent='تطابق صحيح!';if(++n===3)finish()}else fx('no'),mood('retry'),$('tip').textContent=sel?'جرّبا شريكًا آخر.':'ابدأ من العمود الأيمن.'}}))
}
