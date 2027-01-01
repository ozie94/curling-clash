// Curling Clash — drag, aim, release. Closest stone to the button wins.
const c=document.createElement('canvas');c.width=900;c.height=560;document.body.append(c);
const x=c.getContext('2d')!;let stones:{x:number,y:number,vx:number,vy:number,team:number}[]=[];
let turn=0,drag:{x:number,y:number}|null=null,mouse={x:0,y:0};
const house={x:720,y:280};
function draw(){x.fillStyle='#dff3ff';x.fillRect(0,0,900,560);x.fillStyle='#fff';x.fillRect(40,60,820,440);
[110,75,40,14].forEach((r,i)=>{x.beginPath();x.arc(house.x,house.y,r,0,7);x.fillStyle=['#3b82f6','#fff','#ef4444','#fff'][i];x.fill();});
x.fillStyle='#111';x.font='bold 28px system-ui';x.fillText('CURLING CLASH',40,42);x.font='18px system-ui';
x.fillText(stones.length>=8?'Game over — closest stone wins!':`Team ${turn+1}: drag from the stone and release`,40,535);
const ready=stones.length<8&&stones.every(s=>Math.hypot(s.vx,s.vy)<.05);
if(ready){x.beginPath();x.arc(140,280,22,0,7);x.fillStyle=turn?'#facc15':'#ef4444';x.fill();x.stroke();}
for(const s of stones){x.beginPath();x.arc(s.x,s.y,22,0,7);x.fillStyle=s.team?'#facc15':'#ef4444';x.fill();x.stroke();
x.beginPath();x.arc(s.x,s.y,9,0,7);x.fillStyle='#e5e7eb';x.fill();}
if(drag){x.beginPath();x.moveTo(140,280);x.lineTo(mouse.x,mouse.y);x.strokeStyle='#111';x.lineWidth=3;x.stroke();x.lineWidth=1;}}
function step(){for(const s of stones){s.x+=s.vx;s.y+=s.vy;s.vx*=.985;s.vy*=.985;if(Math.hypot(s.vx,s.vy)<.05){s.vx=s.vy=0;}}
for(let i=0;i<stones.length;i++)for(let j=i+1;j<stones.length;j++){const a=stones[i],b=stones[j],dx=b.x-a.x,dy=b.y-a.y,d=Math.hypot(dx,dy);
if(d>0&&d<44){const nx=dx/d,ny=dy/d,p=(a.vx-b.vx)*nx+(a.vy-b.vy)*ny;if(p>0){a.vx-=p*nx;a.vy-=p*ny;b.vx+=p*nx;b.vy+=p*ny;}}}
draw();requestAnimationFrame(step);}
c.onpointerdown=e=>{if(stones.length<8)drag={x:e.offsetX,y:e.offsetY};};
c.onpointermove=e=>{mouse={x:e.offsetX,y:e.offsetY};};
c.onpointerup=e=>{if(!drag)return;const vx=(140-e.offsetX)/18,vy=(280-e.offsetY)/18;
if(Math.hypot(vx,vy)>1){stones.push({x:140,y:280,vx,vy,team:turn});turn=1-turn;}drag=null;};
step();
