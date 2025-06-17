import { MeshPhongMaterial, TextureLoader, RepeatWrapping, DoubleSide, InstancedBufferGeometry, PlaneGeometry, Vector3, Quaternion, Mesh, InstancedBufferAttribute, Vector2, Color, RawShaderMaterial, ShaderMaterial, MeshStandardMaterial } from '@three/src/Three'
import {grassVertexSource, grassFragmentSource } from './shaders/grass'
import { fragmentShader, vertexShader } from './shaders/background';
import { groundVertexPrefix } from './shaders/ground';

const isMobile = window.innerWidth<=768


//============================================================================ PARAMS
//Variables for blade mesh
var joints = 4;
var bladeWidth = 0.12;
var bladeHeight = 1;



var width = 100; //Patch side length
var resolution = 64; //Number of vertices on ground plane side
var delta = width/resolution; //Distance between two ground plane vertices
var radius = 240; //Radius of the sphere onto which the ground plane is bent

//The global coordinates
//The geometry never leaves a box of width*width around (0, 0)
//But we track where in space the camera would be globally
var pos = new Vector2(0.01, 0.01);


var instances = 40000; //Number of blades

//Sun
var elevation = 0.2; //Height over horizon in range [0, PI/2.0]
var azimuth = 0.4; //Rotation around Y axis in range [0, 2*PI]
var fogFade = 0.009;
var FOV = 45;

//Lighting variables for grass
var ambientStrength = 0.7;
var translucencyStrength = 1.5;
var specularStrength = 0.5;
var diffuseStrength = 1.5;
var shininess = 256;
var sunColour = new Vector3(1.0, 1.0, 1.0);
var specularColour = new Vector3(1.0, 1.0, 1.0);



//============================================================================ TEXTURE LOADER
const loader = new TextureLoader();
loader.crossOrigin = '';
const grassTexture = loader.load( 'https://al-ro.github.io/images/grass/blade_diffuse.jpg' );
const alphaMap = loader.load( 'https://al-ro.github.io/images/grass/blade_alpha.jpg' );
const noiseTexture = loader.load( 'https://al-ro.github.io/images/grass/perlinFbm.jpg' );
noiseTexture.wrapS = RepeatWrapping;
noiseTexture.wrapT = RepeatWrapping;


//============================================================================ GROUND
const groundBaseGeometry = new PlaneGeometry(width, width, resolution, resolution);
groundBaseGeometry.lookAt(new Vector3(0,1,0));
groundBaseGeometry.verticesNeedUpdate = true;

const groundGeometry = new PlaneGeometry(width, width, resolution, resolution);
groundGeometry.setAttribute('basePosition', groundBaseGeometry.getAttribute("position"));
groundGeometry.lookAt(new Vector3(0,1,0));
groundGeometry.verticesNeedUpdate = true;

const groundMaterial = new MeshPhongMaterial({color: new Color("rgb(10%, 25%, 2%)")});

let groundShader;
groundMaterial.onBeforeCompile = function ( shader ) {
  shader.uniforms.delta = { value: delta };
  shader.uniforms.posX = { value: pos.x };
  shader.uniforms.posZ = { value: pos.y };
  shader.uniforms.radius = { value: radius };
  shader.uniforms.width = { value: width };
	shader.uniforms.noiseTexture = { value: noiseTexture };
  shader.vertexShader = groundVertexPrefix + shader.vertexShader;
  shader.vertexShader = shader.vertexShader.replace(
      '#include <beginnormal_vertex>',
      `
			vec3 pos = vec3(0);
      pos.x = basePosition.x - mod(mod((delta*posX),delta) + delta, delta);
      pos.z = basePosition.z - mod(mod((delta*posZ),delta) + delta, delta);
      pos.y = max(0.0, placeOnSphere(pos)) - radius;
      pos.y += getYPosition(vec2(basePosition.x+delta*floor(posX), basePosition.z+delta*floor(posZ)));
      vec3 objectNormal = getNormal(pos);
#ifdef USE_TANGENT
      vec3 objectTangent = vec3( tangent.xyz );
#endif`
      );
  shader.vertexShader = shader.vertexShader.replace(
      '#include <begin_vertex>',
      `vec3 transformed = vec3(pos);`
      );
  groundShader = shader;
};

const ground = new Mesh(groundGeometry, groundMaterial);
ground.position.set(0,0,0)
ground.geometry.computeVertexNormals();


//============================================================================ GRASS 

const grassBaseGeometry = new PlaneGeometry(bladeWidth, bladeHeight, 1, joints);
grassBaseGeometry.translate(0, bladeHeight/2, 0);

//Define the bend of the grass blade as the combination of three quaternion rotations
let vertex = new Vector3();
let quaternion0 = new Quaternion();
let quaternion1 = new Quaternion();
let x, y, z, w, angle, sinAngle, rotationAxis;

//Rotate around Y
angle = 0.05;
sinAngle = Math.sin(angle / 2.0);
rotationAxis = new Vector3(0, 1, 0);
x = rotationAxis.x * sinAngle;
y = rotationAxis.y * sinAngle;
z = rotationAxis.z * sinAngle;
w = Math.cos(angle / 2.0);
quaternion0.set(x, y, z, w);

