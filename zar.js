/* 12 yüzlü bahçe zarı: piksel çizim ve dönüş */
const AY=['Ocak','Şubat','Mart','Nisan','Mayıs','Haziran','Temmuz','Ağustos','Eylül','Ekim','Kasım','Aralık'];
const BG=['#cfe0ee','#f3cfd6','#d7e8c4','#f8d5df','#dfd3f0','#fbe7a8','#ffd9a0','#f9c7b4','#ead9b5','#f2c79c','#d8cdd6','#c5dccf'];
const MAIN=['#6f9fc8','#c9506a','#6fa35a','#dd7f9c','#9a7fc7','#d99a2b','#e0783c','#d65546','#a9803f','#c8622b','#80607a','#3f7f65'];
const SEA=[0,0,1,1,1,2,2,2,3,3,3,0];
const GRASS=['#eef4f8','#a8cc6c','#9cc65e','#c3b45c'],GRASSD=['#b9cddd','#6f9e58','#5f9650','#94803e'];
const TREE=[['#f4f8fb','#cfdfea','#a3bccf'],['#ffc4cd','#f59bb0','#d96f8c'],['#a5d468','#74b04f','#4c8646'],['#f5b04c','#e0813a','#b45530']];
const FX=['kar','kar','yagmur','yaprak','yaprak','isik','isik','isik','yaprak','yaprak','yagmur','kar'];
const FXC=['#ffffff','#ffffff','#6f9fc8','#ee8fa9','#b295dd','#fff3b0','#fff3b0','#fff3b0','#d9883a','#b9532b','#6d7fa8','#ffffff'];
const OUT='#33233b',W=284,H=308,CX=142,CY=166,R=140,D=.7947*R;
const still=matchMedia('(prefers-reduced-motion: reduce)').matches;
const rgb=h=>h.length==4?[1,2,3].map(i=>parseInt(h[i]+h[i],16)):[1,3,5].map(i=>parseInt(h.slice(i,i+2),16)),C={};
const col=h=>C[h]||(C[h]=rgb(h));
const mix=(a,b,t)=>a.map((v,i)=>v+(b[i]-v)*t);
const hash=(a,b)=>{const s=Math.sin(a*127.1+b*311.7)*43758.5453;return s-Math.floor(s)};

/* küçük piksel tuvali */
class G{constructor(w,h){this.w=w;this.h=h;this.d=Array(w*h).fill(null)}
 p(x,y,c){x=Math.round(x);y=Math.round(y);if(x>=0&&y>=0&&x<this.w&&y<this.h)this.d[y*this.w+x]=c;return this}
 g(x,y){return x>=0&&y>=0&&x<this.w&&y<this.h?this.d[y*this.w+x]:null}
 r(x,y,w,h,c){for(let j=0;j<h;j++)for(let i=0;i<w;i++)this.p(x+i,y+j,c);return this}
 e(cx,cy,a,b,c){for(let y=Math.floor(cy-b);y<=cy+b;y++)for(let x=Math.floor(cx-a);x<=cx+a;x++)if(((x-cx)/a)**2+((y-cy)/b)**2<=1)this.p(x,y,c);return this}
 a(x,y,rows,pal){rows.forEach((s,j)=>[...s].forEach((k,i)=>pal[k]&&this.p(x+i,y+j,pal[k])));return this}
 o(c=OUT){const s=this.d.slice(),q=(x,y)=>x>=0&&y>=0&&x<this.w&&y<this.h&&s[y*this.w+x];for(let y=0;y<this.h;y++)for(let x=0;x<this.w;x++)if(!q(x,y)&&(q(x-1,y)||q(x+1,y)||q(x,y-1)||q(x,y+1)))this.p(x,y,c);return this}
 b(g,x,y){for(let j=0;j<g.h;j++)for(let i=0;i<g.w;i++){const c=g.d[j*g.w+i];if(c)this.p(x+i,y+j,c)}return this}}

/* 5x7 yazı */
const F={O:'01110 10001 10001 10001 10001 10001 01110',C:'01111 10000 10000 10000 10000 10000 01111',A:'01110 10001 10001 11111 10001 10001 10001',K:'10001 10010 10100 11000 10100 10010 10001',S:'01111 10000 10000 01110 00001 00001 11110',U:'10001 10001 10001 10001 10001 10001 01110',B:'11110 10001 10001 11110 10001 10001 11110',T:'11111 00100 00100 00100 00100 00100 00100',M:'10001 11011 10101 10101 10001 10001 10001',R:'11110 10001 10001 11110 10100 10010 10001',N:'10001 11001 10101 10011 10001 10001 10001',I:'111 010 010 010 010 010 111',Y:'10001 10001 01010 00100 00100 00100 00100',H:'10001 10001 10001 11111 10001 10001 10001',Z:'11111 00001 00010 00100 01000 10000 11111',E:'11111 10000 10000 11110 10000 10000 11111',G:'01111 10000 10000 10011 10001 10001 01111',L:'10000 10000 10000 10000 10000 10000 11111'};
const BASE={'Ş':'S','İ':'I','Ğ':'G','Ü':'U'};
function word(s,c){const L=[...s.toLocaleUpperCase('tr')],ws=L.map(k=>F[BASE[k]||k].indexOf(' '));const g=new G(ws.reduce((a,b)=>a+b+1,-1),12);let x=0;
 L.forEach((k,n)=>{F[BASE[k]||k].split(' ').forEach((r,j)=>[...r].forEach((v,i)=>v=='1'&&g.p(x+i,j+2,c)));
  if(k=='İ')g.p(x+1,0,c);if(k=='Ü'){g.p(x+1,0,c);g.p(x+3,0,c)}if(k=='Ğ'){g.p(x+1,0,c);g.p(x+3,0,c);g.p(x+2,1,c)}if(k=='Ş'){g.p(x+2,9,c);g.p(x+1,10,c);g.p(x+2,10,c)}x+=ws[n]+1});return g}

/* 12 ayın sembolü, 24x24 */
const SYM=[
g=>{g.e(12,16.5,6,5.5,'#fff').e(12,8,4.4,4.2,'#fff').r(15,14,3,6,'#d3e0ec').r(8,11,9,2,'#d65546').r(15,12,2,5,'#b23c40').r(8,3,9,2,'#4a4a6a').r(10,0,5,4,'#4a4a6a');g.p(10,7,OUT);g.p(14,7,OUT);g.r(12,9,3,1,'#f0923a')},
g=>{g.a(3,4,['...xxxx...xxxx...','..xoooxx.xxxxxx..','.xoooxxxxxxxxxxx.','xxooxxxxxxxxxxxxx','xxoxxxxxxxxxxxxxd','xxxxxxxxxxxxxxxxd','.xxxxxxxxxxxxxxd.','..xxxxxxxxxxxxd..','...xxxxxxxxxxd...','....xxxxxxxxd....','.....xxxxxxd.....','......xxxxd......','.......xxd.......','........d........'],{x:'#e2536d',o:'#ff9fae',d:'#b23a56'})},
g=>{g.r(11,9,2,12,'#5c9148').e(6.5,8,4.5,3,'#8cc65c').e(17,6,4.5,3.2,'#a5d86c').r(9,10,3,1,'#8cc65c').r(5,8,4,1,'#5c9148').r(15,6,4,1,'#74b04f').e(12,21,6,1.8,'#8a5a3c')},
g=>{for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*.4;g.e(12+6*Math.cos(a),12+6*Math.sin(a),3.9,3.9,i%2?'#ffb3c4':'#ffc8d4')}g.e(12,12,2.4,2.4,'#f7d060');g.p(12,12,'#d98a2b')},
g=>{g.r(11,12,2,10,'#4f8a4a').e(7.5,18,2,4,'#6fae58').e(16.5,17.5,2,4,'#6fae58').e(12,7.5,5,5.5,'#e5484f').r(7,2,2,4,'#e5484f').r(11,1,2,4,'#ff7d78').r(15,2,2,4,'#b9313f').r(15,6,2,5,'#b9313f')},
g=>{for(let i=0;i<8;i++){const a=i*Math.PI/4;g.e(12+7*Math.cos(a),12+7*Math.sin(a),2.8,2.8,i%2?'#e6e2ee':'#fff')}g.e(12,12,4,4,'#fff').e(12,12,3.3,3.3,'#f6c343').r(12,13,2,2,'#d9952b')},
g=>{for(let i=0;i<8;i++){const a=i*Math.PI/4;for(let k=8;k<11;k++)g.r(Math.round(12+k*Math.cos(a))-(i%4==0?0:1),Math.round(12+k*Math.sin(a))-(i%4==0?1:0),2,2,'#f6b53a')}g.e(12,12,5.6,5.6,'#ffd85c').e(10.5,10.5,2.5,2.5,'#fff0a8')},
g=>{for(let y=0;y<12;y++)for(let x=-11;x<=11;x++){const d=Math.hypot(x,y);if(d<=11)g.p(12+x,6+y,d>9.6?'#4f8a4a':d>8.3?'#e9f3c8':'#ee5a5a')}[[8,8],[12,9],[16,8],[10,12],[14,12]].forEach(([x,y])=>g.r(x,y,1,2,OUT))},
g=>{g.a(3,2,['........x........','.......xxx.......','.......xvx.......','.x....xxvxd...x..','.xx...xxvxd..xx..','xxxx.xxxvxxdxxxx.','.xvxxxxxvxxxxvxx.','..xvxxxxvxxxvxd..','...xvxxxvxxvxd...','.xxxxvxxvxvxxxxx.','xxxxxxvxvvxxxxxxx','..xxxxxvvxxxxxd..','....xxxxvxxxd....','......xxvxd......','........v........','........v........','........vv.......'],{x:'#e58a3a',d:'#bf5f2c',v:'#8a4527'})},
g=>{g.e(6.5,14,4.5,6.5,'#dd7129').e(17.5,14,4.5,6.5,'#c25a24').e(12,14,5,7,'#f08c38').e(10.5,12,1.4,4,'#ffb063').r(11,3,3,5,'#5f8a42').r(13,3,4,2,'#7aa850')},
g=>{g.r(9,11,6,10,'#f3e2c8').r(13,12,2,9,'#d3b795').e(12,8.5,9,7,'#d9484c');for(let y=12;y<17;y++)for(let x=0;x<24;x++)if(g.g(x,y)=='#d9484c')g.p(x,y,null);g.r(9,12,6,3,'#f3e2c8').r(4,11,17,1,'#a93243').e(8,6,2,1.6,'#fff').e(15.5,5,1.8,1.6,'#fff').e(17,9,1.4,1.2,'#fff').e(11.5,9.4,1.3,1.1,'#fff')},
g=>{g.r(11,19,3,4,'#7a4a34');[[4,4],[8,6],[12,8]].forEach(([y,w])=>{for(let j=0;j<8;j++){const a=Math.round(w*j/7);g.r(12-a,y+j,2*a+1,1,j>5?'#2f6b54':'#4c9a70');g.p(12-a+1,y+j,'#7cc08f')}});g.r(12,1,1,5,'#ffd85c').r(10,3,5,1,'#ffd85c').p(9,14,'#e5484f');g.p(14,10,'#ffd85c');g.p(15,17,'#e5484f');g.p(11,17,'#ffd85c')}
].map(f=>{const g=new G(24,24);f(g);return g.o()});

