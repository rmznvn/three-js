// Uniform disk distribution — reconstructed reference implementation.
// See README.md and handbook chapter 07 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Transform a uniform sample with sqrt and compute polar coordinates.
  scatter(T,scene,2500,()=>{let r=4*Math.sqrt(Math.random()),a=Math.random()*6.283;return new T.Vector3(r*Math.cos(a),0,r*Math.sin(a));},p=>new T.Color().lerpColors(new T.Color(0xffbd70),new T.Color(0x3b83dc),p.length()/4));
}
