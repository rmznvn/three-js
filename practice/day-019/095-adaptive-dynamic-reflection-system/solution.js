import {adaptiveFrequency,captureReady} from '../reflection-tools.js';
import {panel} from '../../day-018/asset-tools.js';
export default function build({THREE,scene,camera,renderer,controls}){
  renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1;
  const target=new THREE.WebGLCubeRenderTarget(128,{type:THREE.HalfFloatType,generateMipmaps:true,minFilter:THREE.LinearMipmapLinearFilter});
  const cube=new THREE.CubeCamera(.1,30,target);scene.add(cube);
  const center=new THREE.Mesh(new THREE.SphereGeometry(1.3,48,32),new THREE.MeshStandardMaterial({color:0xffffff,metalness:1,roughness:.13,envMap:target.texture}));
  scene.add(center);
  const palette=[0xff9d55,0x68d8f8,0x8befb1,0xd18cff,0xffdb70,0xfc8ea2];
  const orbiters=palette.map((color,i)=>{
    const shape=i%2?new THREE.IcosahedronGeometry(.55,0):new THREE.BoxGeometry(.8,.8,.8);
    const object=new THREE.Mesh(shape,new THREE.MeshBasicMaterial({color}));scene.add(object);return object;
  });
  // Geometric softbox panels provide a stable reflection in addition to the moving objects.
  for(const [x,y,z] of [[-5,4,1],[5,2,-3],[0,6,0]]){
    const light=new THREE.Mesh(new THREE.PlaneGeometry(3,3),new THREE.MeshBasicMaterial({color:new THREE.Color(0xffffff).multiplyScalar(3),side:THREE.DoubleSide}));
    light.position.set(x,y,z);light.lookAt(0,0,0);scene.add(light);
  }
  camera.position.set(5,3,8);controls.update();
  const ui=panel(renderer),info=ui.label('');
  let chosen=15,isAdaptive=false,last=-Infinity,windowStart=0,captured=0,actual=0;
  for(const hz of [5,15,30,60])ui.button(hz+' Hz',()=>{chosen=hz;isAdaptive=false;});
  ui.button('Adaptive',()=>{isAdaptive=true;});
  function capture(){
    const prior=center.visible;center.visible=false;
    try{cube.position.copy(center.position);cube.update(renderer,scene);}
    finally{center.visible=prior;}
  }
  return (time)=>{
    for(let i=0;i<orbiters.length;i++){
      const angle=2*Math.PI*i/orbiters.length+.6*time;
      const o=orbiters[i];o.position.set(3.2*Math.cos(angle),.5*Math.sin(2*angle),3.2*Math.sin(angle));o.rotation.set(.7*time+i,time,0);
    }
    const distance=camera.position.distanceTo(center.position);
    const rate=isAdaptive?adaptiveFrequency(distance):chosen;
    // At most one capture per frame. Missed intervals are never replayed after a pause.
    if(captureReady(time,last,rate)){
      last=time;capture();captured++;
    }
    const interval=time-windowStart;
    if(interval>=1){actual=captured/interval;captured=0;windowStart=time;}
    info.textContent=(isAdaptive?'Adaptive ':'Manual ')+rate+' Hz target · '+actual.toFixed(1)+' captures/s observed · '+(6*rate)+' theoretical face renders/s';
  };
}