/* yüz damgaları: koordinatlar yüz merkezine göre */
const face=(m,ink,sy=-26,ty=9)=>{const g=new G(96,96),w=word(AY[m],ink);g.b(SYM[m],36,48+sy);g.b(w,48-Math.floor(w.w/2),48+ty);return g};
const S1=AY.map((_,m)=>{const g=new G(96,96),w=word(AY[m],OUT);g.r(25,25,47,42,OUT).r(26,26,45,40,'#a8683c').r(26,26,45,1,'#cf9460').r(27,27,43,38,'#f1dcb4');return g.b(SYM[m],36,27).b(w,48-Math.floor(w.w/2),52)});

/* bahçe */
const girl0=new G(16,25).a(1,1,['....HHHHHH....','...HHhHHhHH...','..HHHhHHHHHH..','..HHSSSSSSHH..','.HhSSSSSSSShH.','.HHSESSSSESHH.','.HhSESSSSESHh.','.HHPSSMMSSPHH.','..HHSSSSSSHH..','.HhHHKKKKHHhH.','.HHLLWWWWLLHH.','.HhLLLLLLLlhH.','..HSLLLLLlSH..','...SLLLLLlS...','..SLLLLLLLlS..','..LLLLLLLLll..','..LLLLLLLlll..','....SS..SS....','....SS..SS....','....VV..VV....','...VVV..VVV...'],{H:'#5d4037',h:'#87604e',S:'#ffdcc4',E:OUT,P:'#ffa9ae',M:'#d2696b',K:OUT,W:'#fff',L:'#c9b5e6',l:'#a792cc',V:'#6a5a8c'}),girl=new G(16,25).b(girl0,0,0).o();
const boy0=new G(16,25).a(1,1,['....BBBBBB....','...BBBbBBBB...','..BBbbBBBBBB..','..BBBBBBBBBB..','..BBSSBSSSBB..','..BSSSSSSSSB..','..SSESSSSESS..','..SSESSSSESS..','...PSSMMSSP...','....SSSSSS....','.....SSSS.....','...NNNNNNNN...','..NNNNNNNNnN..','..NNNNNNNNnN..','..NNNNNNNNnN..','..SSNNNNNnSS..','....TTTTTT....','....TTTTTT....','....TT..TT....','....TT..TT....','...ZZZ..ZZZ...'],{B:'#2e2a36',b:'#4d4757',S:'#ffdcc4',E:OUT,P:'#ffa9ae',M:'#c98274',N:'#3d4f7c',n:'#2f3c62',T:'#2c2735',Z:'#6b4034'}),boy=new G(16,25).b(boy0,0,0).o();
const trees=TREE.map(([a,b,c])=>{const g=new G(36,46);g.r(16,26,5,18,'#7a4a34').r(19,26,2,18,'#5c3529').r(14,42,9,2,'#7a4a34');[[10,20],[26,20],[18,23]].forEach(([x,y])=>g.e(x,y,8,7,c));[[9,16],[27,16],[18,17],[13,9],[23,9]].forEach(([x,y])=>g.e(x,y,7.5,6.5,b));[[8,13],[24,13],[15,6],[17,15],[23,6]].forEach(([x,y])=>g.e(x,y,4,2.6,a));return g.o()});
const dead=(()=>{const g=new G(11,12);g.r(4,4,1,7,'#b39458').r(5,3,2,1,'#b39458').r(7,4,2,3,'#a9826e').r(6,5,1,2,'#c9a68e').p(3,8,'#8a7048').p(8,7,'#6b4f48');return g.o()})();

/* zar geometrisi */
const f=(1+Math.sqrt(5))/2,dot=(a,b)=>a[0]*b[0]+a[1]*b[1]+a[2]*b[2],cross=(a,b)=>[a[1]*b[2]-a[2]*b[1],a[2]*b[0]-a[0]*b[2],a[0]*b[1]-a[1]*b[0]],norm=a=>{const l=Math.hypot(...a);return a.map(v=>v/l)};
const raw=[];for(const a of[1,-1])for(const b of[f,-f])raw.push(norm([0,a,b]),norm([a,b,0]),norm([b,0,a]));
const adj=(a,b)=>Math.abs(dot(a,b)-.4472)<.01;
let N;(function go(p){if(N)return;if(p.length==12){if(adj(p[11],p[0]))N=p;return}for(const n of raw)if(!p.includes(n)&&adj(n,p[p.length-1]))go([...p,n])})([raw[0]]);
const near=N.map(n=>N.map((_,j)=>j).filter(j=>adj(n,N[j])));
/* üst kenar: bir önceki ay komşusuna göre seçilir */
const Q=N.map((n,i)=>{const k=N[near[i][(i*2)%5]],u=norm(k.map((v,j)=>v-n[j]*dot(n,k)));return[cross(u,n),u,n]});
const mul=(q,v)=>[dot(q[0],v),dot(q[1],v),dot(q[2],v)];
const topOf=q=>N.reduce((b,n,i)=>{const v=mul(q,n);return v[1]>.85&&v[2]>.3?i:b},0);
/* Yüz düzgün beşgen: yazı beş yönden herhangi birinde durabilir. YON[i] o an seçili yön.
   Zar, yazıyı düzeltmek için dönmez; yazı, yüz öne geldiğinde düz duracak yöne geçer. */
const YQ=Q.map(([,u,n])=>[0,1,2,3,4].map(k=>{const a=k*Math.PI*.4,s=cross(u,n),w=norm(u.map((v,j)=>v*Math.cos(a)+s[j]*Math.sin(a)));return[cross(w,n),w,n]})),YON=N.map(()=>0),GEC=N.map(()=>null),dur=m=>YQ[m][YON[m]];
/* yüz en kısa yoldan öne gelse yazısı kaç radyan yatık olurdu */
const yatik=(q,i,k)=>{const n=mul(q,N[i]),v=mul(q,YQ[i][k][1]),c=v[2]/(1+n[2]);return Math.atan2(v[0]-n[0]*c,v[1]-n[1]*c)};
/* q bakışına göre yönleri seç; görünen yüz GECIS ms içinde yumuşakça değişir. sabit: dokunulmayacak yüz */
const GECIS=170;
function yonSec(q,now,sabit=-1,pay=.77){for(let i=0;i<12;i++){if(i==sabit||GEC[i])continue;const z=mul(q,N[i])[2];if(z<-.6)continue;const gor=z>.02;if(gor&&Math.abs(yatik(q,i,YON[i]))<pay)continue;
 let en=YON[i],e=Math.abs(yatik(q,i,en))-.02;for(let k=0;k<5;k++){const a=Math.abs(yatik(q,i,k));if(a<e){e=a;en=k}}if(en==YON[i])continue;if(gor&&now!=null)GEC[i]={k:YON[i],t:now};YON[i]=en}}
/* A yönelimini bakış eksenlerinde ax çevresinde th kadar döndürür */
function dondur(A,ax,th){const c=Math.cos(th),s=Math.sin(th),cols=[0,1,2].map(j=>{const v=[A[0][j],A[1][j],A[2][j]],x=cross(ax,v),d=dot(ax,v);return v.map((q,i)=>q*c+x[i]*s+ax[i]*d*(1-c))});return[0,1,2].map(i=>cols.map(c=>c[i]))}
/* A'dan B'ye dönüşün ekseni ve açısı */
function fark(A,B){const M=[0,1,2].map(i=>[0,1,2].map(j=>dot(B[i],A[j]))),an=Math.acos(Math.max(-1,Math.min(1,(M[0][0]+M[1][1]+M[2][2]-1)/2)));
 let ax=[M[2][1]-M[1][2],M[0][2]-M[2][0],M[1][0]-M[0][1]];if(an<1e-4)return[[0,1,0],0];
 if(Math.hypot(...ax)<1e-3){ax=[0,1,2].map(i=>Math.sqrt(Math.max(0,(M[i][i]+1)/2)));const b=ax.indexOf(Math.max(...ax));for(let i=0;i<3;i++)if(i!=b&&M[b][i]<0)ax[i]*=-1}return[norm(ax),an]}
function between(A,B,t){const[ax,an]=fark(A,B);return an<1e-4?B:dondur(A,ax,an*t)}
const EDGE=[0,1,2,3,4].map(k=>{const a=Math.PI/2+k*Math.PI*.4;return[Math.cos(a),Math.sin(a)]}),INR=.491*R;
const LIGHT=norm([-.55,.75,.75]);

function tex(st,i,u,v,e,ctx){
 const iu=Math.round(u),iv=Math.round(v),s=S1[i],px=s.g(48+Math.floor(iu/2),48-Math.floor(iv/2));
 if(st==0){if(i==ctx.top&&e>(1-ctx.g)*INR)return[hash(iu>>1,iv)>.93?GRASSD[ctx.sea]:GRASS[ctx.sea],1];
  if(ctx.drip>=0&&ctx.drip<ctx.g*(4+3*hash(Math.floor(ctx.x/2),7)))return[ctx.drip<ctx.g*3?GRASS[ctx.sea]:GRASSD[ctx.sea],1];
  if(px)return[px];const pl=Math.floor((iu+60)/11);if((iu+60)%11==0)return['#7d4630'];
  return[hash(iu,Math.floor(iv/7)+pl*3)>.88?'#9c5c39':pl%2?'#bd7a48':'#c4824f']}
}


