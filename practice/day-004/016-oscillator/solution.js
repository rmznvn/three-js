// Oscillator — reconstructed reference implementation.
// See README.md and handbook chapter 05 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Use A sin(2πft), where t is elapsed seconds.
  const m=ball(T,scene,.45);const p=panel('Oscillator');const A=slider(p,'Amplitude',.2,3,1.5,.1), f=slider(p,'Frequency',.2,2,.7,.1);return t=>{m.position.y=+A.value*Math.sin(2*Math.PI*+f.value*t);note('y = '+m.position.y.toFixed(2));};
}
