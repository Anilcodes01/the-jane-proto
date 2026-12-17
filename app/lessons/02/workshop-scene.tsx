"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { watchSceneTheme } from "../../lib/scene-theme";
import CharacterDialogue, { type Speech } from "../01/character-dialogue";

export type View = "room" | "eli" | "seats" | "equipment" | "route";
export type Item = "seats" | "screen" | "laptop" | "cable" | "entrance";
export type Repairs = { seats: boolean; equipment: boolean; cable: boolean };

export default function WorkshopScene({ view, repairs, speech, paused, stage, onInspect }: { view: View; repairs: Repairs; speech: Speech | null; paused: boolean; stage: number; onInspect: (item: Item) => void }) {
  const host = useRef<HTMLDivElement>(null);
  const bubble = useRef<HTMLDivElement>(null);
  const state = useRef({ view, repairs, speech, paused, stage, onInspect });
  const [failure, setFailure] = useState(false);
  const [ready, setReady] = useState(false);
  useEffect(() => { state.current = { view, repairs, speech, paused, stage, onInspect }; }, [view, repairs, speech, paused, stage, onInspect]);
  useEffect(() => {
    const el = host.current;
    if (!el) return;
    let renderer: THREE.WebGLRenderer;
    try { renderer = new THREE.WebGLRenderer({ antialias: true, powerPreference: "high-performance" }); }
    catch { queueMicrotask(() => setFailure(true)); return; }
    renderer.setPixelRatio(Math.min(devicePixelRatio, 1.75));renderer.shadowMap.enabled = true;renderer.shadowMap.type = THREE.PCFSoftShadowMap;renderer.toneMapping = THREE.ACESFilmicToneMapping;renderer.toneMappingExposure = 1.3;
    renderer.domElement.setAttribute("role", "img");renderer.domElement.setAttribute("aria-label", "Interactive 3D workshop room. Drag to look around or use the labelled camera and inspection controls.");el.appendChild(renderer.domElement);
    const scene = new THREE.Scene();scene.background = new THREE.Color("#c6c8b7");scene.fog = new THREE.Fog("#c6c8b7", 22, 45);
    const camera = new THREE.PerspectiveCamera(43, 1, .1, 70);camera.position.set(10, 8, 13);
    const look = new THREE.Vector3(0,1,-1);const reduced = matchMedia("(prefers-reduced-motion: reduce)").matches;
    const geometries: THREE.BufferGeometry[] = [], materials: THREE.Material[] = [], textures: THREE.Texture[] = [], targets: THREE.Object3D[] = [];
    function mat(color: string, roughness = .8) { const m = new THREE.MeshStandardMaterial({ color, roughness });materials.push(m);return m; }
    const plaster=mat("#e6dfca"),floor=mat("#bc946b"),green=mat("#667c60"),dark=mat("#304739"),paper=mat("#f0e8d0"),wood=mat("#b38b5d"),metal=mat("#3f4a42",.5),terra=mat("#b57455"),glass=mat("#adc3ae",.3);
    function mesh(g:THREE.BufferGeometry,m:THREE.Material,x:number,y:number,z:number,parent:THREE.Object3D=scene){geometries.push(g);const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
    function box(w:number,h:number,d:number,m:THREE.Material,x:number,y:number,z:number,parent?:THREE.Object3D){return mesh(new THREE.BoxGeometry(w,h,d),m,x,y,z,parent);}
    function cylinder(t:number,b:number,h:number,m:THREE.Material,x:number,y:number,z:number,parent?:THREE.Object3D){return mesh(new THREE.CylinderGeometry(t,b,h,20),m,x,y,z,parent);}
    function sphere(r:number,m:THREE.Material,x:number,y:number,z:number,parent?:THREE.Object3D){return mesh(new THREE.SphereGeometry(r,20,16),m,x,y,z,parent);}
    function text(value:string,x:number,y:number,z:number,w:number,bg="#e9e4ce",fg="#3b543e"){
      const c=document.createElement("canvas");c.width=1024;c.height=256;const ctx=c.getContext("2d")!;ctx.fillStyle=bg;ctx.fillRect(0,0,c.width,c.height);ctx.fillStyle=fg;ctx.textAlign="center";ctx.font="48px Georgia";ctx.fillText(value,512,147);const t=new THREE.CanvasTexture(c);t.colorSpace=THREE.SRGBColorSpace;textures.push(t);const m=new THREE.MeshBasicMaterial({map:t});materials.push(m);return mesh(new THREE.PlaneGeometry(w,w/4),m,x,y,z);
    }
    function target(o:THREE.Object3D,item:Item){o.traverse(child=>{if(child instanceof THREE.Mesh){child.userData.item=item;targets.push(child);}});}
    box(13,.25,12,floor,0,-.15,0);for(let x=-6.3;x<6.4;x+=.65)box(.012,.01,12,wood,x,-.015,0);
    box(13,5,.2,plaster,0,2.4,-6);box(.2,5,12,plaster,-6.5,2.4,0);box(13,.85,.05,green,0,.35,-5.87);box(.05,.85,12,green,-6.37,.35,0);
    for(const z of [-2.8,1.4]){box(.12,2.5,3,wood,-6.3,2.65,z);box(.14,2.3,2.8,glass,-6.2,2.65,z);box(.2,2.3,.06,paper,-6.1,2.65,z);box(.2,.06,2.8,paper,-6.1,2.65,z);box(.45,.1,3.2,paper,-6.05,1.4,z);}
    const entrance=new THREE.Group();scene.add(entrance);box(1.7,3.2,.2,dark,4.6,1.55,-5.8,entrance);box(1.45,3,.23,wood,4.6,1.45,-5.65,entrance);sphere(.05,paper,5.1,1.35,-5.48,entrance);target(entrance,"entrance");text("EXIT",4.6,3.48,-5.55,1.2,"#536d53","#f1eddb");
    // Wall display, intentionally disconnected until the visitor verifies the setup.
    const display=new THREE.Group();scene.add(display);box(4.5,2.55,.18,dark,-.7,2.9,-5.72,display);box(4.24,2.3,.03,mat("#303c37"),-.7,2.9,-5.6,display);target(display,"screen");
    const noSignal=text("NO SIGNAL",-.7,2.9,-5.55,2.8,"#303c37","#c3c9b4");const presentation=text("MAKING ROOM / WORKSHOP",-.7,2.9,-5.52,3.9);presentation.visible=false;
    // Six chairs; one reversed row is the actionable layout mismatch.
    const chairs:THREE.Group[]=[];
    for(const z of [0,2])for(const x of [-2.5,-.5,1.5]){const chair=new THREE.Group();chair.position.set(x,0,z);chair.rotation.y=z===2?0:Math.PI;scene.add(chair);chairs.push(chair);box(.9,.13,.85,green,0,.68,0,chair);box(.9,.85,.1,green,0,1.13,.38,chair);for(const a of [-.34,.34])for(const b of [-.3,.3])box(.065,.68,.065,wood,a,.3,b,chair);target(chair,"seats");}
    // Presenter table, laptop, notebook and two mugs.
    box(3.6,.18,1.5,wood,-.7,1.02,-3.55);for(const x of [-2.15,.75])for(const z of [-4.08,-3.03])box(.08,1,.08,metal,x,.45,z);
    const laptop=new THREE.Group();laptop.position.set(-.8,1.15,-3.5);scene.add(laptop);box(1.1,.05,.75,metal,0,0,0,laptop);box(1.1,.7,.06,dark,0,.34,-.33,laptop);box(.94,.52,.02,glass,0,.36,-.29,laptop);target(laptop,"laptop");
    box(.6,.05,.8,terra,-1.9,1.16,-3.5);for(const x of [.25,.65]){cylinder(.105,.09,.22,paper,x,1.22,-3.4);const h=mesh(new THREE.TorusGeometry(.07,.02,8,16),paper,x+.12,1.22,-3.4);h.rotation.y=Math.PI/2;}
    // Cable crossing the route. A safe simulated repair is performed by the host.
    const cablePath=new THREE.CatmullRomCurve3([new THREE.Vector3(2.3,.04,-3.6),new THREE.Vector3(3.7,.04,-2.6),new THREE.Vector3(3.05,.04,-1.3),new THREE.Vector3(4.4,.04,.2),new THREE.Vector3(5.8,.04,-.5)]);
    const cable=mesh(new THREE.TubeGeometry(cablePath,36,.035,8,false),dark,0,0,0);target(cable,"cable");
    // A generous invisible hit target makes the cable accessible on touch screens.
    const hitMat=new THREE.MeshBasicMaterial({transparent:true,opacity:0,depthWrite:false});materials.push(hitMat);const cableHit=box(1.9,.08,3.7,hitMat,3.8,.08,-1.4);target(cableHit,"cable");
    const adapter=box(.24,.08,.16,dark,.1,1.18,-3.5);adapter.visible=false;
    // Plant, wall clock and useful workshop landmarks.
    cylinder(.36,.27,.62,terra,-5,.3,-4.75);for(let i=0;i<9;i++){const a=i*2.4;const leaf=sphere(.23,green,-5+Math.cos(a)*.4,.9+(i%3)*.25,-4.75+Math.sin(a)*.35);leaf.scale.set(.5,2,.7);leaf.rotation.z=Math.cos(a)*.7;}
    const clock=cylinder(.42,.42,.08,paper,-3.8,3.5,-5.7);clock.rotation.x=Math.PI/2;const clockFace=cylinder(.36,.36,.02,plaster,-3.8,3.5,-5.64);clockFace.rotation.x=Math.PI/2;box(.025,.25,.02,dark,-3.8,3.6,-5.6);const hand=box(.2,.025,.02,dark,-3.7,3.5,-5.6);hand.rotation.z=.2;
    // Eli: same character language as Lesson 1, with an anchored dialogue and speaking cue.
    const eli=new THREE.Group();eli.position.set(3.3,0,2.6);eli.rotation.y=-.4;scene.add(eli);const skin=mat("#d6ac88"),hair=mat("#5b4632"),shirt=mat("#798b76");
    for(const x of [-.14,.14]){cylinder(.09,.08,.7,dark,x,.43,0,eli);box(.19,.13,.32,metal,x,.08,.07,eli);}const torso=mesh(new THREE.CapsuleGeometry(.25,.43,6,12),shirt,0,1.05,0,eli);torso.scale.z=.7;
    for(const x of [-.34,.34]){mesh(new THREE.CapsuleGeometry(.075,.48,5,10),shirt,x,1.02,0,eli);sphere(.078,skin,x,.68,0,eli);}cylinder(.08,.09,.14,skin,0,1.42,0,eli);const head=new THREE.Group();head.position.y=1.64;eli.add(head);const face=sphere(.23,skin,0,0,0,head);face.scale.set(.84,1.1,.9);const cap=sphere(.235,hair,0,.09,-.045,head);cap.scale.set(.9,.78,.87);sphere(.05,skin,0,-.01,.19,head);for(const x of [-.075,.075])sphere(.018,dark,x,.025,.185,head);const mouth=box(.06,.018,.015,dark,0,-.09,.19,head);
    const haloMat=new THREE.MeshBasicMaterial({color:"#e6efb6",transparent:true,opacity:.7,side:THREE.DoubleSide,depthWrite:false});materials.push(haloMat);const halo=mesh(new THREE.RingGeometry(.4,.43,48),haloMat,3.3,.025,2.6);halo.rotation.x=-Math.PI/2;
    for(const x of [-1.8,1.6]){cylinder(.012,.012,.7,metal,x,4.6,-1.5);mesh(new THREE.ConeGeometry(.5,.3,24,1,true),paper,x,4.1,-1.5);const light=new THREE.PointLight("#ffe8bc",10,9,2);light.position.set(x,3.8,-1.5);scene.add(light);}
    scene.add(new THREE.HemisphereLight("#edf2de","#937655",2.4));const sun=new THREE.DirectionalLight("#fff0cf",3.8);sun.position.set(-6,9,6);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-10,right:10,top:10,bottom:-10});sun.shadow.normalBias=.04;scene.add(sun);
    const stopTheme=watchSceneTheme(scene,renderer);
    const views:Record<View,{p:number[];l:number[]}>= {room:{p:[10,8,13],l:[0,1,-1]},eli:{p:[7,3.2,8],l:[3.1,1.5,2]},seats:{p:[6,6.6,8],l:[-.7,.7,.3]},equipment:{p:[4,4.2,2],l:[-.7,1.9,-4.1]},route:{p:[9,5.6,4.8],l:[3.7,.6,-2]}};
    let width=0,height=0;const resize=new ResizeObserver(([entry])=>{width=entry.contentRect.width;height=entry.contentRect.height;renderer.setSize(width,height);camera.aspect=width/height;camera.updateProjectionMatrix();});resize.observe(el);
    let pointerDown=false,startX=0,startY=0,lastX=0,yaw=0;const ray=new THREE.Raycaster();const pointer=new THREE.Vector2();
    const down=(e:PointerEvent)=>{pointerDown=true;startX=lastX=e.clientX;startY=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);};
    const move=(e:PointerEvent)=>{if(pointerDown){yaw=THREE.MathUtils.clamp(yaw+(e.clientX-lastX)*.004,-.55,.55);lastX=e.clientX;}};
    const up=(e:PointerEvent)=>{if(!pointerDown)return;pointerDown=false;if(Math.hypot(e.clientX-startX,e.clientY-startY)>7)return;const rect=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-rect.left)/rect.width*2-1,-(e.clientY-rect.top)/rect.height*2+1);ray.setFromCamera(pointer,camera);const hits=ray.intersectObjects(targets,false).filter(h=>h.object.visible);if(hits[0])state.current.onInspect(hits[0].object.userData.item as Item);};
    const cancel=()=>{pointerDown=false;};renderer.domElement.addEventListener("pointerdown",down);renderer.domElement.addEventListener("pointermove",move);renderer.domElement.addEventListener("pointerup",up);renderer.domElement.addEventListener("pointercancel",cancel);
    let frame=0,lastTime=performance.now(),elapsed=0,lastView:View="room";const dest=new THREE.Vector3(),nextLook=new THREE.Vector3(),offset=new THREE.Vector3(),anchor=new THREE.Vector3(),axis=new THREE.Vector3(0,1,0);
    const animate=(time:number)=>{frame=requestAnimationFrame(animate);const dt=Math.min((time-lastTime)/1000,.05);lastTime=time;const s=state.current;if(!s.paused)elapsed+=dt;if(lastView!==s.view){yaw=0;lastView=s.view;}const v=views[s.view];dest.fromArray(v.p);nextLook.fromArray(v.l);offset.copy(dest).sub(nextLook).applyAxisAngle(axis,yaw);if(width<650)offset.multiplyScalar(1.18);dest.copy(nextLook).add(offset);const ease=reduced?1:1-Math.exp(-dt*3);camera.position.lerp(dest,ease);look.lerp(nextLook,ease);camera.lookAt(look);
      chairs.forEach((chair,i)=>{const target=i<3||s.repairs.seats?Math.PI:0;chair.rotation.y=reduced?target:THREE.MathUtils.lerp(chair.rotation.y,target,dt*4);});noSignal.visible=!s.repairs.equipment;presentation.visible=s.repairs.equipment;adapter.visible=s.repairs.equipment;cable.visible=cableHit.visible=!s.repairs.cable;halo.visible=!!s.speech;mouth.scale.y=s.speech&&!s.paused?1+Math.abs(Math.sin(elapsed*13))*2:1;eli.position.y=s.paused?eli.position.y:Math.sin(elapsed*1.8)*.01;
      scene.updateMatrixWorld(true);camera.updateMatrixWorld();if(s.speech&&bubble.current&&width&&height){head.getWorldPosition(anchor);anchor.y+=.3;anchor.project(camera);const b=bubble.current,w=b.offsetWidth||330,h=b.offsetHeight||220,x=(anchor.x*.5+.5)*width,y=(-anchor.y*.5+.5)*height;const left=Math.max(16,Math.min(width-w-16,x+40)),top=Math.max(110,Math.min(height-h-110,y-h*.65));b.style.left=`${left}px`;b.style.top=`${top}px`;b.dataset.side=x<left+w*.5?"left":"right";b.style.setProperty("--tail-y",`${Math.max(26,Math.min(h-30,y-top))}px`);}
      renderer.render(scene,camera);
    };frame=requestAnimationFrame(animate);queueMicrotask(()=>setReady(true));const lost=(e:Event)=>{e.preventDefault();setFailure(true);};renderer.domElement.addEventListener("webglcontextlost",lost);
    return()=>{stopTheme();cancelAnimationFrame(frame);resize.disconnect();renderer.domElement.removeEventListener("pointerdown",down);renderer.domElement.removeEventListener("pointermove",move);renderer.domElement.removeEventListener("pointerup",up);renderer.domElement.removeEventListener("pointercancel",cancel);renderer.domElement.removeEventListener("webglcontextlost",lost);geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());textures.forEach(t=>t.dispose());renderer.dispose();renderer.domElement.remove();};
  },[]);
  return <div className="studio-render" ref={host}>{speech&&<div className="dialogue-anchor" ref={bubble}><CharacterDialogue key={speech.text} speech={speech} paused={paused}/></div>}{(!ready||failure)&&<div className="scene-loading">{failure?<><span>3D isn’t available on this device.</span><p>The story and all inspections remain available through the labelled controls.</p></>:<><span className="loading-mark">✳</span><span>Opening the workshop…</span></>}</div>}</div>;
}
