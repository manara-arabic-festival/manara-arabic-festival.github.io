let player=null, tourReturn=null
const seals=['فارس الضاد','مستكشف التراث','راوي الحكاية','الخطّاط المبدع','سفير المحبّة']
function key(){return 'manara15-'+player.id}
function keep(){if(player)save(key(),player)}
function stampBadge(k){if(!player||player.seals.includes(k))return;fx("badge");player.seals.push(k);keep();refreshPass()}
function visitHall(i){if(player&&!player.visits.includes(i)){player.visits.push(i);keep();if(player.visits.length===halls.length)stampBadge(1)}}
function refreshPass(){
 const b=$('pass');b.textContent=player?player.icon+' '+player.name+' · '+num(player.seals.length)+'/٥':'جواز المهرجان'
}
function showPass(){
 const d=document.createElement('dialog');d.className='passbox'
 d.innerHTML='<div class="line"><h2>جواز المهرجان</h2><button onclick="this.closest(\'dialog\').close()">إغلاق ×</button></div>'
 document.body.append(d);d.onclose=()=>d.remove();d.showModal()
 if(!player){
 d.insertAdjacentHTML('beforeend','<h3>أوّل زيارة؟</h3><p>اختر اسمًا مستعارًا لجمع أوسمتك. سيظهر على الشهادة. يمكنك تصفّح الأجنحة من دون جواز.</p><form id="newPass"><label>اسم المغامر <input required maxlength="18" placeholder="مثلاً نجم حلب"></label> <select aria-label="اختر صورتك الرمزية"><option>⛵</option><option>🌙</option><option>🦋</option><option>🐬</option></select> <button class="gold">بدء مغامرة جديدة</button></form><hr><h3>سبق أن شاركت؟</h3><small>أدخل الأرقام الستّة التي ظهرت بعد إنشاء جوازك على هذا الجهاز والمتصفّح.</small><form id="oldPass"><label>رمز المتابعة <input required inputmode="numeric" maxlength="6" placeholder="٦ أرقام"></label> <button>متابعة مغامرة سابقة</button></form><p role="status" id="errorPass"></p>')
 function enter(){g=player.grade;resume=false;marks=player.marks;d.close();d.remove();refreshPass();if(g<0)selectGrade();else map();showPass()}
 $('newPass').onsubmit=e=>{e.preventDefault();const name=e.target.querySelector('input').value.trim().replace(/[<>\u202a-\u202e]/g,'');if(!name){$('errorPass').textContent='اكتب اسمًا قصيرًا.';return}
 let id;do{id=String(100000+crypto.getRandomValues(new Uint32Array(1))[0]%900000)}while(read('manara15-'+id,null))
 player={id,name,icon:e.target.querySelector('select').value,grade:-1,marks:[],visits:[],seals:[],picks:{}};keep();enter()}
 $('oldPass').onsubmit=e=>{e.preventDefault();const code=e.target.querySelector('input').value.replace(/[٠-٩]/g,v=>'٠١٢٣٤٥٦٧٨٩'.indexOf(v));player=/^\d{6}$/.test(code)?read('manara15-'+code,null):null;if(!player){$('errorPass').textContent='لم نجد هذا الجواز. تحقّق من الرمز ومن استخدام المتصفّح نفسه.';return}enter()};return}
 d.insertAdjacentHTML('beforeend','<h3 id="person"></h3><p>احتفظ برمزك للمتابعة على هذا المتصفّح <bdi class="code">'+num(player.id)+'</bdi></p><div class="seals">'+seals.map((v,k)=>'<div class="'+(player.seals.includes(k)?'earned':'')+'">'+(player.seals.includes(k)?'✦ ':'○ ')+v+'<small>'+['أتمّ المحطّات الخمس','زر القاعات · '+num(player.visits.length)+' من '+num(halls.length),'أكمل الحكاية','احفظ رسمك','احفظ بطاقة'][k]+'</small></div>').join('')+'</div><p id="localNote">التقدّم محفوظ محليًّا. قبل تسليم الجهاز استخدم زر «تبديل الطالب» لإنهاء جلستك.</p><div class="actions"><button class="gold" id="continuePass">'+(g<0?'اختر صفّك':'متابعة الرحلة')+'</button><button onclick="printPass()">احفظ صورة الجواز</button><button id="switchPass">تبديل الطالب</button>'+(player.seals.length===5?'<button id="goldCert">شهادتي الذهبية</button>':'')+'</div>')
 $('person').textContent=player.icon+' '+player.name+(g>=0?' · الصفّ '+grades[g]:'')
 try{if(!localStorage.getItem(key()))throw Error()}catch{$('localNote').textContent='التخزين غير متاح. التقدّم مؤقّت حتى إغلاق الصفحة.'}
 $('continuePass').onclick=()=>{d.close();journey()}
 $('switchPass').onclick=()=>{d.close();d.remove();player=null;g=-1;marks=[];resume=false;tourReturn=null;refreshPass();home();showPass()}
 if($('goldCert'))$('goldCert').onclick=()=>{d.close();cert(true)}
}
function awardImage(c,title='شهادة المنارة',file='Manara.png'){
 const d=document.createElement('dialog');d.className='result';d.innerHTML='<div class="line">'+title+'<button>إغلاق ×</button></div><img alt="صورة جاهزة للحفظ"><a class="download" download="'+file+'">تنزيل الصورة ↓</a><p>يمكنك أيضًا الضغط مطوّلًا على الصورة لحفظها.</p>'
 d.querySelector('img').src=d.querySelector('a').href=c.toDataURL();d.querySelector('button').onclick=()=>d.close();d.onclose=()=>d.remove();document.body.append(d);d.showModal()
}
