import {box,ground,label,cursorRay,setHighlight} from '../interaction-tools.js';
export default function build({scene,camera,renderer}) {
  ground(scene,14);
  const cubes=[[-3,-2],[0,-3],[3,-2],[0,2]].map(([x,z],i)=>box(scene,x,.8,z,1.5,1.6,1.5,[0x6599d7,0x65b6a0,0x9f82c9,0xd79b65][i]));
  const wall=box(scene,0,1.5,0,3.7,3,.35,0x8795a8);
  const canvas=renderer.domElement,ray=cursorRay(camera,canvas),info=label(renderer,'Hover products · the gray wall blocks selection');
  let previous=null;
  function clear(){if(previous)setHighlight(previous,false);previous=null;}
  canvas.addEventListener('pointermove',e=>{
    scene.updateMatrixWorld(true);
    // The blocker must be in the same sorted query as the products.
    const first=ray(e).intersectObjects([...cubes,wall],false)[0];
    const next=first&&first.object!==wall?first.object:null;
    if(next!==previous){clear();previous=next;if(next)setHighlight(next,true);}
    info.textContent=next?'Product '+(cubes.indexOf(next)+1)+' · distance '+first.distance.toFixed(2):first?'Blocked by wall':'Hover products · the gray wall blocks selection';
  });
  canvas.addEventListener('pointerleave',()=>{clear();info.textContent='Hover products · the gray wall blocks selection';});
}
