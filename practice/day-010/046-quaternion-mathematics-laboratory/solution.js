// Quaternion mathematics laboratory — reconstructed reference implementation.
// See README.md and handbook chapter 11 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Use a normalized axis and half-angle; display quaternion values.
  const m=cube(T,scene,1.7);m.scale.z=.5;const p=panel('Quaternion'),a=slider(p,'Angle degrees',0,360,90,1);return()=>{m.quaternion.setFromAxisAngle(new T.Vector3(0,1,0),+a.value*Math.PI/180);note(m.quaternion.toArray().map(x=>x.toFixed(3)).join(', '));};
}
