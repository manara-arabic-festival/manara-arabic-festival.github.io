// Orthographic meshes. Model axes: right, up, toward the visitor.
function atelier(id,theme=0){
 const tris=[],pi=Math.PI,cos=Math.cos,sin=Math.sin
 const tri=(a,b,c,col)=>tris.push([a,b,c,parseInt(col,16)])
 const quad=(a,b,c,d,col)=>{tri(a,b,c,col);tri(a,c,d,col)}
 const gold='e7ad4a',light='ffe4a1',dark='80502c',stone='d6ad7d',white='ffe6bd',sea='14adab',night='102b46'
 function skin(a,b,col){for(let i=0;i<a.length;i++){let j=(i+1)%a.length;quad(a[i],a[j],b[j],b[i],col)}}
 const loop=(n,fn)=>Array.from({length:n},(_,i)=>fn(2*pi*i/n,i))
 if(id===-2||id===-3){instrument(id,theme,skin,tri,loop);return tris}
 if(id===-1){
 const [blue,jade,gem]=[['123968','07958e','65e3d5'],['582039','a33845','ffb591'],['183942','36744f','a6ed95']][theme]
 const circle=(n,r,z,inner=r,offset=0)=>loop(n,(a,i)=>[cos(a+offset)*(i%2?inner:r),sin(a+offset)*(i%2?inner:r),z])
 const band=(n,r,s,z,c,ratio=1)=>skin(circle(n,r,z,r*ratio),circle(n,s,z,s*ratio),c)
 const star=(r,z)=>circle(16,r,z,r/Math.SQRT2/Math.cos(pi/8))
 skin(star(1.22,-.09),star(1.22,.09),dark)
 for(const sign of [1,-1]){
 let z=.09*sign
 for(const [r,s,h,k,c] of [[1.22,1.18,1,1.42,light],[1.18,1.13,1.42,1.42,gold],[1.13,1.1,1.42,1,dark],[1.1,1.035,1,1,blue],[1.035,1.01,1,1.18,light],[1.01,0,1.18,1.18,blue]])skin(star(r,h*z),star(s,k*z),c)
 for(let j=0;j<8;j++){
 let a=j*pi/4
 const pt=(r,w,h)=>[r*cos(a)-w*sin(a),r*sin(a)+w*cos(a),sign*h]
 function jewel(x,y,w,h,col){
 const rim=s=>[[x,0],[(x+y)/2,w],[y,0],[(x+y)/2,-w]].map(([u,v])=>pt((u-(x+y)/2)*s+(x+y)/2,v*s,.112))
 skin(rim(1),rim(.84),gold);let p=rim(.84);for(let i=0;i<4;i++)tri(p[i],p[(i+1)%4],pt((x+y)/2,0,h),col)
 }
 jewel(.28,.96,.17,.217,jade)
 a+=pi/8;jewel(.19,.735,.107,.20,gem)
 for(let k=-2;k<=2;k++){
 let p=pt(.824-.028*Math.abs(k),.043*k,.137)
 let rim=loop(8,u=>[p[0]+cos(u)*.016,p[1]+sin(u)*.016,p[2]])
 for(let n=0;n<8;n++)tri(rim[n],rim[(n+1)%8],[p[0],p[1],p[2]+sign*.028],light)
 }
 }
 band(64,.285,.24,sign*.21,gold);skin(circle(64,.285,sign*.21),circle(64,.285,z),dark)
 skin(circle(16,.24,sign*.21),circle(16,.17,sign*.29),light)
 band(16,.17,.13,sign*.29,blue);skin(circle(16,.13,sign*.29),circle(16,0,sign*.365),gem)
 }
 return tris
 }
 const rect=(x,y,z,w,d)=>[[x-w/2,y,z-d/2],[x+w/2,y,z-d/2],[x+w/2,y,z+d/2],[x-w/2,y,z+d/2]]
 function box(x,y,z,w,h,d,c,scale=1){
 let b=rect(x,y,z,w,d),t=rect(x,y+h,z,w*scale,d*scale)
 skin(b,t,c);quad(...t,c)
 }
 function round(x,y,z,profile,c,n=16){
 let last
 for(const [r,h] of profile){let row=loop(n,a=>[x+r*cos(a),y+h,z+r*sin(a)]);if(last)skin(last,row,c);last=row}
 }
 function arch(x,y,z,r,h){
 let top=[x,y+h,z],last=[x-r,y+h,z]
 quad([x-r,y,z],[x+r,y,z],[x+r,y+h,z],last,night)
 for(let k=1;k<=12;k++){let u=pi*k/12,p=[x-r*cos(u),y+h+r*sin(u),z];tri(last,p,top,night);last=p}
 }
 function tree(x,z,h){
 box(x,0,z,.038,h*.6,.038,dark)
 round(x,0,z,[[0,h*.28],[.12,h*.44],[.095,h*.73],[0,h]],'467447',9)
 }
 box(0,-.16,0,2,.12,1.6,dark);box(0,-.06,0,2.02,.035,1.62,gold);box(0,-.03,0,2,.03,1.6,white)
 if(id===0){

 function masonry(x,y,z,w,h,rows,cols){
 for(let r=0;r<rows;r++)for(let i=0;i<=cols;i++){
 let a=Math.max(0,i-(r%2)*.5),b=Math.min(cols,i+1-(r%2)*.5)
 if(a>=b)continue
 let l=x+w*(a/cols-.5),u=x+w*(b/cols-.5)-.004,v=y+r*h/rows,t=v+h/rows-.004
 quad([l,v,z],[u,v,z],[u,t,z],[l,t,z],['d9b88f','edcba1','efcf9f','dfbb8e'][(i*7+r*3+i*r)%4])
 }
 }
 box(0,0,-.28,1.96,.48,1.02,'b99466',.65)
 for(let x of [-.51,0,.51]){
 let h=x?.39:.59,z=x?-.28:-.12
 box(x,.48,z,.51,h,.5,'ab815d')
 masonry(x,.48,z+.251,.51,h,9,6)
 box(x,.48+h-.065,z,.55,.07,.54,white)
 for(let k=-2;k<=2;k++){
 for(let side of [-1,1]){
 box(x+k*.11,.48+h,z+side*.24,.067,.065,.054,stone)
 box(x+side*.24,.48+h,z+k*.11,.054,.065,.067,stone)
 box(x+side*.255,.48+h-.16,z+k*.085,.005,.08,.024,dark)
 }
 box(x+k*.085,.48+h-.16,z+.254,.024,.08,.005,dark)
 }
 }
 arch(0,.47,.255-.12,.148,.22)
 arch(0,.47,.137,.132,.21)
 for(let k=0;k<13;k++){
 let p=(u,r)=>[r*cos(u),.69+r*sin(u),.139]
 let v=pi*k/13,u=v+pi/13-.014
 quad(p(v,.13),p(u,.13),p(u,.168),p(v,.168),k%2?white:stone)
 }
 for(let k=0;k<5;k++){
 let h=.48-.077*k,z=.131+k*.132
 box(0,0,z,.203,h,.04,stone)
 for(let x of [-.11,.11]){
 let path=(u,v)=>[x,h-.077*u+v,z+.132*u]
 quad(path(0,0),path(1,0),path(1,.042),path(0,.042),white)
 for(let j=0;j<8;j++){
 let arc=u=>path(u,-.076+.068*Math.sin(u*pi))
 quad(arc(j/8),arc((j+1)/8),path((j+1)/8,0),path(j/8,0),stone)
 }
 }
 for(let off of [0,.042])quad([-.11,h+off,z],[.11,h+off,z],[.11,h-.077+off,z+.132],[-.11,h-.077+off,z+.132],off?white:stone)
 }
 box(0,0,.77,.22,.11,.04,stone)
 for(let x of [-.83,-.65,.65,.83])tree(x,.41+.12*sin(x*4),.24+.09*cos(x*8))
 }else if(id===1){
 for(let k=0;k<9;k++)box((k%3-1)*.64,0,(Math.floor(k/3)-1)*.5,.61,.015,.47,['afbb58','ddad4d','ac8649'][k%4%3])
 for(let [x,z,h] of [[-.41,-.32,.36],[.06,-.36,.45],[.5,-.18,.26],[.23,.2,.3]]){
 box(x,0,z,.37,h,.32,stone);box(x,h,z,.4,.03,.35,white);arch(x,.015,z+.161,.048,.13)
 }
 for(let x of [-.82,-.6,-.35,.7,.86])tree(x,.4*cos(8*x),.52+.15*sin(9*x))
 }else{
 const mosque=id===3
 box(0,0,-.49,1.86,.43,.48,stone)
 for(let k=-4;k<=4;k++){
 arch(.2*k,0,-.248,.085,.245)
 arch(.2*k,0,-.245,.072,.237)
 box(.2*k,.36,-.24,.18,.045,.02,mosque?gold:white)
 }
 for(let m=-4;m<=4;m++)for(let u=-1;u<=3;u++)box(m*.17,0,u*.18,.165,.004,.174,(u+m)%2?'e9d1a5':'f7e5be')
 for(let x of [-.84,.84])for(let k=-2;k<=3;k++){box(x,0,k*.21,.07,.32,.07,white);box(x,.32,k*.21,.26,.07,.22,stone)}
 if(mosque){
 box(0,.4,-.49,1.89,.14,.5,'66777b',.56)
 box(0,0,-.27,.52,.58,.24,white)
 tri([-.29,.55,-.145],[.29,.55,-.145],[0,.706,-.145],gold)
 for(let v of [-1,0,1])arch(.132*v,.39,-.145,.042,.064)
 for(let x of [-.19,.19])box(x,0,-.142,.032,.37,.024,gold)
 arch(0,0,-.147,.133,.28)
 round(0,.54,-.415,[[.226,0],[.226,.13],[.20,.21],[.14,.27],[0,.33]],'77888a',24)
 box(.72,.4,-.6,.16,.62,.16,white);box(.72,1,-.6,.22,.06,.22,gold);round(.72,1.06,-.6,[[.08,0],[.08,.13],[0,.25]],stone)
 for(let i=0;i<8;i++)box(-.4+.15*cos(i*pi/4),0,.32+.15*sin(i*pi/4),.033,.22,.033,white)
 round(-.4,.22,.32,[[.18,0],[.18,.16],[0,.16]],gold,8);round(-.4,.38,.32,[[.14,0],[.115,.07],[0,.13]],'688180')
 }else{
 tree(-.49,.23,.69);round(0,0,.18,[[.24,0],[.24,.092],[.205,.092]],white,8);round(0,0,.18,[[.21,.085],[0,.085]],sea,8);round(0,.08,.18,[[.04,0],[.03,.1],[.085,.13],[0,.135]],white)
 }
 }
 return tris
}
// A reusable depth buffer keeps crossed facets and distant buildings occluded.
function renderRelief(c,id,a,t,zoom=1,theme=0){
 const key=id+':'+theme,n=c.width,ctx=c.getContext('2d')
 if(c.meshKey!==key){c.meshKey=key;c.mesh=atelier(id,theme);c.depth=new Float32Array(n*n);c.frame=ctx.createImageData(n,n);c.pixels=new Uint32Array(c.frame.data.buffer)}
 const depth=c.depth,out=c.pixels,ca=Math.cos(a),sa=Math.sin(a),ct=Math.cos(t),st=Math.sin(t),scale=n*(id===-3?.345:id<0?.377:.32)*zoom
 depth.fill(-Infinity);out.fill(0)
 function project([x,y,z]){
 y-=id<0?0:id===1?.23:.39
 let u=ca*x+sa*z,v=ca*z-sa*x
 return [n/2+u*scale,n/2-(ct*y-st*v)*scale,(st*y+ct*v)*scale]
 }
 for(let [p,q,r,col] of c.mesh){
 let [x,y,z]=project(p),[X,Y,Z]=project(q),[U,V,W]=project(r)
 let l=Math.max(0,Math.ceil(Math.min(x,X,U))),h=Math.min(n-1,Math.max(x,X,U)),top=Math.max(0,Math.ceil(Math.min(y,Y,V))),bottom=Math.min(n-1,Math.max(y,Y,V))
 let b=X-x,d=Y-y,f=Z-z,g=U-x,j=V-y,k=W-z,D=b*j-d*g
 if(Math.abs(D)<.001)continue
 let nx=d*k-f*j,ny=f*g-b*k,len=Math.hypot(nx,ny,D),light=Math.abs((-.48*nx-.57*ny+.666*D)/len)
 let power=.56+.63*light,shine=(id<0?105:18)*light**14
 const channel=i=>Math.min(255,((col>>i)&255)*power+shine)|0
 let color=0xff000000|channel(16)|channel(8)<<8|channel(0)<<16
 const du=j/D,dv=-d/D
 for(let row=top;row<=bottom;row++){
 let u=(l-x)*du-(row-y)*g/D,v=(l-x)*dv+(row-y)*b/D
 for(let i=l,ix=row*n+l;i<=h;i++,ix++,u+=du,v+=dv){
 if(u<-.0001||v<-.0001||u+v>1.0001)continue
 let val=z+u*f+v*k
 if(val>depth[ix]){depth[ix]=val;out[ix]=color}
 }
 }
 }
 ctx.putImageData(c.frame,0,0)
}
const siteTitles=['مدخل قلعة حلب','ريف منبج','فناء مستوحى من خانات المعرّة','صحن الجامع الأموي بدمشق']
const siteNotes=['يتدرّج الجسر صعودًا نحو بوابة القلعة. نتأمّل معلمًا من حلب اليوم، أمّا مجلس سيف الدولة فكان قبل تشييد المدخل بصورته المعروفة.','تأمّل حقول القمح وشجر الزيتون في هذا المشهد المتخيّل من الريف. أيّ رائحة من بلدتك تتذكّر حين تبتعد عنها؟','الرِّواق ممرّ مسقوف يُطلّ على الفناء. تتبّع العقود حول الساحة. هذا تصوّر لفناء خان، وليس وصفًا لبيت المعرّي.','ابحث عن قبّة الخزنة الصغيرة المحمولة على أعمدة في الصحن، ثم قارنها بقبّة النسر الكبيرة فوق حرم الجامع.']
function painting(i,j){
 return '<img class="plate" alt="'+(i===4?'تصوّر تخيّلي لشخصيّة '+scholars[j][0]:siteTitles[j])+'" src="'+artwork18[(i===4?0:6)+j]+'">'
}
function tourPlate(i,j){
 return '<div class="miniArt">'+painting(i,j)+'</div><span class="legend17">'+(i===4?'لوحة تخيّلية':siteTitles[j]+' · تصوّر فنّي')+'</span>'
}
function mountArt(i,j){
 const sy=i===6,name=sy?siteTitles[j]:scholars[j][0],cap=sy?'منمنمة فنّيّة مستوحاة من المكان':'ملامح متخيّلة لأغراض تعليميّة'
 const root=document.querySelector('.expanded'),piece=root.querySelector('.showpiece'),magic=piece.querySelector('.magic')
 root.classList.add('exhibition')
 root.querySelectorAll('.shelves button').forEach((b,k)=>{b.querySelector('b').outerHTML=painting(i,k)})
 if(sy)root.querySelector('.shelves').classList.add('four')
 magic.querySelector('.scene').remove()
 magic.querySelector('small').remove()
 piece.insertAdjacentHTML('afterbegin','<button class="panel17" aria-label="تكبير لوحة '+name+'">'+painting(i,j)+'<span>⤢　تفاصيل اللوحة</span></button><div class="label17"><strong>'+name+'</strong><small>'+cap+'</small></div>'+(sy?'<button class="turn17">استكشف المجسّم ثلاثي الأبعاد　◈</button>':''))
 const article=root.querySelector('article')
 article.querySelector('.look').after(magic)
 magic.after(piece.querySelector('.wordButtons'))
 function open(model){
 stopVoice();M.run=false;syncAuto()
 const dlg=document.createElement('dialog')
 dlg.className='detail17';dlg.setAttribute('aria-label',name)
 dlg.innerHTML='<div><strong>'+name+'</strong><button>إغلاق ×</button></div>'+(model?'<canvas width="640" height="640" tabindex="0" aria-label="اسحب أو استعمل الأسهم لتدوير المجسّم"></canvas><div><button id="right17">يمين ↻</button><small>مجسّم تعليمي مبسّط</small><button id="left17">↺ يسار</button></div>':'<div class="miniArt">'+painting(i,j)+'</div><small>'+cap+'</small>')+'<p>'+(sy?siteNotes[j]:scholars[j][5])+'</p>'
 dlg.querySelector('button').onclick=()=>dlg.close();dlg.onclose=()=>dlg.remove()
 document.body.append(dlg);dlg.showModal()
 if(!model)return
 const c=dlg.querySelector('canvas')
 let a=-.51,t=.45,last,queued=false
 function draw(){queued=false;renderRelief(c,j,a,t)}
 function move(x,y=0){a+=x;t=Math.min(1.48,Math.max(.07,t+y));if(!queued){queued=true;requestAnimationFrame(draw)}}
 $('right17').onclick=()=>move(.4);$('left17').onclick=()=>move(-.4)
 c.onpointerdown=e=>{c.setPointerCapture(e.pointerId);last=e}
 c.onpointermove=e=>{if(last){move((e.clientX-last.clientX)*.012,(e.clientY-last.clientY)*.01);last=e}}
 c.onlostpointercapture=()=>last=null
 c.onkeydown=e=>{if(e.key.startsWith('Arrow')){e.preventDefault();move(e.key==='ArrowRight'?.18:e.key==='ArrowLeft'?-.18:0,e.key==='ArrowUp'?.12:e.key==='ArrowDown'?-.12:0)}}
 draw()
 }
 piece.querySelector('.panel17').onclick=()=>open(false)
 if(sy)piece.querySelector('.turn17').onclick=()=>open(true)
}
function setEnamel(c,m){
 c.parentNode.classList.add('enamel')
 const row=document.createElement('div')
 row.className='tones17'
 ;['فيروز','ياقوت','زمرّد'].forEach((name,i)=>{
 const b=document.createElement('button');b.textContent=name;b.setAttribute('aria-pressed',i===0)
 b.onclick=()=>{m.tone=i;m.dirty=true;for(let v of row.children)v.setAttribute('aria-pressed',v===b)}
 row.append(b)
 })
 c.parentNode.after(row)
}
