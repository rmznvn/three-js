import {box,ground,label,cursorRay,setHighlight} from '../interaction-tools.js';
export default function build({scene,camera,renderer,controls}){
  ground(scene,14);
  // Offset sizes leave visible rims while central screen rays hit all objects.
  const objects=[box(scene,0,1,3,1.3,1.3,1.3,0x6ba0df),box(scene,0,1,0,2.1,2.1,1.3,0x76b4a1),box(scene,0,1,-3,2.9,2.9,1.3,0xa68cca)];
  camera.position.set(0,2,13);controls.target.set(0,1,0);controls.update();
  const canvas=renderer.domElement,ray=cursorRay(camera,canvas),info=label(renderer,'Click repeatedly on overlapping objects to cycle through depth');
  let selected=null,last=null,signature='',index=0,down=null;
  function reset(){last=null;signature='';index=0;}
  canvas.addEventListener('pointerdown',e=>{if(e.button===0)down={x:e.clientX,y:e.clientY};});
  canvas.addEventListener('pointermove',e=>{if(last&&Math.hypot(e.clientX-last.x,e.clientY-last.y)>5)reset();});
  canvas.addEventListener('pointerup',e=>{
    if(!down||Math.hypot(e.clientX-down.x,e.clientY-down.y)>5){down=null;reset();return;}
    down=null;scene.updateMatrixWorld(true);
    const seen=new Set(),hits=ray(e).intersectObjects(objects,false).filter(hit=>{if(seen.has(hit.object.id))return false;seen.add(hit.object.id);return true;});
    const key=hits.map(h=>h.object.id).join(',');
    const same=last&&Math.hypot(e.clientX-last.x,e.clientY-last.y)<=5&&key===signature;
    index=same&&hits.length?(index+1)%hits.length:0;
    if(selected)setHighlight(selected,false);
    selected=hits[index]?.object??null;
    if(selected)setHighlight(selected,true);
    last={x:e.clientX,y:e.clientY};signature=key;
    info.textContent=selected?'Hit '+(index+1)+' / '+hits.length+' · object '+(objects.indexOf(selected)+1)+' · distance '+hits[index].distance.toFixed(2):'No hits';
  });
  canvas.addEventListener('pointercancel',()=>{down=null;reset();});
}
