import {panel,onPageExit,createPool} from '../core.js';
export default function build({THREE,scene,renderer}) {
  const root=new THREE.Group();scene.add(root);const items=[];
  let allocated=0,disposed=0;
  const pool=createPool(()=>{
    allocated++;
    const geometry=new THREE.DodecahedronGeometry(.45);
    const material=new THREE.MeshStandardMaterial({color:0x34d399});
    return {geometry,material,dispose(){geometry.dispose();material.dispose();disposed++;}};
  });
  const ui=panel(renderer,'104 · Resource ownership');
  function sync(){ui.status('Meshes: '+items.length+' · shared resource sets alive: '+(pool.count?1:0)+' · created: '+allocated+' · disposed: '+disposed);}
  function add(){
    if(items.length>=24)return;
    const lease=pool.acquire();
    const {geometry,material}=lease.resource;
    const mesh=new THREE.Mesh(geometry,material);
    const i=items.length;mesh.position.set((i%6-2.5)*1.2,.8,Math.floor(i/6)*1.2-1.8);
    root.add(mesh);items.push({mesh,lease});sync();
  }
  function remove(){
    const item=items.pop();if(!item)return;
    root.remove(item.mesh);item.lease.release();sync();
  }
  ui.button('Add mesh',add);ui.button('Remove mesh',remove);ui.button('Clear all',()=>{while(items.length)remove();});
  for(let i=0;i<6;i++)add();
  onPageExit(()=>{while(items.length)remove();root.removeFromParent();ui.dispose();});
  return (_elapsed,dt)=>items.forEach(({mesh})=>mesh.rotation.y+=Math.min(dt,.1)*.5);
}
