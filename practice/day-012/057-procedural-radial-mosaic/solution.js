// Procedural radial mosaic — reconstructed reference implementation.
// See README.md and handbook chapter 13 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Vary the count proportional to radius and offset alternate rings.
  for(let k=1;k<=5;k++){let count=k*8;for(let i=0;i<count;i++){let a=i*2*Math.PI/count+(k%2)*Math.PI/count,m=cube(T,scene,.4,k%2?0x619dda:0xeab75e);m.position.set(k*.8*Math.cos(a),0,k*.8*Math.sin(a));m.rotation.y=-a;m.scale.y=.2;}}
}
