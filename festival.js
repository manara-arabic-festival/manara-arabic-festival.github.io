function menu(){
 const links=[
 ['رحلة الضاد','خمس محطّات ورمز سرّي','selectGrade()','adventure','ابدأ رحلتك'],
 ['متحف اللغة العربية','جولة بين سبع قاعات','museum()','museum','اكتشف القاعات'],
 ['مسرح الحكايات','ثلاث حكايات تفاعليّة','theatre()','story','شاهد الحكاية'],
 ['مرسم الحروف','لوّن حرفك بخطّ يدك','studio(false)','art','ارسم الآن'],
 ['استوديو البطاقات','هدية تحمل اسمك','studio(true)','cards','صمّم بطاقتك']
 ]
 return '<section class="hub" aria-labelledby="hub-title"><div class="hub-title"><h2 id="hub-title">اكتشف المهرجان</h2><p>اختر جناحك وابدأ التجربة.</p></div><div class="portal">'+links.map(([t,s,fn,k,action],i)=>'<button class="portal-card portal-'+k+(i<2?' featured':'')+'" onclick="'+fn+'"><span class="portal-image" aria-hidden="true"></span><span class="portTitle"><strong>'+t+'</strong><small>'+s+'</small><span class="portal-action">'+action+'</span></span></button>').join('')+'</div></section>'
}
function picture(i){return '<span class="ill ill'+i+'" aria-hidden="true"></span>'}
let storyNo=0
const stories=[
['قارب من ورق','نستعين بالنورس','نُبحر إلى الضفّة الأخرى'],
['النقطة الهاربة','نبحث في دفتر الخطّاط','نتبع أثر الحبر',
'كَانَتْ لَيْلَى تَكْتُبُ «بَحْر» حِينَ قَفَزَتْ نُقْطَةُ البَاءِ إِلَى قَارِبٍ مِنْ وَرَقٍ. كَيْفَ نُعِيدُهَا؟',
'فَتَحَتْ دَفْتَرَ الخَطَّاطِ. رَأَتْ بَاءً وَتَاءً وَثَاءً. تَشَابَهَ الرَّسْمُ، وَاخْتَلَفَ عَدَدُ النُّقَطِ وَمَكَانُهَا.',
'رَأَتْ أَثَرَ حِبْرٍ عَلَى جَنَاحِ نَوْرَسٍ. حَطَّ النَّوْرَسُ عَلَى القَارِبِ وَفِي مِنْقَارِهِ نُقْطَةٌ صَغِيرَةٌ.',
'رَسَمَتْ لَيْلَى نُقْطَةً تَحْتَ البَاءِ. عَادَ «البَحْرُ» إِلَى الوَرَقَةِ، وَتَرَكَتْ لِلنُّقْطَةِ الهَارِبَةِ قَارِبَهَا.',
'وَضَعَ النَّوْرَسُ النُّقْطَةَ تَحْتَ البَاءِ، فَكَتَبَتْ لَيْلَى «بَحْر» وَ«بَاب». صَارَتِ النُّقْطَةُ تُسَافِرُ بَيْنَ الكَلِمَاتِ.'],
['رسالة على الهامش','نتتبّع خطّ الناسخ','نقرأ الهامش',
'في مكتبة الميناء وجدت ليلى مخطوطًا يصف طريقًا إلى منارة غائبة. عند عبارة «اتبع النور» ظهر سهم دقيق نحو الهامش.',
'قارنت ليلى الحروف بآخر الصفحة. تطابق الخطّان! في حرد المتن ذكر الناسخ أنّه فرغ من النسخ قبيل الفجر.',
'كان في الهامش حبر أفتح وعبارة قصيرة «هنا كان المرفأ قبل أن يتغيّر مجرى الماء». فردت ليلى خريطة قديمة.',
'انتظرت الفجر. مع أوّل الضوء ظهر نقش المنارة على زجاج النافذة. فهمت أنّ الناسخ ترك للقرّاء موعدًا مع الضوء.',
'قادتها الخريطة إلى ساحة جافّة تتوسّطها قاعدة منارة. عادت إلى المكتبة وكتبت في دفترها أنّ قارئًا مجهولًا أنقذ حكاية مكان.']]
function theatre(chapter=0,route=0,id=storyNo){
 storyNo=id;const tale=stories[id];if(chapter===2)stampBadge(2)
 screen(3)
 const text=id?tale.slice(3):['كَتَبَتْ لَيْلَى كَلِمَةَ «نُور» عَلَى وَرَقَةٍ، ثُمَّ طَوَتْهَا قَارِبًا. وَمَا إِنْ لَامَسَتْ أَصَابِعُهَا آخِرَ طَيَّةٍ حَتَّى أَضَاءَ القَارِبُ!','هَبَّتِ الرِّيحُ، فَاهْتَزَّ القَارِبُ. نَادَتْ لَيْلَى النَّوْرَسَ، فَبَسَطَ جَنَاحَهُ لِيَحْمِيَ القَارِبَ حَتَّى هَدَأَتِ الرِّيحُ.','وَضَعَتْ لَيْلَى القَارِبَ عَلَى المَاءِ وَهَمَسَتْ لَهُ: «احْمِلْ نُورِي إِلَى الضِّفَّةِ الأُخْرَى». تَبِعَهُ نَوْرَسٌ أَبْيَضُ حَتَّى غَابَا عَنْ عَيْنَيْهَا.','مَعَ الفَجْرِ، عَادَ النَّوْرَسُ وَخَلْفَهُ قَوَارِبُ مُضِيئَةٌ. فَتَحَتْ لَيْلَى أَقْرَبَهَا، فَوَجَدَتْ كَلِمَةً وَاحِدَةً: «شُكْرًا».','عِنْدَ الشُّرُوقِ أَقْبَلَتْ قَوَارِبُ صَغِيرَةٌ مِنَ الضِّفَّةِ الأُخْرَى. حَمَلَ كُلُّ قَارِبٍ كَلِمَةً مِنْ طِفْلٍ، «سَلَامٌ»، «أَمَلٌ»، «صَدَاقَةٌ». فَأَضَاءَ المِينَاءُ كُلُّهُ.']
 area.innerHTML='<div class="line heading"><h2>مسرح الحكايات</h2><button onclick="home()">العودة للمهرجان</button></div><div class="actions storySelect">'+stories.map((t,i)=>'<button aria-pressed="'+(i===id)+'" onclick="theatre(0,0,'+i+')">'+t[0]+'</button>').join('')+'</div><section class="tale">'+(id===2?'<span class="ill" style="background:url(station-hikma.webp) center/cover"></span>':picture(chapter+3))+'<article><small>المشهد '+num(chapter+1)+' من ٣</small><h1>'+tale[0]+'</h1><p>'+text[chapter?chapter*2-1+route:0]+'</p><div class="actions">'+(chapter===0?'<button class="gold" onclick="theatre(1,0)">'+tale[1]+'</button><button onclick="theatre(1,1)">'+tale[2]+'</button>':chapter===1?'<button class="gold" onclick="theatre(2,'+route+')">المشهد الأخير　←</button><button onclick="theatre()">تغيير المسار</button>':'<button onclick="theatre()">حكاية من جديد</button><button class="gold" onclick="studio(true,2)">اصنع بطاقةً مضيئة</button>')+'</div></article></section>'
}
const drafts=new Map()
const palettes=[['#0a244d','#fada93','#fff8e5','ليلة المنارة'],['#fdf2d7','#945225','#193253','ورق عتيق'],['#064c50','#ffd686','#fff9db','بحر الفيروز'],['#391a38','#ffde9d','#fff4ef','رسالة إلى معلّمتي'],['#fff2dc','#914123','#63273a','لأمّي'],['#133361','#ffdf9e','#ffffff','صديق المنارة']]
function studio(card,initial=0){
 screen(card?5:4)
 const names=['أزرق','فيروزي','ذهبي','وردي','بنفسجي'],inks=['#123a77','#00877d','#d79a24','#c34165','#7848ae']
 area.innerHTML='<div class="line heading"><h2>'+(card?'استوديو البطاقات':'مرسم الحروف')+'</h2><button onclick="home()">العودة للمهرجان</button></div><div class="desk"><section><span class="tiny">مهرجان المنارة　✦　الإبداع</span><h2>'+(card?'اصنع بطاقتك':'ارسم فوق الحرف')+'</h2>'+(card?'<label>الاسم أو الإهداء<input id="who" placeholder="مثلاً، إلى معلّمتي" maxlength="32"></label><label>عبارتك<input id="quote" maxlength="44" value="لغتي ضوءٌ في قلبي"></label><label>التصميم<select id="theme">'+palettes.map((p,i)=>'<option value="'+i+'">'+p[3]+'</option>').join('')+'</select></label><button id="another">عبارة أخرى ↻</button>':'<label>الحرف الإرشادي<select id="guide"><option value="">لوحة حرّة</option>'+[...'ابتثجحخدذرزسشصضطظعغفقكلمنهوي'].map(ch=>'<option '+(ch==='ض'?'selected':'')+'>'+ch+'</option>').join('')+'</select></label><div class="swatch">'+inks.map((v,i)=>'<button aria-label="'+names[i]+'" title="'+names[i]+'" style="background:'+v+'"></button>').join('')+'</div><label>عرض القلم<input type="range" id="thick" min="4" max="64" value="24"></label><div class="actions"><button id="rub">ممحاة</button><button id="redo">إعادة</button><button id="undo">تراجع</button><button id="clear">مسح الرسم</button></div>')+'<p class="hint">'+(card?'يظهر الاسم على البطاقة فقط.':'ارسم بإصبعك أو بالفأرة. الحرف الإرشادي يختفي عند الحفظ.')+'</p><button class="gold" id="export">حفظ '+(card?'البطاقة':'اللوحة')+' كصورة　↓</button></section><div class="paper"><canvas width="1080" height="1080" id="paper" aria-label="معاينة العمل"></canvas></div></div>'
 const c=$('paper'),ctx=c.getContext('2d'),logo=document.querySelector('.brand img');const owner=player?.id||'guest', draft=card?null:drafts.get(owner)||read('art15-'+owner,{history:[],guide:'ض'});let history=draft?.history||[],current=null,ink=inks[0],redo=[]
 function persist(){let data={history,guide:$('guide').value};drafts.set(owner,data);if(player)save('art15-'+owner,data)}
 function paint(exporting=false){
 const [bg,trim,fg]=card?palettes[+$('theme').value]:palettes[1]
 ctx.fillStyle=bg;ctx.fillRect(0,0,1080,1080);ctx.strokeStyle=trim
 for(let d of [30,43]){ctx.lineWidth=d===30?5:2;ctx.strokeRect(d,d,1080-2*d,1080-2*d)}
 for(let x of [85,995])for(let y of [85,995]){ctx.save();ctx.translate(x,y);ctx.lineWidth=4;for(let i=0;i<2;i++){ctx.rotate(Math.PI/4);ctx.strokeRect(-29,-29,58,58)}ctx.restore()}
 function write(v,y,size,color,weight='700'){ctx.fillStyle=color;ctx.direction='rtl';ctx.textAlign='center';ctx.font=weight+' '+size+'px '+(size===630||size===94?'Naskh,serif':'ManaraKufi,sans-serif');ctx.fillText(v,540,y,890)}
 if(card){cardArt(c,+$('theme').value,logo,trim,fg,bg)
 }else{
 write('مرسم الحروف   ✦   مدرسة المنارة الخاصة',990,32,trim,'400')
 if(!exporting)write($('guide').value,640,630,'#e5d9bd','400')
 ctx.save();ctx.beginPath();ctx.rect(50,50,980,850);ctx.clip();ctx.lineCap='round';ctx.lineJoin='round'
 for(let obj of history){ctx.strokeStyle=obj.ink;ctx.lineWidth=obj.width;ctx.beginPath();ctx.moveTo(...obj.ps[0]);for(let pt of obj.ps)ctx.lineTo(...pt);ctx.stroke()}ctx.restore()
 }}
 if(card){
 $('theme').value=initial;for(let k of ['who','quote','theme'])$(k).oninput=()=>paint()
 let n=0;$('another').onclick=()=>{$('quote').value=['لغتي ضوءٌ في قلبي','بحروفي أكتبُ حلمي','سلامٌ من الضفّة الأخرى','أحبّ لغتي العربية'][++n%4];paint()}
 }else{
 $('guide').value=draft.guide;$('guide').onchange=()=>{persist();paint()};$('rub').onclick=()=>{ink=palettes[1][0];colors.forEach(b=>b.setAttribute('aria-pressed',false));$('rub').setAttribute('aria-pressed',true)};let colors=[...document.querySelectorAll('.swatch button')];colors.forEach((b,i)=>b.onclick=()=>{ink=inks[i];$('rub').setAttribute('aria-pressed',false);colors.forEach(el=>el.setAttribute('aria-pressed',el===b))});colors[0].click()
 function pos(e){let r=c.getBoundingClientRect();return [(e.clientX-r.left)*1080/r.width,(e.clientY-r.top)*1080/r.height]}
 c.onpointerdown=e=>{if(current)return;c.setPointerCapture(e.pointerId);let p=pos(e);current={id:e.pointerId,ink,width:+$('thick').value,ps:[p,[p[0]+.01,p[1]]]};redo=[];history.push(current);paint()}
 c.onpointermove=e=>{if(current?.id===e.pointerId){current.ps.push(pos(e));paint()}}
 c.onlostpointercapture=c.onpointerup=c.onpointercancel=()=>{if(current)persist();current=null}
 $('undo').onclick=()=>{if(history.length)redo.push(history.pop());persist();paint()};$('redo').onclick=()=>{if(redo.length)history.push(redo.pop());persist();paint()};$('clear').onclick=()=>{if(history.length&&confirm('مسح كامل الرسم؟')){history=[];redo=[];persist();paint()}}
 }
 const fontsReady=Promise.all([document.fonts.load('700 80px Amiri'),document.fonts.load('700 32px Naskh'),document.fonts.load('400 24px ManaraKufi'),document.fonts.load('700 24px ManaraKufi')]);paint();fontsReady.then(()=>{if(c.isConnected)paint()})
 $('export').onclick=async()=>{await fontsReady;if(card)await logo.decode();if(!c.isConnected)return;if(!card&&!history.some(x=>x.ink!==palettes[1][0])){document.querySelector('.desk .hint').textContent='أضف لمستك أولًا، ثم احفظ اللوحة.';return}stampBadge(card?4:3);paint(true);let a=document.createElement('a');a.href=c.toDataURL();a.download=card?'Manara-Card.png':'Manara-Art.png';paint()
 const modal=document.createElement('dialog');modal.className='result'
 modal.innerHTML='<div class="line"><strong>صورتك جاهزة</strong><button>إغلاق ×</button></div><img alt="الصورة النهائية"><p>للحفظ على الموبايل، اضغط مطوّلاً على الصورة واختر حفظها.</p>'
 a.textContent='تنزيل الصورة PNG ↓';a.className='download';modal.querySelector('img').src=a.href;modal.querySelector('button').onclick=()=>modal.close();modal.onclose=()=>modal.remove();modal.append(a);document.body.append(modal);modal.showModal()}
}
