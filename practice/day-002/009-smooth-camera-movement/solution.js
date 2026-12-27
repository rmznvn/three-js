// Smooth camera movement — reconstructed reference implementation.
// See README.md and handbook chapter 03 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Blend toward the desired position with 1−exp(−λΔt).
  const m=ball(T,scene,.6);controls.enabled=false;return (t,dt)=>{m.position.set(3*Math.cos(t),0,3*Math.sin(t));camera.position.lerp(m.position.clone().add(new T.Vector3(5,4,7)),1-Math.exp(-3*dt));controls.target.copy(m.position);};
}
