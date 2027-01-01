import {panel,onPageExit,disposeOwned} from '../core.js';
// Procedural mock loader with deliberately different latencies; no remote asset.
function loadProduct(THREE,name,signal){
  const delay=name==='Copper'?1000:200;
  return new Promise((resolve,reject)=>{
    if(signal.aborted){reject(new DOMException('Aborted','AbortError'));return;}
    const abort=()=>{clearTimeout(timer);reject(new DOMException('Aborted','AbortError'));};
    const timer=setTimeout(()=>{
      signal.removeEventListener('abort',abort);
      const group=new THREE.Group();
      const color=name==='Copper'?0xc78455:0x77b5dd;
      const geom=name==='Copper'?new THREE.TorusKnotGeometry(.75,.23,96,16):new THREE.IcosahedronGeometry(1,1);
      const mesh=new THREE.Mesh(geom,new THREE.MeshStandardMaterial({color,roughness:.32,metalness:.45}));
      mesh.position.y=1.4;group.add(mesh);resolve(group);
    },delay);
    signal.addEventListener('abort',abort,{once:true});
  });
}
export default function build({THREE,scene,renderer}) {
  const ui=panel(renderer,'105 · Asynchronous showroom');
  let current=null, requestId=0, controller=null, closed=false;
  async function select(name){
    const id=++requestId;controller?.abort();controller=new AbortController();
    ui.status('Loading '+name+' · request '+id);
    try {
      const next=await loadProduct(THREE,name,controller.signal);
      if(closed||id!==requestId){disposeOwned(next);return;}
      if(current)disposeOwned(current);
      current=next;scene.add(current);ui.status('Showing '+name+' · request '+id);
    }catch(e){if(e.name!=='AbortError'&&!closed&&id===requestId)ui.status('Load failed: '+e.message);}
  }
  ui.button('Copper (slow)',()=>select('Copper'));ui.button('Blue (fast)',()=>select('Blue'));
  ui.button('Race test',()=>{select('Copper');select('Blue');});
  select('Blue');
  onPageExit(()=>{closed=true;requestId++;controller?.abort();if(current)disposeOwned(current);ui.dispose();});
  return (_elapsed,dt)=>{if(current)current.rotation.y+=Math.min(dt,.1)*.45;};
}
