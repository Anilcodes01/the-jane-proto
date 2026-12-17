"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { watchSceneTheme } from "../../lib/scene-theme";
import CharacterDialogue, { type Speech } from "../01/character-dialogue";

export type Focus = "room" | "eli" | "maya" | "table" | "door";
export default function BaselineScene({ focus, chapter, paused, speech, onSelect, day, social }: { focus: Focus; chapter: number; paused: boolean; speech: Speech | null; day: number; social: boolean; onSelect: (target: Focus) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const current = useRef({ focus, chapter, paused, speech, onSelect, day, social });
  const [failure, setFailure] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { current.current = { focus, chapter, paused, speech, onSelect, day, social }; }, [focus, chapter, paused, speech, onSelect, day, social]);
  useEffect(() => {
    const element = host.current;
    if (!element) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, alpha: false, powerPreference: "high-performance" }); }
    catch { queueMicrotask(() => setFailure(true)); return; }
    renderer.setPixelRatio(Math.min(window.devicePixelRatio, 1.75));
    renderer.shadowMap.enabled = true;
    renderer.shadowMap.type = THREE.PCFSoftShadowMap;
    renderer.outputColorSpace = THREE.SRGBColorSpace;
    renderer.toneMapping = THREE.ACESFilmicToneMapping;
    renderer.toneMappingExposure = 1.35;
    renderer.domElement.setAttribute("aria-label", "Interactive 3D studio. Drag to look around. Use the labelled scene controls to inspect Maya, the table, or the entrance.");
    renderer.domElement.setAttribute("role", "img");
    element.appendChild(renderer.domElement);
    const scene = new THREE.Scene();
    scene.background = new THREE.Color("#c4c1b0");
    scene.fog = new THREE.Fog("#b9c0ad", 17, 37);
    const camera = new THREE.PerspectiveCamera(43, 1, .1, 70);
    camera.position.set(9, 7.3, 12);
    const look = new THREE.Vector3(0, 1.1, 0);
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const mats: THREE.Material[] = [];
    const geo: THREE.BufferGeometry[] = [];
    const textures: THREE.Texture[] = [];
    const interactables: THREE.Object3D[] = [];
    function material(color: string, roughness = .8) { const m = new THREE.MeshStandardMaterial({ color, roughness }); mats.push(m); return m; }
    const plaster = material("#e0d9c3"), green = material("#536851"), dark = material("#253b32"), wood = material("#a77850"), woodLight = material("#c09c6d"), metal = material("#343d37", .45), cream = material("#e9dfbf"), terracotta = material("#a96348"), foliage = material("#4c6945"), glass = material("#98b6a7", .25);
    function mesh(g: THREE.BufferGeometry, m: THREE.Material, x: number, y: number, z: number, parent: THREE.Object3D = scene) { geo.push(g); const o = new THREE.Mesh(g, m); o.position.set(x,y,z); o.castShadow=true; o.receiveShadow=true; parent.add(o); return o; }
    function box(w: number,h: number,d: number,m: THREE.Material,x: number,y: number,z: number,parent?:THREE.Object3D) { return mesh(new THREE.BoxGeometry(w,h,d),m,x,y,z,parent); }
    function sphere(r: number,m: THREE.Material,x:number,y:number,z:number,parent?:THREE.Object3D) { return mesh(new THREE.SphereGeometry(r,20,16),m,x,y,z,parent); }
    function cyl(top:number,bottom:number,h:number,m:THREE.Material,x:number,y:number,z:number,parent?:THREE.Object3D) { return mesh(new THREE.CylinderGeometry(top,bottom,h,20),m,x,y,z,parent); }
    function label(text: string, x:number,y:number,z:number,size=1.4,parent:THREE.Object3D=scene) {
      const canvas=document.createElement("canvas"); canvas.width=768; canvas.height=160;
      const ctx=canvas.getContext("2d")!; ctx.fillStyle="#e4dec8";ctx.fillRect(0,0,768,160);ctx.fillStyle="#334638";ctx.font="500 46px Georgia";ctx.textAlign="center";ctx.fillText(text,384,98);
      const texture=new THREE.CanvasTexture(canvas); texture.colorSpace=THREE.SRGBColorSpace;textures.push(texture);
      const m=new THREE.MeshBasicMaterial({map:texture});mats.push(m);
      return mesh(new THREE.PlaneGeometry(size,size*160/768),m,x,y,z,parent);
    }
    // An open-front miniature set: unobstructed camera paths and clear landmarks.
    box(12,.3,10,wood,0,-.2,0);
    for(let x=-5.8;x<6;x+=.56) box(.012,.012,10,material(x%1>0?"#805d41":"#8e6948"),x,-.04,0);
    box(12,4.8,.2,plaster,0,2.25,-5);
    box(.2,4.8,10,plaster,-6,2.25,0);
    box(12,.85,.08,green,0,.35,-4.86);
    box(.08,.85,10,green,-5.86,.35,0);
    box(12,.05,.12,woodLight,0,.82,-4.8);
    // Side windows: bright, recessed panes and mullions.
    for(const z of [-2.9,.1,3.1]) {
      box(.16,2.5,2.45,woodLight,-5.82,2.65,z);
      box(.18,2.23,2.18,glass,-5.7,2.65,z);
      box(.22,2.3,.055,cream,-5.58,2.65,z);
      box(.22,.055,2.2,cream,-5.58,2.65,z);
      box(.55,.1,2.6,cream,-5.55,1.35,z);
    }
    // Entrance with hinged door and courtyard beyond it.
    box(2.15,3.35,.2,dark,3.6,1.63,-4.79);
    box(1.85,3.05,.06,material("#a8b39a"),3.6,1.51,-4.65);
    const doorHinge=new THREE.Group();doorHinge.position.set(2.66,0,-4.5);scene.add(doorHinge);
    const door=box(1.85,3.05,.13,green,.925,1.51,0,doorHinge);
    box(1.45,1.3,.04,glass,.925,2.02,.09,doorHinge);
    box(.09,.24,.09,woodLight,1.65,1.25,.12,doorHinge);
    label("ENTRANCE",3.6,3.55,-4.59,1.6);
    // Presentation board and pinboard.
    box(3.2,1.85,.12,dark,-.5,2.65,-4.7);
    box(2.98,1.63,.04,cream,-.5,2.65,-4.61);
    label("FORM / STUDIO",-.5,3.03,-4.57,2.6);
    const dailyBoards=["MON / UPDATE SENT 11:42", "TUE / UPDATE SENT 11:48", "WED / UPDATE SENT 11:39", "THU / NO UPDATE AT 12:10"].map(t=>label(t,-.5,2.64,-4.56,2.7));
    for(let i=0;i<3;i++) box(.6,.32,.04,[green,terracotta,woodLight][i],-1.35+i*.85,2.15,-4.54);
    box(1.7,1.9,.12,wood,-3.45,2.65,-4.68);
    for(let i=0;i<4;i++){const p=box(.55,.65,.035,i%2?cream:green,-3.8+(i%2)*.7,2.2+Math.floor(i/2)*.8,-4.57);p.rotation.z=(i-1)*.08;}
    // Central worktable, papers, laptop, mug, presentation folder.
    box(4.9,.18,2.4,woodLight,0,1.05,0);
    for(const x of [-2,2])for(const z of [-.9,.9])box(.13,1.05,.13,metal,x,.45,z);
    const rug=box(6.4,.025,4.2,material("#758171"),0,-.01,.3);rug.receiveShadow=true;
    for(let i=0;i<6;i++)box(.015,.005,4.1,cream,-2.9+i*.1,.007,.3);
    const folder=box(1.25,.07,.88,green,-1.35,1.18,.2);folder.rotation.y=-.13;
    const paper=box(.92,.015,.67,cream,-1.35,1.23,.2);paper.rotation.y=-.13;
    const laptop=new THREE.Group();laptop.position.set(.3,1.18,-.4);scene.add(laptop);
    box(1.05,.05,.7,metal,0,0,0,laptop);
    const lid=box(1.05,.68,.05,dark,0,.32,-.3,laptop);lid.rotation.x=-.18;
    box(.91,.5,.015,glass,0,.35,-.247,laptop);
    cyl(.12,.11,.25,cream,1.5,1.3,.6);
    const handle=mesh(new THREE.TorusGeometry(.08,.025,8,16),cream,1.65,1.3,.6);handle.rotation.y=Math.PI/2;
    for(let i=0;i<3;i++)box(.4,.025,.5,i%2?cream:terracotta,.7+i*.35,1.17,.6-i*.04);
    // Chairs.
    for(const [x,z,rot] of [[-1.5,2,0],[1.3,2,0],[-1.5,-1.9,Math.PI],[1.2,-1.9,Math.PI]]) {
      const chair=new THREE.Group();chair.position.set(x,0,z);chair.rotation.y=rot;scene.add(chair);
      box(.75,.12,.7,green,0,.6,0,chair);box(.75,.65,.1,green,0,.98,.32,chair);
      for(const a of [-.28,.28])for(const b of [-.25,.25])box(.06,.6,.06,wood,a,.25,b,chair);
    }
    // Credenza, shelves and books.
    box(2.2,1.05,.7,green,-4.5,.5,-3.9);
    for(const x of [-5.1,-4.4,-3.8])box(.02,.9,.03,woodLight,x,.52,-3.52);
    for(let i=0;i<7;i++)box(.12,.35+(i%3)*.08,.28,[cream,terracotta,woodLight][i%3],-5.3+i*.16,1.22,-3.85);
    function plant(x:number,z:number,scale=1){const p=new THREE.Group();p.position.set(x,0,z);p.scale.setScalar(scale);scene.add(p);cyl(.31,.22,.55,terracotta,0,.28,0,p);for(let i=0;i<9;i++){const a=i*2.4;const leaf=mesh(new THREE.SphereGeometry(.24,10,8),foliage,Math.cos(a)*.35,.8+(i%3)*.22,Math.sin(a)*.35,p);leaf.scale.set(.5,1.8,.7);leaf.rotation.z=Math.cos(a)*.7;}return p;}
    plant(5,-3.8,1.7);plant(-5,3.5,1.4);
    // Pendant lamps and warm light.
    for(const x of [-1.5,1.5]){cyl(.012,.012,.85,metal,x,4.3,0);mesh(new THREE.ConeGeometry(.5,.35,24,1,true),cream,x,3.7,0);const point=new THREE.PointLight("#ffe3ac",9,8,2);point.position.set(x,3.45,0);scene.add(point);}
    const hemi=new THREE.HemisphereLight("#e8efdc","#8c7354",2.3);scene.add(hemi);
    const sun=new THREE.DirectionalLight("#ffedcc",3.8);sun.position.set(-6,9,5);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);sun.shadow.camera.left=-9;sun.shadow.camera.right=9;sun.shadow.camera.top=9;sun.shadow.camera.bottom=-9;sun.shadow.normalBias=.04;scene.add(sun);
    // Original articulated characters, generated locally from geometry.
    function person(x:number,z:number,shirt:THREE.Material,skinColor:string,hairColor:string){const root=new THREE.Group();root.position.set(x,0,z);scene.add(root);const skin=material(skinColor),hair=material(hairColor),pants=material("#343f39");
      for(const a of [-.14,.14]){cyl(.095,.08,.7,pants,a,.43,0,root);box(.2,.13,.35,dark,a,.08,.07,root);}
      const torso=mesh(new THREE.CapsuleGeometry(.25,.43,6,12),shirt,0,1.05,0,root);torso.scale.z=.7;
      for(const a of [-.34,.34]){const arm=mesh(new THREE.CapsuleGeometry(.075,.48,5,10),shirt,a,1.02,0,root);arm.rotation.z=a>0?-.12:.12;sphere(.078,skin,a*1.1,.68,0,root);}
      cyl(.08,.09,.14,skin,0,1.42,0,root);
      const head=new THREE.Group();head.position.y=1.64;root.add(head);
      const face=sphere(.23,skin,0,0,0,head);face.scale.set(.84,1.1,.9);
      const cap=sphere(.235,hair,0,.09,-.045,head);cap.scale.set(.9,.78,.87);
      sphere(.055,skin,0,-.01,.19,head);
      for(const a of [-.075,.075])sphere(.018,dark,a,.025,.185,head);
      const mouth=box(.065,.018,.015,dark,0,-.09,.19,head);
      return {root,head,mouth};
    }
    const maya=person(2.65,-.75,material("#bd7859"),"#b97f5d","#302b26");maya.root.rotation.y=-.55;
    const bun=sphere(.14,material("#302b26"),0,.1,-.22,maya.head);bun.scale.y=1.1;
    const eli=person(-3.5,.3,material("#798b76"),"#d6ac88","#5b4632");eli.root.rotation.y=.8;
    const courier=person(3.65,-3.9,material("#657d8b"),"#bd906d","#332d2b");courier.root.visible=false;
    box(.65,.5,.5,woodLight,0,1,.4,courier.root);
    function target(object:THREE.Object3D,id:Focus){object.traverse(o=>{if(o instanceof THREE.Mesh){o.userData.target=id;interactables.push(o);}});}
    const offlineNote=label("WORKING OFFLINE",-.5,2.27,-4.49,2.2);
    const gathering=new THREE.Group();scene.add(gathering);
    for(let i=0;i<5;i++){const guest=person(-2+i*.85,2.5+(i%2)*.65,material(i%2?"#ad886c":"#627e75"),"#be9475","#463b31");scene.remove(guest.root);gathering.add(guest.root);guest.root.rotation.y=i*.9;}
    gathering.visible=false;
    target(eli.root,"eli");target(maya.root,"maya");target(folder,"table");target(paper,"table");target(door,"door");
    const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();let drag=false,downX=0,downY=0,yaw=0,pitch=0,lastX=0,lastY=0;
    const down=(e:PointerEvent)=>{drag=true;downX=lastX=e.clientX;downY=lastY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);};
    const move=(e:PointerEvent)=>{if(!drag)return;yaw=THREE.MathUtils.clamp(yaw+(e.clientX-lastX)*.004,-.5,.5);pitch=THREE.MathUtils.clamp(pitch+(e.clientY-lastY)*.002,-.2,.2);lastX=e.clientX;lastY=e.clientY;};
    const up=(e:PointerEvent)=>{if(!drag)return;drag=false;if(Math.hypot(e.clientX-downX,e.clientY-downY)>7)return;const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);const hits=ray.intersectObjects(interactables,false);if(hits[0])current.current.onSelect(hits[0].object.userData.target as Focus);};
    const cancel=()=>{drag=false;};
    renderer.domElement.addEventListener("pointerdown",down);renderer.domElement.addEventListener("pointermove",move);renderer.domElement.addEventListener("pointerup",up);renderer.domElement.addEventListener("pointercancel",cancel);
    let width=0,height=0;const resize=new ResizeObserver(entries=>{const r=entries[0].contentRect;width=r.width;height=r.height;renderer.setSize(width,height);camera.aspect=width/height;camera.updateProjectionMatrix();});resize.observe(element);
    const views:Record<Focus,{pos:number[];look:number[]}>= {room:{pos:[9,7.3,12],look:[0,1,-.6]},eli:{pos:[.5,3.1,6.5],look:[-2.8,1.4,.1]},maya:{pos:[5.9,3.1,5],look:[2.35,1.25,-1]},table:{pos:[3.3,5.9,5.4],look:[-.4,1.1,-.2]},door:{pos:[6.7,3.7,3.1],look:[3.25,1.55,-3.7]}};
    const characters={eli,maya,courier};
    const haloMaterial=new THREE.MeshBasicMaterial({color:"#e7f0b7",transparent:true,opacity:.7,side:THREE.DoubleSide,depthWrite:false});mats.push(haloMaterial);
    const halo=mesh(new THREE.RingGeometry(.4,.425,48),haloMaterial,0,.025,0);halo.rotation.x=-Math.PI/2;halo.visible=false;
    const anchor=new THREE.Vector3();
    const stopTheme=watchSceneTheme(scene,renderer);
    const clock=new THREE.Clock();let frame=0;let lastFocus:Focus="room";let elapsed=0;
    const dest=new THREE.Vector3(),lookDest=new THREE.Vector3();
    function animate(){frame=requestAnimationFrame(animate);const dt=Math.min(clock.getDelta(),.05);const state=current.current;if(!state.paused)elapsed+=dt;
      if(lastFocus!==state.focus){yaw=0;pitch=0;lastFocus=state.focus;}
      const view=views[state.focus];dest.fromArray(view.pos);lookDest.fromArray(view.look);
      const offset=dest.clone().sub(lookDest);offset.applyAxisAngle(new THREE.Vector3(0,1,0),yaw);offset.y+=pitch*4;dest.copy(lookDest).add(offset);
      if(width<650&&height>0){const spread=dest.clone().sub(lookDest).multiplyScalar(1.17);dest.copy(lookDest).add(spread);}
      const factor=reduced?1:1-Math.exp(-dt*3);camera.position.lerp(dest,factor);look.lerp(lookDest,factor);camera.lookAt(look);
      if(!state.paused){maya.root.position.y=Math.sin(elapsed*1.8)*.012;eli.root.position.y=Math.sin(elapsed*1.7+1)*.01;const glancing=false;const lookingAtDoor=glancing&&Math.sin(elapsed*1.15)>.15;const turn=lookingAtDoor?1.85:0;maya.root.rotation.y=THREE.MathUtils.lerp(maya.root.rotation.y,lookingAtDoor?.8:-.55,dt*4);maya.head.rotation.y=THREE.MathUtils.lerp(maya.head.rotation.y,turn,dt*5);}
      courier.root.visible=false;doorHinge.rotation.y=0;
      dailyBoards.forEach((board,i)=>board.visible=i===state.day&&!state.social);offlineNote.visible=state.day===3&&state.chapter>=7&&!state.social;
      gathering.visible=state.social;
      scene.background=new THREE.Color(document.documentElement.dataset.theme==="dark"?"#182820":state.social?"#9caa9c":["#c4c1b0","#c8c4ad","#bdc5b9","#afb9b3"][state.day]);
      scene.updateMatrixWorld(true);camera.updateMatrixWorld();
      halo.visible=!!state.speech;
      for(const [id,character] of Object.entries(characters)){
        const talking=state.speech?.speaker===id&&!state.paused;
        character.mouth.scale.y=talking?1+Math.abs(Math.sin(elapsed*13))*2:1;
        if(talking&&id!=="maya")character.head.rotation.z=Math.sin(elapsed*3)*.025;
      }
      if(state.speech){
        const character=characters[state.speech.speaker];
        halo.position.set(character.root.position.x,.025,character.root.position.z);
        halo.scale.setScalar(state.paused||reduced?1:1+Math.sin(elapsed*3)*.06);
        character.head.getWorldPosition(anchor);anchor.y+=.3;anchor.project(camera);
        const b=bubble.current;
        if(b&&width&&height){
          const w=b.offsetWidth||330,h=b.offsetHeight||220;
          const x=(anchor.x*.5+.5)*width,y=(-anchor.y*.5+.5)*height;
          const left=Math.max(16,Math.min(width-w-16,x+40));
          const top=Math.max(105,Math.min(height-h-110,y-h*.65));
          b.style.left=`${left}px`;b.style.top=`${top}px`;
          b.dataset.side=x<left+w*.5?"left":"right";
          b.style.setProperty("--tail-y",`${Math.max(26,Math.min(h-30,y-top))}px`);
        }
      }
      renderer.render(scene,camera);
    }
    animate();queueMicrotask(()=>setReady(true));
    const lost=(e:Event)=>{e.preventDefault();setFailure(true);};renderer.domElement.addEventListener("webglcontextlost",lost);
    return ()=>{stopTheme();cancelAnimationFrame(frame);resize.disconnect();renderer.domElement.removeEventListener("pointerdown",down);renderer.domElement.removeEventListener("pointermove",move);renderer.domElement.removeEventListener("pointerup",up);renderer.domElement.removeEventListener("pointercancel",cancel);renderer.domElement.removeEventListener("webglcontextlost",lost);geo.forEach(g=>g.dispose());mats.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());renderer.dispose();renderer.domElement.remove();};
  }, []);
  return <div className="studio-render" ref={host}>{speech&&<div className="dialogue-anchor" ref={bubble}><CharacterDialogue key={`${speech.speaker}:${speech.text}`} speech={speech} paused={paused}/></div>}{!ready&&!failure&&<div className="scene-loading"><span className="loading-mark">✳</span><span>Opening the studio…</span></div>}{failure&&<div className="scene-loading"><span>3D isn’t available on this device.</span><p>You can still play the complete story using the scene controls and story overlays.</p></div>}</div>;
}