const cv=document.getElementById('zar');cv.width=W;cv.height=H;
const buf=[{c:cv,x:cv.getContext('2d'),im:new ImageData(W,H),id:new Int8Array(W*H),off:Object.assign(document.createElement('canvas'),{width:W,height:H})}];
const parts=Array.from({length:12},(_,i)=>({x:hash(i,1)*W,y:hash(i,2)*H,s:.5+hash(i,3)*.8,p:hash(i,4)*6}));
let night=false;
/* dönerken: yüz dokuları önceden pişirilir, piksel başına yalnızca okunur */
const DB=180,DOKU=[];
function doku(i){if(DOKU[i])return DOKU[i];const t=new Uint8Array(DB*DB*3),ctx={top:-1,g:0,sea:0,drip:-1,x:0};for(let v=0;v<DB;v++)for(let u=0;u<DB;u++){const c=col(tex(0,i,u-DB/2,v-DB/2,9,ctx)[0]);t.set(c,(v*DB+u)*3)}return DOKU[i]=t}
function hizli(d,id,V,UU,VV,fr,bk,flat,lvl,cy,es){
 const y0=Math.max(0,Math.ceil(cy-R)),y1=Math.min(H,cy+R),nf=fr.length,nb=bk.length,al=(l,k)=>Float64Array.from(l,k),
 fa=al(fr,i=>-V[i][0]/V[i][2]),fb=al(fr,i=>-V[i][1]/V[i][2]),fc=al(fr,i=>D/V[i][2]),ba=al(bk,i=>-V[i][0]/V[i][2]),bb=al(bk,i=>-V[i][1]/V[i][2]),bc=al(bk,i=>D/V[i][2]);
 for(let py=y0;py<y1;py++){const y=cy-py;for(let x=-R;x<R;x++){if(x*x+y*y>R*R)continue;
  let t=1e9,b=0;for(let i=0;i<nf;i++){const q=fc[i]+fa[i]*x+fb[i]*y;if(q<t){t=q;b=i}}
  let ok=true;for(let i=0;i<nb;i++)if(bc[i]+ba[i]*x+bb[i]*y>t){ok=false;break}if(!ok)continue;
  for(let i=0;i<flat.length;i++){const w=V[flat[i]];if(w[0]*x+w[1]*y>D)ok=false}if(!ok)continue;
  const f=fr[b],U=UU[f],Z=VV[f],u=Math.round(U[0]*x+U[1]*y+U[2]*t)+DB/2,v=Math.round(Z[0]*x+Z[1]*y+Z[2]*t)+DB/2;if(u<0||v<0||u>=DB||v>=DB)continue;
  const T=doku(f),o=(v*DB+u)*3,k=py*W+x+CX,l=lvl[f],n=1-l,p=k*4,E=es[f];id[k]=f;let c0=T[o],c1=T[o+1],c2=T[o+2];
  if(E){const a=Math.round(E.u[0]*x+E.u[1]*y+E.u[2]*t)+DB/2,b=Math.round(E.v[0]*x+E.v[1]*y+E.v[2]*t)+DB/2,j=(b*DB+a)*3;if(a>=0&&b>=0&&a<DB&&b<DB){c0=T[j]+(c0-T[j])*E.a;c1=T[j+1]+(c1-T[j+1])*E.a;c2=T[j+2]+(c2-T[j+2])*E.a}}
  d[p]=c0*n+52*l;d[p+1]=c1*n+30*l;d[p+2]=c2*n+66*l;d[p+3]=255}}}
function solid(st,m,q,g,dy,rest,now){
 const B=buf[st],d=B.im.data,id=B.id;d.fill(0);id.fill(-1);
 const V=N.map(n=>mul(q,n)),UU=N.map((_,i)=>mul(q,dur(i)[0])),VV=N.map((_,i)=>mul(q,dur(i)[1])),es=GEC.map((e,i)=>{if(!e)return;const a=(now-e.t)/GECIS;if(a>=1||g>0){GEC[i]=null;return}const o=YQ[i][e.k];return{u:mul(q,o[0]),v:mul(q,o[1]),a:Math.max(0,a)}}),fr=V.map((v,i)=>i).filter(i=>V[i][2]>.02),bk=V.map((v,i)=>i).filter(i=>V[i][2]<-.02),flat=V.map((v,i)=>i).filter(i=>Math.abs(V[i][2])<=.02);
 const lvl=V.map(v=>{const l=dot(v,LIGHT);return l>.8?0:l>.55?.1:l>.2?.24:.38});
 const top=topOf(rest),ctx={top,g,sea:SEA[m],drip:-1,x:0},cy=CY+dy;
 const put=(k,c)=>{d[k]=c[0];d[k+1]=c[1];d[k+2]=c[2];d[k+3]=255};
 if(g==0)hizli(d,id,V,UU,VV,fr,bk,flat,lvl,cy,es);else for(let py=Math.max(0,cy-R|0);py<Math.min(H,cy+R);py++)for(let px=CX-R;px<CX+R;px++){const x=px-CX,y=cy-py;
  let t=1e9,b=-1;for(const i of fr){const z=(D-V[i][0]*x-V[i][1]*y)/V[i][2];if(z<t){t=z;b=i}}
  let ok=true;for(const i of bk)if((D-V[i][0]*x-V[i][1]*y)/V[i][2]>t){ok=false;break}
  if(ok)for(const i of flat)if(V[i][0]*x+V[i][1]*y>D){ok=false;break}
  if(!ok)continue;
  const p=[x-D*V[b][0],y-D*V[b][1],t-D*V[b][2]],u=dot(p,UU[b]),v=dot(p,VV[b]);let e=1e9;for(const k of EDGE)e=Math.min(e,INR-u*k[0]-v*k[1]);
  ctx.drip=st==0&&near[top].includes(b)?(D-(V[top][0]*x+V[top][1]*y+V[top][2]*t))/.894:-1;ctx.x=px;
  const[h,raw,adjv]=tex(st,b,u,v,e,ctx);let c=col(h);if(adjv)c=mix(c,adjv<0?[255,250,235]:col(OUT),Math.abs(adjv));
  const l=raw&&b==top?0:lvl[b];if(l)c=mix(c,[52,30,66],l);
  id[py*W+px]=b;put((py*W+px)*4,c)}
 const line=st==3?mix(col(MAIN[m]),[255,240,200],.35):col(OUT);
 for(let y=1;y<H-1;y++)for(let x=1;x<W-1;x++){const k=y*W+x,a=id[k];if(a<0){if(id[k-1]>=0||id[k+1]>=0||id[k-W]>=0||id[k+W]>=0)put(k*4,line)}else if((id[k+1]>=0&&id[k+1]!=a)||(id[k+W]>=0&&id[k+W]!=a)){if(!(st==0&&g>.9&&(a==top||id[k+W]==top||id[k+1]==top)))put(k*4,st==0||st==2?mix(line,[120,70,50],.25):line)}}
 B.off.getContext('2d').putImageData(B.im,0,0)}

function spr(x,g,cx,foot,k){/* yerden büyüyerek çıkar */const h=Math.round(g.h*k);for(let j=0;j<h;j++)for(let i=0;i<g.w;i++){const c=g.d[j*g.w+i];if(c){x.fillStyle=c;x.fillRect(cx-(g.w>>1)+i,foot-h+j,1,1)}}}
function fx(x,m,t,front){const k=FX[m],c=FXC[m];parts.forEach((p,i)=>{if((i%3==0)!=front)return;
 const T=still?0:t/1000;x.fillStyle=c;
 if(k=='kar'){const y=(p.y+T*9*p.s)%H,X=p.x+4*Math.sin(T*.6+p.p);x.fillStyle=night?'#fff':'#ffffff';x.fillRect(X|0,y|0,2,2)}
 else if(k=='yagmur'){const y=(p.y+T*70*p.s)%H;x.fillRect(p.x|0,y|0,1,5)}
 else if(k=='yaprak'){const y=(p.y+T*11*p.s)%H,X=(p.x+T*5+7*Math.sin(T+p.p)+W)%W;x.fillRect(X|0,y|0,3,2);x.fillRect((X|0)+(Math.sin(T*2+p.p)>0?1:-1),(y|0)+1,3,2)}
 else{const a=Math.sin(T*1.3+p.p);if(a>-.3)star(x,p.x|0,p.y|0,a>.5?2:1,night?'#ffe08a':'#e8961e')}});}
const star=(x,X,Y,r,c)=>{x.fillStyle=c;x.fillRect(X-r,Y,2*r+1,1);x.fillRect(X,Y-r,1,2*r+1)};

/* ayın çiçekleri: ad, biçim, renk, göbek */
const CICEK=[['Kardelen','can','#ffffff','#9cc65e'],['Menekşe','bes','#8d6cc9','#ffd85c'],['Nergis','bes','#ffe27a','#f0923a'],['Lale','lale','#ee6f8f','#b93f62'],['Gül','top','#e5484f','#a93243'],['Papatya','sekiz','#ffffff','#f6c343'],['Lavanta','basak','#9a7fd0','#7459ae'],['Ayçiçeği','sekiz','#f9bd35','#6b4034'],['Yıldızpatı','sekiz','#b79ae6','#ffd85c'],['Kadife çiçeği','top','#f08c38','#c25a24'],['Kasımpatı','top','#d9779a','#a84a70'],['Kokina','kokina','#dc2f3a','#ff9a8f']];
/* 0..1 arası büyüme; sol=true ise solmuş */
function bitki(m,k=1,sol=false){const g=new G(17,24),[,t,c,o]=CICEK[m],st=sol?'#a98a55':'#4f8a4a',lf=sol?'#c0a068':'#7cb65a',h=Math.max(1,Math.round(12*Math.min(1,k/.75)));
 if(sol){g.r(8,11,1,12,st).r(9,10,3,1,st).r(12,11,1,2,st).e(12,15,2,2.6,'#a9826e').r(11,14,1,3,'#c9a68e').r(5,18,3,1,lf).r(4,19,1,1,lf);g.p(13,21,'#a9826e');return g.o()}
 g.r(8,23-h,1,h,st);if(k>.2)g.r(9,20,3,1,lf).p(11,19,lf);if(k>.4)g.r(5,18,3,1,lf).p(5,17,lf);
 const y=22-h-3;if(k>.6&&k<.9)g.e(8,y+2,2,2.5,c);
 if(k>=.9){if(t=='can')g.r(8,y,4,1,st).e(11,y+4,2.4,3,c).r(10,y+6,1,1,o).r(12,y+6,1,1,o);
  if(t=='bes'||t=='yildiz'){const n=t=='bes'?5:6;for(let i=0;i<n;i++){const a=-Math.PI/2+i*2*Math.PI/n;g.e(8+3.4*Math.cos(a),y+2+3.4*Math.sin(a),2.1,2.1,t=='yildiz'&&i%2?'#b9252f':c)}g.r(7,y+1,3,3,o)}
  if(t=='sekiz'){for(let i=0;i<8;i++){const a=i*Math.PI/4;g.e(8+4*Math.cos(a),y+2+4*Math.sin(a),1.5,1.5,c)}g.e(8,y+2,2.4,2.4,o)}
  if(t=='lale')g.r(5,y,7,6,c).r(6,y+6,5,1,c).r(5,y-2,1,2,c).r(8,y-2,1,2,c).r(11,y-2,1,2,c).r(10,y,2,6,o);
  if(t=='kokina'){/* koyu yeşil sivri yapraklar, kırmızı toplar */g.r(8,y-2,1,9,'#2f6b3f');[[3,y+1],[13,y+1],[4,y+5],[12,y+5],[6,y-2],[10,y-2]].forEach(([a,b])=>{const d=a<8?1:-1;for(let i=0;i<Math.abs(8-a);i++)g.p(a+d*i,b+(i>>1),i%2?'#4f8a4a':'#2f6b3f');g.p(a,b-1,'#4f8a4a')});[[8,y-2],[5,y],[11,y],[8,y+2],[4,y+4],[12,y+4],[8,y+6]].forEach(([a,b])=>{g.r(a-1,b-1,2,2,c).p(a-1,b-1,o)})}
  if(t=='top')g.e(8,y+2,4.6,4.4,c).e(8,y+2,2.6,2.4,o).e(8,y+2,1.2,1.2,c);
  if(t=='basak')for(let i=0;i<7;i++)g.r(7-(i%2),y-3+i*2,3+(i%2),1,i%2?o:c).r(7,y-2+i*2,3,1,c)}
 return g.o()}
