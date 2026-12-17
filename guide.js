let tourSpeed=1
function guided(back=null){
 tourReturn=null
 screen(2)
 const list=halls.flatMap((h,i)=>Array.from({length:exhibits[i]?.length||3},(_,j)=>[i,j]))
 const total=list.length*10
 let m=M={guide:true,run:back==null,time:back??0,index:-1,zoom:1,speaking:false},last=performance.now(),stamp=0
 area.innerHTML=`<section class="museum walking"><div class="mrow"><button onclick="museum()">→　بهو المتحف</button><div id="levels">${tabs()}</div></div><div class="itinerary">${halls.map((h,i)=>`<button onclick="goToRoom(${i})">${h[0]}</button>`).join('')}</div><div id="slide"></div>
 <div class="walkControls"><div class="mrow"><span id="position"></span><button id="pace"></button><bdi id="duration"></bdi></div>
 <input id="scrub" aria-label="وقت الجولة بالثواني" type="range" min="0" max="${total}" step="0.1">
 <div class="mrow"><button id="before">→ السابق</button><button class="gold" id="play"></button><button id="after">التالي ←</button></div></div></section>`
 const paceLabel=()=>{$('pace').textContent=tourSpeed===1?'سرعة عاديّة · ١×':'قراءة متمهّلة · ٠٫٥×'}
 $('pace').onclick=()=>{tourSpeed=tourSpeed===1?.5:1;paceLabel()};paceLabel()
 const timing=v=>num(Math.floor(v/60))+':'+num(String(Math.floor(v%60)).padStart(2,'0'))
 function render(){
 let [i,j]=list[m.index],obj=exhibits[i]?.[j];visitHall(i)
 let title=obj?obj[0]:collections[i].heads[j],desc=obj?obj[easy?4:5]:easy?collections[i].kids[j]:halls[i][j+3]
 let visual=i===4||i===6?tourPlate(i,j):i===1?'<span id="photoNote">جارٍ تحميل صورة المتحف…</span>':i>=4?'<span class="scene s'+i+'"></span><div class="excerpt"><small>'+obj[1]+'</small><b>'+obj[7].join('　·　')+'</b></div>':'<span class="scene s'+i+'"></span><canvas id="tourObject" width="720" height="720" aria-label="'+halls[i][1]+'"></canvas>'
 $('levels').innerHTML=tabs()
 $('slide').classList.toggle('poetic',i===4&&j===5||i===6&&j<2)
 $('slide').innerHTML=`<div class="journeyScene"><div class="visual ${i===1?'manuscript':''}">${visual}</div><article><small>٠${num(i+1)}　·　${halls[i][0]}</small><h1>${title}</h1><p>${desc}</p><button id="explore">استكشف القاعة　←</button></article></div>`
 $('explore').onclick=()=>{tourReturn=m.time;if(obj)gallery(i,false,j);else{room(i);jump(j*10)}}
 if(i===1){
 let im=new Image(),note=$('photoNote');im.alt=title;im.referrerPolicy='no-referrer'
 im.onerror=()=>{if(!retryLeaf(im,j))note.textContent='تعذّر الاتصال بالمتحف. سجلّ القطعة متاح في دار المخطوطات.'}
 im.onload=()=>{note.replaceWith(im)}
 im.src=sourceURL(j)
 }
 document.querySelectorAll('.itinerary button').forEach((b,k)=>b.setAttribute('aria-current',String(k===i)))
 $('position').textContent='المشهد '+num(m.index+1)+' من '+num(list.length)
 $('before').disabled=m.index===0;$('after').textContent=m.index===list.length-1?'إنهاء الجولة':'التالي ←'
 if($('tourObject'))drawModel($('tourObject'),i,-.4,.18)
 }
 m.render=render
 function sync(){
 let idx=Math.min(list.length-1,Math.floor(m.time/10))
 if(m.index!==idx){m.index=idx;render()}
 $('play').textContent=m.time>=total?'↻ إعادة الجولة':m.run?'Ⅱ إيقاف مؤقّت':'▶ متابعة الجولة'
 $('scrub').value=m.time;$('duration').textContent=timing(m.time)+' / '+timing(total)
 }
 m.seek=time=>{m.time=Math.max(0,Math.min(total,time));if(m.time>=total)m.run=false;sync()}
 m.select=i=>m.seek(list.findIndex(v=>v[0]===i)*10)
 $('before').onclick=()=>m.seek((m.index-1)*10)
 $('after').onclick=()=>m.index===list.length-1?museum():m.seek((m.index+1)*10)
 $('play').onclick=()=>{if(m.time>=total)m.time=0;m.run=!m.run;sync()}
 $('scrub').oninput=e=>{m.run=false;m.seek(+e.target.value)}
 const still=matchMedia('(prefers-reduced-motion: reduce)').matches
 function advanceTime(now){
 if(m!==M)return
 window.movieFrame=requestAnimationFrame(advanceTime)
 let delta=Math.min(.5,(now-last)/1000);last=now
 if(document.hidden||!m.run)return
 m.time=Math.min(total,m.time+delta*tourSpeed)
 if(m.time>=total)m.run=false
 if(now-stamp>70||!m.run){stamp=now;sync();if(!still&&$('tourObject'))drawModel($('tourObject'),list[m.index][0],-.4+(m.time%10)*.12,.18)}
 }
 sync();window.movieFrame=requestAnimationFrame(advanceTime)
}
function goToRoom(i){M.select(i)}
