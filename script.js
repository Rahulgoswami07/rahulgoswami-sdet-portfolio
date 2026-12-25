const root=document.documentElement, menu=document.querySelector('#menu'), nav=document.querySelector('nav');
try{root.className=localStorage.getItem('theme')||''}catch{}
document.querySelector('#theme').onclick=()=>{
 root.classList.toggle('light');
 try{localStorage.setItem('theme',root.className)}catch{}
 draw(phase)
};
function expand(open){
 nav.classList.toggle('open',open);
 menu.setAttribute('aria-expanded',open);
 menu.textContent=open?'×':'☰'
}
menu.onclick=()=>expand(!nav.classList.contains('open'));
document.addEventListener('click',e=>{if(!menu.contains(e.target))expand(false)});
document.addEventListener('keydown',e=>{if(e.key==='Escape')expand(false)});
const sections=[...document.querySelectorAll('section')];
function highlight(){
 document.querySelector(".top").hidden=scrollY<240;
 let current=sections.filter(s=>s.getBoundingClientRect().top<innerHeight*.35).pop();
 if(innerHeight+scrollY>=root.scrollHeight-2)current=sections.at(-1);
 for(const link of nav.children){
 if(link.hash==='#'+current?.id)link.setAttribute('aria-current','location');
 else link.removeAttribute('aria-current')
 }
}
addEventListener("scroll",highlight);addEventListener("resize",highlight);highlight();
// Sample a twisted toroidal surface in strands, shading each sample by depth.
const canvas=document.querySelector('canvas'),ctx=canvas.getContext('2d'),{cos,sin,PI}=Math;
let phase=0,last=0;
function draw(t){
 ctx.clearRect(0,0,1200,1200);
 const light=root.classList.contains('light');
 ctx.globalCompositeOperation=light?'source-over':'lighter';
 let seed=37;
 const rand=()=> (seed=seed*16807%2147483647)/2147483647;
 for(let i=0;i<1100;i++){
 let x=rand()*1200,y=rand()*1200,r=rand()**5*3+.7;
 ctx.fillStyle='rgba(88,150,255,'+rand()*.75+')';
 ctx.fillRect(x,y,r,r)
 }
 for(let i=0;i<440;i++){
 const u=i*2*PI/440,a=3*u+t,h=222+34*sin(u-.7);
 ctx.fillStyle='hsl('+h+',100%,'+(light?43:64)+'%)';
 for(let j=0;j<110;j++){
 const v=j*2*PI/110+u*1.5+t*.2;
 const radius=335+65*cos(a)+134*cos(v);
 const x=radius*cos(u), y=radius*sin(u),z=165*sin(a)+134*sin(v);
 const X=600+.88*x+.475*(.72*y-.694*z),Y=600-.475*x+.88*(.72*y-.694*z);
 const d=(.694*y+.72*z+500)/1000;
 ctx.globalAlpha=Math.max(.1,Math.min(1,.15+.65*d));
 const r=1.2+2.1*d;
 ctx.fillRect(X,Y,r,r)
 }
 }
 ctx.globalAlpha=1
}
draw(0);
function animate(now){
 if(now-last>65 && canvas.getBoundingClientRect().bottom>0){
 phase+=Math.min(now-last,100)*.00023;last=now;draw(phase)
 }
 requestAnimationFrame(animate)
}
if(!matchMedia('(prefers-reduced-motion: reduce)').matches)requestAnimationFrame(animate);