/* bahçe eşyaları: iki kişinin toplam saatiyle açılır. [ad, saat, x, ayak y, çizim] */
const cizim=(w,h,f)=>{const g=new G(w,h);f(g);return g.o()};
const ESYA=[
['Bank',10,171,82,cizim(24,15,g=>{g.r(2,2,20,3,'#b9743f').r(2,6,20,2,'#a8683c').r(2,9,20,3,'#d29a63').r(4,12,2,2,'#5c3529').r(18,12,2,2,'#5c3529').r(3,2,1,8,'#7a4a34').r(20,2,1,8,'#7a4a34')})],
['Fener',30,145,63,cizim(9,28,g=>{g.r(4,9,1,18,'#4a4358').r(3,25,3,2,'#4a4358').r(2,3,5,6,'#ffd978').r(3,4,2,3,'#fff3b0').r(1,2,7,1,'#4a4358').r(3,1,3,1,'#4a4358')})],
['Posta kutusu',60,68,74,cizim(12,18,g=>{g.r(5,8,2,9,'#7a4a34').r(1,3,10,6,'#d65546').r(2,2,8,1,'#ee7a68').r(2,4,3,4,'#8f3240').r(9,1,1,4,'#ffd978')})],
['Çit',100,0,0,null],
['Kuş yuvası',175,126,55,cizim(13,28,g=>{g.r(6,11,1,16,'#7a4a34').r(3,5,7,7,'#6f9fc8').e(6,8,1.5,1.5,OUT);for(let k=0;k<5;k++)g.r(6-k,1+k,1+2*k,1,'#c9506a')})],
['Gölet',300,88,90,cizim(34,14,g=>{g.e(17,7,15.5,5.6,'#a9a3b0').e(17,7,13,4,'#6fb4d8').r(10,5,7,1,'#c4e6f2').r(20,8,5,1,'#c4e6f2').e(24,5.5,2.2,1,'#6fae58').p(24,5,'#ff9fae')})],
['Kulübe',500,95,67,cizim(40,40,g=>{g.r(28,3,5,10,'#8a6a72').r(6,20,28,19,'#f1dcb4').r(6,34,28,5,'#d9b58f');for(let k=0;k<14;k++)g.r(14-k,7+k,12+2*k,1,k%4==3?'#7d2f46':(k>>1)%2?'#b0445a':'#a43b52');g.r(6,21,2,18,'#8a5a3c').r(32,21,2,18,'#8a5a3c').r(6,21,28,1,'#8a5a3c').r(11,26,7,10,'#7a4a34').r(12,27,5,12,'#94593b').r(11,36,1,3,'#7a4a34').r(17,36,1,3,'#7a4a34').p(16,32,'#ffd978').r(21,25,9,8,'#8a5a3c').r(22,26,7,6,'#6d7fa8').r(25,26,1,6,'#8a5a3c').r(22,29,7,1,'#8a5a3c')})],
['Kedi',1500,171,83,cizim(15,12,g=>{g.r(4,5,8,5,'#f0a860').r(2,2,5,5,'#f0a860').r(2,1,1,1,'#f0a860').r(6,1,1,1,'#f0a860').r(12,3,1,4,'#d98a45').r(4,10,2,1,'#fff3e0').r(9,10,2,1,'#fff3e0').r(7,5,1,2,'#d98a45').r(10,5,1,2,'#d98a45').p(3,4,OUT).p(5,4,OUT).p(4,5,'#e2536d')})]];
/* zarın üst yüzünde ekim yerleri */
const GY=Math.round(CY-.711*R),px=x=>Math.round(CX+(x-125)*R/120),py=y=>Math.round(GY+(y-70)*R/120),icinde=(x,y,pay)=>[0,1,2,3,4].every(k=>{const a=-Math.PI/2+k*Math.PI*.4;return (x-CX)*Math.cos(a)+(GY-y)/.447*Math.sin(a)<.491*R-pay});
/* eşyaların kapladığı yer: [x, ayak y, sol, üst, sağ, alt] */
const DOLU=[[95,67,21,27,22,2],[118,81,11,22,9,3],[134,81,8,22,10,3],[165,64,20,12,20,3],[171,82,15,14,15,3],[68,74,7,14,8,3],[88,90,19,12,19,5],[152,91,11,20,11,3],[126,55,7,8,7,2],[145,63,6,9,6,3]].map(([x,y,l,u,r,b])=>[px(x)-l,py(y)-u,px(x)+r,py(y)+b]);
const YER=[];for(let y=GY+32,n=0;y>GY-34;y-=6,n++)for(let x=CX-84+(n%2)*4;x<CX+84;x+=9)if(icinde(x,y,5)&&!DOLU.some(([a,b,c,d])=>x>a&&x<c&&y>b&&y<d))YER.push([x,y]);
YER.sort((a,b)=>hash(a[0],a[1])-hash(b[0],b[1]));
let EKILI=[];
function garden(x,m,k,list,saatler){if(k<=0)return;const s=SEA[m],var_=ESYA.filter(e=>saatler>=e[1]).map(e=>e[0]);
 const sh=(cx,cy,a)=>{x.fillStyle=GRASSD[s];x.fillRect(cx-a,cy-1,a*2,3);x.fillRect(cx-a+2,cy-2,a*2-4,5)};
 if(var_.includes('Çit'))for(const yon of[-1,1])for(let i=0;i<=74;i++){const X=CX+yon*(2+i),Yy=Math.round(GY-35+i*.325),h=Math.round(9*k);if(i%7<3){x.fillStyle=OUT;x.fillRect(X,Yy-h,1,h+1);if(i%7==1){x.fillStyle='#fff3dc';x.fillRect(X,Yy-h+1,1,h-1)}}else if(k>.9){x.fillStyle='#e9cfa6';x.fillRect(X,Yy-6,1,2)}}
 const son=list.slice(-YER.length),it=son.map((e,i)=>[...YER[i],mini(m,e.sol)]);EKILI=son.map((e,i)=>({x:YER[i][0],y:YER[i][1]-6,e}));
 ESYA.forEach(e=>{if(e[4]&&var_.includes(e[0]))it.push([px(e[2]),py(e[3]),e[4]])});
 const kx=px(118)+2,ex=px(134)-2,ky=py(81);it.push([px(165),py(64),trees[s]],[kx,ky,girl],[ex,ky,boy]);it.push([px(165)-15,py(64)-3,OZEL.maymun,1],[px(152),py(91),OZEL.mandalina]);sh(px(165),py(64)-2,Math.round(14*k));sh(kx,ky-2,Math.round(6*k));sh(ex,ky-2,Math.round(6*k));
 it.sort((a,b)=>a[1]+(a[3]||0)*2-b[1]-(b[3]||0)*2).forEach(([a,b,g])=>spr(x,g,a,b,k))}
const MC={},mini=(m,sol)=>sol?dead:MC[m]||(MC[m]=mini_(m)),mini_=m=>{const[,,c,o]=CICEK[m],g=new G(9,13);if(m==11){g.r(4,3,1,9,'#2f6b3f').p(3,6,'#4f8a4a').p(5,5,'#4f8a4a').p(2,5,'#4f8a4a').p(6,8,'#4f8a4a').p(3,9,'#4f8a4a');[[3,1],[1,4],[6,3],[6,6],[1,8]].forEach(([a,b])=>g.r(a,b,2,2,c).p(a,b,o));return g.o()}g.r(4,6,1,6,'#4f8a4a').p(3,9,'#6fae58');g.p(5,8,'#6fae58');g.r(3,2,3,5,c).r(2,3,5,3,c).p(4,4,o);return g.o()};

/* kollu bacaklı küçük figür: dans ve kızma sahneleri. Açılar derece: 0 aşağı, 90 yana, 180 yukarı */
function figur(k,p){const g=new G(36,42),kiz=k=='o',s0=kiz?girl0:boy0,TEN='#ffdcc4',hair=kiz?'#5d4037':'#2e2a36',cx=18+(p.dx||0),foot=39+(p.dy||0),hip=foot-5+(p.egil||0),sh=hip-(kiz?8:7);
 for(const y of[-1,1]){const l=p[y<0?'bl':'br']||0,X=cx+(y<0?-3:1)+(p[y<0?'yl':'yr']||0);g.r(X,hip,2,Math.max(1,foot-hip-l),kiz?TEN:'#2c2735').r(y<0?X-1:X,foot-1-l,3,1,kiz?'#6a5a8c':'#6b4034')}
 if(kiz){for(let j=0;j<8;j++){const w=j<3?3:j<5?4:5;g.r(cx-w,sh+j+1,w*2,1,'#c9b5e6').r(cx+w-1,sh+j+1,1,1,'#a792cc')}g.r(cx-2,sh+1,4,1,'#fff')}else g.r(cx-4,sh+1,8,5,'#3d4f7c').r(cx+3,sh+2,1,4,'#2f3c62').r(cx-3,sh+6,6,2,'#2c2735');
 const tx=cx+(p.bas||0)-8,ty=sh-(kiz?10:11)+(p.basy||0),son=kiz?14:12;for(let y=1;y<son;y++)for(let x=1;x<15;x++){let c=s0.d[y*16+x];if(!c||kiz&&y>10&&x>3&&x<12||kiz&&y==10&&c==OUT)continue;if(p.arka&&y<(kiz?11:10))c=(x+y*3)%7?hair:kiz?'#87604e':'#4d4757';g.p(tx+x,ty+y,c)}
 if(p.kizgin){const e=ty+(kiz?6:7),X=tx+1;[[2,-2],[3,-2],[4,-1],[5,-1],[11,-2],[10,-2],[9,-1],[8,-1]].forEach(([a,b])=>g.p(X+a,e+b,OUT));g.r(X+6,e+2,2,1,OUT).p(X+5,e+3,OUT).p(X+8,e+3,OUT);g.r(X+3,e+2,2,1,'#f2707f').r(X+9,e+2,2,1,'#f2707f')}
 for(const y of[-1,1]){const a=p[y<0?'sol':'sag']??15,X=cx+(y<0?-5:4),q=(u,v,c)=>g.r(X+u,sh+2+v,2,2,c),k1=kiz?TEN:'#3d4f7c';if(a=='bel'){q(y*1,1,k1);q(y*3,2,k1);q(y*3,3,k1);q(y*1,4,TEN)}else for(let i=0;i<=6;i++)q(y*Math.sin(a*.01745)*i,Math.cos(a*.01745)*i,i>4?TEN:k1)}
 return g.o()}
