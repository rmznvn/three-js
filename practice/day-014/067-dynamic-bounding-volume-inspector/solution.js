// Dynamic bounding volume inspector — reconstructed reference implementation.
// See README.md and handbook chapter 15 for requirements and mathematics.
import { ball,cube,line,scatter,surface,panel,slider,button,note,groundPointer,picker } from '../../../src/lab-tools.js';
export default function build(ctx) {
  const {THREE:T,scene,camera,renderer,controls}=ctx;
  // Recompute Box3 and transform the sphere bounds into world space.
  const m=cube(T,scene,1.5);m.scale.set(2,.6,1);const b=new T.Box3(),h=new T.Box3Helper(b,0xffb45b);scene.add(h);m.geometry.computeBoundingSphere();const sphere=new T.Mesh(new T.SphereGeometry(1,24,16),new T.MeshBasicMaterial({color:0x73c6e0,wireframe:true}));scene.add(sphere);return t=>{m.rotation.set(t*.4,t*.6,0);m.updateMatrixWorld(true);b.setFromObject(m);const s=m.geometry.boundingSphere.clone().applyMatrix4(m.matrixWorld);sphere.position.copy(s.center);sphere.scale.setScalar(s.radius);};
}
