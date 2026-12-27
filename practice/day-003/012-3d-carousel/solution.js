// 3D carousel — reconstructed reference implementation.
// See README.md and handbook chapter 04 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Use uniformly spaced angles and lookAt for outward-facing cards.
  const g=new T.Group();scene.add(g);for(let i=0;i<8;i++){const a=i*Math.PI/4,m=cube(T,g,.7,0x639ddd);m.scale.set(1.5,2,.2);m.position.set(3*Math.cos(a),0,3*Math.sin(a));m.lookAt(m.position.clone().multiplyScalar(2));}return t=>g.rotation.y=t*.4;
}