const bas_=(x,g,X,Y,w=1)=>{for(let j=0;j<g.h;j++)for(let i=0;i<g.w;i++){const c=g.d[j*g.w+i];if(c){x.fillStyle=c;if(w==1)x.fillRect(X-18+i,Y-40+j,1,1);else{const a=Math.round((i-18)*w),b=Math.round((i-17)*w);x.fillRect(X+Math.min(a,b),Y-40+j,Math.max(1,Math.abs(b-a)),1)}}}};
/* ikili danslar: t vuruş sayısı; r uzun saçlı, a kısa saçlı avatar. x orta noktaya uzaklık, y derinlik, kalp isteğe bağlı */
const DANS=[
 /* yan yana adım */t=>{const v=Math.sin(t*Math.PI/2),p={bas:Math.round(v*1.6),sol:v<0?120:40,sag:v>0?120:40,bl:v>.4?2:0,br:v<-.4?2:0},d=Math.round(v*4);return{r:{x:-13+d,...p},a:{x:13+d,...p}}},
 /* el ele zıplama */t=>{const h=Math.abs(Math.sin(t*Math.PI/2)),dy=-Math.round(h*5),b=h>.6?1:0;return{r:{x:-10,dy,sag:115,sol:110+h*50,bl:b,br:b},a:{x:10,dy,sol:115,sag:110+h*50,bl:b,br:b}}},
 /* el ele salınma */t=>{const v=Math.sin(t*Math.PI/2),d=Math.round(v*4),dy=t%1<.3?-1:0,bas=Math.round(v);return{kalp:1,r:{x:-10+d,sag:80,sol:60+v*60,bas,dy},a:{x:10+d,sol:80,sag:60-v*60,bas,dy}}},
 /* birbirinin çevresinde dönme */t=>{const a=t*Math.PI/4,c=Math.cos(a),n=Math.sin(a),ic=c>0,dy=t%1<.3?-1:0;return{r:{x:-Math.round(12*c),y:Math.round(3*n),dy,sag:ic?85:35,sol:ic?35:85},a:{x:Math.round(12*c),y:-Math.round(3*n),dy,sol:ic?85:35,sag:ic?35:85}}},
 /* sarılarak ağır dans */t=>{const v=Math.sin(t*Math.PI/4),d=Math.round(v*3);return{kalp:1,r:{x:-6+d,sag:95,sol:20,bas:1,bl:v>.5?1:0},a:{x:6+d,sol:70,sag:20,bas:-1,br:v<-.5?1:0}}},
 /* biri ötekini döndürür */t=>{const c=Math.cos(t*Math.PI/2);return{r:{x:-8,w:Math.max(.25,Math.abs(c)),arka:c<0,sol:60,sag:165},a:{x:9,sol:150,sag:40+20*c,bas:-1,egil:t%1<.3?1:0}}},
 /* ayna gibi disko */t=>{const k=Math.floor(t)%2,e=t%1<.4?1:0;return{r:{x:-13,sol:k?160:-25,sag:k?-25:160,bas:k?-1:1,egil:e},a:{x:13,sol:k?-25:160,sag:k?160:-25,bas:k?1:-1,egil:e}}},
 /* yan yana kıvırma */t=>{const e=Math.abs(Math.sin(t*Math.PI)),d=Math.round(Math.sin(t*Math.PI)*2),q=25*Math.sin(t*6.28),p={egil:Math.round(e*2),sol:75+q,sag:75-q,yl:-1,yr:1};return{r:{x:-12+d,...p},a:{x:12+d,...p}}}];
function dansCiz(c,now){if(c.width!=92){c.width=92;c.height=62}const x=c.getContext('2d');x.setTransform(1,0,0,1,-14,-12);const R_=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h)},T=still?.5:now/1000,t=T*2.2,tur=Math.floor(T/4),R2=['#f28bab','#ffd04a','#8fc4d8','#a5e08a'];
 R_(0,0,120,74,'#ecd0a2');for(let i=4;i<120;i+=16)R_(i,0,1,52,'#e0bf8c');R_(0,50,120,3,'#c99a66');R_(0,53,120,21,'#a8683c');for(let i=9;i<120;i+=26)R_(i,54,1,20,'#94593b');
 x.fillStyle='#7b1e3a';x.beginPath();x.ellipse(60,65,50,7,0,0,7);x.fill();x.fillStyle='#a83255';x.beginPath();x.ellipse(60,65,45,5,0,0,7);x.fill();
 for(let i=0;i<120;i++)R_(i,Math.round(15+4*Math.sin((i%40)/40*Math.PI)),1,1,OUT);for(let i=0;i<12;i++){const X=5+i*10,Y=Math.round(16+4*Math.sin((X%40)/40*Math.PI)),a=(i+Math.floor(t))%2;if(a)isik(x,X,Y+1,5,.25);R_(X-1,Y,3,3,OUT);R_(X-1,Y,2,3,a?R2[i%4]:'#c9a57c')}
 const sec=n=>Math.floor(hash(n,3)*DANS.length),no=(sec(tur)+(tur&&sec(tur)==sec(tur-1)?1:0))%DANS.length,d=DANS[no](t),ciz1=(k,{x:q,y=0,w,...p})=>{const X=60+q,Y=65+y;R_(X-7,Y-1,14,2,'rgba(43,34,48,.35)');bas_(x,figur(k,p),X,Y,w)};
 const l=[['o',d.r],['sen',d.a]];if((d.r.y||0)>(d.a.y||0))l.reverse();l.forEach(q=>ciz1(...q));
 if(d.kalp){const h=t%4/4,Y=Math.round(33-h*10);x.globalAlpha=1-h;R_(57,Y,2,2,'#d63a3f');R_(61,Y,2,2,'#d63a3f');R_(57,Y+2,6,1,'#d63a3f');R_(58,Y+3,4,1,'#d63a3f');R_(59,Y+4,2,1,'#d63a3f');x.globalAlpha=1}
 for(let i=0;i<3;i++){const h=(T*.35+i/3)%1,X=[22,60,98][i]+Math.round(2*Math.sin(T*3+i)),Y=Math.round(46-h*30);x.globalAlpha=1-h;R_(X,Y,1,5,OUT);R_(X-2,Y+4,3,2,OUT);R_(X+1,Y,2,1,OUT)}x.globalAlpha=1}
/* k: kızan kişi */
function kizginCiz(c,k,now){if(c.width!=48){c.width=48;c.height=34}const x=c.getContext('2d');x.setTransform(1,0,0,1,-6,-10);const T=still?0:now/1000,R_=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h)};x.clearRect(0,0,70,54);const v=T*3%1;bas_(x,figur(k,{kizgin:1,sol:'bel',sag:T%2.4<1.2?'bel':135+10*Math.sin(T*18),br:v<.4?2:0,bas:Math.round(Math.sin(T*14)*.6)}),30,42);
 for(const y of[-1,1]){const h=(T*1.6+(y>0?.5:0))%1;x.globalAlpha=1-h;const X=Math.round(30+y*(11+h*7)),Y=Math.round(19-h*4);R_(X-1,Y,3,2,'#fff');R_(X,Y-1,2,1,'#fff')}x.globalAlpha=1;
 if(T%1<.7){const p=(a,b)=>R_(43+a,12+b,1,1,'#e2452f');[[2,0],[2,1],[1,2],[0,2],[5,0],[5,1],[6,2],[7,2],[0,5],[1,5],[2,6],[2,7],[7,5],[6,5],[5,6],[5,7]].forEach(q=>p(...q))}}
/* yedi günlük birlikte seriyle gelen kelebek */
let kelebekVar=false;
function kelebek(x,now){const T=still?0:now/1000,X=Math.round(px(126)+26*Math.sin(T*.5)+8*Math.sin(T*1.3)),Y=Math.round(py(66)-24+7*Math.sin(T*.9)),a=Math.floor(T*7)%2&&!still,R_=(p,q,w,h,f)=>{x.fillStyle=f;x.fillRect(X+p,Y+q,w,h)};
 for(const y of[-1,1]){const w=a?2:4,o=y<0?-w:1;R_(o-(y<0?1:0),-4,w+1,8,OUT);R_(o,-3,w,3,'#f28bab');R_(o,1,w-(a?0:1),2,'#ffd04a');if(!a)R_(y<0?-3:3,-2,1,1,'#fff')}R_(0,-3,1,7,OUT);R_(-1,-5,1,1,OUT);R_(1,-5,1,1,OUT)}
/* ay sonu kartı: bahçenin gündüz resmi ve özet */
function ayKarti(m,listeler,kum,satirlar,baslik,renk){zarCiz(performance.now(),listeler,kum,'gunduz','acik',true);const c=document.createElement('canvas'),x=c.getContext('2d'),k=4;c.width=760;c.height=1000;x.imageSmoothingEnabled=false;x.fillStyle=renk;x.fillRect(0,0,760,1000);x.fillStyle=OUT;x.fillRect(24,24,712,952);x.fillStyle='#fff9ec';x.fillRect(32,32,696,936);
 x.fillStyle=renk;x.fillRect(36,128,688,488);x.drawImage($Z(),36,128,KES.w*k,KES.h*k);x.fillStyle=OUT;x.textAlign='center';x.font='84px "Jersey 10",sans-serif';x.fillText(baslik,380,106);satirlar.forEach((t,i)=>{x.font=i?'52px "Jersey 10",sans-serif':'64px "Jersey 10",sans-serif';x.fillText(t,380,694+i*62)});return c.toDataURL('image/png')}
