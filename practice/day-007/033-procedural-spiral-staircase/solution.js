// Procedural spiral staircase — reconstructed reference implementation.
// See README.md and handbook chapter 06 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Position steps with sin/cos and increase Y linearly.
  for(let i=0;i<40;i++){let a=i*.35,m=cube(T,scene,1);m.scale.set(1.1,.17,.65);m.position.set(2*Math.cos(a),i*.16-3,2*Math.sin(a));m.rotation.y=-a;}
}
