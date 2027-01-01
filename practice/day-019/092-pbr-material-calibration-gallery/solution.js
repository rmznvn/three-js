import {setupStudio} from '../studio.js';
import {panel,slider} from '../../day-018/asset-tools.js';
export default function build({THREE,scene,camera,renderer,controls}){
  setupStudio(THREE,scene,renderer);
  // Same geometry, base color and lighting; only PBR properties change.
  const geometry=new THREE.SphereGeometry(.53,36,24);
  for(let j=0;j<5;j++)for(let i=0;i<5;i++){
    const material=new THREE.MeshStandardMaterial({color:0x9caabd,roughness:i/4,metalness:j/4});
    const sphere=new THREE.Mesh(geometry,material);
    sphere.position.set((i-2)*1.3,(j-2)*1.3,0);scene.add(sphere);
  }
  camera.position.set(0,0,11);controls.target.set(0,0,0);controls.update();
  controls.enableRotate=false;
  const ui=panel(renderer);ui.label('Roughness → left to right · Metalness ↑ bottom to top');
  slider(ui,'Environment intensity',0,2,.05,1,v=>{scene.environmentIntensity=v;});
}
