// Procedural terrain landscape — reconstructed reference implementation.
// See README.md and handbook chapter 06 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Sample a continuous height function and compute normals; map vertex heights into color.
  const m=surface(T,scene,70,70,(u,v)=>{let x=(u-.5)*12,z=(v-.5)*12;return new T.Vector3(x,Math.sin(x*.7)*Math.cos(z*.8)+.25*Math.sin(3*x+z),z)});const a=m.geometry.attributes.position,c=[];for(let i=0;i<a.count;i++){let color=new T.Color().lerpColors(new T.Color(0x25485d),new T.Color(0xa4d88b),T.MathUtils.clamp((a.getY(i)+1.3)/2.6,0,1));c.push(color.r,color.g,color.b);}m.geometry.setAttribute('color',new T.Float32BufferAttribute(c,3));m.material.vertexColors=true;m.material.color.set(0xffffff);
}