//Rotate around X
angle = 0.3;
sinAngle = Math.sin(angle / 2.0);
rotationAxis.set(1, 0, 0);
x = rotationAxis.x * sinAngle;
y = rotationAxis.y * sinAngle;
z = rotationAxis.z * sinAngle;
w = Math.cos(angle / 2.0);
quaternion1.set(x, y, z, w);

//Combine rotations to a single quaternion
quaternion0.multiply(quaternion1);

//Rotate around Z
angle = 0.1;
sinAngle = Math.sin(angle / 2.0);
rotationAxis.set(0, 0, 1);
x = rotationAxis.x * sinAngle;
y = rotationAxis.y * sinAngle;
z = rotationAxis.z * sinAngle;
w = Math.cos(angle / 2.0);
quaternion1.set(x, y, z, w);

//Combine rotations to a single quaternion
quaternion0.multiply(quaternion1);

let quaternion2 = new Quaternion();

//Bend grass base geometry for more organic look
for(let v = 0; v < grassBaseGeometry.attributes.position.array.length; v += 3){
	quaternion2.setFromAxisAngle(new Vector3(0, 1, 0), Math.PI / 2);
	vertex.x = grassBaseGeometry.attributes.position.array[v];
	vertex.y = grassBaseGeometry.attributes.position.array[v+1];
	vertex.z = grassBaseGeometry.attributes.position.array[v+2];
	let frac = vertex.y/bladeHeight;
	quaternion2.slerp(quaternion0, frac);
	vertex.applyQuaternion(quaternion2);
	grassBaseGeometry.attributes.position.array[v] = vertex.x;
	grassBaseGeometry.attributes.position.array[v+1] = vertex.y;
	grassBaseGeometry.attributes.position.array[v+2] = vertex.z;
}

grassBaseGeometry.computeVertexNormals();

// Each instance has its own data for position, orientation and scale
var indices = [];
var offsets = [];
var scales = [];
var halfRootAngles = [];

//For each instance of the grass blade
for (let i = 0; i < instances; i++){
	
	indices.push(i/instances);
	
  //Offset of the roots
  x = Math.random() * width - width/2;
  z = Math.random() * width - width/2;
  y = 0; 
  offsets.push(x, y, z);

	//Random orientation
  let angle = Math.PI - Math.random() * (2 * Math.PI);
  halfRootAngles.push(Math.sin(0.5*angle), Math.cos(0.5*angle));

  //Define variety in height
  if(i % 3 != 0){
  	scales.push(2.0+Math.random() * 1.25);
  }else{
    scales.push(2.0+Math.random()); 
  }
}

const offsetAttribute = new InstancedBufferAttribute(new Float32Array(offsets), 3);
const scaleAttribute = new InstancedBufferAttribute(new Float32Array(scales), 1);
const halfRootAngleAttribute = new InstancedBufferAttribute(new Float32Array(halfRootAngles), 2);
const indexAttribute = new InstancedBufferAttribute(new Float32Array(indices), 1);
const instancedGeometry = new InstancedBufferGeometry();

instancedGeometry.index = grassBaseGeometry.index;
instancedGeometry.attributes.position = grassBaseGeometry.attributes.position;
instancedGeometry.attributes.uv = grassBaseGeometry.attributes.uv;
instancedGeometry.attributes.normal = grassBaseGeometry.attributes.normal;
instancedGeometry.setAttribute( 'offset', offsetAttribute);
instancedGeometry.setAttribute( 'scale', scaleAttribute);
instancedGeometry.setAttribute( 'halfRootAngle', halfRootAngleAttribute);
instancedGeometry.setAttribute( 'index', indexAttribute);


function createGrassMaterial(camera){
  return new RawShaderMaterial( {
    uniforms: {
      time: {type: 'float', value: 0},
      delta: {type: 'float', value: delta },
      posX: {type: 'float', value: pos.x },
      posZ: {type: 'float', value: pos.y },
      radius: {type: 'float', value: radius },
      width: {type: 'float', value: width },
      map: { value: grassTexture},
      alphaMap: { value: alphaMap},
      noiseTexture: { value: noiseTexture},
      sunDirection: {type: 'vec3', value: new Vector3(Math.sin(azimuth), Math.sin(elevation), -Math.cos(azimuth))},
      cameraPosition: {type: 'vec3', value: camera.position},
      ambientStrength: {type: 'float', value: ambientStrength},
      translucencyStrength: {type: 'float', value: translucencyStrength},
      diffuseStrength: {type: 'float', value: diffuseStrength},
      specularStrength: {type: 'float', value: specularStrength},
      shininess: {type: 'float', value: shininess},
      lightColour: {type: 'vec3', value: sunColour},
      specularColour: {type: 'vec3', value: specularColour},
    },
    vertexShader: grassVertexSource,
    fragmentShader: grassFragmentSource,
    side: DoubleSide
  } );
}


//============================================================================ BACKGROUND 
const backgroundMaterial = new ShaderMaterial({
	uniforms: {
		sunDirection: {type: 'vec3', value: new Vector3(Math.sin(azimuth), Math.sin(elevation), -Math.cos(azimuth))},
		resolution: {type: 'vec2', value: new Vector2(window.innerWidth, window.innerHeight)},
		fogFade: {type: 'float', value: fogFade},
		fov: {type: 'float', value: FOV}
	},
	vertexShader: vertexShader,
	fragmentShader: fragmentShader
});
backgroundMaterial.depthWrite = false;

export {createGrassMaterial, backgroundMaterial, ground, instancedGeometry}