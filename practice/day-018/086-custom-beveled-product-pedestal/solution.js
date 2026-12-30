import { loadAsset,bounds,fitCamera,floor,panel,slider } from '../asset-tools.js';

export default async function build({THREE,scene,camera,renderer,controls}){
  const pedestal=await loadAsset('pedestal');
  const radius=.65;
  const sphere=new THREE.Mesh(new THREE.SphereGeometry(radius,40,24),new THREE.MeshStandardMaterial({color:0xe9aa57,metalness:.2,roughness:.27}));
  const display=new THREE.Group();display.add(pedestal,sphere);scene.add(display);floor(scene,10);
  const ui=panel(renderer),info=ui.label('');
  function place(){
    // Measure after the current world transform, including imported object offsets.
    const box=bounds(pedestal),center=box.getCenter(new THREE.Vector3());
    sphere.position.set(center.x,box.max.y+radius,center.z);
    info.textContent='Pedestal top: '+box.max.y.toFixed(2)+' · sphere bottom: '+(sphere.position.y-radius).toFixed(2);
  }
  slider(ui,'Height scale',.5,2,.1,1,value=>{pedestal.scale.y=value;place();});
  place();fitCamera(display,camera,controls,1.35);
  return time=>{sphere.rotation.y=time*.35;};
}
