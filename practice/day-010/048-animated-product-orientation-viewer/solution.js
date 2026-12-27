// Animated product orientation viewer — reconstructed reference implementation.
// See README.md and handbook chapter 11 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Use quaternion slerp with time-based damping.
  const m=cube(T,scene,1.8);m.scale.set(1,.65,.35);const p=panel('Orientation'),q=new T.Quaternion();[['Front',0],['Side',Math.PI/2],['Back',Math.PI]].forEach(([title,a])=>button(p,title,()=>q.setFromAxisAngle(new T.Vector3(0,1,0),a)));return(t,dt)=>m.quaternion.slerp(q,1-Math.exp(-5*dt));
}
