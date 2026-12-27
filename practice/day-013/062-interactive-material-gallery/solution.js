// Interactive material gallery — reconstructed reference implementation.
// See README.md and handbook chapter 14 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Use raycast object list and restore non-selected material colors.
  const objects=Array.from({length:6},(_,i)=>{let m=ball(T,scene,.65,0x7b9fce);m.position.set((i%3-1)*2,0,(Math.floor(i/3)-.5)*2);m.material.roughness=i/5;m.material.metalness=(5-i)/5;return m;});const pick=picker(ctx,objects);return()=>{let h=pick.hit();objects.forEach(m=>m.material.emissive.set(m===h?.object?0x503810:0));if(h)note('roughness '+h.object.material.roughness.toFixed(2));};
}
