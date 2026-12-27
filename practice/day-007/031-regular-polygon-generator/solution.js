// Regular polygon generator — reconstructed reference implementation.
// See README.md and handbook chapter 06 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Compute 2πi/N; dispose old geometry on updates.
  const p=panel('Polygon'),n=slider(p,'Sides',3,16,6,1),r=slider(p,'Radius',1,5,3,.1);let l=line(T,scene,[]);const update=()=>{let count=+n.value;l.geometry.dispose();l.geometry=new T.BufferGeometry().setFromPoints(Array.from({length:count+1},(_,i)=>new T.Vector3(+r.value*Math.cos(i*6.283185/count),0,+r.value*Math.sin(i*6.283185/count))));};n.oninput=r.oninput=update;update();
}
