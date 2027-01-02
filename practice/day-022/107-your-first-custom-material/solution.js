import {vertexShader,blueFragment,frame} from '../shader-tools.js';
export default function build({THREE,scene,camera,controls}){
  // ShaderMaterial provides position, projectionMatrix and modelViewMatrix.
  // DoubleSide lets you orbit to the back (edge-on is still edge-on).
  const material=new THREE.ShaderMaterial({vertexShader,fragmentShader:blueFragment,side:THREE.DoubleSide});
  const plane=new THREE.Mesh(new THREE.PlaneGeometry(2.4,2.4),material);
  scene.add(plane);
  frame(camera,controls);
}
