import * as THREE from "three";

/** Keep the authored set readable while changing its ambient lighting and backdrop. */
export function watchSceneTheme(scene: THREE.Scene, renderer: THREE.WebGLRenderer) {
  const background = scene.background instanceof THREE.Color ? scene.background.clone() : new THREE.Color("#c4c1b0");
  const fogColor = scene.fog?.color.clone();
  const lights: { light: THREE.Light; intensity: number; color: THREE.Color }[] = [];
  scene.traverse(object => { if(object instanceof THREE.Light) lights.push({light:object,intensity:object.intensity,color:object.color.clone()}); });
  const exposure=renderer.toneMappingExposure;
  function update() {
    const dark=document.documentElement.dataset.theme==="dark";
    scene.background=new THREE.Color(dark?"#182820":background);
    if(scene.fog)scene.fog.color.copy(dark?new THREE.Color("#182820"):fogColor??background);
    renderer.toneMappingExposure=dark?1:exposure;
    for(const {light,intensity,color} of lights){
      light.intensity=intensity*(dark?light instanceof THREE.PointLight?1.1:.48:1);
      light.color.copy(dark&&light instanceof THREE.DirectionalLight?new THREE.Color("#c6d7ec"):color);
    }
  }
  update();
  const observer=new MutationObserver(update);observer.observe(document.documentElement,{attributes:true,attributeFilter:["data-theme"]});
  return ()=>observer.disconnect();
}
