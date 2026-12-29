import * as THREE from 'three';

export function box(scene,x,y,z,w,h,d,color=0x78a6de){
  const mesh=new THREE.Mesh(new THREE.BoxGeometry(w,h,d),new THREE.MeshStandardMaterial({color}));
  mesh.position.set(x,y,z);mesh.userData.original=color;scene.add(mesh);return mesh;
}
export function ground(scene,size=12){
  const grid=new THREE.GridHelper(size,size,0x7894ac,0x35475d);scene.add(grid);return grid;
}
export function label(renderer,text){
  const el=document.createElement('div');
  Object.assign(el.style,{position:'absolute',top:'12px',left:'12px',background:'#172434e8',color:'#e6eef8',padding:'10px 14px',borderRadius:'6px',pointerEvents:'none',maxWidth:'85%',font:'14px system-ui'});
  el.textContent=text;renderer.domElement.parentElement.append(el);return el;
}
export function cursorRay(camera,canvas){
  const raycaster=new THREE.Raycaster(),ndc=new THREE.Vector2();
  return event=>{
    const r=canvas.getBoundingClientRect();
    ndc.set((event.clientX-r.left)/r.width*2-1,1-(event.clientY-r.top)/r.height*2);
    camera.updateMatrixWorld();raycaster.setFromCamera(ndc,camera);return raycaster;
  };
}
export function setHighlight(mesh,on){
  mesh.material.color.set(on?0xffc166:mesh.userData.original);
}
// Listen in the capture phase, before OrbitControls receives pointerdown.
// Only intercept events belonging to an active editing gesture.
export function capturedGesture(canvas,controls,{start,move,end}){
  let id=null,wasEnabled=true;
  function down(e){
    if(id!==null||e.button!==0||!start(e))return;
    id=e.pointerId;wasEnabled=controls.enabled;controls.enabled=false;
    e.preventDefault();e.stopImmediatePropagation();canvas.setPointerCapture(id);
  }
  function motion(e){
    if(e.pointerId!==id)return;
    e.preventDefault();e.stopImmediatePropagation();move(e);
  }
  function finish(e){
    if(e.pointerId!==id)return;
    const held=id;id=null;
    controls.enabled=wasEnabled;
    try{end?.(e);}finally{if(canvas.hasPointerCapture(held))canvas.releasePointerCapture(held);}
    e.stopImmediatePropagation();
  }
  canvas.addEventListener('pointerdown',down,true);
  canvas.addEventListener('pointermove',motion,true);
  for(const type of ['pointerup','pointercancel','lostpointercapture'])canvas.addEventListener(type,finish,true);
}
export function dragOnPlane(context,objects,place,onEnd=()=>{}){
  const {scene,camera,renderer,controls}=context,canvas=renderer.domElement;
  const ray=cursorRay(camera,canvas),plane=new THREE.Plane(),offset=new THREE.Vector3(),hit=new THREE.Vector3();
  let selected=null;
  capturedGesture(canvas,controls,{
    start(e){
      scene.updateMatrixWorld(true);
      const first=ray(e).intersectObjects(objects,false)[0];
      if(!first)return false;
      selected=first.object;
      plane.setFromNormalAndCoplanarPoint(new THREE.Vector3(0,1,0),selected.position);
      if(!ray(e).ray.intersectPlane(plane,hit)){selected=null;return false;}
      offset.copy(selected.position).sub(hit);setHighlight(selected,true);return true;
    },
    move(e){
      if(!selected||!ray(e).ray.intersectPlane(plane,hit))return;
      place(selected,hit.clone().add(offset));
    },
    end(){
      if(selected){setHighlight(selected,false);onEnd(selected);}
      selected=null;
    }
  });
}
