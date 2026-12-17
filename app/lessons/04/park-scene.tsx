"use client";

import { useEffect, useRef, useState } from "react";
import * as THREE from "three";
import { watchSceneTheme } from "../../lib/scene-theme";
import CharacterDialogue, { type Speech } from "../01/character-dialogue";

export type View = "park" | "host" | "basket" | "book" | "ball";
export default function ParkScene({view,speech,paused,closeup,onSelect}:{view:View;speech:Speech|null;paused:boolean;closeup:boolean;onSelect:(view:View)=>void}){
 const host=useRef<HTMLDivElement>(null),bubble=useRef<HTMLDivElement>(null);
 const state=useRef({view,speech,paused,closeup,onSelect});
 const [ready,setReady]=useState(false),[failed,setFailed]=useState(false);
 useEffect(()=>{state.current={view,speech,paused,closeup,onSelect};},[view,speech,paused,closeup,onSelect]);
 useEffect(()=>{
  const element=host.current;if(!element)return;let renderer:THREE.WebGLRenderer;
  try{renderer=new THREE.WebGLRenderer({antialias:true,powerPreference:"high-performance"});}catch{queueMicrotask(()=>setFailed(true));return;}
  renderer.setPixelRatio(Math.min(devicePixelRatio,1.75));renderer.shadowMap.enabled=true;renderer.shadowMap.type=THREE.PCFSoftShadowMap;renderer.toneMapping=THREE.ACESFilmicToneMapping;renderer.toneMappingExposure=1.25;
  renderer.domElement.setAttribute("role","img");renderer.domElement.setAttribute("aria-label","A 3D neighbourhood park picnic. A basket, a notebook and a ball can be inspected using the labelled controls.");element.appendChild(renderer.domElement);
  const scene=new THREE.Scene();scene.background=new THREE.Color("#b8cec2");scene.fog=new THREE.Fog("#b8cec2",22,50);
  const camera=new THREE.PerspectiveCamera(43,1,.1,80);camera.position.set(10,8,12);const look=new THREE.Vector3(0,1,0);const reduced=matchMedia("(prefers-reduced-motion: reduce)").matches;
  const geometries:THREE.BufferGeometry[]=[],materials:THREE.Material[]=[],targets:THREE.Object3D[]=[];
  function mat(color:string,roughness=.85){const m=new THREE.MeshStandardMaterial({color,roughness});materials.push(m);return m;}
  const grass=mat("#82976b"),leaf=mat("#5d7c52"),leafLight=mat("#94aa76"),wood=mat("#b08b60"),bark=mat("#7b6650"),dark=mat("#354d3d"),cream=mat("#e9dfbe"),rust=mat("#bf8059"),blue=mat("#6d9097"),sand=mat("#d6c5a0");
  function mesh(g:THREE.BufferGeometry,m:THREE.Material,x:number,y:number,z:number,parent:THREE.Object3D=scene){geometries.push(g);const o=new THREE.Mesh(g,m);o.position.set(x,y,z);o.castShadow=true;o.receiveShadow=true;parent.add(o);return o;}
  function box(w:number,h:number,d:number,m:THREE.Material,x:number,y:number,z:number,p?:THREE.Object3D){return mesh(new THREE.BoxGeometry(w,h,d),m,x,y,z,p);}
  function sphere(r:number,m:THREE.Material,x:number,y:number,z:number,p?:THREE.Object3D){return mesh(new THREE.SphereGeometry(r,24,18),m,x,y,z,p);}
  function cyl(t:number,b:number,h:number,m:THREE.Material,x:number,y:number,z:number,p?:THREE.Object3D){return mesh(new THREE.CylinderGeometry(t,b,h,24),m,x,y,z,p);}
  function target(o:THREE.Object3D,id:View){o.traverse(c=>{if(c instanceof THREE.Mesh){c.userData.target=id;targets.push(c);}});}
  cyl(10.3,10.5,.35,grass,0,-.23,0);box(3,.035,20,sand,-6,-.02,0);
  // Trees frame the scene without blocking its central interaction area.
  for(const [x,z,s] of [[-6,-6,1.2],[-2,-7,1.1],[5,-6,1.4],[7,4,1],[-7,6,1.2]]){cyl(.18*s,.3*s,3*s,bark,x,1.5*s,z);for(let i=0;i<4;i++){const crown=sphere(1.2*s,i%2?leaf:leafLight,x+Math.cos(i*2)*.6*s,3.4*s+(i%2)*.6*s,z+Math.sin(i*2)*.6*s);crown.scale.y=.9;}}
  // Picnic table with benches, and a blanket for the games.
  for(let i=0;i<6;i++)box(4.8,.13,.31,wood,0,1.05,-.9+i*.35);
  for(const x of [-1.7,1.7]){const leg=box(.15,1.15,.18,bark,x,.48,0);leg.rotation.z=x<0?-.2:.2;box(.15,.13,3.2,bark,x,.47,0);}
  for(const z of [-1.6,1.6]){box(4.8,.14,.5,wood,0,.57,z);for(const x of [-1.7,1.7])box(.13,.6,.15,bark,x,.23,z);}
  const blanket=box(3.3,.025,2.6,blue,3.5,.015,2.7);blanket.rotation.y=-.17;
  for(let i=0;i<5;i++){const stripe=box(.035,.005,2.58,cream,2.1+i*.65,.032,2.7);stripe.rotation.y=-.17;}
  // Basket: real geometry for the handle, wear and repaired corner.
  const basket=new THREE.Group();basket.position.set(-1.2,1.2,-.05);scene.add(basket);
  box(1.15,.6,.8,mat("#b69666"),0,.28,0,basket);box(1.2,.08,.85,wood,0,.6,0,basket);
  for(let i=0;i<8;i++)box(.025,.48,.02,cream,-.49+i*.14,.3,.412,basket);
  for(let i=0;i<4;i++)box(1.15,.018,.02,bark,0,.12+i*.13,.421,basket);
  const handle=mesh(new THREE.TorusGeometry(.42,.065,12,40,Math.PI),bark,0,.66,0,basket);
  handle.scale.set(1.05,1.05,1);box(.32,.018,.1,cream,-.12,1.07,.02,basket);
  const patch=box(.19,.27,.035,blue,.48,.2,.427,basket);patch.rotation.z=-.12;
  const wear=new THREE.Group();basket.add(wear);for(let i=0;i<4;i++){const mark=box(.18,.012,.015,cream,-.25+i*.1,.44-i*.065,.435,wear);mark.rotation.z=.18;}
  target(basket,"basket");
  // Notebook: a bent corner and older writing aren't a biography.
  const book=new THREE.Group();book.position.set(.7,1.16,.2);book.rotation.y=-.18;scene.add(book);
  box(.9,.08,.65,cream,0,0,0,book);box(.94,.025,.69,rust,0,.055,0,book);box(.045,.1,.69,dark,-.44,.015,0,book);
  const corner=mesh(new THREE.ConeGeometry(.12,.015,3),cream,.33,.08,.24,book);corner.rotation.y=.7;
  for(let i=0;i<3;i++)box(.4-i*.04,.006,.012,cream,-.04,.073,-.16+i*.08,book);
  target(book,"book");
  // Ball with scuffs on a picnic blanket.
  const ball=new THREE.Group();ball.position.set(3.4,.39,2.65);scene.add(ball);sphere(.36,cream,0,0,0,ball);
  for(let i=0;i<6;i++){const a=i*Math.PI/3;const p=sphere(.09,blue,Math.cos(a)*.3,.08,Math.sin(a)*.3,ball);p.scale.set(.45,1,.5);}
  for(let i=0;i<3;i++){const scratch=box(.12,.018,.02,bark,-.07+i*.06,.16-i*.06,.32,ball);scratch.rotation.z=.3;}
  target(ball,"ball");
  // Fruit, cups, a jug and distant park seating.
  cyl(.13,.11,.25,cream,1.6,1.22,-.45);cyl(.13,.11,.25,blue,1.95,1.22,-.45);cyl(.2,.16,.45,blue,1.55,1.32,.25);
  for(let i=0;i<4;i++)sphere(.12,i%2?rust:leafLight,-.1+i*.22,1.21,-.4);
  box(3,.16,.65,wood,-2.5,.6,-5);box(3,.6,.12,wood,-2.5,.95,-5.25);for(const x of [-3.5,-1.5])box(.12,.65,.12,dark,x,.27,-5);
  // Host Maya welcomes visitors of any age to the neighbourhood picnic.
  const person=new THREE.Group();person.position.set(2.8,0,-1.8);person.rotation.y=-.3;scene.add(person);
  const skin=mat("#b97f5d"),hair=mat("#302b26"),shirt=mat("#bd7859");
  for(const x of [-.14,.14]){cyl(.09,.08,.7,dark,x,.43,0,person);box(.2,.13,.34,bark,x,.08,.07,person);}
  const torso=mesh(new THREE.CapsuleGeometry(.25,.43,6,12),shirt,0,1.05,0,person);torso.scale.z=.7;
  for(const x of [-.34,.34]){mesh(new THREE.CapsuleGeometry(.075,.48,5,10),shirt,x,1.02,0,person);sphere(.078,skin,x,.68,0,person);}
  cyl(.08,.09,.14,skin,0,1.42,0,person);const head=new THREE.Group();head.position.y=1.64;person.add(head);
  const face=sphere(.23,skin,0,0,0,head);face.scale.set(.84,1.1,.9);const cap=sphere(.235,hair,0,.09,-.045,head);cap.scale.set(.9,.78,.87);sphere(.14,hair,0,.1,-.22,head);sphere(.05,skin,0,-.01,.19,head);for(const x of [-.075,.075])sphere(.018,dark,x,.025,.185,head);const mouth=box(.06,.018,.015,dark,0,-.09,.19,head);target(person,"host");
  const haloMat=new THREE.MeshBasicMaterial({color:"#e3efb7",transparent:true,opacity:.7,side:THREE.DoubleSide,depthWrite:false});materials.push(haloMat);const halo=mesh(new THREE.RingGeometry(.4,.43,48),haloMat,2.8,.025,-1.8);halo.rotation.x=-Math.PI/2;
  scene.add(new THREE.HemisphereLight("#eef6e6","#7d815c",2.6));const sun=new THREE.DirectionalLight("#fff0cc",3.4);sun.position.set(-5,10,7);sun.castShadow=true;sun.shadow.mapSize.set(2048,2048);Object.assign(sun.shadow.camera,{left:-13,right:13,top:13,bottom:-13});sun.shadow.normalBias=.035;scene.add(sun);const stopTheme=watchSceneTheme(scene,renderer);
  const views:Record<View,{p:number[];l:number[]}>= {park:{p:[10,8,12],l:[0,1,0]},host:{p:[6.5,3.2,4.5],l:[2.6,1.4,-1.4]},basket:{p:[1.7,3.1,3.8],l:[-1.15,1.6,0]},book:{p:[2.7,3.4,3],l:[.7,1.2,.2]},ball:{p:[6,2.7,6],l:[3.4,.5,2.65]}};
  let width=0,height=0;const resize=new ResizeObserver(([e])=>{width=e.contentRect.width;height=e.contentRect.height;renderer.setSize(width,height);camera.aspect=width/height;camera.updateProjectionMatrix();});resize.observe(element);
  let pressed=false,dx=0,dy=0,lastX=0,yaw=0;const ray=new THREE.Raycaster(),pointer=new THREE.Vector2();
  const down=(e:PointerEvent)=>{pressed=true;dx=lastX=e.clientX;dy=e.clientY;renderer.domElement.setPointerCapture(e.pointerId);};const move=(e:PointerEvent)=>{if(pressed){yaw=THREE.MathUtils.clamp(yaw+(e.clientX-lastX)*.004,-.5,.5);lastX=e.clientX;}};
  const up=(e:PointerEvent)=>{if(!pressed)return;pressed=false;if(Math.hypot(e.clientX-dx,e.clientY-dy)>7)return;const r=renderer.domElement.getBoundingClientRect();pointer.set((e.clientX-r.left)/r.width*2-1,-(e.clientY-r.top)/r.height*2+1);ray.setFromCamera(pointer,camera);const hit=ray.intersectObjects(targets,false)[0];if(hit)state.current.onSelect(hit.object.userData.target as View);};const cancel=()=>{pressed=false;};
  renderer.domElement.addEventListener("pointerdown",down);renderer.domElement.addEventListener("pointermove",move);renderer.domElement.addEventListener("pointerup",up);renderer.domElement.addEventListener("pointercancel",cancel);
  let frame=0,lastTime=performance.now(),elapsed=0,lastView:View="park";const dest=new THREE.Vector3(),nextLook=new THREE.Vector3(),offset=new THREE.Vector3(),anchor=new THREE.Vector3(),axis=new THREE.Vector3(0,1,0);
  function animate(time:number){frame=requestAnimationFrame(animate);const dt=Math.min((time-lastTime)/1000,.05);lastTime=time;const s=state.current;if(!s.paused)elapsed+=dt;if(lastView!==s.view){yaw=0;lastView=s.view;}const v=views[s.view];dest.fromArray(v.p);nextLook.fromArray(v.l);offset.copy(dest).sub(nextLook).applyAxisAngle(axis,yaw);if(width<650)offset.multiplyScalar(1.2);if(s.closeup&&s.view==="basket")offset.multiplyScalar(.8);dest.copy(nextLook).add(offset);const speed=reduced?1:1-Math.exp(-dt*3);camera.position.lerp(dest,speed);look.lerp(nextLook,speed);camera.lookAt(look);
   halo.visible=!!s.speech;mouth.scale.y=s.speech&&!s.paused&&!reduced?1+Math.abs(Math.sin(elapsed*13))*2:1;if(!s.paused&&!reduced)person.position.y=Math.sin(elapsed*1.8)*.01;
   scene.updateMatrixWorld(true);camera.updateMatrixWorld();if(s.speech&&bubble.current&&width&&height){head.getWorldPosition(anchor);anchor.y+=.3;anchor.project(camera);const b=bubble.current,w=b.offsetWidth||330,h=b.offsetHeight||230,x=(anchor.x*.5+.5)*width,y=(-anchor.y*.5+.5)*height;const left=Math.max(16,Math.min(width-w-16,x+40)),top=Math.max(110,Math.min(height-h-110,y-h*.65));b.style.left=`${left}px`;b.style.top=`${top}px`;b.dataset.side=x<left+w*.5?"left":"right";b.style.setProperty("--tail-y",`${Math.max(26,Math.min(h-30,y-top))}px`);}renderer.render(scene,camera);
  }frame=requestAnimationFrame(animate);queueMicrotask(()=>setReady(true));const lost=(e:Event)=>{e.preventDefault();setFailed(true);};renderer.domElement.addEventListener("webglcontextlost",lost);
  return()=>{cancelAnimationFrame(frame);resize.disconnect();stopTheme();renderer.domElement.removeEventListener("pointerdown",down);renderer.domElement.removeEventListener("pointermove",move);renderer.domElement.removeEventListener("pointerup",up);renderer.domElement.removeEventListener("pointercancel",cancel);renderer.domElement.removeEventListener("webglcontextlost",lost);geometries.forEach(g=>g.dispose());materials.forEach(m=>m.dispose());renderer.dispose();renderer.domElement.remove();};
 },[]);
 return <div className="studio-render" ref={host}>{speech&&<div className="dialogue-anchor" ref={bubble}><CharacterDialogue key={speech.text} speech={speech} paused={paused}/></div>}{(!ready||failed)&&<div className="scene-loading">{failed?<><span>3D isn’t available on this device.</span><p>All observations and decisions remain available through the written story and labelled controls.</p></>:<><span className="loading-mark">✳</span><span>Arriving at the park…</span></>}</div>}</div>;
}