const $Z=()=>document.getElementById('zar');

/* bizim eşyalarımız */
const KOYU='#2b2230',CILT='#f0cfa8';
const OZEL={
mandalina:cizim(16,20,g=>{g.e(3.5,8,2,2,'#a3744c').e(12.5,8,2,2,'#a3744c').e(8,14.5,5,4.5,'#b98a5e').e(8,10,5.4,4.4,'#c4966a').e(8,11.8,2.8,1.9,'#dcb58c').p(5,9,OUT).p(11,9,OUT).r(7,10,3,1,OUT).p(8,11,OUT).e(3.5,16,1.4,2,'#a3744c').e(12.5,16,1.4,2,'#a3744c').e(4.8,18,2,1.2,'#dcb58c').e(11.2,18,2,1.2,'#dcb58c').e(8,3.8,3,2.2,'#f6973a').p(7,3,'#ffc27a').r(7,1,3,1,'#5c9a55')}),
maymun:cizim(14,21,g=>{g.r(2,1,2,10,'#8a3a1c').e(2.5,1.5,1.4,1.4,'#d9793a').e(8,14,3.6,4.2,'#8a3a1c').e(8,8,4,3.8,'#8a3a1c').e(8,8.8,2.6,2.4,CILT).p(7,8,OUT).p(9,8,OUT).r(7,10,3,1,'#b5704a').r(3,10,3,2,'#8a3a1c').r(11,12,2,4,'#a34a26').p(12,16,'#d9793a').r(5,17,2,2,'#8a3a1c').r(9,17,2,2,'#8a3a1c').r(5,19,2,1,'#d9793a').r(9,19,2,1,'#d9793a')}),
kurabiye:cizim(18,20,g=>{const a='#a65f36',b='#8a4a28';g.e(5.5,16,2.6,2.8,a).e(11.5,16,2.6,2.8,b).e(8.5,12,4.4,4.4,a).r(2,9,4,3,a).r(11,9,5,3,b).e(8.5,5,4.4,4,a).r(6,4,1,2,OUT).r(10,4,1,2,OUT).p(5,6,'#d63a3f').p(12,6,'#d63a3f').r(7,7,3,1,'#fff').r(6,9,2,2,'#d63a3f').r(9,9,2,2,'#d63a3f').p(8,9,'#a3242c').p(8,12,'#2f6b54').p(8,14,'#2f6b54').p(3,10,'#fff').p(14,10,'#fff')}),
ytu:cizim(17,20,g=>{const a='#bb8a49',b='#9f7238';g.e(4,2.5,1.5,1.5,b).e(12,2.5,1.5,1.5,b).e(8,5,4.8,4,a).e(8,6.4,2.4,1.7,'#fff6e8').r(7,5,3,1,KOYU).p(8,6,KOYU).p(5,4,OUT).p(11,4,OUT).r(2,9,13,6,'#7b1e3a').r(14,9,1,6,'#651530').r(1,13,1,2,a).r(15,13,1,2,b).e(4.5,16.5,2.4,1.8,a).e(11.5,16.5,2.4,1.8,a).r(7,15,3,2,b);
 [[3,10],[5,10],[4,11],[4,12],[7,10],[8,10],[9,10],[8,11],[8,12],[11,10],[13,10],[11,11],[13,11],[11,12],[12,12],[13,12]].forEach(([x,y])=>g.p(x,y,'#fff'))}),
nota:cizim(11,21,g=>{g.r(5,1,2,14,'#f59ab8').r(6,3,1,10,KOYU).r(7,1,2,1,'#f59ab8').r(8,2,1,3,'#e27a9d').e(5,15.5,3.8,3.8,'#f7a8c2').p(7,18,'#ee8fb0').r(3,13,1,3,'#24408f').r(6,13,1,3,'#24408f').p(3,13,'#fff').p(6,13,'#fff').p(2,16,'#e5628d').p(8,16,'#e5628d').r(4,17,2,1,'#a93556')}),
lego:cizim(11,17,g=>{g.r(4,1,3,2,'#7a4024').r(4,3,3,7,'#f4f4f8').r(5,3,1,7,'#cfd2dc').r(2,7,2,3,'#7a4024').r(7,7,2,3,'#7a4024').r(3,10,5,1,'#7a4024').r(1,11,9,5,'#8a4a2a').r(4,11,3,3,'#f4f4f8').r(4,12,3,1,'#ffd23c').r(4,14,3,1,'#ffd23c').r(2,12,1,2,KOYU).r(8,12,1,2,KOYU);for(let i=0;i<12;i++)g.p(8+(i>>2),2+i,i%2?'#fff':KOYU)}),
piramit:cizim(13,13,g=>{for(let j=0;j<11;j++){const w=Math.round(j*.5);g.r(6-w,1+j,w+1,1,'#6b3326').r(7,1+j,w,1,'#4a2320')}g.r(3,6,7,1,'#2f1614');[[6,3],[5,5],[6,8],[3,10],[9,10],[6,10],[8,8]].forEach(([x,y])=>g.p(x,y,'#d98a4a'))}),
kamera:cizim(16,12,g=>{g.r(1,3,14,8,'#c9ccd4').r(1,3,14,1,'#eceef2').r(1,5,4,6,KOYU).r(2,1,2,2,'#a4a8b2').r(5,1,3,2,'#a4a8b2').r(10,2,3,1,KOYU).e(9.5,7.2,3.6,3.4,'#8d919c').e(9.5,7.2,2.6,2.4,KOYU).p(9,6,'#8fb4e0').p(12,4,'#e5484f')}),
corap:cizim(13,17,g=>{const a='#4d7fd0';g.r(5,1,7,10,a).r(5,1,7,2,'#3a66b0').r(4,10,8,3,a).e(5,13,4,2.4,a).r(10,11,2,3,'#3a66b0').r(7,3,1,1,'#d9b27a').r(10,3,1,1,'#d9b27a').r(7,4,4,2,'#d9b27a').p(8,5,OUT).r(6,6,6,2,'#fff').r(8,6,2,1,'#e5484f').r(7,8,1,2,'#6d6d72').r(9,8,2,2,'#6d6d72')}),
keman:cizim(14,36,g=>{const a='#c8602a',b='#a2431d';g.r(5,1,3,3,b).r(3,3,2,1,KOYU).r(8,3,2,1,KOYU).r(3,5,2,1,KOYU).r(8,5,2,1,KOYU).e(6.5,18,4.4,4.2,a).r(4,20,6,5,a).e(6.5,28,5.6,5.8,a).e(9,29,2.6,4,b).r(5,4,3,17,KOYU).r(6,4,1,22,'#8d8794').r(4,25,5,1,'#f0d0a0').r(3,23,1,3,OUT).r(9,23,1,3,OUT).r(5,28,3,4,KOYU).e(3.5,32,2,1.4,KOYU).p(3,16,'#e98a4e').p(3,27,'#e98a4e')}),
bas:cizim(17,54,g=>{const a='#cf1f35',b='#96132a';g.r(6,1,4,6,KOYU).r(4,2,2,1,'#b9bcc6').r(4,5,2,1,'#b9bcc6').r(10,2,2,1,'#b9bcc6').r(10,5,2,1,'#b9bcc6').e(8,44,6.6,8,a).e(3.4,36,1.9,5,a).e(12.6,38,1.8,4,b).e(11.5,45,3,6,b).r(7,7,3,33,KOYU).r(8,7,1,33,'#6d6675');for(let y=11;y<38;y+=5)g.p(8,y,'#fff');g.r(5,41,6,2,KOYU).r(5,45,6,2,KOYU).r(5,49,5,1,'#d6d8e0').p(12,46,'#e8b0b8').p(12,49,'#e8b0b8').r(3,38,1,4,'#f2707f').r(4,43,1,3,'#f2707f')})};
/* sulu boya tablo: üç kırmızı-altın çiçek */
const TABLO=(()=>{const g=new G(26,22);g.r(0,0,26,22,OUT).r(1,1,24,20,'#b9743f').r(2,2,22,18,'#7a4a34').r(3,3,20,16,'#f6f0e4');
 g.r(13,12,1,7,'#7a4a34').r(12,14,1,2,'#7a4a34').p(14,11,'#7a4a34').p(15,10,'#7a4a34').p(11,13,'#7a4a34').e(12,9,2.5,1.6,'#3f7a3c').e(14,13,1.8,1.3,'#2c5f36').p(10,11,'#6fa35a').p(16,12,'#6fa35a');
 [[8,11,3,2.7],[18,9,3,2.7],[13,5,3.2,1.7]].forEach(([x,y,a,b])=>{g.e(x,y,a,b,'#c9364a');g.e(x-1,y-1,1.2,1,'#e2707c');g.r(x-1,y+1,2,1,'#e8b23c').p(x+1,y,'#e8b23c')});[[5,6],[20,14],[7,16],[18,16]].forEach(([x,y],i)=>g.p(x,y,i%2?'#e8b23c':'#c9364a'));return g})();
/* kahve bardakları: sınav yaklaştıkça çoğalır (en çok 5) */
const BARDAK={o:[[50,73],[55,73],[17,73],[50,68],[55,68]],sen:[[73,73],[78,73],[111,73],[73,68],[78,68]]};
/* sınav günü: bardaklar kalkar, odanın köşesinde alev yanar (biri sol, öbürü sağ köşe) */
const ALEV=[0,1,2].map(k=>cizim(13,20,g=>{const d=[0,1,-1][k];
 g.e(6,12,4.6,4.6,'#e2452f').e(6+d*.5,8,3,4,'#e2452f').r(6+d,2+(k==1?1:0),1,4,'#e2452f').r(5+d,4,2,3,'#e2452f').r(k==2?2:10,6+k,1,3,'#e2452f');
 g.e(6,13,3.2,3.4,'#f7902f').e(6-d*.5,9.5,1.8,2.8,'#f7902f').e(6,14,1.9,2.2,'#ffd04a').p(6+d,11,'#ffd04a').r(5,14,2,2,'#fff3c4');
 g.r(1,16,11,3,'#8d8794').r(1,16,11,1,'#b5afbd').r(9,17,3,2,'#6f6978')}));
