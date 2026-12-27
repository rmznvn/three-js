// Hierarchical planets — reconstructed reference implementation.
// See README.md and handbook chapter 04 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Nested groups compose local rotations.
  const g=new T.Group(), moonPivot=new T.Group();scene.add(g,ball(T,null,.7,0xf1a842));const p=ball(T,g,.45);p.position.x=3;g.add(moonPivot);moonPivot.position.x=3;ball(T,moonPivot,.15,0xe7dbe0).position.x=.9;return t=>{g.rotation.y=t*.5;moonPivot.rotation.y=t*2;};
}
