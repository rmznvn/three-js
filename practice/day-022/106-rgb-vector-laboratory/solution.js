import {normalizeRGB,reverseRGB,panel,control,output} from '../shader-tools.js';
export {normalizeRGB,reverseRGB};
export default function build({renderer}){
  const root=panel(renderer,'RGB → GLSL');
  const channels=[255,128,64,1];
  const swatch=document.createElement('div');
  swatch.style.cssText='height:90px;border-radius:6px;margin-top:12px;background:repeating-conic-gradient(#27364b 0% 25%,#72839a 0% 50%) 0 0/24px 24px';
  const color=document.createElement('div');
  color.style.cssText='height:100%;border-radius:inherit';swatch.append(color);
  function refresh(){
    const {vector,glsl}=normalizeRGB(...channels);
    const {rgb,alpha,hex}=reverseRGB(vector);
    color.style.backgroundColor='rgba('+rgb.join(',')+','+alpha+')';
    result.textContent=glsl+'\nReverse: '+rgb.join(', ')+' · '+hex+' · alpha '+alpha;
  }
  ['R (0–255)','G (0–255)','B (0–255)','Alpha (0–1)'].forEach((label,i)=>{
    const alpha=i===3;
    control(root,label,{min:0,max:alpha?1:255,step:alpha?.01:1,value:channels[i],type:'number'},n=>{channels[i]=n;refresh();});
  });
  root.append(swatch);
  const result=output(root); refresh();
}
