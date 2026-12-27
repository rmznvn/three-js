// Procedural bouncing ball chamber — reconstructed reference implementation.
// See README.md and handbook chapter 15 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Resolve penetration before reflecting a velocity component.
  const m=ball(T,scene,.35),v=new T.Vector3(2.1,1.3,1.7),wire=new T.Box3Helper(new T.Box3(new T.Vector3(-3,-3,-3),new T.Vector3(3,3,3)),0x8095ac);scene.add(wire);return(t,dt)=>{m.position.addScaledVector(v,Math.min(dt,.04));for(let k of ['x','y','z'])if(Math.abs(m.position[k])>2.65){m.position[k]=Math.sign(m.position[k])*2.65;v[k]*=-1;}};
}