function bardaklar(x,k,n,T){if(n=='alev'){const X=k=='o'?8:123,f=Math.floor(T*6)%3;x.globalAlpha=.13+.04*Math.sin(T*7);x.fillStyle='#ffb347';x.beginPath();x.arc(X,96,15,0,7);x.fill();x.globalAlpha=1;spr(x,ALEV[f],X,106,1);return}BARDAK[k].slice(0,n).forEach(([a,b],i)=>{const R_=(p,q,w,h,f)=>{x.fillStyle=f;x.fillRect(a+p,b+q,w,h)};R_(0,-4,4,5,OUT);R_(0,-4,4,4,k=='o'?'#a02a4c':'#4d68a8');R_(0,-4,1,4,k=='o'?'#c9506f':'#7590cc');R_(4,-3,1,2,OUT);R_(0,-4,4,1,'#4a2a1c');if(i==n-1){x.globalAlpha=.55;for(let j=0;j<3;j++)R_(1+Math.round(1+Math.sin(T*2+j*1.3)),-6-j*2,1,1,'#fff');x.globalAlpha=1}})}

/* elle boyanmış plak; müzik çalarken döner */
const PLAK=(()=>{const g=new G(23,23);g.e(11,11,11,11,OUT).e(11,11,10,10,'#25222b');for(let i=0;i<40;i++){const a=i*Math.PI/20;g.p(11+8.4*Math.cos(a),11+8.4*Math.sin(a),'#3b3742')}g.e(11,11,3.6,3.6,'#2f62c0');
 for(let i=2;i<21;i++)g.p(9+i*.2,i,'#f3e29a');[[7,3],[12,4],[6,6],[13,7],[8,16],[14,15],[9,19],[14,18]].forEach(([x,y],i)=>{g.p(x,y,i%2?'#c9364a':'#f3e29a');g.p(x+1,y,i%2?'#f3e29a':'#c9364a');g.p(x,y+1,'#8e2130')});g.p(11,11,'#fff3dc');return g})();
function plak(x,X,Y,a){const c=Math.cos(a),s=Math.sin(a);for(let j=-11;j<=11;j++)for(let i=-11;i<=11;i++){if(i*i+j*j>121)continue;const q=PLAK.g(Math.round(11+i*c+j*s),Math.round(11-i*s+j*c));if(q){x.fillStyle=q;x.fillRect(X+i,Y+j,1,1)}}}

/* gökyüzü: saat dilimi ve hava */
const bulutlar=['#ffffff','gri'].map(c=>{const g=new G(34,14),f=c=='gri'?'#b4b8c8':c;g.e(10,9,8,4,f).e(18,6,7,5.5,f).e(25,9,7,4,f);if(c=='gri')g.d.forEach((q,k)=>{if(q&&(k/34|0)>8)g.d[k]='#8f93a8'});return resim(g,document.createElement('canvas'))});
/* on=true yalnızca öndeki yağış, false arka plan. Büyük alanda bulut ve yağış alana göre çoğalır */
function gok(x,w,h,dilim,hava,t,on){const T=still?0:t/1000,b=w>=150,kat=b?w*h/87000:1,yag=hava=='yagmur'||hava=='kar';
 if(!on){if(dilim=='gece'&&!yag)for(let i=0;i<Math.round(9*kat);i++)if(Math.sin(T+i*2)>-.8)star(x,hash(i,21)*w|0,hash(i,22)*h*.8|0,1+i%2,'#ffd978');
  if(!yag){const r=b?11:6,X=w*.13|0,Y0=b?34:h*.3|0;x.fillStyle=dilim=='gece'?'#fff3c8':dilim=='aksam'?'#ff8f5a':'#ffc93c';for(let j=-r;j<=r;j++)for(let i=-r;i<=r;i++)if(i*i+j*j<=r*r&&!(dilim=='gece'&&(i-r*.5)**2+(j+r*.3)**2<r*r*.7))x.fillRect(X+i,Y0+j,1,1)}
  if(hava!='acik'){const n=b?(yag?11:7):(yag?4:2);x.globalAlpha=dilim=='gece'?.45:.95;for(let i=0;i<n;i++){const X=((hash(i,31)*w+T*(2+i%3))%(w+40)-36)|0,Y0=b?4+hash(i,32)*h*(yag?.42:.6)|0:hash(i,32)*h*.4-3|0;x.drawImage(bulutlar[yag?1:0],X,Y0)}x.globalAlpha=1}}
 if(yag){const n=Math.round((b?46:14)*kat);for(let i=0;i<n;i++){if(b&&(i%3==0)!=!!on)continue;if(!b&&on)continue;const s=.6+hash(i,41)*.7;if(hava=='yagmur'){x.fillStyle=dilim=='gece'?'#8fb4e0':'#5f8fc4';x.fillRect(hash(i,42)*w|0,(hash(i,43)*h+T*130*s)%h|0,1,b?6:4)}else{x.fillStyle='#fff';x.fillRect((hash(i,42)*w+4*Math.sin(T*.7+i)+w)%w|0,(hash(i,43)*h+T*15*s)%h|0,2,2)}}}}
function gokCiz(c,k,dilim,hava,now){const w=Math.ceil(innerWidth/k),h=Math.ceil(innerHeight/k);if(c.width!=w||c.height!=h){c.width=w;c.height=h;c.style.width=w*k+'px';c.style.height=h*k+'px'}const x=c.getContext('2d');x.clearRect(0,0,w,h);gok(x,w,h,dilim,hava,now,false)}
const TON={gece:'rgba(28,22,84,.42)',aksam:'rgba(230,100,60,.14)',sabah:'rgba(255,170,150,.10)'};
const isik=(x,X,Y,r,a=.2)=>{x.fillStyle=`rgba(255,214,110,${a})`;for(const k of[r,r*.6])for(let j=-k|0;j<=k;j++){const q=Math.sqrt(k*k-j*j)|0;x.fillRect(X-q,Y+j,2*q,1)}};

let cur=new Date().getMonth(),from=cur,t0=-1e9,drawn='';
const DUR=still?1:1500,ara=Object.assign(document.createElement('canvas'),{width:W,height:H});
/* yakin: yalnızca bahçeyi gösteren kesit */
const KES={x:CX-86,y:3,w:172,h:122};
/* elle çevirme: tut -> kay (yavaşlayarak döner) -> otur (en yakın aya yerleşir) -> bit (bahçe büyür) */
let elle=null;
const enYakin=q=>N.reduce((b,n,i)=>dot(q[2],n)>dot(q[2],N[b])?i:b,0);
function elleBasla(){elle={q:elle?elle.q:dur(cur),g:elle?elle.g:1,rest:elle?elle.rest:dur(cur),faz:'tut',w:[0,0],son:performance.now(),m:cur}}
function elleCevir(dx,dy,ms){const a=Math.hypot(dx,dy);if(!a||!elle)return;let q=dondur(elle.q,[dy/a,dx/a,0],a);const n=norm(q[2]),u=norm(q[1].map((v,i)=>v-n[i]*dot(q[1],n)));elle.q=[cross(u,n),u,n];
 const k=Math.min(1,ms/60),d=Math.max(ms,4)/1000;elle.w=elle.w.map((w,i)=>w*(1-k)+(i?dy:dx)/d*k)}
function elleBirak(durdu){if(!elle)return;const s=Math.hypot(...elle.w);if(durdu||still)elle.w=[0,0];else if(s>16)elle.w=elle.w.map(w=>w*16/s);elle.faz='kay'}
function elleAdim(now,otur){const e=elle,dt=Math.min(.05,(now-e.son)/1000);e.son=now;
 if(e.faz!='bit')e.g=Math.max(0,e.g-dt/.16);
 if(e.faz=='kay'){const s=Math.hypot(...e.w);if(s>2.2){e.q=dondur(e.q,[e.w[1]/s,e.w[0]/s,0],s*dt);e.w=e.w.map(w=>w*Math.exp(-1.9*dt))}
  else{const m=enYakin(e.q),hedef=dur(m),[ax,an]=fark(e.q,hedef);yonSec(hedef,now,m);e.rest=hedef;e.A=e.q;e.ax=ax;e.an=an;e.m=m;e.t=0;e.T=still?.01:Math.max(.35,Math.min(.85,3*an/Math.max(s,1.5)));e.faz='otur';otur(m)}}
 else if(e.faz=='otur'){e.t+=dt/e.T;if(e.t>=1){e.q=e.rest;e.faz='bit'}else e.q=dondur(e.A,e.ax,e.an*(1-(1-e.t)**3))}
 else if(e.faz=='bit'){e.g=Math.min(1,e.g+dt/.35);if(e.g>=1){elle=null;drawn=''}}}
let duran=-1,donZ=0,donA,donB;
function zarCiz(now,listeler,kum,dilim,hava,yakin){let t=Math.min(1,(now-t0)/DUR),g=1,m=cur,dy=0;
 if(t<1){if(donZ!=t0){donZ=t0;donA=dur(from);donB=dur(cur);duran=cur}}else if(!elle&&duran!=cur){duran=cur;GEC.fill(null);yonSec(dur(cur),null,cur,0)}
 let rest=dur(cur),q=rest;
 if(t<1){if(t<.18){g=1-t/.18;q=rest=donA;m=from}else if(t<.75){let r=(t-.18)/.57;r=r*r*(3-2*r);g=0;q=between(donA,donB,r);yonSec(donB,now,cur);dy=-Math.round(16*Math.sin(Math.PI*r))}else g=1-(1-(t-.75)/.25)**2}
 if(elle){q=elle.q;g=elle.g;m=elle.m;dy=0;rest=elle.rest;duran=cur;if(g==0&&(elle.faz=='tut'||elle.faz=='kay'))yonSec(q,now)}
 const key=t<1||elle?now:'s'+cur;if(key!==drawn){solid(0,m,q,g,dy,rest,now);drawn=key}
 const B=buf[0],x=B.x,a=ara.getContext('2d');a.globalCompositeOperation='source-over';a.clearRect(0,0,W,H);a.drawImage(B.off,0,0);garden(a,m,g,listeler[m]||[],kum[m]);
 if(TON[dilim]){a.globalCompositeOperation='source-atop';a.fillStyle=TON[dilim];a.fillRect(0,0,W,H)}
 const w=yakin?KES.w:W,h=yakin?KES.h:H,ox=yakin?KES.x:0,oy=yakin?KES.y:0;if(B.c.width!=w){B.c.width=w;B.c.height=h}
 x.clearRect(0,0,w,h);x.save();x.translate(-ox,-oy);x.drawImage(ara,0,0);
 if(dilim=='gece'&&g>.95){if(kum[m]>=30)isik(x,px(145),py(63)-21,13);if(kum[m]>=500){const a=px(95)+2,b=py(67)-14;x.fillStyle='#ffd978';x.fillRect(a,b,3,3);x.fillRect(a+4,b,3,3);x.fillRect(a,b+4,3,2);x.fillRect(a+4,b+4,3,2);isik(x,a+3,b+3,9,.16)}}
 if((hava=='acik'||hava=='bulutlu')&&(FX[m]=='yaprak'||FX[m]=='isik'))fx(x,m,now,true);
 if(kelebekVar&&m==new Date().getMonth()&&g>.95)kelebek(x,now);
 x.restore();gok(x,w,h,dilim,hava,now,true)}

