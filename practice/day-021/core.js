// UI and lifecycle helpers for the existing Vite viewer.
export function panel(renderer, title) {
  const host = renderer.domElement.parentElement;
  const style = host.style.position;
  if (getComputedStyle(host).position === 'static') host.style.position = 'relative';
  const root = document.createElement('section');
  Object.assign(root.style, {position:'absolute',top:'12px',left:'12px',maxWidth:'min(300px, 90%)',padding:'12px',background:'#132335ee',color:'#eaf2ff',borderRadius:'8px',font:'13px system-ui',zIndex:5});
  const heading = document.createElement('strong');
  heading.textContent = title;
  const status = document.createElement('p');
  status.style.margin = '8px 0';
  root.append(heading,status);
  host.append(root);
  return {
    status: value => { status.textContent = value; },
    button(label, fn) {
      const b = document.createElement('button');
      b.type = 'button'; b.textContent = label; b.style.margin = '3px';
      b.addEventListener('click',fn); root.append(b); return b;
    },
    dispose() { root.remove(); host.style.position = style; }
  };
}
export function onPageExit(dispose) {
  window.addEventListener('pagehide',dispose,{once:true});
}
export function disposeOwned(root) {
  // For a tree whose geometry/materials are not shared outside the tree.
  const geometries = new Set(), materials = new Set();
  root.traverse(o => {
    if (o.geometry) geometries.add(o.geometry);
    if (o.material) for (const m of [].concat(o.material)) materials.add(m);
  });
  geometries.forEach(g => g.dispose());
  materials.forEach(m => m.dispose());
  root.removeFromParent();
}
export function fixedClock(step = 1/60, maxSteps = 5) {
  let accumulator = 0;
  return {
    advance(delta, simulate) {
      accumulator += Math.min(Math.max(delta,0), step*maxSteps);
      let steps = 0;
      while (accumulator + 1e-10 >= step && steps < maxSteps) {
        simulate(step); accumulator = Math.max(0,accumulator-step); steps++;
      }
      return {steps, alpha:accumulator/step};
    }
  };
}
export function createBus() {
  const listeners = new Map();
  return {
    on(type,fn) {
      if (!listeners.has(type)) listeners.set(type,new Set());
      const set = listeners.get(type); set.add(fn);
      return () => {set.delete(fn); if (!set.size) listeners.delete(type);};
    },
    emit(type,data) {for (const fn of [...(listeners.get(type) ?? [])]) fn(data);},
    clear() {listeners.clear();}
  };
}
export function createPool(factory) {
  let value = null, count = 0;
  return {
    acquire() {
      if (count === 0) value = factory();
      count++; let alive = true; const resource = value;
      return {resource, release() {
        if (!alive) return;
        alive = false;
        if (--count === 0) {resource.dispose(); value = null;}
      }};
    },
    get count() {return count;}
  };
}
