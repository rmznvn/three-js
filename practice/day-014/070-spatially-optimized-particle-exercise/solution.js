// Spatially optimized particle exercise — reconstructed reference implementation.
// See README.md and handbook chapter 15 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Floor positions by cell size; query 27 adjacent cells in 3D; verify true distance.
  const n=450,cell=1,ps=Array.from({length:n},()=>ball(T,scene,.07)),base=ps.map(()=>new T.Vector3((Math.random()-.5)*10,(Math.random()-.5)*6,(Math.random()-.5)*10));return t=>{const map=new Map(),coord=p=>[Math.floor(p.x/cell),Math.floor(p.y/cell),Math.floor(p.z/cell)];ps.forEach((m,i)=>{m.position.copy(base[i]).add(new T.Vector3(.3*Math.sin(t+i),0,.3*Math.cos(t+i)));let key=coord(m.position).join(',');if(!map.has(key))map.set(key,[]);map.get(key).push(m);});ps.forEach(m=>{let [x,y,z]=coord(m.position),hit=false;for(let dx=-1;dx<=1&&!hit;dx++)for(let dy=-1;dy<=1&&!hit;dy++)for(let dz=-1;dz<=1&&!hit;dz++)for(let p of map.get([x+dx,y+dy,z+dz].join(','))||[])if(p!==m&&p.position.distanceToSquared(m.position)<.25){hit=true;break;}m.material.color.set(hit?0xf0ad5f:0x629fe6);});};
}
