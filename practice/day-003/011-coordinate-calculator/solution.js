// Coordinate calculator — reconstructed reference implementation.
// See README.md and handbook chapter 04 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Use getWorldPosition after the scene graph has updated.
  const g=new T.Group();scene.add(g);const m=cube(T,g,.7);m.position.x=2;return t=>{g.position.x=2*Math.sin(t);g.rotation.y=t;g.updateMatrixWorld(true);note('local '+m.position.toArray().map(n=>n.toFixed(1))+' | world '+m.getWorldPosition(new T.Vector3()).toArray().map(n=>n.toFixed(1)));};
}
