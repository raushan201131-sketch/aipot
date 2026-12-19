
(function(){
var reduce=matchMedia('(prefers-reduced-motion:reduce)').matches;
var renderer;
try{renderer=new THREE.WebGLRenderer({antialias:true,alpha:true});}catch(e){document.getElementById('nogl').style.display='block';return;}
renderer.setPixelRatio(Math.min(devicePixelRatio,2));
document.body.prepend(renderer.domElement);
var scene=new THREE.Scene();scene.fog=new THREE.FogExp2(0x101116,.022);
var cam=new THREE.PerspectiveCamera(55,1,.1,200);cam.position.z=9;
var ACC=0x9b8cff,STEP=14,N=6;
scene.add(new THREE.AmbientLight(0x8877ff,.5));
var key=new THREE.PointLight(0xb7acff,2.2,60);scene.add(key);

var pot=new THREE.Group();scene.add(pot);
var cv=document.createElement('canvas');cv.width=cv.height=64;var cx=cv.getContext('2d'),gr=cx.createRadialGradient(32,32,0,32,32,32);gr.addColorStop(0,'rgba(255,255,255,1)');gr.addColorStop(.35,'rgba(255,255,255,.5)');gr.addColorStop(1,'rgba(255,255,255,0)');cx.fillStyle=gr;cx.fillRect(0,0,64,64);var sprite=new THREE.CanvasTexture(cv);
var NN=170,nodes=[],lp=[],edges=[];
for(var n=0;n<NN;n++){var yy=1-n/(NN-1)*2,rr=Math.sqrt(1-yy*yy),th=n*2.39996,R=2.6*(.85+Math.random()*.3);nodes.push(new THREE.Vector3(Math.cos(th)*rr*R,yy*R,Math.sin(th)*rr*R));}
for(var a=0;a<NN;a++)for(var b=a+1;b<NN;b++)if(nodes[a].distanceTo(nodes[b])<1.15){lp.push(nodes[a].x,nodes[a].y,nodes[a].z,nodes[b].x,nodes[b].y,nodes[b].z);edges.push([a,b]);}
var lg=new THREE.BufferGeometry();lg.setAttribute('position',new THREE.BufferAttribute(new Float32Array(lp),3));
var shell=new THREE.LineSegments(lg,new THREE.LineBasicMaterial({color:ACC,transparent:true,opacity:.35,blending:THREE.AdditiveBlending,depthWrite:false}));
var nodePts=new THREE.Points(new THREE.BufferGeometry().setFromPoints(nodes),new THREE.PointsMaterial({color:0xd9d3ff,size:.2,map:sprite,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
var halo=new THREE.Sprite(new THREE.SpriteMaterial({map:sprite,color:ACC,transparent:true,opacity:.5,depthWrite:false,blending:THREE.AdditiveBlending}));
var core=new THREE.Sprite(new THREE.SpriteMaterial({map:sprite,color:0xe6e1ff,transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending}));
var PP=40,pp3=new Float32Array(PP*3),pe=[],pt=[],psp=[];
for(var q=0;q<PP;q++){pe.push(Math.floor(Math.random()*edges.length));pt.push(Math.random());psp.push(.5+Math.random());}
var ppg=new THREE.BufferGeometry();ppg.setAttribute('position',new THREE.BufferAttribute(pp3,3));
var pp=new THREE.Points(ppg,new THREE.PointsMaterial({color:0xffffff,size:.34,map:sprite,transparent:true,depthWrite:false,blending:THREE.AdditiveBlending}));
function pulses(d){for(var q=0;q<PP;q++){pt[q]+=psp[q]*d;if(pt[q]>1){pt[q]=0;pe[q]=Math.floor(Math.random()*edges.length);}var e=edges[pe[q]],A=nodes[e[0]],B=nodes[e[1]],u=pt[q];pp3[q*3]=A.x+(B.x-A.x)*u;pp3[q*3+1]=A.y+(B.y-A.y)*u;pp3[q*3+2]=A.z+(B.z-A.z)*u;}ppg.attributes.position.needsUpdate=true;}
pulses(0);
pot.add(shell,nodePts,pp,halo,core);
function net(c,Rr,thr,col,op){var nd=[],l=[];for(var n=0;n<c;n++){var yy=1-n/(c-1)*2,rr=Math.sqrt(1-yy*yy),th=n*2.39996;nd.push(new THREE.Vector3(Math.cos(th)*rr*Rr,yy*Rr,Math.sin(th)*rr*Rr));}
for(var a=0;a<c;a++)for(var b=a+1;b<c;b++)if(nd[a].distanceTo(nd[b])<thr)l.push(nd[a].x,nd[a].y,nd[a].z,nd[b].x,nd[b].y,nd[b].z);
var g=new THREE.BufferGeometry();g.setAttribute('position',new THREE.BufferAttribute(new Float32Array(l),3));var G=new THREE.Group();
G.add(new THREE.LineSegments(g,new THREE.LineBasicMaterial({color:col,transparent:true,opacity:op,blending:THREE.AdditiveBlending,depthWrite:false})),new THREE.Points(new THREE.BufferGeometry().setFromPoints(nd),new THREE.PointsMaterial({color:col,size:.16,map:sprite,transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending})));return G;}
var inner1=net(70,1.7,1.0,0x7cc8ff,.35),inner2=net(30,.9,.8,0xff8fd0,.4);pot.add(inner1,inner2);

var C=2400,pos=new Float32Array(C*3),spd=new Float32Array(C);
function seed(i,fresh){var a=Math.random()*6.283,r=Math.random()*2.5;pos[i*3]=Math.cos(a)*r;pos[i*3+1]=fresh?-3:Math.random()*14-4;pos[i*3+2]=Math.sin(a)*r;spd[i]=.4+Math.random()*1.2;}
for(var i=0;i<C;i++)seed(i,false);
var pg=new THREE.BufferGeometry();pg.setAttribute('position',new THREE.BufferAttribute(pos,3));
var pts=new THREE.Points(pg,new THREE.PointsMaterial({color:0xd6d0ff,size:.16,map:sprite,transparent:true,opacity:.9,depthWrite:false,blending:THREE.AdditiveBlending}));
scene.add(pts);

var D=900,dp=new Float32Array(D*3);
for(i=0;i<D;i++){dp[i*3]=(Math.random()-.5)*40;dp[i*3+1]=(Math.random()-.5)*24;dp[i*3+2]=-Math.random()*(STEP*N+20)+10;}
var dg=new THREE.BufferGeometry();dg.setAttribute('position',new THREE.BufferAttribute(dp,3));
scene.add(new THREE.Points(dg,new THREE.PointsMaterial({color:0x8b7fe8,size:.14,map:sprite,transparent:true,opacity:.8,depthWrite:false,blending:THREE.AdditiveBlending})));

var geos=[new THREE.TorusKnotGeometry(1.2,.38,160,24),new THREE.OctahedronGeometry(1.7),new THREE.IcosahedronGeometry(1.6,1),new THREE.TorusGeometry(1.3,.45,24,80)];
var mats=[0x9b8cff,0x7cc8ff,0xff8fd0,0x8affc1].map(function(c){return new THREE.MeshStandardMaterial({color:c,metalness:.85,roughness:.22,emissive:c,emissiveIntensity:.18});});
var prods=geos.map(function(g,k){var m=new THREE.Mesh(g,mats[k]);m.add(new THREE.Mesh(g,new THREE.MeshBasicMaterial({color:mats[k].color,wireframe:true,transparent:true,opacity:.15})));m.scale.setScalar(1.12);scene.add(m);return m;});

var ring=new THREE.Mesh(new THREE.TorusGeometry(4,.04,8,200),new THREE.MeshBasicMaterial({color:ACC}));
var ring2=new THREE.Mesh(new THREE.TorusGeometry(3.2,.025,8,200),new THREE.MeshBasicMaterial({color:0x7cc8ff,transparent:true,opacity:.7}));ring2.position.z=-STEP*(N-1)-6;scene.add(ring2);
ring.position.z=-STEP*(N-1)-6;scene.add(ring);

var bgM=new THREE.ShaderMaterial({depthTest:false,depthWrite:false,uniforms:{uT:{value:0},uP:{value:0},uA:{value:1}},
vertexShader:'varying vec2 vUv;void main(){vUv=uv;gl_Position=vec4(position.xy,.999,1.);}',
fragmentShader:'uniform float uT,uP,uA;varying vec2 vUv;float h(vec2 p){return fract(sin(dot(p,vec2(127.1,311.7)))*43758.5453);}float n(vec2 p){vec2 i=floor(p),f=fract(p);f=f*f*(3.-2.*f);return mix(mix(h(i),h(i+vec2(1,0)),f.x),mix(h(i+vec2(0,1)),h(i+vec2(1,1)),f.x),f.y);}float fbm(vec2 p){float v=0.,a=.5;for(int i=0;i<5;i++){v+=a*n(p);p=p*2.02+vec2(1.7,9.2);a*=.5;}return v;}void main(){vec2 uv=vUv;vec2 p=(uv-.5)*vec2(uA,1.)*2.2;float t=uT*.05;vec2 q=vec2(fbm(p+t),fbm(p+vec2(5.2,1.3)-t));float f=fbm(p+2.*q+vec2(0.,uP*3.));vec3 c1=vec3(.36,.30,.85),c2=vec3(.15,.55,.9),c3=vec3(.9,.3,.65);vec3 col=mix(c1,c2,smoothstep(0.,1.,q.x));col=mix(col,c3,smoothstep(.5,1.,q.y)*(.3+.7*uP));float inten=smoothstep(.35,.95,f)*.5;float v=1.-smoothstep(.3,1.2,length(uv-.5)*1.4);gl_FragColor=vec4(vec3(.063,.067,.086)+col*inten*(.35+.65*v),1.);}'});
var bgQ=new THREE.Mesh(new THREE.PlaneGeometry(2,2),bgM);bgQ.frustumCulled=false;bgQ.renderOrder=-10;scene.add(bgQ);
var W,H,narrow;
function size(){W=innerWidth;H=innerHeight;narrow=W<700;renderer.setSize(W,H);cam.aspect=W/H;bgM.uniforms.uA.value=W/H;cam.updateProjectionMatrix();}
addEventListener('resize',size);size();

var prog=0,target=0,mx=0,my=0,tx=0,ty=0;
var bar=document.getElementById('bar'),ct=document.getElementById('contact');
function onScroll(){var m=ct.offsetTop;target=m>0?Math.min(1,scrollY/m):0;var mm=document.documentElement.scrollHeight-innerHeight;bar.style.transform='scaleX('+(mm>0?scrollY/mm:0)+')';}
addEventListener('scroll',onScroll,{passive:true});onScroll();
addEventListener('pointermove',function(e){tx=e.clientX/W-.5;ty=e.clientY/H-.5;});

var dY=0,dX=0,vY=0,vX=0,drag=false,lx=0,ly=0,hero=document.querySelector('.hero');
hero.addEventListener('pointerdown',function(e){drag=true;lx=e.clientX;ly=e.clientY;});
addEventListener('pointermove',function(e){if(!drag)return;var ddx=e.clientX-lx,ddy=e.clientY-ly;lx=e.clientX;ly=e.clientY;vY=ddx*.006;vX=ddy*.006;dY+=vY;dX=Math.max(-1.2,Math.min(1.2,dX+vX));});
addEventListener('pointerup',function(){drag=false;});addEventListener('pointercancel',function(){drag=false;});
var clock=new THREE.Clock();
function frame(){
  var t=clock.getElapsedTime(),dt=Math.min(clock.getDelta(),.05)||.016;
  var k=reduce?1:.06;prog+=(target-prog)*k;mx+=(tx-mx)*.05;my+=(ty-my)*.05;
  var z=9-prog*(STEP*(N-1)+9);
  cam.position.set(mx*1.5,-my*1+Math.sin(prog*6.283)*.6,z);
  cam.lookAt(mx*.6,0,z-10);
  key.position.set(cam.position.x+2,3,z-3);
  var s=reduce?0:t;bgM.uniforms.uT.value=s;bgM.uniforms.uP.value=prog;
  if(!drag){dY+=vY;dX=Math.max(-1.2,Math.min(1.2,dX+vX));vY*=.95;vX*=.95;}
  pot.rotation.y=s*.12+mx*1.2+dY;pot.rotation.x=s*.05+my*.8+dX;var ft=Math.min(1,prog*8);pot.position.set((narrow?0:3.2)*(1-ft),(narrow?2.5:0)*(1-ft),0);pot.scale.setScalar((narrow?.62:1)+ft*(narrow?.5:.2));inner1.rotation.y=-s*.25;inner1.rotation.x=s*.1;inner2.rotation.y=s*.45;inner2.rotation.z=s*.2;pts.position.copy(pot.position);if(!reduce)pulses(.016);
  var pulse=1+Math.sin(s*1.6)*.06;core.scale.setScalar(2.2*pulse);halo.scale.setScalar(7.5*pulse);
  var fade=Math.max(0,1-prog*4);pot.visible=pts.visible=fade>0.01;
  halo.material.opacity=.5*fade;core.material.opacity=.9*fade;shell.material.opacity=.4*fade;nodePts.material.opacity=fade;pp.material.opacity=fade;pts.material.opacity=.45*fade;[inner1,inner2].forEach(function(g,j){g.children[0].material.opacity=(j?.4:.35)*fade;g.children[1].material.opacity=.9*fade;});
  var p=pg.attributes.position.array;
  if(!reduce)for(var i=0;i<C;i++){p[i*3+1]+=spd[i]*.016;var y=p[i*3+1];var sc=1-Math.max(0,y)*.04;p[i*3]*=1-.0006;p[i*3+2]*=1-.0006;if(y>10)seed(i,true);}
  pg.attributes.position.needsUpdate=true;
  prods.forEach(function(m,i){
    var side=i%2===0?1:-1,zz=-STEP*(i+1)-7;
    var x=narrow?0:side*3.4,y=narrow?1.6:0;
    m.position.set(x+Math.sin(s*.7+i)*.2,y+Math.sin(s*.9+i*2)*.25,zz);
    m.rotation.x=s*.3+i;m.rotation.y=s*.45;
  });
  ring.rotation.z=s*.2;ring.rotation.x=Math.sin(s*.3)*.3;ring2.rotation.z=-s*.3;ring2.rotation.y=Math.sin(s*.4)*.5;
  renderer.render(scene,cam);
  requestAnimationFrame(frame);
}
frame();
})();

(function(){var R={'Explain AI in simple words':'AI is software that learns patterns from lots of examples, so it can answer questions, write, see and talk, like a very fast helper.','Write a Python hello world':'print("Hello, world!")\n\nSave it as hello.py and run: python hello.py','Mujhe ek business idea do':'Ek idea: college students ke liye AI study planner. Exam date aur subjects daalo, wo roz ka plan bana de. Pehle 10 students par test karo.'};
var box=document.getElementById('msgs'),busy=false;
function add(c,t){var d=document.createElement('div');d.className='m '+c;d.textContent=t;box.appendChild(d);box.scrollTop=box.scrollHeight;return d;}
document.querySelector('.chips').addEventListener('click',function(e){var q=e.target.textContent;if(e.target.tagName!=='BUTTON'||busy)return;busy=true;add('u',q);var b=add('b','…'),a=R[q],i=0;setTimeout(function(){b.textContent='';var iv=setInterval(function(){i+=2;b.textContent=a.slice(0,i);box.scrollTop=box.scrollHeight;if(i>=a.length){clearInterval(iv);busy=false;}},22);},600);});
var io=new IntersectionObserver(function(es){es.forEach(function(e){if(!e.isIntersecting)return;io.unobserve(e.target);var el=e.target,n=+el.dataset.n,i=0,iv=setInterval(function(){i++;el.textContent=i;if(i>=n)clearInterval(iv);},280);});},{threshold:.5});
document.querySelectorAll('[data-n]').forEach(function(el){io.observe(el);});})();