/* çalışma odası: masada iki avatar, ortada büyüyen çiçek */
const GOK={sabah:'#ffd9c4',gunduz:'#a9d8ee',aksam:'#f2a07e',gece:'#262250'};
const kalpSekil=(R_,X,Y,b)=>{X=Math.round(X);Y=Math.round(Y);if(!b){R_(X-2,Y-1,2,2,'#e2536d');R_(X+1,Y-1,2,2,'#e2536d');R_(X-2,Y,5,1,'#e2536d');R_(X-1,Y+1,3,1,'#e2536d');R_(X,Y+2,1,1,'#e2536d');return}
 [[-3,-4,3],[1,-4,3],[-4,-3,9],[-4,-2,9],[-4,-1,9],[-3,0,7],[-2,1,5],[-1,2,3],[0,3,1]].forEach(([a,j,w])=>{R_(X+a-1,Y+j,w+2,1,OUT);R_(X+a,Y+j-1,w,1,OUT);R_(X+a,Y+j+1,w,1,OUT)});[[-3,-4,3],[1,-4,3],[-4,-3,9],[-4,-2,9],[-4,-1,9],[-3,0,7],[-2,1,5],[-1,2,3],[0,3,1]].forEach(([a,j,w])=>R_(X+a,Y+j,w,1,'#e2536d'));R_(X-3,Y-3,2,2,'#ffc2d2')};
/* kalp: gönderenden öbürüne uçar (1,2 sn), sonra başının üstünde küçük kalpler yükselir */
const KALP=4500,kalpCiz=(x,R_,kim,g)=>{const a=kim=='o'?42:90,b=132-a;if(still)return kalpSekil(R_,b,46,1);if(g<1200){const r=g/1200,e=r*r*(3-2*r);return kalpSekil(R_,a+(b-a)*e,48-26*Math.sin(Math.PI*r),1)}
 const h=(g-1200)/(KALP-1200);x.globalAlpha=Math.min(1,(1-h)*2);kalpSekil(R_,b,47-Math.round(2*Math.abs(Math.sin(g/260))),1);for(let i=0;i<5;i++){const t=h*1.5-i*.13;if(t<=0||t>=1)continue;x.globalAlpha=1-t;kalpSekil(R_,b+[-9,8,-4,11,-12][i]+2*Math.sin(t*7+i),46-t*26,0)}x.globalAlpha=1};
function oda(c,m,k,ikili,dilim,hava,muzik,now,kahve,tek,kalpler=[]){const kiz=ikili||tek=='o',erkek=ikili||tek=='sen';if(c.width!=132){c.width=132;c.height=118}const x=c.getContext('2d'),R_=(a,b,w,h,f)=>{x.fillStyle=f;x.fillRect(a,b,w,h)},T=still?0:now/1000,lamba=dilim=='gece'||dilim=='aksam'||hava=='yagmur',koy=(n,X,ayak)=>{const g=OZEL[n];spr(x,g,X+(g.w>>1),ayak,1)};
 R_(0,0,132,118,'#ecd0a2');for(let i=0;i<132;i+=16)R_(i,0,1,89,'#e0bf8c');R_(0,86,132,3,'#c99a66');R_(0,89,132,29,'#a8683c');for(let i=5;i<132;i+=26)R_(i,90,1,28,'#94593b');R_(16,101,102,14,'#e9ddd6');R_(18,103,98,10,'#d8c6c2');
 /* pencere */R_(37,6,58,34,OUT);R_(38,7,56,32,'#8a5a3c');x.save();x.beginPath();x.rect(41,10,50,26);x.clip();x.translate(41,10);let f=GOK[dilim];if(hava=='yagmur'||hava=='kar')f=`rgb(${mix(col(f),dilim=='gece'?[50,50,80]:[160,170,190],.55).map(Math.round)})`;R_(0,0,50,26,f);gok(x,50,26,dilim,hava,now,false);x.restore();R_(65,10,2,26,'#8a5a3c');R_(35,39,62,3,'#7a4a34');
 /* her vakitte başka eşyalar */if(muzik)plakAci+=still?0:.035;const raf=X=>{R_(X,44,34,2,'#7a4a34');R_(X,46,34,1,'#5c3529')};
  if(dilim=='gunduz'){spr(x,TABLO,17,27,1);R_(16,31,3,2,'#5c3529');koy('corap',10,49);raf(98);koy('kurabiye',106,44)}
 if(dilim=='sabah'){raf(0);koy('piramit',1,44);koy('kamera',16,44);raf(98);koy('ytu',106,44)}
 if(dilim=='aksam'){koy('keman',10,46);koy('bas',106,60)}
 if(dilim=='gece'){plak(x,17,22,plakAci);raf(98);koy('lego',101,44);koy('nota',117,44)}
 x.save();x.translate(10,17);
 const kisi=(g,X,faz,gy)=>{const b=Math.sin(T*1.6+faz)>.3?1:0,Y0=38+b;for(let j=0;j<20;j++)for(let i=0;i<g.w;i++){const q=g.d[j*g.w+i];if(q)R_(X+i,Y0+j,1,1,q)}if((T+faz)%3.7<.16){R_(X+5,Y0+gy,1,2,'#ffdcc4');R_(X+10,Y0+gy,1,2,'#ffdcc4');R_(X+5,Y0+gy+1,1,1,OUT);R_(X+10,Y0+gy+1,1,1,OUT)}};
 if(kiz)kisi(girl,24,0,6);if(erkek)kisi(boy,72,1.9,7);
 /* masa */R_(5,57,102,6,OUT);R_(6,58,100,3,'#d29a63');R_(6,61,100,2,'#b9743f');for(const a of[9,99]){R_(a-1,63,6,20,OUT);R_(a,63,4,19,'#a8683c')}
 const defter=(X,faz)=>{R_(X-1,55,14,4,OUT);R_(X,55,6,3,'#fff');R_(X+6,55,6,3,'#efe6f5');R_(X+1,56,4,1,'#b9b3c6');const e=Math.round(2+2*Math.sin(T*5+faz));R_(X+6+e,54,2,2,'#ffdcc4');R_(X+8+e,51,1,3,'#f6b53a')};if(kiz)defter(26,0);if(erkek)defter(74,2);
 const lmb=(X,c1,yon)=>{if(lamba)isik(x,X+yon*4,50,9,.2);R_(X-2,56,5,2,c1);R_(X,48,1,8,c1);R_(yon>0?X:X-4,45,5,3,c1);if(lamba)R_(yon>0?X+1:X-3,48,3,1,'#fff3b0')};if(kiz)lmb(16,'#c0394f',1);if(erkek)lmb(96,'#3d4f7c',-1);
 const p=bitki(m,k);for(let j=0;j<p.h;j++)for(let i=0;i<p.w;i++){const q=p.d[j*p.w+i];if(q)R_(48+i,28+j,1,1,q)}R_(51,50,11,2,OUT);R_(52,51,9,7,OUT);R_(52,51,9,1,'#e08a5a');R_(53,52,7,5,'#c8622b');
 if(muzik){const y=(T*6)%16,X=dilim=='gece'?21+Math.round(2*Math.sin(T*2)):76+Math.round(2*Math.sin(T*2));x.globalAlpha=Math.max(0,1-y/16);R_(X,1-y,1,5,OUT);R_(X-2,5-y,3,2,OUT);R_(X+1,1-y,2,1,OUT);x.globalAlpha=1}
 x.restore();if(kiz)bardaklar(x,'o',kahve.o,T);if(erkek)bardaklar(x,'sen',kahve.sen,T);
 if(dilim=='gece'){x.fillStyle='rgba(28,22,84,.16)';x.fillRect(0,0,132,118)}
 for(const q of kalpler)kalpCiz(x,R_,q.kim,now-q.t)}
let plakAci=0;

/* tablo çiçekleri, hep pembe: küçük çiçek, normal çiçek, sarılı buket, büyük buket */
function gunCicek(s){const g=new G(26,26),P='#f28bab',A='#ffc2d2',K='#c9506f',Y='#5c9a55',Z='#7cb65a';
 const cic=(x,y,r,c=P)=>{for(let i=0;i<5;i++){const a=-Math.PI/2+i*Math.PI*.4;g.e(x+r*Math.cos(a),y+r*Math.sin(a),r*.75,r*.75,c)}g.e(x,y,r*.5,r*.5,'#ffe08a')};
 if(s==1){g.r(13,15,1,8,Y).r(14,19,2,1,Z).r(12,12,3,3,P).r(13,11,1,5,P).r(11,13,5,1,P).p(13,13,'#ffe08a');return g.o()}
 if(s==2){g.r(13,13,1,11,Y).r(14,20,3,1,Z).p(16,19,Z).r(10,18,3,1,Z).p(10,17,Z);cic(13,8,4);return g.o()}
 const b=s==4;g.e(6,b?10:11,3,2,Y).e(20,b?10:11,3,2,Y).e(13,b?3:6,2,2,Y);
 for(let j=0;j<9;j++){const w=Math.round((b?9:7.5)-j*.8);g.r(13-w,12+j,2*w+1,1,'#fff1e6').r(13+Math.round(w*.3),12+j,w-Math.round(w*.3)+1,1,'#f3d3d6')}
 g.r(11,21,5,1,'#fff1e6').r(10,22,7,2,'#f3d3d6');
 if(b){[[7,10,P],[19,10,P],[10,5,A],[16,5,A],[13,10,K]].forEach(([x,y,c])=>cic(x,y,2.6,c));g.r(10,20,7,1,'#7b1e3a').r(8,19,2,3,'#a83255').r(17,19,2,3,'#a83255').r(12,19,3,3,'#7b1e3a')}
 else{[[9,10,A],[17,10,A],[13,8,P]].forEach(([x,y,c])=>cic(x,y,2.6,c));g.r(11,20,5,1,K)}
 return g.o()}
/* sprite -> <canvas> */
function resim(g,c){c.width=g.w;c.height=g.h;const x=c.getContext('2d');g.d.forEach((k,i)=>{if(k){x.fillStyle=k;x.fillRect(i%g.w,i/g.w|0,1,1)}});return c}
