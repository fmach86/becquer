const T=THREE, scene=new T.Scene(),cam=new T.PerspectiveCamera(63,1,.05,95),V=T.Vector3;
let ren;try{ren=new T.WebGLRenderer({antialias:true,canvas:document.querySelector('canvas')})}catch{}
scene.background=new T.Color(0x121628);scene.fog=new T.FogExp2(0x20203a,.021)
scene.add(new T.HemisphereLight(0xffe6cd,0x897292,1.05))
function light(x,y,z,c,p,d){let l=new T.PointLight(c,p,d,1.55);l.position.set(x,y,z);scene.add(l);return l}
let musicLight=light(0,7,-10,0xffbd63,48,13)
light(0,3,14,0xffb36b,58,14);light(0,9,0,0x87afff,52,22)
let groups={},dummy=new T.Object3D(),box=new T.BoxGeometry(),cyl=new T.CylinderGeometry(1,1,1,16),ball=new T.SphereGeometry(1,10,8)
function shape(g,c,x,y,z,w,h,d,r=0,a=0){
let k=g.id+c.toString();(groups[k]??={g,c,ms:[]}).ms.push((dummy.position.set(x,y,z),dummy.scale.set(w,h,d),dummy.rotation.set(a,0,r),dummy.updateMatrix(),dummy.matrix.clone()))}
const B=(...v)=>shape(box,...v),C=(c,x,y,z,w,h)=>shape(cyl,c,x,y,z,w,h,w)
const gold='#c78a42',wood='#512619',dark='#291a20',stone='#605568',trim='#a28b77',wax='#ffdfa3'
function arc(x,y,z,r,c,w,side=false){
for(let i=0;i<28;i++){let a=Math.PI*(i+.5)/28,u=r*Math.cos(a),v=r*Math.sin(a)
B(c,x+(side?0:u),y+v,z+(side?u:0),side?w:r*.12,w,side?r*.12:w,side?0:a+Math.PI/2,side?-a-Math.PI/2:0)}}
let sparks=[],glows=[]
function halo(x,y,z,s,color){let mat=new T.SpriteMaterial({map:grad,color,transparent:true,blending:T.AdditiveBlending,depthWrite:false});let o=new T.Sprite(mat);o.position.set(x,y,z);o.scale.setScalar(s);scene.add(o);glows.push(o)}
function texture(n,f){let el=document.createElement('canvas');el.width=el.height=n;f(el.getContext('2d'),n);let t=new T.CanvasTexture(el);t.colorSpace=T.SRGBColorSpace;return t}
let grad=texture(128,g=>{let b=g.createRadialGradient(64,64,0,64,64,64);['#ffffff','#ffffff55','#ffffff10','#ffffff00'].forEach((v,i)=>b.addColorStop([0,.12,.48,1][i],v));g.fillStyle=b;g.fillRect(0,0,128,128)})
function candle(x,y,z,h=.45){C(gold,x,y+.05,z,.12,.1);C(wax,x,y+h/2,z,.05,h);shape(ball,'!fff5b0',x,y+h+.09,z,.048,.133,.048);halo(x,y+h+.1,z,1.65,0xff8a26)}
let glass=texture(768,g=>{g.translate(384,384);g.lineWidth=5;g.strokeStyle='#151a34';for(let j=0;j<7;j++){let n=12*(1+Math.floor(j/3));for(let i=0;i<n;i++){let a=2*Math.PI/n;g.rotate(a);g.beginPath();g.moveTo(j*54,0);g.lineTo(j*54+27,-18);g.arc(0,0,(j+1)*54,0,a);g.lineTo(j*54*Math.cos(a),j*54*Math.sin(a));g.closePath();g.fillStyle=['#427ed3','#ffdb93','#bf4e54','#254590','#8ecdf8','#744a9d'][(i%3+j*3)%6];g.fill();g.stroke()}}})
function rose(x,y,z,r,side){let o=new T.Mesh(new T.CircleGeometry(r,64),new T.MeshBasicMaterial({map:glass,side:T.DoubleSide}));o.position.set(x,y,z);if(side)o.rotation.y=Math.PI/2;scene.add(o);halo(x,y,z+.03,r*3,0x4777cc)}
for(let i=-6;i<6;i++)for(let j=-16;j<18;j++)B(Math.abs(i+.5)<1?'#702834':(i+j)%2?'#453d48':'#736976',i+.5,-.06,j+.5,.993,.1,.993)
for(let s of [-1,1]){
B(gold,s*.92,0,1,.034,.02,34);B(stone,s*6.2,6,1,.45,12,35)
for(let z=-15;z<17;z+=4){
let x=s*5.45;C(stone,x,4,z,.39,8);for(let y of [.22,.6,6.6,7,7.8])C(y==7?gold:trim,x,y,z,.54,.22)
arc(x,6.55,z+2,2,trim,.24,true);rose(s*5.95,6.5,z+2,1.3,true)
for(let i=-1;i<=1;i++){B('!426398',s*5.93,4.35,z+2+i*.68,.03,1.65,.55);for(let j=0;j<4;j++)B(gold,s*5.9,3.7+j*.41,z+2+i*.68,.06,.035,.56)}
B(wood,s*5.85,1.4,z+2,.4,2.8,4);B(gold,s*5.8,2.8,z+2,.6,.1,4)
C(gold,s*4.85,1.4,z,.07,2.8);candle(s*4.85,2.8,z,.68)
}
for(let z=-8;z<=10;z+=1.8){let x=s*3;B(wood,x,.52,z,3.25,.16,.63);B(wood,x,.87,z+.29,3.25,.77,.1);B(gold,x,1.27,z+.29,3.31,.045,.15)
for(let a of [-1,1]){let u=x+a*1.6;B(dark,u,.68,z,.14,1.36,.74);shape(ball,wood,u,1.37,z,.16,.18,.16);if(a==-s){candle(u,1.5,z);B(gold,u,1,z,.16,.38,.07)}}}
}
for(let i=0;i<36;i++){let a=(i+.5)*Math.PI/36;B('#343145',5.9*Math.cos(a),8+5.9*Math.sin(a),1,.54,.2,35,a+Math.PI/2)}
for(let z=-15;z<=17;z+=4){arc(0,8,z,5.63,trim,.32);arc(0,8,z,5.44,gold,.065)}
for(let z of [-15.5,17.4])B(stone,0,7,z,12,14,.4)
rose(0,10.95,-15.23,2.24);arc(0,10.95,-15.13,2.35,gold,.13)
B(wood,0,3,-13.75,11,.48,3);B(gold,0,3.27,-12.22,11,.09,.1)
for(let x of [-4,0,4]){arc(x,1,-12.55,1.9,trim,.34);for(let s of [-1,1])C(trim,x+s*1.9,.55,-12.55,.25,1.1)}
for(let x=-5;x<=5;x+=.29)C(wood,x,3.74,-12.36,.065,1)
B(gold,0,4.23,-12.36,10.6,.1,.2)
for(let i=-2;i<=2;i++){let x=i*1.72,h=4.4-Math.abs(i)*.78
B(wood,x,4.3+h/2,-14.85,1.76,h+.65,.56)
for(let j=-4;j<=4;j++){let a=x+j*.17,t=h-Math.abs(j)*.19
C('#e2bd82',a,4.3+t/2,-14.36,.081,t);C(dark,a,4.62,-14.36,.085,.12);C(gold,a,4.3+t,-14.36,.096,.09)}
for(let s of [-1,1])C(gold,x+s*.84,4.25+h/2,-14.3,.085,h+.3)
B(gold,x,4.54+h,-14.5,1.86,.13,.86);shape(ball,gold,x,4.85+h,-14.5,.19,.3,.19)
candle(x,4.3,-12.36)}
B(wood,0,3.84,-13.88,2.6,1.24,.74);for(let j=0;j<36;j++){B(wax,j*.06-1.05,4.49,-13.48,.055,.04,.32);if(j%7!=2&&j%7!=6)B(dark,j*.06-1.02,4.53,-13.56,.03,.05,.17)}
B(wood,0,3.57,-12.96,1.6,.18,.4)
for(let x of [-.68,.68])B(wood,x,3.37,-12.96,.14,.4,.36)
for(let i=0;i<4;i++)B(trim,0,i*.16,15,10-i,.2,6-i*.6)
B(wood,0,5,16.75,7.8,10,.5);B('#742734',0,5,16.38,4,8,.2)
for(let x of [-3.6,-2.5,2.5,3.6]){C(gold,x,5,16,.22,9);for(let y of [1,2,8,9.5])C(trim,x,y,16,.35,.3)}
B(gold,0,5.4,16,.24,5.6,.2);B(gold,0,6.6,16,3.2,.26,.2);B(wax,0,1.23,13.8,4.7,1.16,1.2)
for(let i=-4;i<=4;i++)candle(i*.5,1.84,13.6,.7)
for(let {g,c,ms} of Object.values(groups)){let mat=c[0]=='!'?new T.MeshBasicMaterial({color:'#'+c.slice(1)}):new T.MeshStandardMaterial({color:c,roughness:.63,metalness:c===gold?.38:.04});let m=new T.InstancedMesh(g,mat,ms.length);ms.forEach((v,i)=>m.setMatrixAt(i,v));scene.add(m)}
let dust=new T.BufferGeometry();dust.setAttribute('position',new T.Float32BufferAttribute(Array.from({length:1350},(_,i)=>i%3==1?Math.random()*12:(Math.random()-.5)*(i%3?27:10)),3));let motes=new T.Points(dust,new T.PointsMaterial({color:0xffdfad,size:.021,transparent:true,opacity:.57}));scene.add(motes)
let dest=new V(),yaw=0,pitch=.17,goal=0,tilt=.17,held={},last=0
cam.position.set(-2,2.25,8);dest.copy(cam.position)
function travel(i){let [x,y,z,a,b]=[[0,1.95,6,0,.2],[0,2,4,Math.PI,.17],[0,5.2,-9.6,0,.27],[0,4.98,-12.56,0,-.42]][i];dest.set(x,y,z);goal=a;tilt=b}
let cv=document.querySelector('canvas'),drag;
cv.onpointerdown=e=>{drag=[e.clientX,e.clientY];cv.setPointerCapture(e.pointerId)}
cv.onpointermove=e=>{if(!drag)return;goal+=(drag[0]-e.clientX)*.005;tilt=Math.max(-1.35,Math.min(1.35,tilt+(drag[1]-e.clientY)*.004));drag=[e.clientX,e.clientY]}
cv.onlostpointercapture=()=>drag=null
onkeydown=e=>{held[e.key.toLowerCase()]=1};onkeyup=e=>delete held[e.key.toLowerCase()];onblur=()=>held={}
function move(d,s=0){dest.z=T.MathUtils.clamp(dest.z-d*Math.cos(goal)-s*Math.sin(goal),-12.5,12);dest.x=T.MathUtils.clamp(dest.x-d*Math.sin(goal)+s*Math.cos(goal),-4.9,4.9)}
function resize(){cam.aspect=innerWidth/innerHeight;cam.updateProjectionMatrix();ren?.setSize(innerWidth,innerHeight);ren?.setPixelRatio(Math.min(devicePixelRatio,1.45))}
onresize=resize;resize()
function frame(t){requestAnimationFrame(frame);if(!ren||document.body.classList.contains('paper')||t-last<28)return;let dt=Math.min(.1,(t-last)/1000);last=t
let k=(a,b)=>held[a]||held[b]||0;move((k('w','arrowup')-k('s','arrowdown'))*dt*4,(k('d','arrowright')-k('a','arrowleft'))*dt*4)
let f=1-Math.exp(-dt*4);cam.position.lerp(dest,f);yaw+=(goal-yaw)*f;pitch+=(tilt-pitch)*f;cam.rotation.set(pitch,yaw,0,'YXZ')
glows.forEach((o,i)=>o.material.opacity=.83+.12*Math.sin(t*.009+i*22));motes.position.y=Math.sin(t*.0004)*.42;ren.render(scene,cam)}
requestAnimationFrame(frame)
if(!ren){
const ctx=cv.getContext('2d'),faces=[],pts=[],roses=scene.children.filter(m=>m.isMesh&&!m.isInstancedMesh)
for(let {g,c,ms} of Object.values(groups)){
let geo=g===cyl?new T.CylinderGeometry(1,1,1,7):g===ball?new T.OctahedronGeometry():g,attr=geo.attributes.position,idx=geo.index
for(let m of ms){
let offset=pts.length
for(let j=0;j<attr.count;j++)pts.push(new V().fromBufferAttribute(attr,j).applyMatrix4(m))
for(let j=0;j<(idx?idx.count:attr.count);j+=3){
let [a,b,d]=[j,j+1,j+2].map(n=>offset+(idx?idx.getX(n):n)),v=pts[a],n=new V().subVectors(pts[b],v).cross(new V().subVectors(pts[d],v)).normalize(),mid=v.clone().add(pts[b]).add(pts[d]).divideScalar(3)
let col=parseInt(c.slice(1),16),l=c[0]=='!'?1:.45+.18*n.y+.12*n.x+.1*n.z+.48*Math.exp(-mid.distanceTo(new V(0,6,-13))*.23)+.41*Math.exp(-mid.distanceTo(new V(0,5,15))*.2)
let rgb=[16,8,0].map((s,i)=>Math.min(255,((col>>s)&255)*l+[2,3,10][i])|0)
faces.push([a,b,d,0xff000000|rgb[0]|rgb[1]<<8|rgb[2]<<16])
}}}
let w,h,img,pix,depth,prev='',tick=0
const projected=pts.map(()=>[0,0,0])
function draw(a,b,c,color){
let [x,y,z]=a,[u,v,q]=b,[r,s,t]=c,det=(u-x)*(s-y)-(v-y)*(r-x)
if(det>=0)return
let y0=Math.max(0,Math.ceil(Math.min(y,v,s))),y1=Math.min(h-1,Math.floor(Math.max(y,v,s)))
let dx=((q-z)*(s-y)-(t-z)*(v-y))/det,dy=((t-z)*(u-x)-(q-z)*(r-x))/det
for(let j=y0;j<=y1;j++){
let left=w,right=-1
if(y!=v&&(j-y)*(j-v)<=0){let e=x+(j-y)*(u-x)/(v-y);left=Math.min(left,e);right=Math.max(right,e)}
if(s!=v&&(j-s)*(j-v)<=0){let e=u+(j-v)*(r-u)/(s-v);left=Math.min(left,e);right=Math.max(right,e)}
if(s!=y&&(j-s)*(j-y)<=0){let e=x+(j-y)*(r-x)/(s-y);left=Math.min(left,e);right=Math.max(right,e)}
let i=Math.max(0,Math.ceil(left)),end=Math.min(w-1,Math.floor(right)),val=z+(i-x)*dx+(j-y)*dy
for(let k=j*w+i;i<=end;i++,k++,val+=dx)if(val>depth[k]){depth[k]=val;pix[k]=color}
}}
ren={setPixelRatio(){},setSize(x,y){let scale=Math.min(1,1050/x,780/y);cv.width=w=Math.round(x*scale);cv.height=h=Math.round(y*scale);cv.style.width='100vw';cv.style.height='100vh';img=ctx.createImageData(w,h);pix=new Uint32Array(img.data.buffer);depth=new Float32Array(w*h);prev=''},render(){
let key=[yaw,pitch,...cam.position.toArray(),musicLight.intensity].map(v=>v.toFixed(3)).join('/')
if(key===prev&&performance.now()-tick<180)return;prev=key;tick=performance.now()
cam.updateMatrixWorld();let e=cam.matrixWorldInverse.elements,f=h*.5/Math.tan(cam.fov*Math.PI/360)
function transform(p,o){let {x,y,z}=p;o[0]=x*e[0]+y*e[4]+z*e[8]+e[12];o[1]=x*e[1]+y*e[5]+z*e[9]+e[13];o[2]=-(x*e[2]+y*e[6]+z*e[10]+e[14]);return o}
function proj([x,y,z]){return [w/2+x*f/z,h/2-y*f/z,1/z]}
pix.fill(0xff221511);depth.fill(0)
for(let i=0;i<pts.length;i++)transform(pts[i],projected[i])
for(let [i,j,k,col] of faces){
let a=projected[i],b=projected[j],c=projected[k]
if(a[2]>.06&&b[2]>.06&&c[2]>.06){draw(proj(a),proj(b),proj(c),col);continue}
if(Math.max(a[2],b[2],c[2])<=.06)continue
let poly=[],last=c
for(let p of [a,b,c]){if((last[2]>.06)!=(p[2]>.06)){let t=(.06-last[2])/(p[2]-last[2]);poly.push(proj([last[0]+t*(p[0]-last[0]),last[1]+t*(p[1]-last[1]),.06]))}if(p[2]>.06)poly.push(proj(p));last=p}
for(let l=2;l<poly.length;l++)draw(poly[0],poly[l-1],poly[l],col)
}
ctx.putImageData(img,0,0)
for(let o of [...roses,...glows]){let [x,y,z]=proj(transform(o.position,[]));if(z<=0||x<0||x>=w||y<0||y>=h||depth[(y|0)*w+(x|0)]>z*1.05)continue
if(o.isMesh){let r=o.geometry.parameters.radius*f*z,rx=r*(o.rotation.y?Math.abs(Math.sin(yaw)):Math.abs(Math.cos(yaw)));ctx.drawImage(glass.image,x-rx,y-r,rx*2,r*2)}
else{let r=o.scale.x*f*z*.59,b=ctx.createRadialGradient(x,y,0,x,y,r);b.addColorStop(0,'#'+o.material.color.getHexString()+'bd');b.addColorStop(.24,'#'+o.material.color.getHexString()+'33');b.addColorStop(1,'#ffb04100');ctx.globalCompositeOperation='lighter';ctx.globalAlpha=o.material.opacity;ctx.fillStyle=b;ctx.fillRect(x-r,y-r,2*r,2*r);ctx.globalAlpha=1;ctx.globalCompositeOperation='source-over'}}
}}
resize()
}
