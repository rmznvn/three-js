// Interactive ripple field — reconstructed reference implementation.
// See README.md and handbook chapter 13 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Use distance from clicked origin and elapsed time for spatially delayed waves.
  const q=groundPointer(ctx),ms=Array.from({length:225},(_,i)=>{let m=ball(T,scene,.1);m.position.set((i%15-7)*.5,0,(Math.floor(i/15)-7)*.5);return m;});let start=-100,origin=new T.Vector3(),last=0;renderer.domElement.addEventListener('click',()=>{if(q.active){start=last;origin.copy(q.point);}});return t=>{last=t;ms.forEach(m=>{let d=Math.hypot(m.position.x-origin.x,m.position.z-origin.z),u=t-start-d*.22;m.position.y=u>0?.9*Math.sin(u*8)*Math.exp(-u*2-d*.15):0;});};
}
