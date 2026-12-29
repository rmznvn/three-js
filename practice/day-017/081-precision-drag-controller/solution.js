import {box,ground,label,dragOnPlane} from '../interaction-tools.js';
export default function build(context) {
  const {scene,renderer}=context;ground(scene,14);
  const cube=box(scene,0,.75,0,1.5,1.5,1.5);
  const info=label(renderer,'Drag cube · Y = 0.75 · drag empty space to orbit');
  dragOnPlane(context,[cube],(mesh,p)=>{
    // The ray hits a plane at the original center height.
    mesh.position.x=p.x;mesh.position.z=p.z;
    info.textContent='Position: '+mesh.position.toArray().map(x=>x.toFixed(2)).join(', ');
  });
}
