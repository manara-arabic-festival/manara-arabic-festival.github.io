let musicOn=false
function musicUI(){
 $('music').textContent=musicOn?'♪ كتم المؤثّرات':'♫ تشغيل المؤثّرات'
 $('music').setAttribute('aria-pressed',musicOn)
}
function toggleMusic(){
 try{
 if(!soundCtx)soundCtx=new AudioContext()
 musicOn=!musicOn
 if(musicOn){soundCtx.resume();fx('open')}else{soundCtx.suspend();rustleOn=false;if($('paperSound')){$('paperSound').textContent='صوت الورق';$('paperSound').setAttribute('aria-pressed','false')}}
 musicUI()
 }catch{$('music').textContent='الصوت غير متاح'}
}
function fx(k){
 if(!musicOn||!soundCtx)return
 const ctx=soundCtx,t=ctx.currentTime
 const notes={open:[392,494,587,784],yes:[523,784],no:[330,294],badge:[523,659,784,1047],museum:[294,440,587,659],metal:[1210,1710],final:[392,523,659,784,1047,1318]}
 ;(notes[k]||[]).forEach((frequency,i)=>{
 let at=t+i*(k==='metal'?.026:k==='museum'?.24:.105),o=ctx.createOscillator(),g=ctx.createGain(),d=k==='museum'?1.15:k==='metal'?.11:.36
 o.type=k==='museum'?'triangle':'sine';o.frequency.value=frequency
 g.gain.setValueAtTime(0,at);g.gain.linearRampToValueAtTime(k==='metal'?.022:.061,at+.012);g.gain.exponentialRampToValueAtTime(.0001,at+d)
 o.connect(g).connect(ctx.destination);o.start(at);o.stop(at+d)
 })
 if(k==='ink'||k==='final')for(let i=0;i<(k==='ink'?1:40);i++){
 let noise=ctx.createBuffer(1,Math.floor(ctx.sampleRate*(k==='ink'?.35:.08)),ctx.sampleRate),data=noise.getChannelData(0)
 for(let j=0;j<data.length;j++)data[j]=(Math.random()-.5)*(k==='ink'?.077*Math.sin(j/data.length*Math.PI):.24*(1-j/data.length)**3)
 let s=ctx.createBufferSource(),filter=ctx.createBiquadFilter();filter.type='bandpass';filter.frequency.value=k==='ink'?2400:850+Math.random()*1300
 s.buffer=noise;s.connect(filter).connect(ctx.destination);s.start(t+(k==='ink'?0:.32+i*.03+Math.random()*.06))
 }
}
function instrument(id,code,skin,tri,loop){
 const C=Math.cos,S=Math.sin,P=Math.PI,gold='f9c467',bronze='b16f32',dark='65321c',ink='091b36',aqua='27c2c0',ivory='ffeba7'
 function turn(points,colors,map=(x,y,z)=>[x,y,z],n=48){
 let last
 points.forEach(([y,r],i)=>{let row=loop(n,a=>map(r*C(a),y,r*S(a)));if(i)skin(last,row,colors[(i-1)%colors.length]);last=row})
 }
 if(id===-2){
 const pot=(x,y,z)=>[x-.37,y,z]
 turn([[-.82,0],[-.82,.52],[-.77,.61],[-.71,.61],[-.66,.55],[-.54,.55],[-.47,.61],[-.08,.61],[.04,.53],[.1,.34],[.18,.34],[.2,.41],[.28,.41],[.32,.37],[.32,.3],[.24,.3],[.24,0]],[dark,bronze,gold,dark,'0d5556',gold,'103558','0e8785',gold,bronze,ivory,gold,bronze,gold,dark,ink],pot,32)
 for(let i=0;i<32;i++){
 let a=(i+.5)*P/16
 let point=(u,y,r=.613)=>pot(r*C(a+u),y,r*S(a+u))
 for(let [w,h,c] of [[.097,.18,gold],[.071,.14,i%2?aqua:'116d79'],[.025,.08,ivory]]){
 let tip=point(0,-.275,.641+.08*(.1-w))
 let v=[point(0,-.275-h),point(w,-.275),point(0,-.275+h),point(-w,-.275)]
 for(let j=0;j<4;j++)tri(v[j],v[(j+1)%4],tip,c)
 }
 }
 const pen=(x,y,z)=>[.53+.34*y+x*.94,.08+.94*y-.34*x,z+.37]
 turn([[-.98,.001],[-.945,.026],[-.82,.05],[-.68,.099],[-.55,.099],[-.51,.104],[-.48,.1],[.55,.093],[.6,.105],[.66,.094],[.95,.09],[.95,.06],[.87,.06],[.87,0]],[ink,ink,'ffdc92','a95e2b',gold,dark,'e3a64f',bronze,gold,'d79546',ivory,dark,ink],pen,26)
 for(let i=0;i<14;i++){
 let a=i*P/7
 tri(pen(.1*C(a),-.45,.1*S(a)),pen(.1*C(a+.05),-.45,.1*S(a+.05)),pen(.094*C(a),.55,.094*S(a)),'9e6329')
 }
 return
 }
 turn([[-1.23,0],[-1.23,.59],[-1.18,.67],[-1.13,.67],[-1.09,.6],[-1.04,.56],[-1.01,.34],[-.95,.22],[-.91,.22],[-.85,.1],[-.75,.1]],[dark,bronze,gold,dark,'0c5155',gold,bronze,ivory,bronze,gold])
 const cy=.15
 function ring(r,tilt,az,w,col,offset=0){
 const point=(a,R,h)=>{
 let x=C(a)*R,y=h*C(tilt)-R*S(a)*S(tilt),z=h*S(tilt)+R*S(a)*C(tilt)
 return [C(az)*x+S(az)*z,cy+y,C(az)*z-S(az)*x]
 }
 const row=(R,h)=>loop(80,a=>point(a,R,h))
 skin(row(r,w),row(r,-w),col);skin(row(r-.032,w),row(r-.032,-w),bronze)
 for(let side of [-1,1]){
 skin(row(r,side*w),row(r-.032,side*w),ivory)
 skin(row(r+.004,side*w),row(r+.004,side*w*.79),gold)
 }
 for(let k=0;k<72;k++){
 let a=k*P/36+offset
 tri(point(a-.013,r+.005,w*.78),point(a+.013,r+.005,w*.78),point(a,r+.005,k%3?0:-w*.66),k%3?dark:ivory)
 }
 }
 const az=(code%361)*P/180
 ring(.99,P/2,.0,.067,bronze)
 ring(.93,P/2,az+P/2,.046,'ad642e')
 ring(.862,0,0,.051,'107882')
 ring(.805,23.44*P/180,0,.068,'b47529',Math.floor(code/361)*P/180)
 turn([[-.93,.018],[1.22,.018]],[gold])
 turn([[1.12,.001],[1.17,.073],[1.22,0]],[bronze,gold])
 turn(Array.from({length:19},(_,i)=>[cy-.218*C(P*i/18),.218*S(P*i/18)]),['126581','178894'],undefined,32)
}
function installInstrument(c,m){
 c.parentNode.classList.add('enamel')
 const box=document.createElement('div');box.className='mechanism'
 c.parentNode.after(box)
 if(m.i===0){
 box.innerHTML='<button>شاهد أثر القصبة</button><small>تُبرى القصبة بسنّ عريض. غيّر زاوية السنّ لترى كيف يتغيّر عرض الخطّ.</small>'
 box.querySelector('button').onclick=()=>{modeLab(true);tracePen()}
 }else{
 box.innerHTML='<label>حلقة الساعة المتحرّكة<input type="range" min="0" max="180" value="0"></label><label>تدريج دائرة البروج<input type="range" min="0" max="360" value="0"></label><small>فيروزيّ للاستواء السماويّ وذهبيّ لدائرة البروج. ميل الدائرتين نحو ٢٣٫٤٤°. حرّك الحلقة الرأسيّة لتمثيل دوائر الساعة، أو أدر تدريج البروج دون تغيير الميل.</small>'
 let sliders=box.querySelectorAll('input'),last=0
 for(let b of sliders)b.oninput=()=>{m.spin=false;m.ringCode=+sliders[0].value+361*sliders[1].value;m.dirty=true;if(performance.now()-last>120){last=performance.now();fx('metal')}}
 c.onpointerdown=wrapPress(c.onpointerdown)
 }
 function wrapPress(fn){return e=>{fx('metal');fn(e)}}
}
function tracePen(){
 const c=$('experiment'),ctx=c.getContext('2d'),start=performance.now(),owner=M
 let on=true
 $('lab').addEventListener('pointerdown',()=>on=false,{once:true})
 fx('ink')
 function frame(t){
 if(owner!==M||!M.lab||!on||!c.isConnected)return
 $('move').oninput()
 let k=Math.min(620,(t-start)*.25),x=715-k,y=275+104*Math.sin(k/64)
 if(k>=620)return
 ctx.fillStyle='#f7e7bd';ctx.fillRect(0,130,x,290)
 ctx.save();ctx.translate(x,y);ctx.rotate(.48);ctx.fillStyle='#a66a29';ctx.beginPath();ctx.moveTo(0,0);ctx.lineTo(-13,-40);ctx.lineTo(-13,-171);ctx.lineTo(13,-171);ctx.lineTo(13,-40);ctx.fill();ctx.fillStyle='#172e49';ctx.fillRect(-13,-60,26,9);ctx.restore()
 requestAnimationFrame(frame)
 }
 requestAnimationFrame(frame)
}
function decorateQuiz(){
 const junior=g<3,card=document.querySelector('.game')
 card.dataset.age=junior?'young':g<6?'mid':'upper'
 const icon=['🏝️','🏰','📖','⛵','🗝️'][task]
 const buddy=`<svg width="86" height="89" viewBox="0 0 110 114" role="img" aria-label="ضاد رفيق الرحلة">
 <ellipse cx="52" cy="105" rx="39" ry="5" fill="#aedfdc"/>
 <path d="M36 90L30 101M64 90L70 101M22 66L8 49M79 65L99 53" stroke="#14527a" stroke-width="8" stroke-linecap="round"/>
 <circle cx="50" cy="59" r="39" fill="#1bb3bb" stroke="#116286" stroke-width="3"/>
 <path d="M14 43Q8 33 20 31Q24 4 51 11Q78 1 85 25Q97 27 85 42Q49 31 14 43" fill="#fff" stroke="#14527a" stroke-width="3"/>
 <path d="M13 42Q50 31 86 41" fill="none" stroke="#15406b" stroke-width="9"/>
 <text x="50" y="30" font-size="30" font-family="Naskh" text-anchor="middle" fill="#0a4067">ض</text>
 <g fill="#fff"><circle cx="33" cy="57" r="10"/><circle cx="66" cy="57" r="10"/></g><g fill="#123253"><circle cx="34" cy="58" r="5"/><circle cx="65" cy="58" r="5"/></g>
 <path id="smile" d="M38 76Q50 87 62 76" stroke="#113654" stroke-width="4" fill="none" stroke-linecap="round"/>
 <path d="M97 54v10m-9 0h18l-2 22H90Z" fill="#ffce4c" stroke="#a36122" stroke-width="3"/><path d="M97 70v10" stroke="white" stroke-width="5"/></svg>`
 card.querySelector('#quiz').insertAdjacentHTML('beforebegin',junior?'<div class="buddy">'+buddy+'<span id="coach">هَيَّا نَكْتَشِفْ مَعًا!</span><b aria-hidden="true">'+icon+'</b></div>':g<6?'<div class="waypoint">'+icon+'　'+labels[task]+'　·　'+num(task+1)+' / ٥</div>':'')
}
function mood(state){
 if(!$('coach'))return
 let win=state==='win'
 $('coach').textContent=win?'أَحْسَنْتَ!':'لِنُحَاوِلْ مَرَّةً أُخْرَى'
 $('smile').setAttribute('d',win?'M34 73Q50 98 66 73Z':'M41 78Q51 75 58 77')
}
function cardArt(c,t,logo,trim,fg,bg){
 const ctx=c.getContext('2d'),pi=Math.PI
 const grad=ctx.createRadialGradient(540,490,40,540,540,750)
 grad.addColorStop(0,['#194c79','#fffdf3','#136d71','#722d55','#fffcf6','#224f89'][t]);grad.addColorStop(1,bg)
 ctx.fillStyle=grad;ctx.fillRect(0,0,1080,1080)
 ctx.strokeStyle=trim
 function line(x,y,X,Y){ctx.beginPath();ctx.moveTo(x,y);ctx.lineTo(X,Y);ctx.stroke()}
 function motif(x,y,r){
 ctx.save();ctx.translate(x,y);ctx.lineWidth=1.8
 for(let i=0;i<8;i++){
 ctx.rotate(pi/4);ctx.beginPath();ctx.moveTo(0,0)
 ctx.quadraticCurveTo(-r*.36,-r*.52,0,-r);ctx.quadraticCurveTo(r*.36,-r*.52,0,0);ctx.stroke()
 }
 ctx.rotate(pi/4);ctx.strokeRect(-r*.53,-r*.53,r*1.06,r*1.06);ctx.rotate(pi/4);ctx.strokeRect(-r*.53,-r*.53,r*1.06,r*1.06)
 ctx.restore()
 }
 ctx.save();ctx.globalAlpha=.13
 for(let i=-1;i<11;i++)for(let j=-1;j<11;j++)if(Math.hypot(i-5,j-5)>4.5)motif(108*i,108*j,56)
 ctx.restore()
 for(let n of [29,42]){ctx.lineWidth=n===29?5:1.5;ctx.strokeRect(n,n,1080-2*n,1080-2*n)}
 for(let x of [110,970])for(let y of [109,971])motif(x,y,65)
 ctx.lineWidth=3
 if(t%3===0){
 for(let r of [376,387]){ctx.beginPath();ctx.arc(540,470,r,pi*1.08,pi*1.92);ctx.stroke()}
 for(let i=0;i<68;i++){let u=i*2.39,r=180+(i*97%237);ctx.fillStyle=trim;ctx.beginPath();ctx.arc(540+r*Math.cos(u),440+r*Math.sin(u),1+i%3,0,2*pi);ctx.fill()}
 }else if(t%3===1){
 for(let x of [93,987])for(let y=207;y<910;y+=57){ctx.beginPath();ctx.ellipse(x,y,11,25,(y%2?1:-1)*.54,0,2*pi);ctx.stroke()}
 }else{
 for(let i=0;i<6;i++){ctx.beginPath();for(let x=182;x<=898;x++)ctx.lineTo(x,765+i*6+9*Math.sin(x/30+i*.5));ctx.stroke()}
 }
 ctx.save();ctx.beginPath();ctx.arc(540,194,91,0,pi*2);ctx.fillStyle='white';ctx.fill();ctx.stroke();ctx.clip()
 if(logo.naturalWidth)ctx.drawImage(logo,446,102,188,184);ctx.restore()
 ctx.direction='rtl';ctx.textAlign='center'
 function txt(v,y,size,color,font='Naskh',w=785){
 ctx.fillStyle=color
 do{ctx.font='700 '+size--+'px '+font}while(ctx.measureText(v).width>w&&size>24)
 ctx.fillText(v,540,y,w)
 }
 txt('مدرسة المنارة الخاصة',354,40,fg,'ManaraKufi')
 line(245,417,425,417);line(655,417,835,417)
 if(t<3)motif(540,417,32)
 else txt(['إلى معلّمتي','إلى أمّي','إلى صديقي'][t-3],433,41,trim)
 const quote=$('quote').value.trim()||'لغتي ضوءٌ في قلبي'
 const words=quote.split(/\s+/)
 if(quote.length>23&&words.length>1){
 let best=1
 for(let i=2;i<words.length;i++)if(Math.abs(words.slice(0,i).join(' ').length-quote.length/2)<Math.abs(words.slice(0,best).join(' ').length-quote.length/2))best=i
 txt(words.slice(0,best).join(' '),537,74,fg,'Amiri');txt(words.slice(best).join(' '),623,74,fg,'Amiri')
 }else txt(quote,590,99,fg,'Amiri')
 txt($('who').value,722,57,trim)
 if(t%3!==2){line(320,786,490,786);line(590,786,760,786);motif(540,786,25)}
 txt('اليوم العالمي للغة العربية',880,46,fg,'ManaraKufi')
 txt('١٨ كانون الأول ٢٠٢٦',955,39,trim)
}
async function printPass(){
 const logo=document.querySelector('.brand img')
 await Promise.all([logo.decode(),document.fonts.ready])
 let c=document.createElement('canvas');c.width=1080;c.height=870
 const a=c.getContext('2d');a.fillStyle='#08284b';a.fillRect(0,0,1080,870)
 a.strokeStyle='#efc675';a.lineWidth=4;a.strokeRect(26,26,1028,818);a.drawImage(logo,470,56,140,136)
 a.textAlign='center';a.direction='rtl'
 function write(v,y,size,color='#fff8dc'){a.fillStyle=color;a.font='700 '+size+'px Naskh';a.fillText(v,540,y,950)}
 write('مدرسة المنارة الخاصة • جواز المهرجان',260,48)
 write(player.name+(g>=0?'　·　الصفّ '+grades[g]:''),348,60)
 write('رمز المتابعة',425,38)
 write(num(player.id),521,93,'#ffd581')
 write('للمتابعة من الجهاز والمتصفّح نفسيهما',582,37)
 for(let i=0;i<5;i++){
 const x=924-i*192,earned=player.seals.includes(i)
 a.fillStyle=earned?'#ffcf72':'#6990a7';a.font='60px serif';a.fillText(earned?'✦':'○',x,704)
 a.font='700 30px Naskh';a.fillText(seals[i],x,768,182)
 }
 awardImage(c,'جواز المهرجان','Manara-Pass.png')
}
function pictureFor(text){
 const words={'موج':'🌊','سفينة':'⛵','باب':'🚪','قمر':'🌙','نور':'💡','سمك':'🐟','ورد':'🌹','عسل':'🍯','قلم':'✏️','وردة':'🌷','منديل':'🧻','منارة':'🏝️','كتاب':'📘','نجم':'⭐','الدجاجة':'🐔','الأسد':'🦁','الفرس':'🐴','البقرة':'🐄','سعيد':'🙂','منزل':'🏠','الطيور':'🕊️','الغابة':'🌳','الفصول':'🍂','ليل':'🌌','حلب':'🏰'}
 let word=text.normalize('NFC').replace(/[\u064B-\u065F]/g,'').split(/[^ء-ي]+/).find(w=>Object.hasOwn(words,w))
 return words[word]
}
