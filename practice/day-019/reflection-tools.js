// Pure helpers are separated so the numerical behavior can be tested without WebGL.
export function reflectionVectors(THREE,angle,radius,cameraPosition){
  const point=new THREE.Vector3(radius*Math.cos(angle),radius*Math.sin(angle),0);
  const normal=point.clone().normalize();
  const incident=point.clone().sub(cameraPosition).normalize();
  const dot=incident.dot(normal);
  return {point,normal,incident,reflected:incident.clone().reflect(normal),dot,visible:dot< -1e-6};
}
export function rotatedPanel(THREE,source,angle){
  return source.clone().applyAxisAngle(new THREE.Vector3(0,1,0),angle);
}
export function stepTransition(state,dt){
  const target=state.active===state.requested?1:0;
  state.intensity+=(target-state.intensity)*(1-Math.exp(-7*Math.max(0,dt)));
  if(state.active!==state.requested&&state.intensity<.025){
    state.active=state.requested;
    return true;
  }
  return false;
}
export function adaptiveFrequency(distance){
  return distance<6?60:distance<10?30:distance<15?15:5;
}
export function captureReady(now,last,rate){
  return now-last>=1/rate-1e-9;
}
