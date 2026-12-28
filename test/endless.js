// Recorridos completos del modo sin fin (1.100 m, con cambios de velocidad) y distancia mínima del gusano.
require('../www/core.js');require('../www/levels.js');const C=CORE,{solve}=require('./solve.js');const seed=+process.argv[2],T=Date.now();
const L=C.endless(seed,ENDLESS,ENDLESS_V);const ms=[];const g=L.grow;const pm=L.marks.push.bind(L.marks);L.marks.push=m=>{ms.push(m);return pm(m);};g(1100);const st=C.step;
C.step(L,C.start(L));L.end=1090;L.ents.push({t:'door',x:1090,y:0,id:99999});const c=1090;(L.bx[c]=L.bx[c]||[]).push(L.ents[L.ents.length-1]);
Object.defineProperty(L,'speed',{get(){return 8.4}});const v=x=>{let r=8.4;for(const m of ms)if(m[0]<=x)r=m[1];return r;};
CORE.step=(L,s)=>st(L,s,v(s.x));
const r=solve(L,0);let worm=-12,min=99,px=3;for(const[x]of r.path){const dt=.025,dx=x-px;worm=Math.max(worm+(dx<=.01?2.3*dt:dx-1.2*dt),x-11);min=Math.min(min,x-worm);px=x;}
const w=r.wins.map(q=>q.ms).sort((a,b)=>a-b);console.log('semilla',seed,r.ok?'llega':'CAE en '+r.at+' x'+r.x.toFixed(0),'pulsaciones',w.length,'mín',w[0]+'ms','gusano a',min.toFixed(1),((Date.now()-T)/1000).toFixed(0)+'s');
