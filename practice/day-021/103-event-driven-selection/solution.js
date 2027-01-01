import {panel,onPageExit,disposeOwned,createBus} from '../core.js';
export default function build({THREE,scene,renderer,camera}) {
  const root=new THREE.Group();scene.add(root);
  const geo=new THREE.BoxGeometry(1,1,1);
  const items=Array.from({length:5},(_,i)=>{
    const m=new THREE.Mesh(geo,new THREE.MeshStandardMaterial({color:0x7593b3}));
    m.position.set((i-2)*1.5,1,0);m.userData.id=i;root.add(m);return m;
  });
  const ui=panel(renderer,'103 · Selection events');
  const bus=createBus();let selected=null;
  const stopColor=bus.on('select',id=>{
    selected=id;
    items.forEach(m=>m.material.color.set(m.userData.id===id?0xfbbf24:0x7593b3));
  });
  const stopUI=bus.on('select',id=>ui.status(id===null?'Nothing selected':'Selected object '+(id+1)));
  const ray=new THREE.Raycaster(), pointer=new THREE.Vector2();
  const canvas=renderer.domElement;
  let down=null;
  function start(e){down=[e.clientX,e.clientY];}
  function choose(e){
    if(!down||Math.hypot(e.clientX-down[0],e.clientY-down[1])>5){down=null;return;}
    down=null;const r=canvas.getBoundingClientRect();
    pointer.set(2*(e.clientX-r.left)/r.width-1,1-2*(e.clientY-r.top)/r.height);
    ray.setFromCamera(pointer,camera);
    const hit=ray.intersectObjects(items,false)[0];
    bus.emit('select',hit?.object.userData.id??null);
  }
  canvas.addEventListener('pointerdown',start);canvas.addEventListener('pointerup',choose);
  ui.button('Clear selection',()=>bus.emit('select',null));bus.emit('select',null);
  onPageExit(()=>{canvas.removeEventListener('pointerdown',start);canvas.removeEventListener('pointerup',choose);stopColor();stopUI();bus.clear();disposeOwned(root);ui.dispose();});
  return (_elapsed,dt)=>{if(selected!==null)items[selected].rotation.y+=Math.min(dt,.1);};
}
