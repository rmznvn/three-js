import {createStudio} from '../studio.js';
import {stepTransition} from '../reflection-tools.js';
import {panel} from '../../day-018/asset-tools.js';
export default function build({THREE,scene,camera,renderer,controls}){
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1;
  // Bake both once; keep the two render targets alive for the life of this scene.
  const targets={cool:createStudio(THREE,renderer,false),warm:createStudio(THREE,renderer,true)};
  const state={active:'cool',requested:'cool',intensity:1};
  scene.environment=targets.cool.texture;
  const product=new THREE.Mesh(new THREE.TorusKnotGeometry(1.05,.36,160,20),new THREE.MeshStandardMaterial({color:0xabb7c4,metalness:1,roughness:.22}));
  scene.add(product);camera.position.set(5,3,7);controls.update();
  const ui=panel(renderer),info=ui.label('');
  ui.button('Cool',()=>{state.requested='cool';});ui.button('Warm',()=>{state.requested='warm';});
  return (_,dt)=>{
    if(stepTransition(state,dt))scene.environment=targets[state.active].texture;
    scene.environmentIntensity=state.intensity;
    info.textContent=state.active+' → '+state.requested+' · intensity '+state.intensity.toFixed(2);
  };
}
