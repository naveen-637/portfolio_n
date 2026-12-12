/* Digital Intelligence Core: original, extruded NP letterforms with an internal AI nucleus. */
import { useFrame, useThree } from '@react-three/fiber'
import { Physics, RigidBody } from '@react-three/rapier'
import { RoomEnvironment } from 'three/examples/jsm/environments/RoomEnvironment.js'
import { useEffect, useMemo, useRef } from 'react'
import * as THREE from 'three'

function shape(points){const s=new THREE.Shape();points.forEach(([x,y],i)=>i?s.lineTo(x,y):s.moveTo(x,y));s.closePath();return s}
const nPoints=[[-2.88,-1.8],[-2.88,1.8],[-2.21,1.8],[-.56,-.55],[-.56,1.8],[.08,1.8],[.08,-1.8],[-.59,-1.8],[-2.23,.55],[-2.23,-1.8]]
const pPoints=[[.36,-1.8],[.36,1.8],[1.94,1.8],[2.63,1.45],[2.91,.85],[2.91,.2],[2.57,-.36],[1.96,-.57],[1.05,-.57],[1.05,-1.8]]
const pHole=[[1.05,.05],[1.79,.05],[2.14,.28],[2.14,.84],[1.79,1.13],[1.05,1.13]]
function extrude(points,hole){const s=shape(points);if(hole)s.holes.push(shape(hole));const g=new THREE.ExtrudeGeometry(s,{depth:.55,bevelEnabled:true,bevelThickness:.09,bevelSize:.075,bevelSegments:4,steps:1});g.translate(0,0,-.275);return g}
function IntelligenceCore(){
 const body=useRef(null),n=useRef(null),p=useRef(null),core=useRef(null),orbit=useRef(null)
 const geometry=useMemo(()=>({n:extrude(nPoints),p:extrude(pPoints,pHole),core:new THREE.IcosahedronGeometry(.38,1),cage:new THREE.IcosahedronGeometry(.48,0)}),[])
 const rotation=useMemo(()=>new THREE.Quaternion(),[]), euler=useMemo(()=>new THREE.Euler(),[]), pointerMotion=useMemo(()=>new THREE.Vector2(),[])
 useEffect(()=>()=>Object.values(geometry).forEach(g=>g.dispose()),[geometry])
 useFrame(({clock,pointer},delta)=>{
  const t=clock.elapsedTime, a=1-Math.pow(1-Math.min(t/1.9,1),3),scroll=Math.min(1,window.scrollY/Math.max(1,document.querySelector('.intro')?.clientHeight||innerHeight))
  pointerMotion.lerp(pointer,1-Math.exp(-delta*3))
  euler.set(.07+Math.sin(t*.65)*.035-pointerMotion.y*.13,.16+Math.sin(t*.32)*.11+pointerMotion.x*.24+scroll*.6,-.055+Math.sin(t*.47)*.025)
  rotation.setFromEuler(euler)
  body.current?.setNextKinematicRotation(rotation);body.current?.setNextKinematicTranslation({x:pointerMotion.x*.12,y:Math.sin(t*.8)*.09-scroll*.22,z:-scroll*.65})
  if(n.current){n.current.position.x=-1.5*(1-a);n.current.position.z=-.7*(1-a)}
  if(p.current){p.current.position.x=1.5*(1-a);p.current.position.z=.7*(1-a)}
  if(core.current){core.current.scale.setScalar(Math.max(.01,a));core.current.rotation.set(t*.27,t*.42,0)}
  if(orbit.current)orbit.current.rotation.z=t*.35
 })
 return <RigidBody ref={body} type="kinematicPosition" colliders={false}>
  <group ref={n}><mesh geometry={geometry.n}><meshPhysicalMaterial attach="material-0" color="#c7d2e5" metalness={.92} roughness={.24} clearcoat={.8}/><meshPhysicalMaterial attach="material-1" color="#172c65" metalness={.86} roughness={.23} clearcoat={1}/></mesh></group>
  <group ref={p}><mesh geometry={geometry.p}><meshPhysicalMaterial attach="material-0" color="#284881" metalness={.78} roughness={.21} clearcoat={1}/><meshPhysicalMaterial attach="material-1" color="#c5cddf" metalness={.9} roughness={.25} clearcoat={.8}/></mesh></group>
  <group position={[1.6,.6,.12]} ref={core}><mesh geometry={geometry.core}><meshPhysicalMaterial color="#ff794e" metalness={.5} roughness={.2} emissive="#ff603f" emissiveIntensity={.25}/></mesh><mesh geometry={geometry.cage}><meshBasicMaterial color="#ffd2a4" wireframe transparent opacity={.55}/></mesh></group>
  <group position={[1.6,.6,.25]} ref={orbit}>{Array.from({length:8},(_,i)=><mesh key={i} position={[Math.cos(i*Math.PI/4)*.53,Math.sin(i*Math.PI/4)*.53,0]}><sphereGeometry args={[.045,10,8]}/><meshBasicMaterial color={i%2?'#ff8b62':'#d6e5ff'}/></mesh>)}</group>
 </RigidBody>
}
export default function FloatField(){
 const {gl,scene,camera,size}=useThree(), target=useMemo(()=>new THREE.Vector3(),[])
 useEffect(()=>{const env=new RoomEnvironment(),pmrem=new THREE.PMREMGenerator(gl),rt=pmrem.fromScene(env,.04);scene.environment=rt.texture;env.dispose();pmrem.dispose();return()=>{scene.environment=null;rt.dispose()}},[gl,scene])
 useFrame(({pointer},delta)=>{const aspect=size.width/Math.max(size.height,1);const z=Math.max(8.3,10.7/Math.max(aspect,.5));target.set(pointer.x*.24,pointer.y*.18,z);camera.position.lerp(target,1-Math.exp(-delta*2.6));camera.lookAt(0,0,0)})
 return <><ambientLight intensity={1.1}/><directionalLight position={[-4,5,6]} intensity={4.1} color="#e6edff"/><directionalLight position={[5,-1,4]} intensity={2.2} color="#ffd0b4"/><pointLight position={[-3,-2,-1]} intensity={15} color="#6f8fff"/><Physics gravity={[0,0,0]} timeStep={1/60}><IntelligenceCore/></Physics></>
}
