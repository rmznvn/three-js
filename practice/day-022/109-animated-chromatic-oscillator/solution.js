import {vertexShader,frame,panel,control,output,normalizedSine} from '../shader-tools.js';
export default function build({THREE,scene,camera,renderer,controls}){
  const uniforms={uTime:{value:0},uFrequency:{value:1}};
  const material=new THREE.ShaderMaterial({uniforms,side:THREE.DoubleSide,vertexShader,
    fragmentShader:`
    uniform float uTime;
    uniform float uFrequency;
    void main(){
      float t=0.5+0.5*sin(uTime*uFrequency);
      vec3 blue=vec3(0.12,0.42,0.95);
      vec3 orange=vec3(1.0,0.5,0.08);
      gl_FragColor=vec4(mix(blue,orange,t),1.0);
    }`});
  scene.add(new THREE.Mesh(new THREE.PlaneGeometry(2.8,2.4),material));
  frame(camera,controls,7);
  const root=panel(renderer,'Fragment color oscillator');
  control(root,'Angular speed (rad/s)',{min:.2,max:3,step:.1,value:1},n=>{uniforms.uFrequency.value=n;});
  const info=output(root);
  return time=>{
    uniforms.uTime.value=time;
    info.textContent='Blend = '+normalizedSine(time*uniforms.uFrequency.value).toFixed(3);
  };
}
