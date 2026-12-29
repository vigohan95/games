/*! Bulkhead. render/post.js holds a modified copy of Khronos PBR Neutral (Copyright 2024 The Khronos Group, Inc., Apache-2.0): Bulkhead keeps its shoulder and drops its toe. three.js 0.170.0 (MIT) is built with its transmission, dithering and normal map tangent frame shader code removed. Licences: THIRD_PARTY_LICENSES.txt */
var md=Object.defineProperty;var gd=(n,e,t)=>e in n?md(n,e,{enumerable:!0,configurable:!0,writable:!0,value:t}):n[e]=t;var de=(n,e,t)=>gd(n,typeof e!="symbol"?e+"":e,t);/**
 * @license
 * Copyright 2010-2024 Three.js Authors
 * SPDX-License-Identifier: MIT
 */const Yo="170";const mi="",St="srgb",Tr="srgb-linear",wa="linear",ht="srgb";const Fl="300 es";class Rr{addEventListener(e,t){this._listeners===void 0&&(this._listeners={});const i=this._listeners;i[e]===void 0&&(i[e]=[]),i[e].indexOf(t)===-1&&i[e].push(t)}hasEventListener(e,t){if(this._listeners===void 0)return!1;const i=this._listeners;return i[e]!==void 0&&i[e].indexOf(t)!==-1}removeEventListener(e,t){if(this._listeners===void 0)return;const r=this._listeners[e];if(r!==void 0){const s=r.indexOf(t);s!==-1&&r.splice(s,1)}}dispatchEvent(e){if(this._listeners===void 0)return;const i=this._listeners[e.type];if(i!==void 0){e.target=this;const r=i.slice(0);for(let s=0,a=r.length;s<a;s++)r[s].call(this,e);e.target=null}}}const kt=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];let Nl=1234567;const es=Math.PI/180,cs=180/Math.PI;function Cr(){const n=Math.random()*4294967295|0,e=Math.random()*4294967295|0,t=Math.random()*4294967295|0,i=Math.random()*4294967295|0;return(kt[n&255]+kt[n>>8&255]+kt[n>>16&255]+kt[n>>24&255]+"-"+kt[e&255]+kt[e>>8&255]+"-"+kt[e>>16&15|64]+kt[e>>24&255]+"-"+kt[t&63|128]+kt[t>>8&255]+"-"+kt[t>>16&255]+kt[t>>24&255]+kt[i&255]+kt[i>>8&255]+kt[i>>16&255]+kt[i>>24&255]).toLowerCase()}function qt(n,e,t){return Math.max(e,Math.min(t,n))}function Ko(n,e){return(n%e+e)%e}function _d(n,e,t,i,r){return i+(n-e)*(r-i)/(t-e)}function vd(n,e,t){return n!==e?(t-n)/(e-n):0}function ts(n,e,t){return(1-t)*n+t*e}function xd(n,e,t,i){return ts(n,e,1-Math.exp(-t*i))}function yd(n,e=1){return e-Math.abs(Ko(n,e*2)-e)}function Md(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*(3-2*n))}function Sd(n,e,t){return n<=e?0:n>=t?1:(n=(n-e)/(t-e),n*n*n*(n*(n*6-15)+10))}function bd(n,e){return n+Math.floor(Math.random()*(e-n+1))}function wd(n,e){return n+Math.random()*(e-n)}function Ed(n){return n*(.5-Math.random())}function Ad(n){n!==void 0&&(Nl=n);let e=Nl+=1831565813;return e=Math.imul(e^e>>>15,e|1),e^=e+Math.imul(e^e>>>7,e|61),((e^e>>>14)>>>0)/4294967296}function Td(n){return n*es}function Rd(n){return n*cs}function Cd(n){return(n&n-1)===0&&n!==0}function Pd(n){return Math.pow(2,Math.ceil(Math.log(n)/Math.LN2))}function Ld(n){return Math.pow(2,Math.floor(Math.log(n)/Math.LN2))}function Dd(n,e,t,i,r){const s=Math.cos,a=Math.sin,o=s(t/2),l=a(t/2),c=s((e+i)/2),u=a((e+i)/2),d=s((e-i)/2),h=a((e-i)/2),f=s((i-e)/2),m=a((i-e)/2);switch(r){case"XYX":n.set(o*u,l*d,l*h,o*c);break;case"YZY":n.set(l*h,o*u,l*d,o*c);break;case"ZXZ":n.set(l*d,l*h,o*u,o*c);break;case"XZX":n.set(o*u,l*m,l*f,o*c);break;case"YXY":n.set(l*f,o*u,l*m,o*c);break;case"ZYZ":n.set(l*m,l*f,o*u,o*c);break;default:console.warn("THREE.MathUtils: .setQuaternionFromProperEuler() encountered an unknown order: "+r)}}function dr(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return n/4294967295;case Uint16Array:return n/65535;case Uint8Array:return n/255;case Int32Array:return Math.max(n/2147483647,-1);case Int16Array:return Math.max(n/32767,-1);case Int8Array:return Math.max(n/127,-1);default:throw new Error("Invalid component type.")}}function Wt(n,e){switch(e.constructor){case Float32Array:return n;case Uint32Array:return Math.round(n*4294967295);case Uint16Array:return Math.round(n*65535);case Uint8Array:return Math.round(n*255);case Int32Array:return Math.round(n*2147483647);case Int16Array:return Math.round(n*32767);case Int8Array:return Math.round(n*127);default:throw new Error("Invalid component type.")}}const Ni={DEG2RAD:es,RAD2DEG:cs,generateUUID:Cr,clamp:qt,euclideanModulo:Ko,mapLinear:_d,inverseLerp:vd,lerp:ts,damp:xd,pingpong:yd,smoothstep:Md,smootherstep:Sd,randInt:bd,randFloat:wd,randFloatSpread:Ed,seededRandom:Ad,degToRad:Td,radToDeg:Rd,isPowerOfTwo:Cd,ceilPowerOfTwo:Pd,floorPowerOfTwo:Ld,setQuaternionFromProperEuler:Dd,normalize:Wt,denormalize:dr};class We{constructor(e=0,t=0){We.prototype.isVector2=!0,this.x=e,this.y=t}get width(){return this.x}set width(e){this.x=e}get height(){return this.y}set height(e){this.y=e}set(e,t){return this.x=e,this.y=t,this}setScalar(e){return this.x=e,this.y=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y)}copy(e){return this.x=e.x,this.y=e.y,this}add(e){return this.x+=e.x,this.y+=e.y,this}addScalar(e){return this.x+=e,this.y+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this}subScalar(e){return this.x-=e,this.y-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this}multiply(e){return this.x*=e.x,this.y*=e.y,this}multiplyScalar(e){return this.x*=e,this.y*=e,this}divide(e){return this.x/=e.x,this.y/=e.y,this}divideScalar(e){return this.multiplyScalar(1/e)}applyMatrix3(e){const t=this.x,i=this.y,r=e.elements;return this.x=r[0]*t+r[3]*i+r[6],this.y=r[1]*t+r[4]*i+r[7],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(e){return this.x*e.x+this.y*e.y}cross(e){return this.x*e.y-this.y*e.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y;return t*t+i*i}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this}equals(e){return e.x===this.x&&e.y===this.y}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this}rotateAround(e,t){const i=Math.cos(t),r=Math.sin(t),s=this.x-e.x,a=this.y-e.y;return this.x=s*i-a*r+e.x,this.y=s*r+a*i+e.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}}class Ge{constructor(e,t,i,r,s,a,o,l,c){Ge.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c)}set(e,t,i,r,s,a,o,l,c){const u=this.elements;return u[0]=e,u[1]=r,u[2]=o,u[3]=t,u[4]=s,u[5]=l,u[6]=i,u[7]=a,u[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],this}extractBasis(e,t,i){return e.setFromMatrix3Column(this,0),t.setFromMatrix3Column(this,1),i.setFromMatrix3Column(this,2),this}setFromMatrix4(e){const t=e.elements;return this.set(t[0],t[4],t[8],t[1],t[5],t[9],t[2],t[6],t[10]),this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[3],l=i[6],c=i[1],u=i[4],d=i[7],h=i[2],f=i[5],m=i[8],_=r[0],g=r[3],p=r[6],M=r[1],x=r[4],v=r[7],L=r[2],w=r[5],A=r[8];return s[0]=a*_+o*M+l*L,s[3]=a*g+o*x+l*w,s[6]=a*p+o*v+l*A,s[1]=c*_+u*M+d*L,s[4]=c*g+u*x+d*w,s[7]=c*p+u*v+d*A,s[2]=h*_+f*M+m*L,s[5]=h*g+f*x+m*w,s[8]=h*p+f*v+m*A,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[3]*=e,t[6]*=e,t[1]*=e,t[4]*=e,t[7]*=e,t[2]*=e,t[5]*=e,t[8]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8];return t*a*u-t*o*c-i*s*u+i*o*l+r*s*c-r*a*l}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=u*a-o*c,h=o*l-u*s,f=c*s-a*l,m=t*d+i*h+r*f;if(m===0)return this.set(0,0,0,0,0,0,0,0,0);const _=1/m;return e[0]=d*_,e[1]=(r*c-u*i)*_,e[2]=(o*i-r*a)*_,e[3]=h*_,e[4]=(u*t-r*l)*_,e[5]=(r*s-o*t)*_,e[6]=f*_,e[7]=(i*l-c*t)*_,e[8]=(a*t-i*s)*_,this}transpose(){let e;const t=this.elements;return e=t[1],t[1]=t[3],t[3]=e,e=t[2],t[2]=t[6],t[6]=e,e=t[5],t[5]=t[7],t[7]=e,this}getNormalMatrix(e){return this.setFromMatrix4(e).invert().transpose()}transposeIntoArray(e){const t=this.elements;return e[0]=t[0],e[1]=t[3],e[2]=t[6],e[3]=t[1],e[4]=t[4],e[5]=t[7],e[6]=t[2],e[7]=t[5],e[8]=t[8],this}setUvTransform(e,t,i,r,s,a,o){const l=Math.cos(s),c=Math.sin(s);return this.set(i*l,i*c,-i*(l*a+c*o)+a+e,-r*c,r*l,-r*(-c*a+l*o)+o+t,0,0,1),this}scale(e,t){return this.premultiply(Oa.makeScale(e,t)),this}rotate(e){return this.premultiply(Oa.makeRotation(-e)),this}translate(e,t){return this.premultiply(Oa.makeTranslation(e,t)),this}makeTranslation(e,t){return e.isVector2?this.set(1,0,e.x,0,1,e.y,0,0,1):this.set(1,0,e,0,1,t,0,0,1),this}makeRotation(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,i,t,0,0,0,1),this}makeScale(e,t){return this.set(e,0,0,0,t,0,0,0,1),this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<9;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<9;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e}clone(){return new this.constructor().fromArray(this.elements)}}const Oa=new Ge;function Nu(n){for(let e=n.length-1;e>=0;--e)if(n[e]>=65535)return!0;return!1}function us(n){return document.createElementNS("http://www.w3.org/1999/xhtml",n)}function Ud(){const n=us("canvas");return n.style.display="block",n}const kl={};function $r(n){n in kl||(kl[n]=!0,console.warn(n))}function Id(n,e,t){return new Promise(function(i,r){function s(){switch(n.clientWaitSync(e,n.SYNC_FLUSH_COMMANDS_BIT,0)){case n.WAIT_FAILED:r();break;case n.TIMEOUT_EXPIRED:setTimeout(s,t);break;default:i()}}setTimeout(s,t)})}function Fd(n){const e=n.elements;e[2]=.5*e[2]+.5*e[3],e[6]=.5*e[6]+.5*e[7],e[10]=.5*e[10]+.5*e[11],e[14]=.5*e[14]+.5*e[15]}function Nd(n){const e=n.elements;e[11]===-1?(e[10]=-e[10]-1,e[14]=-e[14]):(e[10]=-e[10],e[14]=-e[14]+1)}const Qe={enabled:!0,workingColorSpace:Tr,spaces:{},convert:function(n,e,t){return this.enabled===!1||e===t||!e||!t||(this.spaces[e].transfer===ht&&(n.r=ti(n.r),n.g=ti(n.g),n.b=ti(n.b)),this.spaces[e].primaries!==this.spaces[t].primaries&&(n.applyMatrix3(this.spaces[e].toXYZ),n.applyMatrix3(this.spaces[t].fromXYZ)),this.spaces[t].transfer===ht&&(n.r=vr(n.r),n.g=vr(n.g),n.b=vr(n.b))),n},fromWorkingColorSpace:function(n,e){return this.convert(n,this.workingColorSpace,e)},toWorkingColorSpace:function(n,e){return this.convert(n,e,this.workingColorSpace)},getPrimaries:function(n){return this.spaces[n].primaries},getTransfer:function(n){return n===mi?wa:this.spaces[n].transfer},getLuminanceCoefficients:function(n,e=this.workingColorSpace){return n.fromArray(this.spaces[e].luminanceCoefficients)},define:function(n){Object.assign(this.spaces,n)},_getMatrix:function(n,e,t){return n.copy(this.spaces[e].toXYZ).multiply(this.spaces[t].fromXYZ)},_getDrawingBufferColorSpace:function(n){return this.spaces[n].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(n=this.workingColorSpace){return this.spaces[n].workingColorSpaceConfig.unpackColorSpace}};function ti(n){return n<.04045?n*.0773993808:Math.pow(n*.9478672986+.0521327014,2.4)}function vr(n){return n<.0031308?n*12.92:1.055*Math.pow(n,.41666)-.055}const Ol=[.64,.33,.3,.6,.15,.06],Bl=[.2126,.7152,.0722],zl=[.3127,.329],Gl=new Ge().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Hl=new Ge().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Qe.define({[Tr]:{primaries:Ol,whitePoint:zl,transfer:wa,toXYZ:Gl,fromXYZ:Hl,luminanceCoefficients:Bl,workingColorSpaceConfig:{unpackColorSpace:St},outputColorSpaceConfig:{drawingBufferColorSpace:St}},[St]:{primaries:Ol,whitePoint:zl,transfer:ht,toXYZ:Gl,fromXYZ:Hl,luminanceCoefficients:Bl,outputColorSpaceConfig:{drawingBufferColorSpace:St}}});let Yi;class kd{static getDataURL(e){if(/^data:/i.test(e.src)||typeof HTMLCanvasElement>"u")return e.src;let t;if(e instanceof HTMLCanvasElement)t=e;else{Yi===void 0&&(Yi=us("canvas")),Yi.width=e.width,Yi.height=e.height;const i=Yi.getContext("2d");e instanceof ImageData?i.putImageData(e,0,0):i.drawImage(e,0,0,e.width,e.height),t=Yi}return t.width>2048||t.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",e),t.toDataURL("image/jpeg",.6)):t.toDataURL("image/png")}static sRGBToLinear(e){if(typeof HTMLImageElement<"u"&&e instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&e instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&e instanceof ImageBitmap){const t=us("canvas");t.width=e.width,t.height=e.height;const i=t.getContext("2d");i.drawImage(e,0,0,e.width,e.height);const r=i.getImageData(0,0,e.width,e.height),s=r.data;for(let a=0;a<s.length;a++)s[a]=ti(s[a]/255)*255;return i.putImageData(r,0,0),t}else if(e.data){const t=e.data.slice(0);for(let i=0;i<t.length;i++)t instanceof Uint8Array||t instanceof Uint8ClampedArray?t[i]=Math.floor(ti(t[i]/255)*255):t[i]=ti(t[i]);return{data:t,width:e.width,height:e.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),e}}let Od=0;class ku{constructor(e=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Od++}),this.uuid=Cr(),this.data=e,this.dataReady=!0,this.version=0}set needsUpdate(e){e===!0&&this.version++}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.images[this.uuid]!==void 0)return e.images[this.uuid];const i={uuid:this.uuid,url:""},r=this.data;if(r!==null){let s;if(Array.isArray(r)){s=[];for(let a=0,o=r.length;a<o;a++)r[a].isDataTexture?s.push(Ba(r[a].image)):s.push(Ba(r[a]))}else s=Ba(r);i.url=s}return t||(e.images[this.uuid]=i),i}}function Ba(n){return typeof HTMLImageElement<"u"&&n instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&n instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&n instanceof ImageBitmap?kd.getDataURL(n):n.data?{data:Array.from(n.data),width:n.width,height:n.height,type:n.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}let Bd=0;class Tt extends Rr{constructor(e=Tt.DEFAULT_IMAGE,t=Tt.DEFAULT_MAPPING,i=1001,r=1001,s=1006,a=1008,o=1023,l=1009,c=Tt.DEFAULT_ANISOTROPY,u=mi){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bd++}),this.uuid=Cr(),this.name="",this.source=new ku(e),this.mipmaps=[],this.mapping=t,this.channel=0,this.wrapS=i,this.wrapT=r,this.magFilter=s,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new We(0,0),this.repeat=new We(1,1),this.center=new We(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ge,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=u,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(e=null){this.source.data=e}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(e){return this.name=e.name,this.source=e.source,this.mipmaps=e.mipmaps.slice(0),this.mapping=e.mapping,this.channel=e.channel,this.wrapS=e.wrapS,this.wrapT=e.wrapT,this.magFilter=e.magFilter,this.minFilter=e.minFilter,this.anisotropy=e.anisotropy,this.format=e.format,this.internalFormat=e.internalFormat,this.type=e.type,this.offset.copy(e.offset),this.repeat.copy(e.repeat),this.center.copy(e.center),this.rotation=e.rotation,this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrix.copy(e.matrix),this.generateMipmaps=e.generateMipmaps,this.premultiplyAlpha=e.premultiplyAlpha,this.flipY=e.flipY,this.unpackAlignment=e.unpackAlignment,this.colorSpace=e.colorSpace,this.userData=JSON.parse(JSON.stringify(e.userData)),this.needsUpdate=!0,this}toJSON(e){const t=e===void 0||typeof e=="string";if(!t&&e.textures[this.uuid]!==void 0)return e.textures[this.uuid];const i={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(e).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(i.userData=this.userData),t||(e.textures[this.uuid]=i),i}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(e){if(this.mapping!==300)return e;if(e.applyMatrix3(this.matrix),e.x<0||e.x>1)switch(this.wrapS){case 1e3:e.x=e.x-Math.floor(e.x);break;case 1001:e.x=e.x<0?0:1;break;case 1002:Math.abs(Math.floor(e.x)%2)===1?e.x=Math.ceil(e.x)-e.x:e.x=e.x-Math.floor(e.x);break}if(e.y<0||e.y>1)switch(this.wrapT){case 1e3:e.y=e.y-Math.floor(e.y);break;case 1001:e.y=e.y<0?0:1;break;case 1002:Math.abs(Math.floor(e.y)%2)===1?e.y=Math.ceil(e.y)-e.y:e.y=e.y-Math.floor(e.y);break}return this.flipY&&(e.y=1-e.y),e}set needsUpdate(e){e===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(e){e===!0&&this.pmremVersion++}}Tt.DEFAULT_IMAGE=null;Tt.DEFAULT_MAPPING=300;Tt.DEFAULT_ANISOTROPY=1;class ot{constructor(e=0,t=0,i=0,r=1){ot.prototype.isVector4=!0,this.x=e,this.y=t,this.z=i,this.w=r}get width(){return this.z}set width(e){this.z=e}get height(){return this.w}set height(e){this.w=e}set(e,t,i,r){return this.x=e,this.y=t,this.z=i,this.w=r,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this.w=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setW(e){return this.w=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;case 3:this.w=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this.w=e.w!==void 0?e.w:1,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this.w+=e.w,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this.w+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this.w=e.w+t.w,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this.w+=e.w*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this.w-=e.w,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this.w-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this.w=e.w-t.w,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this.w*=e.w,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this.w*=e,this}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=this.w,a=e.elements;return this.x=a[0]*t+a[4]*i+a[8]*r+a[12]*s,this.y=a[1]*t+a[5]*i+a[9]*r+a[13]*s,this.z=a[2]*t+a[6]*i+a[10]*r+a[14]*s,this.w=a[3]*t+a[7]*i+a[11]*r+a[15]*s,this}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this.w/=e.w,this}divideScalar(e){return this.multiplyScalar(1/e)}setAxisAngleFromQuaternion(e){this.w=2*Math.acos(e.w);const t=Math.sqrt(1-e.w*e.w);return t<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=e.x/t,this.y=e.y/t,this.z=e.z/t),this}setAxisAngleFromRotationMatrix(e){let t,i,r,s;const l=e.elements,c=l[0],u=l[4],d=l[8],h=l[1],f=l[5],m=l[9],_=l[2],g=l[6],p=l[10];if(Math.abs(u-h)<.01&&Math.abs(d-_)<.01&&Math.abs(m-g)<.01){if(Math.abs(u+h)<.1&&Math.abs(d+_)<.1&&Math.abs(m+g)<.1&&Math.abs(c+f+p-3)<.1)return this.set(1,0,0,0),this;t=Math.PI;const x=(c+1)/2,v=(f+1)/2,L=(p+1)/2,w=(u+h)/4,A=(d+_)/4,P=(m+g)/4;return x>v&&x>L?x<.01?(i=0,r=.707106781,s=.707106781):(i=Math.sqrt(x),r=w/i,s=A/i):v>L?v<.01?(i=.707106781,r=0,s=.707106781):(r=Math.sqrt(v),i=w/r,s=P/r):L<.01?(i=.707106781,r=.707106781,s=0):(s=Math.sqrt(L),i=A/s,r=P/s),this.set(i,r,s,t),this}let M=Math.sqrt((g-m)*(g-m)+(d-_)*(d-_)+(h-u)*(h-u));return Math.abs(M)<.001&&(M=1),this.x=(g-m)/M,this.y=(d-_)/M,this.z=(h-u)/M,this.w=Math.acos((c+f+p-1)/2),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this.w=t[15],this}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this.w=Math.min(this.w,e.w),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this.w=Math.max(this.w,e.w),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this.w=Math.max(e.w,Math.min(t.w,this.w)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this.w=Math.max(e,Math.min(t,this.w)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z+this.w*e.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this.w+=(e.w-this.w)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this.w=e.w+(t.w-e.w)*i,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z&&e.w===this.w}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this.w=e[t+3],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e[t+3]=this.w,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this.w=e.getW(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}}class zd extends Rr{constructor(e=1,t=1,i={}){super(),this.isRenderTarget=!0,this.width=e,this.height=t,this.depth=1,this.scissor=new ot(0,0,e,t),this.scissorTest=!1,this.viewport=new ot(0,0,e,t);const r={width:e,height:t,depth:1};i=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:1006,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},i);const s=new Tt(r,i.mapping,i.wrapS,i.wrapT,i.magFilter,i.minFilter,i.format,i.type,i.anisotropy,i.colorSpace);s.flipY=!1,s.generateMipmaps=i.generateMipmaps,s.internalFormat=i.internalFormat,this.textures=[];const a=i.count;for(let o=0;o<a;o++)this.textures[o]=s.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=i.depthBuffer,this.stencilBuffer=i.stencilBuffer,this.resolveDepthBuffer=i.resolveDepthBuffer,this.resolveStencilBuffer=i.resolveStencilBuffer,this.depthTexture=i.depthTexture,this.samples=i.samples}get texture(){return this.textures[0]}set texture(e){this.textures[0]=e}setSize(e,t,i=1){if(this.width!==e||this.height!==t||this.depth!==i){this.width=e,this.height=t,this.depth=i;for(let r=0,s=this.textures.length;r<s;r++)this.textures[r].image.width=e,this.textures[r].image.height=t,this.textures[r].image.depth=i;this.dispose()}this.viewport.set(0,0,e,t),this.scissor.set(0,0,e,t)}clone(){return new this.constructor().copy(this)}copy(e){this.width=e.width,this.height=e.height,this.depth=e.depth,this.scissor.copy(e.scissor),this.scissorTest=e.scissorTest,this.viewport.copy(e.viewport),this.textures.length=0;for(let i=0,r=e.textures.length;i<r;i++)this.textures[i]=e.textures[i].clone(),this.textures[i].isRenderTargetTexture=!0;const t=Object.assign({},e.texture.image);return this.texture.source=new ku(t),this.depthBuffer=e.depthBuffer,this.stencilBuffer=e.stencilBuffer,this.resolveDepthBuffer=e.resolveDepthBuffer,this.resolveStencilBuffer=e.resolveStencilBuffer,e.depthTexture!==null&&(this.depthTexture=e.depthTexture.clone()),this.samples=e.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}}class ni extends zd{constructor(e=1,t=1,i={}){super(e,t,i),this.isWebGLRenderTarget=!0}}class Ou extends Tt{constructor(e=null,t=1,i=1,r=1){super(null),this.isDataArrayTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(e){this.layerUpdates.add(e)}clearLayerUpdates(){this.layerUpdates.clear()}}class Gd extends Tt{constructor(e=null,t=1,i=1,r=1){super(null),this.isData3DTexture=!0,this.image={data:e,width:t,height:i,depth:r},this.magFilter=1003,this.minFilter=1003,this.wrapR=1001,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Ms{constructor(e=0,t=0,i=0,r=1){this.isQuaternion=!0,this._x=e,this._y=t,this._z=i,this._w=r}static slerpFlat(e,t,i,r,s,a,o){let l=i[r+0],c=i[r+1],u=i[r+2],d=i[r+3];const h=s[a+0],f=s[a+1],m=s[a+2],_=s[a+3];if(o===0){e[t+0]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d;return}if(o===1){e[t+0]=h,e[t+1]=f,e[t+2]=m,e[t+3]=_;return}if(d!==_||l!==h||c!==f||u!==m){let g=1-o;const p=l*h+c*f+u*m+d*_,M=p>=0?1:-1,x=1-p*p;if(x>Number.EPSILON){const L=Math.sqrt(x),w=Math.atan2(L,p*M);g=Math.sin(g*w)/L,o=Math.sin(o*w)/L}const v=o*M;if(l=l*g+h*v,c=c*g+f*v,u=u*g+m*v,d=d*g+_*v,g===1-o){const L=1/Math.sqrt(l*l+c*c+u*u+d*d);l*=L,c*=L,u*=L,d*=L}}e[t]=l,e[t+1]=c,e[t+2]=u,e[t+3]=d}static multiplyQuaternionsFlat(e,t,i,r,s,a){const o=i[r],l=i[r+1],c=i[r+2],u=i[r+3],d=s[a],h=s[a+1],f=s[a+2],m=s[a+3];return e[t]=o*m+u*d+l*f-c*h,e[t+1]=l*m+u*h+c*d-o*f,e[t+2]=c*m+u*f+o*h-l*d,e[t+3]=u*m-o*d-l*h-c*f,e}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get w(){return this._w}set w(e){this._w=e,this._onChangeCallback()}set(e,t,i,r){return this._x=e,this._y=t,this._z=i,this._w=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(e){return this._x=e.x,this._y=e.y,this._z=e.z,this._w=e.w,this._onChangeCallback(),this}setFromEuler(e,t=!0){const i=e._x,r=e._y,s=e._z,a=e._order,o=Math.cos,l=Math.sin,c=o(i/2),u=o(r/2),d=o(s/2),h=l(i/2),f=l(r/2),m=l(s/2);switch(a){case"XYZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"YXZ":this._x=h*u*d+c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"ZXY":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d-h*f*m;break;case"ZYX":this._x=h*u*d-c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d+h*f*m;break;case"YZX":this._x=h*u*d+c*f*m,this._y=c*f*d+h*u*m,this._z=c*u*m-h*f*d,this._w=c*u*d-h*f*m;break;case"XZY":this._x=h*u*d-c*f*m,this._y=c*f*d-h*u*m,this._z=c*u*m+h*f*d,this._w=c*u*d+h*f*m;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return t===!0&&this._onChangeCallback(),this}setFromAxisAngle(e,t){const i=t/2,r=Math.sin(i);return this._x=e.x*r,this._y=e.y*r,this._z=e.z*r,this._w=Math.cos(i),this._onChangeCallback(),this}setFromRotationMatrix(e){const t=e.elements,i=t[0],r=t[4],s=t[8],a=t[1],o=t[5],l=t[9],c=t[2],u=t[6],d=t[10],h=i+o+d;if(h>0){const f=.5/Math.sqrt(h+1);this._w=.25/f,this._x=(u-l)*f,this._y=(s-c)*f,this._z=(a-r)*f}else if(i>o&&i>d){const f=2*Math.sqrt(1+i-o-d);this._w=(u-l)/f,this._x=.25*f,this._y=(r+a)/f,this._z=(s+c)/f}else if(o>d){const f=2*Math.sqrt(1+o-i-d);this._w=(s-c)/f,this._x=(r+a)/f,this._y=.25*f,this._z=(l+u)/f}else{const f=2*Math.sqrt(1+d-i-o);this._w=(a-r)/f,this._x=(s+c)/f,this._y=(l+u)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(e,t){let i=e.dot(t)+1;return i<Number.EPSILON?(i=0,Math.abs(e.x)>Math.abs(e.z)?(this._x=-e.y,this._y=e.x,this._z=0,this._w=i):(this._x=0,this._y=-e.z,this._z=e.y,this._w=i)):(this._x=e.y*t.z-e.z*t.y,this._y=e.z*t.x-e.x*t.z,this._z=e.x*t.y-e.y*t.x,this._w=i),this.normalize()}angleTo(e){return 2*Math.acos(Math.abs(qt(this.dot(e),-1,1)))}rotateTowards(e,t){const i=this.angleTo(e);if(i===0)return this;const r=Math.min(1,t/i);return this.slerp(e,r),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(e){return this._x*e._x+this._y*e._y+this._z*e._z+this._w*e._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let e=this.length();return e===0?(this._x=0,this._y=0,this._z=0,this._w=1):(e=1/e,this._x=this._x*e,this._y=this._y*e,this._z=this._z*e,this._w=this._w*e),this._onChangeCallback(),this}multiply(e){return this.multiplyQuaternions(this,e)}premultiply(e){return this.multiplyQuaternions(e,this)}multiplyQuaternions(e,t){const i=e._x,r=e._y,s=e._z,a=e._w,o=t._x,l=t._y,c=t._z,u=t._w;return this._x=i*u+a*o+r*c-s*l,this._y=r*u+a*l+s*o-i*c,this._z=s*u+a*c+i*l-r*o,this._w=a*u-i*o-r*l-s*c,this._onChangeCallback(),this}slerp(e,t){if(t===0)return this;if(t===1)return this.copy(e);const i=this._x,r=this._y,s=this._z,a=this._w;let o=a*e._w+i*e._x+r*e._y+s*e._z;if(o<0?(this._w=-e._w,this._x=-e._x,this._y=-e._y,this._z=-e._z,o=-o):this.copy(e),o>=1)return this._w=a,this._x=i,this._y=r,this._z=s,this;const l=1-o*o;if(l<=Number.EPSILON){const f=1-t;return this._w=f*a+t*this._w,this._x=f*i+t*this._x,this._y=f*r+t*this._y,this._z=f*s+t*this._z,this.normalize(),this}const c=Math.sqrt(l),u=Math.atan2(c,o),d=Math.sin((1-t)*u)/c,h=Math.sin(t*u)/c;return this._w=a*d+this._w*h,this._x=i*d+this._x*h,this._y=r*d+this._y*h,this._z=s*d+this._z*h,this._onChangeCallback(),this}slerpQuaternions(e,t,i){return this.copy(e).slerp(t,i)}random(){const e=2*Math.PI*Math.random(),t=2*Math.PI*Math.random(),i=Math.random(),r=Math.sqrt(1-i),s=Math.sqrt(i);return this.set(r*Math.sin(e),r*Math.cos(e),s*Math.sin(t),s*Math.cos(t))}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._w===this._w}fromArray(e,t=0){return this._x=e[t],this._y=e[t+1],this._z=e[t+2],this._w=e[t+3],this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._w,e}fromBufferAttribute(e,t){return this._x=e.getX(t),this._y=e.getY(t),this._z=e.getZ(t),this._w=e.getW(t),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}}class N{constructor(e=0,t=0,i=0){N.prototype.isVector3=!0,this.x=e,this.y=t,this.z=i}set(e,t,i){return i===void 0&&(i=this.z),this.x=e,this.y=t,this.z=i,this}setScalar(e){return this.x=e,this.y=e,this.z=e,this}setX(e){return this.x=e,this}setY(e){return this.y=e,this}setZ(e){return this.z=e,this}setComponent(e,t){switch(e){case 0:this.x=t;break;case 1:this.y=t;break;case 2:this.z=t;break;default:throw new Error("index is out of range: "+e)}return this}getComponent(e){switch(e){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+e)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(e){return this.x=e.x,this.y=e.y,this.z=e.z,this}add(e){return this.x+=e.x,this.y+=e.y,this.z+=e.z,this}addScalar(e){return this.x+=e,this.y+=e,this.z+=e,this}addVectors(e,t){return this.x=e.x+t.x,this.y=e.y+t.y,this.z=e.z+t.z,this}addScaledVector(e,t){return this.x+=e.x*t,this.y+=e.y*t,this.z+=e.z*t,this}sub(e){return this.x-=e.x,this.y-=e.y,this.z-=e.z,this}subScalar(e){return this.x-=e,this.y-=e,this.z-=e,this}subVectors(e,t){return this.x=e.x-t.x,this.y=e.y-t.y,this.z=e.z-t.z,this}multiply(e){return this.x*=e.x,this.y*=e.y,this.z*=e.z,this}multiplyScalar(e){return this.x*=e,this.y*=e,this.z*=e,this}multiplyVectors(e,t){return this.x=e.x*t.x,this.y=e.y*t.y,this.z=e.z*t.z,this}applyEuler(e){return this.applyQuaternion(Vl.setFromEuler(e))}applyAxisAngle(e,t){return this.applyQuaternion(Vl.setFromAxisAngle(e,t))}applyMatrix3(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[3]*i+s[6]*r,this.y=s[1]*t+s[4]*i+s[7]*r,this.z=s[2]*t+s[5]*i+s[8]*r,this}applyNormalMatrix(e){return this.applyMatrix3(e).normalize()}applyMatrix4(e){const t=this.x,i=this.y,r=this.z,s=e.elements,a=1/(s[3]*t+s[7]*i+s[11]*r+s[15]);return this.x=(s[0]*t+s[4]*i+s[8]*r+s[12])*a,this.y=(s[1]*t+s[5]*i+s[9]*r+s[13])*a,this.z=(s[2]*t+s[6]*i+s[10]*r+s[14])*a,this}applyQuaternion(e){const t=this.x,i=this.y,r=this.z,s=e.x,a=e.y,o=e.z,l=e.w,c=2*(a*r-o*i),u=2*(o*t-s*r),d=2*(s*i-a*t);return this.x=t+l*c+a*d-o*u,this.y=i+l*u+o*c-s*d,this.z=r+l*d+s*u-a*c,this}project(e){return this.applyMatrix4(e.matrixWorldInverse).applyMatrix4(e.projectionMatrix)}unproject(e){return this.applyMatrix4(e.projectionMatrixInverse).applyMatrix4(e.matrixWorld)}transformDirection(e){const t=this.x,i=this.y,r=this.z,s=e.elements;return this.x=s[0]*t+s[4]*i+s[8]*r,this.y=s[1]*t+s[5]*i+s[9]*r,this.z=s[2]*t+s[6]*i+s[10]*r,this.normalize()}divide(e){return this.x/=e.x,this.y/=e.y,this.z/=e.z,this}divideScalar(e){return this.multiplyScalar(1/e)}min(e){return this.x=Math.min(this.x,e.x),this.y=Math.min(this.y,e.y),this.z=Math.min(this.z,e.z),this}max(e){return this.x=Math.max(this.x,e.x),this.y=Math.max(this.y,e.y),this.z=Math.max(this.z,e.z),this}clamp(e,t){return this.x=Math.max(e.x,Math.min(t.x,this.x)),this.y=Math.max(e.y,Math.min(t.y,this.y)),this.z=Math.max(e.z,Math.min(t.z,this.z)),this}clampScalar(e,t){return this.x=Math.max(e,Math.min(t,this.x)),this.y=Math.max(e,Math.min(t,this.y)),this.z=Math.max(e,Math.min(t,this.z)),this}clampLength(e,t){const i=this.length();return this.divideScalar(i||1).multiplyScalar(Math.max(e,Math.min(t,i)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(e){return this.x*e.x+this.y*e.y+this.z*e.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(e){return this.normalize().multiplyScalar(e)}lerp(e,t){return this.x+=(e.x-this.x)*t,this.y+=(e.y-this.y)*t,this.z+=(e.z-this.z)*t,this}lerpVectors(e,t,i){return this.x=e.x+(t.x-e.x)*i,this.y=e.y+(t.y-e.y)*i,this.z=e.z+(t.z-e.z)*i,this}cross(e){return this.crossVectors(this,e)}crossVectors(e,t){const i=e.x,r=e.y,s=e.z,a=t.x,o=t.y,l=t.z;return this.x=r*l-s*o,this.y=s*a-i*l,this.z=i*o-r*a,this}projectOnVector(e){const t=e.lengthSq();if(t===0)return this.set(0,0,0);const i=e.dot(this)/t;return this.copy(e).multiplyScalar(i)}projectOnPlane(e){return za.copy(this).projectOnVector(e),this.sub(za)}reflect(e){return this.sub(za.copy(e).multiplyScalar(2*this.dot(e)))}angleTo(e){const t=Math.sqrt(this.lengthSq()*e.lengthSq());if(t===0)return Math.PI/2;const i=this.dot(e)/t;return Math.acos(qt(i,-1,1))}distanceTo(e){return Math.sqrt(this.distanceToSquared(e))}distanceToSquared(e){const t=this.x-e.x,i=this.y-e.y,r=this.z-e.z;return t*t+i*i+r*r}manhattanDistanceTo(e){return Math.abs(this.x-e.x)+Math.abs(this.y-e.y)+Math.abs(this.z-e.z)}setFromSpherical(e){return this.setFromSphericalCoords(e.radius,e.phi,e.theta)}setFromSphericalCoords(e,t,i){const r=Math.sin(t)*e;return this.x=r*Math.sin(i),this.y=Math.cos(t)*e,this.z=r*Math.cos(i),this}setFromCylindrical(e){return this.setFromCylindricalCoords(e.radius,e.theta,e.y)}setFromCylindricalCoords(e,t,i){return this.x=e*Math.sin(t),this.y=i,this.z=e*Math.cos(t),this}setFromMatrixPosition(e){const t=e.elements;return this.x=t[12],this.y=t[13],this.z=t[14],this}setFromMatrixScale(e){const t=this.setFromMatrixColumn(e,0).length(),i=this.setFromMatrixColumn(e,1).length(),r=this.setFromMatrixColumn(e,2).length();return this.x=t,this.y=i,this.z=r,this}setFromMatrixColumn(e,t){return this.fromArray(e.elements,t*4)}setFromMatrix3Column(e,t){return this.fromArray(e.elements,t*3)}setFromEuler(e){return this.x=e._x,this.y=e._y,this.z=e._z,this}setFromColor(e){return this.x=e.r,this.y=e.g,this.z=e.b,this}equals(e){return e.x===this.x&&e.y===this.y&&e.z===this.z}fromArray(e,t=0){return this.x=e[t],this.y=e[t+1],this.z=e[t+2],this}toArray(e=[],t=0){return e[t]=this.x,e[t+1]=this.y,e[t+2]=this.z,e}fromBufferAttribute(e,t){return this.x=e.getX(t),this.y=e.getY(t),this.z=e.getZ(t),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){const e=Math.random()*Math.PI*2,t=Math.random()*2-1,i=Math.sqrt(1-t*t);return this.x=i*Math.cos(e),this.y=t,this.z=i*Math.sin(e),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}}const za=new N,Vl=new Ms;class qi{constructor(e=new N(1/0,1/0,1/0),t=new N(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=e,this.max=t}set(e,t){return this.min.copy(e),this.max.copy(t),this}setFromArray(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t+=3)this.expandByPoint(wn.fromArray(e,t));return this}setFromBufferAttribute(e){this.makeEmpty();for(let t=0,i=e.count;t<i;t++)this.expandByPoint(wn.fromBufferAttribute(e,t));return this}setFromPoints(e){this.makeEmpty();for(let t=0,i=e.length;t<i;t++)this.expandByPoint(e[t]);return this}setFromCenterAndSize(e,t){const i=wn.copy(t).multiplyScalar(.5);return this.min.copy(e).sub(i),this.max.copy(e).add(i),this}setFromObject(e,t=!1){return this.makeEmpty(),this.expandByObject(e,t)}clone(){return new this.constructor().copy(this)}copy(e){return this.min.copy(e.min),this.max.copy(e.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(e){return this.isEmpty()?e.set(0,0,0):e.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(e){return this.isEmpty()?e.set(0,0,0):e.subVectors(this.max,this.min)}expandByPoint(e){return this.min.min(e),this.max.max(e),this}expandByVector(e){return this.min.sub(e),this.max.add(e),this}expandByScalar(e){return this.min.addScalar(-e),this.max.addScalar(e),this}expandByObject(e,t=!1){e.updateWorldMatrix(!1,!1);const i=e.geometry;if(i!==void 0){const s=i.getAttribute("position");if(t===!0&&s!==void 0&&e.isInstancedMesh!==!0)for(let a=0,o=s.count;a<o;a++)e.isMesh===!0?e.getVertexPosition(a,wn):wn.fromBufferAttribute(s,a),wn.applyMatrix4(e.matrixWorld),this.expandByPoint(wn);else e.boundingBox!==void 0?(e.boundingBox===null&&e.computeBoundingBox(),Cs.copy(e.boundingBox)):(i.boundingBox===null&&i.computeBoundingBox(),Cs.copy(i.boundingBox)),Cs.applyMatrix4(e.matrixWorld),this.union(Cs)}const r=e.children;for(let s=0,a=r.length;s<a;s++)this.expandByObject(r[s],t);return this}containsPoint(e){return e.x>=this.min.x&&e.x<=this.max.x&&e.y>=this.min.y&&e.y<=this.max.y&&e.z>=this.min.z&&e.z<=this.max.z}containsBox(e){return this.min.x<=e.min.x&&e.max.x<=this.max.x&&this.min.y<=e.min.y&&e.max.y<=this.max.y&&this.min.z<=e.min.z&&e.max.z<=this.max.z}getParameter(e,t){return t.set((e.x-this.min.x)/(this.max.x-this.min.x),(e.y-this.min.y)/(this.max.y-this.min.y),(e.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(e){return e.max.x>=this.min.x&&e.min.x<=this.max.x&&e.max.y>=this.min.y&&e.min.y<=this.max.y&&e.max.z>=this.min.z&&e.min.z<=this.max.z}intersectsSphere(e){return this.clampPoint(e.center,wn),wn.distanceToSquared(e.center)<=e.radius*e.radius}intersectsPlane(e){let t,i;return e.normal.x>0?(t=e.normal.x*this.min.x,i=e.normal.x*this.max.x):(t=e.normal.x*this.max.x,i=e.normal.x*this.min.x),e.normal.y>0?(t+=e.normal.y*this.min.y,i+=e.normal.y*this.max.y):(t+=e.normal.y*this.max.y,i+=e.normal.y*this.min.y),e.normal.z>0?(t+=e.normal.z*this.min.z,i+=e.normal.z*this.max.z):(t+=e.normal.z*this.max.z,i+=e.normal.z*this.min.z),t<=-e.constant&&i>=-e.constant}intersectsTriangle(e){if(this.isEmpty())return!1;this.getCenter(Br),Ps.subVectors(this.max,Br),Ki.subVectors(e.a,Br),Zi.subVectors(e.b,Br),Ji.subVectors(e.c,Br),ai.subVectors(Zi,Ki),oi.subVectors(Ji,Zi),Ei.subVectors(Ki,Ji);let t=[0,-ai.z,ai.y,0,-oi.z,oi.y,0,-Ei.z,Ei.y,ai.z,0,-ai.x,oi.z,0,-oi.x,Ei.z,0,-Ei.x,-ai.y,ai.x,0,-oi.y,oi.x,0,-Ei.y,Ei.x,0];return!Ga(t,Ki,Zi,Ji,Ps)||(t=[1,0,0,0,1,0,0,0,1],!Ga(t,Ki,Zi,Ji,Ps))?!1:(Ls.crossVectors(ai,oi),t=[Ls.x,Ls.y,Ls.z],Ga(t,Ki,Zi,Ji,Ps))}clampPoint(e,t){return t.copy(e).clamp(this.min,this.max)}distanceToPoint(e){return this.clampPoint(e,wn).distanceTo(e)}getBoundingSphere(e){return this.isEmpty()?e.makeEmpty():(this.getCenter(e.center),e.radius=this.getSize(wn).length()*.5),e}intersect(e){return this.min.max(e.min),this.max.min(e.max),this.isEmpty()&&this.makeEmpty(),this}union(e){return this.min.min(e.min),this.max.max(e.max),this}applyMatrix4(e){return this.isEmpty()?this:(Hn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(e),Hn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(e),Hn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(e),Hn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(e),Hn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(e),Hn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(e),Hn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(e),Hn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(e),this.setFromPoints(Hn),this)}translate(e){return this.min.add(e),this.max.add(e),this}equals(e){return e.min.equals(this.min)&&e.max.equals(this.max)}}const Hn=[new N,new N,new N,new N,new N,new N,new N,new N],wn=new N,Cs=new qi,Ki=new N,Zi=new N,Ji=new N,ai=new N,oi=new N,Ei=new N,Br=new N,Ps=new N,Ls=new N,Ai=new N;function Ga(n,e,t,i,r){for(let s=0,a=n.length-3;s<=a;s+=3){Ai.fromArray(n,s);const o=r.x*Math.abs(Ai.x)+r.y*Math.abs(Ai.y)+r.z*Math.abs(Ai.z),l=e.dot(Ai),c=t.dot(Ai),u=i.dot(Ai);if(Math.max(-Math.max(l,c,u),Math.min(l,c,u))>o)return!1}return!0}const Hd=new qi,zr=new N,Ha=new N;class Pr{constructor(e=new N,t=-1){this.isSphere=!0,this.center=e,this.radius=t}set(e,t){return this.center.copy(e),this.radius=t,this}setFromPoints(e,t){const i=this.center;t!==void 0?i.copy(t):Hd.setFromPoints(e).getCenter(i);let r=0;for(let s=0,a=e.length;s<a;s++)r=Math.max(r,i.distanceToSquared(e[s]));return this.radius=Math.sqrt(r),this}copy(e){return this.center.copy(e.center),this.radius=e.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(e){return e.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(e){return e.distanceTo(this.center)-this.radius}intersectsSphere(e){const t=this.radius+e.radius;return e.center.distanceToSquared(this.center)<=t*t}intersectsBox(e){return e.intersectsSphere(this)}intersectsPlane(e){return Math.abs(e.distanceToPoint(this.center))<=this.radius}clampPoint(e,t){const i=this.center.distanceToSquared(e);return t.copy(e),i>this.radius*this.radius&&(t.sub(this.center).normalize(),t.multiplyScalar(this.radius).add(this.center)),t}getBoundingBox(e){return this.isEmpty()?(e.makeEmpty(),e):(e.set(this.center,this.center),e.expandByScalar(this.radius),e)}applyMatrix4(e){return this.center.applyMatrix4(e),this.radius=this.radius*e.getMaxScaleOnAxis(),this}translate(e){return this.center.add(e),this}expandByPoint(e){if(this.isEmpty())return this.center.copy(e),this.radius=0,this;zr.subVectors(e,this.center);const t=zr.lengthSq();if(t>this.radius*this.radius){const i=Math.sqrt(t),r=(i-this.radius)*.5;this.center.addScaledVector(zr,r/i),this.radius+=r}return this}union(e){return e.isEmpty()?this:this.isEmpty()?(this.copy(e),this):(this.center.equals(e.center)===!0?this.radius=Math.max(this.radius,e.radius):(Ha.subVectors(e.center,this.center).setLength(e.radius),this.expandByPoint(zr.copy(e.center).add(Ha)),this.expandByPoint(zr.copy(e.center).sub(Ha))),this)}equals(e){return e.center.equals(this.center)&&e.radius===this.radius}clone(){return new this.constructor().copy(this)}}const Vn=new N,Va=new N,Ds=new N,li=new N,Wa=new N,Us=new N,Xa=new N;class Zo{constructor(e=new N,t=new N(0,0,-1)){this.origin=e,this.direction=t}set(e,t){return this.origin.copy(e),this.direction.copy(t),this}copy(e){return this.origin.copy(e.origin),this.direction.copy(e.direction),this}at(e,t){return t.copy(this.origin).addScaledVector(this.direction,e)}lookAt(e){return this.direction.copy(e).sub(this.origin).normalize(),this}recast(e){return this.origin.copy(this.at(e,Vn)),this}closestPointToPoint(e,t){t.subVectors(e,this.origin);const i=t.dot(this.direction);return i<0?t.copy(this.origin):t.copy(this.origin).addScaledVector(this.direction,i)}distanceToPoint(e){return Math.sqrt(this.distanceSqToPoint(e))}distanceSqToPoint(e){const t=Vn.subVectors(e,this.origin).dot(this.direction);return t<0?this.origin.distanceToSquared(e):(Vn.copy(this.origin).addScaledVector(this.direction,t),Vn.distanceToSquared(e))}distanceSqToSegment(e,t,i,r){Va.copy(e).add(t).multiplyScalar(.5),Ds.copy(t).sub(e).normalize(),li.copy(this.origin).sub(Va);const s=e.distanceTo(t)*.5,a=-this.direction.dot(Ds),o=li.dot(this.direction),l=-li.dot(Ds),c=li.lengthSq(),u=Math.abs(1-a*a);let d,h,f,m;if(u>0)if(d=a*l-o,h=a*o-l,m=s*u,d>=0)if(h>=-m)if(h<=m){const _=1/u;d*=_,h*=_,f=d*(d+a*h+2*o)+h*(a*d+h+2*l)+c}else h=s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h=-s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;else h<=-m?(d=Math.max(0,-(-a*s+o)),h=d>0?-s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c):h<=m?(d=0,h=Math.min(Math.max(-s,-l),s),f=h*(h+2*l)+c):(d=Math.max(0,-(a*s+o)),h=d>0?s:Math.min(Math.max(-s,-l),s),f=-d*d+h*(h+2*l)+c);else h=a>0?-s:s,d=Math.max(0,-(a*h+o)),f=-d*d+h*(h+2*l)+c;return i&&i.copy(this.origin).addScaledVector(this.direction,d),r&&r.copy(Va).addScaledVector(Ds,h),f}intersectSphere(e,t){Vn.subVectors(e.center,this.origin);const i=Vn.dot(this.direction),r=Vn.dot(Vn)-i*i,s=e.radius*e.radius;if(r>s)return null;const a=Math.sqrt(s-r),o=i-a,l=i+a;return l<0?null:o<0?this.at(l,t):this.at(o,t)}intersectsSphere(e){return this.distanceSqToPoint(e.center)<=e.radius*e.radius}distanceToPlane(e){const t=e.normal.dot(this.direction);if(t===0)return e.distanceToPoint(this.origin)===0?0:null;const i=-(this.origin.dot(e.normal)+e.constant)/t;return i>=0?i:null}intersectPlane(e,t){const i=this.distanceToPlane(e);return i===null?null:this.at(i,t)}intersectsPlane(e){const t=e.distanceToPoint(this.origin);return t===0||e.normal.dot(this.direction)*t<0}intersectBox(e,t){let i,r,s,a,o,l;const c=1/this.direction.x,u=1/this.direction.y,d=1/this.direction.z,h=this.origin;return c>=0?(i=(e.min.x-h.x)*c,r=(e.max.x-h.x)*c):(i=(e.max.x-h.x)*c,r=(e.min.x-h.x)*c),u>=0?(s=(e.min.y-h.y)*u,a=(e.max.y-h.y)*u):(s=(e.max.y-h.y)*u,a=(e.min.y-h.y)*u),i>a||s>r||((s>i||isNaN(i))&&(i=s),(a<r||isNaN(r))&&(r=a),d>=0?(o=(e.min.z-h.z)*d,l=(e.max.z-h.z)*d):(o=(e.max.z-h.z)*d,l=(e.min.z-h.z)*d),i>l||o>r)||((o>i||i!==i)&&(i=o),(l<r||r!==r)&&(r=l),r<0)?null:this.at(i>=0?i:r,t)}intersectsBox(e){return this.intersectBox(e,Vn)!==null}intersectTriangle(e,t,i,r,s){Wa.subVectors(t,e),Us.subVectors(i,e),Xa.crossVectors(Wa,Us);let a=this.direction.dot(Xa),o;if(a>0){if(r)return null;o=1}else if(a<0)o=-1,a=-a;else return null;li.subVectors(this.origin,e);const l=o*this.direction.dot(Us.crossVectors(li,Us));if(l<0)return null;const c=o*this.direction.dot(Wa.cross(li));if(c<0||l+c>a)return null;const u=-o*li.dot(Xa);return u<0?null:this.at(u/a,s)}applyMatrix4(e){return this.origin.applyMatrix4(e),this.direction.transformDirection(e),this}equals(e){return e.origin.equals(this.origin)&&e.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}}class dt{constructor(e,t,i,r,s,a,o,l,c,u,d,h,f,m,_,g){dt.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],e!==void 0&&this.set(e,t,i,r,s,a,o,l,c,u,d,h,f,m,_,g)}set(e,t,i,r,s,a,o,l,c,u,d,h,f,m,_,g){const p=this.elements;return p[0]=e,p[4]=t,p[8]=i,p[12]=r,p[1]=s,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=u,p[10]=d,p[14]=h,p[3]=f,p[7]=m,p[11]=_,p[15]=g,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new dt().fromArray(this.elements)}copy(e){const t=this.elements,i=e.elements;return t[0]=i[0],t[1]=i[1],t[2]=i[2],t[3]=i[3],t[4]=i[4],t[5]=i[5],t[6]=i[6],t[7]=i[7],t[8]=i[8],t[9]=i[9],t[10]=i[10],t[11]=i[11],t[12]=i[12],t[13]=i[13],t[14]=i[14],t[15]=i[15],this}copyPosition(e){const t=this.elements,i=e.elements;return t[12]=i[12],t[13]=i[13],t[14]=i[14],this}setFromMatrix3(e){const t=e.elements;return this.set(t[0],t[3],t[6],0,t[1],t[4],t[7],0,t[2],t[5],t[8],0,0,0,0,1),this}extractBasis(e,t,i){return e.setFromMatrixColumn(this,0),t.setFromMatrixColumn(this,1),i.setFromMatrixColumn(this,2),this}makeBasis(e,t,i){return this.set(e.x,t.x,i.x,0,e.y,t.y,i.y,0,e.z,t.z,i.z,0,0,0,0,1),this}extractRotation(e){const t=this.elements,i=e.elements,r=1/Qi.setFromMatrixColumn(e,0).length(),s=1/Qi.setFromMatrixColumn(e,1).length(),a=1/Qi.setFromMatrixColumn(e,2).length();return t[0]=i[0]*r,t[1]=i[1]*r,t[2]=i[2]*r,t[3]=0,t[4]=i[4]*s,t[5]=i[5]*s,t[6]=i[6]*s,t[7]=0,t[8]=i[8]*a,t[9]=i[9]*a,t[10]=i[10]*a,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromEuler(e){const t=this.elements,i=e.x,r=e.y,s=e.z,a=Math.cos(i),o=Math.sin(i),l=Math.cos(r),c=Math.sin(r),u=Math.cos(s),d=Math.sin(s);if(e.order==="XYZ"){const h=a*u,f=a*d,m=o*u,_=o*d;t[0]=l*u,t[4]=-l*d,t[8]=c,t[1]=f+m*c,t[5]=h-_*c,t[9]=-o*l,t[2]=_-h*c,t[6]=m+f*c,t[10]=a*l}else if(e.order==="YXZ"){const h=l*u,f=l*d,m=c*u,_=c*d;t[0]=h+_*o,t[4]=m*o-f,t[8]=a*c,t[1]=a*d,t[5]=a*u,t[9]=-o,t[2]=f*o-m,t[6]=_+h*o,t[10]=a*l}else if(e.order==="ZXY"){const h=l*u,f=l*d,m=c*u,_=c*d;t[0]=h-_*o,t[4]=-a*d,t[8]=m+f*o,t[1]=f+m*o,t[5]=a*u,t[9]=_-h*o,t[2]=-a*c,t[6]=o,t[10]=a*l}else if(e.order==="ZYX"){const h=a*u,f=a*d,m=o*u,_=o*d;t[0]=l*u,t[4]=m*c-f,t[8]=h*c+_,t[1]=l*d,t[5]=_*c+h,t[9]=f*c-m,t[2]=-c,t[6]=o*l,t[10]=a*l}else if(e.order==="YZX"){const h=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=_-h*d,t[8]=m*d+f,t[1]=d,t[5]=a*u,t[9]=-o*u,t[2]=-c*u,t[6]=f*d+m,t[10]=h-_*d}else if(e.order==="XZY"){const h=a*l,f=a*c,m=o*l,_=o*c;t[0]=l*u,t[4]=-d,t[8]=c*u,t[1]=h*d+_,t[5]=a*u,t[9]=f*d-m,t[2]=m*d-f,t[6]=o*u,t[10]=_*d+h}return t[3]=0,t[7]=0,t[11]=0,t[12]=0,t[13]=0,t[14]=0,t[15]=1,this}makeRotationFromQuaternion(e){return this.compose(Vd,e,Wd)}lookAt(e,t,i){const r=this.elements;return un.subVectors(e,t),un.lengthSq()===0&&(un.z=1),un.normalize(),ci.crossVectors(i,un),ci.lengthSq()===0&&(Math.abs(i.z)===1?un.x+=1e-4:un.z+=1e-4,un.normalize(),ci.crossVectors(i,un)),ci.normalize(),Is.crossVectors(un,ci),r[0]=ci.x,r[4]=Is.x,r[8]=un.x,r[1]=ci.y,r[5]=Is.y,r[9]=un.y,r[2]=ci.z,r[6]=Is.z,r[10]=un.z,this}multiply(e){return this.multiplyMatrices(this,e)}premultiply(e){return this.multiplyMatrices(e,this)}multiplyMatrices(e,t){const i=e.elements,r=t.elements,s=this.elements,a=i[0],o=i[4],l=i[8],c=i[12],u=i[1],d=i[5],h=i[9],f=i[13],m=i[2],_=i[6],g=i[10],p=i[14],M=i[3],x=i[7],v=i[11],L=i[15],w=r[0],A=r[4],P=r[8],b=r[12],y=r[1],D=r[5],G=r[9],U=r[13],V=r[2],Z=r[6],K=r[10],ie=r[14],$=r[3],le=r[7],he=r[11],xe=r[15];return s[0]=a*w+o*y+l*V+c*$,s[4]=a*A+o*D+l*Z+c*le,s[8]=a*P+o*G+l*K+c*he,s[12]=a*b+o*U+l*ie+c*xe,s[1]=u*w+d*y+h*V+f*$,s[5]=u*A+d*D+h*Z+f*le,s[9]=u*P+d*G+h*K+f*he,s[13]=u*b+d*U+h*ie+f*xe,s[2]=m*w+_*y+g*V+p*$,s[6]=m*A+_*D+g*Z+p*le,s[10]=m*P+_*G+g*K+p*he,s[14]=m*b+_*U+g*ie+p*xe,s[3]=M*w+x*y+v*V+L*$,s[7]=M*A+x*D+v*Z+L*le,s[11]=M*P+x*G+v*K+L*he,s[15]=M*b+x*U+v*ie+L*xe,this}multiplyScalar(e){const t=this.elements;return t[0]*=e,t[4]*=e,t[8]*=e,t[12]*=e,t[1]*=e,t[5]*=e,t[9]*=e,t[13]*=e,t[2]*=e,t[6]*=e,t[10]*=e,t[14]*=e,t[3]*=e,t[7]*=e,t[11]*=e,t[15]*=e,this}determinant(){const e=this.elements,t=e[0],i=e[4],r=e[8],s=e[12],a=e[1],o=e[5],l=e[9],c=e[13],u=e[2],d=e[6],h=e[10],f=e[14],m=e[3],_=e[7],g=e[11],p=e[15];return m*(+s*l*d-r*c*d-s*o*h+i*c*h+r*o*f-i*l*f)+_*(+t*l*f-t*c*h+s*a*h-r*a*f+r*c*u-s*l*u)+g*(+t*c*d-t*o*f-s*a*d+i*a*f+s*o*u-i*c*u)+p*(-r*o*u-t*l*d+t*o*h+r*a*d-i*a*h+i*l*u)}transpose(){const e=this.elements;let t;return t=e[1],e[1]=e[4],e[4]=t,t=e[2],e[2]=e[8],e[8]=t,t=e[6],e[6]=e[9],e[9]=t,t=e[3],e[3]=e[12],e[12]=t,t=e[7],e[7]=e[13],e[13]=t,t=e[11],e[11]=e[14],e[14]=t,this}setPosition(e,t,i){const r=this.elements;return e.isVector3?(r[12]=e.x,r[13]=e.y,r[14]=e.z):(r[12]=e,r[13]=t,r[14]=i),this}invert(){const e=this.elements,t=e[0],i=e[1],r=e[2],s=e[3],a=e[4],o=e[5],l=e[6],c=e[7],u=e[8],d=e[9],h=e[10],f=e[11],m=e[12],_=e[13],g=e[14],p=e[15],M=d*g*c-_*h*c+_*l*f-o*g*f-d*l*p+o*h*p,x=m*h*c-u*g*c-m*l*f+a*g*f+u*l*p-a*h*p,v=u*_*c-m*d*c+m*o*f-a*_*f-u*o*p+a*d*p,L=m*d*l-u*_*l-m*o*h+a*_*h+u*o*g-a*d*g,w=t*M+i*x+r*v+s*L;if(w===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);const A=1/w;return e[0]=M*A,e[1]=(_*h*s-d*g*s-_*r*f+i*g*f+d*r*p-i*h*p)*A,e[2]=(o*g*s-_*l*s+_*r*c-i*g*c-o*r*p+i*l*p)*A,e[3]=(d*l*s-o*h*s-d*r*c+i*h*c+o*r*f-i*l*f)*A,e[4]=x*A,e[5]=(u*g*s-m*h*s+m*r*f-t*g*f-u*r*p+t*h*p)*A,e[6]=(m*l*s-a*g*s-m*r*c+t*g*c+a*r*p-t*l*p)*A,e[7]=(a*h*s-u*l*s+u*r*c-t*h*c-a*r*f+t*l*f)*A,e[8]=v*A,e[9]=(m*d*s-u*_*s-m*i*f+t*_*f+u*i*p-t*d*p)*A,e[10]=(a*_*s-m*o*s+m*i*c-t*_*c-a*i*p+t*o*p)*A,e[11]=(u*o*s-a*d*s-u*i*c+t*d*c+a*i*f-t*o*f)*A,e[12]=L*A,e[13]=(u*_*r-m*d*r+m*i*h-t*_*h-u*i*g+t*d*g)*A,e[14]=(m*o*r-a*_*r-m*i*l+t*_*l+a*i*g-t*o*g)*A,e[15]=(a*d*r-u*o*r+u*i*l-t*d*l-a*i*h+t*o*h)*A,this}scale(e){const t=this.elements,i=e.x,r=e.y,s=e.z;return t[0]*=i,t[4]*=r,t[8]*=s,t[1]*=i,t[5]*=r,t[9]*=s,t[2]*=i,t[6]*=r,t[10]*=s,t[3]*=i,t[7]*=r,t[11]*=s,this}getMaxScaleOnAxis(){const e=this.elements,t=e[0]*e[0]+e[1]*e[1]+e[2]*e[2],i=e[4]*e[4]+e[5]*e[5]+e[6]*e[6],r=e[8]*e[8]+e[9]*e[9]+e[10]*e[10];return Math.sqrt(Math.max(t,i,r))}makeTranslation(e,t,i){return e.isVector3?this.set(1,0,0,e.x,0,1,0,e.y,0,0,1,e.z,0,0,0,1):this.set(1,0,0,e,0,1,0,t,0,0,1,i,0,0,0,1),this}makeRotationX(e){const t=Math.cos(e),i=Math.sin(e);return this.set(1,0,0,0,0,t,-i,0,0,i,t,0,0,0,0,1),this}makeRotationY(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,0,i,0,0,1,0,0,-i,0,t,0,0,0,0,1),this}makeRotationZ(e){const t=Math.cos(e),i=Math.sin(e);return this.set(t,-i,0,0,i,t,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(e,t){const i=Math.cos(t),r=Math.sin(t),s=1-i,a=e.x,o=e.y,l=e.z,c=s*a,u=s*o;return this.set(c*a+i,c*o-r*l,c*l+r*o,0,c*o+r*l,u*o+i,u*l-r*a,0,c*l-r*o,u*l+r*a,s*l*l+i,0,0,0,0,1),this}makeScale(e,t,i){return this.set(e,0,0,0,0,t,0,0,0,0,i,0,0,0,0,1),this}makeShear(e,t,i,r,s,a){return this.set(1,i,s,0,e,1,a,0,t,r,1,0,0,0,0,1),this}compose(e,t,i){const r=this.elements,s=t._x,a=t._y,o=t._z,l=t._w,c=s+s,u=a+a,d=o+o,h=s*c,f=s*u,m=s*d,_=a*u,g=a*d,p=o*d,M=l*c,x=l*u,v=l*d,L=i.x,w=i.y,A=i.z;return r[0]=(1-(_+p))*L,r[1]=(f+v)*L,r[2]=(m-x)*L,r[3]=0,r[4]=(f-v)*w,r[5]=(1-(h+p))*w,r[6]=(g+M)*w,r[7]=0,r[8]=(m+x)*A,r[9]=(g-M)*A,r[10]=(1-(h+_))*A,r[11]=0,r[12]=e.x,r[13]=e.y,r[14]=e.z,r[15]=1,this}decompose(e,t,i){const r=this.elements;let s=Qi.set(r[0],r[1],r[2]).length();const a=Qi.set(r[4],r[5],r[6]).length(),o=Qi.set(r[8],r[9],r[10]).length();this.determinant()<0&&(s=-s),e.x=r[12],e.y=r[13],e.z=r[14],En.copy(this);const c=1/s,u=1/a,d=1/o;return En.elements[0]*=c,En.elements[1]*=c,En.elements[2]*=c,En.elements[4]*=u,En.elements[5]*=u,En.elements[6]*=u,En.elements[8]*=d,En.elements[9]*=d,En.elements[10]*=d,t.setFromRotationMatrix(En),i.x=s,i.y=a,i.z=o,this}makePerspective(e,t,i,r,s,a,o=2e3){const l=this.elements,c=2*s/(t-e),u=2*s/(i-r),d=(t+e)/(t-e),h=(i+r)/(i-r);let f,m;if(o===2e3)f=-(a+s)/(a-s),m=-2*a*s/(a-s);else if(o===2001)f=-a/(a-s),m=-a*s/(a-s);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=d,l[12]=0,l[1]=0,l[5]=u,l[9]=h,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=m,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(e,t,i,r,s,a,o=2e3){const l=this.elements,c=1/(t-e),u=1/(i-r),d=1/(a-s),h=(t+e)*c,f=(i+r)*u;let m,_;if(o===2e3)m=(a+s)*d,_=-2*d;else if(o===2001)m=s*d,_=-1*d;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-h,l[1]=0,l[5]=2*u,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=_,l[14]=-m,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(e){const t=this.elements,i=e.elements;for(let r=0;r<16;r++)if(t[r]!==i[r])return!1;return!0}fromArray(e,t=0){for(let i=0;i<16;i++)this.elements[i]=e[i+t];return this}toArray(e=[],t=0){const i=this.elements;return e[t]=i[0],e[t+1]=i[1],e[t+2]=i[2],e[t+3]=i[3],e[t+4]=i[4],e[t+5]=i[5],e[t+6]=i[6],e[t+7]=i[7],e[t+8]=i[8],e[t+9]=i[9],e[t+10]=i[10],e[t+11]=i[11],e[t+12]=i[12],e[t+13]=i[13],e[t+14]=i[14],e[t+15]=i[15],e}}const Qi=new N,En=new dt,Vd=new N(0,0,0),Wd=new N(1,1,1),ci=new N,Is=new N,un=new N,Wl=new dt,Xl=new Ms;class zn{constructor(e=0,t=0,i=0,r=zn.DEFAULT_ORDER){this.isEuler=!0,this._x=e,this._y=t,this._z=i,this._order=r}get x(){return this._x}set x(e){this._x=e,this._onChangeCallback()}get y(){return this._y}set y(e){this._y=e,this._onChangeCallback()}get z(){return this._z}set z(e){this._z=e,this._onChangeCallback()}get order(){return this._order}set order(e){this._order=e,this._onChangeCallback()}set(e,t,i,r=this._order){return this._x=e,this._y=t,this._z=i,this._order=r,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(e){return this._x=e._x,this._y=e._y,this._z=e._z,this._order=e._order,this._onChangeCallback(),this}setFromRotationMatrix(e,t=this._order,i=!0){const r=e.elements,s=r[0],a=r[4],o=r[8],l=r[1],c=r[5],u=r[9],d=r[2],h=r[6],f=r[10];switch(t){case"XYZ":this._y=Math.asin(qt(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-u,f),this._z=Math.atan2(-a,s)):(this._x=Math.atan2(h,c),this._z=0);break;case"YXZ":this._x=Math.asin(-qt(u,-1,1)),Math.abs(u)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-d,s),this._z=0);break;case"ZXY":this._x=Math.asin(qt(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(-d,f),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,s));break;case"ZYX":this._y=Math.asin(-qt(d,-1,1)),Math.abs(d)<.9999999?(this._x=Math.atan2(h,f),this._z=Math.atan2(l,s)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(qt(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-u,c),this._y=Math.atan2(-d,s)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-qt(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(h,c),this._y=Math.atan2(o,s)):(this._x=Math.atan2(-u,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+t)}return this._order=t,i===!0&&this._onChangeCallback(),this}setFromQuaternion(e,t,i){return Wl.makeRotationFromQuaternion(e),this.setFromRotationMatrix(Wl,t,i)}setFromVector3(e,t=this._order){return this.set(e.x,e.y,e.z,t)}reorder(e){return Xl.setFromEuler(this),this.setFromQuaternion(Xl,e)}equals(e){return e._x===this._x&&e._y===this._y&&e._z===this._z&&e._order===this._order}fromArray(e){return this._x=e[0],this._y=e[1],this._z=e[2],e[3]!==void 0&&(this._order=e[3]),this._onChangeCallback(),this}toArray(e=[],t=0){return e[t]=this._x,e[t+1]=this._y,e[t+2]=this._z,e[t+3]=this._order,e}_onChange(e){return this._onChangeCallback=e,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}}zn.DEFAULT_ORDER="XYZ";class Jo{constructor(){this.mask=1}set(e){this.mask=(1<<e|0)>>>0}enable(e){this.mask|=1<<e|0}enableAll(){this.mask=-1}toggle(e){this.mask^=1<<e|0}disable(e){this.mask&=~(1<<e|0)}disableAll(){this.mask=0}test(e){return(this.mask&e.mask)!==0}isEnabled(e){return(this.mask&(1<<e|0))!==0}}let Xd=0;const ql=new N,er=new Ms,Wn=new dt,Fs=new N,Gr=new N,qd=new N,jd=new Ms,jl=new N(1,0,0),$l=new N(0,1,0),Yl=new N(0,0,1),Kl={type:"added"},$d={type:"removed"},tr={type:"childadded",child:null},qa={type:"childremoved",child:null};class wt extends Rr{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Xd++}),this.uuid=Cr(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=wt.DEFAULT_UP.clone();const e=new N,t=new zn,i=new Ms,r=new N(1,1,1);function s(){i.setFromEuler(t,!1)}function a(){t.setFromQuaternion(i,void 0,!1)}t._onChange(s),i._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:e},rotation:{configurable:!0,enumerable:!0,value:t},quaternion:{configurable:!0,enumerable:!0,value:i},scale:{configurable:!0,enumerable:!0,value:r},modelViewMatrix:{value:new dt},normalMatrix:{value:new Ge}}),this.matrix=new dt,this.matrixWorld=new dt,this.matrixAutoUpdate=wt.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Jo,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(e){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(e),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(e){return this.quaternion.premultiply(e),this}setRotationFromAxisAngle(e,t){this.quaternion.setFromAxisAngle(e,t)}setRotationFromEuler(e){this.quaternion.setFromEuler(e,!0)}setRotationFromMatrix(e){this.quaternion.setFromRotationMatrix(e)}setRotationFromQuaternion(e){this.quaternion.copy(e)}rotateOnAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.multiply(er),this}rotateOnWorldAxis(e,t){return er.setFromAxisAngle(e,t),this.quaternion.premultiply(er),this}rotateX(e){return this.rotateOnAxis(jl,e)}rotateY(e){return this.rotateOnAxis($l,e)}rotateZ(e){return this.rotateOnAxis(Yl,e)}translateOnAxis(e,t){return ql.copy(e).applyQuaternion(this.quaternion),this.position.add(ql.multiplyScalar(t)),this}translateX(e){return this.translateOnAxis(jl,e)}translateY(e){return this.translateOnAxis($l,e)}translateZ(e){return this.translateOnAxis(Yl,e)}localToWorld(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(this.matrixWorld)}worldToLocal(e){return this.updateWorldMatrix(!0,!1),e.applyMatrix4(Wn.copy(this.matrixWorld).invert())}lookAt(e,t,i){e.isVector3?Fs.copy(e):Fs.set(e,t,i);const r=this.parent;this.updateWorldMatrix(!0,!1),Gr.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?Wn.lookAt(Gr,Fs,this.up):Wn.lookAt(Fs,Gr,this.up),this.quaternion.setFromRotationMatrix(Wn),r&&(Wn.extractRotation(r.matrixWorld),er.setFromRotationMatrix(Wn),this.quaternion.premultiply(er.invert()))}add(e){if(arguments.length>1){for(let t=0;t<arguments.length;t++)this.add(arguments[t]);return this}return e===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",e),this):(e&&e.isObject3D?(e.removeFromParent(),e.parent=this,this.children.push(e),e.dispatchEvent(Kl),tr.child=e,this.dispatchEvent(tr),tr.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",e),this)}remove(e){if(arguments.length>1){for(let i=0;i<arguments.length;i++)this.remove(arguments[i]);return this}const t=this.children.indexOf(e);return t!==-1&&(e.parent=null,this.children.splice(t,1),e.dispatchEvent($d),qa.child=e,this.dispatchEvent(qa),qa.child=null),this}removeFromParent(){const e=this.parent;return e!==null&&e.remove(this),this}clear(){return this.remove(...this.children)}attach(e){return this.updateWorldMatrix(!0,!1),Wn.copy(this.matrixWorld).invert(),e.parent!==null&&(e.parent.updateWorldMatrix(!0,!1),Wn.multiply(e.parent.matrixWorld)),e.applyMatrix4(Wn),e.removeFromParent(),e.parent=this,this.children.push(e),e.updateWorldMatrix(!1,!0),e.dispatchEvent(Kl),tr.child=e,this.dispatchEvent(tr),tr.child=null,this}getObjectById(e){return this.getObjectByProperty("id",e)}getObjectByName(e){return this.getObjectByProperty("name",e)}getObjectByProperty(e,t){if(this[e]===t)return this;for(let i=0,r=this.children.length;i<r;i++){const a=this.children[i].getObjectByProperty(e,t);if(a!==void 0)return a}}getObjectsByProperty(e,t,i=[]){this[e]===t&&i.push(this);const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].getObjectsByProperty(e,t,i);return i}getWorldPosition(e){return this.updateWorldMatrix(!0,!1),e.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,e,qd),e}getWorldScale(e){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Gr,jd,e),e}getWorldDirection(e){this.updateWorldMatrix(!0,!1);const t=this.matrixWorld.elements;return e.set(t[8],t[9],t[10]).normalize()}raycast(){}traverse(e){e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverse(e)}traverseVisible(e){if(this.visible===!1)return;e(this);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].traverseVisible(e)}traverseAncestors(e){const t=this.parent;t!==null&&(e(t),t.traverseAncestors(e))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(e){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||e)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,e=!0);const t=this.children;for(let i=0,r=t.length;i<r;i++)t[i].updateMatrixWorld(e)}updateWorldMatrix(e,t){const i=this.parent;if(e===!0&&i!==null&&i.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),t===!0){const r=this.children;for(let s=0,a=r.length;s<a;s++)r[s].updateWorldMatrix(!1,!0)}}toJSON(e){const t=e===void 0||typeof e=="string",i={};t&&(e={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},i.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});const r={};r.uuid=this.uuid,r.type=this.type,this.name!==""&&(r.name=this.name),this.castShadow===!0&&(r.castShadow=!0),this.receiveShadow===!0&&(r.receiveShadow=!0),this.visible===!1&&(r.visible=!1),this.frustumCulled===!1&&(r.frustumCulled=!1),this.renderOrder!==0&&(r.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(r.userData=this.userData),r.layers=this.layers.mask,r.matrix=this.matrix.toArray(),r.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(r.matrixAutoUpdate=!1),this.isInstancedMesh&&(r.type="InstancedMesh",r.count=this.count,r.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(r.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(r.type="BatchedMesh",r.perObjectFrustumCulled=this.perObjectFrustumCulled,r.sortObjects=this.sortObjects,r.drawRanges=this._drawRanges,r.reservedRanges=this._reservedRanges,r.visibility=this._visibility,r.active=this._active,r.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),r.maxInstanceCount=this._maxInstanceCount,r.maxVertexCount=this._maxVertexCount,r.maxIndexCount=this._maxIndexCount,r.geometryInitialized=this._geometryInitialized,r.geometryCount=this._geometryCount,r.matricesTexture=this._matricesTexture.toJSON(e),this._colorsTexture!==null&&(r.colorsTexture=this._colorsTexture.toJSON(e)),this.boundingSphere!==null&&(r.boundingSphere={center:r.boundingSphere.center.toArray(),radius:r.boundingSphere.radius}),this.boundingBox!==null&&(r.boundingBox={min:r.boundingBox.min.toArray(),max:r.boundingBox.max.toArray()}));function s(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(e)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?r.background=this.background.toJSON():this.background.isTexture&&(r.background=this.background.toJSON(e).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(r.environment=this.environment.toJSON(e).uuid);else if(this.isMesh||this.isLine||this.isPoints){r.geometry=s(e.geometries,this.geometry);const o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){const l=o.shapes;if(Array.isArray(l))for(let c=0,u=l.length;c<u;c++){const d=l[c];s(e.shapes,d)}else s(e.shapes,l)}}if(this.isSkinnedMesh&&(r.bindMode=this.bindMode,r.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(s(e.skeletons,this.skeleton),r.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){const o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(s(e.materials,this.material[l]));r.material=o}else r.material=s(e.materials,this.material);if(this.children.length>0){r.children=[];for(let o=0;o<this.children.length;o++)r.children.push(this.children[o].toJSON(e).object)}if(this.animations.length>0){r.animations=[];for(let o=0;o<this.animations.length;o++){const l=this.animations[o];r.animations.push(s(e.animations,l))}}if(t){const o=a(e.geometries),l=a(e.materials),c=a(e.textures),u=a(e.images),d=a(e.shapes),h=a(e.skeletons),f=a(e.animations),m=a(e.nodes);o.length>0&&(i.geometries=o),l.length>0&&(i.materials=l),c.length>0&&(i.textures=c),u.length>0&&(i.images=u),d.length>0&&(i.shapes=d),h.length>0&&(i.skeletons=h),f.length>0&&(i.animations=f),m.length>0&&(i.nodes=m)}return i.object=r,i;function a(o){const l=[];for(const c in o){const u=o[c];delete u.metadata,l.push(u)}return l}}clone(e){return new this.constructor().copy(this,e)}copy(e,t=!0){if(this.name=e.name,this.up.copy(e.up),this.position.copy(e.position),this.rotation.order=e.rotation.order,this.quaternion.copy(e.quaternion),this.scale.copy(e.scale),this.matrix.copy(e.matrix),this.matrixWorld.copy(e.matrixWorld),this.matrixAutoUpdate=e.matrixAutoUpdate,this.matrixWorldAutoUpdate=e.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=e.matrixWorldNeedsUpdate,this.layers.mask=e.layers.mask,this.visible=e.visible,this.castShadow=e.castShadow,this.receiveShadow=e.receiveShadow,this.frustumCulled=e.frustumCulled,this.renderOrder=e.renderOrder,this.animations=e.animations.slice(),this.userData=JSON.parse(JSON.stringify(e.userData)),t===!0)for(let i=0;i<e.children.length;i++){const r=e.children[i];this.add(r.clone())}return this}}wt.DEFAULT_UP=new N(0,1,0);wt.DEFAULT_MATRIX_AUTO_UPDATE=!0;wt.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;const An=new N,Xn=new N,ja=new N,qn=new N,nr=new N,ir=new N,Zl=new N,$a=new N,Ya=new N,Ka=new N,Za=new ot,Ja=new ot,Qa=new ot;class Rn{constructor(e=new N,t=new N,i=new N){this.a=e,this.b=t,this.c=i}static getNormal(e,t,i,r){r.subVectors(i,t),An.subVectors(e,t),r.cross(An);const s=r.lengthSq();return s>0?r.multiplyScalar(1/Math.sqrt(s)):r.set(0,0,0)}static getBarycoord(e,t,i,r,s){An.subVectors(r,t),Xn.subVectors(i,t),ja.subVectors(e,t);const a=An.dot(An),o=An.dot(Xn),l=An.dot(ja),c=Xn.dot(Xn),u=Xn.dot(ja),d=a*c-o*o;if(d===0)return s.set(0,0,0),null;const h=1/d,f=(c*l-o*u)*h,m=(a*u-o*l)*h;return s.set(1-f-m,m,f)}static containsPoint(e,t,i,r){return this.getBarycoord(e,t,i,r,qn)===null?!1:qn.x>=0&&qn.y>=0&&qn.x+qn.y<=1}static getInterpolation(e,t,i,r,s,a,o,l){return this.getBarycoord(e,t,i,r,qn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(s,qn.x),l.addScaledVector(a,qn.y),l.addScaledVector(o,qn.z),l)}static getInterpolatedAttribute(e,t,i,r,s,a){return Za.setScalar(0),Ja.setScalar(0),Qa.setScalar(0),Za.fromBufferAttribute(e,t),Ja.fromBufferAttribute(e,i),Qa.fromBufferAttribute(e,r),a.setScalar(0),a.addScaledVector(Za,s.x),a.addScaledVector(Ja,s.y),a.addScaledVector(Qa,s.z),a}static isFrontFacing(e,t,i,r){return An.subVectors(i,t),Xn.subVectors(e,t),An.cross(Xn).dot(r)<0}set(e,t,i){return this.a.copy(e),this.b.copy(t),this.c.copy(i),this}setFromPointsAndIndices(e,t,i,r){return this.a.copy(e[t]),this.b.copy(e[i]),this.c.copy(e[r]),this}setFromAttributeAndIndices(e,t,i,r){return this.a.fromBufferAttribute(e,t),this.b.fromBufferAttribute(e,i),this.c.fromBufferAttribute(e,r),this}clone(){return new this.constructor().copy(this)}copy(e){return this.a.copy(e.a),this.b.copy(e.b),this.c.copy(e.c),this}getArea(){return An.subVectors(this.c,this.b),Xn.subVectors(this.a,this.b),An.cross(Xn).length()*.5}getMidpoint(e){return e.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(e){return Rn.getNormal(this.a,this.b,this.c,e)}getPlane(e){return e.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(e,t){return Rn.getBarycoord(e,this.a,this.b,this.c,t)}getInterpolation(e,t,i,r,s){return Rn.getInterpolation(e,this.a,this.b,this.c,t,i,r,s)}containsPoint(e){return Rn.containsPoint(e,this.a,this.b,this.c)}isFrontFacing(e){return Rn.isFrontFacing(this.a,this.b,this.c,e)}intersectsBox(e){return e.intersectsTriangle(this)}closestPointToPoint(e,t){const i=this.a,r=this.b,s=this.c;let a,o;nr.subVectors(r,i),ir.subVectors(s,i),$a.subVectors(e,i);const l=nr.dot($a),c=ir.dot($a);if(l<=0&&c<=0)return t.copy(i);Ya.subVectors(e,r);const u=nr.dot(Ya),d=ir.dot(Ya);if(u>=0&&d<=u)return t.copy(r);const h=l*d-u*c;if(h<=0&&l>=0&&u<=0)return a=l/(l-u),t.copy(i).addScaledVector(nr,a);Ka.subVectors(e,s);const f=nr.dot(Ka),m=ir.dot(Ka);if(m>=0&&f<=m)return t.copy(s);const _=f*c-l*m;if(_<=0&&c>=0&&m<=0)return o=c/(c-m),t.copy(i).addScaledVector(ir,o);const g=u*m-f*d;if(g<=0&&d-u>=0&&f-m>=0)return Zl.subVectors(s,r),o=(d-u)/(d-u+(f-m)),t.copy(r).addScaledVector(Zl,o);const p=1/(g+_+h);return a=_*p,o=h*p,t.copy(i).addScaledVector(nr,a).addScaledVector(ir,o)}equals(e){return e.a.equals(this.a)&&e.b.equals(this.b)&&e.c.equals(this.c)}}const Bu={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ui={h:0,s:0,l:0},Ns={h:0,s:0,l:0};function eo(n,e,t){return t<0&&(t+=1),t>1&&(t-=1),t<1/6?n+(e-n)*6*t:t<1/2?e:t<2/3?n+(e-n)*6*(2/3-t):n}class De{constructor(e,t,i){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(e,t,i)}set(e,t,i){if(t===void 0&&i===void 0){const r=e;r&&r.isColor?this.copy(r):typeof r=="number"?this.setHex(r):typeof r=="string"&&this.setStyle(r)}else this.setRGB(e,t,i);return this}setScalar(e){return this.r=e,this.g=e,this.b=e,this}setHex(e,t=St){return e=Math.floor(e),this.r=(e>>16&255)/255,this.g=(e>>8&255)/255,this.b=(e&255)/255,Qe.toWorkingColorSpace(this,t),this}setRGB(e,t,i,r=Qe.workingColorSpace){return this.r=e,this.g=t,this.b=i,Qe.toWorkingColorSpace(this,r),this}setHSL(e,t,i,r=Qe.workingColorSpace){if(e=Ko(e,1),t=qt(t,0,1),i=qt(i,0,1),t===0)this.r=this.g=this.b=i;else{const s=i<=.5?i*(1+t):i+t-i*t,a=2*i-s;this.r=eo(a,s,e+1/3),this.g=eo(a,s,e),this.b=eo(a,s,e-1/3)}return Qe.toWorkingColorSpace(this,r),this}setStyle(e,t=St){function i(s){s!==void 0&&parseFloat(s)<1&&console.warn("THREE.Color: Alpha component of "+e+" will be ignored.")}let r;if(r=/^(\w+)\(([^\)]*)\)/.exec(e)){let s;const a=r[1],o=r[2];switch(a){case"rgb":case"rgba":if(s=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(255,parseInt(s[1],10))/255,Math.min(255,parseInt(s[2],10))/255,Math.min(255,parseInt(s[3],10))/255,t);if(s=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setRGB(Math.min(100,parseInt(s[1],10))/100,Math.min(100,parseInt(s[2],10))/100,Math.min(100,parseInt(s[3],10))/100,t);break;case"hsl":case"hsla":if(s=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return i(s[4]),this.setHSL(parseFloat(s[1])/360,parseFloat(s[2])/100,parseFloat(s[3])/100,t);break;default:console.warn("THREE.Color: Unknown color model "+e)}}else if(r=/^\#([A-Fa-f\d]+)$/.exec(e)){const s=r[1],a=s.length;if(a===3)return this.setRGB(parseInt(s.charAt(0),16)/15,parseInt(s.charAt(1),16)/15,parseInt(s.charAt(2),16)/15,t);if(a===6)return this.setHex(parseInt(s,16),t);console.warn("THREE.Color: Invalid hex color "+e)}else if(e&&e.length>0)return this.setColorName(e,t);return this}setColorName(e,t=St){const i=Bu[e.toLowerCase()];return i!==void 0?this.setHex(i,t):console.warn("THREE.Color: Unknown color "+e),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(e){return this.r=e.r,this.g=e.g,this.b=e.b,this}copySRGBToLinear(e){return this.r=ti(e.r),this.g=ti(e.g),this.b=ti(e.b),this}copyLinearToSRGB(e){return this.r=vr(e.r),this.g=vr(e.g),this.b=vr(e.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(e=St){return Qe.fromWorkingColorSpace(Ot.copy(this),e),Math.round(qt(Ot.r*255,0,255))*65536+Math.round(qt(Ot.g*255,0,255))*256+Math.round(qt(Ot.b*255,0,255))}getHexString(e=St){return("000000"+this.getHex(e).toString(16)).slice(-6)}getHSL(e,t=Qe.workingColorSpace){Qe.fromWorkingColorSpace(Ot.copy(this),t);const i=Ot.r,r=Ot.g,s=Ot.b,a=Math.max(i,r,s),o=Math.min(i,r,s);let l,c;const u=(o+a)/2;if(o===a)l=0,c=0;else{const d=a-o;switch(c=u<=.5?d/(a+o):d/(2-a-o),a){case i:l=(r-s)/d+(r<s?6:0);break;case r:l=(s-i)/d+2;break;case s:l=(i-r)/d+4;break}l/=6}return e.h=l,e.s=c,e.l=u,e}getRGB(e,t=Qe.workingColorSpace){return Qe.fromWorkingColorSpace(Ot.copy(this),t),e.r=Ot.r,e.g=Ot.g,e.b=Ot.b,e}getStyle(e=St){Qe.fromWorkingColorSpace(Ot.copy(this),e);const t=Ot.r,i=Ot.g,r=Ot.b;return e!==St?`color(${e} ${t.toFixed(3)} ${i.toFixed(3)} ${r.toFixed(3)})`:`rgb(${Math.round(t*255)},${Math.round(i*255)},${Math.round(r*255)})`}offsetHSL(e,t,i){return this.getHSL(ui),this.setHSL(ui.h+e,ui.s+t,ui.l+i)}add(e){return this.r+=e.r,this.g+=e.g,this.b+=e.b,this}addColors(e,t){return this.r=e.r+t.r,this.g=e.g+t.g,this.b=e.b+t.b,this}addScalar(e){return this.r+=e,this.g+=e,this.b+=e,this}sub(e){return this.r=Math.max(0,this.r-e.r),this.g=Math.max(0,this.g-e.g),this.b=Math.max(0,this.b-e.b),this}multiply(e){return this.r*=e.r,this.g*=e.g,this.b*=e.b,this}multiplyScalar(e){return this.r*=e,this.g*=e,this.b*=e,this}lerp(e,t){return this.r+=(e.r-this.r)*t,this.g+=(e.g-this.g)*t,this.b+=(e.b-this.b)*t,this}lerpColors(e,t,i){return this.r=e.r+(t.r-e.r)*i,this.g=e.g+(t.g-e.g)*i,this.b=e.b+(t.b-e.b)*i,this}lerpHSL(e,t){this.getHSL(ui),e.getHSL(Ns);const i=ts(ui.h,Ns.h,t),r=ts(ui.s,Ns.s,t),s=ts(ui.l,Ns.l,t);return this.setHSL(i,r,s),this}setFromVector3(e){return this.r=e.x,this.g=e.y,this.b=e.z,this}applyMatrix3(e){const t=this.r,i=this.g,r=this.b,s=e.elements;return this.r=s[0]*t+s[3]*i+s[6]*r,this.g=s[1]*t+s[4]*i+s[7]*r,this.b=s[2]*t+s[5]*i+s[8]*r,this}equals(e){return e.r===this.r&&e.g===this.g&&e.b===this.b}fromArray(e,t=0){return this.r=e[t],this.g=e[t+1],this.b=e[t+2],this}toArray(e=[],t=0){return e[t]=this.r,e[t+1]=this.g,e[t+2]=this.b,e}fromBufferAttribute(e,t){return this.r=e.getX(t),this.g=e.getY(t),this.b=e.getZ(t),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}}const Ot=new De;De.NAMES=Bu;let Yd=0;class Lr extends Rr{static get type(){return"Material"}get type(){return this.constructor.type}set type(e){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yd++}),this.uuid=Cr(),this.name="",this.blending=1,this.side=0,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=204,this.blendDst=205,this.blendEquation=100,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new De(0,0,0),this.blendAlpha=0,this.depthFunc=3,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=519,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=7680,this.stencilZFail=7680,this.stencilZPass=7680,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(e){this._alphaTest>0!=e>0&&this.version++,this._alphaTest=e}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(e){if(e!==void 0)for(const t in e){const i=e[t];if(i===void 0){console.warn(`THREE.Material: parameter '${t}' has value of undefined.`);continue}const r=this[t];if(r===void 0){console.warn(`THREE.Material: '${t}' is not a property of THREE.${this.type}.`);continue}r&&r.isColor?r.set(i):r&&r.isVector3&&i&&i.isVector3?r.copy(i):this[t]=i}}toJSON(e){const t=e===void 0||typeof e=="string";t&&(e={textures:{},images:{}});const i={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};i.uuid=this.uuid,i.type=this.type,this.name!==""&&(i.name=this.name),this.color&&this.color.isColor&&(i.color=this.color.getHex()),this.roughness!==void 0&&(i.roughness=this.roughness),this.metalness!==void 0&&(i.metalness=this.metalness),this.sheen!==void 0&&(i.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(i.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(i.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(i.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(i.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(i.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(i.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(i.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(i.shininess=this.shininess),this.clearcoat!==void 0&&(i.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(i.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(i.clearcoatMap=this.clearcoatMap.toJSON(e).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(i.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(e).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(i.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(e).uuid,i.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(i.dispersion=this.dispersion),this.iridescence!==void 0&&(i.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(i.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(i.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(i.iridescenceMap=this.iridescenceMap.toJSON(e).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(i.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(e).uuid),this.anisotropy!==void 0&&(i.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(i.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(i.anisotropyMap=this.anisotropyMap.toJSON(e).uuid),this.map&&this.map.isTexture&&(i.map=this.map.toJSON(e).uuid),this.matcap&&this.matcap.isTexture&&(i.matcap=this.matcap.toJSON(e).uuid),this.alphaMap&&this.alphaMap.isTexture&&(i.alphaMap=this.alphaMap.toJSON(e).uuid),this.lightMap&&this.lightMap.isTexture&&(i.lightMap=this.lightMap.toJSON(e).uuid,i.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(i.aoMap=this.aoMap.toJSON(e).uuid,i.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(i.bumpMap=this.bumpMap.toJSON(e).uuid,i.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(i.normalMap=this.normalMap.toJSON(e).uuid,i.normalMapType=this.normalMapType,i.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(i.displacementMap=this.displacementMap.toJSON(e).uuid,i.displacementScale=this.displacementScale,i.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(i.roughnessMap=this.roughnessMap.toJSON(e).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(i.metalnessMap=this.metalnessMap.toJSON(e).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(i.emissiveMap=this.emissiveMap.toJSON(e).uuid),this.specularMap&&this.specularMap.isTexture&&(i.specularMap=this.specularMap.toJSON(e).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(i.specularIntensityMap=this.specularIntensityMap.toJSON(e).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(i.specularColorMap=this.specularColorMap.toJSON(e).uuid),this.envMap&&this.envMap.isTexture&&(i.envMap=this.envMap.toJSON(e).uuid,this.combine!==void 0&&(i.combine=this.combine)),this.envMapRotation!==void 0&&(i.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(i.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(i.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(i.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(i.gradientMap=this.gradientMap.toJSON(e).uuid),this.transmission!==void 0&&(i.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(i.transmissionMap=this.transmissionMap.toJSON(e).uuid),this.thickness!==void 0&&(i.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(i.thicknessMap=this.thicknessMap.toJSON(e).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(i.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(i.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(i.size=this.size),this.shadowSide!==null&&(i.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(i.sizeAttenuation=this.sizeAttenuation),this.blending!==1&&(i.blending=this.blending),this.side!==0&&(i.side=this.side),this.vertexColors===!0&&(i.vertexColors=!0),this.opacity<1&&(i.opacity=this.opacity),this.transparent===!0&&(i.transparent=!0),this.blendSrc!==204&&(i.blendSrc=this.blendSrc),this.blendDst!==205&&(i.blendDst=this.blendDst),this.blendEquation!==100&&(i.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(i.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(i.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(i.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(i.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(i.blendAlpha=this.blendAlpha),this.depthFunc!==3&&(i.depthFunc=this.depthFunc),this.depthTest===!1&&(i.depthTest=this.depthTest),this.depthWrite===!1&&(i.depthWrite=this.depthWrite),this.colorWrite===!1&&(i.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(i.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==519&&(i.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(i.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(i.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==7680&&(i.stencilFail=this.stencilFail),this.stencilZFail!==7680&&(i.stencilZFail=this.stencilZFail),this.stencilZPass!==7680&&(i.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(i.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(i.rotation=this.rotation),this.polygonOffset===!0&&(i.polygonOffset=!0),this.polygonOffsetFactor!==0&&(i.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(i.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(i.linewidth=this.linewidth),this.dashSize!==void 0&&(i.dashSize=this.dashSize),this.gapSize!==void 0&&(i.gapSize=this.gapSize),this.scale!==void 0&&(i.scale=this.scale),this.dithering===!0&&(i.dithering=!0),this.alphaTest>0&&(i.alphaTest=this.alphaTest),this.alphaHash===!0&&(i.alphaHash=!0),this.alphaToCoverage===!0&&(i.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(i.premultipliedAlpha=!0),this.forceSinglePass===!0&&(i.forceSinglePass=!0),this.wireframe===!0&&(i.wireframe=!0),this.wireframeLinewidth>1&&(i.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(i.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(i.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(i.flatShading=!0),this.visible===!1&&(i.visible=!1),this.toneMapped===!1&&(i.toneMapped=!1),this.fog===!1&&(i.fog=!1),Object.keys(this.userData).length>0&&(i.userData=this.userData);function r(s){const a=[];for(const o in s){const l=s[o];delete l.metadata,a.push(l)}return a}if(t){const s=r(e.textures),a=r(e.images);s.length>0&&(i.textures=s),a.length>0&&(i.images=a)}return i}clone(){return new this.constructor().copy(this)}copy(e){this.name=e.name,this.blending=e.blending,this.side=e.side,this.vertexColors=e.vertexColors,this.opacity=e.opacity,this.transparent=e.transparent,this.blendSrc=e.blendSrc,this.blendDst=e.blendDst,this.blendEquation=e.blendEquation,this.blendSrcAlpha=e.blendSrcAlpha,this.blendDstAlpha=e.blendDstAlpha,this.blendEquationAlpha=e.blendEquationAlpha,this.blendColor.copy(e.blendColor),this.blendAlpha=e.blendAlpha,this.depthFunc=e.depthFunc,this.depthTest=e.depthTest,this.depthWrite=e.depthWrite,this.stencilWriteMask=e.stencilWriteMask,this.stencilFunc=e.stencilFunc,this.stencilRef=e.stencilRef,this.stencilFuncMask=e.stencilFuncMask,this.stencilFail=e.stencilFail,this.stencilZFail=e.stencilZFail,this.stencilZPass=e.stencilZPass,this.stencilWrite=e.stencilWrite;const t=e.clippingPlanes;let i=null;if(t!==null){const r=t.length;i=new Array(r);for(let s=0;s!==r;++s)i[s]=t[s].clone()}return this.clippingPlanes=i,this.clipIntersection=e.clipIntersection,this.clipShadows=e.clipShadows,this.shadowSide=e.shadowSide,this.colorWrite=e.colorWrite,this.precision=e.precision,this.polygonOffset=e.polygonOffset,this.polygonOffsetFactor=e.polygonOffsetFactor,this.polygonOffsetUnits=e.polygonOffsetUnits,this.dithering=e.dithering,this.alphaTest=e.alphaTest,this.alphaHash=e.alphaHash,this.alphaToCoverage=e.alphaToCoverage,this.premultipliedAlpha=e.premultipliedAlpha,this.forceSinglePass=e.forceSinglePass,this.visible=e.visible,this.toneMapped=e.toneMapped,this.userData=JSON.parse(JSON.stringify(e.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(e){e===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}}class In extends Lr{static get type(){return"MeshBasicMaterial"}constructor(e){super(),this.isMeshBasicMaterial=!0,this.color=new De(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.combine=0,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.specularMap=e.specularMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.combine=e.combine,this.reflectivity=e.reflectivity,this.refractionRatio=e.refractionRatio,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.fog=e.fog,this}}const Et=new N,ks=new We;class Ft{constructor(e,t,i=!1){if(Array.isArray(e))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=e,this.itemSize=t,this.count=e!==void 0?e.length/t:0,this.normalized=i,this.usage=35044,this.updateRanges=[],this.gpuType=1015,this.version=0}onUploadCallback(){}set needsUpdate(e){e===!0&&this.version++}setUsage(e){return this.usage=e,this}addUpdateRange(e,t){this.updateRanges.push({start:e,count:t})}clearUpdateRanges(){this.updateRanges.length=0}copy(e){return this.name=e.name,this.array=new e.array.constructor(e.array),this.itemSize=e.itemSize,this.count=e.count,this.normalized=e.normalized,this.usage=e.usage,this.gpuType=e.gpuType,this}copyAt(e,t,i){e*=this.itemSize,i*=t.itemSize;for(let r=0,s=this.itemSize;r<s;r++)this.array[e+r]=t.array[i+r];return this}copyArray(e){return this.array.set(e),this}applyMatrix3(e){if(this.itemSize===2)for(let t=0,i=this.count;t<i;t++)ks.fromBufferAttribute(this,t),ks.applyMatrix3(e),this.setXY(t,ks.x,ks.y);else if(this.itemSize===3)for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix3(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyMatrix4(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyMatrix4(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}applyNormalMatrix(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.applyNormalMatrix(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}transformDirection(e){for(let t=0,i=this.count;t<i;t++)Et.fromBufferAttribute(this,t),Et.transformDirection(e),this.setXYZ(t,Et.x,Et.y,Et.z);return this}set(e,t=0){return this.array.set(e,t),this}getComponent(e,t){let i=this.array[e*this.itemSize+t];return this.normalized&&(i=dr(i,this.array)),i}setComponent(e,t,i){return this.normalized&&(i=Wt(i,this.array)),this.array[e*this.itemSize+t]=i,this}getX(e){let t=this.array[e*this.itemSize];return this.normalized&&(t=dr(t,this.array)),t}setX(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize]=t,this}getY(e){let t=this.array[e*this.itemSize+1];return this.normalized&&(t=dr(t,this.array)),t}setY(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+1]=t,this}getZ(e){let t=this.array[e*this.itemSize+2];return this.normalized&&(t=dr(t,this.array)),t}setZ(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+2]=t,this}getW(e){let t=this.array[e*this.itemSize+3];return this.normalized&&(t=dr(t,this.array)),t}setW(e,t){return this.normalized&&(t=Wt(t,this.array)),this.array[e*this.itemSize+3]=t,this}setXY(e,t,i){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array)),this.array[e+0]=t,this.array[e+1]=i,this}setXYZ(e,t,i,r){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),r=Wt(r,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this}setXYZW(e,t,i,r,s){return e*=this.itemSize,this.normalized&&(t=Wt(t,this.array),i=Wt(i,this.array),r=Wt(r,this.array),s=Wt(s,this.array)),this.array[e+0]=t,this.array[e+1]=i,this.array[e+2]=r,this.array[e+3]=s,this}onUpload(e){return this.onUploadCallback=e,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){const e={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(e.name=this.name),this.usage!==35044&&(e.usage=this.usage),e}}class zu extends Ft{constructor(e,t,i){super(new Uint16Array(e),t,i)}}class Gu extends Ft{constructor(e,t,i){super(new Uint32Array(e),t,i)}}class vt extends Ft{constructor(e,t,i){super(new Float32Array(e),t,i)}}let Kd=0;const _n=new dt,to=new wt,rr=new N,hn=new qi,Hr=new qi,Pt=new N;class Vt extends Rr{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:Kd++}),this.uuid=Cr(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(e){return Array.isArray(e)?this.index=new(Nu(e)?Gu:zu)(e,1):this.index=e,this}setIndirect(e){return this.indirect=e,this}getIndirect(){return this.indirect}getAttribute(e){return this.attributes[e]}setAttribute(e,t){return this.attributes[e]=t,this}deleteAttribute(e){return delete this.attributes[e],this}hasAttribute(e){return this.attributes[e]!==void 0}addGroup(e,t,i=0){this.groups.push({start:e,count:t,materialIndex:i})}clearGroups(){this.groups=[]}setDrawRange(e,t){this.drawRange.start=e,this.drawRange.count=t}applyMatrix4(e){const t=this.attributes.position;t!==void 0&&(t.applyMatrix4(e),t.needsUpdate=!0);const i=this.attributes.normal;if(i!==void 0){const s=new Ge().getNormalMatrix(e);i.applyNormalMatrix(s),i.needsUpdate=!0}const r=this.attributes.tangent;return r!==void 0&&(r.transformDirection(e),r.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(e){return _n.makeRotationFromQuaternion(e),this.applyMatrix4(_n),this}rotateX(e){return _n.makeRotationX(e),this.applyMatrix4(_n),this}rotateY(e){return _n.makeRotationY(e),this.applyMatrix4(_n),this}rotateZ(e){return _n.makeRotationZ(e),this.applyMatrix4(_n),this}translate(e,t,i){return _n.makeTranslation(e,t,i),this.applyMatrix4(_n),this}scale(e,t,i){return _n.makeScale(e,t,i),this.applyMatrix4(_n),this}lookAt(e){return to.lookAt(e),to.updateMatrix(),this.applyMatrix4(to.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(rr).negate(),this.translate(rr.x,rr.y,rr.z),this}setFromPoints(e){const t=this.getAttribute("position");if(t===void 0){const i=[];for(let r=0,s=e.length;r<s;r++){const a=e[r];i.push(a.x,a.y,a.z||0)}this.setAttribute("position",new vt(i,3))}else{for(let i=0,r=t.count;i<r;i++){const s=e[i];t.setXYZ(i,s.x,s.y,s.z||0)}e.length>t.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),t.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new qi);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new N(-1/0,-1/0,-1/0),new N(1/0,1/0,1/0));return}if(e!==void 0){if(this.boundingBox.setFromBufferAttribute(e),t)for(let i=0,r=t.length;i<r;i++){const s=t[i];hn.setFromBufferAttribute(s),this.morphTargetsRelative?(Pt.addVectors(this.boundingBox.min,hn.min),this.boundingBox.expandByPoint(Pt),Pt.addVectors(this.boundingBox.max,hn.max),this.boundingBox.expandByPoint(Pt)):(this.boundingBox.expandByPoint(hn.min),this.boundingBox.expandByPoint(hn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Pr);const e=this.attributes.position,t=this.morphAttributes.position;if(e&&e.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new N,1/0);return}if(e){const i=this.boundingSphere.center;if(hn.setFromBufferAttribute(e),t)for(let s=0,a=t.length;s<a;s++){const o=t[s];Hr.setFromBufferAttribute(o),this.morphTargetsRelative?(Pt.addVectors(hn.min,Hr.min),hn.expandByPoint(Pt),Pt.addVectors(hn.max,Hr.max),hn.expandByPoint(Pt)):(hn.expandByPoint(Hr.min),hn.expandByPoint(Hr.max))}hn.getCenter(i);let r=0;for(let s=0,a=e.count;s<a;s++)Pt.fromBufferAttribute(e,s),r=Math.max(r,i.distanceToSquared(Pt));if(t)for(let s=0,a=t.length;s<a;s++){const o=t[s],l=this.morphTargetsRelative;for(let c=0,u=o.count;c<u;c++)Pt.fromBufferAttribute(o,c),l&&(rr.fromBufferAttribute(e,c),Pt.add(rr)),r=Math.max(r,i.distanceToSquared(Pt))}this.boundingSphere.radius=Math.sqrt(r),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){const e=this.index,t=this.attributes;if(e===null||t.position===void 0||t.normal===void 0||t.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}const i=t.position,r=t.normal,s=t.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Ft(new Float32Array(4*i.count),4));const a=this.getAttribute("tangent"),o=[],l=[];for(let P=0;P<i.count;P++)o[P]=new N,l[P]=new N;const c=new N,u=new N,d=new N,h=new We,f=new We,m=new We,_=new N,g=new N;function p(P,b,y){c.fromBufferAttribute(i,P),u.fromBufferAttribute(i,b),d.fromBufferAttribute(i,y),h.fromBufferAttribute(s,P),f.fromBufferAttribute(s,b),m.fromBufferAttribute(s,y),u.sub(c),d.sub(c),f.sub(h),m.sub(h);const D=1/(f.x*m.y-m.x*f.y);isFinite(D)&&(_.copy(u).multiplyScalar(m.y).addScaledVector(d,-f.y).multiplyScalar(D),g.copy(d).multiplyScalar(f.x).addScaledVector(u,-m.x).multiplyScalar(D),o[P].add(_),o[b].add(_),o[y].add(_),l[P].add(g),l[b].add(g),l[y].add(g))}let M=this.groups;M.length===0&&(M=[{start:0,count:e.count}]);for(let P=0,b=M.length;P<b;++P){const y=M[P],D=y.start,G=y.count;for(let U=D,V=D+G;U<V;U+=3)p(e.getX(U+0),e.getX(U+1),e.getX(U+2))}const x=new N,v=new N,L=new N,w=new N;function A(P){L.fromBufferAttribute(r,P),w.copy(L);const b=o[P];x.copy(b),x.sub(L.multiplyScalar(L.dot(b))).normalize(),v.crossVectors(w,b);const D=v.dot(l[P])<0?-1:1;a.setXYZW(P,x.x,x.y,x.z,D)}for(let P=0,b=M.length;P<b;++P){const y=M[P],D=y.start,G=y.count;for(let U=D,V=D+G;U<V;U+=3)A(e.getX(U+0)),A(e.getX(U+1)),A(e.getX(U+2))}}computeVertexNormals(){const e=this.index,t=this.getAttribute("position");if(t!==void 0){let i=this.getAttribute("normal");if(i===void 0)i=new Ft(new Float32Array(t.count*3),3),this.setAttribute("normal",i);else for(let h=0,f=i.count;h<f;h++)i.setXYZ(h,0,0,0);const r=new N,s=new N,a=new N,o=new N,l=new N,c=new N,u=new N,d=new N;if(e)for(let h=0,f=e.count;h<f;h+=3){const m=e.getX(h+0),_=e.getX(h+1),g=e.getX(h+2);r.fromBufferAttribute(t,m),s.fromBufferAttribute(t,_),a.fromBufferAttribute(t,g),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),o.fromBufferAttribute(i,m),l.fromBufferAttribute(i,_),c.fromBufferAttribute(i,g),o.add(u),l.add(u),c.add(u),i.setXYZ(m,o.x,o.y,o.z),i.setXYZ(_,l.x,l.y,l.z),i.setXYZ(g,c.x,c.y,c.z)}else for(let h=0,f=t.count;h<f;h+=3)r.fromBufferAttribute(t,h+0),s.fromBufferAttribute(t,h+1),a.fromBufferAttribute(t,h+2),u.subVectors(a,s),d.subVectors(r,s),u.cross(d),i.setXYZ(h+0,u.x,u.y,u.z),i.setXYZ(h+1,u.x,u.y,u.z),i.setXYZ(h+2,u.x,u.y,u.z);this.normalizeNormals(),i.needsUpdate=!0}}normalizeNormals(){const e=this.attributes.normal;for(let t=0,i=e.count;t<i;t++)Pt.fromBufferAttribute(e,t),Pt.normalize(),e.setXYZ(t,Pt.x,Pt.y,Pt.z)}toNonIndexed(){function e(o,l){const c=o.array,u=o.itemSize,d=o.normalized,h=new c.constructor(l.length*u);let f=0,m=0;for(let _=0,g=l.length;_<g;_++){o.isInterleavedBufferAttribute?f=l[_]*o.data.stride+o.offset:f=l[_]*u;for(let p=0;p<u;p++)h[m++]=c[f++]}return new Ft(h,u,d)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;const t=new Vt,i=this.index.array,r=this.attributes;for(const o in r){const l=r[o],c=e(l,i);t.setAttribute(o,c)}const s=this.morphAttributes;for(const o in s){const l=[],c=s[o];for(let u=0,d=c.length;u<d;u++){const h=c[u],f=e(h,i);l.push(f)}t.morphAttributes[o]=l}t.morphTargetsRelative=this.morphTargetsRelative;const a=this.groups;for(let o=0,l=a.length;o<l;o++){const c=a[o];t.addGroup(c.start,c.count,c.materialIndex)}return t}toJSON(){const e={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(e.uuid=this.uuid,e.type=this.type,this.name!==""&&(e.name=this.name),Object.keys(this.userData).length>0&&(e.userData=this.userData),this.parameters!==void 0){const l=this.parameters;for(const c in l)l[c]!==void 0&&(e[c]=l[c]);return e}e.data={attributes:{}};const t=this.index;t!==null&&(e.data.index={type:t.array.constructor.name,array:Array.prototype.slice.call(t.array)});const i=this.attributes;for(const l in i){const c=i[l];e.data.attributes[l]=c.toJSON(e.data)}const r={};let s=!1;for(const l in this.morphAttributes){const c=this.morphAttributes[l],u=[];for(let d=0,h=c.length;d<h;d++){const f=c[d];u.push(f.toJSON(e.data))}u.length>0&&(r[l]=u,s=!0)}s&&(e.data.morphAttributes=r,e.data.morphTargetsRelative=this.morphTargetsRelative);const a=this.groups;a.length>0&&(e.data.groups=JSON.parse(JSON.stringify(a)));const o=this.boundingSphere;return o!==null&&(e.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),e}clone(){return new this.constructor().copy(this)}copy(e){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;const t={};this.name=e.name;const i=e.index;i!==null&&this.setIndex(i.clone(t));const r=e.attributes;for(const c in r){const u=r[c];this.setAttribute(c,u.clone(t))}const s=e.morphAttributes;for(const c in s){const u=[],d=s[c];for(let h=0,f=d.length;h<f;h++)u.push(d[h].clone(t));this.morphAttributes[c]=u}this.morphTargetsRelative=e.morphTargetsRelative;const a=e.groups;for(let c=0,u=a.length;c<u;c++){const d=a[c];this.addGroup(d.start,d.count,d.materialIndex)}const o=e.boundingBox;o!==null&&(this.boundingBox=o.clone());const l=e.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=e.drawRange.start,this.drawRange.count=e.drawRange.count,this.userData=e.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}}const Jl=new dt,Ti=new Zo,Os=new Pr,Ql=new N,Bs=new N,zs=new N,Gs=new N,no=new N,Hs=new N,ec=new N,Vs=new N;class Je extends wt{constructor(e=new Vt,t=new In){super(),this.isMesh=!0,this.type="Mesh",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),e.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=e.morphTargetInfluences.slice()),e.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},e.morphTargetDictionary)),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}getVertexPosition(e,t){const i=this.geometry,r=i.attributes.position,s=i.morphAttributes.position,a=i.morphTargetsRelative;t.fromBufferAttribute(r,e);const o=this.morphTargetInfluences;if(s&&o){Hs.set(0,0,0);for(let l=0,c=s.length;l<c;l++){const u=o[l],d=s[l];u!==0&&(no.fromBufferAttribute(d,e),a?Hs.addScaledVector(no,u):Hs.addScaledVector(no.sub(t),u))}t.add(Hs)}return t}raycast(e,t){const i=this.geometry,r=this.material,s=this.matrixWorld;r!==void 0&&(i.boundingSphere===null&&i.computeBoundingSphere(),Os.copy(i.boundingSphere),Os.applyMatrix4(s),Ti.copy(e.ray).recast(e.near),!(Os.containsPoint(Ti.origin)===!1&&(Ti.intersectSphere(Os,Ql)===null||Ti.origin.distanceToSquared(Ql)>(e.far-e.near)**2))&&(Jl.copy(s).invert(),Ti.copy(e.ray).applyMatrix4(Jl),!(i.boundingBox!==null&&Ti.intersectsBox(i.boundingBox)===!1)&&this._computeIntersections(e,t,Ti)))}_computeIntersections(e,t,i){let r;const s=this.geometry,a=this.material,o=s.index,l=s.attributes.position,c=s.attributes.uv,u=s.attributes.uv1,d=s.attributes.normal,h=s.groups,f=s.drawRange;if(o!==null)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){const g=h[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(o.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,L=x;v<L;v+=3){const w=o.getX(v),A=o.getX(v+1),P=o.getX(v+2);r=Ws(this,p,e,i,c,u,d,w,A,P),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,f.start),_=Math.min(o.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const M=o.getX(g),x=o.getX(g+1),v=o.getX(g+2);r=Ws(this,a,e,i,c,u,d,M,x,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}else if(l!==void 0)if(Array.isArray(a))for(let m=0,_=h.length;m<_;m++){const g=h[m],p=a[g.materialIndex],M=Math.max(g.start,f.start),x=Math.min(l.count,Math.min(g.start+g.count,f.start+f.count));for(let v=M,L=x;v<L;v+=3){const w=v,A=v+1,P=v+2;r=Ws(this,p,e,i,c,u,d,w,A,P),r&&(r.faceIndex=Math.floor(v/3),r.face.materialIndex=g.materialIndex,t.push(r))}}else{const m=Math.max(0,f.start),_=Math.min(l.count,f.start+f.count);for(let g=m,p=_;g<p;g+=3){const M=g,x=g+1,v=g+2;r=Ws(this,a,e,i,c,u,d,M,x,v),r&&(r.faceIndex=Math.floor(g/3),t.push(r))}}}}function Zd(n,e,t,i,r,s,a,o){let l;if(e.side===1?l=i.intersectTriangle(a,s,r,!0,o):l=i.intersectTriangle(r,s,a,e.side===0,o),l===null)return null;Vs.copy(o),Vs.applyMatrix4(n.matrixWorld);const c=t.ray.origin.distanceTo(Vs);return c<t.near||c>t.far?null:{distance:c,point:Vs.clone(),object:n}}function Ws(n,e,t,i,r,s,a,o,l,c){n.getVertexPosition(o,Bs),n.getVertexPosition(l,zs),n.getVertexPosition(c,Gs);const u=Zd(n,e,t,i,Bs,zs,Gs,ec);if(u){const d=new N;Rn.getBarycoord(ec,Bs,zs,Gs,d),r&&(u.uv=Rn.getInterpolatedAttribute(r,o,l,c,d,new We)),s&&(u.uv1=Rn.getInterpolatedAttribute(s,o,l,c,d,new We)),a&&(u.normal=Rn.getInterpolatedAttribute(a,o,l,c,d,new N),u.normal.dot(i.direction)>0&&u.normal.multiplyScalar(-1));const h={a:o,b:l,c,normal:new N,materialIndex:0};Rn.getNormal(Bs,zs,Gs,h.normal),u.face=h,u.barycoord=d}return u}class ji extends Vt{constructor(e=1,t=1,i=1,r=1,s=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:e,height:t,depth:i,widthSegments:r,heightSegments:s,depthSegments:a};const o=this;r=Math.floor(r),s=Math.floor(s),a=Math.floor(a);const l=[],c=[],u=[],d=[];let h=0,f=0;m("z","y","x",-1,-1,i,t,e,a,s,0),m("z","y","x",1,-1,i,t,-e,a,s,1),m("x","z","y",1,1,e,i,t,r,a,2),m("x","z","y",1,-1,e,i,-t,r,a,3),m("x","y","z",1,-1,e,t,i,r,s,4),m("x","y","z",-1,-1,e,t,-i,r,s,5),this.setIndex(l),this.setAttribute("position",new vt(c,3)),this.setAttribute("normal",new vt(u,3)),this.setAttribute("uv",new vt(d,2));function m(_,g,p,M,x,v,L,w,A,P,b){const y=v/A,D=L/P,G=v/2,U=L/2,V=w/2,Z=A+1,K=P+1;let ie=0,$=0;const le=new N;for(let he=0;he<K;he++){const xe=he*D-U;for(let Be=0;Be<Z;Be++){const Ke=Be*y-G;le[_]=Ke*M,le[g]=xe*x,le[p]=V,c.push(le.x,le.y,le.z),le[_]=0,le[g]=0,le[p]=w>0?1:-1,u.push(le.x,le.y,le.z),d.push(Be/A),d.push(1-he/P),ie+=1}}for(let he=0;he<P;he++)for(let xe=0;xe<A;xe++){const Be=h+xe+Z*he,Ke=h+xe+Z*(he+1),j=h+(xe+1)+Z*(he+1),ne=h+(xe+1)+Z*he;l.push(Be,Ke,ne),l.push(Ke,j,ne),$+=6}o.addGroup(f,$,b),f+=$,h+=ie}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new ji(e.width,e.height,e.depth,e.widthSegments,e.heightSegments,e.depthSegments)}}function Mr(n){const e={};for(const t in n){e[t]={};for(const i in n[t]){const r=n[t][i];r&&(r.isColor||r.isMatrix3||r.isMatrix4||r.isVector2||r.isVector3||r.isVector4||r.isTexture||r.isQuaternion)?r.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),e[t][i]=null):e[t][i]=r.clone():Array.isArray(r)?e[t][i]=r.slice():e[t][i]=r}}return e}function Xt(n){const e={};for(let t=0;t<n.length;t++){const i=Mr(n[t]);for(const r in i)e[r]=i[r]}return e}function Jd(n){const e=[];for(let t=0;t<n.length;t++)e.push(n[t].clone());return e}function Hu(n){const e=n.getRenderTarget();return e===null?n.outputColorSpace:e.isXRRenderTarget===!0?e.texture.colorSpace:Qe.workingColorSpace}const Qd={clone:Mr,merge:Xt};var ef=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,tf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`;class Zt extends Lr{static get type(){return"ShaderMaterial"}constructor(e){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ef,this.fragmentShader=tf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,e!==void 0&&this.setValues(e)}copy(e){return super.copy(e),this.fragmentShader=e.fragmentShader,this.vertexShader=e.vertexShader,this.uniforms=Mr(e.uniforms),this.uniformsGroups=Jd(e.uniformsGroups),this.defines=Object.assign({},e.defines),this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.fog=e.fog,this.lights=e.lights,this.clipping=e.clipping,this.extensions=Object.assign({},e.extensions),this.glslVersion=e.glslVersion,this}toJSON(e){const t=super.toJSON(e);t.glslVersion=this.glslVersion,t.uniforms={};for(const r in this.uniforms){const a=this.uniforms[r].value;a&&a.isTexture?t.uniforms[r]={type:"t",value:a.toJSON(e).uuid}:a&&a.isColor?t.uniforms[r]={type:"c",value:a.getHex()}:a&&a.isVector2?t.uniforms[r]={type:"v2",value:a.toArray()}:a&&a.isVector3?t.uniforms[r]={type:"v3",value:a.toArray()}:a&&a.isVector4?t.uniforms[r]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?t.uniforms[r]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?t.uniforms[r]={type:"m4",value:a.toArray()}:t.uniforms[r]={value:a}}Object.keys(this.defines).length>0&&(t.defines=this.defines),t.vertexShader=this.vertexShader,t.fragmentShader=this.fragmentShader,t.lights=this.lights,t.clipping=this.clipping;const i={};for(const r in this.extensions)this.extensions[r]===!0&&(i[r]=!0);return Object.keys(i).length>0&&(t.extensions=i),t}}class Qo extends wt{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new dt,this.projectionMatrix=new dt,this.projectionMatrixInverse=new dt,this.coordinateSystem=2e3}copy(e,t){return super.copy(e,t),this.matrixWorldInverse.copy(e.matrixWorldInverse),this.projectionMatrix.copy(e.projectionMatrix),this.projectionMatrixInverse.copy(e.projectionMatrixInverse),this.coordinateSystem=e.coordinateSystem,this}getWorldDirection(e){return super.getWorldDirection(e).negate()}updateMatrixWorld(e){super.updateMatrixWorld(e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(e,t){super.updateWorldMatrix(e,t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}}const hi=new N,tc=new We,nc=new We;class vn extends Qo{constructor(e=50,t=1,i=.1,r=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=e,this.zoom=1,this.near=i,this.far=r,this.focus=10,this.aspect=t,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.fov=e.fov,this.zoom=e.zoom,this.near=e.near,this.far=e.far,this.focus=e.focus,this.aspect=e.aspect,this.view=e.view===null?null:Object.assign({},e.view),this.filmGauge=e.filmGauge,this.filmOffset=e.filmOffset,this}setFocalLength(e){const t=.5*this.getFilmHeight()/e;this.fov=cs*2*Math.atan(t),this.updateProjectionMatrix()}getFocalLength(){const e=Math.tan(es*.5*this.fov);return .5*this.getFilmHeight()/e}getEffectiveFOV(){return cs*2*Math.atan(Math.tan(es*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(e,t,i){hi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),t.set(hi.x,hi.y).multiplyScalar(-e/hi.z),hi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),i.set(hi.x,hi.y).multiplyScalar(-e/hi.z)}getViewSize(e,t){return this.getViewBounds(e,tc,nc),t.subVectors(nc,tc)}setViewOffset(e,t,i,r,s,a){this.aspect=e/t,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=this.near;let t=e*Math.tan(es*.5*this.fov)/this.zoom,i=2*t,r=this.aspect*i,s=-.5*r;const a=this.view;if(this.view!==null&&this.view.enabled){const l=a.fullWidth,c=a.fullHeight;s+=a.offsetX*r/l,t-=a.offsetY*i/c,r*=a.width/l,i*=a.height/c}const o=this.filmOffset;o!==0&&(s+=e*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(s,s+r,t,t-i,e,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.fov=this.fov,t.object.zoom=this.zoom,t.object.near=this.near,t.object.far=this.far,t.object.focus=this.focus,t.object.aspect=this.aspect,this.view!==null&&(t.object.view=Object.assign({},this.view)),t.object.filmGauge=this.filmGauge,t.object.filmOffset=this.filmOffset,t}}const sr=-90,ar=1;class nf extends wt{constructor(e,t,i){super(),this.type="CubeCamera",this.renderTarget=i,this.coordinateSystem=null,this.activeMipmapLevel=0;const r=new vn(sr,ar,e,t);r.layers=this.layers,this.add(r);const s=new vn(sr,ar,e,t);s.layers=this.layers,this.add(s);const a=new vn(sr,ar,e,t);a.layers=this.layers,this.add(a);const o=new vn(sr,ar,e,t);o.layers=this.layers,this.add(o);const l=new vn(sr,ar,e,t);l.layers=this.layers,this.add(l);const c=new vn(sr,ar,e,t);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){const e=this.coordinateSystem,t=this.children.concat(),[i,r,s,a,o,l]=t;for(const c of t)this.remove(c);if(e===2e3)i.up.set(0,1,0),i.lookAt(1,0,0),r.up.set(0,1,0),r.lookAt(-1,0,0),s.up.set(0,0,-1),s.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(e===2001)i.up.set(0,-1,0),i.lookAt(-1,0,0),r.up.set(0,-1,0),r.lookAt(1,0,0),s.up.set(0,0,1),s.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+e);for(const c of t)this.add(c),c.updateMatrixWorld()}update(e,t){this.parent===null&&this.updateMatrixWorld();const{renderTarget:i,activeMipmapLevel:r}=this;this.coordinateSystem!==e.coordinateSystem&&(this.coordinateSystem=e.coordinateSystem,this.updateCoordinateSystem());const[s,a,o,l,c,u]=this.children,d=e.getRenderTarget(),h=e.getActiveCubeFace(),f=e.getActiveMipmapLevel(),m=e.xr.enabled;e.xr.enabled=!1;const _=i.texture.generateMipmaps;i.texture.generateMipmaps=!1,e.setRenderTarget(i,0,r),e.render(t,s),e.setRenderTarget(i,1,r),e.render(t,a),e.setRenderTarget(i,2,r),e.render(t,o),e.setRenderTarget(i,3,r),e.render(t,l),e.setRenderTarget(i,4,r),e.render(t,c),i.texture.generateMipmaps=_,e.setRenderTarget(i,5,r),e.render(t,u),e.setRenderTarget(d,h,f),e.xr.enabled=m,i.texture.needsPMREMUpdate=!0}}class Vu extends Tt{constructor(e,t,i,r,s,a,o,l,c,u){e=e!==void 0?e:[],t=t!==void 0?t:301,super(e,t,i,r,s,a,o,l,c,u),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(e){this.image=e}}class rf extends ni{constructor(e=1,t={}){super(e,e,t),this.isWebGLCubeRenderTarget=!0;const i={width:e,height:e,depth:1},r=[i,i,i,i,i,i];this.texture=new Vu(r,t.mapping,t.wrapS,t.wrapT,t.magFilter,t.minFilter,t.format,t.type,t.anisotropy,t.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=t.generateMipmaps!==void 0?t.generateMipmaps:!1,this.texture.minFilter=t.minFilter!==void 0?t.minFilter:1006}fromEquirectangularTexture(e,t){this.texture.type=t.type,this.texture.colorSpace=t.colorSpace,this.texture.generateMipmaps=t.generateMipmaps,this.texture.minFilter=t.minFilter,this.texture.magFilter=t.magFilter;const i={uniforms:{tEquirect:{value:null}},vertexShader:`

				varying vec3 vWorldDirection;

				vec3 transformDirection( in vec3 dir, in mat4 matrix ) {

					return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );

				}

				void main() {

					vWorldDirection = transformDirection( position, modelMatrix );

					#include <begin_vertex>
					#include <project_vertex>

				}
			`,fragmentShader:`

				uniform sampler2D tEquirect;

				varying vec3 vWorldDirection;

				#include <common>

				void main() {

					vec3 direction = normalize( vWorldDirection );

					vec2 sampleUV = equirectUv( direction );

					gl_FragColor = texture2D( tEquirect, sampleUV );

				}
			`},r=new ji(5,5,5),s=new Zt({name:"CubemapFromEquirect",uniforms:Mr(i.uniforms),vertexShader:i.vertexShader,fragmentShader:i.fragmentShader,side:1,blending:0});s.uniforms.tEquirect.value=t;const a=new Je(r,s),o=t.minFilter;return t.minFilter===1008&&(t.minFilter=1006),new nf(1,10,this).update(e,a),t.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(e,t,i,r){const s=e.getRenderTarget();for(let a=0;a<6;a++)e.setRenderTarget(this,a),e.clear(t,i,r);e.setRenderTarget(s)}}const io=new N,sf=new N,af=new Ge;class Ii{constructor(e=new N(1,0,0),t=0){this.isPlane=!0,this.normal=e,this.constant=t}set(e,t){return this.normal.copy(e),this.constant=t,this}setComponents(e,t,i,r){return this.normal.set(e,t,i),this.constant=r,this}setFromNormalAndCoplanarPoint(e,t){return this.normal.copy(e),this.constant=-t.dot(this.normal),this}setFromCoplanarPoints(e,t,i){const r=io.subVectors(i,t).cross(sf.subVectors(e,t)).normalize();return this.setFromNormalAndCoplanarPoint(r,e),this}copy(e){return this.normal.copy(e.normal),this.constant=e.constant,this}normalize(){const e=1/this.normal.length();return this.normal.multiplyScalar(e),this.constant*=e,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(e){return this.normal.dot(e)+this.constant}distanceToSphere(e){return this.distanceToPoint(e.center)-e.radius}projectPoint(e,t){return t.copy(e).addScaledVector(this.normal,-this.distanceToPoint(e))}intersectLine(e,t){const i=e.delta(io),r=this.normal.dot(i);if(r===0)return this.distanceToPoint(e.start)===0?t.copy(e.start):null;const s=-(e.start.dot(this.normal)+this.constant)/r;return s<0||s>1?null:t.copy(e.start).addScaledVector(i,s)}intersectsLine(e){const t=this.distanceToPoint(e.start),i=this.distanceToPoint(e.end);return t<0&&i>0||i<0&&t>0}intersectsBox(e){return e.intersectsPlane(this)}intersectsSphere(e){return e.intersectsPlane(this)}coplanarPoint(e){return e.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(e,t){const i=t||af.getNormalMatrix(e),r=this.coplanarPoint(io).applyMatrix4(e),s=this.normal.applyMatrix3(i).normalize();return this.constant=-r.dot(s),this}translate(e){return this.constant-=e.dot(this.normal),this}equals(e){return e.normal.equals(this.normal)&&e.constant===this.constant}clone(){return new this.constructor().copy(this)}}const Ri=new Pr,Xs=new N;class el{constructor(e=new Ii,t=new Ii,i=new Ii,r=new Ii,s=new Ii,a=new Ii){this.planes=[e,t,i,r,s,a]}set(e,t,i,r,s,a){const o=this.planes;return o[0].copy(e),o[1].copy(t),o[2].copy(i),o[3].copy(r),o[4].copy(s),o[5].copy(a),this}copy(e){const t=this.planes;for(let i=0;i<6;i++)t[i].copy(e.planes[i]);return this}setFromProjectionMatrix(e,t=2e3){const i=this.planes,r=e.elements,s=r[0],a=r[1],o=r[2],l=r[3],c=r[4],u=r[5],d=r[6],h=r[7],f=r[8],m=r[9],_=r[10],g=r[11],p=r[12],M=r[13],x=r[14],v=r[15];if(i[0].setComponents(l-s,h-c,g-f,v-p).normalize(),i[1].setComponents(l+s,h+c,g+f,v+p).normalize(),i[2].setComponents(l+a,h+u,g+m,v+M).normalize(),i[3].setComponents(l-a,h-u,g-m,v-M).normalize(),i[4].setComponents(l-o,h-d,g-_,v-x).normalize(),t===2e3)i[5].setComponents(l+o,h+d,g+_,v+x).normalize();else if(t===2001)i[5].setComponents(o,d,_,x).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+t);return this}intersectsObject(e){if(e.boundingSphere!==void 0)e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(e.matrixWorld);else{const t=e.geometry;t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(e.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(e){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(e.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(e){const t=this.planes,i=e.center,r=-e.radius;for(let s=0;s<6;s++)if(t[s].distanceToPoint(i)<r)return!1;return!0}intersectsBox(e){const t=this.planes;for(let i=0;i<6;i++){const r=t[i];if(Xs.x=r.normal.x>0?e.max.x:e.min.x,Xs.y=r.normal.y>0?e.max.y:e.min.y,Xs.z=r.normal.z>0?e.max.z:e.min.z,r.distanceToPoint(Xs)<0)return!1}return!0}containsPoint(e){const t=this.planes;for(let i=0;i<6;i++)if(t[i].distanceToPoint(e)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}}function Wu(){let n=null,e=!1,t=null,i=null;function r(s,a){t(s,a),i=n.requestAnimationFrame(r)}return{start:function(){e!==!0&&t!==null&&(i=n.requestAnimationFrame(r),e=!0)},stop:function(){n.cancelAnimationFrame(i),e=!1},setAnimationLoop:function(s){t=s},setContext:function(s){n=s}}}function of(n){const e=new WeakMap;function t(o,l){const c=o.array,u=o.usage,d=c.byteLength,h=n.createBuffer();n.bindBuffer(l,h),n.bufferData(l,c,u),o.onUploadCallback();let f;if(c instanceof Float32Array)f=n.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?f=n.HALF_FLOAT:f=n.UNSIGNED_SHORT;else if(c instanceof Int16Array)f=n.SHORT;else if(c instanceof Uint32Array)f=n.UNSIGNED_INT;else if(c instanceof Int32Array)f=n.INT;else if(c instanceof Int8Array)f=n.BYTE;else if(c instanceof Uint8Array)f=n.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)f=n.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:h,type:f,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:d}}function i(o,l,c){const u=l.array,d=l.updateRanges;if(n.bindBuffer(c,o),d.length===0)n.bufferSubData(c,0,u);else{d.sort((f,m)=>f.start-m.start);let h=0;for(let f=1;f<d.length;f++){const m=d[h],_=d[f];_.start<=m.start+m.count+1?m.count=Math.max(m.count,_.start+_.count-m.start):(++h,d[h]=_)}d.length=h+1;for(let f=0,m=d.length;f<m;f++){const _=d[f];n.bufferSubData(c,_.start*u.BYTES_PER_ELEMENT,u,_.start,_.count)}l.clearUpdateRanges()}l.onUploadCallback()}function r(o){return o.isInterleavedBufferAttribute&&(o=o.data),e.get(o)}function s(o){o.isInterleavedBufferAttribute&&(o=o.data);const l=e.get(o);l&&(n.deleteBuffer(l.buffer),e.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){const u=e.get(o);(!u||u.version<o.version)&&e.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}const c=e.get(o);if(c===void 0)e.set(o,t(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");i(c.buffer,o,l),c.version=o.version}}return{get:r,remove:s,update:a}}class Nt extends Vt{constructor(e=1,t=1,i=1,r=1){super(),this.type="PlaneGeometry",this.parameters={width:e,height:t,widthSegments:i,heightSegments:r};const s=e/2,a=t/2,o=Math.floor(i),l=Math.floor(r),c=o+1,u=l+1,d=e/o,h=t/l,f=[],m=[],_=[],g=[];for(let p=0;p<u;p++){const M=p*h-a;for(let x=0;x<c;x++){const v=x*d-s;m.push(v,-M,0),_.push(0,0,1),g.push(x/o),g.push(1-p/l)}}for(let p=0;p<l;p++)for(let M=0;M<o;M++){const x=M+c*p,v=M+c*(p+1),L=M+1+c*(p+1),w=M+1+c*p;f.push(x,v,w),f.push(v,L,w)}this.setIndex(f),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new Nt(e.width,e.height,e.widthSegments,e.heightSegments)}}var lf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,cf=`#ifdef USE_ALPHAHASH
	const float ALPHA_HASH_SCALE = 0.05;
	float hash2D( vec2 value ) {
		return fract( 1.0e4 * sin( 17.0 * value.x + 0.1 * value.y ) * ( 0.1 + abs( sin( 13.0 * value.y + value.x ) ) ) );
	}
	float hash3D( vec3 value ) {
		return hash2D( vec2( hash2D( value.xy ), value.z ) );
	}
	float getAlphaHashThreshold( vec3 position ) {
		float maxDeriv = max(
			length( dFdx( position.xyz ) ),
			length( dFdy( position.xyz ) )
		);
		float pixScale = 1.0 / ( ALPHA_HASH_SCALE * maxDeriv );
		vec2 pixScales = vec2(
			exp2( floor( log2( pixScale ) ) ),
			exp2( ceil( log2( pixScale ) ) )
		);
		vec2 alpha = vec2(
			hash3D( floor( pixScales.x * position.xyz ) ),
			hash3D( floor( pixScales.y * position.xyz ) )
		);
		float lerpFactor = fract( log2( pixScale ) );
		float x = ( 1.0 - lerpFactor ) * alpha.x + lerpFactor * alpha.y;
		float a = min( lerpFactor, 1.0 - lerpFactor );
		vec3 cases = vec3(
			x * x / ( 2.0 * a * ( 1.0 - a ) ),
			( x - 0.5 * a ) / ( 1.0 - a ),
			1.0 - ( ( 1.0 - x ) * ( 1.0 - x ) / ( 2.0 * a * ( 1.0 - a ) ) )
		);
		float threshold = ( x < ( 1.0 - a ) )
			? ( ( x < a ) ? cases.x : cases.y )
			: cases.z;
		return clamp( threshold , 1.0e-6, 1.0 );
	}
#endif`,uf=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,hf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,df=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ff=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,pf=`#ifdef USE_AOMAP
	float ambientOcclusion = ( texture2D( aoMap, vAoMapUv ).r - 1.0 ) * aoMapIntensity + 1.0;
	reflectedLight.indirectDiffuse *= ambientOcclusion;
	#if defined( USE_CLEARCOAT ) 
		clearcoatSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_SHEEN ) 
		sheenSpecularIndirect *= ambientOcclusion;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD )
		float dotNV = saturate( dot( geometryNormal, geometryViewDir ) );
		reflectedLight.indirectSpecular *= computeSpecularOcclusion( dotNV, ambientOcclusion, material.roughness );
	#endif
#endif`,mf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,gf=`#ifdef USE_BATCHING
	#if ! defined( GL_ANGLE_multi_draw )
	#define gl_DrawID _gl_DrawID
	uniform int _gl_DrawID;
	#endif
	uniform highp sampler2D batchingTexture;
	uniform highp usampler2D batchingIdTexture;
	mat4 getBatchingMatrix( const in float i ) {
		int size = textureSize( batchingTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( batchingTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( batchingTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( batchingTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( batchingTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
	float getIndirectIndex( const in int i ) {
		int size = textureSize( batchingIdTexture, 0 ).x;
		int x = i % size;
		int y = i / size;
		return float( texelFetch( batchingIdTexture, ivec2( x, y ), 0 ).r );
	}
#endif
#ifdef USE_BATCHING_COLOR
	uniform sampler2D batchingColorTexture;
	vec3 getBatchingColor( const in float i ) {
		int size = textureSize( batchingColorTexture, 0 ).x;
		int j = int( i );
		int x = j % size;
		int y = j / size;
		return texelFetch( batchingColorTexture, ivec2( x, y ), 0 ).rgb;
	}
#endif`,_f=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,vf=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,xf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,yf=`float G_BlinnPhong_Implicit( ) {
	return 0.25;
}
float D_BlinnPhong( const in float shininess, const in float dotNH ) {
	return RECIPROCAL_PI * ( shininess * 0.5 + 1.0 ) * pow( dotNH, shininess );
}
vec3 BRDF_BlinnPhong( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in vec3 specularColor, const in float shininess ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( specularColor, 1.0, dotVH );
	float G = G_BlinnPhong_Implicit( );
	float D = D_BlinnPhong( shininess, dotNH );
	return F * ( G * D );
} // validated`,Mf=`#ifdef USE_IRIDESCENCE
	const mat3 XYZ_TO_REC709 = mat3(
		 3.2404542, -0.9692660,  0.0556434,
		-1.5371385,  1.8760108, -0.2040259,
		-0.4985314,  0.0415560,  1.0572252
	);
	vec3 Fresnel0ToIor( vec3 fresnel0 ) {
		vec3 sqrtF0 = sqrt( fresnel0 );
		return ( vec3( 1.0 ) + sqrtF0 ) / ( vec3( 1.0 ) - sqrtF0 );
	}
	vec3 IorToFresnel0( vec3 transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - vec3( incidentIor ) ) / ( transmittedIor + vec3( incidentIor ) ) );
	}
	float IorToFresnel0( float transmittedIor, float incidentIor ) {
		return pow2( ( transmittedIor - incidentIor ) / ( transmittedIor + incidentIor ));
	}
	vec3 evalSensitivity( float OPD, vec3 shift ) {
		float phase = 2.0 * PI * OPD * 1.0e-9;
		vec3 val = vec3( 5.4856e-13, 4.4201e-13, 5.2481e-13 );
		vec3 pos = vec3( 1.6810e+06, 1.7953e+06, 2.2084e+06 );
		vec3 var = vec3( 4.3278e+09, 9.3046e+09, 6.6121e+09 );
		vec3 xyz = val * sqrt( 2.0 * PI * var ) * cos( pos * phase + shift ) * exp( - pow2( phase ) * var );
		xyz.x += 9.7470e-14 * sqrt( 2.0 * PI * 4.5282e+09 ) * cos( 2.2399e+06 * phase + shift[ 0 ] ) * exp( - 4.5282e+09 * pow2( phase ) );
		xyz /= 1.0685e-7;
		vec3 rgb = XYZ_TO_REC709 * xyz;
		return rgb;
	}
	vec3 evalIridescence( float outsideIOR, float eta2, float cosTheta1, float thinFilmThickness, vec3 baseF0 ) {
		vec3 I;
		float iridescenceIOR = mix( outsideIOR, eta2, smoothstep( 0.0, 0.03, thinFilmThickness ) );
		float sinTheta2Sq = pow2( outsideIOR / iridescenceIOR ) * ( 1.0 - pow2( cosTheta1 ) );
		float cosTheta2Sq = 1.0 - sinTheta2Sq;
		if ( cosTheta2Sq < 0.0 ) {
			return vec3( 1.0 );
		}
		float cosTheta2 = sqrt( cosTheta2Sq );
		float R0 = IorToFresnel0( iridescenceIOR, outsideIOR );
		float R12 = F_Schlick( R0, 1.0, cosTheta1 );
		float T121 = 1.0 - R12;
		float phi12 = 0.0;
		if ( iridescenceIOR < outsideIOR ) phi12 = PI;
		float phi21 = PI - phi12;
		vec3 baseIOR = Fresnel0ToIor( clamp( baseF0, 0.0, 0.9999 ) );		vec3 R1 = IorToFresnel0( baseIOR, iridescenceIOR );
		vec3 R23 = F_Schlick( R1, 1.0, cosTheta2 );
		vec3 phi23 = vec3( 0.0 );
		if ( baseIOR[ 0 ] < iridescenceIOR ) phi23[ 0 ] = PI;
		if ( baseIOR[ 1 ] < iridescenceIOR ) phi23[ 1 ] = PI;
		if ( baseIOR[ 2 ] < iridescenceIOR ) phi23[ 2 ] = PI;
		float OPD = 2.0 * iridescenceIOR * thinFilmThickness * cosTheta2;
		vec3 phi = vec3( phi21 ) + phi23;
		vec3 R123 = clamp( R12 * R23, 1e-5, 0.9999 );
		vec3 r123 = sqrt( R123 );
		vec3 Rs = pow2( T121 ) * R23 / ( vec3( 1.0 ) - R123 );
		vec3 C0 = R12 + Rs;
		I = C0;
		vec3 Cm = Rs - T121;
		for ( int m = 1; m <= 2; ++ m ) {
			Cm *= r123;
			vec3 Sm = 2.0 * evalSensitivity( float( m ) * OPD, float( m ) * phi );
			I += Cm * Sm;
		}
		return max( I, vec3( 0.0 ) );
	}
#endif`,Sf=`#ifdef USE_BUMPMAP
	uniform sampler2D bumpMap;
	uniform float bumpScale;
	vec2 dHdxy_fwd() {
		vec2 dSTdx = dFdx( vBumpMapUv );
		vec2 dSTdy = dFdy( vBumpMapUv );
		float Hll = bumpScale * texture2D( bumpMap, vBumpMapUv ).x;
		float dBx = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdx ).x - Hll;
		float dBy = bumpScale * texture2D( bumpMap, vBumpMapUv + dSTdy ).x - Hll;
		return vec2( dBx, dBy );
	}
	vec3 perturbNormalArb( vec3 surf_pos, vec3 surf_norm, vec2 dHdxy, float faceDirection ) {
		vec3 vSigmaX = normalize( dFdx( surf_pos.xyz ) );
		vec3 vSigmaY = normalize( dFdy( surf_pos.xyz ) );
		vec3 vN = surf_norm;
		vec3 R1 = cross( vSigmaY, vN );
		vec3 R2 = cross( vN, vSigmaX );
		float fDet = dot( vSigmaX, R1 ) * faceDirection;
		vec3 vGrad = sign( fDet ) * ( dHdxy.x * R1 + dHdxy.y * R2 );
		return normalize( abs( fDet ) * surf_norm - vGrad );
	}
#endif`,bf=`#if NUM_CLIPPING_PLANES > 0
	vec4 plane;
	#ifdef ALPHA_TO_COVERAGE
		float distanceToPlane, distanceGradient;
		float clipOpacity = 1.0;
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
			distanceGradient = fwidth( distanceToPlane ) / 2.0;
			clipOpacity *= smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			if ( clipOpacity == 0.0 ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			float unionClipOpacity = 1.0;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				distanceToPlane = - dot( vClipPosition, plane.xyz ) + plane.w;
				distanceGradient = fwidth( distanceToPlane ) / 2.0;
				unionClipOpacity *= 1.0 - smoothstep( - distanceGradient, distanceGradient, distanceToPlane );
			}
			#pragma unroll_loop_end
			clipOpacity *= 1.0 - unionClipOpacity;
		#endif
		diffuseColor.a *= clipOpacity;
		if ( diffuseColor.a == 0.0 ) discard;
	#else
		#pragma unroll_loop_start
		for ( int i = 0; i < UNION_CLIPPING_PLANES; i ++ ) {
			plane = clippingPlanes[ i ];
			if ( dot( vClipPosition, plane.xyz ) > plane.w ) discard;
		}
		#pragma unroll_loop_end
		#if UNION_CLIPPING_PLANES < NUM_CLIPPING_PLANES
			bool clipped = true;
			#pragma unroll_loop_start
			for ( int i = UNION_CLIPPING_PLANES; i < NUM_CLIPPING_PLANES; i ++ ) {
				plane = clippingPlanes[ i ];
				clipped = ( dot( vClipPosition, plane.xyz ) > plane.w ) && clipped;
			}
			#pragma unroll_loop_end
			if ( clipped ) discard;
		#endif
	#endif
#endif`,wf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Ef=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Af=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Tf=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Rf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Cf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Pf=`#if defined( USE_COLOR_ALPHA )
	vColor = vec4( 1.0 );
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	vColor = vec3( 1.0 );
#endif
#ifdef USE_COLOR
	vColor *= color;
#endif
#ifdef USE_INSTANCING_COLOR
	vColor.xyz *= instanceColor.xyz;
#endif
#ifdef USE_BATCHING_COLOR
	vec3 batchingColor = getBatchingColor( getIndirectIndex( gl_DrawID ) );
	vColor.xyz *= batchingColor.xyz;
#endif`,Lf=`#define PI 3.141592653589793
#define PI2 6.283185307179586
#define PI_HALF 1.5707963267948966
#define RECIPROCAL_PI 0.3183098861837907
#define RECIPROCAL_PI2 0.15915494309189535
#define EPSILON 1e-6
#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
#define whiteComplement( a ) ( 1.0 - saturate( a ) )
float pow2( const in float x ) { return x*x; }
vec3 pow2( const in vec3 x ) { return x*x; }
float pow3( const in float x ) { return x*x*x; }
float pow4( const in float x ) { float x2 = x*x; return x2*x2; }
float max3( const in vec3 v ) { return max( max( v.x, v.y ), v.z ); }
float average( const in vec3 v ) { return dot( v, vec3( 0.3333333 ) ); }
highp float rand( const in vec2 uv ) {
	const highp float a = 12.9898, b = 78.233, c = 43758.5453;
	highp float dt = dot( uv.xy, vec2( a,b ) ), sn = mod( dt, PI );
	return fract( sin( sn ) * c );
}
#ifdef HIGH_PRECISION
	float precisionSafeLength( vec3 v ) { return length( v ); }
#else
	float precisionSafeLength( vec3 v ) {
		float maxComponent = max3( abs( v ) );
		return length( v / maxComponent ) * maxComponent;
	}
#endif
struct IncidentLight {
	vec3 color;
	vec3 direction;
	bool visible;
};
struct ReflectedLight {
	vec3 directDiffuse;
	vec3 directSpecular;
	vec3 indirectDiffuse;
	vec3 indirectSpecular;
};
#ifdef USE_ALPHAHASH
	varying vec3 vPosition;
#endif
vec3 transformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( matrix * vec4( dir, 0.0 ) ).xyz );
}
vec3 inverseTransformDirection( in vec3 dir, in mat4 matrix ) {
	return normalize( ( vec4( dir, 0.0 ) * matrix ).xyz );
}
mat3 transposeMat3( const in mat3 m ) {
	mat3 tmp;
	tmp[ 0 ] = vec3( m[ 0 ].x, m[ 1 ].x, m[ 2 ].x );
	tmp[ 1 ] = vec3( m[ 0 ].y, m[ 1 ].y, m[ 2 ].y );
	tmp[ 2 ] = vec3( m[ 0 ].z, m[ 1 ].z, m[ 2 ].z );
	return tmp;
}
bool isPerspectiveMatrix( mat4 m ) {
	return m[ 2 ][ 3 ] == - 1.0;
}
vec2 equirectUv( in vec3 dir ) {
	float u = atan( dir.z, dir.x ) * RECIPROCAL_PI2 + 0.5;
	float v = asin( clamp( dir.y, - 1.0, 1.0 ) ) * RECIPROCAL_PI + 0.5;
	return vec2( u, v );
}
vec3 BRDF_Lambert( const in vec3 diffuseColor ) {
	return RECIPROCAL_PI * diffuseColor;
}
vec3 F_Schlick( const in vec3 f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
}
float F_Schlick( const in float f0, const in float f90, const in float dotVH ) {
	float fresnel = exp2( ( - 5.55473 * dotVH - 6.98316 ) * dotVH );
	return f0 * ( 1.0 - fresnel ) + ( f90 * fresnel );
} // validated`,Df=`#ifdef ENVMAP_TYPE_CUBE_UV
	#define cubeUV_minMipLevel 4.0
	#define cubeUV_minTileSize 16.0
	float getFace( vec3 direction ) {
		vec3 absDirection = abs( direction );
		float face = - 1.0;
		if ( absDirection.x > absDirection.z ) {
			if ( absDirection.x > absDirection.y )
				face = direction.x > 0.0 ? 0.0 : 3.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		} else {
			if ( absDirection.z > absDirection.y )
				face = direction.z > 0.0 ? 2.0 : 5.0;
			else
				face = direction.y > 0.0 ? 1.0 : 4.0;
		}
		return face;
	}
	vec2 getUV( vec3 direction, float face ) {
		vec2 uv;
		if ( face == 0.0 ) {
			uv = vec2( direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 1.0 ) {
			uv = vec2( - direction.x, - direction.z ) / abs( direction.y );
		} else if ( face == 2.0 ) {
			uv = vec2( - direction.x, direction.y ) / abs( direction.z );
		} else if ( face == 3.0 ) {
			uv = vec2( - direction.z, direction.y ) / abs( direction.x );
		} else if ( face == 4.0 ) {
			uv = vec2( - direction.x, direction.z ) / abs( direction.y );
		} else {
			uv = vec2( direction.x, direction.y ) / abs( direction.z );
		}
		return 0.5 * ( uv + 1.0 );
	}
	vec3 bilinearCubeUV( sampler2D envMap, vec3 direction, float mipInt ) {
		float face = getFace( direction );
		float filterInt = max( cubeUV_minMipLevel - mipInt, 0.0 );
		mipInt = max( mipInt, cubeUV_minMipLevel );
		float faceSize = exp2( mipInt );
		highp vec2 uv = getUV( direction, face ) * ( faceSize - 2.0 ) + 1.0;
		if ( face > 2.0 ) {
			uv.y += faceSize;
			face -= 3.0;
		}
		uv.x += face * faceSize;
		uv.x += filterInt * 3.0 * cubeUV_minTileSize;
		uv.y += 4.0 * ( exp2( CUBEUV_MAX_MIP ) - faceSize );
		uv.x *= CUBEUV_TEXEL_WIDTH;
		uv.y *= CUBEUV_TEXEL_HEIGHT;
		#ifdef texture2DGradEXT
			return texture2DGradEXT( envMap, uv, vec2( 0.0 ), vec2( 0.0 ) ).rgb;
		#else
			return texture2D( envMap, uv ).rgb;
		#endif
	}
	#define cubeUV_r0 1.0
	#define cubeUV_m0 - 2.0
	#define cubeUV_r1 0.8
	#define cubeUV_m1 - 1.0
	#define cubeUV_r4 0.4
	#define cubeUV_m4 2.0
	#define cubeUV_r5 0.305
	#define cubeUV_m5 3.0
	#define cubeUV_r6 0.21
	#define cubeUV_m6 4.0
	float roughnessToMip( float roughness ) {
		float mip = 0.0;
		if ( roughness >= cubeUV_r1 ) {
			mip = ( cubeUV_r0 - roughness ) * ( cubeUV_m1 - cubeUV_m0 ) / ( cubeUV_r0 - cubeUV_r1 ) + cubeUV_m0;
		} else if ( roughness >= cubeUV_r4 ) {
			mip = ( cubeUV_r1 - roughness ) * ( cubeUV_m4 - cubeUV_m1 ) / ( cubeUV_r1 - cubeUV_r4 ) + cubeUV_m1;
		} else if ( roughness >= cubeUV_r5 ) {
			mip = ( cubeUV_r4 - roughness ) * ( cubeUV_m5 - cubeUV_m4 ) / ( cubeUV_r4 - cubeUV_r5 ) + cubeUV_m4;
		} else if ( roughness >= cubeUV_r6 ) {
			mip = ( cubeUV_r5 - roughness ) * ( cubeUV_m6 - cubeUV_m5 ) / ( cubeUV_r5 - cubeUV_r6 ) + cubeUV_m5;
		} else {
			mip = - 2.0 * log2( 1.16 * roughness );		}
		return mip;
	}
	vec4 textureCubeUV( sampler2D envMap, vec3 sampleDir, float roughness ) {
		float mip = clamp( roughnessToMip( roughness ), cubeUV_m0, CUBEUV_MAX_MIP );
		float mipF = fract( mip );
		float mipInt = floor( mip );
		vec3 color0 = bilinearCubeUV( envMap, sampleDir, mipInt );
		if ( mipF == 0.0 ) {
			return vec4( color0, 1.0 );
		} else {
			vec3 color1 = bilinearCubeUV( envMap, sampleDir, mipInt + 1.0 );
			return vec4( mix( color0, color1, mipF ), 1.0 );
		}
	}
#endif`,Uf=`vec3 transformedNormal = objectNormal;
#ifdef USE_TANGENT
	vec3 transformedTangent = objectTangent;
#endif
#ifdef USE_BATCHING
	mat3 bm = mat3( batchingMatrix );
	transformedNormal /= vec3( dot( bm[ 0 ], bm[ 0 ] ), dot( bm[ 1 ], bm[ 1 ] ), dot( bm[ 2 ], bm[ 2 ] ) );
	transformedNormal = bm * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = bm * transformedTangent;
	#endif
#endif
#ifdef USE_INSTANCING
	mat3 im = mat3( instanceMatrix );
	transformedNormal /= vec3( dot( im[ 0 ], im[ 0 ] ), dot( im[ 1 ], im[ 1 ] ), dot( im[ 2 ], im[ 2 ] ) );
	transformedNormal = im * transformedNormal;
	#ifdef USE_TANGENT
		transformedTangent = im * transformedTangent;
	#endif
#endif
transformedNormal = normalMatrix * transformedNormal;
#ifdef FLIP_SIDED
	transformedNormal = - transformedNormal;
#endif
#ifdef USE_TANGENT
	transformedTangent = ( modelViewMatrix * vec4( transformedTangent, 0.0 ) ).xyz;
	#ifdef FLIP_SIDED
		transformedTangent = - transformedTangent;
	#endif
#endif`,If=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Ff=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Nf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,kf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Of="gl_FragColor = linearToOutputTexel( gl_FragColor );",Bf=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,zf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vec3 cameraToFrag;
		if ( isOrthographic ) {
			cameraToFrag = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToFrag = normalize( vWorldPosition - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vec3 reflectVec = reflect( cameraToFrag, worldNormal );
		#else
			vec3 reflectVec = refract( cameraToFrag, worldNormal, refractionRatio );
		#endif
	#else
		vec3 reflectVec = vReflect;
	#endif
	#ifdef ENVMAP_TYPE_CUBE
		vec4 envColor = textureCube( envMap, envMapRotation * vec3( flipEnvMap * reflectVec.x, reflectVec.yz ) );
	#else
		vec4 envColor = vec4( 0.0 );
	#endif
	#ifdef ENVMAP_BLENDING_MULTIPLY
		outgoingLight = mix( outgoingLight, outgoingLight * envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_MIX )
		outgoingLight = mix( outgoingLight, envColor.xyz, specularStrength * reflectivity );
	#elif defined( ENVMAP_BLENDING_ADD )
		outgoingLight += envColor.xyz * specularStrength * reflectivity;
	#endif
#endif`,Gf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Hf=`#ifdef USE_ENVMAP
	uniform float reflectivity;
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		varying vec3 vWorldPosition;
		uniform float refractionRatio;
	#else
		varying vec3 vReflect;
	#endif
#endif`,Vf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Wf=`#ifdef USE_ENVMAP
	#ifdef ENV_WORLDPOS
		vWorldPosition = worldPosition.xyz;
	#else
		vec3 cameraToVertex;
		if ( isOrthographic ) {
			cameraToVertex = normalize( vec3( - viewMatrix[ 0 ][ 2 ], - viewMatrix[ 1 ][ 2 ], - viewMatrix[ 2 ][ 2 ] ) );
		} else {
			cameraToVertex = normalize( worldPosition.xyz - cameraPosition );
		}
		vec3 worldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
		#ifdef ENVMAP_MODE_REFLECTION
			vReflect = reflect( cameraToVertex, worldNormal );
		#else
			vReflect = refract( cameraToVertex, worldNormal, refractionRatio );
		#endif
	#endif
#endif`,Xf=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,qf=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jf=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,$f=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Yf=`#ifdef USE_GRADIENTMAP
	uniform sampler2D gradientMap;
#endif
vec3 getGradientIrradiance( vec3 normal, vec3 lightDirection ) {
	float dotNL = dot( normal, lightDirection );
	vec2 coord = vec2( dotNL * 0.5 + 0.5, 0.0 );
	#ifdef USE_GRADIENTMAP
		return vec3( texture2D( gradientMap, coord ).r );
	#else
		vec2 fw = fwidth( coord ) * 0.5;
		return mix( vec3( 0.7 ), vec3( 1.0 ), smoothstep( 0.7 - fw.x, 0.7 + fw.x, coord.x ) );
	#endif
}`,Kf=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,Zf=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Jf=`varying vec3 vViewPosition;
struct LambertMaterial {
	vec3 diffuseColor;
	float specularStrength;
};
void RE_Direct_Lambert( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Lambert( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in LambertMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Lambert
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,Qf=`uniform bool receiveShadow;
uniform vec3 ambientLightColor;
#if defined( USE_LIGHT_PROBES )
	uniform vec3 lightProbe[ 9 ];
#endif
vec3 shGetIrradianceAt( in vec3 normal, in vec3 shCoefficients[ 9 ] ) {
	float x = normal.x, y = normal.y, z = normal.z;
	vec3 result = shCoefficients[ 0 ] * 0.886227;
	result += shCoefficients[ 1 ] * 2.0 * 0.511664 * y;
	result += shCoefficients[ 2 ] * 2.0 * 0.511664 * z;
	result += shCoefficients[ 3 ] * 2.0 * 0.511664 * x;
	result += shCoefficients[ 4 ] * 2.0 * 0.429043 * x * y;
	result += shCoefficients[ 5 ] * 2.0 * 0.429043 * y * z;
	result += shCoefficients[ 6 ] * ( 0.743125 * z * z - 0.247708 );
	result += shCoefficients[ 7 ] * 2.0 * 0.429043 * x * z;
	result += shCoefficients[ 8 ] * 0.429043 * ( x * x - y * y );
	return result;
}
vec3 getLightProbeIrradiance( const in vec3 lightProbe[ 9 ], const in vec3 normal ) {
	vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
	vec3 irradiance = shGetIrradianceAt( worldNormal, lightProbe );
	return irradiance;
}
vec3 getAmbientLightIrradiance( const in vec3 ambientLightColor ) {
	vec3 irradiance = ambientLightColor;
	return irradiance;
}
float getDistanceAttenuation( const in float lightDistance, const in float cutoffDistance, const in float decayExponent ) {
	float distanceFalloff = 1.0 / max( pow( lightDistance, decayExponent ), 0.01 );
	if ( cutoffDistance > 0.0 ) {
		distanceFalloff *= pow2( saturate( 1.0 - pow4( lightDistance / cutoffDistance ) ) );
	}
	return distanceFalloff;
}
float getSpotAttenuation( const in float coneCosine, const in float penumbraCosine, const in float angleCosine ) {
	return smoothstep( coneCosine, penumbraCosine, angleCosine );
}
#if NUM_DIR_LIGHTS > 0
	struct DirectionalLight {
		vec3 direction;
		vec3 color;
	};
	uniform DirectionalLight directionalLights[ NUM_DIR_LIGHTS ];
	void getDirectionalLightInfo( const in DirectionalLight directionalLight, out IncidentLight light ) {
		light.color = directionalLight.color;
		light.direction = directionalLight.direction;
		light.visible = true;
	}
#endif
#if NUM_POINT_LIGHTS > 0
	struct PointLight {
		vec3 position;
		vec3 color;
		float distance;
		float decay;
	};
	uniform PointLight pointLights[ NUM_POINT_LIGHTS ];
	void getPointLightInfo( const in PointLight pointLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = pointLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float lightDistance = length( lVector );
		light.color = pointLight.color;
		light.color *= getDistanceAttenuation( lightDistance, pointLight.distance, pointLight.decay );
		light.visible = ( light.color != vec3( 0.0 ) );
	}
#endif
#if NUM_SPOT_LIGHTS > 0
	struct SpotLight {
		vec3 position;
		vec3 direction;
		vec3 color;
		float distance;
		float decay;
		float coneCos;
		float penumbraCos;
	};
	uniform SpotLight spotLights[ NUM_SPOT_LIGHTS ];
	void getSpotLightInfo( const in SpotLight spotLight, const in vec3 geometryPosition, out IncidentLight light ) {
		vec3 lVector = spotLight.position - geometryPosition;
		light.direction = normalize( lVector );
		float angleCos = dot( light.direction, spotLight.direction );
		float spotAttenuation = getSpotAttenuation( spotLight.coneCos, spotLight.penumbraCos, angleCos );
		if ( spotAttenuation > 0.0 ) {
			float lightDistance = length( lVector );
			light.color = spotLight.color * spotAttenuation;
			light.color *= getDistanceAttenuation( lightDistance, spotLight.distance, spotLight.decay );
			light.visible = ( light.color != vec3( 0.0 ) );
		} else {
			light.color = vec3( 0.0 );
			light.visible = false;
		}
	}
#endif
#if NUM_RECT_AREA_LIGHTS > 0
	struct RectAreaLight {
		vec3 color;
		vec3 position;
		vec3 halfWidth;
		vec3 halfHeight;
	};
	uniform sampler2D ltc_1;	uniform sampler2D ltc_2;
	uniform RectAreaLight rectAreaLights[ NUM_RECT_AREA_LIGHTS ];
#endif
#if NUM_HEMI_LIGHTS > 0
	struct HemisphereLight {
		vec3 direction;
		vec3 skyColor;
		vec3 groundColor;
	};
	uniform HemisphereLight hemisphereLights[ NUM_HEMI_LIGHTS ];
	vec3 getHemisphereLightIrradiance( const in HemisphereLight hemiLight, const in vec3 normal ) {
		float dotNL = dot( normal, hemiLight.direction );
		float hemiDiffuseWeight = 0.5 * dotNL + 0.5;
		vec3 irradiance = mix( hemiLight.groundColor, hemiLight.skyColor, hemiDiffuseWeight );
		return irradiance;
	}
#endif`,ep=`#ifdef USE_ENVMAP
	vec3 getIBLIrradiance( const in vec3 normal ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 worldNormal = inverseTransformDirection( normal, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * worldNormal, 1.0 );
			return PI * envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	vec3 getIBLRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness ) {
		#ifdef ENVMAP_TYPE_CUBE_UV
			vec3 reflectVec = reflect( - viewDir, normal );
			reflectVec = normalize( mix( reflectVec, normal, roughness * roughness) );
			reflectVec = inverseTransformDirection( reflectVec, viewMatrix );
			vec4 envMapColor = textureCubeUV( envMap, envMapRotation * reflectVec, roughness );
			return envMapColor.rgb * envMapIntensity;
		#else
			return vec3( 0.0 );
		#endif
	}
	#ifdef USE_ANISOTROPY
		vec3 getIBLAnisotropyRadiance( const in vec3 viewDir, const in vec3 normal, const in float roughness, const in vec3 bitangent, const in float anisotropy ) {
			#ifdef ENVMAP_TYPE_CUBE_UV
				vec3 bentNormal = cross( bitangent, viewDir );
				bentNormal = normalize( cross( bentNormal, bitangent ) );
				bentNormal = normalize( mix( bentNormal, normal, pow2( pow2( 1.0 - anisotropy * ( 1.0 - roughness ) ) ) ) );
				return getIBLRadiance( viewDir, bentNormal, roughness );
			#else
				return vec3( 0.0 );
			#endif
		}
	#endif
#endif`,tp=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,np=`varying vec3 vViewPosition;
struct ToonMaterial {
	vec3 diffuseColor;
};
void RE_Direct_Toon( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	vec3 irradiance = getGradientIrradiance( geometryNormal, directLight.direction ) * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Toon( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in ToonMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_Toon
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,ip=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,rp=`varying vec3 vViewPosition;
struct BlinnPhongMaterial {
	vec3 diffuseColor;
	vec3 specularColor;
	float specularShininess;
	float specularStrength;
};
void RE_Direct_BlinnPhong( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
	reflectedLight.directSpecular += irradiance * BRDF_BlinnPhong( directLight.direction, geometryViewDir, geometryNormal, material.specularColor, material.specularShininess ) * material.specularStrength;
}
void RE_IndirectDiffuse_BlinnPhong( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in BlinnPhongMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
#define RE_Direct				RE_Direct_BlinnPhong
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,sp=`PhysicalMaterial material;
material.diffuseColor = diffuseColor.rgb * ( 1.0 - metalnessFactor );
vec3 dxy = max( abs( dFdx( nonPerturbedNormal ) ), abs( dFdy( nonPerturbedNormal ) ) );
float geometryRoughness = max( max( dxy.x, dxy.y ), dxy.z );
material.roughness = max( roughnessFactor, 0.0525 );material.roughness += geometryRoughness;
material.roughness = min( material.roughness, 1.0 );
#ifdef IOR
	material.ior = ior;
	#ifdef USE_SPECULAR
		float specularIntensityFactor = specularIntensity;
		vec3 specularColorFactor = specularColor;
		#ifdef USE_SPECULAR_COLORMAP
			specularColorFactor *= texture2D( specularColorMap, vSpecularColorMapUv ).rgb;
		#endif
		#ifdef USE_SPECULAR_INTENSITYMAP
			specularIntensityFactor *= texture2D( specularIntensityMap, vSpecularIntensityMapUv ).a;
		#endif
		material.specularF90 = mix( specularIntensityFactor, 1.0, metalnessFactor );
	#else
		float specularIntensityFactor = 1.0;
		vec3 specularColorFactor = vec3( 1.0 );
		material.specularF90 = 1.0;
	#endif
	material.specularColor = mix( min( pow2( ( material.ior - 1.0 ) / ( material.ior + 1.0 ) ) * specularColorFactor, vec3( 1.0 ) ) * specularIntensityFactor, diffuseColor.rgb, metalnessFactor );
#else
	material.specularColor = mix( vec3( 0.04 ), diffuseColor.rgb, metalnessFactor );
	material.specularF90 = 1.0;
#endif
#ifdef USE_CLEARCOAT
	material.clearcoat = clearcoat;
	material.clearcoatRoughness = clearcoatRoughness;
	material.clearcoatF0 = vec3( 0.04 );
	material.clearcoatF90 = 1.0;
	#ifdef USE_CLEARCOATMAP
		material.clearcoat *= texture2D( clearcoatMap, vClearcoatMapUv ).x;
	#endif
	#ifdef USE_CLEARCOAT_ROUGHNESSMAP
		material.clearcoatRoughness *= texture2D( clearcoatRoughnessMap, vClearcoatRoughnessMapUv ).y;
	#endif
	material.clearcoat = saturate( material.clearcoat );	material.clearcoatRoughness = max( material.clearcoatRoughness, 0.0525 );
	material.clearcoatRoughness += geometryRoughness;
	material.clearcoatRoughness = min( material.clearcoatRoughness, 1.0 );
#endif
#ifdef USE_DISPERSION
	material.dispersion = dispersion;
#endif
#ifdef USE_IRIDESCENCE
	material.iridescence = iridescence;
	material.iridescenceIOR = iridescenceIOR;
	#ifdef USE_IRIDESCENCEMAP
		material.iridescence *= texture2D( iridescenceMap, vIridescenceMapUv ).r;
	#endif
	#ifdef USE_IRIDESCENCE_THICKNESSMAP
		material.iridescenceThickness = (iridescenceThicknessMaximum - iridescenceThicknessMinimum) * texture2D( iridescenceThicknessMap, vIridescenceThicknessMapUv ).g + iridescenceThicknessMinimum;
	#else
		material.iridescenceThickness = iridescenceThicknessMaximum;
	#endif
#endif
#ifdef USE_SHEEN
	material.sheenColor = sheenColor;
	#ifdef USE_SHEEN_COLORMAP
		material.sheenColor *= texture2D( sheenColorMap, vSheenColorMapUv ).rgb;
	#endif
	material.sheenRoughness = clamp( sheenRoughness, 0.07, 1.0 );
	#ifdef USE_SHEEN_ROUGHNESSMAP
		material.sheenRoughness *= texture2D( sheenRoughnessMap, vSheenRoughnessMapUv ).a;
	#endif
#endif
#ifdef USE_ANISOTROPY
	#ifdef USE_ANISOTROPYMAP
		mat2 anisotropyMat = mat2( anisotropyVector.x, anisotropyVector.y, - anisotropyVector.y, anisotropyVector.x );
		vec3 anisotropyPolar = texture2D( anisotropyMap, vAnisotropyMapUv ).rgb;
		vec2 anisotropyV = anisotropyMat * normalize( 2.0 * anisotropyPolar.rg - vec2( 1.0 ) ) * anisotropyPolar.b;
	#else
		vec2 anisotropyV = anisotropyVector;
	#endif
	material.anisotropy = length( anisotropyV );
	if( material.anisotropy == 0.0 ) {
		anisotropyV = vec2( 1.0, 0.0 );
	} else {
		anisotropyV /= material.anisotropy;
		material.anisotropy = saturate( material.anisotropy );
	}
	material.alphaT = mix( pow2( material.roughness ), 1.0, pow2( material.anisotropy ) );
	material.anisotropyT = tbn[ 0 ] * anisotropyV.x + tbn[ 1 ] * anisotropyV.y;
	material.anisotropyB = tbn[ 1 ] * anisotropyV.x - tbn[ 0 ] * anisotropyV.y;
#endif`,ap=`struct PhysicalMaterial {
	vec3 diffuseColor;
	float roughness;
	vec3 specularColor;
	float specularF90;
	float dispersion;
	#ifdef USE_CLEARCOAT
		float clearcoat;
		float clearcoatRoughness;
		vec3 clearcoatF0;
		float clearcoatF90;
	#endif
	#ifdef USE_IRIDESCENCE
		float iridescence;
		float iridescenceIOR;
		float iridescenceThickness;
		vec3 iridescenceFresnel;
		vec3 iridescenceF0;
	#endif
	#ifdef USE_SHEEN
		vec3 sheenColor;
		float sheenRoughness;
	#endif
	#ifdef IOR
		float ior;
	#endif
	#ifdef USE_TRANSMISSION
		float transmission;
		float transmissionAlpha;
		float thickness;
		float attenuationDistance;
		vec3 attenuationColor;
	#endif
	#ifdef USE_ANISOTROPY
		float anisotropy;
		float alphaT;
		vec3 anisotropyT;
		vec3 anisotropyB;
	#endif
};
vec3 clearcoatSpecularDirect = vec3( 0.0 );
vec3 clearcoatSpecularIndirect = vec3( 0.0 );
vec3 sheenSpecularDirect = vec3( 0.0 );
vec3 sheenSpecularIndirect = vec3(0.0 );
vec3 Schlick_to_F0( const in vec3 f, const in float f90, const in float dotVH ) {
    float x = clamp( 1.0 - dotVH, 0.0, 1.0 );
    float x2 = x * x;
    float x5 = clamp( x * x2 * x2, 0.0, 0.9999 );
    return ( f - vec3( f90 ) * x5 ) / ( 1.0 - x5 );
}
float V_GGX_SmithCorrelated( const in float alpha, const in float dotNL, const in float dotNV ) {
	float a2 = pow2( alpha );
	float gv = dotNL * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNV ) );
	float gl = dotNV * sqrt( a2 + ( 1.0 - a2 ) * pow2( dotNL ) );
	return 0.5 / max( gv + gl, EPSILON );
}
float D_GGX( const in float alpha, const in float dotNH ) {
	float a2 = pow2( alpha );
	float denom = pow2( dotNH ) * ( a2 - 1.0 ) + 1.0;
	return RECIPROCAL_PI * a2 / pow2( denom );
}
#ifdef USE_ANISOTROPY
	float V_GGX_SmithCorrelated_Anisotropic( const in float alphaT, const in float alphaB, const in float dotTV, const in float dotBV, const in float dotTL, const in float dotBL, const in float dotNV, const in float dotNL ) {
		float gv = dotNL * length( vec3( alphaT * dotTV, alphaB * dotBV, dotNV ) );
		float gl = dotNV * length( vec3( alphaT * dotTL, alphaB * dotBL, dotNL ) );
		float v = 0.5 / ( gv + gl );
		return saturate(v);
	}
	float D_GGX_Anisotropic( const in float alphaT, const in float alphaB, const in float dotNH, const in float dotTH, const in float dotBH ) {
		float a2 = alphaT * alphaB;
		highp vec3 v = vec3( alphaB * dotTH, alphaT * dotBH, a2 * dotNH );
		highp float v2 = dot( v, v );
		float w2 = a2 / v2;
		return RECIPROCAL_PI * a2 * pow2 ( w2 );
	}
#endif
#ifdef USE_CLEARCOAT
	vec3 BRDF_GGX_Clearcoat( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material) {
		vec3 f0 = material.clearcoatF0;
		float f90 = material.clearcoatF90;
		float roughness = material.clearcoatRoughness;
		float alpha = pow2( roughness );
		vec3 halfDir = normalize( lightDir + viewDir );
		float dotNL = saturate( dot( normal, lightDir ) );
		float dotNV = saturate( dot( normal, viewDir ) );
		float dotNH = saturate( dot( normal, halfDir ) );
		float dotVH = saturate( dot( viewDir, halfDir ) );
		vec3 F = F_Schlick( f0, f90, dotVH );
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
		return F * ( V * D );
	}
#endif
vec3 BRDF_GGX( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, const in PhysicalMaterial material ) {
	vec3 f0 = material.specularColor;
	float f90 = material.specularF90;
	float roughness = material.roughness;
	float alpha = pow2( roughness );
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float dotVH = saturate( dot( viewDir, halfDir ) );
	vec3 F = F_Schlick( f0, f90, dotVH );
	#ifdef USE_IRIDESCENCE
		F = mix( F, material.iridescenceFresnel, material.iridescence );
	#endif
	#ifdef USE_ANISOTROPY
		float dotTL = dot( material.anisotropyT, lightDir );
		float dotTV = dot( material.anisotropyT, viewDir );
		float dotTH = dot( material.anisotropyT, halfDir );
		float dotBL = dot( material.anisotropyB, lightDir );
		float dotBV = dot( material.anisotropyB, viewDir );
		float dotBH = dot( material.anisotropyB, halfDir );
		float V = V_GGX_SmithCorrelated_Anisotropic( material.alphaT, alpha, dotTV, dotBV, dotTL, dotBL, dotNV, dotNL );
		float D = D_GGX_Anisotropic( material.alphaT, alpha, dotNH, dotTH, dotBH );
	#else
		float V = V_GGX_SmithCorrelated( alpha, dotNL, dotNV );
		float D = D_GGX( alpha, dotNH );
	#endif
	return F * ( V * D );
}
vec2 LTC_Uv( const in vec3 N, const in vec3 V, const in float roughness ) {
	const float LUT_SIZE = 64.0;
	const float LUT_SCALE = ( LUT_SIZE - 1.0 ) / LUT_SIZE;
	const float LUT_BIAS = 0.5 / LUT_SIZE;
	float dotNV = saturate( dot( N, V ) );
	vec2 uv = vec2( roughness, sqrt( 1.0 - dotNV ) );
	uv = uv * LUT_SCALE + LUT_BIAS;
	return uv;
}
float LTC_ClippedSphereFormFactor( const in vec3 f ) {
	float l = length( f );
	return max( ( l * l + f.z ) / ( l + 1.0 ), 0.0 );
}
vec3 LTC_EdgeVectorFormFactor( const in vec3 v1, const in vec3 v2 ) {
	float x = dot( v1, v2 );
	float y = abs( x );
	float a = 0.8543985 + ( 0.4965155 + 0.0145206 * y ) * y;
	float b = 3.4175940 + ( 4.1616724 + y ) * y;
	float v = a / b;
	float theta_sintheta = ( x > 0.0 ) ? v : 0.5 * inversesqrt( max( 1.0 - x * x, 1e-7 ) ) - v;
	return cross( v1, v2 ) * theta_sintheta;
}
vec3 LTC_Evaluate( const in vec3 N, const in vec3 V, const in vec3 P, const in mat3 mInv, const in vec3 rectCoords[ 4 ] ) {
	vec3 v1 = rectCoords[ 1 ] - rectCoords[ 0 ];
	vec3 v2 = rectCoords[ 3 ] - rectCoords[ 0 ];
	vec3 lightNormal = cross( v1, v2 );
	if( dot( lightNormal, P - rectCoords[ 0 ] ) < 0.0 ) return vec3( 0.0 );
	vec3 T1, T2;
	T1 = normalize( V - N * dot( V, N ) );
	T2 = - cross( N, T1 );
	mat3 mat = mInv * transposeMat3( mat3( T1, T2, N ) );
	vec3 coords[ 4 ];
	coords[ 0 ] = mat * ( rectCoords[ 0 ] - P );
	coords[ 1 ] = mat * ( rectCoords[ 1 ] - P );
	coords[ 2 ] = mat * ( rectCoords[ 2 ] - P );
	coords[ 3 ] = mat * ( rectCoords[ 3 ] - P );
	coords[ 0 ] = normalize( coords[ 0 ] );
	coords[ 1 ] = normalize( coords[ 1 ] );
	coords[ 2 ] = normalize( coords[ 2 ] );
	coords[ 3 ] = normalize( coords[ 3 ] );
	vec3 vectorFormFactor = vec3( 0.0 );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 0 ], coords[ 1 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 1 ], coords[ 2 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 2 ], coords[ 3 ] );
	vectorFormFactor += LTC_EdgeVectorFormFactor( coords[ 3 ], coords[ 0 ] );
	float result = LTC_ClippedSphereFormFactor( vectorFormFactor );
	return vec3( result );
}
#if defined( USE_SHEEN )
float D_Charlie( float roughness, float dotNH ) {
	float alpha = pow2( roughness );
	float invAlpha = 1.0 / alpha;
	float cos2h = dotNH * dotNH;
	float sin2h = max( 1.0 - cos2h, 0.0078125 );
	return ( 2.0 + invAlpha ) * pow( sin2h, invAlpha * 0.5 ) / ( 2.0 * PI );
}
float V_Neubelt( float dotNV, float dotNL ) {
	return saturate( 1.0 / ( 4.0 * ( dotNL + dotNV - dotNL * dotNV ) ) );
}
vec3 BRDF_Sheen( const in vec3 lightDir, const in vec3 viewDir, const in vec3 normal, vec3 sheenColor, const in float sheenRoughness ) {
	vec3 halfDir = normalize( lightDir + viewDir );
	float dotNL = saturate( dot( normal, lightDir ) );
	float dotNV = saturate( dot( normal, viewDir ) );
	float dotNH = saturate( dot( normal, halfDir ) );
	float D = D_Charlie( sheenRoughness, dotNH );
	float V = V_Neubelt( dotNV, dotNL );
	return sheenColor * ( D * V );
}
#endif
float IBLSheenBRDF( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	float r2 = roughness * roughness;
	float a = roughness < 0.25 ? -339.2 * r2 + 161.4 * roughness - 25.9 : -8.48 * r2 + 14.3 * roughness - 9.95;
	float b = roughness < 0.25 ? 44.0 * r2 - 23.7 * roughness + 3.26 : 1.97 * r2 - 3.27 * roughness + 0.72;
	float DG = exp( a * dotNV + b ) + ( roughness < 0.25 ? 0.0 : 0.1 * ( roughness - 0.25 ) );
	return saturate( DG * RECIPROCAL_PI );
}
vec2 DFGApprox( const in vec3 normal, const in vec3 viewDir, const in float roughness ) {
	float dotNV = saturate( dot( normal, viewDir ) );
	const vec4 c0 = vec4( - 1, - 0.0275, - 0.572, 0.022 );
	const vec4 c1 = vec4( 1, 0.0425, 1.04, - 0.04 );
	vec4 r = roughness * c0 + c1;
	float a004 = min( r.x * r.x, exp2( - 9.28 * dotNV ) ) * r.x + r.y;
	vec2 fab = vec2( - 1.04, 1.04 ) * a004 + r.zw;
	return fab;
}
vec3 EnvironmentBRDF( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness ) {
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	return specularColor * fab.x + specularF90 * fab.y;
}
#ifdef USE_IRIDESCENCE
void computeMultiscatteringIridescence( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float iridescence, const in vec3 iridescenceF0, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#else
void computeMultiscattering( const in vec3 normal, const in vec3 viewDir, const in vec3 specularColor, const in float specularF90, const in float roughness, inout vec3 singleScatter, inout vec3 multiScatter ) {
#endif
	vec2 fab = DFGApprox( normal, viewDir, roughness );
	#ifdef USE_IRIDESCENCE
		vec3 Fr = mix( specularColor, iridescenceF0, iridescence );
	#else
		vec3 Fr = specularColor;
	#endif
	vec3 FssEss = Fr * fab.x + specularF90 * fab.y;
	float Ess = fab.x + fab.y;
	float Ems = 1.0 - Ess;
	vec3 Favg = Fr + ( 1.0 - Fr ) * 0.047619;	vec3 Fms = FssEss * Favg / ( 1.0 - Ems * Favg );
	singleScatter += FssEss;
	multiScatter += Fms * Ems;
}
#if NUM_RECT_AREA_LIGHTS > 0
	void RE_Direct_RectArea_Physical( const in RectAreaLight rectAreaLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
		vec3 normal = geometryNormal;
		vec3 viewDir = geometryViewDir;
		vec3 position = geometryPosition;
		vec3 lightPos = rectAreaLight.position;
		vec3 halfWidth = rectAreaLight.halfWidth;
		vec3 halfHeight = rectAreaLight.halfHeight;
		vec3 lightColor = rectAreaLight.color;
		float roughness = material.roughness;
		vec3 rectCoords[ 4 ];
		rectCoords[ 0 ] = lightPos + halfWidth - halfHeight;		rectCoords[ 1 ] = lightPos - halfWidth - halfHeight;
		rectCoords[ 2 ] = lightPos - halfWidth + halfHeight;
		rectCoords[ 3 ] = lightPos + halfWidth + halfHeight;
		vec2 uv = LTC_Uv( normal, viewDir, roughness );
		vec4 t1 = texture2D( ltc_1, uv );
		vec4 t2 = texture2D( ltc_2, uv );
		mat3 mInv = mat3(
			vec3( t1.x, 0, t1.y ),
			vec3(    0, 1,    0 ),
			vec3( t1.z, 0, t1.w )
		);
		vec3 fresnel = ( material.specularColor * t2.x + ( vec3( 1.0 ) - material.specularColor ) * t2.y );
		reflectedLight.directSpecular += lightColor * fresnel * LTC_Evaluate( normal, viewDir, position, mInv, rectCoords );
		reflectedLight.directDiffuse += lightColor * material.diffuseColor * LTC_Evaluate( normal, viewDir, position, mat3( 1.0 ), rectCoords );
	}
#endif
void RE_Direct_Physical( const in IncidentLight directLight, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	float dotNL = saturate( dot( geometryNormal, directLight.direction ) );
	vec3 irradiance = dotNL * directLight.color;
	#ifdef USE_CLEARCOAT
		float dotNLcc = saturate( dot( geometryClearcoatNormal, directLight.direction ) );
		vec3 ccIrradiance = dotNLcc * directLight.color;
		clearcoatSpecularDirect += ccIrradiance * BRDF_GGX_Clearcoat( directLight.direction, geometryViewDir, geometryClearcoatNormal, material );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularDirect += irradiance * BRDF_Sheen( directLight.direction, geometryViewDir, geometryNormal, material.sheenColor, material.sheenRoughness );
	#endif
	reflectedLight.directSpecular += irradiance * BRDF_GGX( directLight.direction, geometryViewDir, geometryNormal, material );
	reflectedLight.directDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectDiffuse_Physical( const in vec3 irradiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight ) {
	reflectedLight.indirectDiffuse += irradiance * BRDF_Lambert( material.diffuseColor );
}
void RE_IndirectSpecular_Physical( const in vec3 radiance, const in vec3 irradiance, const in vec3 clearcoatRadiance, const in vec3 geometryPosition, const in vec3 geometryNormal, const in vec3 geometryViewDir, const in vec3 geometryClearcoatNormal, const in PhysicalMaterial material, inout ReflectedLight reflectedLight) {
	#ifdef USE_CLEARCOAT
		clearcoatSpecularIndirect += clearcoatRadiance * EnvironmentBRDF( geometryClearcoatNormal, geometryViewDir, material.clearcoatF0, material.clearcoatF90, material.clearcoatRoughness );
	#endif
	#ifdef USE_SHEEN
		sheenSpecularIndirect += irradiance * material.sheenColor * IBLSheenBRDF( geometryNormal, geometryViewDir, material.sheenRoughness );
	#endif
	vec3 singleScattering = vec3( 0.0 );
	vec3 multiScattering = vec3( 0.0 );
	vec3 cosineWeightedIrradiance = irradiance * RECIPROCAL_PI;
	#ifdef USE_IRIDESCENCE
		computeMultiscatteringIridescence( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.iridescence, material.iridescenceFresnel, material.roughness, singleScattering, multiScattering );
	#else
		computeMultiscattering( geometryNormal, geometryViewDir, material.specularColor, material.specularF90, material.roughness, singleScattering, multiScattering );
	#endif
	vec3 totalScattering = singleScattering + multiScattering;
	vec3 diffuse = material.diffuseColor * ( 1.0 - max( max( totalScattering.r, totalScattering.g ), totalScattering.b ) );
	reflectedLight.indirectSpecular += radiance * singleScattering;
	reflectedLight.indirectSpecular += multiScattering * cosineWeightedIrradiance;
	reflectedLight.indirectDiffuse += diffuse * cosineWeightedIrradiance;
}
#define RE_Direct				RE_Direct_Physical
#define RE_Direct_RectArea		RE_Direct_RectArea_Physical
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Physical
#define RE_IndirectSpecular		RE_IndirectSpecular_Physical
float computeSpecularOcclusion( const in float dotNV, const in float ambientOcclusion, const in float roughness ) {
	return saturate( pow( dotNV + ambientOcclusion, exp2( - 16.0 * roughness - 1.0 ) ) - 1.0 + ambientOcclusion );
}`,op=`
vec3 geometryPosition = - vViewPosition;
vec3 geometryNormal = normal;
vec3 geometryViewDir = ( isOrthographic ) ? vec3( 0, 0, 1 ) : normalize( vViewPosition );
vec3 geometryClearcoatNormal = vec3( 0.0 );
#ifdef USE_CLEARCOAT
	geometryClearcoatNormal = clearcoatNormal;
#endif
#ifdef USE_IRIDESCENCE
	float dotNVi = saturate( dot( normal, geometryViewDir ) );
	if ( material.iridescenceThickness == 0.0 ) {
		material.iridescence = 0.0;
	} else {
		material.iridescence = saturate( material.iridescence );
	}
	if ( material.iridescence > 0.0 ) {
		material.iridescenceFresnel = evalIridescence( 1.0, material.iridescenceIOR, dotNVi, material.iridescenceThickness, material.specularColor );
		material.iridescenceF0 = Schlick_to_F0( material.iridescenceFresnel, 1.0, dotNVi );
	}
#endif
IncidentLight directLight;
#if ( NUM_POINT_LIGHTS > 0 ) && defined( RE_Direct )
	PointLight pointLight;
	#if defined( USE_SHADOWMAP ) && NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHTS; i ++ ) {
		pointLight = pointLights[ i ];
		getPointLightInfo( pointLight, geometryPosition, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_POINT_LIGHT_SHADOWS )
		pointLightShadow = pointLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getPointShadow( pointShadowMap[ i ], pointLightShadow.shadowMapSize, pointLightShadow.shadowIntensity, pointLightShadow.shadowBias, pointLightShadow.shadowRadius, vPointShadowCoord[ i ], pointLightShadow.shadowCameraNear, pointLightShadow.shadowCameraFar ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_SPOT_LIGHTS > 0 ) && defined( RE_Direct )
	SpotLight spotLight;
	vec4 spotColor;
	vec3 spotLightCoord;
	bool inSpotLightMap;
	#if defined( USE_SHADOWMAP ) && NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHTS; i ++ ) {
		spotLight = spotLights[ i ];
		getSpotLightInfo( spotLight, geometryPosition, directLight );
		#if ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#define SPOT_LIGHT_MAP_INDEX UNROLLED_LOOP_INDEX
		#elif ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		#define SPOT_LIGHT_MAP_INDEX NUM_SPOT_LIGHT_MAPS
		#else
		#define SPOT_LIGHT_MAP_INDEX ( UNROLLED_LOOP_INDEX - NUM_SPOT_LIGHT_SHADOWS + NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS )
		#endif
		#if ( SPOT_LIGHT_MAP_INDEX < NUM_SPOT_LIGHT_MAPS )
			spotLightCoord = vSpotLightCoord[ i ].xyz / vSpotLightCoord[ i ].w;
			inSpotLightMap = all( lessThan( abs( spotLightCoord * 2. - 1. ), vec3( 1.0 ) ) );
			spotColor = texture2D( spotLightMap[ SPOT_LIGHT_MAP_INDEX ], spotLightCoord.xy );
			directLight.color = inSpotLightMap ? directLight.color * spotColor.rgb : directLight.color;
		#endif
		#undef SPOT_LIGHT_MAP_INDEX
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
		spotLightShadow = spotLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( spotShadowMap[ i ], spotLightShadow.shadowMapSize, spotLightShadow.shadowIntensity, spotLightShadow.shadowBias, spotLightShadow.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_DIR_LIGHTS > 0 ) && defined( RE_Direct )
	DirectionalLight directionalLight;
	#if defined( USE_SHADOWMAP ) && NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLightShadow;
	#endif
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHTS; i ++ ) {
		directionalLight = directionalLights[ i ];
		getDirectionalLightInfo( directionalLight, directLight );
		#if defined( USE_SHADOWMAP ) && ( UNROLLED_LOOP_INDEX < NUM_DIR_LIGHT_SHADOWS )
		directionalLightShadow = directionalLightShadows[ i ];
		directLight.color *= ( directLight.visible && receiveShadow ) ? getShadow( directionalShadowMap[ i ], directionalLightShadow.shadowMapSize, directionalLightShadow.shadowIntensity, directionalLightShadow.shadowBias, directionalLightShadow.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
		#endif
		RE_Direct( directLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if ( NUM_RECT_AREA_LIGHTS > 0 ) && defined( RE_Direct_RectArea )
	RectAreaLight rectAreaLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_RECT_AREA_LIGHTS; i ++ ) {
		rectAreaLight = rectAreaLights[ i ];
		RE_Direct_RectArea( rectAreaLight, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
	}
	#pragma unroll_loop_end
#endif
#if defined( RE_IndirectDiffuse )
	vec3 iblIrradiance = vec3( 0.0 );
	vec3 irradiance = getAmbientLightIrradiance( ambientLightColor );
	#if defined( USE_LIGHT_PROBES )
		irradiance += getLightProbeIrradiance( lightProbe, geometryNormal );
	#endif
	#if ( NUM_HEMI_LIGHTS > 0 )
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_HEMI_LIGHTS; i ++ ) {
			irradiance += getHemisphereLightIrradiance( hemisphereLights[ i ], geometryNormal );
		}
		#pragma unroll_loop_end
	#endif
#endif
#if defined( RE_IndirectSpecular )
	vec3 radiance = vec3( 0.0 );
	vec3 clearcoatRadiance = vec3( 0.0 );
#endif`,lp=`#if defined( RE_IndirectDiffuse )
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		vec3 lightMapIrradiance = lightMapTexel.rgb * lightMapIntensity;
		irradiance += lightMapIrradiance;
	#endif
	#if defined( USE_ENVMAP ) && defined( STANDARD ) && defined( ENVMAP_TYPE_CUBE_UV )
		iblIrradiance += getIBLIrradiance( geometryNormal );
	#endif
#endif
#if defined( USE_ENVMAP ) && defined( RE_IndirectSpecular )
	#ifdef USE_ANISOTROPY
		radiance += getIBLAnisotropyRadiance( geometryViewDir, geometryNormal, material.roughness, material.anisotropyB, material.anisotropy );
	#else
		radiance += getIBLRadiance( geometryViewDir, geometryNormal, material.roughness );
	#endif
	#ifdef USE_CLEARCOAT
		clearcoatRadiance += getIBLRadiance( geometryViewDir, geometryClearcoatNormal, material.clearcoatRoughness );
	#endif
#endif`,cp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,up=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,hp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,dp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,fp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,pp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,mp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,gp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
	#if defined( USE_POINTS_UV )
		vec2 uv = vUv;
	#else
		vec2 uv = ( uvTransform * vec3( gl_PointCoord.x, 1.0 - gl_PointCoord.y, 1 ) ).xy;
	#endif
#endif
#ifdef USE_MAP
	diffuseColor *= texture2D( map, uv );
#endif
#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, uv ).g;
#endif`,_p=`#if defined( USE_POINTS_UV )
	varying vec2 vUv;
#else
	#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
		uniform mat3 uvTransform;
	#endif
#endif
#ifdef USE_MAP
	uniform sampler2D map;
#endif
#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,xp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,yp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Mp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Sp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,bp=`#ifdef USE_MORPHTARGETS
	#ifndef USE_INSTANCING_MORPH
		uniform float morphTargetBaseInfluence;
		uniform float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	#endif
	uniform sampler2DArray morphTargetsTexture;
	uniform ivec2 morphTargetsTextureSize;
	vec4 getMorph( const in int vertexIndex, const in int morphTargetIndex, const in int offset ) {
		int texelIndex = vertexIndex * MORPHTARGETS_TEXTURE_STRIDE + offset;
		int y = texelIndex / morphTargetsTextureSize.x;
		int x = texelIndex - y * morphTargetsTextureSize.x;
		ivec3 morphUV = ivec3( x, y, morphTargetIndex );
		return texelFetch( morphTargetsTexture, morphUV, 0 );
	}
#endif`,wp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ep=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
#ifdef FLAT_SHADED
	vec3 fdx = dFdx( vViewPosition );
	vec3 fdy = dFdy( vViewPosition );
	vec3 normal = normalize( cross( fdx, fdy ) );
#else
	vec3 normal = normalize( vNormal );
	#ifdef DOUBLE_SIDED
		normal *= faceDirection;
	#endif
#endif
#if defined( USE_NORMALMAP_TANGENTSPACE ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#ifdef USE_TANGENT
		mat3 tbn = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn = tangentFrameLeftOut( - vViewPosition, normal,
		#if defined( USE_NORMALMAP )
			vNormalMapUv
		#elif defined( USE_CLEARCOAT_NORMALMAP )
			vClearcoatNormalMapUv
		#else
			vUv
		#endif
		);
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn[0] *= faceDirection;
		tbn[1] *= faceDirection;
	#endif
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	#ifdef USE_TANGENT
		mat3 tbn2 = mat3( normalize( vTangent ), normalize( vBitangent ), normal );
	#else
		mat3 tbn2 = tangentFrameLeftOut( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ap=`#ifdef USE_NORMALMAP_OBJECTSPACE
	normal = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	#ifdef FLIP_SIDED
		normal = - normal;
	#endif
	#ifdef DOUBLE_SIDED
		normal = normal * faceDirection;
	#endif
	normal = normalize( normalMatrix * normal );
#elif defined( USE_NORMALMAP_TANGENTSPACE )
	vec3 mapN = texture2D( normalMap, vNormalMapUv ).xyz * 2.0 - 1.0;
	mapN.xy *= normalScale;
	normal = normalize( tbn * mapN );
#elif defined( USE_BUMPMAP )
	normal = perturbNormalArb( - vViewPosition, normal, dHdxy_fwd(), faceDirection );
#endif`,Tp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Rp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Cp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Pp=`#if defined( USE_NORMALMAP ) || defined( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY )
	#error normal maps are left out of this build of three.js
#endif`,Lp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Dp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Up=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Ip=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Fp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Np=`vec3 packNormalToRGB( const in vec3 normal ) {
	return normalize( normal ) * 0.5 + 0.5;
}
vec3 unpackRGBToNormal( const in vec3 rgb ) {
	return 2.0 * rgb.xyz - 1.0;
}
const float PackUpscale = 256. / 255.;const float UnpackDownscale = 255. / 256.;const float ShiftRight8 = 1. / 256.;
const float Inv255 = 1. / 255.;
const vec4 PackFactors = vec4( 1.0, 256.0, 256.0 * 256.0, 256.0 * 256.0 * 256.0 );
const vec2 UnpackFactors2 = vec2( UnpackDownscale, 1.0 / PackFactors.g );
const vec3 UnpackFactors3 = vec3( UnpackDownscale / PackFactors.rg, 1.0 / PackFactors.b );
const vec4 UnpackFactors4 = vec4( UnpackDownscale / PackFactors.rgb, 1.0 / PackFactors.a );
vec4 packDepthToRGBA( const in float v ) {
	if( v <= 0.0 )
		return vec4( 0., 0., 0., 0. );
	if( v >= 1.0 )
		return vec4( 1., 1., 1., 1. );
	float vuf;
	float af = modf( v * PackFactors.a, vuf );
	float bf = modf( vuf * ShiftRight8, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec4( vuf * Inv255, gf * PackUpscale, bf * PackUpscale, af );
}
vec3 packDepthToRGB( const in float v ) {
	if( v <= 0.0 )
		return vec3( 0., 0., 0. );
	if( v >= 1.0 )
		return vec3( 1., 1., 1. );
	float vuf;
	float bf = modf( v * PackFactors.b, vuf );
	float gf = modf( vuf * ShiftRight8, vuf );
	return vec3( vuf * Inv255, gf * PackUpscale, bf );
}
vec2 packDepthToRG( const in float v ) {
	if( v <= 0.0 )
		return vec2( 0., 0. );
	if( v >= 1.0 )
		return vec2( 1., 1. );
	float vuf;
	float gf = modf( v * 256., vuf );
	return vec2( vuf * Inv255, gf );
}
float unpackRGBAToDepth( const in vec4 v ) {
	return dot( v, UnpackFactors4 );
}
float unpackRGBToDepth( const in vec3 v ) {
	return dot( v, UnpackFactors3 );
}
float unpackRGToDepth( const in vec2 v ) {
	return v.r * UnpackFactors2.r + v.g * UnpackFactors2.g;
}
vec4 pack2HalfToRGBA( const in vec2 v ) {
	vec4 r = vec4( v.x, fract( v.x * 255.0 ), v.y, fract( v.y * 255.0 ) );
	return vec4( r.x - r.y / 255.0, r.y, r.z - r.w / 255.0, r.w );
}
vec2 unpackRGBATo2Half( const in vec4 v ) {
	return vec2( v.x + ( v.y / 255.0 ), v.z + ( v.w / 255.0 ) );
}
float viewZToOrthographicDepth( const in float viewZ, const in float near, const in float far ) {
	return ( viewZ + near ) / ( near - far );
}
float orthographicDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return depth * ( near - far ) - near;
}
float viewZToPerspectiveDepth( const in float viewZ, const in float near, const in float far ) {
	return ( ( near + viewZ ) * far ) / ( ( far - near ) * viewZ );
}
float perspectiveDepthToViewZ( const in float depth, const in float near, const in float far ) {
	return ( near * far ) / ( ( far - near ) * depth - far );
}`,kp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Op=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Bp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,zp=`#ifdef DITHERING
	#error dithering is left out of this build of three.js
#endif`,Gp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Hp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Vp=`#if NUM_SPOT_LIGHT_COORDS > 0
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#if NUM_SPOT_LIGHT_MAPS > 0
	uniform sampler2D spotLightMap[ NUM_SPOT_LIGHT_MAPS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform sampler2D directionalShadowMap[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		uniform sampler2D spotShadowMap[ NUM_SPOT_LIGHT_SHADOWS ];
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform sampler2D pointShadowMap[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
	float texture2DCompare( sampler2D depths, vec2 uv, float compare ) {
		return step( compare, unpackRGBAToDepth( texture2D( depths, uv ) ) );
	}
	vec2 texture2DDistribution( sampler2D shadow, vec2 uv ) {
		return unpackRGBATo2Half( texture2D( shadow, uv ) );
	}
	float VSMShadow (sampler2D shadow, vec2 uv, float compare ){
		float occlusion = 1.0;
		vec2 distribution = texture2DDistribution( shadow, uv );
		float hard_shadow = step( compare , distribution.x );
		if (hard_shadow != 1.0 ) {
			float distance = compare - distribution.x ;
			float variance = max( 0.00000, distribution.y * distribution.y );
			float softness_probability = variance / (variance + distance * distance );			softness_probability = clamp( ( softness_probability - 0.3 ) / ( 0.95 - 0.3 ), 0.0, 1.0 );			occlusion = clamp( max( hard_shadow, softness_probability ), 0.0, 1.0 );
		}
		return occlusion;
	}
	float getShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord ) {
		float shadow = 1.0;
		shadowCoord.xyz /= shadowCoord.w;
		shadowCoord.z += shadowBias;
		bool inFrustum = shadowCoord.x >= 0.0 && shadowCoord.x <= 1.0 && shadowCoord.y >= 0.0 && shadowCoord.y <= 1.0;
		bool frustumTest = inFrustum && shadowCoord.z <= 1.0;
		if ( frustumTest ) {
		#if defined( SHADOWMAP_TYPE_PCF )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx0 = - texelSize.x * shadowRadius;
			float dy0 = - texelSize.y * shadowRadius;
			float dx1 = + texelSize.x * shadowRadius;
			float dy1 = + texelSize.y * shadowRadius;
			float dx2 = dx0 / 2.0;
			float dy2 = dy0 / 2.0;
			float dx3 = dx1 / 2.0;
			float dy3 = dy1 / 2.0;
			shadow = (
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy2 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx2, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx3, dy3 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( 0.0, dy1 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, shadowCoord.xy + vec2( dx1, dy1 ), shadowCoord.z )
			) * ( 1.0 / 17.0 );
		#elif defined( SHADOWMAP_TYPE_PCF_SOFT )
			vec2 texelSize = vec2( 1.0 ) / shadowMapSize;
			float dx = texelSize.x;
			float dy = texelSize.y;
			vec2 uv = shadowCoord.xy;
			vec2 f = fract( uv * shadowMapSize + 0.5 );
			uv -= f * texelSize;
			shadow = (
				texture2DCompare( shadowMap, uv, shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( dx, 0.0 ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + vec2( 0.0, dy ), shadowCoord.z ) +
				texture2DCompare( shadowMap, uv + texelSize, shadowCoord.z ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, 0.0 ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 0.0 ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( -dx, dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, dy ), shadowCoord.z ),
					 f.x ) +
				mix( texture2DCompare( shadowMap, uv + vec2( 0.0, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( 0.0, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( texture2DCompare( shadowMap, uv + vec2( dx, -dy ), shadowCoord.z ),
					 texture2DCompare( shadowMap, uv + vec2( dx, 2.0 * dy ), shadowCoord.z ),
					 f.y ) +
				mix( mix( texture2DCompare( shadowMap, uv + vec2( -dx, -dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, -dy ), shadowCoord.z ),
						  f.x ),
					 mix( texture2DCompare( shadowMap, uv + vec2( -dx, 2.0 * dy ), shadowCoord.z ),
						  texture2DCompare( shadowMap, uv + vec2( 2.0 * dx, 2.0 * dy ), shadowCoord.z ),
						  f.x ),
					 f.y )
			) * ( 1.0 / 9.0 );
		#elif defined( SHADOWMAP_TYPE_VSM )
			shadow = VSMShadow( shadowMap, shadowCoord.xy, shadowCoord.z );
		#else
			shadow = texture2DCompare( shadowMap, shadowCoord.xy, shadowCoord.z );
		#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
	vec2 cubeToUV( vec3 v, float texelSizeY ) {
		vec3 absV = abs( v );
		float scaleToCube = 1.0 / max( absV.x, max( absV.y, absV.z ) );
		absV *= scaleToCube;
		v *= scaleToCube * ( 1.0 - 2.0 * texelSizeY );
		vec2 planar = v.xy;
		float almostATexel = 1.5 * texelSizeY;
		float almostOne = 1.0 - almostATexel;
		if ( absV.z >= almostOne ) {
			if ( v.z > 0.0 )
				planar.x = 4.0 - v.x;
		} else if ( absV.x >= almostOne ) {
			float signX = sign( v.x );
			planar.x = v.z * signX + 2.0 * signX;
		} else if ( absV.y >= almostOne ) {
			float signY = sign( v.y );
			planar.x = v.x + 2.0 * signY + 2.0;
			planar.y = v.z * signY - 2.0;
		}
		return vec2( 0.125, 0.25 ) * planar + vec2( 0.375, 0.75 );
	}
	float getPointShadow( sampler2D shadowMap, vec2 shadowMapSize, float shadowIntensity, float shadowBias, float shadowRadius, vec4 shadowCoord, float shadowCameraNear, float shadowCameraFar ) {
		float shadow = 1.0;
		vec3 lightToPosition = shadowCoord.xyz;
		
		float lightToPositionLength = length( lightToPosition );
		if ( lightToPositionLength - shadowCameraFar <= 0.0 && lightToPositionLength - shadowCameraNear >= 0.0 ) {
			float dp = ( lightToPositionLength - shadowCameraNear ) / ( shadowCameraFar - shadowCameraNear );			dp += shadowBias;
			vec3 bd3D = normalize( lightToPosition );
			vec2 texelSize = vec2( 1.0 ) / ( shadowMapSize * vec2( 4.0, 2.0 ) );
			#if defined( SHADOWMAP_TYPE_PCF ) || defined( SHADOWMAP_TYPE_PCF_SOFT ) || defined( SHADOWMAP_TYPE_VSM )
				vec2 offset = vec2( - 1, 1 ) * shadowRadius * texelSize.y;
				shadow = (
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yyx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxy, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.xxx, texelSize.y ), dp ) +
					texture2DCompare( shadowMap, cubeToUV( bd3D + offset.yxx, texelSize.y ), dp )
				) * ( 1.0 / 9.0 );
			#else
				shadow = texture2DCompare( shadowMap, cubeToUV( bd3D, texelSize.y ), dp );
			#endif
		}
		return mix( 1.0, shadow, shadowIntensity );
	}
#endif`,Wp=`#if NUM_SPOT_LIGHT_COORDS > 0
	uniform mat4 spotLightMatrix[ NUM_SPOT_LIGHT_COORDS ];
	varying vec4 vSpotLightCoord[ NUM_SPOT_LIGHT_COORDS ];
#endif
#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
		uniform mat4 directionalShadowMatrix[ NUM_DIR_LIGHT_SHADOWS ];
		varying vec4 vDirectionalShadowCoord[ NUM_DIR_LIGHT_SHADOWS ];
		struct DirectionalLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform DirectionalLightShadow directionalLightShadows[ NUM_DIR_LIGHT_SHADOWS ];
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
		struct SpotLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
		};
		uniform SpotLightShadow spotLightShadows[ NUM_SPOT_LIGHT_SHADOWS ];
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		uniform mat4 pointShadowMatrix[ NUM_POINT_LIGHT_SHADOWS ];
		varying vec4 vPointShadowCoord[ NUM_POINT_LIGHT_SHADOWS ];
		struct PointLightShadow {
			float shadowIntensity;
			float shadowBias;
			float shadowNormalBias;
			float shadowRadius;
			vec2 shadowMapSize;
			float shadowCameraNear;
			float shadowCameraFar;
		};
		uniform PointLightShadow pointLightShadows[ NUM_POINT_LIGHT_SHADOWS ];
	#endif
#endif`,Xp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
	vec3 shadowWorldNormal = inverseTransformDirection( transformedNormal, viewMatrix );
	vec4 shadowWorldPosition;
#endif
#if defined( USE_SHADOWMAP )
	#if NUM_DIR_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * directionalLightShadows[ i ].shadowNormalBias, 0 );
			vDirectionalShadowCoord[ i ] = directionalShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
		#pragma unroll_loop_start
		for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
			shadowWorldPosition = worldPosition + vec4( shadowWorldNormal * pointLightShadows[ i ].shadowNormalBias, 0 );
			vPointShadowCoord[ i ] = pointShadowMatrix[ i ] * shadowWorldPosition;
		}
		#pragma unroll_loop_end
	#endif
#endif
#if NUM_SPOT_LIGHT_COORDS > 0
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_COORDS; i ++ ) {
		shadowWorldPosition = worldPosition;
		#if ( defined( USE_SHADOWMAP ) && UNROLLED_LOOP_INDEX < NUM_SPOT_LIGHT_SHADOWS )
			shadowWorldPosition.xyz += shadowWorldNormal * spotLightShadows[ i ].shadowNormalBias;
		#endif
		vSpotLightCoord[ i ] = spotLightMatrix[ i ] * shadowWorldPosition;
	}
	#pragma unroll_loop_end
#endif`,qp=`float getShadowMask() {
	float shadow = 1.0;
	#ifdef USE_SHADOWMAP
	#if NUM_DIR_LIGHT_SHADOWS > 0
	DirectionalLightShadow directionalLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_DIR_LIGHT_SHADOWS; i ++ ) {
		directionalLight = directionalLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( directionalShadowMap[ i ], directionalLight.shadowMapSize, directionalLight.shadowIntensity, directionalLight.shadowBias, directionalLight.shadowRadius, vDirectionalShadowCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_SPOT_LIGHT_SHADOWS > 0
	SpotLightShadow spotLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_SPOT_LIGHT_SHADOWS; i ++ ) {
		spotLight = spotLightShadows[ i ];
		shadow *= receiveShadow ? getShadow( spotShadowMap[ i ], spotLight.shadowMapSize, spotLight.shadowIntensity, spotLight.shadowBias, spotLight.shadowRadius, vSpotLightCoord[ i ] ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#if NUM_POINT_LIGHT_SHADOWS > 0
	PointLightShadow pointLight;
	#pragma unroll_loop_start
	for ( int i = 0; i < NUM_POINT_LIGHT_SHADOWS; i ++ ) {
		pointLight = pointLightShadows[ i ];
		shadow *= receiveShadow ? getPointShadow( pointShadowMap[ i ], pointLight.shadowMapSize, pointLight.shadowIntensity, pointLight.shadowBias, pointLight.shadowRadius, vPointShadowCoord[ i ], pointLight.shadowCameraNear, pointLight.shadowCameraFar ) : 1.0;
	}
	#pragma unroll_loop_end
	#endif
	#endif
	return shadow;
}`,jp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,$p=`#ifdef USE_SKINNING
	uniform mat4 bindMatrix;
	uniform mat4 bindMatrixInverse;
	uniform highp sampler2D boneTexture;
	mat4 getBoneMatrix( const in float i ) {
		int size = textureSize( boneTexture, 0 ).x;
		int j = int( i ) * 4;
		int x = j % size;
		int y = j / size;
		vec4 v1 = texelFetch( boneTexture, ivec2( x, y ), 0 );
		vec4 v2 = texelFetch( boneTexture, ivec2( x + 1, y ), 0 );
		vec4 v3 = texelFetch( boneTexture, ivec2( x + 2, y ), 0 );
		vec4 v4 = texelFetch( boneTexture, ivec2( x + 3, y ), 0 );
		return mat4( v1, v2, v3, v4 );
	}
#endif`,Yp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Kp=`#ifdef USE_SKINNING
	mat4 skinMatrix = mat4( 0.0 );
	skinMatrix += skinWeight.x * boneMatX;
	skinMatrix += skinWeight.y * boneMatY;
	skinMatrix += skinWeight.z * boneMatZ;
	skinMatrix += skinWeight.w * boneMatW;
	skinMatrix = bindMatrixInverse * skinMatrix * bindMatrix;
	objectNormal = vec4( skinMatrix * vec4( objectNormal, 0.0 ) ).xyz;
	#ifdef USE_TANGENT
		objectTangent = vec4( skinMatrix * vec4( objectTangent, 0.0 ) ).xyz;
	#endif
#endif`,Zp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Jp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,Qp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,em=`#ifndef saturate
#define saturate( a ) clamp( a, 0.0, 1.0 )
#endif
uniform float toneMappingExposure;
vec3 LinearToneMapping( vec3 color ) {
	return saturate( toneMappingExposure * color );
}
vec3 ReinhardToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	return saturate( color / ( vec3( 1.0 ) + color ) );
}
vec3 CineonToneMapping( vec3 color ) {
	color *= toneMappingExposure;
	color = max( vec3( 0.0 ), color - 0.004 );
	return pow( ( color * ( 6.2 * color + 0.5 ) ) / ( color * ( 6.2 * color + 1.7 ) + 0.06 ), vec3( 2.2 ) );
}
vec3 RRTAndODTFit( vec3 v ) {
	vec3 a = v * ( v + 0.0245786 ) - 0.000090537;
	vec3 b = v * ( 0.983729 * v + 0.4329510 ) + 0.238081;
	return a / b;
}
vec3 ACESFilmicToneMapping( vec3 color ) {
	const mat3 ACESInputMat = mat3(
		vec3( 0.59719, 0.07600, 0.02840 ),		vec3( 0.35458, 0.90834, 0.13383 ),
		vec3( 0.04823, 0.01566, 0.83777 )
	);
	const mat3 ACESOutputMat = mat3(
		vec3(  1.60475, -0.10208, -0.00327 ),		vec3( -0.53108,  1.10813, -0.07276 ),
		vec3( -0.07367, -0.00605,  1.07602 )
	);
	color *= toneMappingExposure / 0.6;
	color = ACESInputMat * color;
	color = RRTAndODTFit( color );
	color = ACESOutputMat * color;
	return saturate( color );
}
const mat3 LINEAR_REC2020_TO_LINEAR_SRGB = mat3(
	vec3( 1.6605, - 0.1246, - 0.0182 ),
	vec3( - 0.5876, 1.1329, - 0.1006 ),
	vec3( - 0.0728, - 0.0083, 1.1187 )
);
const mat3 LINEAR_SRGB_TO_LINEAR_REC2020 = mat3(
	vec3( 0.6274, 0.0691, 0.0164 ),
	vec3( 0.3293, 0.9195, 0.0880 ),
	vec3( 0.0433, 0.0113, 0.8956 )
);
vec3 agxDefaultContrastApprox( vec3 x ) {
	vec3 x2 = x * x;
	vec3 x4 = x2 * x2;
	return + 15.5 * x4 * x2
		- 40.14 * x4 * x
		+ 31.96 * x4
		- 6.868 * x2 * x
		+ 0.4298 * x2
		+ 0.1191 * x
		- 0.00232;
}
vec3 AgXToneMapping( vec3 color ) {
	const mat3 AgXInsetMatrix = mat3(
		vec3( 0.856627153315983, 0.137318972929847, 0.11189821299995 ),
		vec3( 0.0951212405381588, 0.761241990602591, 0.0767994186031903 ),
		vec3( 0.0482516061458583, 0.101439036467562, 0.811302368396859 )
	);
	const mat3 AgXOutsetMatrix = mat3(
		vec3( 1.1271005818144368, - 0.1413297634984383, - 0.14132976349843826 ),
		vec3( - 0.11060664309660323, 1.157823702216272, - 0.11060664309660294 ),
		vec3( - 0.016493938717834573, - 0.016493938717834257, 1.2519364065950405 )
	);
	const float AgxMinEv = - 12.47393;	const float AgxMaxEv = 4.026069;
	color *= toneMappingExposure;
	color = LINEAR_SRGB_TO_LINEAR_REC2020 * color;
	color = AgXInsetMatrix * color;
	color = max( color, 1e-10 );	color = log2( color );
	color = ( color - AgxMinEv ) / ( AgxMaxEv - AgxMinEv );
	color = clamp( color, 0.0, 1.0 );
	color = agxDefaultContrastApprox( color );
	color = AgXOutsetMatrix * color;
	color = pow( max( vec3( 0.0 ), color ), vec3( 2.2 ) );
	color = LINEAR_REC2020_TO_LINEAR_SRGB * color;
	color = clamp( color, 0.0, 1.0 );
	return color;
}
vec3 NeutralToneMapping( vec3 color ) {
	const float StartCompression = 0.8 - 0.04;
	const float Desaturation = 0.15;
	color *= toneMappingExposure;
	float x = min( color.r, min( color.g, color.b ) );
	float offset = x < 0.08 ? x - 6.25 * x * x : 0.04;
	color -= offset;
	float peak = max( color.r, max( color.g, color.b ) );
	if ( peak < StartCompression ) return color;
	float d = 1. - StartCompression;
	float newPeak = 1. - d * d / ( peak + d - StartCompression );
	color *= newPeak / peak;
	float g = 1. - 1. / ( Desaturation * ( peak - newPeak ) + 1. );
	return mix( color, vec3( newPeak ), g );
}
vec3 CustomToneMapping( vec3 color ) { return color; }`,tm=`#ifdef USE_TRANSMISSION
	material.transmission = transmission;
	material.transmissionAlpha = 1.0;
	material.thickness = thickness;
	material.attenuationDistance = attenuationDistance;
	material.attenuationColor = attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		material.transmission *= texture2D( transmissionMap, vTransmissionMapUv ).r;
	#endif
	#ifdef USE_THICKNESSMAP
		material.thickness *= texture2D( thicknessMap, vThicknessMapUv ).g;
	#endif
	vec3 pos = vWorldPosition;
	vec3 v = normalize( cameraPosition - pos );
	vec3 n = inverseTransformDirection( normal, viewMatrix );
	vec4 transmitted = getIBLVolumeRefraction(
		n, v, material.roughness, material.diffuseColor, material.specularColor, material.specularF90,
		pos, modelMatrix, viewMatrix, projectionMatrix, material.dispersion, material.ior, material.thickness,
		material.attenuationColor, material.attenuationDistance );
	material.transmissionAlpha = mix( material.transmissionAlpha, transmitted.a, material.transmission );
	totalDiffuse = mix( totalDiffuse, transmitted.rgb, material.transmission );
#endif`,nm=`#ifdef USE_TRANSMISSION
	#error transmission is left out of this build of three.js
#endif`,im=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_SPECULARMAP
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,rm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	varying vec2 vUv;
#endif
#ifdef USE_MAP
	uniform mat3 mapTransform;
	varying vec2 vMapUv;
#endif
#ifdef USE_ALPHAMAP
	uniform mat3 alphaMapTransform;
	varying vec2 vAlphaMapUv;
#endif
#ifdef USE_LIGHTMAP
	uniform mat3 lightMapTransform;
	varying vec2 vLightMapUv;
#endif
#ifdef USE_AOMAP
	uniform mat3 aoMapTransform;
	varying vec2 vAoMapUv;
#endif
#ifdef USE_BUMPMAP
	uniform mat3 bumpMapTransform;
	varying vec2 vBumpMapUv;
#endif
#ifdef USE_NORMALMAP
	uniform mat3 normalMapTransform;
	varying vec2 vNormalMapUv;
#endif
#ifdef USE_DISPLACEMENTMAP
	uniform mat3 displacementMapTransform;
	varying vec2 vDisplacementMapUv;
#endif
#ifdef USE_EMISSIVEMAP
	uniform mat3 emissiveMapTransform;
	varying vec2 vEmissiveMapUv;
#endif
#ifdef USE_METALNESSMAP
	uniform mat3 metalnessMapTransform;
	varying vec2 vMetalnessMapUv;
#endif
#ifdef USE_ROUGHNESSMAP
	uniform mat3 roughnessMapTransform;
	varying vec2 vRoughnessMapUv;
#endif
#ifdef USE_ANISOTROPYMAP
	uniform mat3 anisotropyMapTransform;
	varying vec2 vAnisotropyMapUv;
#endif
#ifdef USE_CLEARCOATMAP
	uniform mat3 clearcoatMapTransform;
	varying vec2 vClearcoatMapUv;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform mat3 clearcoatNormalMapTransform;
	varying vec2 vClearcoatNormalMapUv;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform mat3 clearcoatRoughnessMapTransform;
	varying vec2 vClearcoatRoughnessMapUv;
#endif
#ifdef USE_SHEEN_COLORMAP
	uniform mat3 sheenColorMapTransform;
	varying vec2 vSheenColorMapUv;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	uniform mat3 sheenRoughnessMapTransform;
	varying vec2 vSheenRoughnessMapUv;
#endif
#ifdef USE_IRIDESCENCEMAP
	uniform mat3 iridescenceMapTransform;
	varying vec2 vIridescenceMapUv;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform mat3 iridescenceThicknessMapTransform;
	varying vec2 vIridescenceThicknessMapUv;
#endif
#ifdef USE_SPECULARMAP
	uniform mat3 specularMapTransform;
	varying vec2 vSpecularMapUv;
#endif
#ifdef USE_SPECULAR_COLORMAP
	uniform mat3 specularColorMapTransform;
	varying vec2 vSpecularColorMapUv;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	uniform mat3 specularIntensityMapTransform;
	varying vec2 vSpecularIntensityMapUv;
#endif
#ifdef USE_TRANSMISSIONMAP
	uniform mat3 transmissionMapTransform;
	varying vec2 vTransmissionMapUv;
#endif
#ifdef USE_THICKNESSMAP
	uniform mat3 thicknessMapTransform;
	varying vec2 vThicknessMapUv;
#endif`,sm=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
	vUv = vec3( uv, 1 ).xy;
#endif
#ifdef USE_MAP
	vMapUv = ( mapTransform * vec3( MAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ALPHAMAP
	vAlphaMapUv = ( alphaMapTransform * vec3( ALPHAMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_LIGHTMAP
	vLightMapUv = ( lightMapTransform * vec3( LIGHTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_AOMAP
	vAoMapUv = ( aoMapTransform * vec3( AOMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_BUMPMAP
	vBumpMapUv = ( bumpMapTransform * vec3( BUMPMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_NORMALMAP
	vNormalMapUv = ( normalMapTransform * vec3( NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_DISPLACEMENTMAP
	vDisplacementMapUv = ( displacementMapTransform * vec3( DISPLACEMENTMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_EMISSIVEMAP
	vEmissiveMapUv = ( emissiveMapTransform * vec3( EMISSIVEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_METALNESSMAP
	vMetalnessMapUv = ( metalnessMapTransform * vec3( METALNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ROUGHNESSMAP
	vRoughnessMapUv = ( roughnessMapTransform * vec3( ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_ANISOTROPYMAP
	vAnisotropyMapUv = ( anisotropyMapTransform * vec3( ANISOTROPYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOATMAP
	vClearcoatMapUv = ( clearcoatMapTransform * vec3( CLEARCOATMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	vClearcoatNormalMapUv = ( clearcoatNormalMapTransform * vec3( CLEARCOAT_NORMALMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	vClearcoatRoughnessMapUv = ( clearcoatRoughnessMapTransform * vec3( CLEARCOAT_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCEMAP
	vIridescenceMapUv = ( iridescenceMapTransform * vec3( IRIDESCENCEMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	vIridescenceThicknessMapUv = ( iridescenceThicknessMapTransform * vec3( IRIDESCENCE_THICKNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_COLORMAP
	vSheenColorMapUv = ( sheenColorMapTransform * vec3( SHEEN_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SHEEN_ROUGHNESSMAP
	vSheenRoughnessMapUv = ( sheenRoughnessMapTransform * vec3( SHEEN_ROUGHNESSMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULARMAP
	vSpecularMapUv = ( specularMapTransform * vec3( SPECULARMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_COLORMAP
	vSpecularColorMapUv = ( specularColorMapTransform * vec3( SPECULAR_COLORMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_SPECULAR_INTENSITYMAP
	vSpecularIntensityMapUv = ( specularIntensityMapTransform * vec3( SPECULAR_INTENSITYMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_TRANSMISSIONMAP
	vTransmissionMapUv = ( transmissionMapTransform * vec3( TRANSMISSIONMAP_UV, 1 ) ).xy;
#endif
#ifdef USE_THICKNESSMAP
	vThicknessMapUv = ( thicknessMapTransform * vec3( THICKNESSMAP_UV, 1 ) ).xy;
#endif`,am=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`;const om=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,lm=`uniform sampler2D t2D;
uniform float backgroundIntensity;
varying vec2 vUv;
void main() {
	vec4 texColor = texture2D( t2D, vUv );
	#ifdef DECODE_VIDEO_TEXTURE
		texColor = vec4( mix( pow( texColor.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), texColor.rgb * 0.0773993808, vec3( lessThanEqual( texColor.rgb, vec3( 0.04045 ) ) ) ), texColor.w );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,cm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,um=`#ifdef ENVMAP_TYPE_CUBE
	uniform samplerCube envMap;
#elif defined( ENVMAP_TYPE_CUBE_UV )
	uniform sampler2D envMap;
#endif
uniform float flipEnvMap;
uniform float backgroundBlurriness;
uniform float backgroundIntensity;
uniform mat3 backgroundRotation;
varying vec3 vWorldDirection;
#include <cube_uv_reflection_fragment>
void main() {
	#ifdef ENVMAP_TYPE_CUBE
		vec4 texColor = textureCube( envMap, backgroundRotation * vec3( flipEnvMap * vWorldDirection.x, vWorldDirection.yz ) );
	#elif defined( ENVMAP_TYPE_CUBE_UV )
		vec4 texColor = textureCubeUV( envMap, backgroundRotation * vWorldDirection, backgroundBlurriness );
	#else
		vec4 texColor = vec4( 0.0, 0.0, 0.0, 1.0 );
	#endif
	texColor.rgb *= backgroundIntensity;
	gl_FragColor = texColor;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,hm=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,dm=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,fm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
varying vec2 vHighPrecisionZW;
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vHighPrecisionZW = gl_Position.zw;
}`,pm=`#if DEPTH_PACKING == 3200
	uniform float opacity;
#endif
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
varying vec2 vHighPrecisionZW;
void main() {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#if DEPTH_PACKING == 3200
		diffuseColor.a = opacity;
	#endif
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <logdepthbuf_fragment>
	float fragCoordZ = 0.5 * vHighPrecisionZW[0] / vHighPrecisionZW[1] + 0.5;
	#if DEPTH_PACKING == 3200
		gl_FragColor = vec4( vec3( 1.0 - fragCoordZ ), opacity );
	#elif DEPTH_PACKING == 3201
		gl_FragColor = packDepthToRGBA( fragCoordZ );
	#elif DEPTH_PACKING == 3202
		gl_FragColor = vec4( packDepthToRGB( fragCoordZ ), 1.0 );
	#elif DEPTH_PACKING == 3203
		gl_FragColor = vec4( packDepthToRG( fragCoordZ ), 0.0, 1.0 );
	#endif
}`,mm=`#define DISTANCE
varying vec3 vWorldPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <skinbase_vertex>
	#include <morphinstance_vertex>
	#ifdef USE_DISPLACEMENTMAP
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <worldpos_vertex>
	#include <clipping_planes_vertex>
	vWorldPosition = worldPosition.xyz;
}`,gm=`#define DISTANCE
uniform vec3 referencePosition;
uniform float nearDistance;
uniform float farDistance;
varying vec3 vWorldPosition;
#include <common>
#include <packing>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <clipping_planes_pars_fragment>
void main () {
	vec4 diffuseColor = vec4( 1.0 );
	#include <clipping_planes_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	float dist = length( vWorldPosition - referencePosition );
	dist = ( dist - nearDistance ) / ( farDistance - nearDistance );
	dist = saturate( dist );
	gl_FragColor = packDepthToRGBA( dist );
}`,_m=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,vm=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,xm=`uniform float scale;
attribute float lineDistance;
varying float vLineDistance;
#include <common>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	vLineDistance = scale * lineDistance;
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,ym=`uniform vec3 diffuse;
uniform float opacity;
uniform float dashSize;
uniform float totalSize;
varying float vLineDistance;
#include <common>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	if ( mod( vLineDistance, totalSize ) > dashSize ) {
		discard;
	}
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,Mm=`#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#if defined ( USE_ENVMAP ) || defined ( USE_SKINNING )
		#include <beginnormal_vertex>
		#include <morphnormal_vertex>
		#include <skinbase_vertex>
		#include <skinnormal_vertex>
		#include <defaultnormal_vertex>
	#endif
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <fog_vertex>
}`,Sm=`uniform vec3 diffuse;
uniform float opacity;
#ifndef FLAT_SHADED
	varying vec3 vNormal;
#endif
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	#ifdef USE_LIGHTMAP
		vec4 lightMapTexel = texture2D( lightMap, vLightMapUv );
		reflectedLight.indirectDiffuse += lightMapTexel.rgb * lightMapIntensity * RECIPROCAL_PI;
	#else
		reflectedLight.indirectDiffuse += vec3( 1.0 );
	#endif
	#include <aomap_fragment>
	reflectedLight.indirectDiffuse *= diffuseColor.rgb;
	vec3 outgoingLight = reflectedLight.indirectDiffuse;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,bm=`#define LAMBERT
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,wm=`#define LAMBERT
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_lambert_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_lambert_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Em=`#define MATCAP
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <color_pars_vertex>
#include <displacementmap_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
	vViewPosition = - mvPosition.xyz;
}`,Am=`#define MATCAP
uniform vec3 diffuse;
uniform float opacity;
uniform sampler2D matcap;
varying vec3 vViewPosition;
#include <common>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	vec3 viewDir = normalize( vViewPosition );
	vec3 x = normalize( vec3( viewDir.z, 0.0, - viewDir.x ) );
	vec3 y = cross( viewDir, x );
	vec2 uv = vec2( dot( x, normal ), dot( y, normal ) ) * 0.495 + 0.5;
	#ifdef USE_MATCAP
		vec4 matcapColor = texture2D( matcap, uv );
	#else
		vec4 matcapColor = vec4( vec3( mix( 0.2, 0.8, uv.y ) ), 1.0 );
	#endif
	vec3 outgoingLight = diffuseColor.rgb * matcapColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Tm=`#define NORMAL
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	vViewPosition = - mvPosition.xyz;
#endif
}`,Rm=`#define NORMAL
uniform float opacity;
#if defined( FLAT_SHADED ) || defined( USE_BUMPMAP ) || defined( USE_NORMALMAP_TANGENTSPACE )
	varying vec3 vViewPosition;
#endif
#include <packing>
#include <uv_pars_fragment>
#include <normal_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( 0.0, 0.0, 0.0, opacity );
	#include <clipping_planes_fragment>
	#include <logdepthbuf_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	gl_FragColor = vec4( packNormalToRGB( normal ), diffuseColor.a );
	#ifdef OPAQUE
		gl_FragColor.a = 1.0;
	#endif
}`,Cm=`#define PHONG
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <envmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <envmap_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Pm=`#define PHONG
uniform vec3 diffuse;
uniform vec3 emissive;
uniform vec3 specular;
uniform float shininess;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_phong_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <specularmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <specularmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_phong_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + reflectedLight.directSpecular + reflectedLight.indirectSpecular + totalEmissiveRadiance;
	#include <envmap_fragment>
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Lm=`#define STANDARD
varying vec3 vViewPosition;
#ifdef USE_TRANSMISSION
	varying vec3 vWorldPosition;
#endif
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
#ifdef USE_TRANSMISSION
	vWorldPosition = worldPosition.xyz;
#endif
}`,Dm=`#define STANDARD
#ifdef PHYSICAL
	#define IOR
	#define USE_SPECULAR
#endif
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float roughness;
uniform float metalness;
uniform float opacity;
#ifdef IOR
	uniform float ior;
#endif
#ifdef USE_SPECULAR
	uniform float specularIntensity;
	uniform vec3 specularColor;
	#ifdef USE_SPECULAR_COLORMAP
		uniform sampler2D specularColorMap;
	#endif
	#ifdef USE_SPECULAR_INTENSITYMAP
		uniform sampler2D specularIntensityMap;
	#endif
#endif
#ifdef USE_CLEARCOAT
	uniform float clearcoat;
	uniform float clearcoatRoughness;
#endif
#ifdef USE_DISPERSION
	uniform float dispersion;
#endif
#ifdef USE_IRIDESCENCE
	uniform float iridescence;
	uniform float iridescenceIOR;
	uniform float iridescenceThicknessMinimum;
	uniform float iridescenceThicknessMaximum;
#endif
#ifdef USE_SHEEN
	uniform vec3 sheenColor;
	uniform float sheenRoughness;
	#ifdef USE_SHEEN_COLORMAP
		uniform sampler2D sheenColorMap;
	#endif
	#ifdef USE_SHEEN_ROUGHNESSMAP
		uniform sampler2D sheenRoughnessMap;
	#endif
#endif
#ifdef USE_ANISOTROPY
	uniform vec2 anisotropyVector;
	#ifdef USE_ANISOTROPYMAP
		uniform sampler2D anisotropyMap;
	#endif
#endif
varying vec3 vViewPosition;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <iridescence_fragment>
#include <cube_uv_reflection_fragment>
#include <envmap_common_pars_fragment>
#include <envmap_physical_pars_fragment>
#include <fog_pars_fragment>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_physical_pars_fragment>
#include <transmission_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <clearcoat_pars_fragment>
#include <iridescence_pars_fragment>
#include <roughnessmap_pars_fragment>
#include <metalnessmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <roughnessmap_fragment>
	#include <metalnessmap_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <clearcoat_normal_fragment_begin>
	#include <clearcoat_normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_physical_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 totalDiffuse = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse;
	vec3 totalSpecular = reflectedLight.directSpecular + reflectedLight.indirectSpecular;
	#include <transmission_fragment>
	vec3 outgoingLight = totalDiffuse + totalSpecular + totalEmissiveRadiance;
	#ifdef USE_SHEEN
		float sheenEnergyComp = 1.0 - 0.157 * max3( material.sheenColor );
		outgoingLight = outgoingLight * sheenEnergyComp + sheenSpecularDirect + sheenSpecularIndirect;
	#endif
	#ifdef USE_CLEARCOAT
		float dotNVcc = saturate( dot( geometryClearcoatNormal, geometryViewDir ) );
		vec3 Fcc = F_Schlick( material.clearcoatF0, material.clearcoatF90, dotNVcc );
		outgoingLight = outgoingLight * ( 1.0 - material.clearcoat * Fcc ) + ( clearcoatSpecularDirect + clearcoatSpecularIndirect ) * material.clearcoat;
	#endif
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Um=`#define TOON
varying vec3 vViewPosition;
#include <common>
#include <batching_pars_vertex>
#include <uv_pars_vertex>
#include <displacementmap_pars_vertex>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <normal_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <shadowmap_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <normal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <displacementmap_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	vViewPosition = - mvPosition.xyz;
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Im=`#define TOON
uniform vec3 diffuse;
uniform vec3 emissive;
uniform float opacity;
#include <common>
#include <packing>
#include <dithering_pars_fragment>
#include <color_pars_fragment>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <aomap_pars_fragment>
#include <lightmap_pars_fragment>
#include <emissivemap_pars_fragment>
#include <gradientmap_pars_fragment>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <normal_pars_fragment>
#include <lights_toon_pars_fragment>
#include <shadowmap_pars_fragment>
#include <bumpmap_pars_fragment>
#include <normalmap_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	ReflectedLight reflectedLight = ReflectedLight( vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ), vec3( 0.0 ) );
	vec3 totalEmissiveRadiance = emissive;
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <color_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	#include <normal_fragment_begin>
	#include <normal_fragment_maps>
	#include <emissivemap_fragment>
	#include <lights_toon_fragment>
	#include <lights_fragment_begin>
	#include <lights_fragment_maps>
	#include <lights_fragment_end>
	#include <aomap_fragment>
	vec3 outgoingLight = reflectedLight.directDiffuse + reflectedLight.indirectDiffuse + totalEmissiveRadiance;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
	#include <dithering_fragment>
}`,Fm=`uniform float size;
uniform float scale;
#include <common>
#include <color_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
#ifdef USE_POINTS_UV
	varying vec2 vUv;
	uniform mat3 uvTransform;
#endif
void main() {
	#ifdef USE_POINTS_UV
		vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	#endif
	#include <color_vertex>
	#include <morphinstance_vertex>
	#include <morphcolor_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <project_vertex>
	gl_PointSize = size;
	#ifdef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) gl_PointSize *= ( scale / - mvPosition.z );
	#endif
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <worldpos_vertex>
	#include <fog_vertex>
}`,Nm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <color_pars_fragment>
#include <map_particle_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_particle_fragment>
	#include <color_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
	#include <premultiplied_alpha_fragment>
}`,km=`#include <common>
#include <batching_pars_vertex>
#include <fog_pars_vertex>
#include <morphtarget_pars_vertex>
#include <skinning_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <shadowmap_pars_vertex>
void main() {
	#include <batching_vertex>
	#include <beginnormal_vertex>
	#include <morphinstance_vertex>
	#include <morphnormal_vertex>
	#include <skinbase_vertex>
	#include <skinnormal_vertex>
	#include <defaultnormal_vertex>
	#include <begin_vertex>
	#include <morphtarget_vertex>
	#include <skinning_vertex>
	#include <project_vertex>
	#include <logdepthbuf_vertex>
	#include <worldpos_vertex>
	#include <shadowmap_vertex>
	#include <fog_vertex>
}`,Om=`uniform vec3 color;
uniform float opacity;
#include <common>
#include <packing>
#include <fog_pars_fragment>
#include <bsdfs>
#include <lights_pars_begin>
#include <logdepthbuf_pars_fragment>
#include <shadowmap_pars_fragment>
#include <shadowmask_pars_fragment>
void main() {
	#include <logdepthbuf_fragment>
	gl_FragColor = vec4( color, opacity * ( 1.0 - getShadowMask() ) );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,Bm=`uniform float rotation;
uniform vec2 center;
#include <common>
#include <uv_pars_vertex>
#include <fog_pars_vertex>
#include <logdepthbuf_pars_vertex>
#include <clipping_planes_pars_vertex>
void main() {
	#include <uv_vertex>
	vec4 mvPosition = modelViewMatrix[ 3 ];
	vec2 scale = vec2( length( modelMatrix[ 0 ].xyz ), length( modelMatrix[ 1 ].xyz ) );
	#ifndef USE_SIZEATTENUATION
		bool isPerspective = isPerspectiveMatrix( projectionMatrix );
		if ( isPerspective ) scale *= - mvPosition.z;
	#endif
	vec2 alignedPosition = ( position.xy - ( center - vec2( 0.5 ) ) ) * scale;
	vec2 rotatedPosition;
	rotatedPosition.x = cos( rotation ) * alignedPosition.x - sin( rotation ) * alignedPosition.y;
	rotatedPosition.y = sin( rotation ) * alignedPosition.x + cos( rotation ) * alignedPosition.y;
	mvPosition.xy += rotatedPosition;
	gl_Position = projectionMatrix * mvPosition;
	#include <logdepthbuf_vertex>
	#include <clipping_planes_vertex>
	#include <fog_vertex>
}`,zm=`uniform vec3 diffuse;
uniform float opacity;
#include <common>
#include <uv_pars_fragment>
#include <map_pars_fragment>
#include <alphamap_pars_fragment>
#include <alphatest_pars_fragment>
#include <alphahash_pars_fragment>
#include <fog_pars_fragment>
#include <logdepthbuf_pars_fragment>
#include <clipping_planes_pars_fragment>
void main() {
	vec4 diffuseColor = vec4( diffuse, opacity );
	#include <clipping_planes_fragment>
	vec3 outgoingLight = vec3( 0.0 );
	#include <logdepthbuf_fragment>
	#include <map_fragment>
	#include <alphamap_fragment>
	#include <alphatest_fragment>
	#include <alphahash_fragment>
	outgoingLight = diffuseColor.rgb;
	#include <opaque_fragment>
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
	#include <fog_fragment>
}`,He={alphahash_fragment:lf,alphahash_pars_fragment:cf,alphamap_fragment:uf,alphamap_pars_fragment:hf,alphatest_fragment:df,alphatest_pars_fragment:ff,aomap_fragment:pf,aomap_pars_fragment:mf,batching_pars_vertex:gf,batching_vertex:_f,begin_vertex:vf,beginnormal_vertex:xf,bsdfs:yf,iridescence_fragment:Mf,bumpmap_pars_fragment:Sf,clipping_planes_fragment:bf,clipping_planes_pars_fragment:wf,clipping_planes_pars_vertex:Ef,clipping_planes_vertex:Af,color_fragment:Tf,color_pars_fragment:Rf,color_pars_vertex:Cf,color_vertex:Pf,common:Lf,cube_uv_reflection_fragment:Df,defaultnormal_vertex:Uf,displacementmap_pars_vertex:If,displacementmap_vertex:Ff,emissivemap_fragment:Nf,emissivemap_pars_fragment:kf,colorspace_fragment:Of,colorspace_pars_fragment:Bf,envmap_fragment:zf,envmap_common_pars_fragment:Gf,envmap_pars_fragment:Hf,envmap_pars_vertex:Vf,envmap_physical_pars_fragment:ep,envmap_vertex:Wf,fog_vertex:Xf,fog_pars_vertex:qf,fog_fragment:jf,fog_pars_fragment:$f,gradientmap_pars_fragment:Yf,lightmap_pars_fragment:Kf,lights_lambert_fragment:Zf,lights_lambert_pars_fragment:Jf,lights_pars_begin:Qf,lights_toon_fragment:tp,lights_toon_pars_fragment:np,lights_phong_fragment:ip,lights_phong_pars_fragment:rp,lights_physical_fragment:sp,lights_physical_pars_fragment:ap,lights_fragment_begin:op,lights_fragment_maps:lp,lights_fragment_end:cp,logdepthbuf_fragment:up,logdepthbuf_pars_fragment:hp,logdepthbuf_pars_vertex:dp,logdepthbuf_vertex:fp,map_fragment:pp,map_pars_fragment:mp,map_particle_fragment:gp,map_particle_pars_fragment:_p,metalnessmap_fragment:vp,metalnessmap_pars_fragment:xp,morphinstance_vertex:yp,morphcolor_vertex:Mp,morphnormal_vertex:Sp,morphtarget_pars_vertex:bp,morphtarget_vertex:wp,normal_fragment_begin:Ep,normal_fragment_maps:Ap,normal_pars_fragment:Tp,normal_pars_vertex:Rp,normal_vertex:Cp,normalmap_pars_fragment:Pp,clearcoat_normal_fragment_begin:Lp,clearcoat_normal_fragment_maps:Dp,clearcoat_pars_fragment:Up,iridescence_pars_fragment:Ip,opaque_fragment:Fp,packing:Np,premultiplied_alpha_fragment:kp,project_vertex:Op,dithering_fragment:Bp,dithering_pars_fragment:zp,roughnessmap_fragment:Gp,roughnessmap_pars_fragment:Hp,shadowmap_pars_fragment:Vp,shadowmap_pars_vertex:Wp,shadowmap_vertex:Xp,shadowmask_pars_fragment:qp,skinbase_vertex:jp,skinning_pars_vertex:$p,skinning_vertex:Yp,skinnormal_vertex:Kp,specularmap_fragment:Zp,specularmap_pars_fragment:Jp,tonemapping_fragment:Qp,tonemapping_pars_fragment:em,transmission_fragment:tm,transmission_pars_fragment:nm,uv_pars_fragment:im,uv_pars_vertex:rm,uv_vertex:sm,worldpos_vertex:am,background_vert:om,background_frag:lm,backgroundCube_vert:cm,backgroundCube_frag:um,cube_vert:hm,cube_frag:dm,depth_vert:fm,depth_frag:pm,distanceRGBA_vert:mm,distanceRGBA_frag:gm,equirect_vert:_m,equirect_frag:vm,linedashed_vert:xm,linedashed_frag:ym,meshbasic_vert:Mm,meshbasic_frag:Sm,meshlambert_vert:bm,meshlambert_frag:wm,meshmatcap_vert:Em,meshmatcap_frag:Am,meshnormal_vert:Tm,meshnormal_frag:Rm,meshphong_vert:Cm,meshphong_frag:Pm,meshphysical_vert:Lm,meshphysical_frag:Dm,meshtoon_vert:Um,meshtoon_frag:Im,points_vert:Fm,points_frag:Nm,shadow_vert:km,shadow_frag:Om,sprite_vert:Bm,sprite_frag:zm},ue={common:{diffuse:{value:new De(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ge}},envmap:{envMap:{value:null},envMapRotation:{value:new Ge},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ge}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ge}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ge},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ge},normalScale:{value:new We(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ge},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ge}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ge}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ge}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new De(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new De(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0},uvTransform:{value:new Ge}},sprite:{diffuse:{value:new De(16777215)},opacity:{value:1},center:{value:new We(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ge},alphaMap:{value:null},alphaMapTransform:{value:new Ge},alphaTest:{value:0}}},kn={basic:{uniforms:Xt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.fog]),vertexShader:He.meshbasic_vert,fragmentShader:He.meshbasic_frag},lambert:{uniforms:Xt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new De(0)}}]),vertexShader:He.meshlambert_vert,fragmentShader:He.meshlambert_frag},phong:{uniforms:Xt([ue.common,ue.specularmap,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,ue.lights,{emissive:{value:new De(0)},specular:{value:new De(1118481)},shininess:{value:30}}]),vertexShader:He.meshphong_vert,fragmentShader:He.meshphong_frag},standard:{uniforms:Xt([ue.common,ue.envmap,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.roughnessmap,ue.metalnessmap,ue.fog,ue.lights,{emissive:{value:new De(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag},toon:{uniforms:Xt([ue.common,ue.aomap,ue.lightmap,ue.emissivemap,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.gradientmap,ue.fog,ue.lights,{emissive:{value:new De(0)}}]),vertexShader:He.meshtoon_vert,fragmentShader:He.meshtoon_frag},matcap:{uniforms:Xt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,ue.fog,{matcap:{value:null}}]),vertexShader:He.meshmatcap_vert,fragmentShader:He.meshmatcap_frag},points:{uniforms:Xt([ue.points,ue.fog]),vertexShader:He.points_vert,fragmentShader:He.points_frag},dashed:{uniforms:Xt([ue.common,ue.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:He.linedashed_vert,fragmentShader:He.linedashed_frag},depth:{uniforms:Xt([ue.common,ue.displacementmap]),vertexShader:He.depth_vert,fragmentShader:He.depth_frag},normal:{uniforms:Xt([ue.common,ue.bumpmap,ue.normalmap,ue.displacementmap,{opacity:{value:1}}]),vertexShader:He.meshnormal_vert,fragmentShader:He.meshnormal_frag},sprite:{uniforms:Xt([ue.sprite,ue.fog]),vertexShader:He.sprite_vert,fragmentShader:He.sprite_frag},background:{uniforms:{uvTransform:{value:new Ge},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:He.background_vert,fragmentShader:He.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ge}},vertexShader:He.backgroundCube_vert,fragmentShader:He.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:He.cube_vert,fragmentShader:He.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:He.equirect_vert,fragmentShader:He.equirect_frag},distanceRGBA:{uniforms:Xt([ue.common,ue.displacementmap,{referencePosition:{value:new N},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:He.distanceRGBA_vert,fragmentShader:He.distanceRGBA_frag},shadow:{uniforms:Xt([ue.lights,ue.fog,{color:{value:new De(0)},opacity:{value:1}}]),vertexShader:He.shadow_vert,fragmentShader:He.shadow_frag}};kn.physical={uniforms:Xt([kn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ge},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ge},clearcoatNormalScale:{value:new We(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ge},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ge},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ge},sheen:{value:0},sheenColor:{value:new De(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ge},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ge},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ge},transmissionSamplerSize:{value:new We},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ge},attenuationDistance:{value:0},attenuationColor:{value:new De(0)},specularColor:{value:new De(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ge},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ge},anisotropyVector:{value:new We},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ge}}]),vertexShader:He.meshphysical_vert,fragmentShader:He.meshphysical_frag};const qs={r:0,b:0,g:0},Ci=new zn,Gm=new dt;function Hm(n,e,t,i,r,s,a){const o=new De(0);let l=s===!0?0:1,c,u,d=null,h=0,f=null;function m(M){let x=M.isScene===!0?M.background:null;return x&&x.isTexture&&(x=(M.backgroundBlurriness>0?t:e).get(x)),x}function _(M){let x=!1;const v=m(M);v===null?p(o,l):v&&v.isColor&&(p(v,1),x=!0);const L=n.xr.getEnvironmentBlendMode();L==="additive"?i.buffers.color.setClear(0,0,0,1,a):L==="alpha-blend"&&i.buffers.color.setClear(0,0,0,0,a),(n.autoClear||x)&&(i.buffers.depth.setTest(!0),i.buffers.depth.setMask(!0),i.buffers.color.setMask(!0),n.clear(n.autoClearColor,n.autoClearDepth,n.autoClearStencil))}function g(M,x){const v=m(x);v&&(v.isCubeTexture||v.mapping===306)?(u===void 0&&(u=new Je(new ji(1,1,1),new Zt({name:"BackgroundCubeMaterial",uniforms:Mr(kn.backgroundCube.uniforms),vertexShader:kn.backgroundCube.vertexShader,fragmentShader:kn.backgroundCube.fragmentShader,side:1,depthTest:!1,depthWrite:!1,fog:!1})),u.geometry.deleteAttribute("normal"),u.geometry.deleteAttribute("uv"),u.onBeforeRender=function(L,w,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(u.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),r.update(u)),Ci.copy(x.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),u.material.uniforms.envMap.value=v,u.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,u.material.uniforms.backgroundBlurriness.value=x.backgroundBlurriness,u.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,u.material.uniforms.backgroundRotation.value.setFromMatrix4(Gm.makeRotationFromEuler(Ci)),u.material.toneMapped=Qe.getTransfer(v.colorSpace)!==ht,(d!==v||h!==v.version||f!==n.toneMapping)&&(u.material.needsUpdate=!0,d=v,h=v.version,f=n.toneMapping),u.layers.enableAll(),M.unshift(u,u.geometry,u.material,0,0,null)):v&&v.isTexture&&(c===void 0&&(c=new Je(new Nt(2,2),new Zt({name:"BackgroundMaterial",uniforms:Mr(kn.background.uniforms),vertexShader:kn.background.vertexShader,fragmentShader:kn.background.fragmentShader,side:0,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),r.update(c)),c.material.uniforms.t2D.value=v,c.material.uniforms.backgroundIntensity.value=x.backgroundIntensity,c.material.toneMapped=Qe.getTransfer(v.colorSpace)!==ht,v.matrixAutoUpdate===!0&&v.updateMatrix(),c.material.uniforms.uvTransform.value.copy(v.matrix),(d!==v||h!==v.version||f!==n.toneMapping)&&(c.material.needsUpdate=!0,d=v,h=v.version,f=n.toneMapping),c.layers.enableAll(),M.unshift(c,c.geometry,c.material,0,0,null))}function p(M,x){M.getRGB(qs,Hu(n)),i.buffers.color.setClear(qs.r,qs.g,qs.b,x,a)}return{getClearColor:function(){return o},setClearColor:function(M,x=1){o.set(M),l=x,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(M){l=M,p(o,l)},render:_,addToRenderList:g}}function Vm(n,e){const t=n.getParameter(n.MAX_VERTEX_ATTRIBS),i={},r=h(null);let s=r,a=!1;function o(y,D,G,U,V){let Z=!1;const K=d(U,G,D);s!==K&&(s=K,c(s.object)),Z=f(y,U,G,V),Z&&m(y,U,G,V),V!==null&&e.update(V,n.ELEMENT_ARRAY_BUFFER),(Z||a)&&(a=!1,v(y,D,G,U),V!==null&&n.bindBuffer(n.ELEMENT_ARRAY_BUFFER,e.get(V).buffer))}function l(){return n.createVertexArray()}function c(y){return n.bindVertexArray(y)}function u(y){return n.deleteVertexArray(y)}function d(y,D,G){const U=G.wireframe===!0;let V=i[y.id];V===void 0&&(V={},i[y.id]=V);let Z=V[D.id];Z===void 0&&(Z={},V[D.id]=Z);let K=Z[U];return K===void 0&&(K=h(l()),Z[U]=K),K}function h(y){const D=[],G=[],U=[];for(let V=0;V<t;V++)D[V]=0,G[V]=0,U[V]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:D,enabledAttributes:G,attributeDivisors:U,object:y,attributes:{},index:null}}function f(y,D,G,U){const V=s.attributes,Z=D.attributes;let K=0;const ie=G.getAttributes();for(const $ in ie)if(ie[$].location>=0){const he=V[$];let xe=Z[$];if(xe===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(xe=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(xe=y.instanceColor)),he===void 0||he.attribute!==xe||xe&&he.data!==xe.data)return!0;K++}return s.attributesNum!==K||s.index!==U}function m(y,D,G,U){const V={},Z=D.attributes;let K=0;const ie=G.getAttributes();for(const $ in ie)if(ie[$].location>=0){let he=Z[$];he===void 0&&($==="instanceMatrix"&&y.instanceMatrix&&(he=y.instanceMatrix),$==="instanceColor"&&y.instanceColor&&(he=y.instanceColor));const xe={};xe.attribute=he,he&&he.data&&(xe.data=he.data),V[$]=xe,K++}s.attributes=V,s.attributesNum=K,s.index=U}function _(){const y=s.newAttributes;for(let D=0,G=y.length;D<G;D++)y[D]=0}function g(y){p(y,0)}function p(y,D){const G=s.newAttributes,U=s.enabledAttributes,V=s.attributeDivisors;G[y]=1,U[y]===0&&(n.enableVertexAttribArray(y),U[y]=1),V[y]!==D&&(n.vertexAttribDivisor(y,D),V[y]=D)}function M(){const y=s.newAttributes,D=s.enabledAttributes;for(let G=0,U=D.length;G<U;G++)D[G]!==y[G]&&(n.disableVertexAttribArray(G),D[G]=0)}function x(y,D,G,U,V,Z,K){K===!0?n.vertexAttribIPointer(y,D,G,V,Z):n.vertexAttribPointer(y,D,G,U,V,Z)}function v(y,D,G,U){_();const V=U.attributes,Z=G.getAttributes(),K=D.defaultAttributeValues;for(const ie in Z){const $=Z[ie];if($.location>=0){let le=V[ie];if(le===void 0&&(ie==="instanceMatrix"&&y.instanceMatrix&&(le=y.instanceMatrix),ie==="instanceColor"&&y.instanceColor&&(le=y.instanceColor)),le!==void 0){const he=le.normalized,xe=le.itemSize,Be=e.get(le);if(Be===void 0)continue;const Ke=Be.buffer,j=Be.type,ne=Be.bytesPerElement,pe=j===n.INT||j===n.UNSIGNED_INT||le.gpuType===1013;if(le.isInterleavedBufferAttribute){const ae=le.data,Ce=ae.stride,Ie=le.offset;if(ae.isInstancedInterleavedBuffer){for(let ke=0;ke<$.locationSize;ke++)p($.location+ke,ae.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=ae.meshPerAttribute*ae.count)}else for(let ke=0;ke<$.locationSize;ke++)g($.location+ke);n.bindBuffer(n.ARRAY_BUFFER,Ke);for(let ke=0;ke<$.locationSize;ke++)x($.location+ke,xe/$.locationSize,j,he,Ce*ne,(Ie+xe/$.locationSize*ke)*ne,pe)}else{if(le.isInstancedBufferAttribute){for(let ae=0;ae<$.locationSize;ae++)p($.location+ae,le.meshPerAttribute);y.isInstancedMesh!==!0&&U._maxInstanceCount===void 0&&(U._maxInstanceCount=le.meshPerAttribute*le.count)}else for(let ae=0;ae<$.locationSize;ae++)g($.location+ae);n.bindBuffer(n.ARRAY_BUFFER,Ke);for(let ae=0;ae<$.locationSize;ae++)x($.location+ae,xe/$.locationSize,j,he,xe*ne,xe/$.locationSize*ae*ne,pe)}}else if(K!==void 0){const he=K[ie];if(he!==void 0)switch(he.length){case 2:n.vertexAttrib2fv($.location,he);break;case 3:n.vertexAttrib3fv($.location,he);break;case 4:n.vertexAttrib4fv($.location,he);break;default:n.vertexAttrib1fv($.location,he)}}}}M()}function L(){P();for(const y in i){const D=i[y];for(const G in D){const U=D[G];for(const V in U)u(U[V].object),delete U[V];delete D[G]}delete i[y]}}function w(y){if(i[y.id]===void 0)return;const D=i[y.id];for(const G in D){const U=D[G];for(const V in U)u(U[V].object),delete U[V];delete D[G]}delete i[y.id]}function A(y){for(const D in i){const G=i[D];if(G[y.id]===void 0)continue;const U=G[y.id];for(const V in U)u(U[V].object),delete U[V];delete G[y.id]}}function P(){b(),a=!0,s!==r&&(s=r,c(s.object))}function b(){r.geometry=null,r.program=null,r.wireframe=!1}return{setup:o,reset:P,resetDefaultState:b,dispose:L,releaseStatesOfGeometry:w,releaseStatesOfProgram:A,initAttributes:_,enableAttribute:g,disableUnusedAttributes:M}}function Wm(n,e,t){let i;function r(c){i=c}function s(c,u){n.drawArrays(i,c,u),t.update(u,i,1)}function a(c,u,d){d!==0&&(n.drawArraysInstanced(i,c,u,d),t.update(u,i,d))}function o(c,u,d){if(d===0)return;e.get("WEBGL_multi_draw").multiDrawArraysWEBGL(i,c,0,u,0,d);let f=0;for(let m=0;m<d;m++)f+=u[m];t.update(f,i,1)}function l(c,u,d,h){if(d===0)return;const f=e.get("WEBGL_multi_draw");if(f===null)for(let m=0;m<c.length;m++)a(c[m],u[m],h[m]);else{f.multiDrawArraysInstancedWEBGL(i,c,0,u,0,h,0,d);let m=0;for(let _=0;_<d;_++)m+=u[_]*h[_];t.update(m,i,1)}}this.setMode=r,this.render=s,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Xm(n,e,t,i){let r;function s(){if(r!==void 0)return r;if(e.has("EXT_texture_filter_anisotropic")===!0){const A=e.get("EXT_texture_filter_anisotropic");r=n.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else r=0;return r}function a(A){return!(A!==1023&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){const P=A===1016&&(e.has("EXT_color_buffer_half_float")||e.has("EXT_color_buffer_float"));return!(A!==1009&&i.convert(A)!==n.getParameter(n.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==1015&&!P)}function l(A){if(A==="highp"){if(n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.HIGH_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&n.getShaderPrecisionFormat(n.VERTEX_SHADER,n.MEDIUM_FLOAT).precision>0&&n.getShaderPrecisionFormat(n.FRAGMENT_SHADER,n.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=t.precision!==void 0?t.precision:"highp";const u=l(c);u!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",u,"instead."),c=u);const d=t.logarithmicDepthBuffer===!0,h=t.reverseDepthBuffer===!0&&e.has("EXT_clip_control"),f=n.getParameter(n.MAX_TEXTURE_IMAGE_UNITS),m=n.getParameter(n.MAX_VERTEX_TEXTURE_IMAGE_UNITS),_=n.getParameter(n.MAX_TEXTURE_SIZE),g=n.getParameter(n.MAX_CUBE_MAP_TEXTURE_SIZE),p=n.getParameter(n.MAX_VERTEX_ATTRIBS),M=n.getParameter(n.MAX_VERTEX_UNIFORM_VECTORS),x=n.getParameter(n.MAX_VARYING_VECTORS),v=n.getParameter(n.MAX_FRAGMENT_UNIFORM_VECTORS),L=m>0,w=n.getParameter(n.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:s,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:d,reverseDepthBuffer:h,maxTextures:f,maxVertexTextures:m,maxTextureSize:_,maxCubemapSize:g,maxAttributes:p,maxVertexUniforms:M,maxVaryings:x,maxFragmentUniforms:v,vertexTextures:L,maxSamples:w}}function qm(n){const e=this;let t=null,i=0,r=!1,s=!1;const a=new Ii,o=new Ge,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(d,h){const f=d.length!==0||h||i!==0||r;return r=h,i=d.length,f},this.beginShadows=function(){s=!0,u(null)},this.endShadows=function(){s=!1},this.setGlobalState=function(d,h){t=u(d,h,0)},this.setState=function(d,h,f){const m=d.clippingPlanes,_=d.clipIntersection,g=d.clipShadows,p=n.get(d);if(!r||m===null||m.length===0||s&&!g)s?u(null):c();else{const M=s?0:i,x=M*4;let v=p.clippingState||null;l.value=v,v=u(m,h,x,f);for(let L=0;L!==x;++L)v[L]=t[L];p.clippingState=v,this.numIntersection=_?this.numPlanes:0,this.numPlanes+=M}};function c(){l.value!==t&&(l.value=t,l.needsUpdate=i>0),e.numPlanes=i,e.numIntersection=0}function u(d,h,f,m){const _=d!==null?d.length:0;let g=null;if(_!==0){if(g=l.value,m!==!0||g===null){const p=f+_*4,M=h.matrixWorldInverse;o.getNormalMatrix(M),(g===null||g.length<p)&&(g=new Float32Array(p));for(let x=0,v=f;x!==_;++x,v+=4)a.copy(d[x]).applyMatrix4(M,o),a.normal.toArray(g,v),g[v+3]=a.constant}l.value=g,l.needsUpdate=!0}return e.numPlanes=_,e.numIntersection=0,g}}function jm(n){let e=new WeakMap;function t(a,o){return o===303?a.mapping=301:o===304&&(a.mapping=302),a}function i(a){if(a&&a.isTexture){const o=a.mapping;if(o===303||o===304)if(e.has(a)){const l=e.get(a).texture;return t(l,a.mapping)}else{const l=a.image;if(l&&l.height>0){const c=new rf(l.height);return c.fromEquirectangularTexture(n,a),e.set(a,c),a.addEventListener("dispose",r),t(c.texture,a.mapping)}else return null}}return a}function r(a){const o=a.target;o.removeEventListener("dispose",r);const l=e.get(o);l!==void 0&&(e.delete(o),l.dispose())}function s(){e=new WeakMap}return{get:i,dispose:s}}class Xu extends Qo{constructor(e=-1,t=1,i=1,r=-1,s=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=e,this.right=t,this.top=i,this.bottom=r,this.near=s,this.far=a,this.updateProjectionMatrix()}copy(e,t){return super.copy(e,t),this.left=e.left,this.right=e.right,this.top=e.top,this.bottom=e.bottom,this.near=e.near,this.far=e.far,this.zoom=e.zoom,this.view=e.view===null?null:Object.assign({},e.view),this}setViewOffset(e,t,i,r,s,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=e,this.view.fullHeight=t,this.view.offsetX=i,this.view.offsetY=r,this.view.width=s,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){const e=(this.right-this.left)/(2*this.zoom),t=(this.top-this.bottom)/(2*this.zoom),i=(this.right+this.left)/2,r=(this.top+this.bottom)/2;let s=i-e,a=i+e,o=r+t,l=r-t;if(this.view!==null&&this.view.enabled){const c=(this.right-this.left)/this.view.fullWidth/this.zoom,u=(this.top-this.bottom)/this.view.fullHeight/this.zoom;s+=c*this.view.offsetX,a=s+c*this.view.width,o-=u*this.view.offsetY,l=o-u*this.view.height}this.projectionMatrix.makeOrthographic(s,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(e){const t=super.toJSON(e);return t.object.zoom=this.zoom,t.object.left=this.left,t.object.right=this.right,t.object.top=this.top,t.object.bottom=this.bottom,t.object.near=this.near,t.object.far=this.far,this.view!==null&&(t.object.view=Object.assign({},this.view)),t}}const pr=4,ic=[.125,.215,.35,.446,.526,.582],ki=20,ro=new Xu,rc=new De;let so=null,ao=0,oo=0,lo=!1;const Fi=(1+Math.sqrt(5))/2,or=1/Fi,sc=[new N(-Fi,or,0),new N(Fi,or,0),new N(-or,0,Fi),new N(or,0,Fi),new N(0,Fi,-or),new N(0,Fi,or),new N(-1,1,-1),new N(1,1,-1),new N(-1,1,1),new N(1,1,1)];class ac{constructor(e){this._renderer=e,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(e,t=0,i=.1,r=100){so=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);const s=this._allocateTargets();return s.depthBuffer=!0,this._sceneToCubeUV(e,i,r,s),t>0&&this._blur(s,0,0,t),this._applyPMREM(s),this._cleanup(s),s}fromEquirectangular(e,t=null){return this._fromTexture(e,t)}fromCubemap(e,t=null){return this._fromTexture(e,t)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=cc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=lc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(e){this._lodMax=Math.floor(Math.log2(e)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let e=0;e<this._lodPlanes.length;e++)this._lodPlanes[e].dispose()}_cleanup(e){this._renderer.setRenderTarget(so,ao,oo),this._renderer.xr.enabled=lo,e.scissorTest=!1,js(e,0,0,e.width,e.height)}_fromTexture(e,t){e.mapping===301||e.mapping===302?this._setSize(e.image.length===0?16:e.image[0].width||e.image[0].image.width):this._setSize(e.image.width/4),so=this._renderer.getRenderTarget(),ao=this._renderer.getActiveCubeFace(),oo=this._renderer.getActiveMipmapLevel(),lo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;const i=t||this._allocateTargets();return this._textureToCubeUV(e,i),this._applyPMREM(i),this._cleanup(i),i}_allocateTargets(){const e=3*Math.max(this._cubeSize,112),t=4*this._cubeSize,i={magFilter:1006,minFilter:1006,generateMipmaps:!1,type:1016,format:1023,colorSpace:Tr,depthBuffer:!1},r=oc(e,t,i);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==e||this._pingPongRenderTarget.height!==t){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=oc(e,t,i);const{_lodMax:s}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=$m(s)),this._blurMaterial=Ym(s,e,t)}return r}_compileMaterial(e){const t=new Je(this._lodPlanes[0],e);this._renderer.compile(t,ro)}_sceneToCubeUV(e,t,i,r){const o=new vn(90,1,t,i),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],u=this._renderer,d=u.autoClear,h=u.toneMapping;u.getClearColor(rc),u.toneMapping=0,u.autoClear=!1;const f=new In({name:"PMREM.Background",side:1,depthWrite:!1,depthTest:!1}),m=new Je(new ji,f);let _=!1;const g=e.background;g?g.isColor&&(f.color.copy(g),e.background=null,_=!0):(f.color.copy(rc),_=!0);for(let p=0;p<6;p++){const M=p%3;M===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):M===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));const x=this._cubeSize;js(r,M*x,p>2?x:0,x,x),u.setRenderTarget(r),_&&u.render(m,o),u.render(e,o)}m.geometry.dispose(),m.material.dispose(),u.toneMapping=h,u.autoClear=d,e.background=g}_textureToCubeUV(e,t){const i=this._renderer,r=e.mapping===301||e.mapping===302;r?(this._cubemapMaterial===null&&(this._cubemapMaterial=cc()),this._cubemapMaterial.uniforms.flipEnvMap.value=e.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=lc());const s=r?this._cubemapMaterial:this._equirectMaterial,a=new Je(this._lodPlanes[0],s),o=s.uniforms;o.envMap.value=e;const l=this._cubeSize;js(t,0,0,3*l,2*l),i.setRenderTarget(t),i.render(a,ro)}_applyPMREM(e){const t=this._renderer,i=t.autoClear;t.autoClear=!1;const r=this._lodPlanes.length;for(let s=1;s<r;s++){const a=Math.sqrt(this._sigmas[s]*this._sigmas[s]-this._sigmas[s-1]*this._sigmas[s-1]),o=sc[(r-s-1)%sc.length];this._blur(e,s-1,s,a,o)}t.autoClear=i}_blur(e,t,i,r,s){const a=this._pingPongRenderTarget;this._halfBlur(e,a,t,i,r,"latitudinal",s),this._halfBlur(a,e,i,i,r,"longitudinal",s)}_halfBlur(e,t,i,r,s,a,o){const l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");const u=3,d=new Je(this._lodPlanes[r],c),h=c.uniforms,f=this._sizeLods[i]-1,m=isFinite(s)?Math.PI/(2*f):2*Math.PI/(2*ki-1),_=s/m,g=isFinite(s)?1+Math.floor(u*_):ki;g>ki&&console.warn(`sigmaRadians, ${s}, is too large and will clip, as it requested ${g} samples when the maximum is set to ${ki}`);const p=[];let M=0;for(let A=0;A<ki;++A){const P=A/_,b=Math.exp(-P*P/2);p.push(b),A===0?M+=b:A<g&&(M+=2*b)}for(let A=0;A<p.length;A++)p[A]=p[A]/M;h.envMap.value=e.texture,h.samples.value=g,h.weights.value=p,h.latitudinal.value=a==="latitudinal",o&&(h.poleAxis.value=o);const{_lodMax:x}=this;h.dTheta.value=m,h.mipInt.value=x-i;const v=this._sizeLods[r],L=3*v*(r>x-pr?r-x+pr:0),w=4*(this._cubeSize-v);js(t,L,w,3*v,2*v),l.setRenderTarget(t),l.render(d,ro)}}function $m(n){const e=[],t=[],i=[];let r=n;const s=n-pr+1+ic.length;for(let a=0;a<s;a++){const o=Math.pow(2,r);t.push(o);let l=1/o;a>n-pr?l=ic[a-n+pr-1]:a===0&&(l=0),i.push(l);const c=1/(o-2),u=-c,d=1+c,h=[u,u,d,u,d,d,u,u,d,d,u,d],f=6,m=6,_=3,g=2,p=1,M=new Float32Array(_*m*f),x=new Float32Array(g*m*f),v=new Float32Array(p*m*f);for(let w=0;w<f;w++){const A=w%3*2/3-1,P=w>2?0:-1,b=[A,P,0,A+2/3,P,0,A+2/3,P+1,0,A,P,0,A+2/3,P+1,0,A,P+1,0];M.set(b,_*m*w),x.set(h,g*m*w);const y=[w,w,w,w,w,w];v.set(y,p*m*w)}const L=new Vt;L.setAttribute("position",new Ft(M,_)),L.setAttribute("uv",new Ft(x,g)),L.setAttribute("faceIndex",new Ft(v,p)),e.push(L),r>pr&&r--}return{lodPlanes:e,sizeLods:t,sigmas:i}}function oc(n,e,t){const i=new ni(n,e,t);return i.texture.mapping=306,i.texture.name="PMREM.cubeUv",i.scissorTest=!0,i}function js(n,e,t,i,r){n.viewport.set(e,t,i,r),n.scissor.set(e,t,i,r)}function Ym(n,e,t){const i=new Float32Array(ki),r=new N(0,1,0);return new Zt({name:"SphericalGaussianBlur",defines:{n:ki,CUBEUV_TEXEL_WIDTH:1/e,CUBEUV_TEXEL_HEIGHT:1/t,CUBEUV_MAX_MIP:`${n}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:i},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:r}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;
			uniform int samples;
			uniform float weights[ n ];
			uniform bool latitudinal;
			uniform float dTheta;
			uniform float mipInt;
			uniform vec3 poleAxis;

			#define ENVMAP_TYPE_CUBE_UV
			#include <cube_uv_reflection_fragment>

			vec3 getSample( float theta, vec3 axis ) {

				float cosTheta = cos( theta );
				// Rodrigues' axis-angle rotation
				vec3 sampleDirection = vOutputDirection * cosTheta
					+ cross( axis, vOutputDirection ) * sin( theta )
					+ axis * dot( axis, vOutputDirection ) * ( 1.0 - cosTheta );

				return bilinearCubeUV( envMap, sampleDirection, mipInt );

			}

			void main() {

				vec3 axis = latitudinal ? poleAxis : cross( poleAxis, vOutputDirection );

				if ( all( equal( axis, vec3( 0.0 ) ) ) ) {

					axis = vec3( vOutputDirection.z, 0.0, - vOutputDirection.x );

				}

				axis = normalize( axis );

				gl_FragColor = vec4( 0.0, 0.0, 0.0, 1.0 );
				gl_FragColor.rgb += weights[ 0 ] * getSample( 0.0, axis );

				for ( int i = 1; i < n; i++ ) {

					if ( i >= samples ) {

						break;

					}

					float theta = dTheta * float( i );
					gl_FragColor.rgb += weights[ i ] * getSample( -1.0 * theta, axis );
					gl_FragColor.rgb += weights[ i ] * getSample( theta, axis );

				}

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function lc(){return new Zt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			varying vec3 vOutputDirection;

			uniform sampler2D envMap;

			#include <common>

			void main() {

				vec3 outputDirection = normalize( vOutputDirection );
				vec2 uv = equirectUv( outputDirection );

				gl_FragColor = vec4( texture2D ( envMap, uv ).rgb, 1.0 );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function cc(){return new Zt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:tl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:0,depthTest:!1,depthWrite:!1})}function tl(){return`

		precision mediump float;
		precision mediump int;

		attribute float faceIndex;

		varying vec3 vOutputDirection;

		// RH coordinate system; PMREM face-indexing convention
		vec3 getDirection( vec2 uv, float face ) {

			uv = 2.0 * uv - 1.0;

			vec3 direction = vec3( uv, 1.0 );

			if ( face == 0.0 ) {

				direction = direction.zyx; // ( 1, v, u ) pos x

			} else if ( face == 1.0 ) {

				direction = direction.xzy;
				direction.xz *= -1.0; // ( -u, 1, -v ) pos y

			} else if ( face == 2.0 ) {

				direction.x *= -1.0; // ( -u, v, 1 ) pos z

			} else if ( face == 3.0 ) {

				direction = direction.zyx;
				direction.xz *= -1.0; // ( -1, v, -u ) neg x

			} else if ( face == 4.0 ) {

				direction = direction.xzy;
				direction.xy *= -1.0; // ( -u, -1, v ) neg y

			} else if ( face == 5.0 ) {

				direction.z *= -1.0; // ( u, v, -1 ) neg z

			}

			return direction;

		}

		void main() {

			vOutputDirection = getDirection( uv, faceIndex );
			gl_Position = vec4( position, 1.0 );

		}
	`}function Km(n){let e=new WeakMap,t=null;function i(o){if(o&&o.isTexture){const l=o.mapping,c=l===303||l===304,u=l===301||l===302;if(c||u){let d=e.get(o);const h=d!==void 0?d.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==h)return t===null&&(t=new ac(n)),d=c?t.fromEquirectangular(o,d):t.fromCubemap(o,d),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),d.texture;if(d!==void 0)return d.texture;{const f=o.image;return c&&f&&f.height>0||u&&f&&r(f)?(t===null&&(t=new ac(n)),d=c?t.fromEquirectangular(o):t.fromCubemap(o),d.texture.pmremVersion=o.pmremVersion,e.set(o,d),o.addEventListener("dispose",s),d.texture):null}}}return o}function r(o){let l=0;const c=6;for(let u=0;u<c;u++)o[u]!==void 0&&l++;return l===c}function s(o){const l=o.target;l.removeEventListener("dispose",s);const c=e.get(l);c!==void 0&&(e.delete(l),c.dispose())}function a(){e=new WeakMap,t!==null&&(t.dispose(),t=null)}return{get:i,dispose:a}}function Zm(n){const e={};function t(i){if(e[i]!==void 0)return e[i];let r;switch(i){case"WEBGL_depth_texture":r=n.getExtension("WEBGL_depth_texture")||n.getExtension("MOZ_WEBGL_depth_texture")||n.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":r=n.getExtension("EXT_texture_filter_anisotropic")||n.getExtension("MOZ_EXT_texture_filter_anisotropic")||n.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":r=n.getExtension("WEBGL_compressed_texture_s3tc")||n.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":r=n.getExtension("WEBGL_compressed_texture_pvrtc")||n.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:r=n.getExtension(i)}return e[i]=r,r}return{has:function(i){return t(i)!==null},init:function(){t("EXT_color_buffer_float"),t("WEBGL_clip_cull_distance"),t("OES_texture_float_linear"),t("EXT_color_buffer_half_float"),t("WEBGL_multisampled_render_to_texture"),t("WEBGL_render_shared_exponent")},get:function(i){const r=t(i);return r===null&&$r("THREE.WebGLRenderer: "+i+" extension not supported."),r}}}function Jm(n,e,t,i){const r={},s=new WeakMap;function a(d){const h=d.target;h.index!==null&&e.remove(h.index);for(const m in h.attributes)e.remove(h.attributes[m]);for(const m in h.morphAttributes){const _=h.morphAttributes[m];for(let g=0,p=_.length;g<p;g++)e.remove(_[g])}h.removeEventListener("dispose",a),delete r[h.id];const f=s.get(h);f&&(e.remove(f),s.delete(h)),i.releaseStatesOfGeometry(h),h.isInstancedBufferGeometry===!0&&delete h._maxInstanceCount,t.memory.geometries--}function o(d,h){return r[h.id]===!0||(h.addEventListener("dispose",a),r[h.id]=!0,t.memory.geometries++),h}function l(d){const h=d.attributes;for(const m in h)e.update(h[m],n.ARRAY_BUFFER);const f=d.morphAttributes;for(const m in f){const _=f[m];for(let g=0,p=_.length;g<p;g++)e.update(_[g],n.ARRAY_BUFFER)}}function c(d){const h=[],f=d.index,m=d.attributes.position;let _=0;if(f!==null){const M=f.array;_=f.version;for(let x=0,v=M.length;x<v;x+=3){const L=M[x+0],w=M[x+1],A=M[x+2];h.push(L,w,w,A,A,L)}}else if(m!==void 0){const M=m.array;_=m.version;for(let x=0,v=M.length/3-1;x<v;x+=3){const L=x+0,w=x+1,A=x+2;h.push(L,w,w,A,A,L)}}else return;const g=new(Nu(h)?Gu:zu)(h,1);g.version=_;const p=s.get(d);p&&e.remove(p),s.set(d,g)}function u(d){const h=s.get(d);if(h){const f=d.index;f!==null&&h.version<f.version&&c(d)}else c(d);return s.get(d)}return{get:o,update:l,getWireframeAttribute:u}}function Qm(n,e,t){let i;function r(h){i=h}let s,a;function o(h){s=h.type,a=h.bytesPerElement}function l(h,f){n.drawElements(i,f,s,h*a),t.update(f,i,1)}function c(h,f,m){m!==0&&(n.drawElementsInstanced(i,f,s,h*a,m),t.update(f,i,m))}function u(h,f,m){if(m===0)return;e.get("WEBGL_multi_draw").multiDrawElementsWEBGL(i,f,0,s,h,0,m);let g=0;for(let p=0;p<m;p++)g+=f[p];t.update(g,i,1)}function d(h,f,m,_){if(m===0)return;const g=e.get("WEBGL_multi_draw");if(g===null)for(let p=0;p<h.length;p++)c(h[p]/a,f[p],_[p]);else{g.multiDrawElementsInstancedWEBGL(i,f,0,s,h,0,_,0,m);let p=0;for(let M=0;M<m;M++)p+=f[M]*_[M];t.update(p,i,1)}}this.setMode=r,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=u,this.renderMultiDrawInstances=d}function eg(n){const e={geometries:0,textures:0},t={frame:0,calls:0,triangles:0,points:0,lines:0};function i(s,a,o){switch(t.calls++,a){case n.TRIANGLES:t.triangles+=o*(s/3);break;case n.LINES:t.lines+=o*(s/2);break;case n.LINE_STRIP:t.lines+=o*(s-1);break;case n.LINE_LOOP:t.lines+=o*s;break;case n.POINTS:t.points+=o*s;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function r(){t.calls=0,t.triangles=0,t.points=0,t.lines=0}return{memory:e,render:t,programs:null,autoReset:!0,reset:r,update:i}}function tg(n,e,t){const i=new WeakMap,r=new ot;function s(a,o,l){const c=a.morphTargetInfluences,u=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,d=u!==void 0?u.length:0;let h=i.get(o);if(h===void 0||h.count!==d){let b=function(){A.dispose(),i.delete(o),o.removeEventListener("dispose",b)};h!==void 0&&h.texture.dispose();const f=o.morphAttributes.position!==void 0,m=o.morphAttributes.normal!==void 0,_=o.morphAttributes.color!==void 0,g=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],M=o.morphAttributes.color||[];let x=0;f===!0&&(x=1),m===!0&&(x=2),_===!0&&(x=3);let v=o.attributes.position.count*x,L=1;v>e.maxTextureSize&&(L=Math.ceil(v/e.maxTextureSize),v=e.maxTextureSize);const w=new Float32Array(v*L*4*d),A=new Ou(w,v,L,d);A.type=1015,A.needsUpdate=!0;const P=x*4;for(let y=0;y<d;y++){const D=g[y],G=p[y],U=M[y],V=v*L*4*y;for(let Z=0;Z<D.count;Z++){const K=Z*P;f===!0&&(r.fromBufferAttribute(D,Z),w[V+K+0]=r.x,w[V+K+1]=r.y,w[V+K+2]=r.z,w[V+K+3]=0),m===!0&&(r.fromBufferAttribute(G,Z),w[V+K+4]=r.x,w[V+K+5]=r.y,w[V+K+6]=r.z,w[V+K+7]=0),_===!0&&(r.fromBufferAttribute(U,Z),w[V+K+8]=r.x,w[V+K+9]=r.y,w[V+K+10]=r.z,w[V+K+11]=U.itemSize===4?r.w:1)}}h={count:d,texture:A,size:new We(v,L)},i.set(o,h),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(n,"morphTexture",a.morphTexture,t);else{let f=0;for(let _=0;_<c.length;_++)f+=c[_];const m=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(n,"morphTargetBaseInfluence",m),l.getUniforms().setValue(n,"morphTargetInfluences",c)}l.getUniforms().setValue(n,"morphTargetsTexture",h.texture,t),l.getUniforms().setValue(n,"morphTargetsTextureSize",h.size)}return{update:s}}function ng(n,e,t,i){let r=new WeakMap;function s(l){const c=i.render.frame,u=l.geometry,d=e.get(l,u);if(r.get(d)!==c&&(e.update(d),r.set(d,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),r.get(l)!==c&&(t.update(l.instanceMatrix,n.ARRAY_BUFFER),l.instanceColor!==null&&t.update(l.instanceColor,n.ARRAY_BUFFER),r.set(l,c))),l.isSkinnedMesh){const h=l.skeleton;r.get(h)!==c&&(h.update(),r.set(h,c))}return d}function a(){r=new WeakMap}function o(l){const c=l.target;c.removeEventListener("dispose",o),t.remove(c.instanceMatrix),c.instanceColor!==null&&t.remove(c.instanceColor)}return{update:s,dispose:a}}class qu extends Tt{constructor(e,t,i,r,s,a,o,l,c,u=1026){if(u!==1026&&u!==1027)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");i===void 0&&u===1026&&(i=1014),i===void 0&&u===1027&&(i=1020),super(null,r,s,a,o,l,u,i,c),this.isDepthTexture=!0,this.image={width:e,height:t},this.magFilter=o!==void 0?o:1003,this.minFilter=l!==void 0?l:1003,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(e){return super.copy(e),this.compareFunction=e.compareFunction,this}toJSON(e){const t=super.toJSON(e);return this.compareFunction!==null&&(t.compareFunction=this.compareFunction),t}}const ju=new Tt,uc=new qu(1,1),$u=new Ou,Yu=new Gd,Ku=new Vu,hc=[],dc=[],fc=new Float32Array(16),pc=new Float32Array(9),mc=new Float32Array(4);function Dr(n,e,t){const i=n[0];if(i<=0||i>0)return n;const r=e*t;let s=hc[r];if(s===void 0&&(s=new Float32Array(r),hc[r]=s),e!==0){i.toArray(s,0);for(let a=1,o=0;a!==e;++a)o+=t,n[a].toArray(s,o)}return s}function Rt(n,e){if(n.length!==e.length)return!1;for(let t=0,i=n.length;t<i;t++)if(n[t]!==e[t])return!1;return!0}function Ct(n,e){for(let t=0,i=e.length;t<i;t++)n[t]=e[t]}function Ea(n,e){let t=dc[e];t===void 0&&(t=new Int32Array(e),dc[e]=t);for(let i=0;i!==e;++i)t[i]=n.allocateTextureUnit();return t}function ig(n,e){const t=this.cache;t[0]!==e&&(n.uniform1f(this.addr,e),t[0]=e)}function rg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2f(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2fv(this.addr,e),Ct(t,e)}}function sg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3f(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else if(e.r!==void 0)(t[0]!==e.r||t[1]!==e.g||t[2]!==e.b)&&(n.uniform3f(this.addr,e.r,e.g,e.b),t[0]=e.r,t[1]=e.g,t[2]=e.b);else{if(Rt(t,e))return;n.uniform3fv(this.addr,e),Ct(t,e)}}function ag(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4f(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4fv(this.addr,e),Ct(t,e)}}function og(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix2fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,i))return;mc.set(i),n.uniformMatrix2fv(this.addr,!1,mc),Ct(t,i)}}function lg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix3fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,i))return;pc.set(i),n.uniformMatrix3fv(this.addr,!1,pc),Ct(t,i)}}function cg(n,e){const t=this.cache,i=e.elements;if(i===void 0){if(Rt(t,e))return;n.uniformMatrix4fv(this.addr,!1,e),Ct(t,e)}else{if(Rt(t,i))return;fc.set(i),n.uniformMatrix4fv(this.addr,!1,fc),Ct(t,i)}}function ug(n,e){const t=this.cache;t[0]!==e&&(n.uniform1i(this.addr,e),t[0]=e)}function hg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2i(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2iv(this.addr,e),Ct(t,e)}}function dg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3i(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;n.uniform3iv(this.addr,e),Ct(t,e)}}function fg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4i(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4iv(this.addr,e),Ct(t,e)}}function pg(n,e){const t=this.cache;t[0]!==e&&(n.uniform1ui(this.addr,e),t[0]=e)}function mg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y)&&(n.uniform2ui(this.addr,e.x,e.y),t[0]=e.x,t[1]=e.y);else{if(Rt(t,e))return;n.uniform2uiv(this.addr,e),Ct(t,e)}}function gg(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z)&&(n.uniform3ui(this.addr,e.x,e.y,e.z),t[0]=e.x,t[1]=e.y,t[2]=e.z);else{if(Rt(t,e))return;n.uniform3uiv(this.addr,e),Ct(t,e)}}function _g(n,e){const t=this.cache;if(e.x!==void 0)(t[0]!==e.x||t[1]!==e.y||t[2]!==e.z||t[3]!==e.w)&&(n.uniform4ui(this.addr,e.x,e.y,e.z,e.w),t[0]=e.x,t[1]=e.y,t[2]=e.z,t[3]=e.w);else{if(Rt(t,e))return;n.uniform4uiv(this.addr,e),Ct(t,e)}}function vg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r);let s;this.type===n.SAMPLER_2D_SHADOW?(uc.compareFunction=515,s=uc):s=ju,t.setTexture2D(e||s,r)}function xg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture3D(e||Yu,r)}function yg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTextureCube(e||Ku,r)}function Mg(n,e,t){const i=this.cache,r=t.allocateTextureUnit();i[0]!==r&&(n.uniform1i(this.addr,r),i[0]=r),t.setTexture2DArray(e||$u,r)}function Sg(n){switch(n){case 5126:return ig;case 35664:return rg;case 35665:return sg;case 35666:return ag;case 35674:return og;case 35675:return lg;case 35676:return cg;case 5124:case 35670:return ug;case 35667:case 35671:return hg;case 35668:case 35672:return dg;case 35669:case 35673:return fg;case 5125:return pg;case 36294:return mg;case 36295:return gg;case 36296:return _g;case 35678:case 36198:case 36298:case 36306:case 35682:return vg;case 35679:case 36299:case 36307:return xg;case 35680:case 36300:case 36308:case 36293:return yg;case 36289:case 36303:case 36311:case 36292:return Mg}}function bg(n,e){n.uniform1fv(this.addr,e)}function wg(n,e){const t=Dr(e,this.size,2);n.uniform2fv(this.addr,t)}function Eg(n,e){const t=Dr(e,this.size,3);n.uniform3fv(this.addr,t)}function Ag(n,e){const t=Dr(e,this.size,4);n.uniform4fv(this.addr,t)}function Tg(n,e){const t=Dr(e,this.size,4);n.uniformMatrix2fv(this.addr,!1,t)}function Rg(n,e){const t=Dr(e,this.size,9);n.uniformMatrix3fv(this.addr,!1,t)}function Cg(n,e){const t=Dr(e,this.size,16);n.uniformMatrix4fv(this.addr,!1,t)}function Pg(n,e){n.uniform1iv(this.addr,e)}function Lg(n,e){n.uniform2iv(this.addr,e)}function Dg(n,e){n.uniform3iv(this.addr,e)}function Ug(n,e){n.uniform4iv(this.addr,e)}function Ig(n,e){n.uniform1uiv(this.addr,e)}function Fg(n,e){n.uniform2uiv(this.addr,e)}function Ng(n,e){n.uniform3uiv(this.addr,e)}function kg(n,e){n.uniform4uiv(this.addr,e)}function Og(n,e,t){const i=this.cache,r=e.length,s=Ea(t,r);Rt(i,s)||(n.uniform1iv(this.addr,s),Ct(i,s));for(let a=0;a!==r;++a)t.setTexture2D(e[a]||ju,s[a])}function Bg(n,e,t){const i=this.cache,r=e.length,s=Ea(t,r);Rt(i,s)||(n.uniform1iv(this.addr,s),Ct(i,s));for(let a=0;a!==r;++a)t.setTexture3D(e[a]||Yu,s[a])}function zg(n,e,t){const i=this.cache,r=e.length,s=Ea(t,r);Rt(i,s)||(n.uniform1iv(this.addr,s),Ct(i,s));for(let a=0;a!==r;++a)t.setTextureCube(e[a]||Ku,s[a])}function Gg(n,e,t){const i=this.cache,r=e.length,s=Ea(t,r);Rt(i,s)||(n.uniform1iv(this.addr,s),Ct(i,s));for(let a=0;a!==r;++a)t.setTexture2DArray(e[a]||$u,s[a])}function Hg(n){switch(n){case 5126:return bg;case 35664:return wg;case 35665:return Eg;case 35666:return Ag;case 35674:return Tg;case 35675:return Rg;case 35676:return Cg;case 5124:case 35670:return Pg;case 35667:case 35671:return Lg;case 35668:case 35672:return Dg;case 35669:case 35673:return Ug;case 5125:return Ig;case 36294:return Fg;case 36295:return Ng;case 36296:return kg;case 35678:case 36198:case 36298:case 36306:case 35682:return Og;case 35679:case 36299:case 36307:return Bg;case 35680:case 36300:case 36308:case 36293:return zg;case 36289:case 36303:case 36311:case 36292:return Gg}}class Vg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.setValue=Sg(t.type)}}class Wg{constructor(e,t,i){this.id=e,this.addr=i,this.cache=[],this.type=t.type,this.size=t.size,this.setValue=Hg(t.type)}}class Xg{constructor(e){this.id=e,this.seq=[],this.map={}}setValue(e,t,i){const r=this.seq;for(let s=0,a=r.length;s!==a;++s){const o=r[s];o.setValue(e,t[o.id],i)}}}const co=/(\w+)(\])?(\[|\.)?/g;function gc(n,e){n.seq.push(e),n.map[e.id]=e}function qg(n,e,t){const i=n.name,r=i.length;for(co.lastIndex=0;;){const s=co.exec(i),a=co.lastIndex;let o=s[1];const l=s[2]==="]",c=s[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===r){gc(t,c===void 0?new Vg(o,n,e):new Wg(o,n,e));break}else{let d=t.map[o];d===void 0&&(d=new Xg(o),gc(t,d)),t=d}}}class sa{constructor(e,t){this.seq=[],this.map={};const i=e.getProgramParameter(t,e.ACTIVE_UNIFORMS);for(let r=0;r<i;++r){const s=e.getActiveUniform(t,r),a=e.getUniformLocation(t,s.name);qg(s,a,this)}}setValue(e,t,i,r){const s=this.map[t];s!==void 0&&s.setValue(e,i,r)}setOptional(e,t,i){const r=t[i];r!==void 0&&this.setValue(e,i,r)}static upload(e,t,i,r){for(let s=0,a=t.length;s!==a;++s){const o=t[s],l=i[o.id];l.needsUpdate!==!1&&o.setValue(e,l.value,r)}}static seqWithValue(e,t){const i=[];for(let r=0,s=e.length;r!==s;++r){const a=e[r];a.id in t&&i.push(a)}return i}}function _c(n,e,t){const i=n.createShader(e);return n.shaderSource(i,t),n.compileShader(i),i}const jg=37297;let $g=0;function Yg(n,e){const t=n.split(`
`),i=[],r=Math.max(e-6,0),s=Math.min(e+6,t.length);for(let a=r;a<s;a++){const o=a+1;i.push(`${o===e?">":" "} ${o}: ${t[a]}`)}return i.join(`
`)}const vc=new Ge;function Kg(n){Qe._getMatrix(vc,Qe.workingColorSpace,n);const e=`mat3( ${vc.elements.map(t=>t.toFixed(4))} )`;switch(Qe.getTransfer(n)){case wa:return[e,"LinearTransferOETF"];case ht:return[e,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",n),[e,"LinearTransferOETF"]}}function xc(n,e,t){const i=n.getShaderParameter(e,n.COMPILE_STATUS),r=n.getShaderInfoLog(e).trim();if(i&&r==="")return"";const s=/ERROR: 0:(\d+)/.exec(r);if(s){const a=parseInt(s[1]);return t.toUpperCase()+`

`+r+`

`+Yg(n.getShaderSource(e),a)}else return r}function Zg(n,e){const t=Kg(e);return[`vec4 ${n}( vec4 value ) {`,`	return ${t[1]}( vec4( value.rgb * ${t[0]}, value.a ) );`,"}"].join(`
`)}function Jg(n,e){let t;switch(e){case 1:t="Linear";break;case 2:t="Reinhard";break;case 3:t="Cineon";break;case 4:t="ACESFilmic";break;case 6:t="AgX";break;case 7:t="Neutral";break;case 5:t="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",e),t="Linear"}return"vec3 "+n+"( vec3 color ) { return "+t+"ToneMapping( color ); }"}const $s=new N;function Qg(){Qe.getLuminanceCoefficients($s);const n=$s.x.toFixed(4),e=$s.y.toFixed(4),t=$s.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${n}, ${e}, ${t} );`,"	return dot( weights, rgb );","}"].join(`
`)}function e0(n){return[n.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",n.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Yr).join(`
`)}function t0(n){const e=[];for(const t in n){const i=n[t];i!==!1&&e.push("#define "+t+" "+i)}return e.join(`
`)}function n0(n,e){const t={},i=n.getProgramParameter(e,n.ACTIVE_ATTRIBUTES);for(let r=0;r<i;r++){const s=n.getActiveAttrib(e,r),a=s.name;let o=1;s.type===n.FLOAT_MAT2&&(o=2),s.type===n.FLOAT_MAT3&&(o=3),s.type===n.FLOAT_MAT4&&(o=4),t[a]={type:s.type,location:n.getAttribLocation(e,a),locationSize:o}}return t}function Yr(n){return n!==""}function yc(n,e){const t=e.numSpotLightShadows+e.numSpotLightMaps-e.numSpotLightShadowsWithMaps;return n.replace(/NUM_DIR_LIGHTS/g,e.numDirLights).replace(/NUM_SPOT_LIGHTS/g,e.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,e.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,t).replace(/NUM_RECT_AREA_LIGHTS/g,e.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,e.numPointLights).replace(/NUM_HEMI_LIGHTS/g,e.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,e.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,e.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,e.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,e.numPointLightShadows)}function Mc(n,e){return n.replace(/NUM_CLIPPING_PLANES/g,e.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,e.numClippingPlanes-e.numClipIntersection)}const i0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Eo(n){return n.replace(i0,s0)}const r0=new Map;function s0(n,e){let t=He[e];if(t===void 0){const i=r0.get(e);if(i!==void 0)t=He[i],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',e,i);else throw new Error("Can not resolve #include <"+e+">")}return Eo(t)}const a0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Sc(n){return n.replace(a0,o0)}function o0(n,e,t,i){let r="";for(let s=parseInt(e);s<parseInt(t);s++)r+=i.replace(/\[\s*i\s*\]/g,"[ "+s+" ]").replace(/UNROLLED_LOOP_INDEX/g,s);return r}function bc(n){let e=`precision ${n.precision} float;
	precision ${n.precision} int;
	precision ${n.precision} sampler2D;
	precision ${n.precision} samplerCube;
	precision ${n.precision} sampler3D;
	precision ${n.precision} sampler2DArray;
	precision ${n.precision} sampler2DShadow;
	precision ${n.precision} samplerCubeShadow;
	precision ${n.precision} sampler2DArrayShadow;
	precision ${n.precision} isampler2D;
	precision ${n.precision} isampler3D;
	precision ${n.precision} isamplerCube;
	precision ${n.precision} isampler2DArray;
	precision ${n.precision} usampler2D;
	precision ${n.precision} usampler3D;
	precision ${n.precision} usamplerCube;
	precision ${n.precision} usampler2DArray;
	`;return n.precision==="highp"?e+=`
#define HIGH_PRECISION`:n.precision==="mediump"?e+=`
#define MEDIUM_PRECISION`:n.precision==="lowp"&&(e+=`
#define LOW_PRECISION`),e}function l0(n){let e="SHADOWMAP_TYPE_BASIC";return n.shadowMapType===1?e="SHADOWMAP_TYPE_PCF":n.shadowMapType===2?e="SHADOWMAP_TYPE_PCF_SOFT":n.shadowMapType===3&&(e="SHADOWMAP_TYPE_VSM"),e}function c0(n){let e="ENVMAP_TYPE_CUBE";if(n.envMap)switch(n.envMapMode){case 301:case 302:e="ENVMAP_TYPE_CUBE";break;case 306:e="ENVMAP_TYPE_CUBE_UV";break}return e}function u0(n){let e="ENVMAP_MODE_REFLECTION";if(n.envMap)switch(n.envMapMode){case 302:e="ENVMAP_MODE_REFRACTION";break}return e}function h0(n){let e="ENVMAP_BLENDING_NONE";if(n.envMap)switch(n.combine){case 0:e="ENVMAP_BLENDING_MULTIPLY";break;case 1:e="ENVMAP_BLENDING_MIX";break;case 2:e="ENVMAP_BLENDING_ADD";break}return e}function d0(n){const e=n.envMapCubeUVHeight;if(e===null)return null;const t=Math.log2(e)-2,i=1/e;return{texelWidth:1/(3*Math.max(Math.pow(2,t),7*16)),texelHeight:i,maxMip:t}}function f0(n,e,t,i){const r=n.getContext(),s=t.defines;let a=t.vertexShader,o=t.fragmentShader;const l=l0(t),c=c0(t),u=u0(t),d=h0(t),h=d0(t),f=e0(t),m=t0(s),_=r.createProgram();let g,p,M=t.glslVersion?"#version "+t.glslVersion+`
`:"";t.isRawShaderMaterial?(g=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Yr).join(`
`),g.length>0&&(g+=`
`),p=["#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m].filter(Yr).join(`
`),p.length>0&&(p+=`
`)):(g=[bc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",t.batching?"#define USE_BATCHING":"",t.batchingColor?"#define USE_BATCHING_COLOR":"",t.instancing?"#define USE_INSTANCING":"",t.instancingColor?"#define USE_INSTANCING_COLOR":"",t.instancingMorph?"#define USE_INSTANCING_MORPH":"",t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.map?"#define USE_MAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+u:"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.displacementMap?"#define USE_DISPLACEMENTMAP":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.mapUv?"#define MAP_UV "+t.mapUv:"",t.alphaMapUv?"#define ALPHAMAP_UV "+t.alphaMapUv:"",t.lightMapUv?"#define LIGHTMAP_UV "+t.lightMapUv:"",t.aoMapUv?"#define AOMAP_UV "+t.aoMapUv:"",t.emissiveMapUv?"#define EMISSIVEMAP_UV "+t.emissiveMapUv:"",t.bumpMapUv?"#define BUMPMAP_UV "+t.bumpMapUv:"",t.normalMapUv?"#define NORMALMAP_UV "+t.normalMapUv:"",t.displacementMapUv?"#define DISPLACEMENTMAP_UV "+t.displacementMapUv:"",t.metalnessMapUv?"#define METALNESSMAP_UV "+t.metalnessMapUv:"",t.roughnessMapUv?"#define ROUGHNESSMAP_UV "+t.roughnessMapUv:"",t.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+t.anisotropyMapUv:"",t.clearcoatMapUv?"#define CLEARCOATMAP_UV "+t.clearcoatMapUv:"",t.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+t.clearcoatNormalMapUv:"",t.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+t.clearcoatRoughnessMapUv:"",t.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+t.iridescenceMapUv:"",t.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+t.iridescenceThicknessMapUv:"",t.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+t.sheenColorMapUv:"",t.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+t.sheenRoughnessMapUv:"",t.specularMapUv?"#define SPECULARMAP_UV "+t.specularMapUv:"",t.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+t.specularColorMapUv:"",t.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+t.specularIntensityMapUv:"",t.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+t.transmissionMapUv:"",t.thicknessMapUv?"#define THICKNESSMAP_UV "+t.thicknessMapUv:"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.flatShading?"#define FLAT_SHADED":"",t.skinning?"#define USE_SKINNING":"",t.morphTargets?"#define USE_MORPHTARGETS":"",t.morphNormals&&t.flatShading===!1?"#define USE_MORPHNORMALS":"",t.morphColors?"#define USE_MORPHCOLORS":"",t.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+t.morphTextureStride:"",t.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+t.morphTargetsCount:"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.sizeAttenuation?"#define USE_SIZEATTENUATION":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Yr).join(`
`),p=[bc(t),"#define SHADER_TYPE "+t.shaderType,"#define SHADER_NAME "+t.shaderName,m,t.useFog&&t.fog?"#define USE_FOG":"",t.useFog&&t.fogExp2?"#define FOG_EXP2":"",t.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",t.map?"#define USE_MAP":"",t.matcap?"#define USE_MATCAP":"",t.envMap?"#define USE_ENVMAP":"",t.envMap?"#define "+c:"",t.envMap?"#define "+u:"",t.envMap?"#define "+d:"",h?"#define CUBEUV_TEXEL_WIDTH "+h.texelWidth:"",h?"#define CUBEUV_TEXEL_HEIGHT "+h.texelHeight:"",h?"#define CUBEUV_MAX_MIP "+h.maxMip+".0":"",t.lightMap?"#define USE_LIGHTMAP":"",t.aoMap?"#define USE_AOMAP":"",t.bumpMap?"#define USE_BUMPMAP":"",t.normalMap?"#define USE_NORMALMAP":"",t.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",t.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",t.emissiveMap?"#define USE_EMISSIVEMAP":"",t.anisotropy?"#define USE_ANISOTROPY":"",t.anisotropyMap?"#define USE_ANISOTROPYMAP":"",t.clearcoat?"#define USE_CLEARCOAT":"",t.clearcoatMap?"#define USE_CLEARCOATMAP":"",t.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",t.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",t.dispersion?"#define USE_DISPERSION":"",t.iridescence?"#define USE_IRIDESCENCE":"",t.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",t.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",t.specularMap?"#define USE_SPECULARMAP":"",t.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",t.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",t.roughnessMap?"#define USE_ROUGHNESSMAP":"",t.metalnessMap?"#define USE_METALNESSMAP":"",t.alphaMap?"#define USE_ALPHAMAP":"",t.alphaTest?"#define USE_ALPHATEST":"",t.alphaHash?"#define USE_ALPHAHASH":"",t.sheen?"#define USE_SHEEN":"",t.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",t.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",t.transmission?"#define USE_TRANSMISSION":"",t.transmissionMap?"#define USE_TRANSMISSIONMAP":"",t.thicknessMap?"#define USE_THICKNESSMAP":"",t.vertexTangents&&t.flatShading===!1?"#define USE_TANGENT":"",t.vertexColors||t.instancingColor||t.batchingColor?"#define USE_COLOR":"",t.vertexAlphas?"#define USE_COLOR_ALPHA":"",t.vertexUv1s?"#define USE_UV1":"",t.vertexUv2s?"#define USE_UV2":"",t.vertexUv3s?"#define USE_UV3":"",t.pointsUvs?"#define USE_POINTS_UV":"",t.gradientMap?"#define USE_GRADIENTMAP":"",t.flatShading?"#define FLAT_SHADED":"",t.doubleSided?"#define DOUBLE_SIDED":"",t.flipSided?"#define FLIP_SIDED":"",t.shadowMapEnabled?"#define USE_SHADOWMAP":"",t.shadowMapEnabled?"#define "+l:"",t.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",t.numLightProbes>0?"#define USE_LIGHT_PROBES":"",t.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",t.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",t.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",t.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",t.toneMapping!==0?"#define TONE_MAPPING":"",t.toneMapping!==0?He.tonemapping_pars_fragment:"",t.toneMapping!==0?Jg("toneMapping",t.toneMapping):"",t.dithering?"#define DITHERING":"",t.opaque?"#define OPAQUE":"",He.colorspace_pars_fragment,Zg("linearToOutputTexel",t.outputColorSpace),Qg(),t.useDepthPacking?"#define DEPTH_PACKING "+t.depthPacking:"",`
`].filter(Yr).join(`
`)),a=Eo(a),a=yc(a,t),a=Mc(a,t),o=Eo(o),o=yc(o,t),o=Mc(o,t),a=Sc(a),o=Sc(o),t.isRawShaderMaterial!==!0&&(M=`#version 300 es
`,g=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+g,p=["#define varying in",t.glslVersion===Fl?"":"layout(location = 0) out highp vec4 pc_fragColor;",t.glslVersion===Fl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);const x=M+g+a,v=M+p+o,L=_c(r,r.VERTEX_SHADER,x),w=_c(r,r.FRAGMENT_SHADER,v);r.attachShader(_,L),r.attachShader(_,w),t.index0AttributeName!==void 0?r.bindAttribLocation(_,0,t.index0AttributeName):t.morphTargets===!0&&r.bindAttribLocation(_,0,"position"),r.linkProgram(_);function A(D){if(n.debug.checkShaderErrors){const G=r.getProgramInfoLog(_).trim(),U=r.getShaderInfoLog(L).trim(),V=r.getShaderInfoLog(w).trim();let Z=!0,K=!0;if(r.getProgramParameter(_,r.LINK_STATUS)===!1)if(Z=!1,typeof n.debug.onShaderError=="function")n.debug.onShaderError(r,_,L,w);else{const ie=xc(r,L,"vertex"),$=xc(r,w,"fragment");console.error("THREE.WebGLProgram: Shader Error "+r.getError()+" - VALIDATE_STATUS "+r.getProgramParameter(_,r.VALIDATE_STATUS)+`

Material Name: `+D.name+`
Material Type: `+D.type+`

Program Info Log: `+G+`
`+ie+`
`+$)}else G!==""?console.warn("THREE.WebGLProgram: Program Info Log:",G):(U===""||V==="")&&(K=!1);K&&(D.diagnostics={runnable:Z,programLog:G,vertexShader:{log:U,prefix:g},fragmentShader:{log:V,prefix:p}})}r.deleteShader(L),r.deleteShader(w),P=new sa(r,_),b=n0(r,_)}let P;this.getUniforms=function(){return P===void 0&&A(this),P};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let y=t.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return y===!1&&(y=r.getProgramParameter(_,jg)),y},this.destroy=function(){i.releaseStatesOfProgram(this),r.deleteProgram(_),this.program=void 0},this.type=t.shaderType,this.name=t.shaderName,this.id=$g++,this.cacheKey=e,this.usedTimes=1,this.program=_,this.vertexShader=L,this.fragmentShader=w,this}let p0=0;class m0{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(e){const t=e.vertexShader,i=e.fragmentShader,r=this._getShaderStage(t),s=this._getShaderStage(i),a=this._getShaderCacheForMaterial(e);return a.has(r)===!1&&(a.add(r),r.usedTimes++),a.has(s)===!1&&(a.add(s),s.usedTimes++),this}remove(e){const t=this.materialCache.get(e);for(const i of t)i.usedTimes--,i.usedTimes===0&&this.shaderCache.delete(i.code);return this.materialCache.delete(e),this}getVertexShaderID(e){return this._getShaderStage(e.vertexShader).id}getFragmentShaderID(e){return this._getShaderStage(e.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(e){const t=this.materialCache;let i=t.get(e);return i===void 0&&(i=new Set,t.set(e,i)),i}_getShaderStage(e){const t=this.shaderCache;let i=t.get(e);return i===void 0&&(i=new g0(e),t.set(e,i)),i}}class g0{constructor(e){this.id=p0++,this.code=e,this.usedTimes=0}}function _0(n,e,t,i,r,s,a){const o=new Jo,l=new m0,c=new Set,u=[],d=r.logarithmicDepthBuffer,h=r.vertexTextures;let f=r.precision;const m={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function _(b){return c.add(b),b===0?"uv":`uv${b}`}function g(b,y,D,G,U){const V=G.fog,Z=U.geometry,K=b.isMeshStandardMaterial?G.environment:null,ie=(b.isMeshStandardMaterial?t:e).get(b.envMap||K),$=ie&&ie.mapping===306?ie.image.height:null,le=m[b.type];b.precision!==null&&(f=r.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));const he=Z.morphAttributes.position||Z.morphAttributes.normal||Z.morphAttributes.color,xe=he!==void 0?he.length:0;let Be=0;Z.morphAttributes.position!==void 0&&(Be=1),Z.morphAttributes.normal!==void 0&&(Be=2),Z.morphAttributes.color!==void 0&&(Be=3);let Ke,j,ne,pe;if(le){const Le=kn[le];Ke=Le.vertexShader,j=Le.fragmentShader}else Ke=b.vertexShader,j=b.fragmentShader,l.update(b),ne=l.getVertexShaderID(b),pe=l.getFragmentShaderID(b);const ae=n.getRenderTarget(),Ce=n.state.buffers.depth.getReversed(),Ie=U.isInstancedMesh===!0,ke=U.isBatchedMesh===!0,lt=!!b.map,$e=!!b.matcap,Ze=!!ie,O=!!b.aoMap,it=!!b.lightMap,Xe=!!b.bumpMap,Ve=!!b.normalMap,Ae=!!b.displacementMap,rt=!!b.emissiveMap,Se=!!b.metalnessMap,T=!!b.roughnessMap,S=b.anisotropy>0,H=b.clearcoat>0,Q=b.dispersion>0,te=b.iridescence>0,J=b.sheen>0,Me=b.transmission>0,ce=S&&!!b.anisotropyMap,me=H&&!!b.clearcoatMap,qe=H&&!!b.clearcoatNormalMap,re=H&&!!b.clearcoatRoughnessMap,ge=te&&!!b.iridescenceMap,Ue=te&&!!b.iridescenceThicknessMap,Fe=J&&!!b.sheenColorMap,_e=J&&!!b.sheenRoughnessMap,Ye=!!b.specularMap,Oe=!!b.specularColorMap,ct=!!b.specularIntensityMap,F=Me&&!!b.transmissionMap,R=Me&&!!b.thicknessMap,C=!!b.gradientMap,k=!!b.alphaMap,W=b.alphaTest>0,ee=!!b.alphaHash,se=!!b.extensions;let ve=0;b.toneMapped&&(ae===null||ae.isXRRenderTarget===!0)&&(ve=n.toneMapping);const je={shaderID:le,shaderType:b.type,shaderName:b.name,vertexShader:Ke,fragmentShader:j,defines:b.defines,customVertexShaderID:ne,customFragmentShaderID:pe,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:ke,batchingColor:ke&&U._colorsTexture!==null,instancing:Ie,instancingColor:Ie&&U.instanceColor!==null,instancingMorph:Ie&&U.morphTexture!==null,supportsVertexTextures:h,outputColorSpace:ae===null?n.outputColorSpace:ae.isXRRenderTarget===!0?ae.texture.colorSpace:Tr,alphaToCoverage:!!b.alphaToCoverage,map:lt,matcap:$e,envMap:Ze,envMapMode:Ze&&ie.mapping,envMapCubeUVHeight:$,aoMap:O,lightMap:it,bumpMap:Xe,normalMap:Ve,displacementMap:h&&Ae,emissiveMap:rt,normalMapObjectSpace:Ve&&b.normalMapType===1,normalMapTangentSpace:Ve&&b.normalMapType===0,metalnessMap:Se,roughnessMap:T,anisotropy:S,anisotropyMap:ce,clearcoat:H,clearcoatMap:me,clearcoatNormalMap:qe,clearcoatRoughnessMap:re,dispersion:Q,iridescence:te,iridescenceMap:ge,iridescenceThicknessMap:Ue,sheen:J,sheenColorMap:Fe,sheenRoughnessMap:_e,specularMap:Ye,specularColorMap:Oe,specularIntensityMap:ct,transmission:Me,transmissionMap:F,thicknessMap:R,gradientMap:C,opaque:b.transparent===!1&&b.blending===1&&b.alphaToCoverage===!1,alphaMap:k,alphaTest:W,alphaHash:ee,combine:b.combine,mapUv:lt&&_(b.map.channel),aoMapUv:O&&_(b.aoMap.channel),lightMapUv:it&&_(b.lightMap.channel),bumpMapUv:Xe&&_(b.bumpMap.channel),normalMapUv:Ve&&_(b.normalMap.channel),displacementMapUv:Ae&&_(b.displacementMap.channel),emissiveMapUv:rt&&_(b.emissiveMap.channel),metalnessMapUv:Se&&_(b.metalnessMap.channel),roughnessMapUv:T&&_(b.roughnessMap.channel),anisotropyMapUv:ce&&_(b.anisotropyMap.channel),clearcoatMapUv:me&&_(b.clearcoatMap.channel),clearcoatNormalMapUv:qe&&_(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:re&&_(b.clearcoatRoughnessMap.channel),iridescenceMapUv:ge&&_(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ue&&_(b.iridescenceThicknessMap.channel),sheenColorMapUv:Fe&&_(b.sheenColorMap.channel),sheenRoughnessMapUv:_e&&_(b.sheenRoughnessMap.channel),specularMapUv:Ye&&_(b.specularMap.channel),specularColorMapUv:Oe&&_(b.specularColorMap.channel),specularIntensityMapUv:ct&&_(b.specularIntensityMap.channel),transmissionMapUv:F&&_(b.transmissionMap.channel),thicknessMapUv:R&&_(b.thicknessMap.channel),alphaMapUv:k&&_(b.alphaMap.channel),vertexTangents:!!Z.attributes.tangent&&(Ve||S),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!Z.attributes.color&&Z.attributes.color.itemSize===4,pointsUvs:U.isPoints===!0&&!!Z.attributes.uv&&(lt||k),fog:!!V,useFog:b.fog===!0,fogExp2:!!V&&V.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:d,reverseDepthBuffer:Ce,skinning:U.isSkinnedMesh===!0,morphTargets:Z.morphAttributes.position!==void 0,morphNormals:Z.morphAttributes.normal!==void 0,morphColors:Z.morphAttributes.color!==void 0,morphTargetsCount:xe,morphTextureStride:Be,numDirLights:y.directional.length,numPointLights:y.point.length,numSpotLights:y.spot.length,numSpotLightMaps:y.spotLightMap.length,numRectAreaLights:y.rectArea.length,numHemiLights:y.hemi.length,numDirLightShadows:y.directionalShadowMap.length,numPointLightShadows:y.pointShadowMap.length,numSpotLightShadows:y.spotShadowMap.length,numSpotLightShadowsWithMaps:y.numSpotLightShadowsWithMaps,numLightProbes:y.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:n.shadowMap.enabled&&D.length>0,shadowMapType:n.shadowMap.type,toneMapping:ve,decodeVideoTexture:lt&&b.map.isVideoTexture===!0&&Qe.getTransfer(b.map.colorSpace)===ht,decodeVideoTextureEmissive:rt&&b.emissiveMap.isVideoTexture===!0&&Qe.getTransfer(b.emissiveMap.colorSpace)===ht,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===2,flipSided:b.side===1,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:se&&b.extensions.clipCullDistance===!0&&i.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(se&&b.extensions.multiDraw===!0||ke)&&i.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:i.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return je.vertexUv1s=c.has(1),je.vertexUv2s=c.has(2),je.vertexUv3s=c.has(3),c.clear(),je}function p(b){const y=[];if(b.shaderID?y.push(b.shaderID):(y.push(b.customVertexShaderID),y.push(b.customFragmentShaderID)),b.defines!==void 0)for(const D in b.defines)y.push(D),y.push(b.defines[D]);return b.isRawShaderMaterial===!1&&(M(y,b),x(y,b),y.push(n.outputColorSpace)),y.push(b.customProgramCacheKey),y.join()}function M(b,y){b.push(y.precision),b.push(y.outputColorSpace),b.push(y.envMapMode),b.push(y.envMapCubeUVHeight),b.push(y.mapUv),b.push(y.alphaMapUv),b.push(y.lightMapUv),b.push(y.aoMapUv),b.push(y.bumpMapUv),b.push(y.normalMapUv),b.push(y.displacementMapUv),b.push(y.emissiveMapUv),b.push(y.metalnessMapUv),b.push(y.roughnessMapUv),b.push(y.anisotropyMapUv),b.push(y.clearcoatMapUv),b.push(y.clearcoatNormalMapUv),b.push(y.clearcoatRoughnessMapUv),b.push(y.iridescenceMapUv),b.push(y.iridescenceThicknessMapUv),b.push(y.sheenColorMapUv),b.push(y.sheenRoughnessMapUv),b.push(y.specularMapUv),b.push(y.specularColorMapUv),b.push(y.specularIntensityMapUv),b.push(y.transmissionMapUv),b.push(y.thicknessMapUv),b.push(y.combine),b.push(y.fogExp2),b.push(y.sizeAttenuation),b.push(y.morphTargetsCount),b.push(y.morphAttributeCount),b.push(y.numDirLights),b.push(y.numPointLights),b.push(y.numSpotLights),b.push(y.numSpotLightMaps),b.push(y.numHemiLights),b.push(y.numRectAreaLights),b.push(y.numDirLightShadows),b.push(y.numPointLightShadows),b.push(y.numSpotLightShadows),b.push(y.numSpotLightShadowsWithMaps),b.push(y.numLightProbes),b.push(y.shadowMapType),b.push(y.toneMapping),b.push(y.numClippingPlanes),b.push(y.numClipIntersection),b.push(y.depthPacking)}function x(b,y){o.disableAll(),y.supportsVertexTextures&&o.enable(0),y.instancing&&o.enable(1),y.instancingColor&&o.enable(2),y.instancingMorph&&o.enable(3),y.matcap&&o.enable(4),y.envMap&&o.enable(5),y.normalMapObjectSpace&&o.enable(6),y.normalMapTangentSpace&&o.enable(7),y.clearcoat&&o.enable(8),y.iridescence&&o.enable(9),y.alphaTest&&o.enable(10),y.vertexColors&&o.enable(11),y.vertexAlphas&&o.enable(12),y.vertexUv1s&&o.enable(13),y.vertexUv2s&&o.enable(14),y.vertexUv3s&&o.enable(15),y.vertexTangents&&o.enable(16),y.anisotropy&&o.enable(17),y.alphaHash&&o.enable(18),y.batching&&o.enable(19),y.dispersion&&o.enable(20),y.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),y.fog&&o.enable(0),y.useFog&&o.enable(1),y.flatShading&&o.enable(2),y.logarithmicDepthBuffer&&o.enable(3),y.reverseDepthBuffer&&o.enable(4),y.skinning&&o.enable(5),y.morphTargets&&o.enable(6),y.morphNormals&&o.enable(7),y.morphColors&&o.enable(8),y.premultipliedAlpha&&o.enable(9),y.shadowMapEnabled&&o.enable(10),y.doubleSided&&o.enable(11),y.flipSided&&o.enable(12),y.useDepthPacking&&o.enable(13),y.dithering&&o.enable(14),y.transmission&&o.enable(15),y.sheen&&o.enable(16),y.opaque&&o.enable(17),y.pointsUvs&&o.enable(18),y.decodeVideoTexture&&o.enable(19),y.decodeVideoTextureEmissive&&o.enable(20),y.alphaToCoverage&&o.enable(21),b.push(o.mask)}function v(b){const y=m[b.type];let D;if(y){const G=kn[y];D=Qd.clone(G.uniforms)}else D=b.uniforms;return D}function L(b,y){let D;for(let G=0,U=u.length;G<U;G++){const V=u[G];if(V.cacheKey===y){D=V,++D.usedTimes;break}}return D===void 0&&(D=new f0(n,y,b,s),u.push(D)),D}function w(b){if(--b.usedTimes===0){const y=u.indexOf(b);u[y]=u[u.length-1],u.pop(),b.destroy()}}function A(b){l.remove(b)}function P(){l.dispose()}return{getParameters:g,getProgramCacheKey:p,getUniforms:v,acquireProgram:L,releaseProgram:w,releaseShaderCache:A,programs:u,dispose:P}}function v0(){let n=new WeakMap;function e(a){return n.has(a)}function t(a){let o=n.get(a);return o===void 0&&(o={},n.set(a,o)),o}function i(a){n.delete(a)}function r(a,o,l){n.get(a)[o]=l}function s(){n=new WeakMap}return{has:e,get:t,remove:i,update:r,dispose:s}}function x0(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.material.id!==e.material.id?n.material.id-e.material.id:n.z!==e.z?n.z-e.z:n.id-e.id}function wc(n,e){return n.groupOrder!==e.groupOrder?n.groupOrder-e.groupOrder:n.renderOrder!==e.renderOrder?n.renderOrder-e.renderOrder:n.z!==e.z?e.z-n.z:n.id-e.id}function Ec(){const n=[];let e=0;const t=[],i=[],r=[];function s(){e=0,t.length=0,i.length=0,r.length=0}function a(d,h,f,m,_,g){let p=n[e];return p===void 0?(p={id:d.id,object:d,geometry:h,material:f,groupOrder:m,renderOrder:d.renderOrder,z:_,group:g},n[e]=p):(p.id=d.id,p.object=d,p.geometry=h,p.material=f,p.groupOrder=m,p.renderOrder=d.renderOrder,p.z=_,p.group=g),e++,p}function o(d,h,f,m,_,g){const p=a(d,h,f,m,_,g);f.transmission>0?i.push(p):f.transparent===!0?r.push(p):t.push(p)}function l(d,h,f,m,_,g){const p=a(d,h,f,m,_,g);f.transmission>0?i.unshift(p):f.transparent===!0?r.unshift(p):t.unshift(p)}function c(d,h){t.length>1&&t.sort(d||x0),i.length>1&&i.sort(h||wc),r.length>1&&r.sort(h||wc)}function u(){for(let d=e,h=n.length;d<h;d++){const f=n[d];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:t,transmissive:i,transparent:r,init:s,push:o,unshift:l,finish:u,sort:c}}function y0(){let n=new WeakMap;function e(i,r){const s=n.get(i);let a;return s===void 0?(a=new Ec,n.set(i,[a])):r>=s.length?(a=new Ec,s.push(a)):a=s[r],a}function t(){n=new WeakMap}return{get:e,dispose:t}}function M0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={direction:new N,color:new De};break;case"SpotLight":t={position:new N,direction:new N,color:new De,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":t={position:new N,color:new De,distance:0,decay:0};break;case"HemisphereLight":t={direction:new N,skyColor:new De,groundColor:new De};break;case"RectAreaLight":t={color:new De,position:new N,halfWidth:new N,halfHeight:new N};break}return n[e.id]=t,t}}}function S0(){const n={};return{get:function(e){if(n[e.id]!==void 0)return n[e.id];let t;switch(e.type){case"DirectionalLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"SpotLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We};break;case"PointLight":t={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new We,shadowCameraNear:1,shadowCameraFar:1e3};break}return n[e.id]=t,t}}}let b0=0;function w0(n,e){return(e.castShadow?2:0)-(n.castShadow?2:0)+(e.map?1:0)-(n.map?1:0)}function E0(n){const e=new M0,t=S0(),i={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)i.probe.push(new N);const r=new N,s=new dt,a=new dt;function o(c){let u=0,d=0,h=0;for(let b=0;b<9;b++)i.probe[b].set(0,0,0);let f=0,m=0,_=0,g=0,p=0,M=0,x=0,v=0,L=0,w=0,A=0;c.sort(w0);for(let b=0,y=c.length;b<y;b++){const D=c[b],G=D.color,U=D.intensity,V=D.distance,Z=D.shadow&&D.shadow.map?D.shadow.map.texture:null;if(D.isAmbientLight)u+=G.r*U,d+=G.g*U,h+=G.b*U;else if(D.isLightProbe){for(let K=0;K<9;K++)i.probe[K].addScaledVector(D.sh.coefficients[K],U);A++}else if(D.isDirectionalLight){const K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),D.castShadow){const ie=D.shadow,$=t.get(D);$.shadowIntensity=ie.intensity,$.shadowBias=ie.bias,$.shadowNormalBias=ie.normalBias,$.shadowRadius=ie.radius,$.shadowMapSize=ie.mapSize,i.directionalShadow[f]=$,i.directionalShadowMap[f]=Z,i.directionalShadowMatrix[f]=D.shadow.matrix,M++}i.directional[f]=K,f++}else if(D.isSpotLight){const K=e.get(D);K.position.setFromMatrixPosition(D.matrixWorld),K.color.copy(G).multiplyScalar(U),K.distance=V,K.coneCos=Math.cos(D.angle),K.penumbraCos=Math.cos(D.angle*(1-D.penumbra)),K.decay=D.decay,i.spot[_]=K;const ie=D.shadow;if(D.map&&(i.spotLightMap[L]=D.map,L++,ie.updateMatrices(D),D.castShadow&&w++),i.spotLightMatrix[_]=ie.matrix,D.castShadow){const $=t.get(D);$.shadowIntensity=ie.intensity,$.shadowBias=ie.bias,$.shadowNormalBias=ie.normalBias,$.shadowRadius=ie.radius,$.shadowMapSize=ie.mapSize,i.spotShadow[_]=$,i.spotShadowMap[_]=Z,v++}_++}else if(D.isRectAreaLight){const K=e.get(D);K.color.copy(G).multiplyScalar(U),K.halfWidth.set(D.width*.5,0,0),K.halfHeight.set(0,D.height*.5,0),i.rectArea[g]=K,g++}else if(D.isPointLight){const K=e.get(D);if(K.color.copy(D.color).multiplyScalar(D.intensity),K.distance=D.distance,K.decay=D.decay,D.castShadow){const ie=D.shadow,$=t.get(D);$.shadowIntensity=ie.intensity,$.shadowBias=ie.bias,$.shadowNormalBias=ie.normalBias,$.shadowRadius=ie.radius,$.shadowMapSize=ie.mapSize,$.shadowCameraNear=ie.camera.near,$.shadowCameraFar=ie.camera.far,i.pointShadow[m]=$,i.pointShadowMap[m]=Z,i.pointShadowMatrix[m]=D.shadow.matrix,x++}i.point[m]=K,m++}else if(D.isHemisphereLight){const K=e.get(D);K.skyColor.copy(D.color).multiplyScalar(U),K.groundColor.copy(D.groundColor).multiplyScalar(U),i.hemi[p]=K,p++}}g>0&&(n.has("OES_texture_float_linear")===!0?(i.rectAreaLTC1=ue.LTC_FLOAT_1,i.rectAreaLTC2=ue.LTC_FLOAT_2):(i.rectAreaLTC1=ue.LTC_HALF_1,i.rectAreaLTC2=ue.LTC_HALF_2)),i.ambient[0]=u,i.ambient[1]=d,i.ambient[2]=h;const P=i.hash;(P.directionalLength!==f||P.pointLength!==m||P.spotLength!==_||P.rectAreaLength!==g||P.hemiLength!==p||P.numDirectionalShadows!==M||P.numPointShadows!==x||P.numSpotShadows!==v||P.numSpotMaps!==L||P.numLightProbes!==A)&&(i.directional.length=f,i.spot.length=_,i.rectArea.length=g,i.point.length=m,i.hemi.length=p,i.directionalShadow.length=M,i.directionalShadowMap.length=M,i.pointShadow.length=x,i.pointShadowMap.length=x,i.spotShadow.length=v,i.spotShadowMap.length=v,i.directionalShadowMatrix.length=M,i.pointShadowMatrix.length=x,i.spotLightMatrix.length=v+L-w,i.spotLightMap.length=L,i.numSpotLightShadowsWithMaps=w,i.numLightProbes=A,P.directionalLength=f,P.pointLength=m,P.spotLength=_,P.rectAreaLength=g,P.hemiLength=p,P.numDirectionalShadows=M,P.numPointShadows=x,P.numSpotShadows=v,P.numSpotMaps=L,P.numLightProbes=A,i.version=b0++)}function l(c,u){let d=0,h=0,f=0,m=0,_=0;const g=u.matrixWorldInverse;for(let p=0,M=c.length;p<M;p++){const x=c[p];if(x.isDirectionalLight){const v=i.directional[d];v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),d++}else if(x.isSpotLight){const v=i.spot[f];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),v.direction.setFromMatrixPosition(x.matrixWorld),r.setFromMatrixPosition(x.target.matrixWorld),v.direction.sub(r),v.direction.transformDirection(g),f++}else if(x.isRectAreaLight){const v=i.rectArea[m];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),a.identity(),s.copy(x.matrixWorld),s.premultiply(g),a.extractRotation(s),v.halfWidth.set(x.width*.5,0,0),v.halfHeight.set(0,x.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),m++}else if(x.isPointLight){const v=i.point[h];v.position.setFromMatrixPosition(x.matrixWorld),v.position.applyMatrix4(g),h++}else if(x.isHemisphereLight){const v=i.hemi[_];v.direction.setFromMatrixPosition(x.matrixWorld),v.direction.transformDirection(g),_++}}}return{setup:o,setupView:l,state:i}}function Ac(n){const e=new E0(n),t=[],i=[];function r(u){c.camera=u,t.length=0,i.length=0}function s(u){t.push(u)}function a(u){i.push(u)}function o(){e.setup(t)}function l(u){e.setupView(t,u)}const c={lightsArray:t,shadowsArray:i,camera:null,lights:e,transmissionRenderTarget:{}};return{init:r,state:c,setupLights:o,setupLightsView:l,pushLight:s,pushShadow:a}}function A0(n){let e=new WeakMap;function t(r,s=0){const a=e.get(r);let o;return a===void 0?(o=new Ac(n),e.set(r,[o])):s>=a.length?(o=new Ac(n),a.push(o)):o=a[s],o}function i(){e=new WeakMap}return{get:t,dispose:i}}class T0 extends Lr{static get type(){return"MeshDepthMaterial"}constructor(e){super(),this.isMeshDepthMaterial=!0,this.depthPacking=3200,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(e)}copy(e){return super.copy(e),this.depthPacking=e.depthPacking,this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this}}class R0 extends Lr{static get type(){return"MeshDistanceMaterial"}constructor(e){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(e)}copy(e){return super.copy(e),this.map=e.map,this.alphaMap=e.alphaMap,this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this}}const C0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,P0=`uniform sampler2D shadow_pass;
uniform vec2 resolution;
uniform float radius;
#include <packing>
void main() {
	const float samples = float( VSM_SAMPLES );
	float mean = 0.0;
	float squared_mean = 0.0;
	float uvStride = samples <= 1.0 ? 0.0 : 2.0 / ( samples - 1.0 );
	float uvStart = samples <= 1.0 ? 0.0 : - 1.0;
	for ( float i = 0.0; i < samples; i ++ ) {
		float uvOffset = uvStart + i * uvStride;
		#ifdef HORIZONTAL_PASS
			vec2 distribution = unpackRGBATo2Half( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( uvOffset, 0.0 ) * radius ) / resolution ) );
			mean += distribution.x;
			squared_mean += distribution.y * distribution.y + distribution.x * distribution.x;
		#else
			float depth = unpackRGBAToDepth( texture2D( shadow_pass, ( gl_FragCoord.xy + vec2( 0.0, uvOffset ) * radius ) / resolution ) );
			mean += depth;
			squared_mean += depth * depth;
		#endif
	}
	mean = mean / samples;
	squared_mean = squared_mean / samples;
	float std_dev = sqrt( squared_mean - mean * mean );
	gl_FragColor = pack2HalfToRGBA( vec2( mean, std_dev ) );
}`;function L0(n,e,t){let i=new el;const r=new We,s=new We,a=new ot,o=new T0({depthPacking:3201}),l=new R0,c={},u=t.maxTextureSize,d={0:1,1:0,2:2},h=new Zt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new We},radius:{value:4}},vertexShader:C0,fragmentShader:P0}),f=h.clone();f.defines.HORIZONTAL_PASS=1;const m=new Vt;m.setAttribute("position",new Ft(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));const _=new Je(m,h),g=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=1;let p=this.type;this.render=function(w,A,P){if(g.enabled===!1||g.autoUpdate===!1&&g.needsUpdate===!1||w.length===0)return;const b=n.getRenderTarget(),y=n.getActiveCubeFace(),D=n.getActiveMipmapLevel(),G=n.state;G.setBlending(0),G.buffers.color.setClear(1,1,1,1),G.buffers.depth.setTest(!0),G.setScissorTest(!1);const U=p!==3&&this.type===3,V=p===3&&this.type!==3;for(let Z=0,K=w.length;Z<K;Z++){const ie=w[Z],$=ie.shadow;if($===void 0){console.warn("THREE.WebGLShadowMap:",ie,"has no shadow.");continue}if($.autoUpdate===!1&&$.needsUpdate===!1)continue;r.copy($.mapSize);const le=$.getFrameExtents();if(r.multiply(le),s.copy($.mapSize),(r.x>u||r.y>u)&&(r.x>u&&(s.x=Math.floor(u/le.x),r.x=s.x*le.x,$.mapSize.x=s.x),r.y>u&&(s.y=Math.floor(u/le.y),r.y=s.y*le.y,$.mapSize.y=s.y)),$.map===null||U===!0||V===!0){const xe=this.type!==3?{minFilter:1003,magFilter:1003}:{};$.map!==null&&$.map.dispose(),$.map=new ni(r.x,r.y,xe),$.map.texture.name=ie.name+".shadowMap",$.camera.updateProjectionMatrix()}n.setRenderTarget($.map),n.clear();const he=$.getViewportCount();for(let xe=0;xe<he;xe++){const Be=$.getViewport(xe);a.set(s.x*Be.x,s.y*Be.y,s.x*Be.z,s.y*Be.w),G.viewport(a),$.updateMatrices(ie,xe),i=$.getFrustum(),v(A,P,$.camera,ie,this.type)}$.isPointLightShadow!==!0&&this.type===3&&M($,P),$.needsUpdate=!1}p=this.type,g.needsUpdate=!1,n.setRenderTarget(b,y,D)};function M(w,A){const P=e.update(_);h.defines.VSM_SAMPLES!==w.blurSamples&&(h.defines.VSM_SAMPLES=w.blurSamples,f.defines.VSM_SAMPLES=w.blurSamples,h.needsUpdate=!0,f.needsUpdate=!0),w.mapPass===null&&(w.mapPass=new ni(r.x,r.y)),h.uniforms.shadow_pass.value=w.map.texture,h.uniforms.resolution.value=w.mapSize,h.uniforms.radius.value=w.radius,n.setRenderTarget(w.mapPass),n.clear(),n.renderBufferDirect(A,null,P,h,_,null),f.uniforms.shadow_pass.value=w.mapPass.texture,f.uniforms.resolution.value=w.mapSize,f.uniforms.radius.value=w.radius,n.setRenderTarget(w.map),n.clear(),n.renderBufferDirect(A,null,P,f,_,null)}function x(w,A,P,b){let y=null;const D=P.isPointLight===!0?w.customDistanceMaterial:w.customDepthMaterial;if(D!==void 0)y=D;else if(y=P.isPointLight===!0?l:o,n.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){const G=y.uuid,U=A.uuid;let V=c[G];V===void 0&&(V={},c[G]=V);let Z=V[U];Z===void 0&&(Z=y.clone(),V[U]=Z,A.addEventListener("dispose",L)),y=Z}if(y.visible=A.visible,y.wireframe=A.wireframe,b===3?y.side=A.shadowSide!==null?A.shadowSide:A.side:y.side=A.shadowSide!==null?A.shadowSide:d[A.side],y.alphaMap=A.alphaMap,y.alphaTest=A.alphaTest,y.map=A.map,y.clipShadows=A.clipShadows,y.clippingPlanes=A.clippingPlanes,y.clipIntersection=A.clipIntersection,y.displacementMap=A.displacementMap,y.displacementScale=A.displacementScale,y.displacementBias=A.displacementBias,y.wireframeLinewidth=A.wireframeLinewidth,y.linewidth=A.linewidth,P.isPointLight===!0&&y.isMeshDistanceMaterial===!0){const G=n.properties.get(y);G.light=P}return y}function v(w,A,P,b,y){if(w.visible===!1)return;if(w.layers.test(A.layers)&&(w.isMesh||w.isLine||w.isPoints)&&(w.castShadow||w.receiveShadow&&y===3)&&(!w.frustumCulled||i.intersectsObject(w))){w.modelViewMatrix.multiplyMatrices(P.matrixWorldInverse,w.matrixWorld);const U=e.update(w),V=w.material;if(Array.isArray(V)){const Z=U.groups;for(let K=0,ie=Z.length;K<ie;K++){const $=Z[K],le=V[$.materialIndex];if(le&&le.visible){const he=x(w,le,b,y);w.onBeforeShadow(n,w,A,P,U,he,$),n.renderBufferDirect(P,null,U,he,w,$),w.onAfterShadow(n,w,A,P,U,he,$)}}}else if(V.visible){const Z=x(w,V,b,y);w.onBeforeShadow(n,w,A,P,U,Z,null),n.renderBufferDirect(P,null,U,Z,w,null),w.onAfterShadow(n,w,A,P,U,Z,null)}}const G=w.children;for(let U=0,V=G.length;U<V;U++)v(G[U],A,P,b,y)}function L(w){w.target.removeEventListener("dispose",L);for(const P in c){const b=c[P],y=w.target.uuid;y in b&&(b[y].dispose(),delete b[y])}}}const D0={0:1,2:6,4:7,3:5,1:0,6:2,7:4,5:3};function U0(n,e){function t(){let F=!1;const R=new ot;let C=null;const k=new ot(0,0,0,0);return{setMask:function(W){C!==W&&!F&&(n.colorMask(W,W,W,W),C=W)},setLocked:function(W){F=W},setClear:function(W,ee,se,ve,je){je===!0&&(W*=ve,ee*=ve,se*=ve),R.set(W,ee,se,ve),k.equals(R)===!1&&(n.clearColor(W,ee,se,ve),k.copy(R))},reset:function(){F=!1,C=null,k.set(-1,0,0,0)}}}function i(){let F=!1,R=!1,C=null,k=null,W=null;return{setReversed:function(ee){if(R!==ee){const se=e.get("EXT_clip_control");R?se.clipControlEXT(se.LOWER_LEFT_EXT,se.ZERO_TO_ONE_EXT):se.clipControlEXT(se.LOWER_LEFT_EXT,se.NEGATIVE_ONE_TO_ONE_EXT);const ve=W;W=null,this.setClear(ve)}R=ee},getReversed:function(){return R},setTest:function(ee){ee?ae(n.DEPTH_TEST):Ce(n.DEPTH_TEST)},setMask:function(ee){C!==ee&&!F&&(n.depthMask(ee),C=ee)},setFunc:function(ee){if(R&&(ee=D0[ee]),k!==ee){switch(ee){case 0:n.depthFunc(n.NEVER);break;case 1:n.depthFunc(n.ALWAYS);break;case 2:n.depthFunc(n.LESS);break;case 3:n.depthFunc(n.LEQUAL);break;case 4:n.depthFunc(n.EQUAL);break;case 5:n.depthFunc(n.GEQUAL);break;case 6:n.depthFunc(n.GREATER);break;case 7:n.depthFunc(n.NOTEQUAL);break;default:n.depthFunc(n.LEQUAL)}k=ee}},setLocked:function(ee){F=ee},setClear:function(ee){W!==ee&&(R&&(ee=1-ee),n.clearDepth(ee),W=ee)},reset:function(){F=!1,C=null,k=null,W=null,R=!1}}}function r(){let F=!1,R=null,C=null,k=null,W=null,ee=null,se=null,ve=null,je=null;return{setTest:function(Le){F||(Le?ae(n.STENCIL_TEST):Ce(n.STENCIL_TEST))},setMask:function(Le){R!==Le&&!F&&(n.stencilMask(Le),R=Le)},setFunc:function(Le,ft,ln){(C!==Le||k!==ft||W!==ln)&&(n.stencilFunc(Le,ft,ln),C=Le,k=ft,W=ln)},setOp:function(Le,ft,ln){(ee!==Le||se!==ft||ve!==ln)&&(n.stencilOp(Le,ft,ln),ee=Le,se=ft,ve=ln)},setLocked:function(Le){F=Le},setClear:function(Le){je!==Le&&(n.clearStencil(Le),je=Le)},reset:function(){F=!1,R=null,C=null,k=null,W=null,ee=null,se=null,ve=null,je=null}}}const s=new t,a=new i,o=new r,l=new WeakMap,c=new WeakMap;let u={},d={},h=new WeakMap,f=[],m=null,_=!1,g=null,p=null,M=null,x=null,v=null,L=null,w=null,A=new De(0,0,0),P=0,b=!1,y=null,D=null,G=null,U=null,V=null;const Z=n.getParameter(n.MAX_COMBINED_TEXTURE_IMAGE_UNITS);let K=!1,ie=0;const $=n.getParameter(n.VERSION);$.indexOf("WebGL")!==-1?(ie=parseFloat(/^WebGL (\d)/.exec($)[1]),K=ie>=1):$.indexOf("OpenGL ES")!==-1&&(ie=parseFloat(/^OpenGL ES (\d)/.exec($)[1]),K=ie>=2);let le=null,he={};const xe=n.getParameter(n.SCISSOR_BOX),Be=n.getParameter(n.VIEWPORT),Ke=new ot().fromArray(xe),j=new ot().fromArray(Be);function ne(F,R,C,k){const W=new Uint8Array(4),ee=n.createTexture();n.bindTexture(F,ee),n.texParameteri(F,n.TEXTURE_MIN_FILTER,n.NEAREST),n.texParameteri(F,n.TEXTURE_MAG_FILTER,n.NEAREST);for(let se=0;se<C;se++)F===n.TEXTURE_3D||F===n.TEXTURE_2D_ARRAY?n.texImage3D(R,0,n.RGBA,1,1,k,0,n.RGBA,n.UNSIGNED_BYTE,W):n.texImage2D(R+se,0,n.RGBA,1,1,0,n.RGBA,n.UNSIGNED_BYTE,W);return ee}const pe={};pe[n.TEXTURE_2D]=ne(n.TEXTURE_2D,n.TEXTURE_2D,1),pe[n.TEXTURE_CUBE_MAP]=ne(n.TEXTURE_CUBE_MAP,n.TEXTURE_CUBE_MAP_POSITIVE_X,6),pe[n.TEXTURE_2D_ARRAY]=ne(n.TEXTURE_2D_ARRAY,n.TEXTURE_2D_ARRAY,1,1),pe[n.TEXTURE_3D]=ne(n.TEXTURE_3D,n.TEXTURE_3D,1,1),s.setClear(0,0,0,1),a.setClear(1),o.setClear(0),ae(n.DEPTH_TEST),a.setFunc(3),Xe(!1),Ve(1),ae(n.CULL_FACE),O(0);function ae(F){u[F]!==!0&&(n.enable(F),u[F]=!0)}function Ce(F){u[F]!==!1&&(n.disable(F),u[F]=!1)}function Ie(F,R){return d[F]!==R?(n.bindFramebuffer(F,R),d[F]=R,F===n.DRAW_FRAMEBUFFER&&(d[n.FRAMEBUFFER]=R),F===n.FRAMEBUFFER&&(d[n.DRAW_FRAMEBUFFER]=R),!0):!1}function ke(F,R){let C=f,k=!1;if(F){C=h.get(R),C===void 0&&(C=[],h.set(R,C));const W=F.textures;if(C.length!==W.length||C[0]!==n.COLOR_ATTACHMENT0){for(let ee=0,se=W.length;ee<se;ee++)C[ee]=n.COLOR_ATTACHMENT0+ee;C.length=W.length,k=!0}}else C[0]!==n.BACK&&(C[0]=n.BACK,k=!0);k&&n.drawBuffers(C)}function lt(F){return m!==F?(n.useProgram(F),m=F,!0):!1}const $e={100:n.FUNC_ADD,101:n.FUNC_SUBTRACT,102:n.FUNC_REVERSE_SUBTRACT};$e[103]=n.MIN,$e[104]=n.MAX;const Ze={200:n.ZERO,201:n.ONE,202:n.SRC_COLOR,204:n.SRC_ALPHA,210:n.SRC_ALPHA_SATURATE,208:n.DST_COLOR,206:n.DST_ALPHA,203:n.ONE_MINUS_SRC_COLOR,205:n.ONE_MINUS_SRC_ALPHA,209:n.ONE_MINUS_DST_COLOR,207:n.ONE_MINUS_DST_ALPHA,211:n.CONSTANT_COLOR,212:n.ONE_MINUS_CONSTANT_COLOR,213:n.CONSTANT_ALPHA,214:n.ONE_MINUS_CONSTANT_ALPHA};function O(F,R,C,k,W,ee,se,ve,je,Le){if(F===0){_===!0&&(Ce(n.BLEND),_=!1);return}if(_===!1&&(ae(n.BLEND),_=!0),F!==5){if(F!==g||Le!==b){if((p!==100||v!==100)&&(n.blendEquation(n.FUNC_ADD),p=100,v=100),Le)switch(F){case 1:n.blendFuncSeparate(n.ONE,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.ONE,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFuncSeparate(n.ZERO,n.SRC_COLOR,n.ZERO,n.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case 1:n.blendFuncSeparate(n.SRC_ALPHA,n.ONE_MINUS_SRC_ALPHA,n.ONE,n.ONE_MINUS_SRC_ALPHA);break;case 2:n.blendFunc(n.SRC_ALPHA,n.ONE);break;case 3:n.blendFuncSeparate(n.ZERO,n.ONE_MINUS_SRC_COLOR,n.ZERO,n.ONE);break;case 4:n.blendFunc(n.ZERO,n.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}M=null,x=null,L=null,w=null,A.set(0,0,0),P=0,g=F,b=Le}return}W=W||R,ee=ee||C,se=se||k,(R!==p||W!==v)&&(n.blendEquationSeparate($e[R],$e[W]),p=R,v=W),(C!==M||k!==x||ee!==L||se!==w)&&(n.blendFuncSeparate(Ze[C],Ze[k],Ze[ee],Ze[se]),M=C,x=k,L=ee,w=se),(ve.equals(A)===!1||je!==P)&&(n.blendColor(ve.r,ve.g,ve.b,je),A.copy(ve),P=je),g=F,b=!1}function it(F,R){F.side===2?Ce(n.CULL_FACE):ae(n.CULL_FACE);let C=F.side===1;R&&(C=!C),Xe(C),F.blending===1&&F.transparent===!1?O(0):O(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),s.setMask(F.colorWrite);const k=F.stencilWrite;o.setTest(k),k&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),rt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?ae(n.SAMPLE_ALPHA_TO_COVERAGE):Ce(n.SAMPLE_ALPHA_TO_COVERAGE)}function Xe(F){y!==F&&(F?n.frontFace(n.CW):n.frontFace(n.CCW),y=F)}function Ve(F){F!==0?(ae(n.CULL_FACE),F!==D&&(F===1?n.cullFace(n.BACK):F===2?n.cullFace(n.FRONT):n.cullFace(n.FRONT_AND_BACK))):Ce(n.CULL_FACE),D=F}function Ae(F){F!==G&&(K&&n.lineWidth(F),G=F)}function rt(F,R,C){F?(ae(n.POLYGON_OFFSET_FILL),(U!==R||V!==C)&&(n.polygonOffset(R,C),U=R,V=C)):Ce(n.POLYGON_OFFSET_FILL)}function Se(F){F?ae(n.SCISSOR_TEST):Ce(n.SCISSOR_TEST)}function T(F){F===void 0&&(F=n.TEXTURE0+Z-1),le!==F&&(n.activeTexture(F),le=F)}function S(F,R,C){C===void 0&&(le===null?C=n.TEXTURE0+Z-1:C=le);let k=he[C];k===void 0&&(k={type:void 0,texture:void 0},he[C]=k),(k.type!==F||k.texture!==R)&&(le!==C&&(n.activeTexture(C),le=C),n.bindTexture(F,R||pe[F]),k.type=F,k.texture=R)}function H(){const F=he[le];F!==void 0&&F.type!==void 0&&(n.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function Q(){try{n.compressedTexImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function te(){try{n.compressedTexImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function J(){try{n.texSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Me(){try{n.texSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ce(){try{n.compressedTexSubImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function me(){try{n.compressedTexSubImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function qe(){try{n.texStorage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function re(){try{n.texStorage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ge(){try{n.texImage2D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Ue(){try{n.texImage3D.apply(n,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Fe(F){Ke.equals(F)===!1&&(n.scissor(F.x,F.y,F.z,F.w),Ke.copy(F))}function _e(F){j.equals(F)===!1&&(n.viewport(F.x,F.y,F.z,F.w),j.copy(F))}function Ye(F,R){let C=c.get(R);C===void 0&&(C=new WeakMap,c.set(R,C));let k=C.get(F);k===void 0&&(k=n.getUniformBlockIndex(R,F.name),C.set(F,k))}function Oe(F,R){const k=c.get(R).get(F);l.get(R)!==k&&(n.uniformBlockBinding(R,k,F.__bindingPointIndex),l.set(R,k))}function ct(){n.disable(n.BLEND),n.disable(n.CULL_FACE),n.disable(n.DEPTH_TEST),n.disable(n.POLYGON_OFFSET_FILL),n.disable(n.SCISSOR_TEST),n.disable(n.STENCIL_TEST),n.disable(n.SAMPLE_ALPHA_TO_COVERAGE),n.blendEquation(n.FUNC_ADD),n.blendFunc(n.ONE,n.ZERO),n.blendFuncSeparate(n.ONE,n.ZERO,n.ONE,n.ZERO),n.blendColor(0,0,0,0),n.colorMask(!0,!0,!0,!0),n.clearColor(0,0,0,0),n.depthMask(!0),n.depthFunc(n.LESS),a.setReversed(!1),n.clearDepth(1),n.stencilMask(4294967295),n.stencilFunc(n.ALWAYS,0,4294967295),n.stencilOp(n.KEEP,n.KEEP,n.KEEP),n.clearStencil(0),n.cullFace(n.BACK),n.frontFace(n.CCW),n.polygonOffset(0,0),n.activeTexture(n.TEXTURE0),n.bindFramebuffer(n.FRAMEBUFFER,null),n.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),n.bindFramebuffer(n.READ_FRAMEBUFFER,null),n.useProgram(null),n.lineWidth(1),n.scissor(0,0,n.canvas.width,n.canvas.height),n.viewport(0,0,n.canvas.width,n.canvas.height),u={},le=null,he={},d={},h=new WeakMap,f=[],m=null,_=!1,g=null,p=null,M=null,x=null,v=null,L=null,w=null,A=new De(0,0,0),P=0,b=!1,y=null,D=null,G=null,U=null,V=null,Ke.set(0,0,n.canvas.width,n.canvas.height),j.set(0,0,n.canvas.width,n.canvas.height),s.reset(),a.reset(),o.reset()}return{buffers:{color:s,depth:a,stencil:o},enable:ae,disable:Ce,bindFramebuffer:Ie,drawBuffers:ke,useProgram:lt,setBlending:O,setMaterial:it,setFlipSided:Xe,setCullFace:Ve,setLineWidth:Ae,setPolygonOffset:rt,setScissorTest:Se,activeTexture:T,bindTexture:S,unbindTexture:H,compressedTexImage2D:Q,compressedTexImage3D:te,texImage2D:ge,texImage3D:Ue,updateUBOMapping:Ye,uniformBlockBinding:Oe,texStorage2D:qe,texStorage3D:re,texSubImage2D:J,texSubImage3D:Me,compressedTexSubImage2D:ce,compressedTexSubImage3D:me,scissor:Fe,viewport:_e,reset:ct}}function Tc(n,e,t,i){const r=I0(i);switch(t){case 1021:return n*e;case 1024:return n*e;case 1025:return n*e*2;case 1028:return n*e/r.components*r.byteLength;case 1029:return n*e/r.components*r.byteLength;case 1030:return n*e*2/r.components*r.byteLength;case 1031:return n*e*2/r.components*r.byteLength;case 1022:return n*e*3/r.components*r.byteLength;case 1023:return n*e*4/r.components*r.byteLength;case 1033:return n*e*4/r.components*r.byteLength;case 33776:case 33777:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 33778:case 33779:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 35841:case 35843:return Math.max(n,16)*Math.max(e,8)/4;case 35840:case 35842:return Math.max(n,8)*Math.max(e,8)/2;case 36196:case 37492:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*8;case 37496:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37808:return Math.floor((n+3)/4)*Math.floor((e+3)/4)*16;case 37809:return Math.floor((n+4)/5)*Math.floor((e+3)/4)*16;case 37810:return Math.floor((n+4)/5)*Math.floor((e+4)/5)*16;case 37811:return Math.floor((n+5)/6)*Math.floor((e+4)/5)*16;case 37812:return Math.floor((n+5)/6)*Math.floor((e+5)/6)*16;case 37813:return Math.floor((n+7)/8)*Math.floor((e+4)/5)*16;case 37814:return Math.floor((n+7)/8)*Math.floor((e+5)/6)*16;case 37815:return Math.floor((n+7)/8)*Math.floor((e+7)/8)*16;case 37816:return Math.floor((n+9)/10)*Math.floor((e+4)/5)*16;case 37817:return Math.floor((n+9)/10)*Math.floor((e+5)/6)*16;case 37818:return Math.floor((n+9)/10)*Math.floor((e+7)/8)*16;case 37819:return Math.floor((n+9)/10)*Math.floor((e+9)/10)*16;case 37820:return Math.floor((n+11)/12)*Math.floor((e+9)/10)*16;case 37821:return Math.floor((n+11)/12)*Math.floor((e+11)/12)*16;case 36492:case 36494:case 36495:return Math.ceil(n/4)*Math.ceil(e/4)*16;case 36283:case 36284:return Math.ceil(n/4)*Math.ceil(e/4)*8;case 36285:case 36286:return Math.ceil(n/4)*Math.ceil(e/4)*16}throw new Error(`Unable to determine texture byte length for ${t} format.`)}function I0(n){switch(n){case 1009:case 1010:return{byteLength:1,components:1};case 1012:case 1011:case 1016:return{byteLength:2,components:1};case 1017:case 1018:return{byteLength:2,components:4};case 1014:case 1013:case 1015:return{byteLength:4,components:1};case 35902:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${n}.`)}function F0(n,e,t,i,r,s,a){const o=e.has("WEBGL_multisampled_render_to_texture")?e.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new We,u=new WeakMap;let d;const h=new WeakMap;let f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function m(T,S){return f?new OffscreenCanvas(T,S):us("canvas")}function _(T,S,H){let Q=1;const te=Se(T);if((te.width>H||te.height>H)&&(Q=H/Math.max(te.width,te.height)),Q<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){const J=Math.floor(Q*te.width),Me=Math.floor(Q*te.height);d===void 0&&(d=m(J,Me));const ce=S?m(J,Me):d;return ce.width=J,ce.height=Me,ce.getContext("2d").drawImage(T,0,0,J,Me),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+te.width+"x"+te.height+") to ("+J+"x"+Me+")."),ce}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+te.width+"x"+te.height+")."),T;return T}function g(T){return T.generateMipmaps}function p(T){n.generateMipmap(T)}function M(T){return T.isWebGLCubeRenderTarget?n.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?n.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?n.TEXTURE_2D_ARRAY:n.TEXTURE_2D}function x(T,S,H,Q,te=!1){if(T!==null){if(n[T]!==void 0)return n[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let J=S;if(S===n.RED&&(H===n.FLOAT&&(J=n.R32F),H===n.HALF_FLOAT&&(J=n.R16F),H===n.UNSIGNED_BYTE&&(J=n.R8)),S===n.RED_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.R8UI),H===n.UNSIGNED_SHORT&&(J=n.R16UI),H===n.UNSIGNED_INT&&(J=n.R32UI),H===n.BYTE&&(J=n.R8I),H===n.SHORT&&(J=n.R16I),H===n.INT&&(J=n.R32I)),S===n.RG&&(H===n.FLOAT&&(J=n.RG32F),H===n.HALF_FLOAT&&(J=n.RG16F),H===n.UNSIGNED_BYTE&&(J=n.RG8)),S===n.RG_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RG8UI),H===n.UNSIGNED_SHORT&&(J=n.RG16UI),H===n.UNSIGNED_INT&&(J=n.RG32UI),H===n.BYTE&&(J=n.RG8I),H===n.SHORT&&(J=n.RG16I),H===n.INT&&(J=n.RG32I)),S===n.RGB_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGB8UI),H===n.UNSIGNED_SHORT&&(J=n.RGB16UI),H===n.UNSIGNED_INT&&(J=n.RGB32UI),H===n.BYTE&&(J=n.RGB8I),H===n.SHORT&&(J=n.RGB16I),H===n.INT&&(J=n.RGB32I)),S===n.RGBA_INTEGER&&(H===n.UNSIGNED_BYTE&&(J=n.RGBA8UI),H===n.UNSIGNED_SHORT&&(J=n.RGBA16UI),H===n.UNSIGNED_INT&&(J=n.RGBA32UI),H===n.BYTE&&(J=n.RGBA8I),H===n.SHORT&&(J=n.RGBA16I),H===n.INT&&(J=n.RGBA32I)),S===n.RGB&&H===n.UNSIGNED_INT_5_9_9_9_REV&&(J=n.RGB9_E5),S===n.RGBA){const Me=te?wa:Qe.getTransfer(Q);H===n.FLOAT&&(J=n.RGBA32F),H===n.HALF_FLOAT&&(J=n.RGBA16F),H===n.UNSIGNED_BYTE&&(J=Me===ht?n.SRGB8_ALPHA8:n.RGBA8),H===n.UNSIGNED_SHORT_4_4_4_4&&(J=n.RGBA4),H===n.UNSIGNED_SHORT_5_5_5_1&&(J=n.RGB5_A1)}return(J===n.R16F||J===n.R32F||J===n.RG16F||J===n.RG32F||J===n.RGBA16F||J===n.RGBA32F)&&e.get("EXT_color_buffer_float"),J}function v(T,S){let H;return T?S===null||S===1014||S===1020?H=n.DEPTH24_STENCIL8:S===1015?H=n.DEPTH32F_STENCIL8:S===1012&&(H=n.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):S===null||S===1014||S===1020?H=n.DEPTH_COMPONENT24:S===1015?H=n.DEPTH_COMPONENT32F:S===1012&&(H=n.DEPTH_COMPONENT16),H}function L(T,S){return g(T)===!0||T.isFramebufferTexture&&T.minFilter!==1003&&T.minFilter!==1006?Math.log2(Math.max(S.width,S.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?S.mipmaps.length:1}function w(T){const S=T.target;S.removeEventListener("dispose",w),P(S),S.isVideoTexture&&u.delete(S)}function A(T){const S=T.target;S.removeEventListener("dispose",A),y(S)}function P(T){const S=i.get(T);if(S.__webglInit===void 0)return;const H=T.source,Q=h.get(H);if(Q){const te=Q[S.__cacheKey];te.usedTimes--,te.usedTimes===0&&b(T),Object.keys(Q).length===0&&h.delete(H)}i.remove(T)}function b(T){const S=i.get(T);n.deleteTexture(S.__webglTexture);const H=T.source,Q=h.get(H);delete Q[S.__cacheKey],a.memory.textures--}function y(T){const S=i.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),i.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Q=0;Q<6;Q++){if(Array.isArray(S.__webglFramebuffer[Q]))for(let te=0;te<S.__webglFramebuffer[Q].length;te++)n.deleteFramebuffer(S.__webglFramebuffer[Q][te]);else n.deleteFramebuffer(S.__webglFramebuffer[Q]);S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer[Q])}else{if(Array.isArray(S.__webglFramebuffer))for(let Q=0;Q<S.__webglFramebuffer.length;Q++)n.deleteFramebuffer(S.__webglFramebuffer[Q]);else n.deleteFramebuffer(S.__webglFramebuffer);if(S.__webglDepthbuffer&&n.deleteRenderbuffer(S.__webglDepthbuffer),S.__webglMultisampledFramebuffer&&n.deleteFramebuffer(S.__webglMultisampledFramebuffer),S.__webglColorRenderbuffer)for(let Q=0;Q<S.__webglColorRenderbuffer.length;Q++)S.__webglColorRenderbuffer[Q]&&n.deleteRenderbuffer(S.__webglColorRenderbuffer[Q]);S.__webglDepthRenderbuffer&&n.deleteRenderbuffer(S.__webglDepthRenderbuffer)}const H=T.textures;for(let Q=0,te=H.length;Q<te;Q++){const J=i.get(H[Q]);J.__webglTexture&&(n.deleteTexture(J.__webglTexture),a.memory.textures--),i.remove(H[Q])}i.remove(T)}let D=0;function G(){D=0}function U(){const T=D;return T>=r.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+r.maxTextures),D+=1,T}function V(T){const S=[];return S.push(T.wrapS),S.push(T.wrapT),S.push(T.wrapR||0),S.push(T.magFilter),S.push(T.minFilter),S.push(T.anisotropy),S.push(T.internalFormat),S.push(T.format),S.push(T.type),S.push(T.generateMipmaps),S.push(T.premultiplyAlpha),S.push(T.flipY),S.push(T.unpackAlignment),S.push(T.colorSpace),S.join()}function Z(T,S){const H=i.get(T);if(T.isVideoTexture&&Ae(T),T.isRenderTargetTexture===!1&&T.version>0&&H.__version!==T.version){const Q=T.image;if(Q===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Q.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{j(H,T,S);return}}t.bindTexture(n.TEXTURE_2D,H.__webglTexture,n.TEXTURE0+S)}function K(T,S){const H=i.get(T);if(T.version>0&&H.__version!==T.version){j(H,T,S);return}t.bindTexture(n.TEXTURE_2D_ARRAY,H.__webglTexture,n.TEXTURE0+S)}function ie(T,S){const H=i.get(T);if(T.version>0&&H.__version!==T.version){j(H,T,S);return}t.bindTexture(n.TEXTURE_3D,H.__webglTexture,n.TEXTURE0+S)}function $(T,S){const H=i.get(T);if(T.version>0&&H.__version!==T.version){ne(H,T,S);return}t.bindTexture(n.TEXTURE_CUBE_MAP,H.__webglTexture,n.TEXTURE0+S)}const le={1e3:n.REPEAT,1001:n.CLAMP_TO_EDGE,1002:n.MIRRORED_REPEAT},he={1003:n.NEAREST,1004:n.NEAREST_MIPMAP_NEAREST,1005:n.NEAREST_MIPMAP_LINEAR,1006:n.LINEAR,1007:n.LINEAR_MIPMAP_NEAREST,1008:n.LINEAR_MIPMAP_LINEAR},xe={512:n.NEVER,519:n.ALWAYS,513:n.LESS,515:n.LEQUAL,514:n.EQUAL,518:n.GEQUAL,516:n.GREATER,517:n.NOTEQUAL};function Be(T,S){if(S.type===1015&&e.has("OES_texture_float_linear")===!1&&(S.magFilter===1006||S.magFilter===1007||S.magFilter===1005||S.magFilter===1008||S.minFilter===1006||S.minFilter===1007||S.minFilter===1005||S.minFilter===1008)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),n.texParameteri(T,n.TEXTURE_WRAP_S,le[S.wrapS]),n.texParameteri(T,n.TEXTURE_WRAP_T,le[S.wrapT]),(T===n.TEXTURE_3D||T===n.TEXTURE_2D_ARRAY)&&n.texParameteri(T,n.TEXTURE_WRAP_R,le[S.wrapR]),n.texParameteri(T,n.TEXTURE_MAG_FILTER,he[S.magFilter]),n.texParameteri(T,n.TEXTURE_MIN_FILTER,he[S.minFilter]),S.compareFunction&&(n.texParameteri(T,n.TEXTURE_COMPARE_MODE,n.COMPARE_REF_TO_TEXTURE),n.texParameteri(T,n.TEXTURE_COMPARE_FUNC,xe[S.compareFunction])),e.has("EXT_texture_filter_anisotropic")===!0){if(S.magFilter===1003||S.minFilter!==1005&&S.minFilter!==1008||S.type===1015&&e.has("OES_texture_float_linear")===!1)return;if(S.anisotropy>1||i.get(S).__currentAnisotropy){const H=e.get("EXT_texture_filter_anisotropic");n.texParameterf(T,H.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(S.anisotropy,r.getMaxAnisotropy())),i.get(S).__currentAnisotropy=S.anisotropy}}}function Ke(T,S){let H=!1;T.__webglInit===void 0&&(T.__webglInit=!0,S.addEventListener("dispose",w));const Q=S.source;let te=h.get(Q);te===void 0&&(te={},h.set(Q,te));const J=V(S);if(J!==T.__cacheKey){te[J]===void 0&&(te[J]={texture:n.createTexture(),usedTimes:0},a.memory.textures++,H=!0),te[J].usedTimes++;const Me=te[T.__cacheKey];Me!==void 0&&(te[T.__cacheKey].usedTimes--,Me.usedTimes===0&&b(S)),T.__cacheKey=J,T.__webglTexture=te[J].texture}return H}function j(T,S,H){let Q=n.TEXTURE_2D;(S.isDataArrayTexture||S.isCompressedArrayTexture)&&(Q=n.TEXTURE_2D_ARRAY),S.isData3DTexture&&(Q=n.TEXTURE_3D);const te=Ke(T,S),J=S.source;t.bindTexture(Q,T.__webglTexture,n.TEXTURE0+H);const Me=i.get(J);if(J.version!==Me.__version||te===!0){t.activeTexture(n.TEXTURE0+H);const ce=Qe.getPrimaries(Qe.workingColorSpace),me=S.colorSpace===mi?null:Qe.getPrimaries(S.colorSpace),qe=S.colorSpace===mi||ce===me?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,qe);let re=_(S.image,!1,r.maxTextureSize);re=rt(S,re);const ge=s.convert(S.format,S.colorSpace),Ue=s.convert(S.type);let Fe=x(S.internalFormat,ge,Ue,S.colorSpace,S.isVideoTexture);Be(Q,S);let _e;const Ye=S.mipmaps,Oe=S.isVideoTexture!==!0,ct=Me.__version===void 0||te===!0,F=J.dataReady,R=L(S,re);if(S.isDepthTexture)Fe=v(S.format===1027,S.type),ct&&(Oe?t.texStorage2D(n.TEXTURE_2D,1,Fe,re.width,re.height):t.texImage2D(n.TEXTURE_2D,0,Fe,re.width,re.height,0,ge,Ue,null));else if(S.isDataTexture)if(Ye.length>0){Oe&&ct&&t.texStorage2D(n.TEXTURE_2D,R,Fe,Ye[0].width,Ye[0].height);for(let C=0,k=Ye.length;C<k;C++)_e=Ye[C],Oe?F&&t.texSubImage2D(n.TEXTURE_2D,C,0,0,_e.width,_e.height,ge,Ue,_e.data):t.texImage2D(n.TEXTURE_2D,C,Fe,_e.width,_e.height,0,ge,Ue,_e.data);S.generateMipmaps=!1}else Oe?(ct&&t.texStorage2D(n.TEXTURE_2D,R,Fe,re.width,re.height),F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,re.width,re.height,ge,Ue,re.data)):t.texImage2D(n.TEXTURE_2D,0,Fe,re.width,re.height,0,ge,Ue,re.data);else if(S.isCompressedTexture)if(S.isCompressedArrayTexture){Oe&&ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,R,Fe,Ye[0].width,Ye[0].height,re.depth);for(let C=0,k=Ye.length;C<k;C++)if(_e=Ye[C],S.format!==1023)if(ge!==null)if(Oe){if(F)if(S.layerUpdates.size>0){const W=Tc(_e.width,_e.height,S.format,S.type);for(const ee of S.layerUpdates){const se=_e.data.subarray(ee*W/_e.data.BYTES_PER_ELEMENT,(ee+1)*W/_e.data.BYTES_PER_ELEMENT);t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,C,0,0,ee,_e.width,_e.height,1,ge,se)}S.clearLayerUpdates()}else t.compressedTexSubImage3D(n.TEXTURE_2D_ARRAY,C,0,0,0,_e.width,_e.height,re.depth,ge,_e.data)}else t.compressedTexImage3D(n.TEXTURE_2D_ARRAY,C,Fe,_e.width,_e.height,re.depth,0,_e.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Oe?F&&t.texSubImage3D(n.TEXTURE_2D_ARRAY,C,0,0,0,_e.width,_e.height,re.depth,ge,Ue,_e.data):t.texImage3D(n.TEXTURE_2D_ARRAY,C,Fe,_e.width,_e.height,re.depth,0,ge,Ue,_e.data)}else{Oe&&ct&&t.texStorage2D(n.TEXTURE_2D,R,Fe,Ye[0].width,Ye[0].height);for(let C=0,k=Ye.length;C<k;C++)_e=Ye[C],S.format!==1023?ge!==null?Oe?F&&t.compressedTexSubImage2D(n.TEXTURE_2D,C,0,0,_e.width,_e.height,ge,_e.data):t.compressedTexImage2D(n.TEXTURE_2D,C,Fe,_e.width,_e.height,0,_e.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Oe?F&&t.texSubImage2D(n.TEXTURE_2D,C,0,0,_e.width,_e.height,ge,Ue,_e.data):t.texImage2D(n.TEXTURE_2D,C,Fe,_e.width,_e.height,0,ge,Ue,_e.data)}else if(S.isDataArrayTexture)if(Oe){if(ct&&t.texStorage3D(n.TEXTURE_2D_ARRAY,R,Fe,re.width,re.height,re.depth),F)if(S.layerUpdates.size>0){const C=Tc(re.width,re.height,S.format,S.type);for(const k of S.layerUpdates){const W=re.data.subarray(k*C/re.data.BYTES_PER_ELEMENT,(k+1)*C/re.data.BYTES_PER_ELEMENT);t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,k,re.width,re.height,1,ge,Ue,W)}S.clearLayerUpdates()}else t.texSubImage3D(n.TEXTURE_2D_ARRAY,0,0,0,0,re.width,re.height,re.depth,ge,Ue,re.data)}else t.texImage3D(n.TEXTURE_2D_ARRAY,0,Fe,re.width,re.height,re.depth,0,ge,Ue,re.data);else if(S.isData3DTexture)Oe?(ct&&t.texStorage3D(n.TEXTURE_3D,R,Fe,re.width,re.height,re.depth),F&&t.texSubImage3D(n.TEXTURE_3D,0,0,0,0,re.width,re.height,re.depth,ge,Ue,re.data)):t.texImage3D(n.TEXTURE_3D,0,Fe,re.width,re.height,re.depth,0,ge,Ue,re.data);else if(S.isFramebufferTexture){if(ct)if(Oe)t.texStorage2D(n.TEXTURE_2D,R,Fe,re.width,re.height);else{let C=re.width,k=re.height;for(let W=0;W<R;W++)t.texImage2D(n.TEXTURE_2D,W,Fe,C,k,0,ge,Ue,null),C>>=1,k>>=1}}else if(Ye.length>0){if(Oe&&ct){const C=Se(Ye[0]);t.texStorage2D(n.TEXTURE_2D,R,Fe,C.width,C.height)}for(let C=0,k=Ye.length;C<k;C++)_e=Ye[C],Oe?F&&t.texSubImage2D(n.TEXTURE_2D,C,0,0,ge,Ue,_e):t.texImage2D(n.TEXTURE_2D,C,Fe,ge,Ue,_e);S.generateMipmaps=!1}else if(Oe){if(ct){const C=Se(re);t.texStorage2D(n.TEXTURE_2D,R,Fe,C.width,C.height)}F&&t.texSubImage2D(n.TEXTURE_2D,0,0,0,ge,Ue,re)}else t.texImage2D(n.TEXTURE_2D,0,Fe,ge,Ue,re);g(S)&&p(Q),Me.__version=J.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function ne(T,S,H){if(S.image.length!==6)return;const Q=Ke(T,S),te=S.source;t.bindTexture(n.TEXTURE_CUBE_MAP,T.__webglTexture,n.TEXTURE0+H);const J=i.get(te);if(te.version!==J.__version||Q===!0){t.activeTexture(n.TEXTURE0+H);const Me=Qe.getPrimaries(Qe.workingColorSpace),ce=S.colorSpace===mi?null:Qe.getPrimaries(S.colorSpace),me=S.colorSpace===mi||Me===ce?n.NONE:n.BROWSER_DEFAULT_WEBGL;n.pixelStorei(n.UNPACK_FLIP_Y_WEBGL,S.flipY),n.pixelStorei(n.UNPACK_PREMULTIPLY_ALPHA_WEBGL,S.premultiplyAlpha),n.pixelStorei(n.UNPACK_ALIGNMENT,S.unpackAlignment),n.pixelStorei(n.UNPACK_COLORSPACE_CONVERSION_WEBGL,me);const qe=S.isCompressedTexture||S.image[0].isCompressedTexture,re=S.image[0]&&S.image[0].isDataTexture,ge=[];for(let k=0;k<6;k++)!qe&&!re?ge[k]=_(S.image[k],!0,r.maxCubemapSize):ge[k]=re?S.image[k].image:S.image[k],ge[k]=rt(S,ge[k]);const Ue=ge[0],Fe=s.convert(S.format,S.colorSpace),_e=s.convert(S.type),Ye=x(S.internalFormat,Fe,_e,S.colorSpace),Oe=S.isVideoTexture!==!0,ct=J.__version===void 0||Q===!0,F=te.dataReady;let R=L(S,Ue);Be(n.TEXTURE_CUBE_MAP,S);let C;if(qe){Oe&&ct&&t.texStorage2D(n.TEXTURE_CUBE_MAP,R,Ye,Ue.width,Ue.height);for(let k=0;k<6;k++){C=ge[k].mipmaps;for(let W=0;W<C.length;W++){const ee=C[W];S.format!==1023?Fe!==null?Oe?F&&t.compressedTexSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,W,0,0,ee.width,ee.height,Fe,ee.data):t.compressedTexImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,W,Ye,ee.width,ee.height,0,ee.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Oe?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,W,0,0,ee.width,ee.height,Fe,_e,ee.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,W,Ye,ee.width,ee.height,0,Fe,_e,ee.data)}}}else{if(C=S.mipmaps,Oe&&ct){C.length>0&&R++;const k=Se(ge[0]);t.texStorage2D(n.TEXTURE_CUBE_MAP,R,Ye,k.width,k.height)}for(let k=0;k<6;k++)if(re){Oe?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,ge[k].width,ge[k].height,Fe,_e,ge[k].data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Ye,ge[k].width,ge[k].height,0,Fe,_e,ge[k].data);for(let W=0;W<C.length;W++){const se=C[W].image[k].image;Oe?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,W+1,0,0,se.width,se.height,Fe,_e,se.data):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,W+1,Ye,se.width,se.height,0,Fe,_e,se.data)}}else{Oe?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,0,0,Fe,_e,ge[k]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,0,Ye,Fe,_e,ge[k]);for(let W=0;W<C.length;W++){const ee=C[W];Oe?F&&t.texSubImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,W+1,0,0,Fe,_e,ee.image[k]):t.texImage2D(n.TEXTURE_CUBE_MAP_POSITIVE_X+k,W+1,Ye,Fe,_e,ee.image[k])}}}g(S)&&p(n.TEXTURE_CUBE_MAP),J.__version=te.version,S.onUpdate&&S.onUpdate(S)}T.__version=S.version}function pe(T,S,H,Q,te,J){const Me=s.convert(H.format,H.colorSpace),ce=s.convert(H.type),me=x(H.internalFormat,Me,ce,H.colorSpace),qe=i.get(S),re=i.get(H);if(re.__renderTarget=S,!qe.__hasExternalTextures){const ge=Math.max(1,S.width>>J),Ue=Math.max(1,S.height>>J);te===n.TEXTURE_3D||te===n.TEXTURE_2D_ARRAY?t.texImage3D(te,J,me,ge,Ue,S.depth,0,Me,ce,null):t.texImage2D(te,J,me,ge,Ue,0,Me,ce,null)}t.bindFramebuffer(n.FRAMEBUFFER,T),Ve(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,Q,te,re.__webglTexture,0,Xe(S)):(te===n.TEXTURE_2D||te>=n.TEXTURE_CUBE_MAP_POSITIVE_X&&te<=n.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&n.framebufferTexture2D(n.FRAMEBUFFER,Q,te,re.__webglTexture,J),t.bindFramebuffer(n.FRAMEBUFFER,null)}function ae(T,S,H){if(n.bindRenderbuffer(n.RENDERBUFFER,T),S.depthBuffer){const Q=S.depthTexture,te=Q&&Q.isDepthTexture?Q.type:null,J=v(S.stencilBuffer,te),Me=S.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,ce=Xe(S);Ve(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,ce,J,S.width,S.height):H?n.renderbufferStorageMultisample(n.RENDERBUFFER,ce,J,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,J,S.width,S.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,Me,n.RENDERBUFFER,T)}else{const Q=S.textures;for(let te=0;te<Q.length;te++){const J=Q[te],Me=s.convert(J.format,J.colorSpace),ce=s.convert(J.type),me=x(J.internalFormat,Me,ce,J.colorSpace),qe=Xe(S);H&&Ve(S)===!1?n.renderbufferStorageMultisample(n.RENDERBUFFER,qe,me,S.width,S.height):Ve(S)?o.renderbufferStorageMultisampleEXT(n.RENDERBUFFER,qe,me,S.width,S.height):n.renderbufferStorage(n.RENDERBUFFER,me,S.width,S.height)}}n.bindRenderbuffer(n.RENDERBUFFER,null)}function Ce(T,S){if(S&&S.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(t.bindFramebuffer(n.FRAMEBUFFER,T),!(S.depthTexture&&S.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");const Q=i.get(S.depthTexture);Q.__renderTarget=S,(!Q.__webglTexture||S.depthTexture.image.width!==S.width||S.depthTexture.image.height!==S.height)&&(S.depthTexture.image.width=S.width,S.depthTexture.image.height=S.height,S.depthTexture.needsUpdate=!0),Z(S.depthTexture,0);const te=Q.__webglTexture,J=Xe(S);if(S.depthTexture.format===1026)Ve(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_ATTACHMENT,n.TEXTURE_2D,te,0);else if(S.depthTexture.format===1027)Ve(S)?o.framebufferTexture2DMultisampleEXT(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0,J):n.framebufferTexture2D(n.FRAMEBUFFER,n.DEPTH_STENCIL_ATTACHMENT,n.TEXTURE_2D,te,0);else throw new Error("Unknown depthTexture format")}function Ie(T){const S=i.get(T),H=T.isWebGLCubeRenderTarget===!0;if(S.__boundDepthTexture!==T.depthTexture){const Q=T.depthTexture;if(S.__depthDisposeCallback&&S.__depthDisposeCallback(),Q){const te=()=>{delete S.__boundDepthTexture,delete S.__depthDisposeCallback,Q.removeEventListener("dispose",te)};Q.addEventListener("dispose",te),S.__depthDisposeCallback=te}S.__boundDepthTexture=Q}if(T.depthTexture&&!S.__autoAllocateDepthBuffer){if(H)throw new Error("target.depthTexture not supported in Cube render targets");Ce(S.__webglFramebuffer,T)}else if(H){S.__webglDepthbuffer=[];for(let Q=0;Q<6;Q++)if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer[Q]),S.__webglDepthbuffer[Q]===void 0)S.__webglDepthbuffer[Q]=n.createRenderbuffer(),ae(S.__webglDepthbuffer[Q],T,!1);else{const te=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,J=S.__webglDepthbuffer[Q];n.bindRenderbuffer(n.RENDERBUFFER,J),n.framebufferRenderbuffer(n.FRAMEBUFFER,te,n.RENDERBUFFER,J)}}else if(t.bindFramebuffer(n.FRAMEBUFFER,S.__webglFramebuffer),S.__webglDepthbuffer===void 0)S.__webglDepthbuffer=n.createRenderbuffer(),ae(S.__webglDepthbuffer,T,!1);else{const Q=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,te=S.__webglDepthbuffer;n.bindRenderbuffer(n.RENDERBUFFER,te),n.framebufferRenderbuffer(n.FRAMEBUFFER,Q,n.RENDERBUFFER,te)}t.bindFramebuffer(n.FRAMEBUFFER,null)}function ke(T,S,H){const Q=i.get(T);S!==void 0&&pe(Q.__webglFramebuffer,T,T.texture,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,0),H!==void 0&&Ie(T)}function lt(T){const S=T.texture,H=i.get(T),Q=i.get(S);T.addEventListener("dispose",A);const te=T.textures,J=T.isWebGLCubeRenderTarget===!0,Me=te.length>1;if(Me||(Q.__webglTexture===void 0&&(Q.__webglTexture=n.createTexture()),Q.__version=S.version,a.memory.textures++),J){H.__webglFramebuffer=[];for(let ce=0;ce<6;ce++)if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer[ce]=[];for(let me=0;me<S.mipmaps.length;me++)H.__webglFramebuffer[ce][me]=n.createFramebuffer()}else H.__webglFramebuffer[ce]=n.createFramebuffer()}else{if(S.mipmaps&&S.mipmaps.length>0){H.__webglFramebuffer=[];for(let ce=0;ce<S.mipmaps.length;ce++)H.__webglFramebuffer[ce]=n.createFramebuffer()}else H.__webglFramebuffer=n.createFramebuffer();if(Me)for(let ce=0,me=te.length;ce<me;ce++){const qe=i.get(te[ce]);qe.__webglTexture===void 0&&(qe.__webglTexture=n.createTexture(),a.memory.textures++)}if(T.samples>0&&Ve(T)===!1){H.__webglMultisampledFramebuffer=n.createFramebuffer(),H.__webglColorRenderbuffer=[],t.bindFramebuffer(n.FRAMEBUFFER,H.__webglMultisampledFramebuffer);for(let ce=0;ce<te.length;ce++){const me=te[ce];H.__webglColorRenderbuffer[ce]=n.createRenderbuffer(),n.bindRenderbuffer(n.RENDERBUFFER,H.__webglColorRenderbuffer[ce]);const qe=s.convert(me.format,me.colorSpace),re=s.convert(me.type),ge=x(me.internalFormat,qe,re,me.colorSpace,T.isXRRenderTarget===!0),Ue=Xe(T);n.renderbufferStorageMultisample(n.RENDERBUFFER,Ue,ge,T.width,T.height),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+ce,n.RENDERBUFFER,H.__webglColorRenderbuffer[ce])}n.bindRenderbuffer(n.RENDERBUFFER,null),T.depthBuffer&&(H.__webglDepthRenderbuffer=n.createRenderbuffer(),ae(H.__webglDepthRenderbuffer,T,!0)),t.bindFramebuffer(n.FRAMEBUFFER,null)}}if(J){t.bindTexture(n.TEXTURE_CUBE_MAP,Q.__webglTexture),Be(n.TEXTURE_CUBE_MAP,S);for(let ce=0;ce<6;ce++)if(S.mipmaps&&S.mipmaps.length>0)for(let me=0;me<S.mipmaps.length;me++)pe(H.__webglFramebuffer[ce][me],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,me);else pe(H.__webglFramebuffer[ce],T,S,n.COLOR_ATTACHMENT0,n.TEXTURE_CUBE_MAP_POSITIVE_X+ce,0);g(S)&&p(n.TEXTURE_CUBE_MAP),t.unbindTexture()}else if(Me){for(let ce=0,me=te.length;ce<me;ce++){const qe=te[ce],re=i.get(qe);t.bindTexture(n.TEXTURE_2D,re.__webglTexture),Be(n.TEXTURE_2D,qe),pe(H.__webglFramebuffer,T,qe,n.COLOR_ATTACHMENT0+ce,n.TEXTURE_2D,0),g(qe)&&p(n.TEXTURE_2D)}t.unbindTexture()}else{let ce=n.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ce=T.isWebGL3DRenderTarget?n.TEXTURE_3D:n.TEXTURE_2D_ARRAY),t.bindTexture(ce,Q.__webglTexture),Be(ce,S),S.mipmaps&&S.mipmaps.length>0)for(let me=0;me<S.mipmaps.length;me++)pe(H.__webglFramebuffer[me],T,S,n.COLOR_ATTACHMENT0,ce,me);else pe(H.__webglFramebuffer,T,S,n.COLOR_ATTACHMENT0,ce,0);g(S)&&p(ce),t.unbindTexture()}T.depthBuffer&&Ie(T)}function $e(T){const S=T.textures;for(let H=0,Q=S.length;H<Q;H++){const te=S[H];if(g(te)){const J=M(T),Me=i.get(te).__webglTexture;t.bindTexture(J,Me),p(J),t.unbindTexture()}}}const Ze=[],O=[];function it(T){if(T.samples>0){if(Ve(T)===!1){const S=T.textures,H=T.width,Q=T.height;let te=n.COLOR_BUFFER_BIT;const J=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT,Me=i.get(T),ce=S.length>1;if(ce)for(let me=0;me<S.length;me++)t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,null),t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,null,0);t.bindFramebuffer(n.READ_FRAMEBUFFER,Me.__webglMultisampledFramebuffer),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglFramebuffer);for(let me=0;me<S.length;me++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(te|=n.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(te|=n.STENCIL_BUFFER_BIT)),ce){n.framebufferRenderbuffer(n.READ_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.RENDERBUFFER,Me.__webglColorRenderbuffer[me]);const qe=i.get(S[me]).__webglTexture;n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0,n.TEXTURE_2D,qe,0)}n.blitFramebuffer(0,0,H,Q,0,0,H,Q,te,n.NEAREST),l===!0&&(Ze.length=0,O.length=0,Ze.push(n.COLOR_ATTACHMENT0+me),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ze.push(J),O.push(J),n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,O)),n.invalidateFramebuffer(n.READ_FRAMEBUFFER,Ze))}if(t.bindFramebuffer(n.READ_FRAMEBUFFER,null),t.bindFramebuffer(n.DRAW_FRAMEBUFFER,null),ce)for(let me=0;me<S.length;me++){t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglMultisampledFramebuffer),n.framebufferRenderbuffer(n.FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.RENDERBUFFER,Me.__webglColorRenderbuffer[me]);const qe=i.get(S[me]).__webglTexture;t.bindFramebuffer(n.FRAMEBUFFER,Me.__webglFramebuffer),n.framebufferTexture2D(n.DRAW_FRAMEBUFFER,n.COLOR_ATTACHMENT0+me,n.TEXTURE_2D,qe,0)}t.bindFramebuffer(n.DRAW_FRAMEBUFFER,Me.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){const S=T.stencilBuffer?n.DEPTH_STENCIL_ATTACHMENT:n.DEPTH_ATTACHMENT;n.invalidateFramebuffer(n.DRAW_FRAMEBUFFER,[S])}}}function Xe(T){return Math.min(r.maxSamples,T.samples)}function Ve(T){const S=i.get(T);return T.samples>0&&e.has("WEBGL_multisampled_render_to_texture")===!0&&S.__useRenderToTexture!==!1}function Ae(T){const S=a.render.frame;u.get(T)!==S&&(u.set(T,S),T.update())}function rt(T,S){const H=T.colorSpace,Q=T.format,te=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||H!==Tr&&H!==mi&&(Qe.getTransfer(H)===ht?(Q!==1023||te!==1009)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",H)),S}function Se(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=U,this.resetTextureUnits=G,this.setTexture2D=Z,this.setTexture2DArray=K,this.setTexture3D=ie,this.setTextureCube=$,this.rebindTextures=ke,this.setupRenderTarget=lt,this.updateRenderTargetMipmap=$e,this.updateMultisampleRenderTarget=it,this.setupDepthRenderbuffer=Ie,this.setupFrameBufferTexture=pe,this.useMultisampledRTT=Ve}function N0(n,e){function t(i,r=mi){let s;const a=Qe.getTransfer(r);if(i===1009)return n.UNSIGNED_BYTE;if(i===1017)return n.UNSIGNED_SHORT_4_4_4_4;if(i===1018)return n.UNSIGNED_SHORT_5_5_5_1;if(i===35902)return n.UNSIGNED_INT_5_9_9_9_REV;if(i===1010)return n.BYTE;if(i===1011)return n.SHORT;if(i===1012)return n.UNSIGNED_SHORT;if(i===1013)return n.INT;if(i===1014)return n.UNSIGNED_INT;if(i===1015)return n.FLOAT;if(i===1016)return n.HALF_FLOAT;if(i===1021)return n.ALPHA;if(i===1022)return n.RGB;if(i===1023)return n.RGBA;if(i===1024)return n.LUMINANCE;if(i===1025)return n.LUMINANCE_ALPHA;if(i===1026)return n.DEPTH_COMPONENT;if(i===1027)return n.DEPTH_STENCIL;if(i===1028)return n.RED;if(i===1029)return n.RED_INTEGER;if(i===1030)return n.RG;if(i===1031)return n.RG_INTEGER;if(i===1033)return n.RGBA_INTEGER;if(i===33776||i===33777||i===33778||i===33779)if(a===ht)if(s=e.get("WEBGL_compressed_texture_s3tc_srgb"),s!==null){if(i===33776)return s.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(i===33777)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(i===33778)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(i===33779)return s.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(s=e.get("WEBGL_compressed_texture_s3tc"),s!==null){if(i===33776)return s.COMPRESSED_RGB_S3TC_DXT1_EXT;if(i===33777)return s.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(i===33778)return s.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(i===33779)return s.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(i===35840||i===35841||i===35842||i===35843)if(s=e.get("WEBGL_compressed_texture_pvrtc"),s!==null){if(i===35840)return s.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(i===35841)return s.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(i===35842)return s.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(i===35843)return s.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(i===36196||i===37492||i===37496)if(s=e.get("WEBGL_compressed_texture_etc"),s!==null){if(i===36196||i===37492)return a===ht?s.COMPRESSED_SRGB8_ETC2:s.COMPRESSED_RGB8_ETC2;if(i===37496)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:s.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(i===37808||i===37809||i===37810||i===37811||i===37812||i===37813||i===37814||i===37815||i===37816||i===37817||i===37818||i===37819||i===37820||i===37821)if(s=e.get("WEBGL_compressed_texture_astc"),s!==null){if(i===37808)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:s.COMPRESSED_RGBA_ASTC_4x4_KHR;if(i===37809)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:s.COMPRESSED_RGBA_ASTC_5x4_KHR;if(i===37810)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:s.COMPRESSED_RGBA_ASTC_5x5_KHR;if(i===37811)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:s.COMPRESSED_RGBA_ASTC_6x5_KHR;if(i===37812)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:s.COMPRESSED_RGBA_ASTC_6x6_KHR;if(i===37813)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:s.COMPRESSED_RGBA_ASTC_8x5_KHR;if(i===37814)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:s.COMPRESSED_RGBA_ASTC_8x6_KHR;if(i===37815)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:s.COMPRESSED_RGBA_ASTC_8x8_KHR;if(i===37816)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:s.COMPRESSED_RGBA_ASTC_10x5_KHR;if(i===37817)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:s.COMPRESSED_RGBA_ASTC_10x6_KHR;if(i===37818)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:s.COMPRESSED_RGBA_ASTC_10x8_KHR;if(i===37819)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:s.COMPRESSED_RGBA_ASTC_10x10_KHR;if(i===37820)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:s.COMPRESSED_RGBA_ASTC_12x10_KHR;if(i===37821)return a===ht?s.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:s.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(i===36492||i===36494||i===36495)if(s=e.get("EXT_texture_compression_bptc"),s!==null){if(i===36492)return a===ht?s.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:s.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(i===36494)return s.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(i===36495)return s.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(i===36283||i===36284||i===36285||i===36286)if(s=e.get("EXT_texture_compression_rgtc"),s!==null){if(i===36492)return s.COMPRESSED_RED_RGTC1_EXT;if(i===36284)return s.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(i===36285)return s.COMPRESSED_RED_GREEN_RGTC2_EXT;if(i===36286)return s.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return i===1020?n.UNSIGNED_INT_24_8:n[i]!==void 0?n[i]:null}return{convert:t}}class k0 extends vn{constructor(e=[]){super(),this.isArrayCamera=!0,this.cameras=e}}class gi extends wt{constructor(){super(),this.isGroup=!0,this.type="Group"}}const O0={type:"move"};class uo{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new gi,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new gi,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new N,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new N),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new gi,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new N,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new N),this._grip}dispatchEvent(e){return this._targetRay!==null&&this._targetRay.dispatchEvent(e),this._grip!==null&&this._grip.dispatchEvent(e),this._hand!==null&&this._hand.dispatchEvent(e),this}connect(e){if(e&&e.hand){const t=this._hand;if(t)for(const i of e.hand.values())this._getHandJoint(t,i)}return this.dispatchEvent({type:"connected",data:e}),this}disconnect(e){return this.dispatchEvent({type:"disconnected",data:e}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(e,t,i){let r=null,s=null,a=null;const o=this._targetRay,l=this._grip,c=this._hand;if(e&&t.session.visibilityState!=="visible-blurred"){if(c&&e.hand){a=!0;for(const _ of e.hand.values()){const g=t.getJointPose(_,i),p=this._getHandJoint(c,_);g!==null&&(p.matrix.fromArray(g.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=g.radius),p.visible=g!==null}const u=c.joints["index-finger-tip"],d=c.joints["thumb-tip"],h=u.position.distanceTo(d.position),f=.02,m=.005;c.inputState.pinching&&h>f+m?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:e.handedness,target:this})):!c.inputState.pinching&&h<=f-m&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:e.handedness,target:this}))}else l!==null&&e.gripSpace&&(s=t.getPose(e.gripSpace,i),s!==null&&(l.matrix.fromArray(s.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,s.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(s.linearVelocity)):l.hasLinearVelocity=!1,s.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(s.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(r=t.getPose(e.targetRaySpace,i),r===null&&s!==null&&(r=s),r!==null&&(o.matrix.fromArray(r.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,r.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(r.linearVelocity)):o.hasLinearVelocity=!1,r.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(r.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(O0)))}return o!==null&&(o.visible=r!==null),l!==null&&(l.visible=s!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(e,t){if(e.joints[t.jointName]===void 0){const i=new gi;i.matrixAutoUpdate=!1,i.visible=!1,e.joints[t.jointName]=i,e.add(i)}return e.joints[t.jointName]}}const B0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,z0=`
uniform sampler2DArray depthColor;
uniform float depthWidth;
uniform float depthHeight;

void main() {

	vec2 coord = vec2( gl_FragCoord.x / depthWidth, gl_FragCoord.y / depthHeight );

	if ( coord.x >= 1.0 ) {

		gl_FragDepth = texture( depthColor, vec3( coord.x - 1.0, coord.y, 1 ) ).r;

	} else {

		gl_FragDepth = texture( depthColor, vec3( coord.x, coord.y, 0 ) ).r;

	}

}`;class G0{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(e,t,i){if(this.texture===null){const r=new Tt,s=e.properties.get(r);s.__webglTexture=t.texture,(t.depthNear!=i.depthNear||t.depthFar!=i.depthFar)&&(this.depthNear=t.depthNear,this.depthFar=t.depthFar),this.texture=r}}getMesh(e){if(this.texture!==null&&this.mesh===null){const t=e.cameras[0].viewport,i=new Zt({vertexShader:B0,fragmentShader:z0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:t.z},depthHeight:{value:t.w}}});this.mesh=new Je(new Nt(20,20),i)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}}class H0 extends Rr{constructor(e,t){super();const i=this;let r=null,s=1,a=null,o="local-floor",l=1,c=null,u=null,d=null,h=null,f=null,m=null;const _=new G0,g=t.getContextAttributes();let p=null,M=null;const x=[],v=[],L=new We;let w=null;const A=new vn;A.viewport=new ot;const P=new vn;P.viewport=new ot;const b=[A,P],y=new k0;let D=null,G=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(j){let ne=x[j];return ne===void 0&&(ne=new uo,x[j]=ne),ne.getTargetRaySpace()},this.getControllerGrip=function(j){let ne=x[j];return ne===void 0&&(ne=new uo,x[j]=ne),ne.getGripSpace()},this.getHand=function(j){let ne=x[j];return ne===void 0&&(ne=new uo,x[j]=ne),ne.getHandSpace()};function U(j){const ne=v.indexOf(j.inputSource);if(ne===-1)return;const pe=x[ne];pe!==void 0&&(pe.update(j.inputSource,j.frame,c||a),pe.dispatchEvent({type:j.type,data:j.inputSource}))}function V(){r.removeEventListener("select",U),r.removeEventListener("selectstart",U),r.removeEventListener("selectend",U),r.removeEventListener("squeeze",U),r.removeEventListener("squeezestart",U),r.removeEventListener("squeezeend",U),r.removeEventListener("end",V),r.removeEventListener("inputsourceschange",Z);for(let j=0;j<x.length;j++){const ne=v[j];ne!==null&&(v[j]=null,x[j].disconnect(ne))}D=null,G=null,_.reset(),e.setRenderTarget(p),f=null,h=null,d=null,r=null,M=null,Ke.stop(),i.isPresenting=!1,e.setPixelRatio(w),e.setSize(L.width,L.height,!1),i.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(j){s=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(j){o=j,i.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(j){c=j},this.getBaseLayer=function(){return h!==null?h:f},this.getBinding=function(){return d},this.getFrame=function(){return m},this.getSession=function(){return r},this.setSession=async function(j){if(r=j,r!==null){if(p=e.getRenderTarget(),r.addEventListener("select",U),r.addEventListener("selectstart",U),r.addEventListener("selectend",U),r.addEventListener("squeeze",U),r.addEventListener("squeezestart",U),r.addEventListener("squeezeend",U),r.addEventListener("end",V),r.addEventListener("inputsourceschange",Z),g.xrCompatible!==!0&&await t.makeXRCompatible(),w=e.getPixelRatio(),e.getSize(L),r.renderState.layers===void 0){const ne={antialias:g.antialias,alpha:!0,depth:g.depth,stencil:g.stencil,framebufferScaleFactor:s};f=new XRWebGLLayer(r,t,ne),r.updateRenderState({baseLayer:f}),e.setPixelRatio(1),e.setSize(f.framebufferWidth,f.framebufferHeight,!1),M=new ni(f.framebufferWidth,f.framebufferHeight,{format:1023,type:1009,colorSpace:e.outputColorSpace,stencilBuffer:g.stencil})}else{let ne=null,pe=null,ae=null;g.depth&&(ae=g.stencil?t.DEPTH24_STENCIL8:t.DEPTH_COMPONENT24,ne=g.stencil?1027:1026,pe=g.stencil?1020:1014);const Ce={colorFormat:t.RGBA8,depthFormat:ae,scaleFactor:s};d=new XRWebGLBinding(r,t),h=d.createProjectionLayer(Ce),r.updateRenderState({layers:[h]}),e.setPixelRatio(1),e.setSize(h.textureWidth,h.textureHeight,!1),M=new ni(h.textureWidth,h.textureHeight,{format:1023,type:1009,depthTexture:new qu(h.textureWidth,h.textureHeight,pe,void 0,void 0,void 0,void 0,void 0,void 0,ne),stencilBuffer:g.stencil,colorSpace:e.outputColorSpace,samples:g.antialias?4:0,resolveDepthBuffer:h.ignoreDepthValues===!1})}M.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await r.requestReferenceSpace(o),Ke.setContext(r),Ke.start(),i.isPresenting=!0,i.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(r!==null)return r.environmentBlendMode},this.getDepthTexture=function(){return _.getDepthTexture()};function Z(j){for(let ne=0;ne<j.removed.length;ne++){const pe=j.removed[ne],ae=v.indexOf(pe);ae>=0&&(v[ae]=null,x[ae].disconnect(pe))}for(let ne=0;ne<j.added.length;ne++){const pe=j.added[ne];let ae=v.indexOf(pe);if(ae===-1){for(let Ie=0;Ie<x.length;Ie++)if(Ie>=v.length){v.push(pe),ae=Ie;break}else if(v[Ie]===null){v[Ie]=pe,ae=Ie;break}if(ae===-1)break}const Ce=x[ae];Ce&&Ce.connect(pe)}}const K=new N,ie=new N;function $(j,ne,pe){K.setFromMatrixPosition(ne.matrixWorld),ie.setFromMatrixPosition(pe.matrixWorld);const ae=K.distanceTo(ie),Ce=ne.projectionMatrix.elements,Ie=pe.projectionMatrix.elements,ke=Ce[14]/(Ce[10]-1),lt=Ce[14]/(Ce[10]+1),$e=(Ce[9]+1)/Ce[5],Ze=(Ce[9]-1)/Ce[5],O=(Ce[8]-1)/Ce[0],it=(Ie[8]+1)/Ie[0],Xe=ke*O,Ve=ke*it,Ae=ae/(-O+it),rt=Ae*-O;if(ne.matrixWorld.decompose(j.position,j.quaternion,j.scale),j.translateX(rt),j.translateZ(Ae),j.matrixWorld.compose(j.position,j.quaternion,j.scale),j.matrixWorldInverse.copy(j.matrixWorld).invert(),Ce[10]===-1)j.projectionMatrix.copy(ne.projectionMatrix),j.projectionMatrixInverse.copy(ne.projectionMatrixInverse);else{const Se=ke+Ae,T=lt+Ae,S=Xe-rt,H=Ve+(ae-rt),Q=$e*lt/T*Se,te=Ze*lt/T*Se;j.projectionMatrix.makePerspective(S,H,Q,te,Se,T),j.projectionMatrixInverse.copy(j.projectionMatrix).invert()}}function le(j,ne){ne===null?j.matrixWorld.copy(j.matrix):j.matrixWorld.multiplyMatrices(ne.matrixWorld,j.matrix),j.matrixWorldInverse.copy(j.matrixWorld).invert()}this.updateCamera=function(j){if(r===null)return;let ne=j.near,pe=j.far;_.texture!==null&&(_.depthNear>0&&(ne=_.depthNear),_.depthFar>0&&(pe=_.depthFar)),y.near=P.near=A.near=ne,y.far=P.far=A.far=pe,(D!==y.near||G!==y.far)&&(r.updateRenderState({depthNear:y.near,depthFar:y.far}),D=y.near,G=y.far),A.layers.mask=j.layers.mask|2,P.layers.mask=j.layers.mask|4,y.layers.mask=A.layers.mask|P.layers.mask;const ae=j.parent,Ce=y.cameras;le(y,ae);for(let Ie=0;Ie<Ce.length;Ie++)le(Ce[Ie],ae);Ce.length===2?$(y,A,P):y.projectionMatrix.copy(A.projectionMatrix),he(j,y,ae)};function he(j,ne,pe){pe===null?j.matrix.copy(ne.matrixWorld):(j.matrix.copy(pe.matrixWorld),j.matrix.invert(),j.matrix.multiply(ne.matrixWorld)),j.matrix.decompose(j.position,j.quaternion,j.scale),j.updateMatrixWorld(!0),j.projectionMatrix.copy(ne.projectionMatrix),j.projectionMatrixInverse.copy(ne.projectionMatrixInverse),j.isPerspectiveCamera&&(j.fov=cs*2*Math.atan(1/j.projectionMatrix.elements[5]),j.zoom=1)}this.getCamera=function(){return y},this.getFoveation=function(){if(!(h===null&&f===null))return l},this.setFoveation=function(j){l=j,h!==null&&(h.fixedFoveation=j),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=j)},this.hasDepthSensing=function(){return _.texture!==null},this.getDepthSensingMesh=function(){return _.getMesh(y)};let xe=null;function Be(j,ne){if(u=ne.getViewerPose(c||a),m=ne,u!==null){const pe=u.views;f!==null&&(e.setRenderTargetFramebuffer(M,f.framebuffer),e.setRenderTarget(M));let ae=!1;pe.length!==y.cameras.length&&(y.cameras.length=0,ae=!0);for(let Ie=0;Ie<pe.length;Ie++){const ke=pe[Ie];let lt=null;if(f!==null)lt=f.getViewport(ke);else{const Ze=d.getViewSubImage(h,ke);lt=Ze.viewport,Ie===0&&(e.setRenderTargetTextures(M,Ze.colorTexture,h.ignoreDepthValues?void 0:Ze.depthStencilTexture),e.setRenderTarget(M))}let $e=b[Ie];$e===void 0&&($e=new vn,$e.layers.enable(Ie),$e.viewport=new ot,b[Ie]=$e),$e.matrix.fromArray(ke.transform.matrix),$e.matrix.decompose($e.position,$e.quaternion,$e.scale),$e.projectionMatrix.fromArray(ke.projectionMatrix),$e.projectionMatrixInverse.copy($e.projectionMatrix).invert(),$e.viewport.set(lt.x,lt.y,lt.width,lt.height),Ie===0&&(y.matrix.copy($e.matrix),y.matrix.decompose(y.position,y.quaternion,y.scale)),ae===!0&&y.cameras.push($e)}const Ce=r.enabledFeatures;if(Ce&&Ce.includes("depth-sensing")){const Ie=d.getDepthInformation(pe[0]);Ie&&Ie.isValid&&Ie.texture&&_.init(e,Ie,r.renderState)}}for(let pe=0;pe<x.length;pe++){const ae=v[pe],Ce=x[pe];ae!==null&&Ce!==void 0&&Ce.update(ae,ne,c||a)}xe&&xe(j,ne),ne.detectedPlanes&&i.dispatchEvent({type:"planesdetected",data:ne}),m=null}const Ke=new Wu;Ke.setAnimationLoop(Be),this.setAnimationLoop=function(j){xe=j},this.dispose=function(){}}}const Pi=new zn,V0=new dt;function W0(n,e){function t(g,p){g.matrixAutoUpdate===!0&&g.updateMatrix(),p.value.copy(g.matrix)}function i(g,p){p.color.getRGB(g.fogColor.value,Hu(n)),p.isFog?(g.fogNear.value=p.near,g.fogFar.value=p.far):p.isFogExp2&&(g.fogDensity.value=p.density)}function r(g,p,M,x,v){p.isMeshBasicMaterial||p.isMeshLambertMaterial?s(g,p):p.isMeshToonMaterial?(s(g,p),d(g,p)):p.isMeshPhongMaterial?(s(g,p),u(g,p)):p.isMeshStandardMaterial?(s(g,p),h(g,p),p.isMeshPhysicalMaterial&&f(g,p,v)):p.isMeshMatcapMaterial?(s(g,p),m(g,p)):p.isMeshDepthMaterial?s(g,p):p.isMeshDistanceMaterial?(s(g,p),_(g,p)):p.isMeshNormalMaterial?s(g,p):p.isLineBasicMaterial?(a(g,p),p.isLineDashedMaterial&&o(g,p)):p.isPointsMaterial?l(g,p,M,x):p.isSpriteMaterial?c(g,p):p.isShadowMaterial?(g.color.value.copy(p.color),g.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function s(g,p){g.opacity.value=p.opacity,p.color&&g.diffuse.value.copy(p.color),p.emissive&&g.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.bumpMap&&(g.bumpMap.value=p.bumpMap,t(p.bumpMap,g.bumpMapTransform),g.bumpScale.value=p.bumpScale,p.side===1&&(g.bumpScale.value*=-1)),p.normalMap&&(g.normalMap.value=p.normalMap,t(p.normalMap,g.normalMapTransform),g.normalScale.value.copy(p.normalScale),p.side===1&&g.normalScale.value.negate()),p.displacementMap&&(g.displacementMap.value=p.displacementMap,t(p.displacementMap,g.displacementMapTransform),g.displacementScale.value=p.displacementScale,g.displacementBias.value=p.displacementBias),p.emissiveMap&&(g.emissiveMap.value=p.emissiveMap,t(p.emissiveMap,g.emissiveMapTransform)),p.specularMap&&(g.specularMap.value=p.specularMap,t(p.specularMap,g.specularMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest);const M=e.get(p),x=M.envMap,v=M.envMapRotation;x&&(g.envMap.value=x,Pi.copy(v),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),g.envMapRotation.value.setFromMatrix4(V0.makeRotationFromEuler(Pi)),g.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,g.reflectivity.value=p.reflectivity,g.ior.value=p.ior,g.refractionRatio.value=p.refractionRatio),p.lightMap&&(g.lightMap.value=p.lightMap,g.lightMapIntensity.value=p.lightMapIntensity,t(p.lightMap,g.lightMapTransform)),p.aoMap&&(g.aoMap.value=p.aoMap,g.aoMapIntensity.value=p.aoMapIntensity,t(p.aoMap,g.aoMapTransform))}function a(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform))}function o(g,p){g.dashSize.value=p.dashSize,g.totalSize.value=p.dashSize+p.gapSize,g.scale.value=p.scale}function l(g,p,M,x){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.size.value=p.size*M,g.scale.value=x*.5,p.map&&(g.map.value=p.map,t(p.map,g.uvTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function c(g,p){g.diffuse.value.copy(p.color),g.opacity.value=p.opacity,g.rotation.value=p.rotation,p.map&&(g.map.value=p.map,t(p.map,g.mapTransform)),p.alphaMap&&(g.alphaMap.value=p.alphaMap,t(p.alphaMap,g.alphaMapTransform)),p.alphaTest>0&&(g.alphaTest.value=p.alphaTest)}function u(g,p){g.specular.value.copy(p.specular),g.shininess.value=Math.max(p.shininess,1e-4)}function d(g,p){p.gradientMap&&(g.gradientMap.value=p.gradientMap)}function h(g,p){g.metalness.value=p.metalness,p.metalnessMap&&(g.metalnessMap.value=p.metalnessMap,t(p.metalnessMap,g.metalnessMapTransform)),g.roughness.value=p.roughness,p.roughnessMap&&(g.roughnessMap.value=p.roughnessMap,t(p.roughnessMap,g.roughnessMapTransform)),p.envMap&&(g.envMapIntensity.value=p.envMapIntensity)}function f(g,p,M){g.ior.value=p.ior,p.sheen>0&&(g.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),g.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(g.sheenColorMap.value=p.sheenColorMap,t(p.sheenColorMap,g.sheenColorMapTransform)),p.sheenRoughnessMap&&(g.sheenRoughnessMap.value=p.sheenRoughnessMap,t(p.sheenRoughnessMap,g.sheenRoughnessMapTransform))),p.clearcoat>0&&(g.clearcoat.value=p.clearcoat,g.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(g.clearcoatMap.value=p.clearcoatMap,t(p.clearcoatMap,g.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(g.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,t(p.clearcoatRoughnessMap,g.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(g.clearcoatNormalMap.value=p.clearcoatNormalMap,t(p.clearcoatNormalMap,g.clearcoatNormalMapTransform),g.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===1&&g.clearcoatNormalScale.value.negate())),p.dispersion>0&&(g.dispersion.value=p.dispersion),p.iridescence>0&&(g.iridescence.value=p.iridescence,g.iridescenceIOR.value=p.iridescenceIOR,g.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],g.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(g.iridescenceMap.value=p.iridescenceMap,t(p.iridescenceMap,g.iridescenceMapTransform)),p.iridescenceThicknessMap&&(g.iridescenceThicknessMap.value=p.iridescenceThicknessMap,t(p.iridescenceThicknessMap,g.iridescenceThicknessMapTransform))),p.transmission>0&&(g.transmission.value=p.transmission,g.transmissionSamplerMap.value=M.texture,g.transmissionSamplerSize.value.set(M.width,M.height),p.transmissionMap&&(g.transmissionMap.value=p.transmissionMap,t(p.transmissionMap,g.transmissionMapTransform)),g.thickness.value=p.thickness,p.thicknessMap&&(g.thicknessMap.value=p.thicknessMap,t(p.thicknessMap,g.thicknessMapTransform)),g.attenuationDistance.value=p.attenuationDistance,g.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(g.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(g.anisotropyMap.value=p.anisotropyMap,t(p.anisotropyMap,g.anisotropyMapTransform))),g.specularIntensity.value=p.specularIntensity,g.specularColor.value.copy(p.specularColor),p.specularColorMap&&(g.specularColorMap.value=p.specularColorMap,t(p.specularColorMap,g.specularColorMapTransform)),p.specularIntensityMap&&(g.specularIntensityMap.value=p.specularIntensityMap,t(p.specularIntensityMap,g.specularIntensityMapTransform))}function m(g,p){p.matcap&&(g.matcap.value=p.matcap)}function _(g,p){const M=e.get(p).light;g.referencePosition.value.setFromMatrixPosition(M.matrixWorld),g.nearDistance.value=M.shadow.camera.near,g.farDistance.value=M.shadow.camera.far}return{refreshFogUniforms:i,refreshMaterialUniforms:r}}function X0(n,e,t,i){let r={},s={},a=[];const o=n.getParameter(n.MAX_UNIFORM_BUFFER_BINDINGS);function l(M,x){const v=x.program;i.uniformBlockBinding(M,v)}function c(M,x){let v=r[M.id];v===void 0&&(m(M),v=u(M),r[M.id]=v,M.addEventListener("dispose",g));const L=x.program;i.updateUBOMapping(M,L);const w=e.render.frame;s[M.id]!==w&&(h(M),s[M.id]=w)}function u(M){const x=d();M.__bindingPointIndex=x;const v=n.createBuffer(),L=M.__size,w=M.usage;return n.bindBuffer(n.UNIFORM_BUFFER,v),n.bufferData(n.UNIFORM_BUFFER,L,w),n.bindBuffer(n.UNIFORM_BUFFER,null),n.bindBufferBase(n.UNIFORM_BUFFER,x,v),v}function d(){for(let M=0;M<o;M++)if(a.indexOf(M)===-1)return a.push(M),M;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function h(M){const x=r[M.id],v=M.uniforms,L=M.__cache;n.bindBuffer(n.UNIFORM_BUFFER,x);for(let w=0,A=v.length;w<A;w++){const P=Array.isArray(v[w])?v[w]:[v[w]];for(let b=0,y=P.length;b<y;b++){const D=P[b];if(f(D,w,b,L)===!0){const G=D.__offset,U=Array.isArray(D.value)?D.value:[D.value];let V=0;for(let Z=0;Z<U.length;Z++){const K=U[Z],ie=_(K);typeof K=="number"||typeof K=="boolean"?(D.__data[0]=K,n.bufferSubData(n.UNIFORM_BUFFER,G+V,D.__data)):K.isMatrix3?(D.__data[0]=K.elements[0],D.__data[1]=K.elements[1],D.__data[2]=K.elements[2],D.__data[3]=0,D.__data[4]=K.elements[3],D.__data[5]=K.elements[4],D.__data[6]=K.elements[5],D.__data[7]=0,D.__data[8]=K.elements[6],D.__data[9]=K.elements[7],D.__data[10]=K.elements[8],D.__data[11]=0):(K.toArray(D.__data,V),V+=ie.storage/Float32Array.BYTES_PER_ELEMENT)}n.bufferSubData(n.UNIFORM_BUFFER,G,D.__data)}}}n.bindBuffer(n.UNIFORM_BUFFER,null)}function f(M,x,v,L){const w=M.value,A=x+"_"+v;if(L[A]===void 0)return typeof w=="number"||typeof w=="boolean"?L[A]=w:L[A]=w.clone(),!0;{const P=L[A];if(typeof w=="number"||typeof w=="boolean"){if(P!==w)return L[A]=w,!0}else if(P.equals(w)===!1)return P.copy(w),!0}return!1}function m(M){const x=M.uniforms;let v=0;const L=16;for(let A=0,P=x.length;A<P;A++){const b=Array.isArray(x[A])?x[A]:[x[A]];for(let y=0,D=b.length;y<D;y++){const G=b[y],U=Array.isArray(G.value)?G.value:[G.value];for(let V=0,Z=U.length;V<Z;V++){const K=U[V],ie=_(K),$=v%L,le=$%ie.boundary,he=$+le;v+=le,he!==0&&L-he<ie.storage&&(v+=L-he),G.__data=new Float32Array(ie.storage/Float32Array.BYTES_PER_ELEMENT),G.__offset=v,v+=ie.storage}}}const w=v%L;return w>0&&(v+=L-w),M.__size=v,M.__cache={},this}function _(M){const x={boundary:0,storage:0};return typeof M=="number"||typeof M=="boolean"?(x.boundary=4,x.storage=4):M.isVector2?(x.boundary=8,x.storage=8):M.isVector3||M.isColor?(x.boundary=16,x.storage=12):M.isVector4?(x.boundary=16,x.storage=16):M.isMatrix3?(x.boundary=48,x.storage=48):M.isMatrix4?(x.boundary=64,x.storage=64):M.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",M),x}function g(M){const x=M.target;x.removeEventListener("dispose",g);const v=a.indexOf(x.__bindingPointIndex);a.splice(v,1),n.deleteBuffer(r[x.id]),delete r[x.id],delete s[x.id]}function p(){for(const M in r)n.deleteBuffer(r[M]);a=[],r={},s={}}return{bind:l,update:c,dispose:p}}class q0{constructor(e={}){const{canvas:t=Ud(),context:i=null,depth:r=!0,stencil:s=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:u="default",failIfMajorPerformanceCaveat:d=!1,reverseDepthBuffer:h=!1}=e;this.isWebGLRenderer=!0;let f;if(i!==null){if(typeof WebGLRenderingContext<"u"&&i instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=i.getContextAttributes().alpha}else f=a;const m=new Uint32Array(4),_=new Int32Array(4);let g=null,p=null;const M=[],x=[];this.domElement=t,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=St,this.toneMapping=0,this.toneMappingExposure=1;const v=this;let L=!1,w=0,A=0,P=null,b=-1,y=null;const D=new ot,G=new ot;let U=null;const V=new De(0);let Z=0,K=t.width,ie=t.height,$=1,le=null,he=null;const xe=new ot(0,0,K,ie),Be=new ot(0,0,K,ie);let Ke=!1;const j=new el;let ne=!1,pe=!1;const ae=new dt,Ce=new dt,Ie=new N,ke=new ot,lt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0};let $e=!1;function Ze(){return P===null?$:1}let O=i;function it(E,B){return t.getContext(E,B)}try{const E={alpha:!0,depth:r,stencil:s,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:u,failIfMajorPerformanceCaveat:d};if("setAttribute"in t&&t.setAttribute("data-engine",`three.js r${Yo}`),t.addEventListener("webglcontextlost",k,!1),t.addEventListener("webglcontextrestored",W,!1),t.addEventListener("webglcontextcreationerror",ee,!1),O===null){const B="webgl2";if(O=it(B,E),O===null)throw it(B)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let Xe,Ve,Ae,rt,Se,T,S,H,Q,te,J,Me,ce,me,qe,re,ge,Ue,Fe,_e,Ye,Oe,ct,F;function R(){Xe=new Zm(O),Xe.init(),Oe=new N0(O,Xe),Ve=new Xm(O,Xe,e,Oe),Ae=new U0(O,Xe),Ve.reverseDepthBuffer&&h&&Ae.buffers.depth.setReversed(!0),rt=new eg(O),Se=new v0,T=new F0(O,Xe,Ae,Se,Ve,Oe,rt),S=new jm(v),H=new Km(v),Q=new of(O),ct=new Vm(O,Q),te=new Jm(O,Q,rt,ct),J=new ng(O,te,Q,rt),Fe=new tg(O,Ve,T),re=new qm(Se),Me=new _0(v,S,H,Xe,Ve,ct,re),ce=new W0(v,Se),me=new y0,qe=new A0(Xe),Ue=new Hm(v,S,H,Ae,J,f,l),ge=new L0(v,J,Ve),F=new X0(O,rt,Ve,Ae),_e=new Wm(O,Xe,rt),Ye=new Qm(O,Xe,rt),rt.programs=Me.programs,v.capabilities=Ve,v.extensions=Xe,v.properties=Se,v.renderLists=me,v.shadowMap=ge,v.state=Ae,v.info=rt}R();const C=new H0(v,O);this.xr=C,this.getContext=function(){return O},this.getContextAttributes=function(){return O.getContextAttributes()},this.forceContextLoss=function(){const E=Xe.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){const E=Xe.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return $},this.setPixelRatio=function(E){E!==void 0&&($=E,this.setSize(K,ie,!1))},this.getSize=function(E){return E.set(K,ie)},this.setSize=function(E,B,X=!0){if(C.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}K=E,ie=B,t.width=Math.floor(E*$),t.height=Math.floor(B*$),X===!0&&(t.style.width=E+"px",t.style.height=B+"px"),this.setViewport(0,0,E,B)},this.getDrawingBufferSize=function(E){return E.set(K*$,ie*$).floor()},this.setDrawingBufferSize=function(E,B,X){K=E,ie=B,$=X,t.width=Math.floor(E*X),t.height=Math.floor(B*X),this.setViewport(0,0,E,B)},this.getCurrentViewport=function(E){return E.copy(D)},this.getViewport=function(E){return E.copy(xe)},this.setViewport=function(E,B,X,q){E.isVector4?xe.set(E.x,E.y,E.z,E.w):xe.set(E,B,X,q),Ae.viewport(D.copy(xe).multiplyScalar($).round())},this.getScissor=function(E){return E.copy(Be)},this.setScissor=function(E,B,X,q){E.isVector4?Be.set(E.x,E.y,E.z,E.w):Be.set(E,B,X,q),Ae.scissor(G.copy(Be).multiplyScalar($).round())},this.getScissorTest=function(){return Ke},this.setScissorTest=function(E){Ae.setScissorTest(Ke=E)},this.setOpaqueSort=function(E){le=E},this.setTransparentSort=function(E){he=E},this.getClearColor=function(E){return E.copy(Ue.getClearColor())},this.setClearColor=function(){Ue.setClearColor.apply(Ue,arguments)},this.getClearAlpha=function(){return Ue.getClearAlpha()},this.setClearAlpha=function(){Ue.setClearAlpha.apply(Ue,arguments)},this.clear=function(E=!0,B=!0,X=!0){let q=0;if(E){let z=!1;if(P!==null){const oe=P.texture.format;z=oe===1033||oe===1031||oe===1029}if(z){const oe=P.texture.type,fe=oe===1009||oe===1014||oe===1012||oe===1020||oe===1017||oe===1018,be=Ue.getClearColor(),we=Ue.getClearAlpha(),Ne=be.r,ze=be.g,Ee=be.b;fe?(m[0]=Ne,m[1]=ze,m[2]=Ee,m[3]=we,O.clearBufferuiv(O.COLOR,0,m)):(_[0]=Ne,_[1]=ze,_[2]=Ee,_[3]=we,O.clearBufferiv(O.COLOR,0,_))}else q|=O.COLOR_BUFFER_BIT}B&&(q|=O.DEPTH_BUFFER_BIT),X&&(q|=O.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),O.clear(q)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){t.removeEventListener("webglcontextlost",k,!1),t.removeEventListener("webglcontextrestored",W,!1),t.removeEventListener("webglcontextcreationerror",ee,!1),me.dispose(),qe.dispose(),Se.dispose(),S.dispose(),H.dispose(),J.dispose(),ct.dispose(),F.dispose(),Me.dispose(),C.dispose(),C.removeEventListener("sessionstart",Ir),C.removeEventListener("sessionend",Fr),Sn.stop()};function k(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),L=!0}function W(){console.log("THREE.WebGLRenderer: Context Restored."),L=!1;const E=rt.autoReset,B=ge.enabled,X=ge.autoUpdate,q=ge.needsUpdate,z=ge.type;R(),rt.autoReset=E,ge.enabled=B,ge.autoUpdate=X,ge.needsUpdate=q,ge.type=z}function ee(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function se(E){const B=E.target;B.removeEventListener("dispose",se),ve(B)}function ve(E){je(E),Se.remove(E)}function je(E){const B=Se.get(E).programs;B!==void 0&&(B.forEach(function(X){Me.releaseProgram(X)}),E.isShaderMaterial&&Me.releaseShaderCache(E))}this.renderBufferDirect=function(E,B,X,q,z,oe){B===null&&(B=lt);const fe=z.isMesh&&z.matrixWorld.determinant()<0,be=dd(E,B,X,q,z);Ae.setMaterial(q,fe);let we=X.index,Ne=1;if(q.wireframe===!0){if(we=te.getWireframeAttribute(X),we===void 0)return;Ne=2}const ze=X.drawRange,Ee=X.attributes.position;let et=ze.start*Ne,pt=(ze.start+ze.count)*Ne;oe!==null&&(et=Math.max(et,oe.start*Ne),pt=Math.min(pt,(oe.start+oe.count)*Ne)),we!==null?(et=Math.max(et,0),pt=Math.min(pt,we.count)):Ee!=null&&(et=Math.max(et,0),pt=Math.min(pt,Ee.count));const mt=pt-et;if(mt<0||mt===1/0)return;ct.setup(z,q,be,X,we);let Jt,st=_e;if(we!==null&&(Jt=Q.get(we),st=Ye,st.setIndex(Jt)),z.isMesh)q.wireframe===!0?(Ae.setLineWidth(q.wireframeLinewidth*Ze()),st.setMode(O.LINES)):st.setMode(O.TRIANGLES);else if(z.isLine){let Te=q.linewidth;Te===void 0&&(Te=1),Ae.setLineWidth(Te*Ze()),z.isLineSegments?st.setMode(O.LINES):z.isLineLoop?st.setMode(O.LINE_LOOP):st.setMode(O.LINE_STRIP)}else z.isPoints?st.setMode(O.POINTS):z.isSprite&&st.setMode(O.TRIANGLES);if(z.isBatchedMesh)if(z._multiDrawInstances!==null)st.renderMultiDrawInstances(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount,z._multiDrawInstances);else if(Xe.get("WEBGL_multi_draw"))st.renderMultiDraw(z._multiDrawStarts,z._multiDrawCounts,z._multiDrawCount);else{const Te=z._multiDrawStarts,Gn=z._multiDrawCounts,at=z._multiDrawCount,bn=we?Q.get(we).bytesPerElement:1,$i=Se.get(q).currentProgram.getUniforms();for(let cn=0;cn<at;cn++)$i.setValue(O,"_gl_DrawID",cn),st.render(Te[cn]/bn,Gn[cn])}else if(z.isInstancedMesh)st.renderInstances(et,mt,z.count);else if(X.isInstancedBufferGeometry){const Te=X._maxInstanceCount!==void 0?X._maxInstanceCount:1/0,Gn=Math.min(X.instanceCount,Te);st.renderInstances(et,mt,Gn)}else st.render(et,mt)};function Le(E,B,X){E.transparent===!0&&E.side===2&&E.forceSinglePass===!1?(E.side=1,E.needsUpdate=!0,Rs(E,B,X),E.side=0,E.needsUpdate=!0,Rs(E,B,X),E.side=2):Rs(E,B,X)}this.compile=function(E,B,X=null){X===null&&(X=E),p=qe.get(X),p.init(B),x.push(p),X.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),E!==X&&E.traverseVisible(function(z){z.isLight&&z.layers.test(B.layers)&&(p.pushLight(z),z.castShadow&&p.pushShadow(z))}),p.setupLights();const q=new Set;return E.traverse(function(z){if(!(z.isMesh||z.isPoints||z.isLine||z.isSprite))return;const oe=z.material;if(oe)if(Array.isArray(oe))for(let fe=0;fe<oe.length;fe++){const be=oe[fe];Le(be,X,z),q.add(be)}else Le(oe,X,z),q.add(oe)}),x.pop(),p=null,q},this.compileAsync=function(E,B,X=null){const q=this.compile(E,B,X);return new Promise(z=>{function oe(){if(q.forEach(function(fe){Se.get(fe).currentProgram.isReady()&&q.delete(fe)}),q.size===0){z(E);return}setTimeout(oe,10)}Xe.get("KHR_parallel_shader_compile")!==null?oe():setTimeout(oe,10)})};let ft=null;function ln(E){ft&&ft(E)}function Ir(){Sn.stop()}function Fr(){Sn.start()}const Sn=new Wu;Sn.setAnimationLoop(ln),typeof self<"u"&&Sn.setContext(self),this.setAnimationLoop=function(E){ft=E,C.setAnimationLoop(E),E===null?Sn.stop():Sn.start()},C.addEventListener("sessionstart",Ir),C.addEventListener("sessionend",Fr),this.render=function(E,B){if(B!==void 0&&B.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(L===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),B.parent===null&&B.matrixWorldAutoUpdate===!0&&B.updateMatrixWorld(),C.enabled===!0&&C.isPresenting===!0&&(C.cameraAutoUpdate===!0&&C.updateCamera(B),B=C.getCamera()),E.isScene===!0&&E.onBeforeRender(v,E,B,P),p=qe.get(E,x.length),p.init(B),x.push(p),Ce.multiplyMatrices(B.projectionMatrix,B.matrixWorldInverse),j.setFromProjectionMatrix(Ce),pe=this.localClippingEnabled,ne=re.init(this.clippingPlanes,pe),g=me.get(E,M.length),g.init(),M.push(g),C.enabled===!0&&C.isPresenting===!0){const oe=v.xr.getDepthSensingMesh();oe!==null&&Nr(oe,B,-1/0,v.sortObjects)}Nr(E,B,0,v.sortObjects),g.finish(),v.sortObjects===!0&&g.sort(le,he),$e=C.enabled===!1||C.isPresenting===!1||C.hasDepthSensing()===!1,$e&&Ue.addToRenderList(g,E),this.info.render.frame++,ne===!0&&re.beginShadows();const X=p.state.shadowsArray;ge.render(X,E,B),ne===!0&&re.endShadows(),this.info.autoReset===!0&&this.info.reset();const q=g.opaque,z=g.transmissive;if(p.setupLights(),B.isArrayCamera){const oe=B.cameras;if(z.length>0)for(let fe=0,be=oe.length;fe<be;fe++){const we=oe[fe];Pl(q,z,E,we)}$e&&Ue.render(E);for(let fe=0,be=oe.length;fe<be;fe++){const we=oe[fe];Cl(g,E,we,we.viewport)}}else z.length>0&&Pl(q,z,E,B),$e&&Ue.render(E),Cl(g,E,B);P!==null&&(T.updateMultisampleRenderTarget(P),T.updateRenderTargetMipmap(P)),E.isScene===!0&&E.onAfterRender(v,E,B),ct.resetDefaultState(),b=-1,y=null,x.pop(),x.length>0?(p=x[x.length-1],ne===!0&&re.setGlobalState(v.clippingPlanes,p.state.camera)):p=null,M.pop(),M.length>0?g=M[M.length-1]:g=null};function Nr(E,B,X,q){if(E.visible===!1)return;if(E.layers.test(B.layers)){if(E.isGroup)X=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(B);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||j.intersectsSprite(E)){q&&ke.setFromMatrixPosition(E.matrixWorld).applyMatrix4(Ce);const fe=J.update(E),be=E.material;be.visible&&g.push(E,fe,be,X,ke.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||j.intersectsObject(E))){const fe=J.update(E),be=E.material;if(q&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),ke.copy(E.boundingSphere.center)):(fe.boundingSphere===null&&fe.computeBoundingSphere(),ke.copy(fe.boundingSphere.center)),ke.applyMatrix4(E.matrixWorld).applyMatrix4(Ce)),Array.isArray(be)){const we=fe.groups;for(let Ne=0,ze=we.length;Ne<ze;Ne++){const Ee=we[Ne],et=be[Ee.materialIndex];et&&et.visible&&g.push(E,fe,et,X,ke.z,Ee)}}else be.visible&&g.push(E,fe,be,X,ke.z,null)}}const oe=E.children;for(let fe=0,be=oe.length;fe<be;fe++)Nr(oe[fe],B,X,q)}function Cl(E,B,X,q){const z=E.opaque,oe=E.transmissive,fe=E.transparent;p.setupLightsView(X),ne===!0&&re.setGlobalState(v.clippingPlanes,X),q&&Ae.viewport(D.copy(q)),z.length>0&&Ts(z,B,X),oe.length>0&&Ts(oe,B,X),fe.length>0&&Ts(fe,B,X),Ae.buffers.depth.setTest(!0),Ae.buffers.depth.setMask(!0),Ae.buffers.color.setMask(!0),Ae.setPolygonOffset(!1)}function Pl(E,B,X,q){if((X.isScene===!0?X.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[q.id]===void 0&&(p.state.transmissionRenderTarget[q.id]=new ni(1,1,{generateMipmaps:!0,type:Xe.has("EXT_color_buffer_half_float")||Xe.has("EXT_color_buffer_float")?1016:1009,minFilter:1008,samples:4,stencilBuffer:s,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Qe.workingColorSpace}));const oe=p.state.transmissionRenderTarget[q.id],fe=q.viewport||D;oe.setSize(fe.z,fe.w);const be=v.getRenderTarget();v.setRenderTarget(oe),v.getClearColor(V),Z=v.getClearAlpha(),Z<1&&v.setClearColor(16777215,.5),v.clear(),$e&&Ue.render(X);const we=v.toneMapping;v.toneMapping=0;const Ne=q.viewport;if(q.viewport!==void 0&&(q.viewport=void 0),p.setupLightsView(q),ne===!0&&re.setGlobalState(v.clippingPlanes,q),Ts(E,X,q),T.updateMultisampleRenderTarget(oe),T.updateRenderTargetMipmap(oe),Xe.has("WEBGL_multisampled_render_to_texture")===!1){let ze=!1;for(let Ee=0,et=B.length;Ee<et;Ee++){const pt=B[Ee],mt=pt.object,Jt=pt.geometry,st=pt.material,Te=pt.group;if(st.side===2&&mt.layers.test(q.layers)){const Gn=st.side;st.side=1,st.needsUpdate=!0,Ll(mt,X,q,Jt,st,Te),st.side=Gn,st.needsUpdate=!0,ze=!0}}ze===!0&&(T.updateMultisampleRenderTarget(oe),T.updateRenderTargetMipmap(oe))}v.setRenderTarget(be),v.setClearColor(V,Z),Ne!==void 0&&(q.viewport=Ne),v.toneMapping=we}function Ts(E,B,X){const q=B.isScene===!0?B.overrideMaterial:null;for(let z=0,oe=E.length;z<oe;z++){const fe=E[z],be=fe.object,we=fe.geometry,Ne=q===null?fe.material:q,ze=fe.group;be.layers.test(X.layers)&&Ll(be,B,X,we,Ne,ze)}}function Ll(E,B,X,q,z,oe){E.onBeforeRender(v,B,X,q,z,oe),E.modelViewMatrix.multiplyMatrices(X.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),z.onBeforeRender(v,B,X,q,E,oe),z.transparent===!0&&z.side===2&&z.forceSinglePass===!1?(z.side=1,z.needsUpdate=!0,v.renderBufferDirect(X,B,q,z,E,oe),z.side=0,z.needsUpdate=!0,v.renderBufferDirect(X,B,q,z,E,oe),z.side=2):v.renderBufferDirect(X,B,q,z,E,oe),E.onAfterRender(v,B,X,q,z,oe)}function Rs(E,B,X){B.isScene!==!0&&(B=lt);const q=Se.get(E),z=p.state.lights,oe=p.state.shadowsArray,fe=z.state.version,be=Me.getParameters(E,z.state,oe,B,X),we=Me.getProgramCacheKey(be);let Ne=q.programs;q.environment=E.isMeshStandardMaterial?B.environment:null,q.fog=B.fog,q.envMap=(E.isMeshStandardMaterial?H:S).get(E.envMap||q.environment),q.envMapRotation=q.environment!==null&&E.envMap===null?B.environmentRotation:E.envMapRotation,Ne===void 0&&(E.addEventListener("dispose",se),Ne=new Map,q.programs=Ne);let ze=Ne.get(we);if(ze!==void 0){if(q.currentProgram===ze&&q.lightsStateVersion===fe)return Ul(E,be),ze}else be.uniforms=Me.getUniforms(E),E.onBeforeCompile(be,v),ze=Me.acquireProgram(be,we),Ne.set(we,ze),q.uniforms=be.uniforms;const Ee=q.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Ee.clippingPlanes=re.uniform),Ul(E,be),q.needsLights=pd(E),q.lightsStateVersion=fe,q.needsLights&&(Ee.ambientLightColor.value=z.state.ambient,Ee.lightProbe.value=z.state.probe,Ee.directionalLights.value=z.state.directional,Ee.directionalLightShadows.value=z.state.directionalShadow,Ee.spotLights.value=z.state.spot,Ee.spotLightShadows.value=z.state.spotShadow,Ee.rectAreaLights.value=z.state.rectArea,Ee.ltc_1.value=z.state.rectAreaLTC1,Ee.ltc_2.value=z.state.rectAreaLTC2,Ee.pointLights.value=z.state.point,Ee.pointLightShadows.value=z.state.pointShadow,Ee.hemisphereLights.value=z.state.hemi,Ee.directionalShadowMap.value=z.state.directionalShadowMap,Ee.directionalShadowMatrix.value=z.state.directionalShadowMatrix,Ee.spotShadowMap.value=z.state.spotShadowMap,Ee.spotLightMatrix.value=z.state.spotLightMatrix,Ee.spotLightMap.value=z.state.spotLightMap,Ee.pointShadowMap.value=z.state.pointShadowMap,Ee.pointShadowMatrix.value=z.state.pointShadowMatrix),q.currentProgram=ze,q.uniformsList=null,ze}function Dl(E){if(E.uniformsList===null){const B=E.currentProgram.getUniforms();E.uniformsList=sa.seqWithValue(B.seq,E.uniforms)}return E.uniformsList}function Ul(E,B){const X=Se.get(E);X.outputColorSpace=B.outputColorSpace,X.batching=B.batching,X.batchingColor=B.batchingColor,X.instancing=B.instancing,X.instancingColor=B.instancingColor,X.instancingMorph=B.instancingMorph,X.skinning=B.skinning,X.morphTargets=B.morphTargets,X.morphNormals=B.morphNormals,X.morphColors=B.morphColors,X.morphTargetsCount=B.morphTargetsCount,X.numClippingPlanes=B.numClippingPlanes,X.numIntersection=B.numClipIntersection,X.vertexAlphas=B.vertexAlphas,X.vertexTangents=B.vertexTangents,X.toneMapping=B.toneMapping}function dd(E,B,X,q,z){B.isScene!==!0&&(B=lt),T.resetTextureUnits();const oe=B.fog,fe=q.isMeshStandardMaterial?B.environment:null,be=P===null?v.outputColorSpace:P.isXRRenderTarget===!0?P.texture.colorSpace:Tr,we=(q.isMeshStandardMaterial?H:S).get(q.envMap||fe),Ne=q.vertexColors===!0&&!!X.attributes.color&&X.attributes.color.itemSize===4,ze=!!X.attributes.tangent&&(!!q.normalMap||q.anisotropy>0),Ee=!!X.morphAttributes.position,et=!!X.morphAttributes.normal,pt=!!X.morphAttributes.color;let mt=0;q.toneMapped&&(P===null||P.isXRRenderTarget===!0)&&(mt=v.toneMapping);const Jt=X.morphAttributes.position||X.morphAttributes.normal||X.morphAttributes.color,st=Jt!==void 0?Jt.length:0,Te=Se.get(q),Gn=p.state.lights;if(ne===!0&&(pe===!0||E!==y)){const gn=E===y&&q.id===b;re.setState(q,E,gn)}let at=!1;q.version===Te.__version?(Te.needsLights&&Te.lightsStateVersion!==Gn.state.version||Te.outputColorSpace!==be||z.isBatchedMesh&&Te.batching===!1||!z.isBatchedMesh&&Te.batching===!0||z.isBatchedMesh&&Te.batchingColor===!0&&z.colorTexture===null||z.isBatchedMesh&&Te.batchingColor===!1&&z.colorTexture!==null||z.isInstancedMesh&&Te.instancing===!1||!z.isInstancedMesh&&Te.instancing===!0||z.isSkinnedMesh&&Te.skinning===!1||!z.isSkinnedMesh&&Te.skinning===!0||z.isInstancedMesh&&Te.instancingColor===!0&&z.instanceColor===null||z.isInstancedMesh&&Te.instancingColor===!1&&z.instanceColor!==null||z.isInstancedMesh&&Te.instancingMorph===!0&&z.morphTexture===null||z.isInstancedMesh&&Te.instancingMorph===!1&&z.morphTexture!==null||Te.envMap!==we||q.fog===!0&&Te.fog!==oe||Te.numClippingPlanes!==void 0&&(Te.numClippingPlanes!==re.numPlanes||Te.numIntersection!==re.numIntersection)||Te.vertexAlphas!==Ne||Te.vertexTangents!==ze||Te.morphTargets!==Ee||Te.morphNormals!==et||Te.morphColors!==pt||Te.toneMapping!==mt||Te.morphTargetsCount!==st)&&(at=!0):(at=!0,Te.__version=q.version);let bn=Te.currentProgram;at===!0&&(bn=Rs(q,B,z));let $i=!1,cn=!1,kr=!1;const gt=bn.getUniforms(),Fn=Te.uniforms;if(Ae.useProgram(bn.program)&&($i=!0,cn=!0,kr=!0),q.id!==b&&(b=q.id,cn=!0),$i||y!==E){Ae.buffers.depth.getReversed()?(ae.copy(E.projectionMatrix),Fd(ae),Nd(ae),gt.setValue(O,"projectionMatrix",ae)):gt.setValue(O,"projectionMatrix",E.projectionMatrix),gt.setValue(O,"viewMatrix",E.matrixWorldInverse);const ri=gt.map.cameraPosition;ri!==void 0&&ri.setValue(O,Ie.setFromMatrixPosition(E.matrixWorld)),Ve.logarithmicDepthBuffer&&gt.setValue(O,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(q.isMeshPhongMaterial||q.isMeshToonMaterial||q.isMeshLambertMaterial||q.isMeshBasicMaterial||q.isMeshStandardMaterial||q.isShaderMaterial)&&gt.setValue(O,"isOrthographic",E.isOrthographicCamera===!0),y!==E&&(y=E,cn=!0,kr=!0)}if(z.isSkinnedMesh){gt.setOptional(O,z,"bindMatrix"),gt.setOptional(O,z,"bindMatrixInverse");const gn=z.skeleton;gn&&(gn.boneTexture===null&&gn.computeBoneTexture(),gt.setValue(O,"boneTexture",gn.boneTexture,T))}z.isBatchedMesh&&(gt.setOptional(O,z,"batchingTexture"),gt.setValue(O,"batchingTexture",z._matricesTexture,T),gt.setOptional(O,z,"batchingIdTexture"),gt.setValue(O,"batchingIdTexture",z._indirectTexture,T),gt.setOptional(O,z,"batchingColorTexture"),z._colorsTexture!==null&&gt.setValue(O,"batchingColorTexture",z._colorsTexture,T));const Or=X.morphAttributes;if((Or.position!==void 0||Or.normal!==void 0||Or.color!==void 0)&&Fe.update(z,X,bn),(cn||Te.receiveShadow!==z.receiveShadow)&&(Te.receiveShadow=z.receiveShadow,gt.setValue(O,"receiveShadow",z.receiveShadow)),q.isMeshGouraudMaterial&&q.envMap!==null&&(Fn.envMap.value=we,Fn.flipEnvMap.value=we.isCubeTexture&&we.isRenderTargetTexture===!1?-1:1),q.isMeshStandardMaterial&&q.envMap===null&&B.environment!==null&&(Fn.envMapIntensity.value=B.environmentIntensity),cn&&(gt.setValue(O,"toneMappingExposure",v.toneMappingExposure),Te.needsLights&&fd(Fn,kr),oe&&q.fog===!0&&ce.refreshFogUniforms(Fn,oe),ce.refreshMaterialUniforms(Fn,q,$,ie,p.state.transmissionRenderTarget[E.id]),sa.upload(O,Dl(Te),Fn,T)),q.isShaderMaterial&&q.uniformsNeedUpdate===!0&&(sa.upload(O,Dl(Te),Fn,T),q.uniformsNeedUpdate=!1),q.isSpriteMaterial&&gt.setValue(O,"center",z.center),gt.setValue(O,"modelViewMatrix",z.modelViewMatrix),gt.setValue(O,"normalMatrix",z.normalMatrix),gt.setValue(O,"modelMatrix",z.matrixWorld),q.isShaderMaterial||q.isRawShaderMaterial){const gn=q.uniformsGroups;for(let ri=0,si=gn.length;ri<si;ri++){const Il=gn[ri];F.update(Il,bn),F.bind(Il,bn)}}return bn}function fd(E,B){E.ambientLightColor.needsUpdate=B,E.lightProbe.needsUpdate=B,E.directionalLights.needsUpdate=B,E.directionalLightShadows.needsUpdate=B,E.pointLights.needsUpdate=B,E.pointLightShadows.needsUpdate=B,E.spotLights.needsUpdate=B,E.spotLightShadows.needsUpdate=B,E.rectAreaLights.needsUpdate=B,E.hemisphereLights.needsUpdate=B}function pd(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return w},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return P},this.setRenderTargetTextures=function(E,B,X){Se.get(E.texture).__webglTexture=B,Se.get(E.depthTexture).__webglTexture=X;const q=Se.get(E);q.__hasExternalTextures=!0,q.__autoAllocateDepthBuffer=X===void 0,q.__autoAllocateDepthBuffer||Xe.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),q.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,B){const X=Se.get(E);X.__webglFramebuffer=B,X.__useDefaultFramebuffer=B===void 0},this.setRenderTarget=function(E,B=0,X=0){P=E,w=B,A=X;let q=!0,z=null,oe=!1,fe=!1;if(E){const we=Se.get(E);if(we.__useDefaultFramebuffer!==void 0)Ae.bindFramebuffer(O.FRAMEBUFFER,null),q=!1;else if(we.__webglFramebuffer===void 0)T.setupRenderTarget(E);else if(we.__hasExternalTextures)T.rebindTextures(E,Se.get(E.texture).__webglTexture,Se.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){const Ee=E.depthTexture;if(we.__boundDepthTexture!==Ee){if(Ee!==null&&Se.has(Ee)&&(E.width!==Ee.image.width||E.height!==Ee.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(E)}}const Ne=E.texture;(Ne.isData3DTexture||Ne.isDataArrayTexture||Ne.isCompressedArrayTexture)&&(fe=!0);const ze=Se.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(ze[B])?z=ze[B][X]:z=ze[B],oe=!0):E.samples>0&&T.useMultisampledRTT(E)===!1?z=Se.get(E).__webglMultisampledFramebuffer:Array.isArray(ze)?z=ze[X]:z=ze,D.copy(E.viewport),G.copy(E.scissor),U=E.scissorTest}else D.copy(xe).multiplyScalar($).floor(),G.copy(Be).multiplyScalar($).floor(),U=Ke;if(Ae.bindFramebuffer(O.FRAMEBUFFER,z)&&q&&Ae.drawBuffers(E,z),Ae.viewport(D),Ae.scissor(G),Ae.setScissorTest(U),oe){const we=Se.get(E.texture);O.framebufferTexture2D(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,O.TEXTURE_CUBE_MAP_POSITIVE_X+B,we.__webglTexture,X)}else if(fe){const we=Se.get(E.texture),Ne=B||0;O.framebufferTextureLayer(O.FRAMEBUFFER,O.COLOR_ATTACHMENT0,we.__webglTexture,X||0,Ne)}b=-1},this.readRenderTargetPixels=function(E,B,X,q,z,oe,fe){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let be=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(be=be[fe]),be){Ae.bindFramebuffer(O.FRAMEBUFFER,be);try{const we=E.texture,Ne=we.format,ze=we.type;if(!Ve.textureFormatReadable(Ne)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Ve.textureTypeReadable(ze)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}B>=0&&B<=E.width-q&&X>=0&&X<=E.height-z&&O.readPixels(B,X,q,z,Oe.convert(Ne),Oe.convert(ze),oe)}finally{const we=P!==null?Se.get(P).__webglFramebuffer:null;Ae.bindFramebuffer(O.FRAMEBUFFER,we)}}},this.readRenderTargetPixelsAsync=async function(E,B,X,q,z,oe,fe){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let be=Se.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&fe!==void 0&&(be=be[fe]),be){const we=E.texture,Ne=we.format,ze=we.type;if(!Ve.textureFormatReadable(Ne))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Ve.textureTypeReadable(ze))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(B>=0&&B<=E.width-q&&X>=0&&X<=E.height-z){Ae.bindFramebuffer(O.FRAMEBUFFER,be);const Ee=O.createBuffer();O.bindBuffer(O.PIXEL_PACK_BUFFER,Ee),O.bufferData(O.PIXEL_PACK_BUFFER,oe.byteLength,O.STREAM_READ),O.readPixels(B,X,q,z,Oe.convert(Ne),Oe.convert(ze),0);const et=P!==null?Se.get(P).__webglFramebuffer:null;Ae.bindFramebuffer(O.FRAMEBUFFER,et);const pt=O.fenceSync(O.SYNC_GPU_COMMANDS_COMPLETE,0);return O.flush(),await Id(O,pt,4),O.bindBuffer(O.PIXEL_PACK_BUFFER,Ee),O.getBufferSubData(O.PIXEL_PACK_BUFFER,0,oe),O.deleteBuffer(Ee),O.deleteSync(pt),oe}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,B=null,X=0){E.isTexture!==!0&&($r("WebGLRenderer: copyFramebufferToTexture function signature has changed."),B=arguments[0]||null,E=arguments[1]);const q=Math.pow(2,-X),z=Math.floor(E.image.width*q),oe=Math.floor(E.image.height*q),fe=B!==null?B.x:0,be=B!==null?B.y:0;T.setTexture2D(E,0),O.copyTexSubImage2D(O.TEXTURE_2D,X,0,0,fe,be,z,oe),Ae.unbindTexture()},this.copyTextureToTexture=function(E,B,X=null,q=null,z=0){E.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture function signature has changed."),q=arguments[0]||null,E=arguments[1],B=arguments[2],z=arguments[3]||0,X=null);let oe,fe,be,we,Ne,ze,Ee,et,pt;const mt=E.isCompressedTexture?E.mipmaps[z]:E.image;X!==null?(oe=X.max.x-X.min.x,fe=X.max.y-X.min.y,be=X.isBox3?X.max.z-X.min.z:1,we=X.min.x,Ne=X.min.y,ze=X.isBox3?X.min.z:0):(oe=mt.width,fe=mt.height,be=mt.depth||1,we=0,Ne=0,ze=0),q!==null?(Ee=q.x,et=q.y,pt=q.z):(Ee=0,et=0,pt=0);const Jt=Oe.convert(B.format),st=Oe.convert(B.type);let Te;B.isData3DTexture?(T.setTexture3D(B,0),Te=O.TEXTURE_3D):B.isDataArrayTexture||B.isCompressedArrayTexture?(T.setTexture2DArray(B,0),Te=O.TEXTURE_2D_ARRAY):(T.setTexture2D(B,0),Te=O.TEXTURE_2D),O.pixelStorei(O.UNPACK_FLIP_Y_WEBGL,B.flipY),O.pixelStorei(O.UNPACK_PREMULTIPLY_ALPHA_WEBGL,B.premultiplyAlpha),O.pixelStorei(O.UNPACK_ALIGNMENT,B.unpackAlignment);const Gn=O.getParameter(O.UNPACK_ROW_LENGTH),at=O.getParameter(O.UNPACK_IMAGE_HEIGHT),bn=O.getParameter(O.UNPACK_SKIP_PIXELS),$i=O.getParameter(O.UNPACK_SKIP_ROWS),cn=O.getParameter(O.UNPACK_SKIP_IMAGES);O.pixelStorei(O.UNPACK_ROW_LENGTH,mt.width),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,mt.height),O.pixelStorei(O.UNPACK_SKIP_PIXELS,we),O.pixelStorei(O.UNPACK_SKIP_ROWS,Ne),O.pixelStorei(O.UNPACK_SKIP_IMAGES,ze);const kr=E.isDataArrayTexture||E.isData3DTexture,gt=B.isDataArrayTexture||B.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){const Fn=Se.get(E),Or=Se.get(B),gn=Se.get(Fn.__renderTarget),ri=Se.get(Or.__renderTarget);Ae.bindFramebuffer(O.READ_FRAMEBUFFER,gn.__webglFramebuffer),Ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,ri.__webglFramebuffer);for(let si=0;si<be;si++)kr&&O.framebufferTextureLayer(O.READ_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Se.get(E).__webglTexture,z,ze+si),E.isDepthTexture?(gt&&O.framebufferTextureLayer(O.DRAW_FRAMEBUFFER,O.COLOR_ATTACHMENT0,Se.get(B).__webglTexture,z,pt+si),O.blitFramebuffer(we,Ne,oe,fe,Ee,et,oe,fe,O.DEPTH_BUFFER_BIT,O.NEAREST)):gt?O.copyTexSubImage3D(Te,z,Ee,et,pt+si,we,Ne,oe,fe):O.copyTexSubImage2D(Te,z,Ee,et,pt+si,we,Ne,oe,fe);Ae.bindFramebuffer(O.READ_FRAMEBUFFER,null),Ae.bindFramebuffer(O.DRAW_FRAMEBUFFER,null)}else gt?E.isDataTexture||E.isData3DTexture?O.texSubImage3D(Te,z,Ee,et,pt,oe,fe,be,Jt,st,mt.data):B.isCompressedArrayTexture?O.compressedTexSubImage3D(Te,z,Ee,et,pt,oe,fe,be,Jt,mt.data):O.texSubImage3D(Te,z,Ee,et,pt,oe,fe,be,Jt,st,mt):E.isDataTexture?O.texSubImage2D(O.TEXTURE_2D,z,Ee,et,oe,fe,Jt,st,mt.data):E.isCompressedTexture?O.compressedTexSubImage2D(O.TEXTURE_2D,z,Ee,et,mt.width,mt.height,Jt,mt.data):O.texSubImage2D(O.TEXTURE_2D,z,Ee,et,oe,fe,Jt,st,mt);O.pixelStorei(O.UNPACK_ROW_LENGTH,Gn),O.pixelStorei(O.UNPACK_IMAGE_HEIGHT,at),O.pixelStorei(O.UNPACK_SKIP_PIXELS,bn),O.pixelStorei(O.UNPACK_SKIP_ROWS,$i),O.pixelStorei(O.UNPACK_SKIP_IMAGES,cn),z===0&&B.generateMipmaps&&O.generateMipmap(Te),Ae.unbindTexture()},this.copyTextureToTexture3D=function(E,B,X=null,q=null,z=0){return E.isTexture!==!0&&($r("WebGLRenderer: copyTextureToTexture3D function signature has changed."),X=arguments[0]||null,q=arguments[1]||null,E=arguments[2],B=arguments[3],z=arguments[4]||0),$r('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,B,X,q,z)},this.initRenderTarget=function(E){Se.get(E).__webglFramebuffer===void 0&&T.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?T.setTextureCube(E,0):E.isData3DTexture?T.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?T.setTexture2DArray(E,0):T.setTexture2D(E,0),Ae.unbindTexture()},this.resetState=function(){w=0,A=0,P=null,Ae.reset(),ct.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return 2e3}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(e){this._outputColorSpace=e;const t=this.getContext();t.drawingBufferColorspace=Qe._getDrawingBufferColorSpace(e),t.unpackColorSpace=Qe._getUnpackColorSpace()}}class nl{constructor(e,t=1,i=1e3){this.isFog=!0,this.name="",this.color=new De(e),this.near=t,this.far=i}clone(){return new nl(this.color,this.near,this.far)}toJSON(){return{type:"Fog",name:this.name,color:this.color.getHex(),near:this.near,far:this.far}}}class j0 extends wt{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new zn,this.environmentIntensity=1,this.environmentRotation=new zn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(e,t){return super.copy(e,t),e.background!==null&&(this.background=e.background.clone()),e.environment!==null&&(this.environment=e.environment.clone()),e.fog!==null&&(this.fog=e.fog.clone()),this.backgroundBlurriness=e.backgroundBlurriness,this.backgroundIntensity=e.backgroundIntensity,this.backgroundRotation.copy(e.backgroundRotation),this.environmentIntensity=e.environmentIntensity,this.environmentRotation.copy(e.environmentRotation),e.overrideMaterial!==null&&(this.overrideMaterial=e.overrideMaterial.clone()),this.matrixAutoUpdate=e.matrixAutoUpdate,this}toJSON(e){const t=super.toJSON(e);return this.fog!==null&&(t.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(t.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(t.object.backgroundIntensity=this.backgroundIntensity),t.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(t.object.environmentIntensity=this.environmentIntensity),t.object.environmentRotation=this.environmentRotation.toArray(),t}}class il extends Tt{constructor(e=null,t=1,i=1,r,s,a,o,l,c=1003,u=1003,d,h){super(null,a,o,l,c,u,r,s,d,h),this.isDataTexture=!0,this.image={data:e,width:t,height:i},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}}class Rc extends Ft{constructor(e,t,i,r=1){super(e,t,i),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=r}copy(e){return super.copy(e),this.meshPerAttribute=e.meshPerAttribute,this}toJSON(){const e=super.toJSON();return e.meshPerAttribute=this.meshPerAttribute,e.isInstancedBufferAttribute=!0,e}}const lr=new dt,Cc=new dt,Ys=[],Pc=new qi,$0=new dt,Vr=new Je,Wr=new Pr;class zi extends Je{constructor(e,t,i){super(e,t),this.isInstancedMesh=!0,this.instanceMatrix=new Rc(new Float32Array(i*16),16),this.instanceColor=null,this.morphTexture=null,this.count=i,this.boundingBox=null,this.boundingSphere=null;for(let r=0;r<i;r++)this.setMatrixAt(r,$0)}computeBoundingBox(){const e=this.geometry,t=this.count;this.boundingBox===null&&(this.boundingBox=new qi),e.boundingBox===null&&e.computeBoundingBox(),this.boundingBox.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,lr),Pc.copy(e.boundingBox).applyMatrix4(lr),this.boundingBox.union(Pc)}computeBoundingSphere(){const e=this.geometry,t=this.count;this.boundingSphere===null&&(this.boundingSphere=new Pr),e.boundingSphere===null&&e.computeBoundingSphere(),this.boundingSphere.makeEmpty();for(let i=0;i<t;i++)this.getMatrixAt(i,lr),Wr.copy(e.boundingSphere).applyMatrix4(lr),this.boundingSphere.union(Wr)}copy(e,t){return super.copy(e,t),this.instanceMatrix.copy(e.instanceMatrix),e.morphTexture!==null&&(this.morphTexture=e.morphTexture.clone()),e.instanceColor!==null&&(this.instanceColor=e.instanceColor.clone()),this.count=e.count,e.boundingBox!==null&&(this.boundingBox=e.boundingBox.clone()),e.boundingSphere!==null&&(this.boundingSphere=e.boundingSphere.clone()),this}getColorAt(e,t){t.fromArray(this.instanceColor.array,e*3)}getMatrixAt(e,t){t.fromArray(this.instanceMatrix.array,e*16)}getMorphAt(e,t){const i=t.morphTargetInfluences,r=this.morphTexture.source.data.data,s=i.length+1,a=e*s+1;for(let o=0;o<i.length;o++)i[o]=r[a+o]}raycast(e,t){const i=this.matrixWorld,r=this.count;if(Vr.geometry=this.geometry,Vr.material=this.material,Vr.material!==void 0&&(this.boundingSphere===null&&this.computeBoundingSphere(),Wr.copy(this.boundingSphere),Wr.applyMatrix4(i),e.ray.intersectsSphere(Wr)!==!1))for(let s=0;s<r;s++){this.getMatrixAt(s,lr),Cc.multiplyMatrices(i,lr),Vr.matrixWorld=Cc,Vr.raycast(e,Ys);for(let a=0,o=Ys.length;a<o;a++){const l=Ys[a];l.instanceId=s,l.object=this,t.push(l)}Ys.length=0}}setColorAt(e,t){this.instanceColor===null&&(this.instanceColor=new Rc(new Float32Array(this.instanceMatrix.count*3).fill(1),3)),t.toArray(this.instanceColor.array,e*3)}setMatrixAt(e,t){t.toArray(this.instanceMatrix.array,e*16)}setMorphAt(e,t){const i=t.morphTargetInfluences,r=i.length+1;this.morphTexture===null&&(this.morphTexture=new il(new Float32Array(r*this.count),r,this.count,1028,1015));const s=this.morphTexture.source.data.data;let a=0;for(let c=0;c<i.length;c++)a+=i[c];const o=this.geometry.morphTargetsRelative?1:1-a,l=r*e;s[l]=o,s.set(i,l+1)}updateMorphTargets(){}dispose(){return this.dispatchEvent({type:"dispose"}),this.morphTexture!==null&&(this.morphTexture.dispose(),this.morphTexture=null),this}}class Y0 extends Lr{static get type(){return"PointsMaterial"}constructor(e){super(),this.isPointsMaterial=!0,this.color=new De(16777215),this.map=null,this.alphaMap=null,this.size=1,this.sizeAttenuation=!0,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.color.copy(e.color),this.map=e.map,this.alphaMap=e.alphaMap,this.size=e.size,this.sizeAttenuation=e.sizeAttenuation,this.fog=e.fog,this}}const Lc=new dt,Ao=new Zo,Ks=new Pr,Zs=new N;class K0 extends wt{constructor(e=new Vt,t=new Y0){super(),this.isPoints=!0,this.type="Points",this.geometry=e,this.material=t,this.updateMorphTargets()}copy(e,t){return super.copy(e,t),this.material=Array.isArray(e.material)?e.material.slice():e.material,this.geometry=e.geometry,this}raycast(e,t){const i=this.geometry,r=this.matrixWorld,s=e.params.Points.threshold,a=i.drawRange;if(i.boundingSphere===null&&i.computeBoundingSphere(),Ks.copy(i.boundingSphere),Ks.applyMatrix4(r),Ks.radius+=s,e.ray.intersectsSphere(Ks)===!1)return;Lc.copy(r).invert(),Ao.copy(e.ray).applyMatrix4(Lc);const o=s/((this.scale.x+this.scale.y+this.scale.z)/3),l=o*o,c=i.index,d=i.attributes.position;if(c!==null){const h=Math.max(0,a.start),f=Math.min(c.count,a.start+a.count);for(let m=h,_=f;m<_;m++){const g=c.getX(m);Zs.fromBufferAttribute(d,g),Dc(Zs,g,l,r,e,t,this)}}else{const h=Math.max(0,a.start),f=Math.min(d.count,a.start+a.count);for(let m=h,_=f;m<_;m++)Zs.fromBufferAttribute(d,m),Dc(Zs,m,l,r,e,t,this)}}updateMorphTargets(){const t=this.geometry.morphAttributes,i=Object.keys(t);if(i.length>0){const r=t[i[0]];if(r!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let s=0,a=r.length;s<a;s++){const o=r[s].name||String(s);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=s}}}}}function Dc(n,e,t,i,r,s,a){const o=Ao.distanceSqToPoint(n);if(o<t){const l=new N;Ao.closestPointToPoint(n,l),l.applyMatrix4(i);const c=r.ray.origin.distanceTo(l);if(c<r.near||c>r.far)return;s.push({distance:c,distanceToRay:Math.sqrt(o),point:l,index:e,face:null,faceIndex:null,barycoord:null,object:a})}}class Ss extends Tt{constructor(e,t,i,r,s,a,o,l,c){super(e,t,i,r,s,a,o,l,c),this.isCanvasTexture=!0,this.needsUpdate=!0}}class xr extends Vt{constructor(e=1,t=1,i=1,r=32,s=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:e,radiusBottom:t,height:i,radialSegments:r,heightSegments:s,openEnded:a,thetaStart:o,thetaLength:l};const c=this;r=Math.floor(r),s=Math.floor(s);const u=[],d=[],h=[],f=[];let m=0;const _=[],g=i/2;let p=0;M(),a===!1&&(e>0&&x(!0),t>0&&x(!1)),this.setIndex(u),this.setAttribute("position",new vt(d,3)),this.setAttribute("normal",new vt(h,3)),this.setAttribute("uv",new vt(f,2));function M(){const v=new N,L=new N;let w=0;const A=(t-e)/i;for(let P=0;P<=s;P++){const b=[],y=P/s,D=y*(t-e)+e;for(let G=0;G<=r;G++){const U=G/r,V=U*l+o,Z=Math.sin(V),K=Math.cos(V);L.x=D*Z,L.y=-y*i+g,L.z=D*K,d.push(L.x,L.y,L.z),v.set(Z,A,K).normalize(),h.push(v.x,v.y,v.z),f.push(U,1-y),b.push(m++)}_.push(b)}for(let P=0;P<r;P++)for(let b=0;b<s;b++){const y=_[b][P],D=_[b+1][P],G=_[b+1][P+1],U=_[b][P+1];(e>0||b!==0)&&(u.push(y,D,U),w+=3),(t>0||b!==s-1)&&(u.push(D,G,U),w+=3)}c.addGroup(p,w,0),p+=w}function x(v){const L=m,w=new We,A=new N;let P=0;const b=v===!0?e:t,y=v===!0?1:-1;for(let G=1;G<=r;G++)d.push(0,g*y,0),h.push(0,y,0),f.push(.5,.5),m++;const D=m;for(let G=0;G<=r;G++){const V=G/r*l+o,Z=Math.cos(V),K=Math.sin(V);A.x=b*K,A.y=g*y,A.z=b*Z,d.push(A.x,A.y,A.z),h.push(0,y,0),w.x=Z*.5+.5,w.y=K*.5*y+.5,f.push(w.x,w.y),m++}for(let G=0;G<r;G++){const U=L+G,V=D+G;v===!0?u.push(V,V+1,U):u.push(V+1,V,U),P+=3}c.addGroup(p,P,v===!0?1:2),p+=P}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new xr(e.radiusTop,e.radiusBottom,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class rl extends xr{constructor(e=1,t=1,i=32,r=1,s=!1,a=0,o=Math.PI*2){super(0,e,t,i,r,s,a,o),this.type="ConeGeometry",this.parameters={radius:e,height:t,radialSegments:i,heightSegments:r,openEnded:s,thetaStart:a,thetaLength:o}}static fromJSON(e){return new rl(e.radius,e.height,e.radialSegments,e.heightSegments,e.openEnded,e.thetaStart,e.thetaLength)}}class sl extends Vt{constructor(e=[],t=[],i=1,r=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:e,indices:t,radius:i,detail:r};const s=[],a=[];o(r),c(i),u(),this.setAttribute("position",new vt(s,3)),this.setAttribute("normal",new vt(s.slice(),3)),this.setAttribute("uv",new vt(a,2)),r===0?this.computeVertexNormals():this.normalizeNormals();function o(M){const x=new N,v=new N,L=new N;for(let w=0;w<t.length;w+=3)f(t[w+0],x),f(t[w+1],v),f(t[w+2],L),l(x,v,L,M)}function l(M,x,v,L){const w=L+1,A=[];for(let P=0;P<=w;P++){A[P]=[];const b=M.clone().lerp(v,P/w),y=x.clone().lerp(v,P/w),D=w-P;for(let G=0;G<=D;G++)G===0&&P===w?A[P][G]=b:A[P][G]=b.clone().lerp(y,G/D)}for(let P=0;P<w;P++)for(let b=0;b<2*(w-P)-1;b++){const y=Math.floor(b/2);b%2===0?(h(A[P][y+1]),h(A[P+1][y]),h(A[P][y])):(h(A[P][y+1]),h(A[P+1][y+1]),h(A[P+1][y]))}}function c(M){const x=new N;for(let v=0;v<s.length;v+=3)x.x=s[v+0],x.y=s[v+1],x.z=s[v+2],x.normalize().multiplyScalar(M),s[v+0]=x.x,s[v+1]=x.y,s[v+2]=x.z}function u(){const M=new N;for(let x=0;x<s.length;x+=3){M.x=s[x+0],M.y=s[x+1],M.z=s[x+2];const v=g(M)/2/Math.PI+.5,L=p(M)/Math.PI+.5;a.push(v,1-L)}m(),d()}function d(){for(let M=0;M<a.length;M+=6){const x=a[M+0],v=a[M+2],L=a[M+4],w=Math.max(x,v,L),A=Math.min(x,v,L);w>.9&&A<.1&&(x<.2&&(a[M+0]+=1),v<.2&&(a[M+2]+=1),L<.2&&(a[M+4]+=1))}}function h(M){s.push(M.x,M.y,M.z)}function f(M,x){const v=M*3;x.x=e[v+0],x.y=e[v+1],x.z=e[v+2]}function m(){const M=new N,x=new N,v=new N,L=new N,w=new We,A=new We,P=new We;for(let b=0,y=0;b<s.length;b+=9,y+=6){M.set(s[b+0],s[b+1],s[b+2]),x.set(s[b+3],s[b+4],s[b+5]),v.set(s[b+6],s[b+7],s[b+8]),w.set(a[y+0],a[y+1]),A.set(a[y+2],a[y+3]),P.set(a[y+4],a[y+5]),L.copy(M).add(x).add(v).divideScalar(3);const D=g(L);_(w,y+0,M,D),_(A,y+2,x,D),_(P,y+4,v,D)}}function _(M,x,v,L){L<0&&M.x===1&&(a[x]=M.x-1),v.x===0&&v.z===0&&(a[x]=L/2/Math.PI+.5)}function g(M){return Math.atan2(M.z,-M.x)}function p(M){return Math.atan2(-M.y,Math.sqrt(M.x*M.x+M.z*M.z))}}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new sl(e.vertices,e.indices,e.radius,e.details)}}class ha extends sl{constructor(e=1,t=0){const i=(1+Math.sqrt(5))/2,r=[-1,i,0,1,i,0,-1,-i,0,1,-i,0,0,-1,i,0,1,i,0,-1,-i,0,1,-i,i,0,-1,i,0,1,-i,0,-1,-i,0,1],s=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(r,s,e,t),this.type="IcosahedronGeometry",this.parameters={radius:e,detail:t}}static fromJSON(e){return new ha(e.radius,e.detail)}}class al extends Vt{constructor(e=1,t=32,i=16,r=0,s=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:e,widthSegments:t,heightSegments:i,phiStart:r,phiLength:s,thetaStart:a,thetaLength:o},t=Math.max(3,Math.floor(t)),i=Math.max(2,Math.floor(i));const l=Math.min(a+o,Math.PI);let c=0;const u=[],d=new N,h=new N,f=[],m=[],_=[],g=[];for(let p=0;p<=i;p++){const M=[],x=p/i;let v=0;p===0&&a===0?v=.5/t:p===i&&l===Math.PI&&(v=-.5/t);for(let L=0;L<=t;L++){const w=L/t;d.x=-e*Math.cos(r+w*s)*Math.sin(a+x*o),d.y=e*Math.cos(a+x*o),d.z=e*Math.sin(r+w*s)*Math.sin(a+x*o),m.push(d.x,d.y,d.z),h.copy(d).normalize(),_.push(h.x,h.y,h.z),g.push(w+v,1-x),M.push(c++)}u.push(M)}for(let p=0;p<i;p++)for(let M=0;M<t;M++){const x=u[p][M+1],v=u[p][M],L=u[p+1][M],w=u[p+1][M+1];(p!==0||a>0)&&f.push(x,v,w),(p!==i-1||l<Math.PI)&&f.push(v,L,w)}this.setIndex(f),this.setAttribute("position",new vt(m,3)),this.setAttribute("normal",new vt(_,3)),this.setAttribute("uv",new vt(g,2))}copy(e){return super.copy(e),this.parameters=Object.assign({},e.parameters),this}static fromJSON(e){return new al(e.radius,e.widthSegments,e.heightSegments,e.phiStart,e.phiLength,e.thetaStart,e.thetaLength)}}class Zn extends Lr{static get type(){return"MeshStandardMaterial"}constructor(e){super(),this.isMeshStandardMaterial=!0,this.defines={STANDARD:""},this.color=new De(16777215),this.roughness=1,this.metalness=0,this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.emissive=new De(0),this.emissiveIntensity=1,this.emissiveMap=null,this.bumpMap=null,this.bumpScale=1,this.normalMap=null,this.normalMapType=0,this.normalScale=new We(1,1),this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.roughnessMap=null,this.metalnessMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new zn,this.envMapIntensity=1,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.flatShading=!1,this.fog=!0,this.setValues(e)}copy(e){return super.copy(e),this.defines={STANDARD:""},this.color.copy(e.color),this.roughness=e.roughness,this.metalness=e.metalness,this.map=e.map,this.lightMap=e.lightMap,this.lightMapIntensity=e.lightMapIntensity,this.aoMap=e.aoMap,this.aoMapIntensity=e.aoMapIntensity,this.emissive.copy(e.emissive),this.emissiveMap=e.emissiveMap,this.emissiveIntensity=e.emissiveIntensity,this.bumpMap=e.bumpMap,this.bumpScale=e.bumpScale,this.normalMap=e.normalMap,this.normalMapType=e.normalMapType,this.normalScale.copy(e.normalScale),this.displacementMap=e.displacementMap,this.displacementScale=e.displacementScale,this.displacementBias=e.displacementBias,this.roughnessMap=e.roughnessMap,this.metalnessMap=e.metalnessMap,this.alphaMap=e.alphaMap,this.envMap=e.envMap,this.envMapRotation.copy(e.envMapRotation),this.envMapIntensity=e.envMapIntensity,this.wireframe=e.wireframe,this.wireframeLinewidth=e.wireframeLinewidth,this.wireframeLinecap=e.wireframeLinecap,this.wireframeLinejoin=e.wireframeLinejoin,this.flatShading=e.flatShading,this.fog=e.fog,this}}const Uc={enabled:!1,files:{},add:function(n,e){this.enabled!==!1&&(this.files[n]=e)},get:function(n){if(this.enabled!==!1)return this.files[n]},remove:function(n){delete this.files[n]},clear:function(){this.files={}}};class Z0{constructor(e,t,i){const r=this;let s=!1,a=0,o=0,l;const c=[];this.onStart=void 0,this.onLoad=e,this.onProgress=t,this.onError=i,this.itemStart=function(u){o++,s===!1&&r.onStart!==void 0&&r.onStart(u,a,o),s=!0},this.itemEnd=function(u){a++,r.onProgress!==void 0&&r.onProgress(u,a,o),a===o&&(s=!1,r.onLoad!==void 0&&r.onLoad())},this.itemError=function(u){r.onError!==void 0&&r.onError(u)},this.resolveURL=function(u){return l?l(u):u},this.setURLModifier=function(u){return l=u,this},this.addHandler=function(u,d){return c.push(u,d),this},this.removeHandler=function(u){const d=c.indexOf(u);return d!==-1&&c.splice(d,2),this},this.getHandler=function(u){for(let d=0,h=c.length;d<h;d+=2){const f=c[d],m=c[d+1];if(f.global&&(f.lastIndex=0),f.test(u))return m}return null}}}const Zu=new Z0;class ol{constructor(e){this.manager=e!==void 0?e:Zu,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(e,t){const i=this;return new Promise(function(r,s){i.load(e,r,t,s)})}parse(){}setCrossOrigin(e){return this.crossOrigin=e,this}setWithCredentials(e){return this.withCredentials=e,this}setPath(e){return this.path=e,this}setResourcePath(e){return this.resourcePath=e,this}setRequestHeader(e){return this.requestHeader=e,this}}ol.DEFAULT_MATERIAL_NAME="__DEFAULT";class J0 extends ol{constructor(e){super(e)}load(e,t,i,r){this.path!==void 0&&(e=this.path+e),e=this.manager.resolveURL(e);const s=this,a=Uc.get(e);if(a!==void 0)return s.manager.itemStart(e),setTimeout(function(){t&&t(a),s.manager.itemEnd(e)},0),a;const o=us("img");function l(){u(),Uc.add(e,this),t&&t(this),s.manager.itemEnd(e)}function c(d){u(),r&&r(d),s.manager.itemError(e),s.manager.itemEnd(e)}function u(){o.removeEventListener("load",l,!1),o.removeEventListener("error",c,!1)}return o.addEventListener("load",l,!1),o.addEventListener("error",c,!1),e.slice(0,5)!=="data:"&&this.crossOrigin!==void 0&&(o.crossOrigin=this.crossOrigin),s.manager.itemStart(e),o.src=e,o}}class bs extends ol{constructor(e){super(e)}load(e,t,i,r){const s=new Tt,a=new J0(this.manager);return a.setCrossOrigin(this.crossOrigin),a.setPath(this.path),a.load(e,function(o){s.image=o,s.needsUpdate=!0,t!==void 0&&t(s)},i,r),s}}class Ju extends wt{constructor(e,t=1){super(),this.isLight=!0,this.type="Light",this.color=new De(e),this.intensity=t}dispose(){}copy(e,t){return super.copy(e,t),this.color.copy(e.color),this.intensity=e.intensity,this}toJSON(e){const t=super.toJSON(e);return t.object.color=this.color.getHex(),t.object.intensity=this.intensity,this.groundColor!==void 0&&(t.object.groundColor=this.groundColor.getHex()),this.distance!==void 0&&(t.object.distance=this.distance),this.angle!==void 0&&(t.object.angle=this.angle),this.decay!==void 0&&(t.object.decay=this.decay),this.penumbra!==void 0&&(t.object.penumbra=this.penumbra),this.shadow!==void 0&&(t.object.shadow=this.shadow.toJSON()),this.target!==void 0&&(t.object.target=this.target.uuid),t}}class Q0 extends Ju{constructor(e,t,i){super(e,i),this.isHemisphereLight=!0,this.type="HemisphereLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.groundColor=new De(t)}copy(e,t){return super.copy(e,t),this.groundColor.copy(e.groundColor),this}}const ho=new dt,Ic=new N,Fc=new N;class e_{constructor(e){this.camera=e,this.intensity=1,this.bias=0,this.normalBias=0,this.radius=1,this.blurSamples=8,this.mapSize=new We(512,512),this.map=null,this.mapPass=null,this.matrix=new dt,this.autoUpdate=!0,this.needsUpdate=!1,this._frustum=new el,this._frameExtents=new We(1,1),this._viewportCount=1,this._viewports=[new ot(0,0,1,1)]}getViewportCount(){return this._viewportCount}getFrustum(){return this._frustum}updateMatrices(e){const t=this.camera,i=this.matrix;Ic.setFromMatrixPosition(e.matrixWorld),t.position.copy(Ic),Fc.setFromMatrixPosition(e.target.matrixWorld),t.lookAt(Fc),t.updateMatrixWorld(),ho.multiplyMatrices(t.projectionMatrix,t.matrixWorldInverse),this._frustum.setFromProjectionMatrix(ho),i.set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),i.multiply(ho)}getViewport(e){return this._viewports[e]}getFrameExtents(){return this._frameExtents}dispose(){this.map&&this.map.dispose(),this.mapPass&&this.mapPass.dispose()}copy(e){return this.camera=e.camera.clone(),this.intensity=e.intensity,this.bias=e.bias,this.radius=e.radius,this.mapSize.copy(e.mapSize),this}clone(){return new this.constructor().copy(this)}toJSON(){const e={};return this.intensity!==1&&(e.intensity=this.intensity),this.bias!==0&&(e.bias=this.bias),this.normalBias!==0&&(e.normalBias=this.normalBias),this.radius!==1&&(e.radius=this.radius),(this.mapSize.x!==512||this.mapSize.y!==512)&&(e.mapSize=this.mapSize.toArray()),e.camera=this.camera.toJSON(!1).object,delete e.camera.matrix,e}}class t_ extends e_{constructor(){super(new Xu(-5,5,5,-5,.5,500)),this.isDirectionalLightShadow=!0}}class n_ extends Ju{constructor(e,t){super(e,t),this.isDirectionalLight=!0,this.type="DirectionalLight",this.position.copy(wt.DEFAULT_UP),this.updateMatrix(),this.target=new wt,this.shadow=new t_}dispose(){this.shadow.dispose()}copy(e){return super.copy(e),this.target=e.target.clone(),this.shadow=e.shadow.clone(),this}}class i_{constructor(e=!0){this.autoStart=e,this.startTime=0,this.oldTime=0,this.elapsedTime=0,this.running=!1}start(){this.startTime=Nc(),this.oldTime=this.startTime,this.elapsedTime=0,this.running=!0}stop(){this.getElapsedTime(),this.running=!1,this.autoStart=!1}getElapsedTime(){return this.getDelta(),this.elapsedTime}getDelta(){let e=0;if(this.autoStart&&!this.running)return this.start(),0;if(this.running){const t=Nc();e=(t-this.oldTime)/1e3,this.oldTime=t,this.elapsedTime+=e}return e}}function Nc(){return performance.now()}const kc=new dt;class r_{constructor(e,t,i=0,r=1/0){this.ray=new Zo(e,t),this.near=i,this.far=r,this.camera=null,this.layers=new Jo,this.params={Mesh:{},Line:{threshold:1},LOD:{},Points:{threshold:1},Sprite:{}}}set(e,t){this.ray.set(e,t)}setFromCamera(e,t){t.isPerspectiveCamera?(this.ray.origin.setFromMatrixPosition(t.matrixWorld),this.ray.direction.set(e.x,e.y,.5).unproject(t).sub(this.ray.origin).normalize(),this.camera=t):t.isOrthographicCamera?(this.ray.origin.set(e.x,e.y,(t.near+t.far)/(t.near-t.far)).unproject(t),this.ray.direction.set(0,0,-1).transformDirection(t.matrixWorld),this.camera=t):console.error("THREE.Raycaster: Unsupported camera type: "+t.type)}setFromXRController(e){return kc.identity().extractRotation(e.matrixWorld),this.ray.origin.setFromMatrixPosition(e.matrixWorld),this.ray.direction.set(0,0,-1).applyMatrix4(kc),this}intersectObject(e,t=!0,i=[]){return To(e,this,i,t),i.sort(Oc),i}intersectObjects(e,t=!0,i=[]){for(let r=0,s=e.length;r<s;r++)To(e[r],this,i,t);return i.sort(Oc),i}}function Oc(n,e){return n.distance-e.distance}function To(n,e,t,i){let r=!0;if(n.layers.test(e.layers)&&n.raycast(e,t)===!1&&(r=!1),r===!0&&i===!0){const s=n.children;for(let a=0,o=s.length;a<o;a++)To(s[a],e,t,!0)}}typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Yo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Yo);const zt=0,hs=1,Gt=2,fn=16,Qu=4,vi=fn*Qu;function s_(n){const e=n.length,t=n[0].length,i=new Uint8Array(t*e),r=new Uint8Array(t*e),s=new Int32Array(t*e),a=[];for(let o=0;o<e;o++){if(n[o].length!==t)throw new Error(`row ${o} width ${n[o].length} != ${t}`);for(let l=0;l<t;l++){const c=n[o][l],u=o*t+l;c==="#"?i[u]=zt:c==="+"?(i[u]=Gt,r[u]=0):c==="/"?(i[u]=Gt,r[u]=1):c==="~"?(i[u]=hs,a.push({i:u,rate:fn,sealed:0})):i[u]=hs}}return{w:t,h:e,tile:i,doorOpen:r,water:s,breaches:a}}const Kt=(n,e)=>n.tile[e]===hs||n.tile[e]===Gt&&n.doorOpen[e]===1,xi=(n,e)=>Math.floor(n.water[e]/fn);function yt(n,e){const t=e%n.w,i=e/n.w|0,r=[];return t>0&&r.push(e-1),t<n.w-1&&r.push(e+1),i>0&&r.push(e-n.w),i<n.h-1&&r.push(e+n.w),r}function ws(n){const e=new Int16Array(n.w*n.h).fill(-1);let t=0;for(let i=0;i<e.length;i++){if(n.tile[i]!==hs||e[i]>=0)continue;const r=[i];e[i]=t;for(let s=0;s<r.length;s++)for(const a of yt(n,r[s]))n.tile[a]===hs&&e[a]<0&&(e[a]=t,r.push(a));t++}return{room:e,count:t}}function a_(n,e,t,i,r){i.clear();for(const s of e[t]>=0?[t]:yt(n,t))e[s]>=0&&i.add(e[s]);for(const s of i)r.add(s);for(const s of yt(n,t))if(n.tile[s]===Gt&&n.doorOpen[s])for(const a of yt(n,s))e[a]>=0&&r.add(e[a])}function o_(n,e,t,i=null,r=null){let s=e[t];const a=l=>i?.has(e[l])?0:r?.has(e[l])?1:2;if(s<0){const l=yt(n,t).filter(c=>e[c]>=0).sort((c,u)=>a(c)-a(u)||n.water[u]-n.water[c])[0];l!==void 0&&(s=e[l])}const o=new Uint8Array(e.length);for(let l=0;l<o.length;l++)(e[l]>=0?e[l]===s:n.tile[l]===Gt&&yt(n,l).some(c=>e[c]===s))&&(o[l]=255);return{room:s,tiles:o}}function eh(n,e,t,i,r,s){const a=l=>Math.abs(l%n.w-r%n.w)+Math.abs((l/n.w|0)-(r/n.w|0)),o=l=>{const c=e[l]>=0?[e[l]]:yt(n,l).map(u=>e[u]);return c.some(u=>t.has(u))?0:c.some(u=>i.has(u))?1:2};return[...s].sort((l,c)=>o(l.i)-o(c.i)||a(l.i)-a(c.i)||l.id-c.id)}function l_(n,e,t){const i=new Map(e.map(s=>[s.id,s])),r=[];for(const s of[...n].reverse())for(const a of s)i.delete(a.id)&&r.push(a);return r.concat(t([...i.values()]))}function c_(n){for(const e of n.breaches){if(e.sealed>0){e.sealed--;continue}n.water[e.i]=Math.min(vi,n.water[e.i]+e.rate)}}function u_(n){const e=Int32Array.from(n.water),t=new Int32Array(n.water.length),i=Int32Array.from(e,r=>vi-r);for(let r=0;r<e.length;r++){if(e[r]===0||!Kt(n,r))continue;const s=yt(n,r).filter(o=>Kt(n,o)&&e[r]-e[o]>=2);if(!s.length)continue;let a=e[r];for(const o of s){const l=Math.min(Math.max(1,Math.floor((e[r]-e[o])/(s.length+1))),a,i[o]);l<=0||(t[r]-=l,t[o]+=l,a-=l,i[o]-=l)}}for(let r=0;r<n.water.length;r++)n.water[r]+=t[r]}function h_(n,e,t){if(n.doorOpen[e]=t?1:0,t||n.water[e]===0)return;const i=yt(n,e).filter(s=>Kt(n,s)).sort((s,a)=>n.water[s]-n.water[a]||s-a);let r=n.water[e];n.water[e]=0;for(const s of i){const a=vi-n.water[s],o=Math.min(a,r);if(n.water[s]+=o,r-=o,!r)break}}function d_(n,e,t){const i=Math.min(t,n.water[e]);return n.water[e]-=i,i}function f_(n,e=2){c_(n);for(let t=0;t<e;t++)u_(n)}function p_(n,e,t,i){const r=new Int32Array(n.w*n.h).fill(-2);r[e]=-1;const s=[e];for(let a=0;a<s.length;a++){const o=s[a];if(o!==e&&t(o)){let l=o;for(;r[l]!==e;)l=r[l];return l}for(const l of yt(n,o))r[l]===-2&&(!t(l)&&!i(l)||(r[l]=o,s.push(l)))}return-1}function ns(n,e,t){const i=new Int32Array(n.w*n.h).fill(-1);i[e]=0;const r=[e];for(let s=0;s<r.length;s++)for(const a of yt(n,r[s]))i[a]!==-1||!t(a)||(i[a]=i[r[s]]+1,r.push(a));return i}function Aa(n,e,t,i){const r=n.w*n.h,s=new Float64Array(r).fill(1/0),a=new Int32Array(r).fill(-1);s[e]=0;const o=[e];for(;o.length;){let l=0;for(let u=1;u<o.length;u++)s[o[u]]<s[o[l]]&&(l=u);const c=o.splice(l,1)[0];if(c!==e&&t(c)){const u=[];for(let d=c;d!==e;d=a[d])u.unshift(d);return u}for(const u of yt(n,c)){const d=i(u);isFinite(d)&&s[c]+d<s[u]&&(s[u]===1/0&&o.push(u),s[u]=s[c]+d,a[u]=c)}}return[]}function ll(n){let e=n>>>0;const t=()=>{e=e+1831565813>>>0;let i=e;return i=Math.imul(i^i>>>15,i|1),i^=i+Math.imul(i^i>>>7,i|61),((i^i>>>14)>>>0)/4294967296};return{next:t,int:i=>Math.floor(t()*i),pick:i=>i[Math.floor(t()*i.length)],state:()=>e}}const cl=2,an=6,Ro=6,m_=2,g_=48,aa={guard:{hp:2,dmg:1,glyph:"g"},eel:{hp:1,dmg:1,glyph:"e",steps:2}},__=2,th=1,nh=2,v_=3,da=4,x_=24,ul=fn/2,Bc=["pump","patch","foam"],hl=2,y_={pump:"a spare pump",foam:"a can of foam"},Co=20,Sr=(n,e)=>n.water[e]>=ul;function jt(n,e){const t=n.d;return xi(t,e)>=n.drownLevel?"over":xi(t,e)>=cl?"wade":Sr(t,e)?"swim":t.water[e]>0?"film":"dry"}const ih={n:[0,-1],s:[0,1],w:[-1,0],e:[1,0]};function rh(n,e=1){const t=s_(n),i={d:t,rng:ll(e),turn:0,tick:0,status:"playing",log:[],player:null,exit:-1,enemies:[],nextId:1,flow:2,drownLevel:Qu,surge:0,rush:0,cause:null,cut:0,deaths:[]};for(let r=0;r<t.h;r++)for(let s=0;s<t.w;s++){const a=n[r][s],o=r*t.w+s;a==="@"?i.player={i:o,hp:an,o2:Ro,maxO2:Ro,pumps:2}:a===">"?i.exit=o:a==="g"?zc(i,"guard",o):a==="e"&&zc(i,"eel",o)}if(!i.player)throw new Error("map has no @");if(i.exit<0)throw new Error("map has no >");return i}function zc(n,e,t){const i={id:n.nextId++,kind:e,i:t,hp:aa[e].hp,stranded:0,wet:0,cool:0};return n.enemies.push(i),i}const sh=(n,e)=>n.enemies.find(t=>t.i===e&&t.hp>0),oa=(n,e)=>n.player.i===e||!!sh(n,e),nn=(n,e)=>n.log.push(`[${n.turn}] ${e}`);function Po(n,e,t){if(n.player.suit>0&&t!=="drowning")return n.player.suit--,nn(n,`the mesh suit turns the ${t}`);n.player.hp=Math.max(0,n.player.hp-e),nn(n,`you take ${e} (${t})`),n.player.hp===0&&n.status==="playing"&&(n.status="dead",n.cause=t,nn(n,`you died: ${t}`))}function Lo(n,e,t){e.hp=0,n.deaths.push({id:e.id,kind:e.kind,i:e.i,why:t}),nn(n,`${e.kind} #${e.id} destroyed (${t})`)}const M_=(n,e)=>n.deaths.find(t=>t.id===e);function ah(n,e){if(n.status!=="playing")return!1;const t=n.player,i=n.d;let r=1;if(e.type==="move"){const s=Do(i,t.i,e.dir);if(s<0)return!1;const a=sh(n,s);if(a)a.hp-=1,nn(n,`you hit ${a.kind} #${a.id}`),a.hp<=0&&Lo(n,a,"you");else{if(!Kt(i,s))return!1;const o=Math.max(xi(i,t.i),xi(i,s));(o>=n.drownLevel||o>=cl&&!t.waders)&&(r=2),t.i=s,n.cache&&!n.cache.taken&&s===n.cache.i&&S_(n)}}else if(e.type==="door"){const s=Do(i,t.i,e.dir);if(s<0||i.tile[s]!==Gt||oa(n,s))return!1;const a=oh(n,s);nn(n,`door ${i.doorOpen[s]?"opened":"shut"}`),a&&nn(n,"the water rushes through")}else if(e.type==="pump"){if(t.pumps<=0||i.water[t.i]===0)return!1;t.pumps--,d_(i,t.i,g_),nn(n,`pumped (${t.pumps} left)`)}else if(e.type==="seal"){const s=dl(n);if(!t.foam||!s)return!1;t.foam--,s.sealed=Co,nn(n,`you foam the breach shut (${Co} turns)`)}else if(e.type!=="wait")return!1;for(n.turn++,n.cut=r;n.cut>0&&n.status==="playing";n.cut--)b_(n);return n.status==="playing"&&t.i===n.exit&&(n.status="escaped",nn(n,"you reach the hatch")),!0}function S_(n){const e=n.player,t=n.cache.kind;if(t==="patch"&&e.hp>=an)return nn(n,"supplies: a patch kit, left where it is (HP full)");if(n.cache.taken=!0,t==="pump"&&e.pumps++,t==="foam"&&(e.foam=(e.foam||0)+1),t!=="patch")return nn(n,`supplies: ${y_[t]}`);const i=e.hp;e.hp=Math.min(an,e.hp+hl),nn(n,`supplies: a patch kit, +${e.hp-i} HP`)}function dl(n){const e=n.player,t=[e.i,...yt(n.d,e.i)];return n.d.breaches.filter(i=>!i.sealed&&t.includes(i.i)).sort((i,r)=>r.rate-i.rate||i.i-r.i)[0]||null}function oh(n,e){const t=n.d,i=Math.max(...yt(t,e).map(r=>t.water[r]))-Math.min(...yt(t,e).filter(r=>Kt(t,r)).map(r=>t.water[r]));return h_(t,e,!t.doorOpen[e]),!t.doorOpen[e]||i<fn?!1:(n.rush=da,!0)}function Do(n,e,t){const i=ih[t];if(!i)return-1;const r=e%n.w+i[0],s=(e/n.w|0)+i[1];return r<0||s<0||r>=n.w||s>=n.h?-1:s*n.w+r}function b_(n){n.tick++;for(const e of n.enemies)e.hp>0&&n.status==="playing"&&lh(n,e);fl(n),w_(n),n.enemies=n.enemies.filter(e=>e.hp>0)}function fl(n){if(n.surge&&n.tick%10===0)for(const t of n.d.breaches)t.rate+=n.surge;const e=n.d.breaches.filter(t=>t.sealed===1);f_(n.d,n.rush>0?Math.max(n.flow,x_):n.flow),e.length&&nn(n,"the foam gives way"),n.rush>0&&n.rush--}function lh(n,e){const t=n.d,i=n.player,r=yt(t,e.i).includes(i.i);if(e.kind==="guard"){if(r)return Po(n,aa.guard.dmg,"guard");const s=p_(t,e.i,a=>a===i.i,a=>Kt(t,a)&&!oa(n,a));s>=0&&!oa(n,s)&&(e.i=s)}else if(e.kind==="eel"){if(e.stranded)return;if(e.cool>0){e.cool--;return}const s=ns(t,i.i,a=>Kt(t,a));for(let a=0;a<aa.eel.steps;a++){if(yt(t,e.i).includes(i.i)&&Sr(t,i.i))return e.cool=v_,Po(n,aa.eel.dmg,"eel");let o=-1,l=s[e.i]<0?1/0:s[e.i];for(const c of yt(t,e.i))!Kt(t,c)||!Sr(t,c)||oa(n,c)||s[c]<0||s[c]<l&&(o=c,l=s[c]);if(o<0)return;e.i=o}}}function w_(n){const e=n.d,t=n.player;for(const i of n.enemies)i.hp<=0||(i.kind==="guard"&&(i.wet=xi(e,i.i)>=th?i.wet+1:0,i.wet>=nh&&Lo(n,i,"shorted out")),i.kind==="eel"&&(Sr(e,i.i)?i.stranded=0:(i.stranded++,i.stranded>__&&Lo(n,i,"stranded"))));n.status==="playing"&&(xi(e,t.i)>=n.drownLevel?t.o2>0?t.o2--:Po(n,1,"drowning"):t.o2=Math.min(t.maxO2,t.o2+m_))}function Ta(n){const e=n.d;return{...n,d:{...e,tile:e.tile,doorOpen:Uint8Array.from(e.doorOpen),water:Int32Array.from(e.water),breaches:e.breaches.map(t=>({...t}))},rng:ll(n.rng.state()),player:{...n.player},cache:n.cache&&{...n.cache},enemies:n.enemies.map(t=>({...t})),log:[],deaths:[]}}function yi(n,e){if(n.tile[e]!==Gt||n.doorOpen[e])return null;const t=e%n.w,i=e/n.w|0,r=[];i>0&&i<n.h-1&&r.push([e-n.w,e+n.w]),t>0&&t<n.w-1&&r.push([e-1,e+1]);for(const[s,a]of r){if(!Kt(n,s)||!Kt(n,a))continue;const[o,l]=n.water[s]>=n.water[a]?[s,a]:[a,s],c=n.water[o]-n.water[l];return c>=fn?{from:o,to:l,head:c,levels:Math.floor(c/fn)}:null}return null}function E_(n){const e=n.d,t=n.player,{room:i}=ws(e),r=ns(e,n.exit,m=>e.tile[m]!==zt)[t.i],s=m=>yt(e,m).map(_=>i[_]).filter(_=>_>=0),a=i[t.i]>=0?[i[t.i]]:s(t.i),o=new Set(a);for(let m=0;m<i.length;m++)if(e.tile[m]===Gt&&e.doorOpen[m]&&s(m).some(_=>a.includes(_)))for(const _ of s(m))o.add(_);const l=n.enemies.filter(m=>m.kind==="guard"&&(i[m.i]>=0?o.has(i[m.i]):s(m.i).some(_=>o.has(_)))),c={hatch:r,guards:l.length,guardHp:l.reduce((m,_)=>m+_.hp,0),to:null,steps:0,o2Short:0};if(n.cause!=="drowning")return c;const u=m=>xi(e,m)>=n.drownLevel,d=new Int32Array(e.w*e.h).fill(-1),h=[t.i];d[t.i]=0;let f=1/0;for(let m=0;m<h.length;m++){const _=h[m];if(_===n.exit||!u(_)){const g=2*(u(_)?d[_]:d[_]-1);(g<f||g===f&&_===n.exit)&&(f=g,c.to=_===n.exit?"hatch":"air",c.steps=d[_]);continue}for(const g of yt(e,_))d[g]<0&&Kt(e,g)&&(d[g]=d[_]+1,h.push(g))}return c.to&&(c.o2Short=1+n.cut+f),c}const A_=3,T_=6;function Ra(n){const e=n.d,{room:t}=ws(e),i=new Set(e.breaches.map(d=>t[d.i])),r=d=>Aa(e,n.player.i,h=>h===n.exit,h=>e.tile[h]!==zt&&d(h)?1:1/0),s=r(()=>!0),a=r(d=>!i.has(t[d])),o=s.filter(d=>i.has(t[d]));if(o.length<A_||a.length-s.length<T_)return null;const l=new Set(a.map(d=>t[d]));for(const d of s)l.delete(t[d]);let c=0;for(;c<s.length&&s.at(-1-c)===a.at(-1-c);)c++;const u=a.slice(a.length-c).filter(d=>jt(n,d)==="over");return{short:s,dry:a,wet:o,end:u,guards:n.enemies.filter(d=>d.kind==="guard"&&l.has(t[d.i])).length}}function R_(n){const e=n.d,{room:t}=ws(e),i=s=>n.enemies.filter(a=>a.kind===s),r=Aa(e,n.player.i,s=>s===n.exit,s=>e.tile[s]!==zt?1:1/0);return{guards:i("guard").length,eels:i("eel").length,hatchGuards:i("guard").filter(s=>t[s.i]===t[n.exit]).length,breaches:e.breaches.length,under:r.filter(s=>jt(n,s)==="over").length}}const ch=6;function C_(n,e=ch){const t=Ra(n);if(!t)return null;const i=Ta(n);for(let r=0;r<e;r++)i.tick++,fl(i);return{...t,soon:t.wet.filter(r=>jt(i,r)==="over").length}}const fa=6;function pa(n,e,t=fa){const i=d=>{const h=Ta(n),f=new Map,m=h.enemies.filter(_=>_.kind==="guard");d&&oh(h,e);for(let _=0;_<t;_++){h.tick++;for(const g of m)g.hp>0&&lh(h,g);fl(h);for(const g of m)g.hp<=0||(g.wet=xi(h.d,g.i)>=th?g.wet+1:0,g.wet>=nh&&(g.hp=0,f.set(g.id,{at:g.i,tick:_+1})))}return{c:h,shorts:f}},{c:r,shorts:s}=i(!0),{c:a,shorts:o}=i(!1),l=ns(r.d,e,d=>r.d.water[d]>a.d.water[d]&&r.d.water[d]>n.d.water[d]),c=ns(r.d,e,d=>r.d.water[d]<a.d.water[d]),u=n.enemies.filter(d=>s.has(d.id)&&!o.has(d.id)&&l[s.get(d.id).at]>=0).map(d=>({id:d.id,what:"shorts",in:s.get(d.id).tick}));if(r.d.doorOpen[e]&&Sr(r.d,e)){const d=ns(r.d,e,h=>Kt(r.d,h)&&Sr(r.d,h));for(const h of n.enemies)h.kind==="eel"&&d[h.i]>=0&&u.push({id:h.id,what:"loose"})}return{after:r,idle:a,reach:l,ebb:c,hits:u,down:s.size}}const uh=20;function P_(n,e,t){return pa(n,e,uh).hits.filter(i=>i.what==="shorts"&&!t.some(r=>r.id===i.id)).map(i=>({...i,what:"later"}))}function L_(n,e){const t=n.d,i=n.player,r=o=>{const{after:l}=pa(o,e),c=Aa(l.d,i.i,u=>u===n.exit,u=>t.tile[u]===zt?1/0:jt(l,u)==="over"?26:1);return{guards:pa(o,e,uh).down,here:l.d.water[i.i],hatch:l.d.water[n.exit],under:c.filter(u=>jt(l,u)==="over").length}},s=r(n);let a=null;for(const o in ih){const l=Do(t,i.i,o),c=Ta(n);if(l===e||t.tile[l]!==Gt||!t.doorOpen[l]||!ah(c,{type:"door",dir:o})||c.status!=="playing")continue;const u=r(c),d=u.under<s.under||u.hatch<=s.hatch-fn,h=u.under>s.under||u.hatch>=s.hatch+fn,f=u.guards>s.guards||d&&!h;if(!f&&u.here-s.here<fn)continue;const m=g=>[s[g],u[g]],_={door:l,shut:f,guards:m("guards"),here:m("here"),hatch:m("hatch"),under:m("under")};(!a||f&&!a.shut||f===a.shut&&(u.guards>a.guards[1]||u.guards===a.guards[1]&&u.here>a.here[1]))&&(a=_)}return a}const Bt=6,dn=4,Mt=4,en=3,D_=["airlock","crawlway","hold"],U_=8;function I_(n){const e=Math.max(1,Math.min(8,n))-1;return{breaches:2+Math.floor(e/2),breachRate:12+2*e,guards:1+Math.floor(e/3),eels:e<2?0:1+Math.floor((e-2)/3),onRoute:.5,preflood:16+4*e,drownLevel:3,surge:0,flow:2,extraDoors:2,merges:2,crates:3,lock:[0,2,2][e]??3,tank:e?vi:48,fork:e<4?0:1+Math.floor(e/3)}}function F_(n,e=1,t={}){const i=ll(n*2654435761+e*97>>>0),r={...I_(e),...t},s=Mt*(Bt+1)+1,a=en*(dn+1)+1,o=Array.from({length:a},()=>Array(s).fill("#")),l=(R,C)=>C*Mt+R,c=R=>1+R*(Bt+1),u=R=>1+R*(dn+1);for(let R=0;R<en;R++)for(let C=0;C<Mt;C++)for(let k=0;k<dn;k++)for(let W=0;W<Bt;W++)o[u(R)+k][c(C)+W]=".";const d=[];for(let R=0;R<en;R++)for(let C=0;C<Mt;C++)C+1<Mt&&d.push({a:l(C,R),b:l(C+1,R),cx:C,cy:R,dir:"e"}),R+1<en&&d.push({a:l(C,R),b:l(C,R+1),cx:C,cy:R,dir:"s"});const h=e===1?null:e===2?"airlock":i.pick(D_.slice(e===3?1:0)),f=i.int(Mt*en),m=cr(i,d.filter(R=>R.a===f||R.b===f)),_=m[0],g=e>1&&m.find(R=>R.dir!==_.dir),p=_.a===f?_.b:_.a,M=R=>R.a===p||R.b===p,x=Array.from({length:Mt*en},(R,C)=>C),v=R=>{const C=x.filter(W=>!R.includes(W)),k=new Set(C.slice(0,1));for(const W of k)for(const ee of d)(ee.a===W||ee.b===W)&&!R.includes(ee.a)&&!R.includes(ee.b)&&k.add(ee.a).add(ee.b);return k.size===C.length},L=h==="hold"&&cr(i,d.filter(R=>M(R)&&R!==_)).find(R=>v([f,R.a,R.b])),w=e===1?[f]:L?[f,L.a,L.b]:[f,p],A=Array.from({length:Mt*en},(R,C)=>C),P=R=>A[R]===R?R:A[R]=P(A[R]),b=cr(i,d.filter(R=>!w.includes(R.a)&&!w.includes(R.b))),y=[],D=[];for(const R of b){const C=P(R.a),k=P(R.b);C!==k?(A[C]=k,y.push(R)):D.push(R)}const G=new Set(y.filter(R=>!M(R)).slice(0,r.merges)),U=y.filter(R=>!G.has(R)).concat(D.slice(0,r.extraDoors)),V=R=>{const C=[];if(R.dir==="e"){const k=c(R.cx)+Bt;for(let W=0;W<dn;W++)C.push([k,u(R.cy)+W])}else{const k=u(R.cy)+dn;for(let W=0;W<Bt;W++)C.push([c(R.cx)+W,k])}return C};if(L){G.add(L);const R=L.a===p?L.b:L.a,C=L.dir==="e";for(let k=0;k<dn;k++)for(let W=0;W<Bt;W++){const ee=C?W:k,se=(C?Bt:dn)/2;(R===L.b?ee>=se:ee<se)&&(o[u(R/Mt|0)+k][c(R%Mt)+W]="#")}}for(const R of G)for(const[C,k]of V(R))o[k][C]=".";for(const R of U){const C=V(R),[k,W]=C[1+i.int(C.length-2)];o[W][k]=i.next()<.3&&!M(R)?"/":"+"}const Z=e>1?[_,g]:[_],K=Z.find(R=>R.dir==="e"),ie=Z.find(R=>R.dir==="s"),$=K?K.a===f?Bt-1:0:i.pick([0,Bt-1]),le=ie?ie.a===f?dn-1:0:i.pick([0,dn-1]),he=le?2:1,xe=le?1:2,Be=Bt-1-$,Ke=c(f%Mt),j=u(f/Mt|0),ne=h?h==="crawlway"?(R,C)=>C===he?R!==Be:C!==le&&C!==xe:(R,C)=>(C===le||C===he)&&R!==$:(R,C)=>C!==le;for(let R=0;R<dn;R++)for(let C=0;C<Bt;C++)ne(C,R)&&(o[j+R][Ke+C]="#");h&&h!=="crawlway"&&(o[j+he][Ke+$]="+");const pe=R=>V(R)[R.dir==="e"?le:$];for(const R of Z){const[C,k]=pe(R);o[k][C]="+"}const ae=Array.from({length:Mt*en},()=>[]);for(const R of[...G,...U,...Z])ae[R.a].push(R.b),ae[R.b].push(R.a);const Ce=R=>{const C=Array(Mt*en).fill(-1);C[R]=0;const k=[R];for(let W=0;W<k.length;W++)for(const ee of ae[k[W]])C[ee]<0&&(C[ee]=C[k[W]]+1,k.push(ee));return C},Ie=[l(0,0),l(Mt-1,0),l(0,en-1),l(Mt-1,en-1)],ke=(R,C)=>{const k=Ce(R),W=Math.max(...C.map(ee=>k[ee]));return i.pick(C.filter(ee=>k[ee]===W))},lt=Ce(f),$e=Ie.filter(R=>!w.includes(R)&&lt[R]>=3);let Ze=e===1?f:L&&$e.length?$e.reduce((R,C)=>lt[C]<lt[R]?C:R):ke(f,Ie.filter(R=>!w.includes(R)));const O=e===1?ke(f,x):h==="hold"?p:f;let it=null;if(r.fork){const R=g.a===f?g.b:g.a,C=(se,ve)=>d.find(je=>je.a===se&&je.b===ve||je.a===ve&&je.b===se),k=se=>se.at(-1)===R?[se]:x.filter(ve=>!w.includes(ve)&&!se.includes(ve)&&C(se.at(-1),ve)).flatMap(ve=>k([...se,ve])),W=se=>se.slice(1).map((ve,je)=>C(ve,se[je])).filter(ve=>!ae[ve.a].includes(ve.b)),ee=se=>Math.min(...se.map(ve=>ve.length));for(const se of[Ze,...Ie.filter(ve=>ve!==Ze&&!w.includes(ve)&&lt[ve]>=3)]){const ve=k([se]);for(const je of ve)for(const Le of je.slice(1,-1))if(![...G].some(ft=>ft.a===Le||ft.b===Le))for(const ft of ve){if(ft.includes(Le))continue;const ln=[...new Set([...W(je),...W(ft)])],Ir=ve.filter(Sn=>W(Sn).every(Nr=>ln.includes(Nr)));if(ee(Ir.filter(Sn=>!Sn.includes(Le)))<=ee(Ir))continue;const Fr=100*ln.length+ft.length;(!it||Fr<it.cost)&&(it={wet:Le,round:ft,doors:ln,cost:Fr})}if(it){Ze=se;break}}for(const se of it?it.doors:[]){const ve=V(se),[je,Le]=ve[1+i.int(ve.length-2)];o[Le][je]="+",ae[se.a].push(se.b),ae[se.b].push(se.a)}for(const se of it?d:[])if(se.a===it.wet||se.b===it.wet)for(const[ve,je]of V(se))o[je][ve]==="/"&&(o[je][ve]="+")}const Xe=Ce(Ze),Ve=new Set,Ae=(R,C)=>C*s+R,rt=(R,C)=>o[C][R]==="."&&!Ve.has(Ae(R,C)),Se=R=>{const C=R%Mt,k=R/Mt|0,W=[];for(let ee=0;ee<dn;ee++)for(let se=0;se<Bt;se++)W.push([c(C)+se,u(k)+ee]);return W},T=(R,C,k=()=>!0)=>{const W=Se(R).filter(([ve,je])=>rt(ve,je)&&k(ve,je));if(!W.length)return null;const[ee,se]=i.pick(W);return o[se][ee]=C,Ve.add(Ae(ee,se)),[ee,se]},S=(R,C)=>[[1,0],[-1,0],[0,1],[0,-1]].some(([k,W])=>"+/".includes(o[C+W]?.[R+k])),H=(R,C)=>R===1||C===1||R===s-2||C===a-2,Q=R=>Math.abs(R-Ke-$);if(e>1)if(T(Ze,"@"),h==="crawlway"){T(f,">",(R,C)=>C===j+xe&&Q(R)===0);for(let R=0;R<r.lock;R++)T(f,"g",(C,k)=>k===j+xe&&Q(C)>2)}else if(h==="hold"){const[R,C]=pe(_);T(p,">",(k,W)=>Math.abs(k-R)+Math.abs(W-C)===U_);for(let k=0;k<r.lock;k++)T(f,"g",W=>Q(W)>1)}else{T(f,">",R=>Q(R)===3);for(let R=0;R<r.lock;R++)T(f,"g",(C,k)=>k!==j+le&&Q(C)>3)}else T(Ze,"@",R=>Q(R)===0),T(Ze,"g",R=>Q(R)===Bt-1),T(O,">");const te=[Ze,O,p,...L?[L.a,L.b,g.a,g.b]:[]];if(it){te.push(...it.round);for(let R=0;R<G.size;R++)for(const C of G)(te.includes(C.a)||te.includes(C.b))&&te.push(C.a,C.b)}const J=Gc(ae,Ze,O).filter(R=>!te.includes(R)),Me=cr(i,x.filter(R=>!te.includes(R)&&!J.includes(R))),ce=[],me=[];for(let R=L?1:0;R<r.breaches;R++){const C=J.length&&i.next()<r.onRoute?J:Me.length?Me:J;if(!C.length)break;const k=it&&me.length<r.fork,W=k?it.wet:i.pick(C),ee=T(W,"~",(se,ve)=>(k||H(se,ve))&&!S(se,ve));ee&&(ce.push(ee),me.push(W))}for(let R=0;R<r.eels&&R<ce.length;R++){const[C,k]=ce[R];for(const[W,ee]of[[1,0],[-1,0],[0,1],[0,-1]])if(rt(C+W,k+ee)){o[k+ee][C+W]="e",Ve.add(Ae(C+W,k+ee));break}}const qe=cr(i,x.filter(R=>Xe[R]>=2&&!te.includes(R))),re=it&&rh(o.map(R=>R.join(""))),ge=re&&Ra(re);let Ue=0;if(ge){const{room:R}=ws(re.d),C=new Set(ge.short.map(W=>R[W])),k=cr(i,ge.dry.slice(2*Bt).filter(W=>R[W]>=0&&!C.has(R[W])&&rt(W%s,W/s|0)));for(const W of k.slice(0,r.guards-1))o[W/s|0][W%s]="g",Ve.add(W),Ue++}for(let R=(e>1?0:1)+Ue;R<r.guards&&qe.length;R++)T(qe[R%qe.length],"g");for(let R=0;R<r.crates;R++){const C=i.int(Mt*en),k=(L?w:[f]).includes(C)?[]:Se(C).filter(([se,ve])=>rt(se,ve)&&!S(se,ve)&&!H(se,ve));if(!k.length)continue;const[W,ee]=i.pick(k);o[ee][W]="#",k_(o)||(o[ee][W]=".")}let Fe=null;if(e>1){const R=Gc(ae,Ze,O),C=x.filter(Le=>!w.includes(Le)&&!R.includes(Le)&&Xe[Le]>0),k=new Set([Ze]);for(let Le=0;Le<G.size;Le++)for(const ft of G)(k.has(ft.a)||k.has(ft.b))&&k.add(ft.a).add(ft.b);const W=C.filter(Le=>!k.has(Le)),ee=W.length?W:C,se=ee.filter(Le=>me.includes(Le)),ve=se.length?se:ee,je=ve.length?T(i.pick(ve),".",(Le,ft)=>!S(Le,ft)):null;je&&(Fe={i:Ae(...je),kind:i.pick(ce.length?Bc:Bc.filter(Le=>Le!=="foam"))})}const _e=o.map(R=>R.join("")),Ye=(R,C)=>Se(R).map(([k,W])=>[Ae(k,W),C]),Oe=L?[...Se(L.a),...V(L),...Se(L.b)]:Se(p),ct=[...new Set(me)].flatMap(R=>Ye(R,r.preflood)).concat(Oe.map(([R,C])=>[Ae(R,C),r.tank])),F=R=>R.flatMap(Se).map(([C,k])=>Ae(C,k));return{rows:_e,depth:e,seed:n,params:r,finale:h,startCell:Ze,exitCell:O,floodTiles:ct,cache:Fe,fork:it&&{wet:F([it.wet]),round:F(it.round)}}}function Gc(n,e,t){const i=Array(n.length).fill(-1);i[e]=e;const r=[e];for(let a=0;a<r.length;a++)for(const o of n[r[a]])i[o]<0&&(i[o]=r[a],r.push(o));const s=[];for(let a=t;a!==e;a=i[a])s.push(a);return s.concat(e).reverse()}function N_(n,e=1,t={}){const i=F_(n,e,t),r=rh(i.rows,n);for(const s of r.d.breaches)s.rate=i.params.breachRate;r.flow=i.params.flow,r.drownLevel=i.params.drownLevel,r.surge=i.params.surge;for(const[s,a]of i.floodTiles)Kt(r.d,s)&&(r.d.water[s]=a);for(const s of r.enemies)s.kind==="eel"&&(r.d.water[s.i]=Math.max(r.d.water[s.i],2*ul));return r.cache=i.cache&&{...i.cache,taken:!1},r.deck=i,r}function cr(n,e){for(let t=e.length-1;t>0;t--){const i=n.int(t+1);[e[t],e[i]]=[e[i],e[t]]}return e}function k_(n){const e=n.length,t=n[0].length;let i=-1,r=0;for(let o=0;o<e;o++)for(let l=0;l<t;l++)n[o][l]!=="#"&&(r++,n[o][l]==="@"&&(i=o*t+l));if(i<0)return!0;const s=new Uint8Array(t*e);s[i]=1;const a=[i];for(let o=0;o<a.length;o++){const l=a[o]%t,c=a[o]/t|0;for(const[u,d]of[[1,0],[-1,0],[0,1],[0,-1]]){const h=l+u,f=c+d,m=f*t+h;n[f]?.[h]===void 0||n[f][h]==="#"||s[m]||(s[m]=1,a.push(m))}}return a.length===r}const Dn=8,pl=2,Es=2,Uo=2,O_=2,Un={deckhand:{},rigger:{air:-2,foam:!0},freediver:{pumps:-1,air:3},bosun:{pumps:-1,air:-1,suit:!0}};function B_(n,e,t,i=null){const r=["pump","bottle","waders","suit","foam"].filter(o=>!i?.[o]&&!Un[i?.diver]?.[o]),s=Math.imul(n^2654435769,2654435761)+e*40503>>>7,a=s%r.length;return an-t-pl>=O_?["kit",r[a]]:[r[a],r[(a+1+(s>>>9)%(r.length-1))%r.length]]}function z_(n){const e=n.d.breaches.reduce((t,i)=>t+i.rate,0);return e>72?"fast":e>36?"steady":e?"slow":"dry"}function G_(n,e){const t={diver:n.diver,hp:n.hp,bottles:n.bottles||0,pumps:n.pumps||0,waders:!!n.waders||e==="waders",suit:!!n.suit||e==="suit",foam:!!n.foam||e==="foam"};return e==="bottle"?t.bottles++:e==="pump"?t.pumps++:e==="kit"&&(t.hp=an),t}function Ur(n,e,t=null,i={}){const r=N_(n*31+e>>>0,e,i),s=Un[t?.diver]||{};return t&&(r.player.hp=Math.min(an,t.hp+pl)),r.player.pumps=Es+(t?.pumps||0)+(s.pumps||0),r.player.o2=r.player.maxO2+=Uo*(t?.bottles||0)+(s.air||0),r.player.waders=!!t?.waders,r.player.suit=t?.suit||s.suit?1:0,r.player.foam=t?.foam||s.foam?1:0,r.depth=e,r}var H_=["http://localhost:4590","http://localhost:4591","http://127.0.0.1:4590","http://127.0.0.1:4591"],V_={numericBounds:{fps:[0,1e3],heap_mb:[0,65536],sample_rate:[1e-6,1]},keys:["level","mode","difficulty","score","duration_ms","result","step","board","fps","heap_mb","sample_rate"],bytesMax:1024,stringCharsMax:120,digitRunMin:9},W_={boardKeyCharsMax:48,boardLabelCharsMax:60,boardColumnsMax:8,boardColumnKeyCharsMax:32,boardColumnLabelCharsMax:24,boardVariantsMax:3,boardVariantValuesMax:12,boardVariantCombosMax:48,boardRunsPerPlayerMax:100},Hc={keys:{label:"string",mode:"string",level:"string",character:"string",duration_ms:"number",accuracy:"number",combo:"number"},maxStringLength:24,maxBytes:384,digitRunMin:9},X_=["Before OpenGame"],q_=["https://opengame.io","https://admin.opengame.io"],j_={sampleRate:.1,sampleWindowMs:5e3,sampleIntervalMs:6e4,samplesPerSessionMax:20,errorsPerSessionMax:20,errorIntervalMs:1e3};async function ml(n,e,t){let i=n.body?.getReader();if(!i)throw new Error("invalid_response");let r=()=>{i.cancel().catch(()=>{})};t.addEventListener("abort",r,{once:!0});let s=new TextDecoder,a=0,o="";try{if(t.aborted)throw new Error("timeout");for(;;){let{value:l,done:c}=await i.read();if(t.aborted)throw new Error("timeout");if(c)break;if(a+=l.byteLength,a>e)throw new Error("response_too_large");o+=s.decode(l,{stream:!0})}return JSON.parse(o+s.decode())}finally{t.removeEventListener("abort",r),r(),i.releaseLock()}}function ds(n){n.body?.cancel().catch(()=>{})}var $_=class{constructor(n,e=()=>{}){de(this,"session");de(this,"note");this.session=n,this.note=e}validId(n){return typeof n=="string"&&n.length<=48&&/^[a-z0-9][a-z0-9_-]*$/.test(n)}async request(n){let e=this.session();if(e.disposed)return{ok:!1,error:"disposed"};if(e.preview)return{ok:!1,error:"unavailable_in_preview"};if(!e.token)return{ok:!1,error:"unavailable"};let t=()=>{let i=this.session();return i.disposed?{ok:!1,error:"disposed"}:i.generation!==e.generation||i.token!==e.token?{ok:!1,error:"session_changed"}:null};try{let i=AbortSignal.timeout(1e4),r=await fetch(new URL("/v1/achievements","https://api.opengame.gg"),{method:n===void 0?"GET":"POST",credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer",signal:i,headers:{Authorization:`Bearer ${e.token}`,...n?{"Content-Type":"application/json"}:{}},...n?{body:JSON.stringify({achievement:n})}:{}}),s=t();if(s||!r.ok||r.status===202)return ds(r),s??{ok:!1,error:r.status===400?"invalid_achievement":"achievement_unavailable"};let a;try{a=await ml(r,131072,i)}catch{return t()??{ok:!1,error:i.aborted?"network":"invalid_response"}}let o=a,l=n===void 0?Array.isArray(a)&&a.every(c=>c&&typeof c=="object"&&this.validId(c.achievementId)&&typeof c.title=="string"&&typeof c.description=="string"&&typeof c.unlocked=="boolean"&&(c.unlocked?typeof c.unlockedAt=="string":c.unlockedAt===null)&&c.source==="game_reported"):o&&typeof o=="object"&&o.achievementId===n&&o.unlocked===!0&&typeof o.firstUnlock=="boolean"&&typeof o.unlockedAt=="string"&&o.source==="game_reported";return t()??(l?{ok:!0,value:a}:{ok:!1,error:"invalid_response"})}catch{return t()??{ok:!1,error:"network"}}}unlock(n){return this.note("achievement_unlock"),this.validId(n)?this.request(n):Promise.resolve({ok:!1,error:"invalid_achievement"})}list(){return this.note("achievement_list"),this.request()}};function Y_(n,e,t,i){let r=!1,s=0,a,o=0,l=0,c=-1/0,u=[],d=Math.random()<e.sampleRate,h=()=>{for(;u.length&&i("runtime_error",u[0]);)u.shift()},f=_=>{let g=Date.now();if(r||l>=e.errorsPerSessionMax||g-c<e.errorIntervalMs)return;l++,c=g;let p=_.type==="unhandledrejection",M;try{M=(p?_.reason:_.error)?.name}catch{}let x={TypeError:"type_error",RangeError:"range_error",ReferenceError:"reference_error",SyntaxError:"syntax_error",SecurityError:"security_error",NetworkError:"network_error",Error:"error"};u.push({result:typeof M=="string"&&Object.hasOwn(x,M)?x[M]:"unknown",step:p?"rejection":_.target&&_.target!==n?"resource":"exception"}),h()},m=()=>{if(h(),!d||r||s||o>=e.samplesPerSessionMax||!t()||!n.requestAnimationFrame)return;let _,g=0,p=M=>{if(s=0,r||!t())return;_===void 0?_=M:g++;let x=M-_;if(x<e.sampleWindowMs){s=n.requestAnimationFrame(p);return}let v={fps:g*1e3/x,sample_rate:e.sampleRate},L=n.performance.memory?.usedJSHeapSize;typeof L=="number"&&Number.isFinite(L)&&L>=0&&(v.heap_mb=L/(1024*1024)),i("runtime_performance",v)&&o++};s=n.requestAnimationFrame(p)};return n.addEventListener("error",f,!0),n.addEventListener("unhandledrejection",f),{reset(){s&&n.cancelAnimationFrame(s),s=0,u.length=0},resume(){if(h(),!t()){s&&n.cancelAnimationFrame(s),s=0,clearInterval(a),a=void 0;return}d&&!r&&(m(),a||(a=setInterval(m,e.sampleIntervalMs)))},stop(){r=!0,clearInterval(a),s&&n.cancelAnimationFrame(s),u.length=0,n.removeEventListener("error",f,!0),n.removeEventListener("unhandledrejection",f)}}}var Io=Symbol.for("opengame.sdk"),Fo=globalThis;function hh(){if(!Object.hasOwn(Fo,Io))return;let n=Fo[Io];if(n&&Object.hasOwn(n,"major")&&n.major===0&&Object.hasOwn(n,"capabilities"))return n.capabilities}function K_(n){let e=hh();return e&&Object.hasOwn(e,n)?e[n]:void 0}function Z_(n,e,t=!1){return Fo[Io]=Object.freeze({major:0,capabilities:Object.freeze({...t?{}:hh(),[n]:e})}),e}function J_(n,e,t=[]){if(typeof n!="string"||!n||n.length>e||/[\s\\\u0000-\u001f\u007f]/u.test(n)||!/^https:\/\//i.test(n))return null;let i=n.slice(8).split(/[/?#]/u)[0];if(!i||/[%@]/u.test(i)||!/^[\x21-\x7e]+$/u.test(i))return null;try{let r=new URL(n);return i.toLowerCase()!==r.host.toLowerCase()||r.protocol!=="https:"||r.username||r.password||!r.hostname||t.includes(r.origin)?null:r.href.length<=e?r.href:null}catch{return null}}function No(n){let e=Array.isArray(n)?n[0]:n;if(typeof e!="string")return null;if(/^[\w-]{22}$/.test(e))return e;let t=e.toUpperCase().replace(/[^A-Z0-9]/g,"");return/^[A-Z0-9]{4,12}$/.test(t)?t:null}function Q_(n,e){if(typeof n!="string"||No(e)!==e)return null;try{let t=new URL(n);return t.searchParams.set("join",e),t.hash="",t.href}catch{return null}}var ev=/^[a-z]{1,16}(\.[a-z]{1,16}){2}(\.[a-z]{1,16}(\.(male|female)(\.[a-z]{1,16}){0,4})?)?$/;function tv(n){return typeof n!="string"?null:ev.exec(n)?.[0]===n?n:null}var nv=/^c[1-9]\d*(?:\.[a-z]{1,16}(?:-[a-z]{1,16})*){5,}$/;function iv(n){return typeof n=="string"&&n.length<=256&&nv.test(n)?n:null}function dh(n,e){let t={};if(!n||typeof n!="object")return t;let i=new RegExp(`\\p{Nd}{${e.digitRunMin},}`,"u"),r=s=>s.split(/\s+/u).some(a=>a.split("@").some((o,l,c)=>{let u=o.indexOf(".",1);return l>0&&c[l-1].length>0&&u>0&&u<o.length-1}));for(let s of e.keys){if(!Object.hasOwn(n,s))continue;let a=n[s],o=e.numericBounds?.[s];if(o&&(typeof a!="number"||!Number.isFinite(a)||a<o[0]||a>o[1]))continue;if(typeof a=="number"){if(!Number.isFinite(a)||Math.abs(a)>=10**(e.digitRunMin-1))continue}else if(typeof a=="string"){if(a.length>e.bytesMax)continue;let c=a.normalize("NFKC");if(c.length>e.bytesMax||r(c)||i.test(c))continue;a=a.slice(0,e.stringCharsMax)}else if(typeof a!="boolean")continue;let l={...t,[s]:a};new TextEncoder().encode(JSON.stringify(l)).byteLength>e.bytesMax||(t[s]=a)}return t}var rv={а:"a",ɑ:"a",е:"e",ε:"e",і:"i",ι:"i",ı:"i","ӏ":"l",ɡ:"g",о:"o",ο:"o",р:"p",ρ:"p",с:"c",ϲ:"c",ѕ:"s",т:"t",τ:"t",у:"y",х:"x",χ:"x",κ:"k",п:"n"},Vc={0:"o",1:"i",3:"e",4:"a",5:"s",7:"t","@":"a",$:"s"};function sv(n){let e=n.normalize("NFKC").toLowerCase().normalize("NFD").replace(/[\p{M}\p{Cf}]/gu,"").replace(/./gu,i=>rv[i]??i),t=e.replace(/[013457@$]/g,i=>Vc[i]);return e.includes("1")?[t,e.replace(/[013457@$]/g,i=>i==="1"?"l":Vc[i])]:[t]}function Wc(n,e){if(n==null)return{ok:!0,meta:{}};if(typeof n!="object"||Array.isArray(n))return{ok:!1,reason:"meta must be an object"};let t={};for(let[i,r]of Object.entries(n)){let s=Object.hasOwn(e.keys,i)?e.keys[i]:void 0;if(s===void 0)return{ok:!1,reason:`meta key not allowed: ${i}`};if(typeof r!==s)return{ok:!1,reason:`meta.${i} must be a ${s}`};if(s==="string"){if(r.length>e.maxStringLength)return{ok:!1,reason:`meta.${i} is longer than ${e.maxStringLength}`};let a=dh({[i]:r},{keys:[i],bytesMax:e.maxBytes,stringCharsMax:e.maxStringLength,digitRunMin:e.digitRunMin});if(!Object.hasOwn(a,i))return{ok:!1,reason:`meta.${i} contains a private contact value`}}else if(s==="number"&&!Number.isFinite(r))return{ok:!1,reason:`meta.${i} must be finite`};t[i]=r}return new TextEncoder().encode(JSON.stringify(t)).byteLength>e.maxBytes?{ok:!1,reason:`meta is larger than ${e.maxBytes} bytes`}:{ok:!0,meta:t}}function av(n,e,t){if(!Number.isFinite(n))return{state:"rejected",stored:0};let i=e.plausible_max,r=e.plausible_min;return i!==null&&n>i?{state:n>i*t?"rejected":"clamped",stored:i}:r!==null&&n<r?{state:n*t<r?"rejected":"clamped",stored:r}:{state:"ok",stored:n}}function ov(n,e){if(typeof n!="string"||!Array.isArray(e)||e.length===0)return!1;let t=r=>sv(r).map(s=>s.replace(/[^\p{L}\p{N}]/gu,"")),i=new Set(t(n));return e.some(r=>typeof r=="string"&&t(r).some(s=>i.has(s)))}var fs=Object.freeze(["number","integer","duration_ms","duration_s","percent","distance_m"]),lv=Object.freeze(["best","runs","career"]),Xc=Object.freeze(["sum","count","max","min"]),qc=Object.freeze(["count","sum","max","min","avg","ratio"]),jc=Object.freeze(["eq","lt","lte","gt","gte"]),ps="score",cv=new Set([ps,"rank","player","name","all"]),ms=/^[a-z][a-z0-9_]*$/,uv=/^[a-z0-9][a-z0-9_-]*$/,Mi=n=>!!(n&&typeof n=="object"&&!Array.isArray(n)),Mn=n=>typeof n=="number"&&Number.isFinite(n),gs=(n,e)=>typeof n=="string"&&n.trim().length>0&&[...n.trim()].length<=e,Pe=n=>({ok:!1,reason:n});function hv(n,e){if(!Mi(n))return Pe("A leaderboard must be an object.");let t=new Set(["key","label","order","min","max","scoreLabel","format","keep","runsPerPlayer","columns","variants","from","scoreAgg"]);for(let l of Object.keys(n))if(!t.has(l))return Pe(`Unknown leaderboard field: ${l.slice(0,32)}.`);if(typeof n.key!="string"||!ms.test(n.key)||n.key.length>e.boardKeyCharsMax)return Pe("Use a lowercase board key.");if(n.order!=="asc"&&n.order!=="desc")return Pe(`${n.key}: order must be asc or desc.`);if(n.label!==void 0&&!gs(n.label,e.boardLabelCharsMax))return Pe(`${n.key}: label is empty or too long.`);let i=fh(n,n.key);if(i)return Pe(i);if(n.scoreLabel!==void 0&&!gs(n.scoreLabel,e.boardColumnLabelCharsMax))return Pe(`${n.key}: scoreLabel is empty or too long.`);if(n.format!==void 0&&!fs.includes(n.format))return Pe(`${n.key}: format must be one of ${fs.join(", ")}.`);if(n.keep!==void 0&&!lv.includes(n.keep))return Pe(`${n.key}: keep must be best, runs or career.`);let r=n.keep??"best",s=r==="career";if(s!==(n.from!==void 0)||s!==(n.scoreAgg!==void 0))return Pe(`${n.key}: a career board names the board it is fed from and its scoreAgg, and only a career board does.`);if(s){if(typeof n.from!="string"||!ms.test(n.from)||n.from.length>e.boardKeyCharsMax||n.from===n.key)return Pe(`${n.key}: from names another board of this game by its key.`);if(!Xc.includes(n.scoreAgg))return Pe(`${n.key}: scoreAgg must be one of ${Xc.join(", ")}.`);if(n.min!==void 0||n.max!==void 0)return Pe(`${n.key}: a career board has no bounds of its own; its source board's bounds hold every run it counts.`)}if(r==="runs"!=(n.runsPerPlayer!==void 0)||n.runsPerPlayer!==void 0&&(!Number.isSafeInteger(n.runsPerPlayer)||n.runsPerPlayer<1||n.runsPerPlayer>e.boardRunsPerPlayerMax))return Pe(`${n.key}: a board that keeps runs sets runsPerPlayer, a whole number from 1 to ${e.boardRunsPerPlayerMax}, and only such a board sets it.`);let a=[];if(n.columns!==void 0){if(!Array.isArray(n.columns)||n.columns.length>e.boardColumnsMax)return Pe(`${n.key}: at most ${e.boardColumnsMax} columns.`);for(let l of n.columns){let c=dv(l,e,n.key,s);if(!c.ok)return c;if(a.some(d=>d.key===c.column.key))return Pe(`${n.key}: column ${c.column.key} is declared twice.`);let u=c.column.agg==="ratio"?c.column:null;if(u&&u.of.some(d=>!a.some(h=>h.key===d&&h.agg!=="ratio")))return Pe(`${n.key}.${u.key}: a ratio divides two columns declared before it.`);if(u?.requires&&!a.some(d=>d.key===u.requires.column&&d.agg!=="ratio"))return Pe(`${n.key}.${u.key}: requires names a column declared before it.`);a.push(c.column)}}if(s){let l=2;for(let c of a)l+=c.agg==="avg"?3*c.key.length+8+90:c.key.length+30;if(l>1024)return Pe(`${n.key}: its columns could outgrow a row's 1024 bytes of stats; use fewer columns, shorter keys or fewer averages.`)}let o=[];if(n.variants!==void 0){if(!Array.isArray(n.variants)||n.variants.length>e.boardVariantsMax)return Pe(`${n.key}: at most ${e.boardVariantsMax} variants.`);let l=1;for(let c of n.variants){let u=mv(c,e,n.key);if(!u.ok)return u;if(o.some(d=>d.key===u.variant.key))return Pe(`${n.key}: variant ${u.variant.key} is declared twice.`);o.push(u.variant),l*=u.variant.values.length+1}if(l>e.boardVariantCombosMax)return Pe(`${n.key}: its variants make ${l} combinations, more than ${e.boardVariantCombosMax}.`)}return{ok:!0,shape:Object.freeze({key:n.key,label:n.label?.trim()??null,order:n.order,min:Mn(n.min)?n.min:null,max:Mn(n.max)?n.max:null,scoreLabel:n.scoreLabel?.trim()??null,format:n.format??"number",keep:r,runsPerPlayer:r==="runs"?n.runsPerPlayer:1,columns:Object.freeze(a),variants:Object.freeze(o),...s?{from:n.from,scoreAgg:n.scoreAgg}:{}})}}var $c=n=>n==null||Mn(n)&&(n===0||Math.abs(n)>=1e-300&&Math.abs(n)<=1e300);function fh(n,e){return $c(n.min)?$c(n.max)?Mn(n.min)&&Mn(n.max)&&n.min>n.max?`${e}: min is greater than max.`:null:`${e}: max must be a number between -1e300 and 1e300.`:`${e}: min must be a number between -1e300 and 1e300.`}function dv(n,e,t,i=!1){if(!Mi(n))return Pe(`${t}: a column must be an object.`);let r=["key","label","format","order","sortable","min","max","decimals",...i?["agg","of","where","scale","requires"]:[]];for(let l of Object.keys(n))if(!r.includes(l))return Pe(`${t}: unknown column field ${l.slice(0,32)}${i?"":" (agg, of and where belong to career boards)"}.`);if(typeof n.key!="string"||!ms.test(n.key)||n.key.length>e.boardColumnKeyCharsMax)return Pe(`${t}: use a lowercase column key.`);if(cv.has(n.key))return Pe(`${t}: ${n.key} is reserved; pick another column key.`);if(!gs(n.label,e.boardColumnLabelCharsMax))return Pe(`${t}.${n.key}: label is empty or too long.`);if(n.format!==void 0&&!fs.includes(n.format))return Pe(`${t}.${n.key}: format must be one of ${fs.join(", ")}.`);if(n.order!==void 0&&n.order!=="asc"&&n.order!=="desc")return Pe(`${t}.${n.key}: order must be asc or desc.`);if(n.sortable!==void 0&&typeof n.sortable!="boolean")return Pe(`${t}.${n.key}: sortable must be true or false.`);let s=fh(n,`${t}.${n.key}`);if(s)return Pe(s);let a={key:n.key,label:n.label.trim(),format:n.format??"number",order:n.order??"desc",sortable:n.sortable??!0,min:Mn(n.min)?n.min:null,max:Mn(n.max)?n.max:null};if(n.decimals!==void 0&&(!Number.isSafeInteger(n.decimals)||n.decimals<0||n.decimals>4))return Pe(`${t}.${n.key}: decimals is a whole number from 0 to 4.`);if(n.decimals!==void 0&&(a.decimals=n.decimals),!i)return{ok:!0,column:Object.freeze(a)};a.decimals===void 0&&(n.agg==="avg"||n.agg==="ratio")&&(a.decimals=1);let o=fv(n,`${t}.${n.key}`);return o.ok?n.min!==void 0||n.max!==void 0?Pe(`${t}.${n.key}: a career column has no bounds; the runs it counts were held to the source board's.`):{ok:!0,column:Object.freeze({...a,...o.agg})}:o}function fv(n,e){if(!qc.includes(n.agg))return Pe(`${e}: agg must be one of ${qc.join(", ")}.`);let t=r=>r===ps||typeof r=="string"&&ms.test(r)&&r.length<=32;if(n.agg==="ratio"){if(!Array.isArray(n.of)||n.of.length!==2||!n.of.every(t)||n.of[0]===n.of[1])return Pe(`${e}: a ratio's of is two column keys, [numerator, denominator].`);if(n.where!==void 0)return Pe(`${e}: a ratio has no where.`);if(n.scale!==void 0&&(!Mn(n.scale)||n.scale<=0||n.scale>1e6))return Pe(`${e}: scale is a positive number, such as 100 for a percentage.`);let r=null;if(n.requires!==void 0){if(!Mi(n.requires)||Object.keys(n.requires).some(s=>s!=="column"&&s!=="atLeast")||!t(n.requires.column)||!Mn(n.requires.atLeast)||n.requires.atLeast<0)return Pe(`${e}: requires is { column, atLeast }, such as { "column": "matches", "atLeast": 5 }.`);r={column:n.requires.column,atLeast:n.requires.atLeast}}return{ok:!0,agg:{agg:"ratio",of:[...n.of],scale:n.scale??1,requires:r}}}if(n.scale!==void 0||n.requires!==void 0)return Pe(`${e}: scale and requires belong to a ratio.`);if(n.agg==="count"?n.of!==void 0&&!t(n.of):!t(n.of))return Pe(`${e}: of names what is aggregated, score or a column of the source board${n.agg==="count"?" (a count may leave it out)":""}.`);let i=null;if(n.where!==void 0){if(!Mi(n.where)||Object.keys(n.where).some(r=>!["of","op","value"].includes(r))||!t(n.where.of)||!jc.includes(n.where.op)||!Mn(n.where.value))return Pe(`${e}: where is { of, op, value }, op one of ${jc.join(", ")}, such as { "of": "placement", "op": "eq", "value": 1 }.`);i={of:n.where.of,op:n.where.op,value:n.where.value}}return{ok:!0,agg:{agg:n.agg,of:n.of??null,where:i}}}function pv(n){for(let e of n.filter(t=>t.keep==="career")){let t=n.find(r=>r.key===e.from);if(!t)return`${e.key}: it is fed from ${e.from}, which this game does not declare.`;if(t.keep==="career")return`${e.key}: a career board is fed by a board of runs or bests, not by ${e.from}, another career board.`;let i=new Set([ps,...t.columns.map(r=>r.key)]);for(let r of e.columns){let s=(r.agg==="ratio"?[]:[r.of,r.where?.of].filter(Boolean)).find(a=>!i.has(a));if(s)return`${e.key}.${r.key}: ${s} is not ${e.from}'s score or one of its columns.`}for(let r of e.variants){let s=t.variants.find(a=>a.key===r.key);if(!s||r.values.some(a=>!s.values.some(o=>o.key===a.key)))return`${e.key}: variant ${r.key} must be one of ${e.from}'s, with values it has.`}}return null}function mv(n,e,t){if(!Mi(n))return Pe(`${t}: a variant must be an object.`);for(let r of Object.keys(n))if(!["key","label","values"].includes(r))return Pe(`${t}: unknown variant field ${r.slice(0,32)}.`);if(typeof n.key!="string"||!ms.test(n.key)||n.key.length>e.boardColumnKeyCharsMax)return Pe(`${t}: use a lowercase variant key.`);if(!gs(n.label,e.boardColumnLabelCharsMax))return Pe(`${t}.${n.key}: label is empty or too long.`);if(!Array.isArray(n.values)||n.values.length<1||n.values.length>e.boardVariantValuesMax)return Pe(`${t}.${n.key}: declare from 1 to ${e.boardVariantValuesMax} values.`);let i=[];for(let r of n.values){if(!Mi(r)||Object.keys(r).some(s=>s!=="key"&&s!=="label")||typeof r.key!="string"||!uv.test(r.key)||r.key.length>e.boardColumnKeyCharsMax||r.key==="all"||!gs(r.label,e.boardColumnLabelCharsMax))return Pe(`${t}.${n.key}: each value needs a lowercase key (not "all") and a label.`);if(i.some(s=>s.key===r.key))return Pe(`${t}.${n.key}: value ${r.key} is declared twice.`);i.push(Object.freeze({key:r.key,label:r.label.trim()}))}return{ok:!0,variant:Object.freeze({key:n.key,label:n.label.trim(),values:Object.freeze(i)})}}function Yc(n,e){if(n==null)return{ok:!0,tags:{}};if(!Mi(n))return Pe("tags must be an object");let t={};for(let[i,r]of Object.entries(n)){let s=e.find(a=>a.key===i);if(!s)return Pe(`tags.${i.slice(0,32)} is not a variant of this board`);if(typeof r!="string"||!s.values.some(a=>a.key===r))return Pe(`tags.${i} must be one of ${s.values.map(a=>a.key).join(", ")}`);t[i]=r}return{ok:!0,tags:t}}function gv(n,e,t){if(n==null)return{ok:!0,stats:{},ignored:[],state:"ok"};if(!Mi(n))return Pe("stats must be an object");let i={},r=[],s="ok";for(let[a,o]of Object.entries(n)){let l=e.find(u=>u.key===a);if(!l){r.length<8&&r.push(`stats.${a.slice(0,24)}`);continue}if(!_v(o))return Pe(`stats.${a} must be a finite number from -1e15 to 1e15, and 0 or at least 1e-6 from it`);let c=vv(o,l.min,l.max,t.clampTolerance);i[a]=c.stored,s=ph(s,c.state)}return new TextEncoder().encode(JSON.stringify(i)).byteLength>t.statsBytesMax?Pe(`stats is larger than ${t.statsBytesMax} bytes`):{ok:!0,stats:i,ignored:r,state:s}}var _v=n=>Mn(n)&&Math.abs(n)<=1e15&&(n===0||Math.abs(n)>=1e-6);function vv(n,e,t,i){return Mn(n)?t!==null&&n>t?{state:n>t*i?"rejected":"clamped",stored:t}:e!==null&&n<e?{state:n*i<e?"rejected":"clamped",stored:e}:{state:"ok",stored:n}:{state:"rejected",stored:0}}var Kc={ok:0,clamped:1,rejected:2};function ph(n,e){return Kc[e]>Kc[n]?e:n}function xv(n,e){if(n==null||n===""||n===ps)return{key:ps,order:e.order};let t=e.columns.find(i=>i.key===n&&i.sortable);return t?{key:t.key,order:t.order}:null}function Zc(n){return Object.keys(n??{}).sort().map(e=>`${e}:${n[e]}`).join(",")}var Re=(n,e)=>({ok:!1,error:n,reason:e}),Lt=n=>!!(n&&typeof n=="object"&&!Array.isArray(n)),ur=n=>typeof n=="number"&&Number.isFinite(n);function Xr(n,e){return n==null?Object.freeze({}):!Lt(n)||!Object.values(n).every(e)?null:Object.freeze({...n})}var Qt=n=>typeof n=="string",Jc=/^[a-z][a-z0-9_]*$/,yv=/^[a-z0-9][a-z0-9_-]*$/,Mv=({key:n,order:e,min:t,max:i,runsPerPlayer:r,columns:s,...a})=>Object.freeze({...a,columns:Object.freeze(s.map(({min:o,max:l,...c})=>Object.freeze(c)))}),Sv=class{constructor(n,e,t=()=>{}){de(this,"context");de(this,"initialize");de(this,"note");de(this,"generation",0);de(this,"cancellation","session_changed");de(this,"suppliedManifest");de(this,"rawManifest",null);de(this,"manifest",null);de(this,"requests",new Set);this.context=n,this.initialize=e,this.note=t}isHostedOrigin(n=this.context().win?.location.hostname){let e=new URL("https://api.opengame.gg").hostname.replace(/^api\./,"");return n===e||!!n?.endsWith(`.${e}`)}configure(n){this.suppliedManifest=n}cancel(n){this.generation++,this.cancellation=n;for(let e of this.requests)e.abort(n)}board(n){return Object.freeze({submit:(e,t)=>this.submit(n,{value:e,meta:t}),submitRun:e=>Lt(e)?this.submit(n,e):Promise.resolve(Re("invalid_score","Pass a run object with a finite value.")),top:e=>this.read(n,"top",e),me:async e=>{let t=await this.read(n,"me",e);return t.ok?{ok:!0,value:t.value.entries[0]??null}:t},around:e=>this.read(n,"around",e)})}async stats(){this.note("player_stats"),await this.initialize();let n=this.context(),e=this.generation;if(n.disposed||!n.win||!n.enabled)return Re("unavailable",n.disposed?"disposed":"leaderboards_unavailable");if(!n.local&&!n.token)return Re("unavailable","session_unavailable");let t=(o,l,c,u)=>Object.freeze({board:o,label:typeof l=="string"?l:null,keep:c==="runs"||c==="career"?c:"best",entry:u}),i=o=>o&&Object.freeze({score:o.score,stats:o.stats,tags:o.tags,meta:o.meta,createdAt:o.createdAt,imported:o.imported});if(n.local){let o=await this.definitions();if(!o.ok)return o;try{let l=[...o.value].sort((c,u)=>c.key<u.key?-1:1).map(c=>{let u=c.keep==="career"?null:this.stored(c);return t(c.key,c.label,c.keep,i(u?.state==="ok"?u.entry:null))});return{ok:!0,value:Object.freeze({boards:Object.freeze(l),preview:!1,source:"game_reported"})}}catch{return Re("unavailable","local_storage_unavailable")}}if(!this.host(n))return Re("unavailable","unsupported_game_origin");let r=await this.json(new URL("/v1/player/stats","https://api.opengame.gg"),{headers:{Authorization:`Bearer ${n.token}`},cache:"no-store"},131072,e);if(!r.ok)return r;if(this.context().disposed||e!==this.generation||!this.context().enabled)return Re("unavailable","session_changed");let s=r.value;if(!Lt(s)||s.source!=="game_reported"||!!s.preview!==n.preview||!Array.isArray(s.boards))return Re("unavailable","invalid_response");let a=[];for(let o of s.boards){if(!Lt(o)||typeof o.board!="string")return Re("unavailable","invalid_response");let l=o.entry===null?null:this.entry(Lt(o.entry)?{...o.entry,rank:1,player_name:null}:null);if(o.entry!==null&&!l)return Re("unavailable","invalid_response");a.push(t(o.board,o.label,o.keep,i(l)))}return{ok:!0,value:Object.freeze({boards:Object.freeze(a),preview:n.preview,source:"game_reported"})}}validKey(n){return typeof n=="string"&&n.length<=48&&/^[a-z][a-z0-9_]*$/.test(n)}async state(n){if(!this.validKey(n))return Re("invalid_board","Use a board key declared in opengame.json.");await this.initialize();let e=this.context();return e.disposed||!e.win||!e.enabled?Re("unavailable",e.disposed?"disposed":"leaderboards_unavailable"):!e.local&&!e.token?Re("unavailable","session_unavailable"):{ok:!0,value:{...e,generation:this.generation}}}host(n){let e=new URL("https://api.opengame.gg").hostname.replace(/^api\./,""),t=n.win.location.hostname;if(!t.endsWith(`.${e}`))return null;let i=t.slice(0,-(e.length+1));return/^[a-z0-9][a-z0-9-]*$/.test(i)?i:null}async json(n,e,t,i=this.generation){if(i!==this.generation||this.context().disposed)return Re("unavailable",this.cancellation);let r=new AbortController;this.requests.add(r);let s=setTimeout(()=>r.abort("timeout"),5e3);try{let a=await fetch(n,{...e,credentials:"omit",redirect:"error",referrerPolicy:"no-referrer",signal:r.signal});if(r.signal.aborted)throw new Error("cancelled");return a.ok?Number(a.headers.get("content-length"))>t||!a.body?(ds(a),Re("unavailable","invalid_response")):{ok:!0,value:await ml(a,t,r.signal)}:(ds(a),a.status===404?Re("board_unavailable","board_not_found"):a.status===401||a.status===403?Re("unavailable","session_rejected"):a.status===429?Re("rate_limited","Try again after the rate-limit window."):Re(a.status>=500?"unavailable":"invalid_request",`http_${a.status}`))}catch(a){return Re("unavailable",r.signal.aborted?String(r.signal.reason):a?.message==="response_too_large"?"response_too_large":"network_or_invalid_response")}finally{clearTimeout(s),this.requests.delete(r)}}manifestInput(){return this.rawManifest?this.rawManifest:(this.rawManifest=(async()=>{if(this.suppliedManifest!==void 0)return{ok:!0,value:this.suppliedManifest};let n=this.context().win;if(!n)return Re("unavailable","local_manifest_unavailable");let e=await this.json(new URL("./opengame.json",n.location.href),{cache:"no-store"},65536);return e.ok?e:Re("unavailable","local_manifest_unavailable")})(),this.rawManifest.then(n=>{n.ok||(this.rawManifest=null)}),this.rawManifest)}async definitions(){if(this.manifest)return this.manifest;this.manifest=(async()=>{let e=await this.manifestInput();if(!e.ok)return e;let t=e.value;if(!Lt(t)||t.leaderboards!==void 0&&!Array.isArray(t.leaderboards))return Re("invalid_manifest","Invalid leaderboard declarations.");let i=t.leaderboards??[];if(i.length>25)return Re("invalid_manifest","Too many leaderboard declarations.");let r=[];for(let a of i){let o=hv(a,W_);if(!o.ok)return Re("invalid_manifest",o.reason);if(r.some(l=>l.key===o.shape.key))return Re("invalid_manifest",`${o.shape.key} is declared twice.`);r.push(o.shape)}let s=pv(r);return s?Re("invalid_manifest",s):{ok:!0,value:r}})();let n=await this.manifest;return n.ok||(this.manifest=null),n}async localBoard(n){let e=await this.definitions();if(!e.ok)return e;let t=e.value.find(i=>i.key===n);return t?{ok:!0,value:t}:Re("board_unavailable","Declare this board in opengame.json.")}storageKey(n){return`og:dev:leaderboard:v1:${new URL("./opengame.json",this.context().win.location.href).pathname}:${n}`}definition(n){let{label:e,scoreLabel:t,format:i,...r}=n;return JSON.stringify(r)}stored(n){let e=this.context().win.localStorage.getItem(this.storageKey(n.key));if(!e)return null;if(e.length>131072)throw new Error("invalid local score");let t=JSON.parse(e);if(!Lt(t)||typeof t.definition!="string")throw new Error("invalid local score");if(t.definition!==this.definition(n))return null;if(!Lt(t.entry)||t.state!=="ok"&&t.state!=="clamped"&&t.state!=="rejected")throw new Error("invalid local score");let i=this.entry(t.entry,!0);if(!i)throw new Error("invalid local score");return{entry:i,state:t.state}}entry(n,e=!1){if(!Lt(n)||!ur(n.score)||!Number.isSafeInteger(n.rank)||Number(n.rank)<1||!(n.player_name===null||typeof n.player_name=="string")||typeof n.created_at!="string"||!Number.isFinite(Date.parse(n.created_at)))return null;let t=Wc(n.meta,Hc),i=Xr(n.stats,ur),r=Xr(n.tags,Qt);return!t.ok||!i||!r?null:Object.freeze({name:n.player_name,score:n.score,stats:i,tags:r,meta:t.meta,createdAt:n.created_at,rank:Number(n.rank),isMe:e||n.is_me===!0,imported:n.imported===!0})}shape(n){if(n==null)return null;if(!Lt(n)||!["best","runs","career"].includes(n.keep)||!Array.isArray(n.columns)||!Array.isArray(n.variants))return!1;let e=s=>typeof s=="string"?s:null,t=s=>fs.includes(s)?s:"number",i=n.columns.filter(Lt).filter(s=>Qt(s.key)&&Qt(s.label)).map(({agg:s,of:a,where:o,scale:l,requires:c,...u})=>Object.freeze({key:u.key,label:u.label,format:t(u.format),order:u.order==="asc"?"asc":"desc",sortable:u.sortable!==!1,...Number.isSafeInteger(u.decimals)&&u.decimals>=0&&u.decimals<=4?{decimals:u.decimals}:{},...Qt(s)?{agg:s,of:Qt(a)||Array.isArray(a)?a:null,...s==="ratio"?{scale:ur(l)?l:1,requires:Lt(c)?c:null}:{where:Lt(o)?o:null}}:{}})),r=n.variants.filter(Lt).filter(s=>Qt(s.key)&&Qt(s.label)&&Array.isArray(s.values)).map(s=>Object.freeze({key:s.key,label:s.label,values:Object.freeze(s.values.filter(Lt).filter(a=>Qt(a.key)&&Qt(a.label)).map(a=>Object.freeze({key:a.key,label:a.label})))}));return Object.freeze({label:e(n.label),scoreLabel:e(n.scoreLabel),format:t(n.format),keep:n.keep,...Qt(n.from)?{from:n.from}:{},...Qt(n.scoreAgg)?{scoreAgg:n.scoreAgg}:{},columns:Object.freeze(i),variants:Object.freeze(r)})}async read(n,e,t={}){this.note("score_read");let i=t.limit,r=t.offset??0,s=t.filter??{};if(i!==void 0&&(!Number.isSafeInteger(i)||i<1))return Re("invalid_limit","Use a positive integer limit.");if(!Number.isSafeInteger(r)||r<0||r>1e4||r&&e!=="top")return Re("invalid_query","offset is a whole number from 0 to 10000, on top() only.");if(t.sort!==void 0&&(typeof t.sort!="string"||!Jc.test(t.sort)))return Re("invalid_query","sort is score or a sortable column key.");if(!Lt(s)||Object.entries(s).some(([v,L])=>!Jc.test(v)||typeof L!="string"||!yv.test(L)))return Re("invalid_query",'filter names a variant key and one of its value keys, such as { mode: "solo" }.');let a=t.sort??"score",o=Zc(s),l=Math.min(i??50,100),c=await this.state(n);if(!c.ok)return c;let u=c.value;if(u.generation!==this.generation||this.context().disposed)return Re("unavailable",this.cancellation);if(u.local){let v=await this.localBoard(n);if(!v.ok)return v;if(this.context().disposed||!this.context().local)return Re("unavailable","session_changed");if(!xv(a,v.value))return Re("invalid_query",`${a} is not a sortable column of this board.`);let L=Yc(s,v.value.variants);if(!L.ok)return Re("invalid_query",L.reason);try{let w=this.stored(v.value),A=w?.state==="ok"&&Object.entries(s).every(([b,y])=>w.entry.tags[b]===y)?w.entry:null,P=r?null:A;return{ok:!0,value:{entries:P?[P]:[],order:v.value.order,preview:!1,source:"game_reported",total:A?1:0,offset:r,sort:a,filter:Object.freeze({...s}),shape:Mv(v.value)}}}catch{return Re("unavailable","local_storage_unavailable")}}let d=this.host(u);if(!d)return Re("unavailable","unsupported_game_origin");let h=new URL("/v1/scores","https://api.opengame.gg"),f=new URLSearchParams(u.preview?{board:n,view:e,limit:String(l)}:{board:n,host:d,view:e,limit:String(l)});r&&f.set("offset",String(r)),t.sort!==void 0&&f.set("sort",a),o&&f.set("filter",o),h.search=f.toString();let m=await this.json(h,{headers:{Authorization:`Bearer ${u.token}`},cache:e==="top"?"default":"no-store"},131072,u.generation);if(!m.ok)return m;if(this.context().disposed||u.generation!==this.generation||!this.context().enabled)return Re("unavailable","session_changed");let _=m.value,g=e==="top"?l:e==="me"?1:21;if(!Lt(_)||_.board!==n||_.source!=="game_reported"||_.direction!=="asc"&&_.direction!=="desc"||!!_.preview!==u.preview||!Array.isArray(_.entries)||_.entries.length>g)return Re("unavailable","invalid_response");let p=Xr(_.filter,Qt),M=this.shape(_.shape);if(!p||Zc(p)!==o||(_.sort??"score")!==a||(_.offset??0)!==r||M===!1||!(_.total===void 0||_.total===null||Number.isSafeInteger(_.total)&&Number(_.total)>=0))return Re("unavailable","invalid_response");let x=[];for(let v of _.entries){let L=this.entry(v);if(!L)return Re("unavailable","invalid_response");x.push(L)}return e!=="top"&&x.length&&x.filter(v=>v.isMe).length!==1?Re("unavailable","invalid_response"):{ok:!0,value:{entries:x,order:_.direction,preview:u.preview,source:"game_reported",total:typeof _.total=="number"?_.total:null,offset:r,sort:a,filter:p,shape:M}}}async submit(n,e){this.note("score_submit");let{value:t}=e;if(!ur(t))return Re("invalid_score","Use a finite number.");let i=Wc(e.meta,Hc);if(!i.ok)return Re("invalid_meta",i.reason);if(ov(i.meta.label,X_))return Re("invalid_meta","meta.label is reserved for imported scores");if(!Xr(e.stats,ur))return Re("invalid_run","stats maps column keys to finite numbers.");if(!Xr(e.tags,Qt))return Re("invalid_run","tags maps variant keys to value keys.");let r=await this.state(n);if(!r.ok)return r;let s=r.value;if(s.generation!==this.generation||this.context().disposed)return Re("unavailable",this.cancellation);if(s.local){let l=await this.localBoard(n);if(!l.ok)return l;if(l.value.from)return Re("invalid_run",`${n} is a career board, fed by ${l.value.from}; submit runs there.`);let c=gv(e.stats,l.value.columns,{clampTolerance:10,statsBytesMax:512});if(!c.ok)return Re("invalid_run",c.reason);let u=Yc(e.tags,l.value.variants);if(!u.ok)return Re("invalid_run",u.reason);let d=()=>{if(this.context().disposed||!this.context().local)return Re("unavailable","session_changed");let h=av(t,{plausible_min:l.value.min,plausible_max:l.value.max},10),f={stored:h.stored,state:ph(h.state,c.state)},m=this.stored(l.value),_=m&&(l.value.order==="asc"?f.stored<m.entry.score:f.stored>m.entry.score),g=!m||f.state!=="rejected"&&(m.state==="rejected"||f.state==="ok"&&m.state!=="ok"||f.state===m.state&&!!_);return g&&this.context().win.localStorage.setItem(this.storageKey(n),JSON.stringify({definition:this.definition(l.value),state:f.state,entry:{player_name:"dev",score:f.stored,stats:c.stats,tags:u.tags,meta:i.meta,created_at:new Date().toISOString(),rank:1}})),{ok:!0,value:{state:f.state,score:f.stored,best:g,preview:!1,ignored:Object.freeze(c.ignored)}}};try{let h=s.win.navigator?.locks;if(!h)return d();let f=new AbortController;this.requests.add(f);let m=setTimeout(()=>f.abort("timeout"),5e3);try{return await h.request(this.storageKey(n),{signal:f.signal},d)}finally{clearTimeout(m),this.requests.delete(f)}}catch{return Re("unavailable","local_storage_unavailable")}}if(!this.host(s))return Re("unavailable","unsupported_game_origin");let a=await this.json(new URL("/v1/scores","https://api.opengame.gg"),{method:"POST",cache:"no-store",headers:{Authorization:`Bearer ${s.token}`,"Content-Type":"application/json"},body:JSON.stringify({board:n,value:t,meta:i.meta,stats:e.stats,tags:e.tags})},131072,s.generation);if(!a.ok)return a;if(this.context().disposed||s.generation!==this.generation||!this.context().enabled)return Re("unavailable","session_changed");let o=a.value;return!Lt(o)||o.ok!==!0||!ur(o.stored)||typeof o.best!="boolean"||o.state!=="ok"&&o.state!=="clamped"&&o.state!=="rejected"||!!o.preview!==s.preview?Re("unavailable","invalid_response"):{ok:!0,value:{score:o.stored,state:o.state,best:o.best,preview:s.preview,ignored:Object.freeze(Array.isArray(o.ignored)?o.ignored.filter(Qt):[])}}}},mh=q_,bv=new Set(["identity","leaderboards","analytics","external-links","avatar"]),Qc=Object.freeze({id:null,handle:null,ogNumber:null,signedIn:!1}),ko=n=>n==="localhost"||n==="127.0.0.1"||n==="[::1]",fo={guest:Object.freeze({id:"dev-guest",handle:null,ogNumber:null,signedIn:!1}),"signed-in":Object.freeze({id:"dev-account",handle:"dev",ogNumber:1,signedIn:!0,avatar:Object.freeze({seed:1,palette:"sky",look:"circle.classic.white",character:"c4.classic.regular.hoodie.jeans.cape-watch.retro.avatar.avatar.avatar.avatar"})}),"no-handle":Object.freeze({id:"dev-account",handle:null,ogNumber:null,signedIn:!0})};function wv(){let n=crypto.getRandomValues(new Uint8Array(10)),e=Array.from(n,i=>i.toString(16).padStart(2,"0")).join(""),t=Date.now().toString(16).padStart(12,"0");return`${t.slice(0,8)}-${t.slice(8)}-7${e.slice(0,3)}-${(8+(n[9]&3)).toString(16)}${e.slice(3,6)}-${e.slice(6,18)}`}var Ev=14;function po(n,e){if(mh.includes(n))return!0;try{let t=new URL(n),i=new URL(e);return(t.protocol==="http:"||t.protocol==="https:")&&ko(t.hostname)&&(i.protocol==="http:"||i.protocol==="https:")&&ko(i.hostname)&&t.origin===n}catch{return!1}}function qr(n,e){for(let t of n)try{t(e)}catch{}}function Js(n,e,t){n.add(e);try{e(t)}catch{}return()=>{n.delete(e)}}var Av=new Set(["paper","ink","sky","meadow","coral","iris","honey","tide"]);function Tv(n,e){if(!n||typeof n!="object"||Array.isArray(n))return null;let t=n,i=tv(t.look),r=i&&iv(e),s={seed:Number(t.seed),palette:t.palette,...i?{look:i}:{}};return Object.keys(t).length!==Object.keys(s).length||!Number.isSafeInteger(t.seed)||s.seed<0||!Av.has(s.palette)?null:Object.freeze(r?{...s,character:r}:s)}function Rv(n,e=!1){if(!n||typeof n!="object")return null;let t=n;if(typeof t.id!="string"||!t.id||typeof t.signedIn!="boolean"||!(t.handle===null||typeof t.handle=="string")||!(t.ogNumber===null||Number.isSafeInteger(t.ogNumber)&&Number(t.ogNumber)>0))return null;let i=e&&t.signedIn?Tv(t.avatar,t.character):null;return Object.freeze({id:t.id,handle:t.handle,ogNumber:t.ogNumber,signedIn:t.signedIn,...i?{avatar:i}:{}})}var eu=!1;function Cv(n,e){if(eu)return;try{let{protocol:i,hostname:r}=n.location;if(i!=="file:"&&!ko(r)||/jsdom|happy-?dom/i.test(n.navigator?.userAgent??""))return}catch{return}eu=!0;let t=e==="signed-in";globalThis.console?.info?.(`OpenGame SDK 0.5.1: local mock
Playing as ${t?"@dev, signed in":e==="guest"?"a guest":"an account with no handle yet"}. Add ?og-dev-player=${t?"guest":"signed-in"} to switch.
Scores stay in this browser.`)}var tu=class{constructor(){de(this,"win");de(this,"localMode",!1);de(this,"sessionToken",null);de(this,"account","");de(this,"devPlayer","guest");de(this,"parentListeners",new Set);de(this,"boards",new Sv(()=>({win:this.win,local:this.localMode,token:this.sessionToken,enabled:this.capabilities.includes("leaderboards"),preview:this.env.preview,disposed:this.disposed}),()=>this.init(),n=>this.feature(n)));de(this,"parentOrigin",null);de(this,"initialization",null);de(this,"settle",null);de(this,"extendedHandshake",!1);de(this,"handshakeTimer");de(this,"initRetry");de(this,"readyRetry");de(this,"readyDeadline");de(this,"batchTimer");de(this,"readySent",!1);de(this,"readyReported",!1);de(this,"readyElapsed",0);de(this,"inputReported",!1);de(this,"attentionReported",!1);de(this,"health");de(this,"bootedAt",Date.now());de(this,"sessionGeneration",0);de(this,"startupOpen",!0);de(this,"disposed",!1);de(this,"hostPaused",!1);de(this,"held",!1);de(this,"playWaiters",new Set);de(this,"paused",!1);de(this,"muted",!1);de(this,"full",!1);de(this,"playerValue",Qc);de(this,"environment",Object.freeze({embedded:!1,connected:!1,preview:!1,sdkVersion:"0.5.1",capabilities:Object.freeze([])}));de(this,"playerListeners",new Set);de(this,"muteListeners",new Set);de(this,"pauseListeners",new Set);de(this,"fullscreenListeners",new Set);de(this,"cancelLink",null);de(this,"achievements",new $_(()=>({token:this.sessionToken,preview:this.env.preview,disposed:this.disposed,generation:this.sessionGeneration}),n=>this.feature(n)));de(this,"events",[]);de(this,"flushing",!1);de(this,"eventsRecorded",0);de(this,"eventTimes",[]);de(this,"player",(()=>{let n=this;return{get id(){return n.playerValue.id},get handle(){return n.playerValue.handle},get ogNumber(){return n.playerValue.ogNumber},get signedIn(){return n.playerValue.signedIn},get avatar(){return n.feature("avatar"),n.playerValue.avatar??null},onChange:e=>Js(this.playerListeners,e,this.playerValue),stats:()=>this.boards.stats(),requestSignIn:()=>(this.feature("sign_in"),this.capabilities.includes("identity")?this.localMode?(this.playerValue.signedIn||this.setLocalPlayer("signed-in"),{ok:!0,value:void 0}):this.send({type:"sign-in"}):{ok:!1,error:"unavailable"})}})());de(this,"audio",(()=>{let n=this;return{get muted(){return n.muted},onHostMute:e=>(this.feature("mute"),Js(this.muteListeners,e,this.muted))}})());de(this,"fullscreen",(()=>{let n=this;return{get active(){return n.full},request:()=>(this.feature("fullscreen"),this.send({type:"fullscreen"})),onChange:e=>Js(this.fullscreenListeners,e,this.full)}})());de(this,"invite",(()=>{let n=this;return{get code(){return n.feature("invite"),n.joinCode},link:e=>(n.feature("invite"),Q_(n.localMode?n.localInvitePage():n.invitePage,e))}})());de(this,"invitePage",null);de(this,"joinCode",null);de(this,"receive",n=>{let e=this.win;if(!e||n.source!==e.parent||!po(n.origin,e.location.origin)||this.parentOrigin&&n.origin!==this.parentOrigin)return;let t=n.data;if(!(!t||typeof t!="object"||t.og!==1)){for(let i of this.parentListeners)try{i(t)}catch{}if(t.type==="session-pending")(this.settle||!this.initialization)&&!this.extendedHandshake&&(this.extendedHandshake=!0,this.parentOrigin=n.origin,clearInterval(this.initRetry),clearTimeout(this.handshakeTimer),this.handshakeTimer=setTimeout(()=>this.finish(),10500));else if(t.type==="session-request")this.send({type:"ready",phase:"init",sdk:"0.5.1",isolated:e.crossOriginIsolated===!0});else if(t.type==="ready-ack"&&t.phase==="playable")clearInterval(this.readyRetry),clearTimeout(this.readyDeadline);else if(t.type==="session"){if(!(typeof t.token=="string"||t.token===null))return;let i=this.environment.preview||t.preview===!0,r=(Array.isArray(t.capabilities)?[...new Set(t.capabilities.filter(d=>bv.has(d)))]:["leaderboards","analytics"]).filter(d=>!(i&&(d==="identity"||d==="avatar"))),s=Rv(t.player,r.includes("avatar"))??Qc;s.avatar||(r=r.filter(d=>d!=="avatar"));let a=s.id!==null?JSON.stringify(["player",s.id,s.signedIn,t.token!==null,i]):JSON.stringify(["token",t.token,i]);r.includes("external-links")||this.cancelLink?.("unavailable"),(this.localMode||a!==this.account)&&(this.cancelLink?.("session_changed"),this.finishPlayWaiters({ok:!1,error:"session_changed"}),this.boards.cancel("session_changed"));let o=this.sessionToken!==t.token,l=this.account!==a,c=r.includes("analytics")!==this.capabilities.includes("analytics");if((o||l||i!==this.env.preview||c)&&this.sessionGeneration++,l&&(this.attentionReported=!1,this.inputReported=!1),this.account=a,this.sessionToken=t.token,!r.includes("analytics"))this.events=this.events.filter(d=>d.token!==null),this.startupOpen=!1;else if(t.token&&this.startupOpen)for(let d of this.events)d.token===null&&(d.token=t.token);t.token&&(this.startupOpen=!1),(o||l||c)&&this.health?.reset(),this.localMode=!1,this.held=t.held===!0,this.held||this.finishPlayWaiters({ok:!0,value:void 0}),this.parentOrigin=n.origin;let u=null;try{u=new URL(t.page)}catch{}this.invitePage=u?.origin===n.origin&&/^\/g\/[^/]+$/.test(u.pathname)?u.href:null,this.joinCode=No(t.join),r.includes("leaderboards")||this.boards.cancel("leaderboards_unavailable"),this.environment=Object.freeze({...this.environment,connected:!0,preview:i,capabilities:Object.freeze(r)}),JSON.stringify(s)!==JSON.stringify(this.playerValue)&&(this.playerValue=s,qr(this.playerListeners,s)),this.finish(),this.reportReady()}else t.type==="mute"&&typeof t.muted=="boolean"&&this.muted!==t.muted?(this.muted=t.muted,qr(this.muteListeners,this.muted)):t.type==="activity"&&typeof t.active=="boolean"?(this.hostPaused=!t.active,this.visibility()):t.type==="fullscreen"&&typeof t.active=="boolean"&&this.full!==t.active?(this.full=t.active,qr(this.fullscreenListeners,this.full)):t.type==="play"&&(this.held=!1,this.finishPlayWaiters({ok:!0,value:void 0}),this.hostPaused=!1,this.visibility())}});de(this,"reportReady",()=>{this.readySent&&!this.readyReported&&(this.localMode||this.sessionToken)&&this.capabilities.includes("analytics")&&this.track("sdk_ready",{duration_ms:this.readyElapsed}).ok&&(this.readyReported=!0),this.reportAttention(),this.features(),this.health?.resume()});de(this,"hushed",!1);de(this,"used",new Set);de(this,"noted",new Set);de(this,"reportAttention",()=>!this.readySent||!this.sessionToken||this.paused||this.held||!this.capabilities.includes("analytics")?!1:(!this.attentionReported&&this.track("attention_coverage",{result:"sdk_v1"}).ok&&(this.attentionReported=!0),this.attentionReported));de(this,"firstInput",n=>{!n.isTrusted||this.disposed||this.reportAttention()&&!this.inputReported&&this.track("first_input",{duration_ms:Date.now()-this.bootedAt}).ok&&(this.inputReported=!0)});de(this,"visibility",()=>{let n=this.hostPaused||this.win?.document.visibilityState==="hidden";n!==this.paused&&(this.paused=n,qr(this.pauseListeners,n)),this.reportAttention(),this.health?.resume()});de(this,"flush",()=>{if(!this.events.length||this.flushing)return;if(this.localMode){let r=this.events.splice(0);typeof globalThis.console?.debug=="function"&&globalThis.console.debug("[opengame] events",r);return}let n=this.events[0]?.token;if(!n)return;let e=[];for(let{token:r,...s}of this.events){if(r!==n||e.length>=200||new TextEncoder().encode(JSON.stringify({events:[...e,s]})).byteLength>65536)break;e.push(s)}if(!e.length)return;let t=new Set(e.map(r=>r.eventId)),i=r=>{this.disposed||(this.events=this.events.filter(s=>s.token!==n||!r.has(s.eventId)))};this.flushing=!0,(async()=>{try{let r=AbortSignal.timeout(1e4),s=await fetch(new URL("/v1/events","https://api.opengame.gg"),{method:"POST",credentials:"omit",cache:"no-store",redirect:"error",referrerPolicy:"no-referrer",keepalive:!0,signal:r,headers:{Authorization:`Bearer ${n}`,"Content-Type":"application/json"},body:JSON.stringify({events:e})});if(!s.ok){[400,401,403,404,410,413,422].includes(s.status)&&i(t),ds(s);return}if(s.status===202){ds(s);return}let a=await ml(s,65536,r);if(!a||typeof a!="object"||Array.isArray(a)||a.queued===!0)return;let{accepted:o,refused:l=0,limited:c=0,acceptedIds:u}=a;if(![o,l,c].every(h=>typeof h=="number"&&Number.isSafeInteger(h)&&h>=0&&h<=e.length)||o+l+c>e.length||l>0&&a.limited===void 0||u!==void 0&&(!Array.isArray(u)||u.length!==o||new Set(u).size!==u.length||!u.every(h=>typeof h=="string"&&t.has(h))))return;let d=o+l===e.length&&c===0;(d||u!==void 0)&&i(d?t:new Set(u))}catch{}finally{this.flushing=!1}})()})}onParentMessage(n){return this.parentListeners.add(n),()=>{this.parentListeners.delete(n)}}postToParent(n){return this.send(n)}get env(){return this.environment}get capabilities(){return this.environment.capabilities}onPause(n){return this.feature("pause"),Js(this.pauseListeners,n,this.paused)}openLink(n){if(this.feature("open_link"),this.disposed)return Promise.resolve({ok:!1,error:"disposed"});if(!this.capabilities.includes("external-links")||!this.parentOrigin)return Promise.resolve({ok:!1,error:"unavailable"});let e=J_(n,2048,[this.parentOrigin,this.win?.location.origin??""]);return e?this.win?.navigator.userActivation?.isActive?this.cancelLink?Promise.resolve({ok:!1,error:"busy"}):new Promise(t=>{let{port1:i,port2:r}=new MessageChannel,s=!1,a=c=>{s||(s=!0,clearTimeout(o),i.close(),r.close(),this.cancelLink=null,t(c))},o=setTimeout(()=>a({ok:!1,error:"timeout"}),30500);this.cancelLink=c=>a({ok:!1,error:c}),i.onmessage=c=>{let u=c.data;!u||u.og!==1||u.type!=="open-link"||typeof u.ok!="boolean"||a(u.ok?{ok:!0,value:void 0}:{ok:!1,error:typeof u.error=="string"?u.error:"cancelled"})},i.onmessageerror=()=>a({ok:!1,error:"invalid_response"});let l=this.send({type:"open-link",url:e},[r]);l.ok||a(l)}):Promise.resolve({ok:!1,error:"gesture_required"}):Promise.resolve({ok:!1,error:"invalid_request"})}waitForPlay(n){return this.disposed?Promise.resolve({ok:!1,error:"disposed"}):this.held?new Promise(e=>{let t=r=>{this.playWaiters.delete(t),n?.removeEventListener("abort",i),e(r)},i=()=>t({ok:!1,error:"cancelled"});this.playWaiters.add(t),n?.aborted?i():n?.addEventListener("abort",i,{once:!0})}):Promise.resolve({ok:!0,value:void 0})}finishPlayWaiters(n){for(let e of this.playWaiters)e(n)}leaderboard(n){return this.boards.board(n)}connect(){let n=typeof window>"u"?void 0:window;this.win||this.disposed||!n||n.parent===n||!this.boards.isHostedOrigin(n.location.hostname)||(this.attach(n),this.handshake())}attach(n){let e=!!(n&&n.parent!==n);this.win=n,this.environment=Object.freeze({...this.environment,embedded:e,preview:!!(n&&/^p-[a-z2-7]{52}\./.test(n.location.hostname))}),e&&n.addEventListener("message",this.receive)}handshake(){clearTimeout(this.handshakeTimer),clearInterval(this.initRetry),this.handshakeTimer=setTimeout(()=>this.finish(),4e3);let n=()=>this.send({type:"ready",phase:"init",sdk:"0.5.1",isolated:this.win?.crossOriginIsolated===!0});this.initRetry=setInterval(n,500),n()}init(n={}){if(this.initialization)return this.initialization;if(this.disposed)return Promise.resolve(this.environment);this.boards.configure(n.manifest),n.dev?.player&&Object.hasOwn(fo,n.dev.player)&&(this.devPlayer=n.dev.player),this.win||this.attach(typeof window>"u"?void 0:window);let e=this.win,t=this.environment.embedded;return this.initialization=new Promise(i=>{this.settle=i}),e?.document.addEventListener("visibilitychange",this.visibility),e?.addEventListener("pointerdown",this.firstInput,!0),e?.addEventListener("keydown",this.firstInput,!0),e&&(this.health=Y_(e,j_,()=>this.readySent&&(this.localMode||!!this.sessionToken)&&this.capabilities.includes("analytics")&&!this.paused&&!this.held,(i,r)=>this.track(i,r).ok)),this.visibility(),!e||!t?(this.finish(),this.initialization):(e.addEventListener("pagehide",this.flush),this.batchTimer??(this.batchTimer=setInterval(this.flush,1e4)),this.environment.connected?this.finish():this.extendedHandshake?(clearTimeout(this.handshakeTimer),this.handshakeTimer=setTimeout(()=>this.finish(),10500)):this.initRetry===void 0&&this.handshake(),this.initialization)}ready(){if(this.readySent||this.disposed||(this.init(),this.readySent=!0,this.readyElapsed=Date.now()-this.bootedAt,this.reportReady(),!this.win))return;if(this.win.parent===this.win){try{this.win.postMessage({og:1,type:"ready",phase:"playable",sdk:"0.5.1",isolated:this.win.crossOriginIsolated===!0},this.win.location.origin)}catch{}return}let n=()=>this.send({type:"ready",phase:"playable",sdk:"0.5.1",isolated:this.win?.crossOriginIsolated===!0});this.readyRetry=setInterval(n,500),this.readyDeadline=setTimeout(()=>clearInterval(this.readyRetry),4e3),n()}finish(){if(!this.disposed&&this.win&&!this.environment.connected&&!this.boards.isHostedOrigin()&&this.win.__OG_DEV__===1){this.localMode=!0;let n=null;try{n=new URL(this.win.location.href)}catch{}let e=n?.searchParams.get("og-dev-player");e&&Object.hasOwn(fo,e)&&(this.devPlayer=e),this.joinCode=No(n?.searchParams.get("join")),this.invitePage=n?.href??null,this.setLocalPlayer(this.devPlayer),Cv(this.win,this.devPlayer)}clearTimeout(this.handshakeTimer),clearInterval(this.initRetry),this.initRetry=void 0,this.settle?.(this.environment),this.settle=null}localInvitePage(){if(!this.invitePage)return null;let n=new URL(this.invitePage);return n.searchParams.set("og-dev-player",this.devPlayer==="guest"?"signed-in":"guest"),n.href}setLocalPlayer(n){let e=fo[n];this.playerValue!==e&&(this.environment=Object.freeze({...this.environment,capabilities:Object.freeze(["identity","leaderboards","analytics"].concat(e.avatar?"avatar":[]))}),this.devPlayer=n,this.playerValue=e,this.account=`local:${e.id}:${e.signedIn}`,qr(this.playerListeners,e))}send(n,e){let t=this.win;if(!t||t.parent===t||this.disposed)return{ok:!1,error:"unavailable"};if(e){if(!this.parentOrigin)return{ok:!1,error:"unavailable"};try{t.parent.postMessage({...n,og:1},this.parentOrigin,e)}catch{return{ok:!1,error:"unavailable"}}return{ok:!0,value:void 0}}let i=this.parentOrigin?[this.parentOrigin]:[...mh,...H_.filter(r=>po(r,t.location.origin))];try{let r=new URL(t.document.referrer||t.location.ancestorOrigins?.[0]||"").origin;!this.parentOrigin&&po(r,t.location.origin)&&(i=[r])}catch{}for(let r of i)try{t.parent.postMessage({...n,og:1},r)}catch{}return{ok:!0,value:void 0}}feature(n){!this.hushed&&(this.used.has(n)||this.used.size<Ev)&&(this.used.add(n),this.features())}hush(n){this.hushed=!0;try{n()}finally{this.hushed=!1}}features(){if(!this.localMode){if(this.sessionToken&&!this.capabilities.includes("analytics"))this.used.clear();else if(this.sessionToken&&this.readySent)for(let n of this.used)!this.noted.has(n)&&this.record("sdk_feature",{feature:n},!0).ok&&this.noted.add(n)}}track(n,e={}){return n==="sdk_feature"?{ok:!1,error:"invalid_event"}:this.record(n,e,!1)}record(n,e,t){let i=this.startupOpen&&this.initialization&&!this.sessionToken;if(this.disposed||!this.initialization||!this.localMode&&!i&&(!this.sessionToken||!this.capabilities.includes("analytics")))return{ok:!1,error:"unavailable"};if(typeof n!="string"||!/^[a-z][a-z0-9_]*$/.test(n)||n.length>48)return{ok:!1,error:"invalid_event"};let r=dh(e,V_);if(n==="attention_coverage"){if(r.result!=="sdk_v1")return{ok:!1,error:"invalid_event"};r={result:"sdk_v1"}}if(n==="sdk_feature"?r={feature:String(e.feature)}:n==="sdk_ready"?r.sdk_version="0.5.1":/^(runtime_|first_input|attention_)/.test(n)||this.feature("track"),n==="runtime_performance"&&(typeof r.fps!="number"||typeof r.sample_rate!="number"))return{ok:!1,error:"invalid_event"};if(new TextEncoder().encode(JSON.stringify({name:n,props:r})).byteLength>1024)return{ok:!1,error:"invalid_event"};let s=Date.now();this.eventTimes=this.eventTimes.filter(d=>d>s-6e4);let a=!(t&&n==="sdk_feature");if(a&&(this.eventTimes.length>=600||this.eventsRecorded>=5e3))return{ok:!1,error:"rate_limited"};let o;try{o=wv()}catch{return{ok:!1,error:"unavailable"}}let l={name:n,props:r,token:this.sessionToken,eventId:o,occurredAt:new Date(s).toISOString()},{token:c,...u}=l;return new TextEncoder().encode(JSON.stringify({events:[u]})).byteLength>65536?{ok:!1,error:"invalid_event"}:(a&&(this.eventTimes.push(s),this.eventsRecorded++),this.events.push(l),this.batchTimer||(this.batchTimer=setInterval(this.flush,1e4)),{ok:!0,value:void 0})}dispose(){this.disposed||(this.cancelLink?.("disposed"),this.finishPlayWaiters({ok:!1,error:"disposed"}),this.flush(),this.events=[],this.disposed=!0,this.sessionGeneration++,this.sessionToken=null,this.boards.cancel("disposed"),this.finish(),clearInterval(this.batchTimer),clearInterval(this.readyRetry),clearTimeout(this.readyDeadline),this.win?.removeEventListener("message",this.receive),this.win?.removeEventListener("pagehide",this.flush),this.win?.removeEventListener("pointerdown",this.firstInput,!0),this.win?.removeEventListener("keydown",this.firstInput,!0),this.health?.stop(),this.win?.document.removeEventListener("visibilitychange",this.visibility),this.playerListeners.clear(),this.muteListeners.clear(),this.pauseListeners.clear(),this.fullscreenListeners.clear(),this.parentListeners.clear())}},Li=K_("core"),Oo=Li&&Object.hasOwn(Li,"og")&&Object.hasOwn(Li,"OpenGameClient")&&typeof Li.OpenGameClient=="function"&&Li.og instanceof Li.OpenGameClient?Li:Z_("core",{OpenGameClient:tu,og:new tu},!0);if(!("invite"in Oo.og))try{Object.defineProperty(Oo.og,"invite",{value:Object.freeze({code:null,link:()=>null})})}catch{}var{OpenGameClient:LM,og:Bi}=Oo;const Pv=function(){const e=typeof document<"u"&&document.createElement("link").relList;return e&&e.supports&&e.supports("modulepreload")?"modulepreload":"preload"}(),Lv=function(n,e){return new URL(n,e).href},nu={},Dv=function(e,t,i){let r=Promise.resolve();if(t&&t.length>0){const a=document.getElementsByTagName("link"),o=document.querySelector("meta[property=csp-nonce]"),l=o?.nonce||o?.getAttribute("nonce");r=Promise.allSettled(t.map(c=>{if(c=Lv(c,i),c in nu)return;nu[c]=!0;const u=c.endsWith(".css"),d=u?'[rel="stylesheet"]':"";if(!!i)for(let m=a.length-1;m>=0;m--){const _=a[m];if(_.href===c&&(!u||_.rel==="stylesheet"))return}else if(document.querySelector(`link[href="${c}"]${d}`))return;const f=document.createElement("link");if(f.rel=u?"stylesheet":Pv,u||(f.as="script"),f.crossOrigin="",f.href=c,l&&f.setAttribute("nonce",l),document.head.appendChild(f),u)return new Promise((m,_)=>{f.addEventListener("load",m),f.addEventListener("error",()=>_(new Error(`Unable to preload CSS for ${c}`)))})}))}function s(a){const o=new Event("vite:preloadError",{cancelable:!0});if(o.payload=a,window.dispatchEvent(o),!o.defaultPrevented)throw a}return r.then(a=>{for(const o of a||[])o.status==="rejected"&&s(o.reason);return e().catch(s)})},Uv={open:.55,shut:.5,rush:.6,pump:.6,guard_short:.7,guard_step:.6,hit:.8,wade:.5,submerge:.6,oxygen:1,hatch:.7,escape:.6,death:.7},Bo=.3,la=[.6,1],Iv={step:{type:"sine",from:355,to:170,level:.035,length:.075},wade:{type:"triangle",from:245,to:116,level:.09,length:.13},wait:{type:"sine",from:570,to:470,level:.03,length:.075},open:{type:"triangle",from:540,to:245,level:.18,length:.24},shut:{type:"triangle",from:245,to:112,level:.2,length:.2},rush:{type:"sawtooth",from:320,to:140,level:.16,length:.36},pump:{type:"sine",from:225,to:440,level:.19,length:.31},hit:{type:"triangle",from:464,to:145,level:.22,length:.23},oxygen:{type:"sine",from:780,to:780,level:.16,length:.23},hatch:{type:"sine",from:440,to:660,level:.19,length:.34},escape:{type:"sine",from:440,to:660,level:.19,length:.34},retry:{type:"sine",from:290,to:430,level:.05,length:.13}};let bt,Oi,Gi,ca,Hi,br=!1,Ca=!1,Pa=!1,gh=0;const wr={},Qs={},ma={};function ga(n,e){const t=bt.createBufferSource();t.buffer=wr[n],t.loop=!0,t.connect(e),t.start(),ma[n]=1}async function Fv(n,e){const t=await(await fetch(e)).arrayBuffer();wr[n]=await bt.decodeAudioData(t),br&&(n==="music"&&ga(n,Gi),n==="ambience"&&ga(n,Hi))}function _h(){Hi&&Hi.gain.setTargetAtTime(la[0]+gh*(la[1]-la[0]),bt.currentTime,.14)}function vh(){if(!br)return;const n=Oi.gain,e=bt.currentTime;n.cancelScheduledValues(e),n.setTargetAtTime(Ca||Pa?0:.8,e,.012)}function zo(){if(bt)return;const n=globalThis.AudioContext??globalThis.webkitAudioContext;if(n){try{bt=new n}catch{return}Oi=bt.createGain(),Oi.gain.value=0,Oi.connect(bt.destination),Gi=bt.createGain(),Gi.gain.value=Bo,Gi.connect(Oi),ca=bt.createGain(),ca.connect(Oi),Hi=bt.createGain(),Hi.gain.value=la[0],Hi.connect(ca),Dv(async()=>{const{FILES:e}=await import("./sounds-C854UykP.js");return{FILES:e}},[],import.meta.url).then(({FILES:e})=>{for(const t in e)Fv(t,e[t]).catch(()=>{})})}}function xn(){Ca||Pa||(zo(),bt&&(br||(br=!0,Oi.gain.setValueAtTime(.8,bt.currentTime),wr.music&&ga("music",Gi),wr.ambience&&ga("ambience",Hi),_h()),bt.state==="suspended"&&bt.resume().catch(()=>{})))}function Nv(n){Ca=n,vh()}function kv(n){Pa=n,vh()}function Ov(n){gh=Math.min(1,Math.max(0,n)),_h()}function At(n,e=1,t=0){if(!br||Ca||Pa)return;const i=Iv[n],r=wr[n],s=bt.currentTime+t;if(!r&&!i)return;const a=Qs[n];a&&(a.gain.gain.cancelScheduledValues(s),a.gain.gain.setTargetAtTime(0,s,.006),a.source.stop(s+.03));const o=bt.createGain();let l;r?(l=bt.createBufferSource(),l.buffer=r,o.gain.value=Uv[n]*e,l.start(s)):(l=bt.createOscillator(),l.type=i.type,l.frequency.setValueAtTime(i.from,s),l.frequency.exponentialRampToValueAtTime(i.to,s+i.length),o.gain.setValueAtTime(0,s),o.gain.linearRampToValueAtTime(i.level*e,s+.008),o.gain.exponentialRampToValueAtTime(1e-4,s+i.length),l.start(s),l.stop(s+i.length)),l.connect(o).connect(ca),Qs[n]={gain:o,source:l},ma[n]=(ma[n]||0)+1,l.onended=()=>{o.disconnect(),Qs[n]?.source===l&&delete Qs[n]},n==="oxygen"&&(Gi.gain.setTargetAtTime(Bo/3,s,.04),Gi.gain.setTargetAtTime(Bo,s+1.4,.3))}const Bv=()=>({state:bt?.state,time:bt?.currentTime,started:br,decoded:Object.keys(wr),played:ma});let is=null,iu=!1,xh=!1;function yh(){return is||(is=Bi.init().then(()=>(Bi.onPause(n=>{xh=n,kv(n)}),Bi.audio.onHostMute(n=>{Nv(n),!n&&Bi.env.connected&&xn()}),!0)).catch(()=>!1)),is}function zv(){iu||!is||(iu=!0,is.then(n=>{n&&Bi.ready()}))}const Pn=()=>xh;function Mh({cleared:n,won:e,hp:t}){return n*1e3+(e?t*100:0)}async function Gv({cleared:n,won:e,hp:t,turns:i,daily:r}){if(!await yh())return null;const s=Mh({cleared:n,won:e,hp:t});Bi.track("round_end",{result:e?"completed":"failed",score:s});const a=await Bi.leaderboard("run_score").submitRun({value:s,stats:{decks:n,turns:i},tags:{ship:r?"daily":"random"}}).catch(()=>null);return a&&a.ok?a.value:null}function Sh(n=new Date){let t=n.getUTCFullYear()*1e4+(n.getUTCMonth()+1)*100+n.getUTCDate()>>>0;return t=Math.imul(t^t>>>16,73244475)>>>0,t=Math.imul(t^t>>>16,73244475)>>>0,((t^t>>>16)>>>0)%2147483647}const bh=(n=new Date)=>n.toISOString().slice(0,10),Hv=""+new URL("door-B143FKwn.webp",import.meta.url).href;function wh(n,e=n){const t=document.createElement("canvas");return t.width=n,t.height=e,[t,t.getContext("2d")]}function Eh(n,e=1){const t=new Ss(n);return t.colorSpace=St,t.wrapS=t.wrapT=1e3,t.repeat.set(e,e),t.anisotropy=4,t}function Vv(n,e){const t=new Image;return t.src=e,t.decode().then(()=>{const i=n.image;i.getContext("2d").drawImage(t,0,0,i.width,i.height),n.needsUpdate=!0},()=>{}),n}function ru(){const[e,t]=wh(256);t.fillStyle="#d8d8d8",t.fillRect(0,0,256,256),t.save(),t.beginPath(),t.rect(0,0,256,256),t.rect(26,26,204,204),t.clip("evenodd");for(let i=-256;i<2*256;i+=28)t.fillStyle="#e8b923",t.beginPath(),t.moveTo(i,0),t.lineTo(i+14,0),t.lineTo(i+14-256,256),t.lineTo(i-256,256),t.fill(),t.fillStyle="#151515",t.beginPath(),t.moveTo(i+14,0),t.lineTo(i+28,0),t.lineTo(i+28-256,256),t.lineTo(i+14-256,256),t.fill();t.restore(),t.strokeStyle="rgba(0,0,0,.55)",t.lineWidth=3,t.strokeRect(27,27,202,202),t.strokeStyle="#444",t.lineWidth=9,t.beginPath(),t.arc(256/2,256/2,44,0,7),t.stroke();for(let i=0;i<4;i++)t.save(),t.translate(256/2,256/2),t.rotate(i*Math.PI/2),t.fillStyle="#444",t.fillRect(-4,0,8,44),t.restore();for(let i=40;i<226;i+=26)for(const r of[40,216])t.fillStyle="#9a9a9a",t.beginPath(),t.arc(i,r,3,0,7),t.arc(r,i,3,0,7),t.fill();return Vv(Eh(e),Hv)}function Wv(n=1){const t=Math.round(192*n),[i,r]=wh(192,t),s=r.createLinearGradient(0,0,0,t);s.addColorStop(0,"#d6eda0"),s.addColorStop(1,"#a9c86c"),r.fillStyle=s,r.fillRect(0,0,192,t);for(let l=0;l<40;l++)r.fillStyle=l%2?"rgba(255,255,255,.07)":"rgba(30,50,10,.08)",r.fillRect(l*53%192,l*31%t,14+l*7%22,2);r.strokeStyle="#2f4416",r.lineWidth=12,r.strokeRect(6,6,180,t-12),r.strokeStyle="rgba(255,255,255,.35)",r.lineWidth=2,r.strokeRect(13,13,166,t-26);for(const l of[24,144]){r.fillStyle="#56636b",r.fillRect(l,0,24,t),r.fillStyle="rgba(255,255,255,.3)",r.fillRect(l,0,3,t),r.fillStyle="rgba(0,0,0,.35)",r.fillRect(l+21,0,3,t);for(const c of[14,t/2,t-14])r.fillStyle="#c9d2d6",r.beginPath(),r.arc(l+12,c,4,0,7),r.fill()}const a=Math.min(t*.38,42),o=a*.28;return r.fillStyle="#f4f7ea",r.beginPath(),r.arc(192/2,t/2,a,0,7),r.fill(),r.strokeStyle="#2f4416",r.lineWidth=4,r.stroke(),r.fillStyle="#2f7a2a",r.fillRect(192/2-o,t/2-a*.68,2*o,a*1.36),r.fillRect(192/2-a*.68,t/2-o,a*1.36,2*o),Eh(i)}const Xv=(n,e={})=>new Zn({color:n,flatShading:!0,roughness:.7,...e}),qv=(n,e=2)=>new Zn({color:0,emissive:n,emissiveIntensity:e});function mo(n,e,t,i,r,s,a={}){const o=new Je(e,t);return o.position.set(i,r,s),a.rx&&(o.rotation.x=a.rx),a.rz&&(o.rotation.z=a.rz),a.ry&&(o.rotation.y=a.ry),a.glow&&(o.userData.flash=!1),n.add(o),o}function jv(){const n=new gi,e=Xv(4173430,{emissive:534042,roughness:.4}),t=[];for(let i=0;i<7;i++){const r=.13*(1-i*.1),s=mo(n,new ha(r,0),e,0,0,.3-i*.14);s.scale.set(1,.75,1.5),t.push(s)}mo(n,new rl(.07,.2,4),e,0,0,.3-7*.14+.02,{rx:-Math.PI/2});for(const i of[-.06,.06])mo(t[0],new ha(.025,0),qv(14221288,1.6),i/.13*.1,.06,.07,{glow:!0});return n.userData.segs=t,n}function $v(n,e,t){n.userData.segs.forEach((i,r)=>{i.position.x=Math.sin(e*(4+t*6)-r*.9)*.05*(r+1)*.5})}function Yv(n,e,t){let i=e-n.rotation.y;i=Math.atan2(Math.sin(i),Math.cos(i)),n.rotation.y+=i*t}const Kv=""+new URL("floor-BrGSKtWt.webp",import.meta.url).href,Zv=""+new URL("cap-BNP1GqfJ.webp",import.meta.url).href,Jv=""+new URL("face-DQWVeNMg.webp",import.meta.url).href,Qv=""+new URL("wall-lamp-floor-pool-ScML8ajt.webp",import.meta.url).href,ex=""+new URL("wall-lamp-face-glow-eAaFmEhR.webp",import.meta.url).href,pn=1.3,_s=.22,Ah=[];function jr(n){const e=new Tt;e.colorSpace=St,e.anisotropy=8;const t=new Image;return t.src=n,Ah.push(t.decode().then(()=>(e.image=t,e.needsUpdate=!0,e))),e}const vs=12,rs=4,yr={uLampAt:{value:Array.from({length:vs},()=>new ot)},uLampRgb:{value:Array.from({length:vs},()=>new De(0))},uGlowAt:{value:Array.from({length:rs},()=>new ot)},uGlowRgb:{value:Array.from({length:rs},()=>new ot)}},Kr={uWalls:{value:null},uGrid:{value:new ot}},tx=5.2,nx=3.4,ix=2.4,rx=`
  float wearHash(vec2 p) { return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
  float wearNoise(vec2 p) {
    vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
    return mix(mix(wearHash(i), wearHash(i + vec2(1.0, 0.0)), f.x), mix(wearHash(i + vec2(0.0, 1.0)), wearHash(i + 1.0), f.x), f.y);
  }
  // rust takes the paint toward a brown of about the same value, so a stain never reads as a hole
  vec3 rusted(vec3 c, float k) { return mix(c, c * vec3(1.4, 0.78, 0.48) + vec3(0.012, 0.004, 0.0), clamp(k, 0.0, 1.0)); }`,sx=`
  #ifdef FACE
  {
    vec3 n = normalize(cross(dFdx(vShip), dFdy(vShip)));
    bool south = abs(n.z) > abs(n.x);
    float along = south ? vShip.x : vShip.z, line = floor((south ? vShip.z : vShip.x) * 2.0 + 0.5), y = vShip.y;
    // streaks run down from the top lip, a few to a tile, each its own length
    float slot = floor(along * 7.0), h = wearHash(vec2(slot, line)), across = fract(along * 7.0);
    float streak = step(h, 0.4) * smoothstep(${pn.toFixed(2)} - 0.12 - 0.7 * wearHash(vec2(line, slot)), ${pn.toFixed(2)}, y) * sin(3.14159 * across) * (0.5 + 0.5 * wearNoise(vec2(along * 30.0, y * 4.0)));
    // the tide line from the last time this deck flooded, and the grime under it
    float low = 1.0 - smoothstep(0.0, 0.3, y);
    float tide = (1.0 - smoothstep(0.0, 0.03, abs(y - 0.3 - 0.04 * wearNoise(vec2(along * 3.0, line))))) * 0.6 + low * 0.35;
    diffuseColor.rgb = rusted(diffuseColor.rgb, streak * 0.9 + tide * 0.5) * (1.0 - 0.18 * low);
    // Most runs of bulkhead carry a pipe at shoulder height, some a thin one under it. Lit from
    // above like everything else here, with a dark line under it where it stands off the plate.
    // an engine space runs pipe along every bulkhead; a lab's are clean panel with a white stripe
    float kind = vKind > 1.5 ? 1.0 : vKind > 0.5 ? 0.3 * wearHash(vec2(line, south ? 3.0 : 5.0)) : wearHash(vec2(line, south ? 3.0 : 5.0));
    if (vKind > 1.5) {
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(dot(diffuseColor.rgb, vec3(0.3, 0.5, 0.2))) * vec3(0.95, 1.05, 1.05) * 1.2, 0.6);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.3, 0.32, 0.3) * vColor, step(abs(y - 0.62), 0.04));
    }
    if (kind < 0.7) {
      float yc = kind < 0.35 ? 1.13 : 0.74, r = 0.055, t = (y - yc) / r;
      float bracket = step(abs(fract(along + 0.5) - 0.5), 0.035);
      vec3 paint = kind < 0.2 ? vec3(0.34, 0.2, 0.12) : vec3(0.2, 0.27, 0.27);
      diffuseColor.rgb *= 1.0 - 0.55 * smoothstep(-2.6, -1.0, t) * (1.0 - smoothstep(-1.2, -1.0, t));
      if (abs(t) < 1.0) {
        float lit = 0.45 + 0.55 * (0.5 + 0.5 * t) + 0.5 * pow(max(0.0, 1.0 - abs(t - 0.5) * 3.0), 3.0);
        vec3 pipe = paint * lit * vColor;
        pipe = rusted(pipe, wearNoise(vec2(along * 5.0, line)) * 0.8 - 0.2);
        diffuseColor.rgb = mix(pipe, pipe * 0.55, bracket);
      } else if (bracket > 0.0 && abs(t) < 1.6) diffuseColor.rgb = vec3(0.07, 0.07, 0.075) * vColor;
      // a slow weep of rust from under each bracket
      diffuseColor.rgb = rusted(diffuseColor.rgb, step(abs(fract(along + 0.5) - 0.5), 0.02) * smoothstep(yc - r - 0.35, yc - r, y) * step(y, yc - r) * 0.8);
    }
  }
  #endif
  #ifdef POOL
  if (vKind > 0.5) {
    // A cabin's use shows in its floor. Engine spaces are oily grey steel with a hazard band along each
    // bulkhead's foot; a lab is small pale tiles with a white line where floor meets bulkhead. Both
    // keep about the steel's value, so the water over them reads the same depth as anywhere else.
    vec2 at = vShip.xz - uGrid.xy, tile = floor(at), f = at - tile;
    float wallW = texture2D(uWalls, (tile + vec2(-0.5, 0.5)) * uGrid.zw).r, wallE = texture2D(uWalls, (tile + vec2(1.5, 0.5)) * uGrid.zw).r;
    float wallN = texture2D(uWalls, (tile + vec2(0.5, -0.5)) * uGrid.zw).r, wallS = texture2D(uWalls, (tile + vec2(0.5, 1.5)) * uGrid.zw).r;
    float edge = min(min(mix(9.0, f.x, wallW), mix(9.0, 1.0 - f.x, wallE)), min(mix(9.0, f.y, wallN), mix(9.0, 1.0 - f.y, wallS)));
    float value = dot(diffuseColor.rgb, vec3(0.3, 0.5, 0.2)), worn = wearNoise(vShip.xz * 3.1);
    if (vKind < 1.5) {
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(value) * vec3(1.06, 0.97, 0.86), 0.55) * 0.92;
      diffuseColor.rgb *= 1.0 - 0.3 * smoothstep(0.55, 0.85, wearNoise(vShip.xz * 0.9 + 7.0)); // oil
      float band = 1.0 - smoothstep(0.14, 0.16, edge), stripe = step(0.5, fract((vShip.x + vShip.z) * 1.6));
      vec3 paint = mix(vec3(0.05, 0.045, 0.04), vec3(0.34, 0.25, 0.06), stripe) * vColor;
      diffuseColor.rgb = mix(diffuseColor.rgb, paint, band * (0.85 - 0.5 * smoothstep(0.45, 0.8, worn)));
    } else {
      vec2 t = abs(fract(vShip.xz * 2.0) - 0.5);
      float grout = smoothstep(0.455, 0.475, max(t.x, t.y));
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(value) * vec3(0.94, 1.04, 1.04), 0.85) * 1.3 * (1.0 - 0.35 * grout);
      float line = (1.0 - smoothstep(0.1, 0.12, edge)) * smoothstep(0.03, 0.05, edge);
      diffuseColor.rgb = mix(diffuseColor.rgb, vec3(0.3, 0.32, 0.3) * vColor, line * (0.8 - 0.4 * worn));
    }
  }
  #endif
  #ifdef CAP
    // a top is walked by nobody and washed by nothing: rust gathers in blotches at the plate seams,
    // the middle of a plate stays cold steel
    vec2 off = abs(fract(vShip.xz + 0.5) - 0.5) * 2.0;
    float seam = smoothstep(0.55, 0.95, max(off.x, off.y));
    diffuseColor.rgb = rusted(diffuseColor.rgb, smoothstep(0.62, 0.8, wearNoise(vShip.xz * 2.3) * 0.7 + wearNoise(vShip.xz * 7.0) * 0.3) * 0.55 * mix(0.25, 1.0, seam));
  #endif`;function go(n,e,t,i,...r){const s=new In({map:n,color:e,vertexColors:!0});return r.length&&(s.defines=Object.fromEntries(r.map(a=>[a,""]))),s.onBeforeCompile=a=>{Object.assign(a.uniforms,yr,Kr,{uTake:{value:new N(...t)},uPool:{value:i}}),a.vertexShader=a.vertexShader.replace("#include <common>",`#include <common>
attribute vec3 aLamp; attribute float aKind; varying vec3 vShip, vLamp; varying float vKind;`).replace("#include <begin_vertex>",`#include <begin_vertex>
vShip = (modelMatrix * vec4(position, 1.0)).xyz; vLamp = aLamp; vKind = aKind;`),a.fragmentShader=a.fragmentShader.replace("#include <common>",`#include <common>
        uniform vec4 uLampAt[${vs}], uGlowAt[${rs}], uGlowRgb[${rs}], uGrid; uniform vec3 uLampRgb[${vs}], uTake; uniform sampler2D uPool, uWalls;
        varying vec3 vShip, vLamp; varying float vKind;
        const float RIM = 0.35;
        float reach(vec4 light) { vec3 to = (light.xyz - vShip) * vec3(1.0, 0.5, 1.0); float near = max(0.0, 1.0 - dot(to, to) * light.w); return near * near * near; }
        // a worn lip throws a lamp back from further along the bulkhead than its paint takes a tint
        float glint(vec4 light) { vec2 to = light.xz - vShip.xz; float near = max(0.0, 1.0 - dot(to, to) * light.w * 0.7); return near * near; }
        ${rx}`).replace("#include <color_fragment>",`#include <color_fragment>
        ${sx}
        int slot = int(vLamp.x + 0.5);
        #ifdef POOL
          // the light hangs a quarter of a tile out from the foot
          vec2 at = vec2((vShip.x - uLampAt[slot].x) / ${tx.toFixed(1)} + 0.5, 1.0 - (vShip.z - uLampAt[slot].z + 0.25) / ${nx.toFixed(1)});
          float lit = dot(texture2D(uPool, at).rgb, vec3(2.2));
        #else
          float lit = reach(uLampAt[slot]);
        #endif
        vec3 wash = vec3(0.0);
        #ifdef WASH
          // only the face a quarter of a tile behind the light, not the cabin's other three; a lamp's red is 36 at full
          // taken halfway to grey: at the painting's own orange a row of lamps on the map read as blotches
          if (abs(vShip.z - uLampAt[slot].z + 0.25) < 0.01) {
            wash = texture2D(uPool, vec2((vShip.x - uLampAt[slot].x) / ${ix.toFixed(1)} + 0.5, vShip.y / ${pn.toFixed(1)})).rgb;
            wash = mix(vec3(dot(wash, vec3(0.4, 0.45, 0.15))), wash, 0.55) * uLampRgb[slot].r / 36.0 * vLamp.y * 0.45;
          }
        #endif
        vec3 lamp = uLampRgb[slot] * lit * vLamp.y, glow = vec3(0.0);
        for (int k = 0; k < ${rs}; k++) {
          float room = uGlowRgb[k].a;
          if (room < 0.0 || vLamp.z < 0.0 || abs(room - vLamp.z) < 0.5) glow += uGlowRgb[k].rgb * reach(uGlowAt[k]);
        }
        // The sheet's alpha falls where the paint is a worn lip. Bare steel is the brighter, and it
        // throws a lamp back where paint only takes a tint from it: only a lamp, or the diver's own
        // light would run a pale line round every bulkhead near him. The glint has its own amber:
        // the lamps are far redder than they look, to get through the floor's blue, and a glint
        // that red came out pink on the tops' blue-grey. Of a glow a lip takes half: brightened
        // twice over, the lips round the diver went salmon.
        float rim = 1.0 - sampledDiffuseColor.a;
        diffuseColor.rgb = diffuseColor.rgb * (1.0 + lamp * uTake.x + glow * uTake.z * (1.0 - 0.5 * rim)) * (1.0 + RIM * rim) + vec3(1.0, 0.5, 0.14) * sqrt(uLampRgb[slot].r * glint(uLampAt[slot]) * vLamp.y) * rim * uTake.y + wash;`)},s}const _o={floor:go(jr(Kv),new De(.225,.53,.8),[1,0,.7],jr(Qv),"POOL"),cap:go(jr(Zv),new De(1.35,1.16,1.01),[.03,.15,.8],void 0,"CAP"),face:go(jr(Jv),new De(.4,.44,.48),[.25,0,.5],jr(ex),"WASH","FACE")},Th=Promise.all(Ah),Nn=(n,e)=>{const t=Math.sin(n*12.9898+e*78.233)*43758.5453;return t-Math.floor(t)},su=1.5/512;function au(n,e,t,i,r){let s=i-.5,a=r-.5;for(let l=0;l<t;l++)[s,a]=[a,-s];const o=l=>Math.min(1-su,Math.max(su,l+.5));return[(n+o(s))/2,1-(e+o(a))/2]}const ax=[1,1],ou=16/1024,lu=224/1024,cu=(n,e,t)=>n&~(e|t)|(n&e?t:0)|(n&t?e:0);function ox(n,e,t,i,r,s){return t&&(n=cu(n,2,8),r=1-r),i&&(n=cu(n,1,4),s=1-s),[(e+(n&3)/4+ou+r*lu)/2,1-((n>>2)/4+ou+s*lu)]}function vo(n,{pos:e,uv:t,col:i,lamp:r,kind:s}){const a=new Vt,o=[];for(let c=0;c<e.length/12;c++)o.push(c*4,c*4+2,c*4+1,c*4+2,c*4+3,c*4+1);a.setAttribute("position",new vt(e,3)),a.setAttribute("uv",new vt(t,2)),a.setAttribute("color",new vt(i,3)),a.setAttribute("aLamp",new vt(r,3)),a.setAttribute("aKind",new vt(s,1)),a.setIndex(o);const l=new Je(a,n);return l.frustumCulled=!1,l}function lx(n,e,t,i){const r=(w,A)=>w<0||A<0||w>=n.w||A>=n.h?!1:n.tile[A*n.w+w]===zt,s=(w,A)=>w<0||A<0||w>=n.w||A>=n.h?-1:t[A*n.w+w],a=new Map;for(const w of t)w>=0&&a.set(w,(a.get(w)||0)+1);const o=n.breaches.reduce((w,A)=>w+A.i,n.w),l=new Map([...a].filter(([,w])=>w>=12).map(([w])=>w).sort((w,A)=>Nn(w,o)-Nn(A,o)).map((w,A)=>[w,A%3])),c=new Uint8Array(n.w*n.h);for(let w=0;w<c.length;w++)c[w]=n.tile[w]===zt?255:0;Kr.uWalls.value?.dispose(),Kr.uWalls.value=new il(c,n.w,n.h,1028),Kr.uWalls.value.needsUpdate=!0;const u=e(0);Kr.uGrid.value.set(u.x-.5,u.z-.5,1/n.w,1/n.h);const d=()=>({pos:[],uv:[],col:[],lamp:[],kind:[],at:new Map}),h=d(),f=d(),m=d(),_=(w,A,P,b,y)=>{for(let D=0;D<4;D++)w.pos.push(...A[D]),w.uv.push(...P[D]),w.col.push(b[D],b[D],b[D]),w.lamp.push(...y[D]),w.kind.push(l.get(y[D][2])??0)},g=(w,A,P)=>{let b=-1,y=1/0;return i.forEach((D,G)=>{const U=Math.hypot(D.wall%n.w-w,(D.wall/n.w|0)-A);P.includes(t[D.floor])&&U<y&&(b=G,y=U)}),b},p=(w,A)=>{const P=s(w,A),b=P<0?-1:g(w,A,[P]);return Array(4).fill([Math.max(b,0),b<0?0:1,P])},M=(w,A)=>1-.2*(r(w-1,A-1)+r(w,A-1)+r(w-1,A)+r(w,A));for(let w=0;w<n.w*n.h;w++){const A=w%n.w,P=w/n.w|0,b=e(w),y=b.x-.5,D=b.z-.5;if(n.tile[w]!==zt){h.at.set(w,h.uv.length);const j=Math.floor(Nn(w,1)*3),ne=Math.floor(Nn(w,2)*4),pe=.9+.2*Nn(w,3);_(h,[[y,0,D],[y+1,0,D],[y,0,D+1],[y+1,0,D+1]],[[0,0],[1,0],[0,1],[1,1]].map(([ae,Ce])=>au(j%2,j>>1,ne,ae,Ce)),[M(A,P),M(A+1,P),M(A,P+1),M(A+1,P+1)].map(ae=>ae*pe),p(A,P));continue}f.at.set(w,f.pos.length),m.at.set(w,m.pos.length);const G=[!r(A,P-1),!r(A+1,P),!r(A,P+1),!r(A-1,P)],U=G.reduce((j,ne,pe)=>j|ne<<pe,0),V=Nn(w,6)<.5,Z=Nn(w,7)<.5,K=Nn(w,8)<.5?0:1,ie=.9+.2*Nn(w,4),$=[[0,0],[1,0],[0,1],[1,1]],le=(j,ne)=>[s(j-1,ne-1),s(j,ne-1),s(j-1,ne),s(j,ne)],he=g(A,P,$.flatMap(([j,ne])=>le(A+j,P+ne)).filter(j=>j>=0));_(f,$.map(([j,ne])=>[y+j,pn,D+ne]),$.map(([j,ne])=>ox(U,K,V,Z,j,ne)),[ie,ie,ie,ie],$.map(([j,ne])=>[Math.max(he,0),he>=0&&le(A+j,P+ne).includes(t[i[he].floor])?1:0,-1]));const xe=Nn(w,5)<.5?0:.5,Be=[[xe,1],[xe+.5,1],[xe,0],[xe+.5,0]],Ke=(j,ne,pe,ae)=>_(m,[[...j,pn],[...ne,pn],[...j,0],[...ne,0]].map(([Ce,Ie,ke])=>[Ce,ke,Ie]),Be,[pe,pe,pe*.45,pe*.45],ae);G[2]&&Ke([y,D+1],[y+1,D+1],1,p(A,P+1)),G[1]&&Ke([y+1,D+1],[y+1,D],.7,p(A+1,P)),G[3]&&Ke([y,D],[y,D+1],.7,p(A-1,P)),f.at.set(-w-1,f.pos.length),m.at.set(-w-1,m.pos.length)}const x={floor:vo(_o.floor,h),cap:vo(_o.cap,f),face:vo(_o.face,m)},v=[[0,0],[1,0],[0,1],[1,1]].flatMap(([w,A])=>au(...ax,0,w,A)),L=new Set;return{meshes:Object.values(x),lower(w,A){for(const[P,b]of[[f,x.cap],[m,x.face]]){const y=b.geometry.attributes.position,D=P.at.get(w),G=P.at.get(-w-1);for(let U=D;U<G;U++)y.array[U]=A&&U%3===1?Math.min(P.pos[U],_s):P.pos[U];y.needsUpdate=!0}},wet(w){if(L.has(w))return;L.add(w);const A=x.floor.geometry.attributes.uv;A.array.set(v,h.at.get(w)),A.needsUpdate=!0}}}const cx=""+new URL("caustics-CzANNXh1.webp",import.meta.url).href,ux=""+new URL("wavelets-DCCFZTjs.webp",import.meta.url).href,hx=new bs,uu=n=>{const e=hx.load(n);return e.wrapS=e.wrapT=1e3,e},xs=6,rn={uTime:{value:0},uBand:{value:new N},uCaustics:{value:uu(cx)},uWavelets:{value:uu(ux)},uWake:{value:Array.from({length:xs},()=>new N)},uArc:{value:new N},uRush:{value:new N},uArcMask:{value:null},uArcMap:{value:new ot}},dx=`
  attribute float aDepth; attribute vec2 aFlow;
  varying float vDepth; varying vec2 vFlow; varying vec3 vAt;
  #include <fog_pars_vertex>
  void main() {
    vDepth = aDepth; vFlow = aFlow;
    vec4 at = modelMatrix * vec4(position, 1.0);
    vAt = at.xyz;
    vec4 mvPosition = viewMatrix * at;
    gl_Position = projectionMatrix * mvPosition;
    #include <fog_vertex>
  }`,fx=`
  uniform float uTime; uniform vec3 uBand; uniform sampler2D uCaustics, uWavelets;
  uniform vec3 uWake[${xs}], uArc, uRush; uniform sampler2D uArcMask; uniform vec4 uArcMap;
  varying float vDepth; varying vec2 vFlow; varying vec3 vAt;
  #include <fog_pars_fragment>
  void main() {
    if (vDepth < 0.015) discard;
    vec2 at = vAt.xz;
    // The swell is the painting read twice, at scales that share no multiple and each turned off
    // the deck's own lines: read square to the tiles it lay on the water as a regular net. Where
    // both readings are bright there is a highlight, and it never repeats on a deck's width.
    float wide = texture2D(uCaustics, mat2(0.8, 0.6, -0.6, 0.8) * at * 0.17 + uTime * vec2(0.009, 0.005)).r;
    float cross = texture2D(uCaustics, mat2(0.47, -0.88, 0.88, 0.47) * at * 0.29 - uTime * vec2(0.006, -0.008) + 0.37).r;
    float net = wide * cross * 3.0 + (wide + cross) * 0.1;
    float chop = texture2D(uWavelets, mat2(0.94, 0.34, -0.34, 0.94) * at * vec2(0.31, 0.44) + uTime * vec2(0.02, 0.033)).r;
    float ring = 0.0;
    for (int k = 0; k < ${xs}; k++) {
      vec2 d = at - uWake[k].xy;
      float r = length(d);
      ring += max(sin(r * 21.0 - uTime * 4.5), 0.0) * uWake[k].z * exp(-r * 2.6) * smoothstep(0.12, 0.3, r);
    }

    float swim = smoothstep(-0.03, 0.03, vDepth - uBand.x), wade = smoothstep(-0.04, 0.04, vDepth - uBand.y), over = smoothstep(-0.04, 0.04, vDepth - uBand.z);
    vec3 col = mix(mix(vec3(0.003, 0.028, 0.04), vec3(0.001, 0.015, 0.028), wade), vec3(0.0006, 0.013, 0.028), over);
    float alpha = (0.3 + 0.3 * swim + 0.34 * wade + 0.05 * over) * smoothstep(0.015, 0.09, vDepth);
    col += vec3(0.004, 0.055, 0.075) * net * (1.2 - 0.5 * over);
    col += vec3(0.03, 0.14, 0.17) * chop * (0.3 - 0.1 * over);
    col += vec3(0.22, 0.32, 0.38) * ring;
    // knee-deep water is near opaque, so the deck's own glow under it hardly shows: the surface takes it
    vec2 toArc = at - uArc.xy;
    float arc = uArc.z * pow(max(0.0, 1.0 - dot(toArc, toArc) / 6.0), 2.0);
    // only the cabin it stood in: by distance alone the flooded cabin behind the bulkhead lit up too
    arc *= smoothstep(0.0, 0.5, texture2D(uArcMask, (at + uArcMap.xy + 0.5) * uArcMap.zw).r);
    col += vec3(0.18, 0.34, 0.55) * arc * (0.4 + net + chop);

    float run = length(vFlow);
    float streak = texture2D(uCaustics, (at - vFlow / max(run, 0.001) * uTime * 0.8) * 0.6).r;
    float foam = smoothstep(0.05, 0.22, run) * smoothstep(0.25, 0.6, streak);
    // A rush through a door churns white round it: torn streaks running out from the door, thickest
    // at the door itself, for as long as the rush lasts and a little after.
    // Branching on the uniform alone keeps the texture reads in uniform control flow.
    vec2 fromDoor = at - uRush.xy;
    float out_ = length(fromDoor), white = 0.0;
    if (uRush.z > 0.002) {
      float torn = texture2D(uCaustics, at * 0.9 - fromDoor / max(out_, 0.001) * uTime * 1.1).r;
      // the caustics painting is mostly dark (median 0.09, 0.29 at the 90th): the cut falls from its
      // bright tenth far out to nearly all of it at the door
      float lo = mix(0.03, 0.24, smoothstep(0.2, 1.5, out_));
      white = uRush.z * (1.0 - smoothstep(0.3, 1.8, out_)) * smoothstep(lo, lo + 0.14, torn + 0.6 * texture2D(uWavelets, at * 1.7 + uTime * 0.2).r);
    }
    // ordinary running water keeps its grey foam; only the rush is white
    col = mix(col, vec3(0.62, 0.74, 0.8), min(foam, 1.0) * 0.8);
    col = mix(col, vec3(0.78, 0.86, 0.9), min(white, 1.0) * 0.85);
    gl_FragColor = vec4(col, max(alpha, min(max(foam, white), 1.0) * 0.75));
    #include <fog_fragment>
  }`,px=new Zt({uniforms:{...ue.fog,...rn},vertexShader:dx,fragmentShader:fx,transparent:!0,depthWrite:!1,fog:!0}),mx="data:image/webp;base64,UklGRuwEAABXRUJQVlA4IOAEAACQMgCdASoAAQABPj0cjESiIyMoopWa8RAHiWdu3rAadTK68HiAyVRcj7/9W3v/d/p6Aky5uwPGbOBPvX2s3P7vn0wSxoM9tX6QF7g5OkcQpOSz0UEDescL17ohP2JNKeoAsohzlWPgHBDjETsj1iCCa89RFbnbfTuhgYbMT3PMlzVKzq9dPQzQx9QGGRGdWG8l6eFSPvVPkclB1Ov/ym+3SMTZyzYb00xQlU5TXOr02SnxL1Qc/m7T+UnoQSKjZNTXev6TabNYayFZeQC9NgsZud4MCff9puWHzGXyCLq3d5I43ftTh4wIjbjc6huqOdqdLaPOnG+Q7f3+UhuufYTjO4zDbZrDJUTzqWzRFyz2j0DyhiQaN4tJdJrqmbGAWx7MM2e/9ymzmsiJkkUng1xtNzN5at018GOLrG0TB+t+D7qmAfh6Veo2Llit6z1pRZWi3Xp59mF41ZsWIGzLukLPZkeqQkLY/Kyszb71+cou9Zf0Jr2xd4kiwPTjVds1B5VybuaYOQtl+cEweVcm/X9ig6yfev5bDMHlXJv1wAD+/gbQFbgUnLkAAAV5uCvuNfSl7mIR6WPCj9WMxt1AWXUCCv+22sK4R/04mf9B823XjPrpLF3BfBC1Zw4bposM8/37JoXlOoEjCnLO26DIvSuF4xydTL0OzhAVZOjENK+TAF1rgqlWxBbJa+kUSmk8VmyURZRnSvbwcrO3YoQPIFu9pqHgeWj0XR2gXJ/jFOdO03PbqhWJyieJL7ODhkWppKiuRYR+9n2VJ/VF5SKo39pzvxdlbOSa6srLD0uY8gwVMlPRw5LKjEGzU+0Zr+NI0eWEC5qGA1CN6Vw/hrNFcHXZyikXZij3TkXLSOksQ+HO6ghsdxiRvXi074ShDO1KYYgEkEsFLDmww3DFJTU2Fz+Huz/HK6IajD7+Q9Chn+ieEuk/jSEBFbTwgqUNlW8EqfGGqXyGXLCSqVIEj93uWEBRcXY7kYTK2QzbpYB2Jl5ymrBh9cF+jiiEAGdNgQYbd09z73SF/a8fyrC0wvaqB4J8XlyKIs0rt5VdwwTFOlwKVBbUMERz6z9krtNSsrBZm4bZiv0KPQkYCOoFsEOZRMPKrwsbJLR2/8SYHxK5h3NGV6DVicu62pBnIWrUkE5cpkzPVdkykku1FHvjy17kMxnJP6o2Hf7BLQqoEWwtDDXm0iv15Ztfz6ekTb9lo2pDOiVngkQOYNIXYuexVIaYlDhR10w1i1th2aA2FkhxivtotjuTEkVctjpckaSC5gehVHPO6agG2jKcLc5dIxvkgBPDiOxGbN/nrN5ALgNouOims3yZGIf0vjdjWS/mxD+buEjJh5U6JJjJti/biqmlmOpNZuh+eBspGbNtzzbhFam9Gco6g7hrx6DmQ0NHzQEeswUaUvPvG4FNt1CkiWaJASDMkeqCTaHwmgHO2eIW0FkYQmY6bHGdi9EsLz5AAxb5C+VI/xClrXTUaGACJOsW34b3/+S/bZebr19Ls2vHil/kqpM//ZAIbrjfvbA8BXiRbAdCM08Hr5kj1tK9jYe23QhSTqeKBS90tJ3qHWK9Wl9BAmgmSJy/0WzSx0917FAAABn+yBth0j5Mo/7WSwSQt/Hxl/FrXWfGCBXAAAAKjDaC4XpGmXYpagAAAAAAAAAAAAA=",gx=new bs,gl=n=>new In({map:n,blending:2,transparent:!0,depthWrite:!1,fog:!1}),_x=n=>{const e=gx.load(n);return e.colorSpace=St,e},vx=_x(mx),Rh=(n,e)=>new Nt(n,e).rotateX(-Math.PI/2);function Ch(n,e,t){const i=document.createElement("canvas");i.width=n,i.height=e,t(i.getContext("2d"));const r=new Ss(i);return r.colorSpace=St,r}const Ph=()=>Ch(64,64,n=>{n.fillStyle="#000",n.fillRect(0,0,64,64);const e=n.createRadialGradient(32,32,0,32,32,32);e.addColorStop(0,"#fff"),e.addColorStop(.4,"#aaa"),e.addColorStop(1,"#000"),n.fillStyle=e,n.fillRect(0,0,64,64)}),xx=()=>Ch(96,96,n=>{n.fillStyle="#262d33",n.beginPath(),n.moveTo(6,40),n.lineTo(16,10),n.lineTo(80,10),n.lineTo(90,40),n.fill(),n.fillStyle="#55636e",n.fillRect(16,10,64,4);const e=n.createRadialGradient(48,52,4,48,56,44);e.addColorStop(0,"#fff3c8"),e.addColorStop(.4,"#ffc658"),e.addColorStop(1,"#cf6a14"),n.fillStyle=e,n.beginPath(),n.ellipse(48,40,36,46,0,0,Math.PI),n.fill(),n.fillStyle="#12171c";for(const t of[33,60])n.fillRect(t,40,3,46);n.fillRect(6,37,84,5)}),yx=new Zt({uniforms:{uWavelets:rn.uWavelets,uTime:rn.uTime},vertexShader:`
    varying vec2 vUv, vAt; varying vec3 vRgb;
    void main() {
      vec4 at = modelMatrix * instanceMatrix * vec4(position, 1.0);
      vUv = uv; vAt = at.xz; vRgb = instanceColor;
      gl_Position = projectionMatrix * viewMatrix * at;
    }`,fragmentShader:`
    uniform sampler2D uWavelets; uniform float uTime;
    varying vec2 vUv, vAt; varying vec3 vRgb;
    void main() {
      // read wide and squat, a wavelet is a stroke lying across the strip
      float crest = texture2D(uWavelets, vAt * vec2(0.3, 0.8) + uTime * vec2(0.01, 0.035)).r;
      float side = 1.0 - abs(vUv.x - 0.5) * 2.0, near = vUv.y;
      float stroke = smoothstep(0.05, 0.16, crest) * side * side * near * sqrt(near) * (1.0 - smoothstep(0.92, 1.0, near));
      gl_FragColor = vec4(vec3(1.0, 0.6, 0.2) * vRgb * stroke, 1.0);
    }`,blending:2,transparent:!0,depthWrite:!1});function Lh(n,e){const t=new Je(Rh(e,e),n);return t.position.y=.014,t.renderOrder=1,t}const Mx=()=>Lh(gl(Ph()),4.6),Sx=[1,1,1],bx=[.95,1.35,1.9],hu=[.6,1.9,5.5],ea=[1.05,.7,.55],wx=[1.7,.32,1.6],du=[[Sx,0,1.3,[.97,1,1.05]],[bx,0,1.3,[.96,1,1.06]],[hu,.15,1.28,[.96,1,1.07]],[hu,.3,1.26,[.97,1,1.05]],[ea,.4,1.24,[.99,.99,1.03]],[ea,.55,1.22,[1,.98,1.02]],[ea,.75,1.2,[1.01,.97,1.01]],[ea,.85,1.18,[1.02,.96,1]]],Dh=n=>{const[e,t,i,r]=du[Math.min(du.length,Math.max(1,Math.trunc(n)||1))-1];return{hue:e,red:t,exposure:i,shadows:r}},Ex=()=>Lh(gl(vx),6);function Ax(n,e,t,i,r=1){const s=Dh(r),a=[],o=new zi(new Nt(.4,.4),new In({map:xx(),transparent:!0,depthWrite:!1,fog:!1}),i.length),l=new zi(Rh(1.2,2.4),yx,i.length),c=new zi(new Nt(.8,.8),gl(Ph()),i.length);l.renderOrder=2.2,l.setColorAt(0,new De),c.renderOrder=1,o.renderOrder=1.1,l.frustumCulled=c.frustumCulled=o.frustumCulled=!1,n.add(l,c,o);const u=new wt;i.forEach((m,_)=>{const g=t(m.wall),p=new N(g.x,.98,g.z+.52);u.position.copy(p),u.updateMatrix(),o.setMatrixAt(_,u.matrix),u.position.set(g.x,.9,g.z+.51),u.updateMatrix(),c.setMatrixAt(_,u.matrix);const M=(_*.618+r*.37)%1<s.red;a.push({i:m.floor,seed:_*1.7,slot:_,at:p,light:new N(g.x,.3,g.z+.75),red:M,hue:new De(...M?wx:s.hue)})});const d=new De,h=new De;function f(m,_,g){const p=m.hue;u.position.set(m.at.x,g+.02,m.at.z+1.2),u.updateMatrix(),l.setMatrixAt(m.slot,u.matrix),l.setColorAt(m.slot,d.copy(p).multiplyScalar(g>.06?7*_:0)),o.setColorAt(m.slot,h.setRGB(1,1,1).lerp(p,.5).multiplyScalar(1.1*_+.25)),c.setColorAt(m.slot,d.setRGB(.45*_*p.r,.18*_*p.g,.03*_*p.b)),l.instanceMatrix.needsUpdate=l.instanceColor.needsUpdate=o.instanceColor.needsUpdate=c.instanceColor.needsUpdate=!0}return{lamps:a,shine:f}}const Tx=""+new URL("diver-BHoszckr.webp",import.meta.url).href,Rx=""+new URL("guard-1PTHYt6h.webp",import.meta.url).href,Cx=""+new URL("guard-wall-glow-nU4xEZwu.webp",import.meta.url).href,Si=new N(0,1.3,1.05).normalize(),Uh=1.55,_a=Uh/Si.z,fu=35/256,pu={w:0,s:1,n:2,e:3},Px=[1,2,3,4],Lx=10,Dx={cols:8,work:5,strike:5,hit:6,death:7},Ux={cols:7,strike:5,death:6};function xo(n){const e=new Tt;e.premultiplyAlpha=!0,e.anisotropy=4;const t=new Image;t.src=n;const i=t.decode().then(()=>{e.image=t,e.needsUpdate=!0});return{t:e,ready:i}}const La={diver:xo(Tx),guard:xo(Rx),glow:xo(Cx)};La.glow.t.colorSpace=St;const Ih=Promise.all(Object.values(La).map(n=>n.ready.then(()=>n.t))),mu=`
  varying vec2 vUv;
  void main() {
    vUv = uv;
    vec4 at = modelViewMatrix * vec4(position, 1.0), foot = modelViewMatrix * vec4(position.x, 0.0, 0.0, 1.0);
    at.x = foot.x * at.z / foot.z;
    gl_Position = projectionMatrix * at;
  }`,Ix=`
  uniform sampler2D map; uniform vec4 uCell; uniform float uWater, uFlash, uDim;
  varying vec2 vUv;
  void main() {
    vec4 t = texture2D(map, uCell.xy + vUv * uCell.zw);
    if (t.a < 0.03) discard;
    vec3 c = mix(pow(t.rgb / t.a, vec3(2.2)) * uDim, vec3(1.0), uFlash);
    // what is under the water line is a dark shape seen through it, with a pale line where the surface meets the body
    float under = 1.0 - smoothstep(uWater - 0.01, uWater, vUv.y), line = under * smoothstep(uWater - 0.028, uWater - 0.01, vUv.y);
    c = mix(mix(c, vec3(0.01, 0.04, 0.07), under * 0.7), vec3(0.45, 0.58, 0.64), line * 0.8);
    float a = t.a * mix(1.0, 0.3, under * (1.0 - line));
    gl_FragColor = vec4(c * a, a);
  }`,Fx=`
  uniform sampler2D map; uniform vec4 uCell; uniform float uWater;
  varying vec2 vUv;
  void main() {
    if (texture2D(map, uCell.xy + vUv * uCell.zw).a < 0.5 || vUv.y < uWater) discard;
    gl_FragColor = vec4(0.0);
  }`,gu=new Nt(Uh,_a).translate(0,_a/2,0),Nx=(()=>{const n=document.createElement("canvas"),e=n.getContext("2d");n.width=n.height=64;const t=e.createRadialGradient(32,32,0,32,32,32);return t.addColorStop(0,"rgba(0,0,0,1)"),t.addColorStop(.35,"rgba(0,0,0,.45)"),t.addColorStop(1,"rgba(0,0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64),new In({map:new Ss(n),transparent:!0,opacity:.75,depthWrite:!1})})(),kx=new Nt(1,.8).rotateX(-Math.PI/2);function Fh(n,e){const t=new gi,{t:i,ready:r}=La[n],s={map:{value:i},uCell:{value:new ot(0,0,1/e.cols,.25)},uWater:{value:0},uFlash:{value:0},uDim:{value:1}},a=new Je(gu,new Zt({uniforms:s,vertexShader:mu,fragmentShader:Ix,transparent:!0,premultipliedAlpha:!0,depthWrite:!1}));a.position.z=fu*_a*Si.z/Si.y;const o=new Je(gu,new Zt({uniforms:s,vertexShader:mu,fragmentShader:Fx,colorWrite:!1}));a.add(o),a.renderOrder=2.5,o.renderOrder=2.6,a.visible=!1,r.then(()=>{a.visible=!0});const l=new Je(kx,Nx);l.position.y=.02,l.renderOrder=1,t.add(l,a);let c=pu.s,u=0,d=null,h=!1,f=Math.random();return t.userData.rig={face(m){c=pu[m]},base(m){u=m==="walk"?Px:0},shot(m,_=!1){h||e[m]===void 0||(d={col:e[m],left:.32},h=_)},wade(m){s.uWater.value=m>.03?Math.min(.6,fu+m/_a):0},flash(m){s.uFlash.value=m},dim(m){s.uDim.value=m},update(m){f+=m,d&&!h&&(d.left-=m)<=0&&(d=null);const _=d?d.col:u?u[Math.floor(f*Lx)%4]:0;s.uCell.value.set(_/e.cols,.75-c*.25,1/e.cols,.25)}},t}const Ox=()=>Fh("diver",Dx),Bx=(()=>{const n=document.createElement("canvas"),e=n.getContext("2d");n.width=n.height=64;const t=e.createRadialGradient(32,32,0,32,32,32);t.addColorStop(0,"rgb(150,26,10)"),t.addColorStop(.45,"rgb(52,8,4)"),t.addColorStop(1,"rgb(0,0,0)"),e.fillStyle=t,e.fillRect(0,0,64,64);const i=new Ss(n);return i.colorSpace=St,i})(),Nh=n=>new In({map:n,blending:2,transparent:!0,depthWrite:!1,fog:!1}),kh=1.3,zx=new Nt(1.3,1.3).rotateX(-Math.PI/2),Gx=new Nt(2.1,kh),Hx=Nh(Bx),Oh=Nh(La.glow.t);Oh.color.setScalar(1.3);function Vx(){const n=Fh("guard",Ux),e=n.userData.rig,{shot:t,wade:i}=e,r=new Je(zx,Hx),s=new Je(Gx,Oh);return r.position.y=.03,s.position.set(0,kh/2,-.49),r.renderOrder=s.renderOrder=3.2,n.add(r,s),e.shot=(a,o)=>{t(a,o),o&&n.remove(r,s)},e.wade=a=>{i(a),r.position.y=a+.03},e.backed=a=>{s.visible=a},n}const Wx="data:image/webp;base64,UklGRgICAABXRUJQVlA4TPYBAAAvf8AfEA/jNpIkKcp9Ahk/8N8UdGSQf7hrN9xGkiQp2XufehJGHP5gPiaA+EM7jiTJiRLNH9uwEru0+HOy3ca2rSr74A4xddB/CYTE7u5674mIFJALOXihspPDjbirz++X7VmqfFwJighwRAGCAol/pAChAKlE4EdBEacCKwGMP6IAbglhXgiKslKkGJ6kjIJwmkJVzgr8m3GpzDBMkzVeGTEtran7U01RqKkCoyQXQU1FfeidPsGrkqXaw0IQvlqANalUTpQk9MXg//v2/+N3/81xn8pC5u+D/uf+lNu71Lh739vQWj+bftf5tJ1OMzIfPJ0nAZZt26ajE9tOnlOOyrZi28npfy+evk4ZEf2fAHwjAsXaTEjxArTgZHxH7ciJGg3m4w2xKRHbFI5eABRMeOKJ+/3BQJDQQNAff8yZzTKA9ma4VAwRG3wtRflLXMjwSfAX62JLJFWqVRPMjcpdIxgSO9Nuj9C+PesrMrdqUjAkzow2K6EW3PcUmWttXdtzm1CnoaCvZ20PCXXgv//+/ffvv59J+hang1C78UDfAA1I6Brz99r8yVp2L1MgNLOTjpQ1OIVwqeJ1e0h1pYox5koBl3D4GE0UqU3EHraGBpABvOzyLEMtx2xfoBnVz0+vrmk9uz6bI6AqAJK8Qq3m5YJewA9C",Xx="data:image/webp;base64,UklGRugBAABXRUJQVlA4TNsBAAAvf8AfEP/iKpJsV+kbHvnrycA6SjCAlMx5a8NBJNlO1GQwgAhUohIjOd0t20aSpNTdAR75x4n7tuMAbNNIistdoPvvcRPcEvdi5isoCmKAgBlvCyKef2NAAgEwkRAgQECmJZQgGYIxC8AQGgTIQDBJoRQHPBqAMTKAQAFS2wofBsKl5WeMI4SxQUYoShsQqYUUbZuJ0qYVMtatEO0v/0FPv1FyN9p/WrX/MdSf0BnMnfgwVSutIAVVRVUps17l5tfuGfzuWXV0v4pTjzR/q//+7vvqHPOjw4OXwXw/6THydWLAkiTbtHX2tW3bfNa1bd/79pr/NI6+1jMi+j8B8EZkCMLCZICxjAiB6fIwRnbRAYES+pyM5ePI5qNPc4ZwyOBFZdPrDcjqLIorSlmEmSRMYb8RWUPYZvc0QcaCfkzrj2TSUVTjWa/VVeUZ5wzG6K633iC6HZc0fleLL24wRvfSsxzRKdyp/K6asPX5dES0Q8riNvJjF9Eh/Pvv33///vuZZDvtDBEd0XtxKyCA6Cs8iNAGsqXbMqo3KbNVwCxqsoXUKmQd/qCzwgEy5lFht/qxtfqUha6EsAgzuPY42y5k3a5iEyjwN6qVGrb1CxDgJQRQpiCUyhBm4IMQAA==",qx="data:image/webp;base64,UklGRq4BAABXRUJQVlA4TKIBAAAvf8AfELfiKpIkK8rmDYZwgn48wN0f0Tbmn20kSU76REEUpEXgBIKFJc9xI0mK1N3L9Nr36vw35s4GZmZoqBAzXHDZBdVqxah8VFlENiqBQictoxKuAnuGCgEAACBgALwQOoYAWGAocccfHwS8OAqGA0UAv/IojCGMEQAAQBkOCSk1qzJlIkyCf3yxjRKMIiTC6/vUW38SFad6ntzv1YJBS+WFICBwBIV+MnrYXjf5n3icfDocsGTbNl3t2LZt27aTe2+y+9+Wq6/9jIj+TwC+EYFiaSqkWAVSUHs8ULt/oEQlMyil0jli04X+HUBAhcOz00av89ZmGB6AJusKRezUhJ2e4ApVPNznbZFEqlggNVeNOuILkUPaZitsDbspobND7RKJL8VyNlvBqnhyhLLYO0fic2m7p1pDqA4a8qacxkSoGf/99++/f//9TDJjdWZCLUxdnhEBCVVhS04kWWs2SO1mvA4Jj7zL6T2diY1F3PGNAKqgf/M4ItQ63NeySQk8AH0n4ItT649XVsig+GQ0nlO7fiGgKACSzKBURkUw4Ach",jx="data:image/webp;base64,UklGRggJAABXRUJQVlA4TPwIAAAvf8AfEFXRrfZvldx8YtbMXZg1MzNGzMzMdoQFUMTMzMxsR8whMzOzZ+4duHf5Cha+Oef7Yv0MkVtgdhmqwezJtwTfzO1wzt5UDnda2G1hQ0VuYjIrUh9uiFuYKkxTmDNFPuca2nEb6kBVqBEfZW7A2TZghk1dAk4H4xKcbnrNLgBD9+BzsAFXoBqUuo7twbmPWrDg5oYalLuRDWTXtt220XXnrmNacBP6npxw72NQzpRBPIAWnG2JAdzGjQRHxAD0/rv3t3BNXP9NnSxIkk3bisO4eLZt27b1Zdu2be59zrVt27Zt295Y67QjtY0EqVPNFgVmT10J8wTUQUnqraQ/qpCU76NCEgAqJMvm+KgzyWFv9rrcEOgML7MB9U4ybo/6Qwoco6dtyeEgWQcy6Uv4P+/tPzQQkR/5PBEc3d7LFbnZI4io8pJKVRNkke9mdgN+Akn4vPGcFoVAtBU1yUpELa+wSOJAIbaSZQaPUASH9c/DPaQhIQBRK2i1JKlijhoEhW5zi5e78K8SrTj7zx8h/tNgmU5IpCGqgpZWYRcLlYJMsi4ANoPkBP8lPN1W0lcN/S7wm5Zekkoklf+wRAnYen7dY3iCsiNwKoH5oi2nZaiCAvW/oNANHvqWH/5sTm4ruBiD1HBBYnktM4XdLExFxLk4W4FCHo56I4kfkq1BvsQKWuYKhpPCoJ1Mm3h+aQx4cILNZpLDbn2tdoKkchqVRKsYNOPDNLgstzhwgqkhOdRG11P4gKhyZ2iUusqtIpDACZK4K4HN8E/O9DHQdWT2HMfG2Tm9n4oquZ62guGU8ICiERTy7/DF8whkMwwRSGpYHrJN8FoS6FfPk003XVBYEs/AYRVFldI29TXTbal2Nz0Hhl+goUfl2WYp/WvzWlR8CkNw/Z1swGvfhmbTqWrstoS2zgh7WJi1oUJ2h0LSQMuUS9GOeWzChOD6IzxavfjWcXbB3+SwEnroKp9HCI0boBWrkA4IiXmW0rexKVbWHH0C/ezfsd5yTnmJosKhiho9pEpQ5HyXOMruCzR0EEgmJPYKnv9xCctyr/lP4L9THR1wUOPWpppDJdSNqOUb+jyKj4vPc4EIu0PboJHWwp1or/lzWR1VDJffOMlNiK84SFsFOT6Z5ljORDpQvd7LBedTbK51tSnqrJGTnbbvqDI9DOxWQg+xnYkMAx3tpG3JORSVox+XYvFn+ReYaU8JObyhyxStpBnlC2Q+E+mAJXeyZdoHMV7LaI9RVrcPNl5rRUYCjUYhKoiDTGTogJBmrTXnR1zCqnINS6DfE0bcdmupN12qhgLiIxMZBqKj+gvZx6IdU5vXjOD8qfZk1Zx7Io6he2/K1Am4yUQ6EB2ZZS08j02xsuYYZPUy2XSTRQozcwK6TMQupFtytwieP0UVn8xk5gR8ZSIdsOT3QZk6gReZiBcn8CITceME3mYiLpzA60zEhRN4nYk4cAKHLfE6EzHvBElh4BNVqnmTiRI474/pvwYAYNsJCM6/ceK4bNul0m2mLTUvoIBHLnJbL6kzaf0IsOsE0WVP2BwzAquEZ6vXWZApa2hQo29zE2mimji3Rf/o5lv/Vi3AqkaDZNkg0JRpjzgdbe4OePFbnBfYtp26KU5zi+3vETjCnuarQa4qJXoUjaiK1F2Rw0pNu7lrlkPjy76NIYGODHuUjs7q+TGCBo0f89ltqWhLqKlQIo14hq67JK+XjCOBHrQ/MYvlD3G44Nl8rT71NORSYe7Runbc6IAHCLLJD51d6q87mtwuavkzaDtRJdffZBdds+8dW73ahEDnBlhpFFi92X743eLlyYGcAtquZXHDkk3nFPZcxpFAr+5mtkMhcLki4vKdKsLU1DN1zf0bGic+TxDB9b/M+zkw9Q/pQDfY7Fr9iBvuVAiSwkBi+SA1VRSQRO8iuyQKFQsC3e566BR2qULgq7PM/y6hnuYqDJpsviS/H7cbgT7UA7PTQuDBvwN5V1F3DpVo+Qe1aZ54sD/BURM8Tg6zeRsMg1WqFQ7/+zziy7d9YXqqmc9D+GU3pHT4GGsCvejizDymqacVTrWp1aenfvdt1bt0ELcbgX5UrmfPNl+kYJaKAHfJxMcnM7jqDHqq6cEtzZOfCCHAkGBu9Hm5RwM601s+pzn1li/2yUT4oMMaGwK97nC8VwI6n1u++NXATp3LR0z2JNC/KleOTnT4rQPD4HLLt9PMI42OaY8Oq/g0pgSPxz0Oncrrlg+Gknkgy+I6K9K6qrEl0Fdb7tYIdIPLLV+cF3h8pIQbgfQqPPfClQCfW76ouXmsufvXsm82I5g33QwsAHQwq+drb3kvso3CajZckNVrxo5Af23O4WGPf3SYpXDaD+pC62QR5M2WD51k7tm6ZvyIJ4GMKjznVs/jjmN6im279VXXgkPtC3qRbY4V3XPtCa9ebU5wfer80vVgdwpDj56YFeO5R3D927xPgdoIx9qK9Nlm83nyeim2IZD6+yF7DWB21QCArlsLJ6K8btXqMJ1WG+7e0JDKCyHabDPZ2d4Ex6T8C096ODGHbQowIKTsifGYln+B/X/3Ng2JMkI02UYUfUvsHCNUWxBcvzq4z77V7iRLTzHcQkizzjZicX6nNQYHGx2NQplnmy2W5PWbsSeQvpB9ue9Bo2pPmReBZKhn81iW+rRqxHvs7TLXriizbDPZYE+CY1zmnfddx1mZQcd8a8leYvNlCKQaKcbebu5zC3p9RtnGJcQVNiR0VLEkENN+4vhb6SkeWqt3YntjWAKxY1zWURYap0IdKk2fbbbuXTJIxoFABtWmuZ/O4jgqAunPsN/gFySFtkyTbQ5u3DLVCX8CjEt99kcnMdtQe8qRdESNOy7OeZc7867BiRyICrm+2HfFihvHd3SN+Ylxo8/16u+D0q4avqqjnbQ7cF7lzr9u+B91Azt2rhg52YlABlWufdtFep6XluKu2j/+0bGVvCjzfszWW2zWMa27pz0QVP4lxgQwHScOnpaG4rH6PEinavVlodSipxjL3BjPna7jPbb2lE8ZgLX4dMWn/uk87oq0Ha9ltOjhon4wDPAtHZzLQJ3oBA==",$x=""+new URL("forecast-shortout-ring-Bs6YaC3c.webp",import.meta.url).href,Yx=new bs,ss=n=>{const e=Yx.load(n);return e.colorSpace=St,e},_u={swim:ss(Wx),wade:ss(Xx),over:ss(qx)},Bh=ss(jx),Kx=ss($x),_i=n=>new In({transparent:!0,depthWrite:!1,fog:!1,...n});function Zx(n,e,t,i,r){const s=Array.from({length:t},()=>[]),a=(l,c,u,d,h)=>l.push(...c,...u,...d,...c,...d,...h),o=.02;for(let l=0;l<e.length;l++){const c=e[l];if(c<0)continue;const u=i(l),d=u.x-.5,h=u.x+.5,f=u.z-.5,m=u.z+.5,_=s[c];a(_,[d,r,f],[d,r,m],[h,r,m],[h,r,f]),e[l+n.w]!==c&&a(_,[d,0,m-o],[h,0,m-o],[h,r,m-o],[d,r,m-o]),e[l+1]!==c&&a(_,[h-o,0,m],[h-o,0,f],[h-o,r,f],[h-o,r,m]),e[l-1]!==c&&a(_,[d+o,0,f],[d+o,0,m],[d+o,r,m],[d+o,r,f])}return s.map(l=>{const c=new Vt;c.setAttribute("position",new vt(l,3));const u=new Je(c,_i({color:659478,opacity:0}));return u.renderOrder=3,u})}function vu(n,e,t){const i=document.createElement("canvas");return i.width=n,i.height=e,t(i.getContext("2d")),new Ss(i)}function Jx(){const n=vu(64,128,i=>{const r=i.createImageData(64,128);for(let s=0;s<128;s++)for(let a=0;a<64;a++){const o=1-s/127,l=.2-.13*o,c=Math.abs(a/63-.5)/l,u=Math.exp(-c*c*2.5)*(1-o)**1.3*Math.min(1,s/6)*.8;r.data.set([255,196*u**.25,90*u**.5,255*u],(s*64+a)*4)}i.putImageData(r,0,0)}),e=vu(128,128,i=>{const r=i.createRadialGradient(64,64,0,64,64,64);r.addColorStop(0,"rgba(255,240,190,1)"),r.addColorStop(.45,"rgba(255,206,90,1)"),r.addColorStop(.5,"rgba(214,140,30,1)"),r.addColorStop(.54,"rgba(255,200,80,1)"),r.addColorStop(.62,"rgba(250,180,60,1)"),r.addColorStop(.64,"rgba(34,28,20,.95)"),r.addColorStop(.76,"rgba(48,36,22,.9)"),r.addColorStop(.78,"rgba(255,170,60,.3)"),r.addColorStop(1,"rgba(255,170,60,0)"),i.fillStyle=r,i.fillRect(0,0,128,128)}),t=new gi;t.add(new Je(new Nt(1.7,3.6).translate(0,1.8,0),_i({map:n,blending:2,opacity:.5}))),t.add(new Je(new Nt(1.15,1.15).rotateX(-Math.PI/2).translate(0,.04,0),_i({map:e})));for(const i of t.children)i.renderOrder=5;return t}function Qx(n){const e=new zi(new Nt(.7,.7).rotateX(-Math.PI/2),_i({map:Bh,color:8382719,opacity:.85}),n);return e.renderOrder=4,e.frustumCulled=!1,e.count=0,e}function ey(n){const e=(o,l)=>new Nt(o,l).rotateX(-Math.PI/2),t={};for(const o in _u){const l=_i({map:_u[o],color:6710886});l.onBeforeCompile=c=>{c.fragmentShader=c.fragmentShader.replace("#include <map_fragment>",`#include <map_fragment>
 diffuseColor.a = clamp(diffuseColor.a, 0.4, 0.5);`)},t[o]=new zi(e(.96,.96),l,n)}const i=new zi(e(1,.025),_i({}),n*4);i.setColorAt(0,new De);const r=new zi(e(.8,.8),_i({map:Bh}),n),s=Array.from({length:8},()=>new Je(e(1.3,1.3),_i({map:Kx}))),a=[...Object.values(t),i,r];for(const o of[...a,...s])o.renderOrder=4,o.frustumCulled=!1;for(const o of a)o.count=0;for(const o of s)o.visible=!1;return{tiles:t,edges:i,arrows:r,rings:s,marks:a,on:!1}}const Di={exposure:1.3,contrast:1.1,saturation:.96,shadows:new N(.97,1,1.05),highlights:new N(1.06,1,.92),vignette:.42,bloom:.55},ty=`
  uniform sampler2D tScene, tBloom;
  uniform float uExposure, uContrast, uSaturation, uVignette, uBloom;
  uniform vec3 uShadows, uHighlights;
  uniform vec4 uFocus[2];
  uniform vec2 uTexel;
  varying vec2 vUv;
  float luma(vec3 c) { float l = dot(c, vec3(0.299, 0.587, 0.114)); return l / (1.0 + l); }
  // Where two or more of the four diagonal neighbours disagree with it, the pixel is on an edge: find which way the edge
  // runs from them and average along it, a little way first and further if that stays in range.
  vec3 smoothed(vec2 uv) {
    vec3 mid = texture2D(tScene, uv).rgb;
    float nw = luma(texture2D(tScene, uv + vec2(-1.0, 1.0) * uTexel).rgb), ne = luma(texture2D(tScene, uv + uTexel).rgb);
    float sw = luma(texture2D(tScene, uv - uTexel).rgb), se = luma(texture2D(tScene, uv + vec2(1.0, -1.0) * uTexel).rgb), m = luma(mid);
    float lo = min(m, min(min(nw, ne), min(sw, se))), hi = max(m, max(max(nw, ne), max(sw, se)));
    // one neighbour alone that differs is a speck beside the pixel, a rivet head, and smoothing toward it drew every rivet as a cross
    vec4 off = step(max(0.02, hi * 0.14), abs(vec4(nw, ne, sw, se) - m));
    if (off.x + off.y + off.z + off.w < 1.5) return mid;
    vec2 dir = vec2((sw + se) - (nw + ne), (nw + sw) - (ne + se));
    dir = clamp(dir / (min(abs(dir.x), abs(dir.y)) + 0.01), -6.0, 6.0) * uTexel;
    vec3 near = 0.5 * (texture2D(tScene, uv - dir / 6.0).rgb + texture2D(tScene, uv + dir / 6.0).rgb);
    vec3 far = 0.5 * near + 0.25 * (texture2D(tScene, uv - dir * 0.5).rgb + texture2D(tScene, uv + dir * 0.5).rgb);
    float l = luma(far);
    return l < lo || l > hi ? near : far;
  }
  // The shoulder of Khronos PBR Neutral without its toe: that takes most of the smallest channel
  // off a dark colour, and on a deck this dark it turned every steel grey into a saturated teal.
  // Changed from Khronos's Apache-2.0 code; the notice is in THIRD_PARTY_LICENSES.txt.
  vec3 neutral(vec3 c) {
    float peak = max(c.r, max(c.g, c.b));
    if (peak < 0.76) return c;
    float d = 0.24, newPeak = 1.0 - d * d / (peak + d - 0.76);
    c *= newPeak / peak;
    return mix(c, vec3(newPeak), 1.0 - 1.0 / (0.15 * (peak - newPeak) + 1.0));
  }
  void main() {
    vec3 c = (smoothed(vUv) + texture2D(tBloom, vUv).rgb * uBloom) * uExposure;
    // The diver and the hatch are what the eye should land on first; every cabin's lamp lights its
    // floor about as much, so a soft lift in exposure round each of them sets them apart.
    for (int k = 0; k < 2; k++) {
      vec2 q = (vUv - uFocus[k].xy) * vec2(uTexel.y / uTexel.x, 1.0) / uFocus[k].z;
      c *= 1.0 + uFocus[k].w * exp(-dot(q, q));
    }
    float l = dot(c, vec3(0.2126, 0.7152, 0.0722));
    c = mix(vec3(l), c, uSaturation);
    c *= mix(uShadows, uHighlights, smoothstep(0.02, 0.5, l));
    c = 0.18 * pow(c / 0.18, vec3(uContrast));
    c = neutral(c);
    vec2 q = vUv - vec2(0.5, 0.45);
    c *= 1.0 - uVignette * smoothstep(0.25, 0.85, dot(q, q) * 2.2);
    gl_FragColor = vec4(c, 1.0);
    #include <colorspace_fragment>
    // One level of still noise on what goes to the screen, so the slow fall-off into the dark does
    // not band. Film grain went: added before the encode it was twenty levels wide on the dark deck.
    gl_FragColor.rgb += (fract(sin(dot(gl_FragCoord.xy, vec2(12.9898, 78.233))) * 43758.5453) - 0.5) / 255.0;
  }`,xu="varying vec2 vUv; void main() { vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }",ny=`
  uniform sampler2D tScene; uniform vec2 uTexel; varying vec2 vUv;
  void main() {
    // four reads, each already the mean of four pixels, so a one-pixel glint does not flicker in the small copy
    vec3 c = 0.25 * (texture2D(tScene, vUv + uTexel * vec2(-1.0, -1.0)).rgb + texture2D(tScene, vUv + uTexel * vec2(1.0, -1.0)).rgb
      + texture2D(tScene, vUv + uTexel * vec2(-1.0, 1.0)).rgb + texture2D(tScene, vUv + uTexel).rgb);
    float peak = max(c.r, max(c.g, c.b));
    gl_FragColor = vec4(min(c, vec3(6.0)) * smoothstep(0.85, 1.7, peak), 1.0);
  }`,iy=`
  uniform sampler2D tScene; uniform vec2 uStep; varying vec2 vUv;
  void main() {
    vec3 c = texture2D(tScene, vUv).rgb * 0.16;
    for (int k = 0; k < 6; k++) {
      float a = float(k) * 1.0472;
      c += texture2D(tScene, vUv + vec2(cos(a), sin(a)) * uStep * 2.2).rgb * 0.09;
      c += texture2D(tScene, vUv + vec2(cos(a + 0.5236), sin(a + 0.5236)) * uStep * 4.8).rgb * 0.05;
    }
    gl_FragColor = vec4(c, 1.0);
  }`;function ry(n){const e=new ni(1,1,{type:1016}),t=()=>new ni(1,1,{type:1016,depthBuffer:!1}),i=t(),r=t(),s=(g,p)=>new Zt({uniforms:p,vertexShader:xu,fragmentShader:g,depthTest:!1,depthWrite:!1}),a=s(ny,{tScene:{value:e.texture},uTexel:{value:new We}}),o=s(iy,{tScene:{value:i.texture},uStep:{value:new We}}),l=new Zt({uniforms:{tScene:{value:e.texture},uTexel:{value:new We},tBloom:{value:r.texture},uBloom:{value:Di.bloom},uExposure:{value:Di.exposure},uContrast:{value:Di.contrast},uSaturation:{value:Di.saturation},uShadows:{value:Di.shadows.clone()},uHighlights:{value:Di.highlights},uVignette:{value:Di.vignette},uFocus:{value:[new ot,new ot]}},vertexShader:xu,fragmentShader:ty,depthTest:!1,depthWrite:!1}),c=new Vt;c.setAttribute("position",new vt([-1,-1,0,3,-1,0,-1,3,0],3)),c.setAttribute("uv",new vt([0,0,2,0,0,2],2));const u=new Je(c,l),d=new Qo;u.frustumCulled=!1;let h=!0,f=0,m=0,_=0;return{target:e,focus:l.uniforms.uFocus.value,get tier(){return h?"bloom":"plain"},grade({exposure:g,shadows:p}){l.uniforms.uExposure.value=g,l.uniforms.uShadows.value.set(...p)},setSize(g,p){const M=Math.ceil(g/4),x=Math.ceil(p/4);e.setSize(g,p),i.setSize(M,x),r.setSize(M,x),l.uniforms.uTexel.value.set(1/g,1/p),a.uniforms.uTexel.value.set(1/g,1/p),o.uniforms.uStep.value.set(1/M,1/x)},render(g,p){const M=(v,L)=>{n.setRenderTarget(v),n.render(L,L===g?p:d)};if(M(e,g),h)for(const[v,L]of[[i,a],[r,o]])u.material=L,M(v,u);const x=performance.now();m+=Math.min(50,x-f),f=x,++_===120&&(h&&m/_>18&&(h=!1,l.uniforms.uBloom.value=0),m=_=0),u.material=l,M(null,u)}}}function sy(n,e){return n.map((t,i)=>i).sort((t,i)=>n[t].visible-n[i].visible||n[i].userData.t-n[t].userData.t||t-i).slice(0,e)}const ay=""+new URL("short-circuit-DnUi2jIQ.webp",import.meta.url).href,oy=""+new URL("door-splash-CPBr6dIW.webp",import.meta.url).href,ly=""+new URL("bubbles-VzhBJOwv.webp",import.meta.url).href,Tn=220,ta=70,cy={spark:{rgb:[3.2,2.3,.9],size:.07,speed:2.6,up:2.2,pull:-9,life:.55,ring:0},flash:{rgb:[1.6,2.2,3],size:2.2,speed:0,up:0,pull:0,life:.16,ring:0},spray:{rgb:[.85,.94,1],size:.1,speed:1.6,up:3,pull:-9,life:.75,ring:0},air:{rgb:[.4,.55,.62],size:.1,speed:.25,up:.9,pull:0,life:1.1,ring:1},bubble:{rgb:[.22,.34,.4],size:.07,speed:.04,up:.3,pull:0,life:1,ring:1},mote:{rgb:[.14,.1,.06],size:.035,speed:.07,up:.02,pull:0,life:4,ring:0}},as={short:{art:ay,frames:6,fps:13,size:1.9,foot:.5,gain:2.4},splash:{art:oy,frames:6,fps:10,size:1.7,foot:.29,gain:1},bubbles:{art:ly,frames:4,fps:5,size:1.1,foot:.25,gain:1}},uy=new bs;function hy(n){const e={};for(const t in as){const{art:i,frames:r,size:s,foot:a,gain:o}=as[t],l=s/Si.z,c=uy.load(i);c.colorSpace=St,e[t]=[0,1].map(()=>{const u=c.clone();u.repeat.x=1/r;const d=new Je(new Nt(s,l).translate(0,(.5-a)*l,0),new In({map:u,color:new De(o,o,o),transparent:!0,depthWrite:!1,fog:!1}));return d.renderOrder=2.7,d.visible=!1,d.userData.t=0,n.add(d),d})}return e}function dy(n){const e=hy(n),t=new Float32Array(Tn*3),i=new Float32Array(Tn*4),r=new Float32Array(Tn*2),s=new Float32Array(Tn*3),a=new Float32Array(Tn),o=new Float32Array(Tn),l=new Float32Array(Tn),c=new Vt;c.setAttribute("position",new Ft(t,3)),c.setAttribute("aTint",new Ft(i,4)),c.setAttribute("aLook",new Ft(r,2));const u={value:1},d=new K0(c,new Zt({uniforms:{uHeight:u},vertexShader:`
      attribute vec4 aTint; attribute vec2 aLook; uniform float uHeight;
      varying vec4 vTint; varying float vRing;
      void main() {
        vTint = aTint; vRing = aLook.y;
        gl_Position = projectionMatrix * modelViewMatrix * vec4(position, 1.0);
        gl_PointSize = aLook.x * projectionMatrix[1][1] * uHeight * 0.5 / gl_Position.w;
      }`,fragmentShader:`
      varying vec4 vTint; varying float vRing;
      void main() {
        float r = length(gl_PointCoord - 0.5) * 2.0;
        float dot = 1.0 - smoothstep(0.0, 1.0, r), ring = smoothstep(0.5, 0.8, r) * (1.0 - smoothstep(0.8, 1.0, r)) + 0.25 * dot;
        gl_FragColor = vec4(vTint.rgb * vTint.a * mix(dot, ring, vRing), 1.0);
      }`,blending:2,transparent:!0,depthWrite:!1}));d.frustumCulled=!1,n.add(d);let h=ta,f=[],m=0;function _(p,M,x,v,L){const w=cy[M],A=Math.random()*6.283,P=w.speed*(.4+Math.random()*.6);t.set([x,v,L],p*3),s.set([Math.cos(A)*P,w.up*(.5+Math.random()*.5),Math.sin(A)*P],p*3),i.set(w.rgb,p*4),r.set([w.size*(.7+Math.random()*.6),w.ring],p*2),a[p]=o[p]=w.life*(.6+Math.random()*.4),l[p]=w.pull}function g(p){const M=f[Math.floor(Math.random()*f.length)],x=M.x+Math.random()-.5,v=M.z+Math.random()-.5;M.top>.15?(_(p,"bubble",x,.03,v),a[p]=o[p]=M.top/s[p*3+1]):_(p,"mote",x,.2+Math.random()*.9,v)}return{setHeight(p){u.value=p},burst(p,M,x,v=.5){for(let L=0;L<x;L++)_(h,M,p.x,v,p.z),h=h+1<Tn?h+1:ta},play(p,M,x,v=null){this.playAll(p,[{p:M,y:x,tag:v}])},playAll(p,M){sy(e[p],M.length).forEach((x,v)=>{const L=e[p][x],{p:w,y:A,tag:P=null}=M[v];L.position.set(w.x,A,w.z+.4),L.userData.t=0,L.userData.tag=P,L.visible=!0})},showing(p){return e[p].filter(M=>M.visible).map(M=>M.userData.tag)},live(){let p=0;for(let M=ta;M<Tn;M++)a[M]>0&&p++;return p},clear(){for(const p in e)for(const M of e[p])M.visible=!1;f=[],m=0,a.fill(0);for(let p=0;p<Tn;p++)i[p*4+3]=0},ambient(p){f=p},update(p){for(const x in e)for(const v of e[x]){if(!v.visible)continue;const L=Math.floor(v.userData.t*as[x].fps);v.userData.t+=p,v.visible=L<as[x].frames,v.material.map.offset.x=L/as[x].frames}f.length&&(m=Math.min(1,m+p));const M=ta*m;for(let x=0;x<Tn;x++){if(a[x]<=0)if(x<M&&f.length)g(x);else continue;a[x]-=p,s[x*3+1]+=l[x]*p;for(let L=0;L<3;L++)t[x*3+L]+=s[x*3+L]*p;const v=1-a[x]/o[x];i[x*4+3]=a[x]<=0?0:Math.min(1,v*8)*Math.min(1,(1-v)*3)}c.attributes.position.needsUpdate=c.attributes.aTint.needsUpdate=c.attributes.aLook.needsUpdate=!0}}}const fy=8,py=6,va=["water","short","beaten"];function my(){return{part:null,left:0,told:new Set}}function gy(n){return n.left=0,n.part=n.told.has("water")||n.told.has("doors")?null:"go",n.part&&Jn(n,n.part),n.part}function Jn(n,e){return n.part=e,n.left=va.includes(e)?py:fy,e!==null&&e!=="all"&&n.told.add(e),e}function _y(n){return va.includes(n.part)&&Jn(n,n.told.has("doors")?null:"doors"),n.part}function vy(n,e,t=!1){const i=n.part;if(e.shorted&&!n.told.has("short"))return Jn(n,"short");if(e.beaten&&(i==="go"||i==="water"))return Jn(n,n.told.has("beaten")?n.told.has("doors")?null:"doors":"beaten");if(e.rushed&&!n.told.has("water")&&(i==="go"||i===null))return Jn(n,"water");if(i==="go")return e.opened?Jn(n,"doors"):void 0;if(!(t&&va.includes(i)))return i!==null&&i!=="all"&&--n.left<=0&&Jn(n,va.includes(i)&&!n.told.has("doors")?"doors":null),n.part===null&&n.told.has("doors")&&!n.told.has("pump")&&e.wet&&e.pumps>0?Jn(n,"pump"):n.part===i?void 0:n.part}function xy(n,e,t,i,r=1){const s=n.deaths.slice(i).filter(u=>u.kind==="guard"),a=s.find(u=>u.why==="shorted out"),o=a?{id:a.id,i:a.i}:null,l=!n.enemies.some(u=>u.kind==="guard"&&u.hp>0),c=s.some(u=>u.why==="you");return{opened:e.type==="door"&&n.d.doorOpen[t]===1,rushed:r===1&&!l&&e.type==="door"&&n.rush===da-1,shorted:r===1&&!!o&&l,guard:o,beaten:r===1&&c&&!o&&l,wet:n.d.water[n.player.i]>0,pumps:n.player.pumps}}function yy(n,e,t){const i=t&&e.cache.taken&&e.cache.kind==="patch"?Math.min(an,n+hl)-n:0;return{healed:i,hurt:e.player.hp<n+i}}function My(n,e,t){const i=e?`holds ${e} more turn${e>1?"s":""}`:"";return n?`foam${n>1?` ×${n}`:""} <span class="hint">${t?"F plugs the breach here":"F beside a breach"}${i&&` · ${i}`}</span>`:e?`foam <span class="hint">${i}</span>`:'foam <span class="w-dry">spent this deck</span>'}const zh=""+new URL("title-DXSxmYqM.webp",import.meta.url).href,Gh=""+new URL("escaped-a098FBvR.webp",import.meta.url).href,Go=""+new URL("flooded-D3d2hhe6.webp",import.meta.url).href,Hh=""+new URL("guard-BsOhB1TW.webp",import.meta.url).href,Sy=""+new URL("abyss-B6ljVMA0.webp",import.meta.url).href,by="data:image/webp;base64,UklGRnoGAABXRUJQVlA4TG4GAAAvD8EZEBWD2raNHHr/te+rHJqImAB1ujTc9C6kP6PofgzfbqRzQXcpLIDmGPqXo+2fIimVjbWsQGohRBZ5S0n3urvbARYOsEfjbG1VNVGRzX8jPCZzd4eUzTaC3OEGxBYRcQ2/wWY4HIBoroBHLgHkSJIUSXWgAp+0J9ppwlARtUzT1R/IkSRJUmqByZqZisy99UEJlL91uJ6Ywa1tW7XycbeY6FdD6K61OV19GnCHK3s6bttIkixp9nhWABOAnP//T7t5GGl7rDg5ii5r2xrjZ5DHf739utteg7GT7W7ndadmy1Ybk2379HWnmFO12byNk6maOmWu3cM4ANI4+0+aNgY8wD/atm2bW2NZbvvPsG3bSJZ07w4dAASMvdY4qBcUNfYM+IhbvLotWdvTKtmcV/YplW9177UKkI8Lo6aAMOcMP2F5ceUtBnF/C3GLt00AIT7qbgZvRK6gJWriWR4tWuUca654HwNjzu/F1JTzc4Ezml1rwUHiqOdcwNJs5kbeG0CZsyasXrcG6e0mHTghHSSdRYau/jJ885Ph69+M3H6nZ/+U9jymQ2etchAedW+HSbNObVHa0qrgRtYb4DJnPujCrU9nwOjXerWess+fe4y+9W707suKp3ejj59Wvrwanv+6/096VvZZPQiP2lcxgA2AnkppSHOYm1C5vIQrjerUE40Z1YRTFuFo1t9FgPV7YXO0SUEIj2qX+VhjRgNRiTlSKhJYbkLl8nWaiGai0iCaR3jGli1b3nllvrjwwtO2KAnuUT3s3TtKsLJ7xRrMhRJTJl9S+KZNTJczUV0amdXRqBRK1P43jVxGU6yw2//slEtPDbngBleoCeYjBZCQLuagCiV8B9XrSJlUM7xC+mLQ6KfUqe8jDG4gpAZxGF1VTMhPSMXEqY504a+BPiOdXrEk1NTp+MY35Jxfwwn44NRNuK53LAkM6BSGdsTETPs7dSxqnJM+zeGrdX3vk7MmNuF8uUB97EAL+KBVStmxVE7cCd+XmtLvRhhV2guRa6y3msTOBQOJvotVXCA+sdLpmfD9Vq+orxREGIE677a8aYUiG9QENOn24vL13Lgvron+WBXPkxi+iPChJ8JMpucL31n1hVC0Uhhp4Ju+auKSGmTxn9pYnHCL/8q0qr/ZACtqElC8TDybvqyXdvmPQjtzdNJroJawxeM3/FQ+lDJDKZDTlA+af6NlFhw10mlRtbRG7KhnGtVtzn57QFHza54Biloxh35sB4WcOfPfa4JCa40baKExaimcaMml2iSrf6f1n2zmyBMM15mnDQrtAIqaBBS1WrLoNdqJv3MJs9YauFitKRDLDWq0maeto1gOopmj3xJblvnTEsh6xtrtIgrti7apFGaeU6afZ1aBSerAasDUKq2RuO8lteD/Cv6v4P8Kye8LldQTifeOaDDvd/y9I00cid+zQZhMbZIGcr+vFgilC+eO/P877VOBVZBDF0//af0rNN6sGjfON2Vs6z9t2lGrz0t3wPlLK92R7DvdZG3DXBNXZzQTT6muid3FkhpQfJB29Wy6RVYsQZS9Y+cDuQxl+jBlJmHsu4mFn66zj6toZtRqdvbzvO3OT+IUJo7aii4fGF0siAmlzqlkEJesPI9Fc27V3xth1zguo2DZilo2umdae+HMXa3lpmq2lz5vu8dPJJx2FPVttZwjyVdQUwfh6Amm6x37OOBv6IAZHWuCdi1fjdKl/3MtRi+n8B1FTaCoKa11rQ/JTJVXCafpWNrp+z856044Ty4wx6/hBvjgpuyE1vW9u+dOPE9sgrsNoWpX6dI126IPjcylhihq/NazWyhqwFPHfvfrhDQTlFbwy/zS+fBBuaVf8jq9JZ7fguKOPuc1UQelYh3CLYBnZ0Fr3XD0qqQTMojFrwYOapAFRnz2Qjp5uCJWzz5x2FkAkbvnnuSrr+UyT67mwUhYli9CCq+R8r9/BxDbFFM3RLLhWUA5a6Dp9ZggCbvET4soA6uf4OTBu+/OnmXsdl/3/7WP1/Gu431wsm1wl/vXjn/gJWU11vwNWJo9D1LBS8rNdkHMCgmsnDdAD7xMJue87aYi0equBFZmliyvUTq6JpJT65abXWacVuBC7pUtqpwkv6an/tNTVbGkp1p6Lv+5Fq17FEteYzRjiGo5pHU/mksNo6QF0Lo3tdauYtFaO1prLxPbOpwFyEcVcwv4Aw==",wy="data:image/webp;base64,UklGRiwEAABXRUJQVlA4TB8EAAAvX8AXEPfBtm0kR7NmzqWX3lXw8fffk/f/bbCOJFnJnDxcguCfjMi/SMDhjnEkOU5G0vk/AZAB+afEy3uQE9u21eZlCswMNgo1R2VFR2dIGUA9zQAtk+yqrWJW/dF1QHkWSLNCHATGrUFdDLwSmOoRP1LOX0CoIP4gA1QRdIAtiuRujipHddHIix8RvDd+pFDi53O0Zzvt/noJPx6POazdip5cs1uGaJEojbYJpz9nMwFB9kAOEkxBPMH/9ffEL9kfOx4iySDOfuEqYHA+U+eID29D3411WLKEOkr9J62zj38pxCE9MJpemVpEiahIxiIRIEkA2LZt4kxq2mV24qEA2XsvyfX/vyWSAAXi1F4i+u/AkaQ26jUeWNLFxfCE1f8Wu77SzgVqV8S5bh4QX481c4eAeKiY23MEwOmp4j5OEf+caOXJS73USrlBh8vYUiVn5y75YnKN3HspkLHKuZyFYit9PqQNJqZQOBcjZpxpm4s1a2tVvKALGLQ0RtVUt69d+4HAibG5Hr7+dt2yjRA9ba663touQtRMde08vSEvxhY6+Fy2LtNGDGKMyVU0WnZewZUjZKyA7z4FvhjR0Oam6zzfh0sRoqHNb9DIy8dVmywtP+EIUQBOndTJfWGjeLFFWh/VKFY8V0pfRzQaJLWKgDFAkrreSF98ZpLSddlRvkGSzvXysWR9QBkBmHSui64LfUPFsx155m3XMuEUGtIoaXypxDk65xSw2Ritj3xbH20j0MEpxQrx1Ku/2BCMKFvroYpJujyjH67fgWKduugbmCRdFqHSNxamKP2UcYM9ngoAOE0hD+/BWixDYwI5Ftz9BvoBMgWYyMt9DxEy/EgRARlBrJEe5BY9uNWShQsd0nKJH0GZjBbAsEW9HlchLY9O/d5+tIiydSqCIPSIRr9bCEDHKMr4CGKFi3cIH8s2+FM364Mvhkpu+956rb1/gwzCFQ8I4M2Kwggu0OdeX0BMg+TxQxKEtmpnCYAJQaESBCPLLsjTCLN6ZFiXYGqEu91zt7XhcYNsOT6ROx4jMtuhbdFsEq+mcTXC/+srhMhHuPXIdcErC8elGfd2Bq9rpIodhdycUw+gAusyBK1lH+7eEARhdCx4uC1CqHxZKrJKQdULb2/u5EC0JqK3dOgY8Nzr94lRqYHDKzaCrPWwSfqcbhG6uAhCRgsEJJP8Ec4x74p4l4AQ9kizsTmCmDa0ITYTw/mkrYAhWUDOm+j8qQSMzLgWQP5eE268qyl7hRtumE6YlO6EtLBAvB8qzk2t4WyS8AT5tJ4CrdOpdR7em/TgqbRTa6e9WWsnJsqsrRIfzOWVsWaAWVsrONo9PhhPbKzHHOyvdNhRZYylxgheRF3srvTY0dFeVfvj2Z7xYZlnK322k+V7RbGXZ7urf8i2AgA=",Ey="data:image/webp;base64,UklGRnYEAABXRUJQVlA4TGkEAAAvX8AXEPfBKpJkJ3dk8K8FLfxi4OX8LthwHUm2Ui2un4RPTqTg7s6Tc9dVJNtOdA4ZCfiXgQ4M8JVzZvee6za2bVU5390zzX4BP/y4ZwztUAYFuTagGZG7E/IiJyL5fkCdg6Yc+T3mSqwB2AptBeAS4B8Ep6smt/wsy7Q+KJ0vyqLz/CdkT9StUT0fLOHy6EUMnlO1Yvm0xUn/PwCNs4U8sPr/UPMeEy2R2yHjRX7/12A1ROac7v8zHP8gUlq7ez2GfECwDICPYG3Im0JEuTvC5s9qjM+H+r0JaMyogoCaEqFiFtVJPgG9wAraSlH33N64xFdWMOmN5yyaBgrbtkeJK0ZklFjRnqMzpEtGnCmJCwW6mB6tzf//XSBikrNv7xfR/wkwf/Ge0HR2e6dGzMr7qTujgR0UOTNh1sauzO0ZX5jMLJvZNr1niGKPTVkIEMY2ze2JG/chaw7nFiEa2BEOZwaYsIuxTdPIjmFsAMwujW0CYiKin7Lef9CrMcWmPQrbZna1570XpnPMmoORcfClt+cP5qELxkMGjIxP8MFcG49nxsnCHmdX/b144kf63NvGC6u3KRfPPSm59cDTm1RwIOtV5Ao7996mYpkwvE55n0KqfNdtQjPr3qdiyZqvBRfXcsEzRXLTYRwxIBr9bNUTJ0pakAp+veC5kvuibR6FxADQcGLT+1Rw1v7YT6ZIblpmw5Bdnlj0LuU3IRKK5K4lChmApAVTa1ZvUnGrXEkqDDAOGXAudZUxILy35onTjQTPFclGFDKcj9CENQMw98vGYMIAlEfdPDEg9s6MAYluPZ4ZMPbOnAGoWmjJgNg7GDIgO2oiSAZg5psVRiED1vpIMmEII+MbYDpkAE7nJWvGHkLcaA9fGR9hwsIWwsj4CdP7lig2vgKm8RgTY3VL0kH0eI2DT4JTyjr0mbq2SgVR0p5Sv42tQw95VRMuUu/lxqEvtZ1f3flW2/rJN5qqstadPntGrxenwelcaV9ViwB3CHBS2k96Edy1BqfSK7ouSddEeh3cXQy+a4/o8yI5nStd60UHDEp/6HPIAFpWh/J01zH4qH2hzyEDkNCjLgdeogW7uNenoAPKgy/K5JI8njsEC137ojpdUro6BZeUP/Q5TFqWNWl1ChoB1rr2BlXLsJEoXZMuvw8C3C2Urj2iq0cGLJWum7r8SNBU+4RI76WqdX1R06Hu7AXSRHX/frjtb79PzuCrJYdv7hT7Wnc86B4PuiaqtsbdB56ts8f27Bm9KiL54tCKpwTWGi552iPhWUlsHHoRXPCkBY+Ciz5zRU79kqWCsw59CukY1jcSPFOOFTm/1do5lfFbCC5Uo3AIOynSpDfBKVdEkhzLOetLcFqrxt64XEiVL1sSfoUgTmvVsnUKe0lYMiBJBRcdORGJXDUlFW6RhKK1SPm1Ilurdrk1jm8lNfNrJV3Ezji/y4kk9Y594R62EqpvYFcYH272EugBALbGk8V2p0heTbttYTz6Umw33VGQ+bskAA==",Ay="data:image/webp;base64,UklGRmoFAABXRUJQVlA4TF4FAAAvX8AXEPfBqLZtJf/j7lCARQ9KkJgUjHzoLu9LDbYBgKYBktRdP+j/o+79xl1xVdu2UuHuUoAE8EsjCpLAC1gDd39yrttq247n/e1/gb/60pob5KS3ncyQk33MCawJVP+pbSuyyPtjxiEiVw7Btms5N0mkpWDGTRwhICDlEtINQXhv4O92qfB5xuCUmMkqxPrFH0faa6gikhVMeA8RPtQUs0gKecoMyqHNzMFXDAMRuinI4SIBghfXYsL9tcgTY1SgwQ5VEvxA8T6wLM8fPojQEz4cUFX8mDeRb/k//3kz/0HVO0e5bB5HJ0NuBMDUv1e09ZIBSlEEDQbCQN9fyxEigRHVTLByZR/dP55XCLECZrL9v5/COzBfA61t2+O0EcwMSwvBEHAXSHcXG6dblNgTHJD//99Cn2RZ6KhH7xvRfwaSpMTZBVkxdzDHF9q/iXz8/ylu9aDq6hi3UlX9FLcy7TFmRZoQtaIIEasow+mlslWM4Xh6aaClu0M8Sjc4o+l01uoxDvXSCIWzOwA11cNzNKqBWK9D4SkGfbKXkFYpWErhKYJ1jl3K7oI1H57iKKaujB1qpV/iKCYPpbNc14r4doimmDrUtywHdNXwUEZVTPa+hAIZgTp2q8aoQqpiX0ZZTN9yqQ4xKL9ikgqH79fftl8xOVQZQca/mIoM19z28yPK40lbmeiK6fGhUnxoRMa7mIqrluqjqhVZK31uAO9i2re4slckKKrJGnQVE65eTA+1qmbDX/oizo7MGbYqmtO1S7VSnA2GA1QKlyAy2rE8dVVf+6X4WCkMAQy+8NIVmSK3VaNqVT9du1Gsfg0upg3kdiU0zPeV+Cq5eloPMLzEypEpMqNEuUWAk1nzi2ZVa/t2sDgca1ZQjAJ7TWVYN7nj0Vm2z5UCI8F9rlEpQlu+v5flEA+wz3LqbzkslO0PM9vdiMCYw4F9G10DlN+dKOWDXNmsnxEDXcC+NDxWNtWpvC/vrx6s6eZk5mBBIDtEgOLcVL5UjaeNMCaBkNC18mXtYaPxZGpxMg7WOVcKvoA0V2bawQkCofF3wm0juf6cCVYkML1wHAaV6PsPamPl63YkMmZZCiPnJhkk3fSgNqSY82Yteb3AlMAKUkyCpP3ZON6i9xefG8WU2x2ZylM0NgoB/8aFmfAEInPBO5lC+nvKIOjfYDZNnGr77pKzOOU4hgazuXExlpIr0jKTmvRGdtZedGxNIEktT7ECMKejQd9wyPJiMBwMe/BnJrAS/i69jMk5Pbecv/uHAYb9mEukMivVRBhCdYd9WWQG7xw+EY/UyfS3BUw5igCfpNtPotctp3QNtDFAalcNjaZMBAI02c+eYA6DLa07cAUg01/8WZC5xDtrBvznAfYHml7zmhKJ8Y4CFSuGwlm8mHW/51KSdjroxLg3GvFeazyeT04IjxpTcuQDw0gwMw+HTiSpiGkU4Mzj0P/sLG53yb8RYN92I93uHGIUAcpu/ONybj+EAII3dzsnP/afd1qRODdB8WHrtrvejfijD4wO3/YJ9/K9fzaqH7z6IcLbO3wuyK993vs2S79+/4XX4pDC0KNytp3wC8tdSG477e5DJ33warsLbaH56s12F9rubGxwwXsD2kex8cAiTYLTOvbl7SrFemnXjjgKL5+Hdy6WllolKXm7abFZk+IoVpcT7cBNgvkVuGy5NudBSLEWPyCA+FtghyXz4IDxTUr7Y4ukPEUwxQpkuujYRXiQNy3WaSJ+bUB5AFKZDpCyOx10mMCiXWJhotnGjfg5kNvcwGyAvOkaCN5fiKu9svaGpTwXWuW0ucW6+6lxE5jy+Ok8/s0am/YvKwE=",Ty="data:image/webp;base64,UklGRlQCAABXRUJQVlA4TEcCAAAvX8AXEI/BqLZtJfe7CzajAhHoTxgbudZgGEmSkrvD3V0DIP8qQiEId4dtAABJ6G5w8hzdPNxfcutkG0mSk34tTILA0+QfExlAdEbzE/FGCWJISQlziqD8k1QAZb1Kw/GytCqDVq/VmeB0rIyZquScQCjEhrV3zsDYAOfyi3XXt5ZOgAf4t+95EuCD//8AaKUEww/goYgvwH8/7xNX2pZjXN/v++zX5vtey7Loq5YRBCcqgmUKNeAMxRmiMSuAbdtu2kgZOVRmRjll9v9/Xai25MeuWRH9dxiwbduApNJdOt09wfykKpvPZDRnY0Ni2rFFi+m648rtcRPR/ZGbKR8xPXNzXEM/5Hhpuu4YQvr5fj/5VXQtOl937ilOP6OALqQ1kaO31ZxQguBCVPHU+uVcG2GvbZnllAIo6NJ+WblQuYacyywdB6KkD6T9Bv8vA1CBTROPgLjbS8GmiS+AavVzhWDTxAsAG71+v9frx2DRxAcA0m5pDf0WWDURBzDulNfQicGqiTgQV/ZQNwawayI/usUaBt0Uwa6JB6heP58tBdZNPDiS9vvtENChiQcXiUpPHpcm8jdk8+QB8Ox9T+F3KV8AdrGj0mYcxXyK0mYIfKgi4yG7RhHrgHQ4YtdwAojBkQO6BAqaQgShJnJC55SM4WjIrwT/8mgnsmJUHE3YlUAlpK/WmN219L9RyYDMAqwJ7WfGwbrG7Aq+hMEHfh1rkhnjainVhsVaQFQbLw/WhcVaZOjKrfGYhHTNDzNpsZTRapmZH1QZAA==",yu="data:image/webp;base64,UklGRmwCAABXRUJQVlA4TGACAAAvX8AXED+hoJGk5uj803zgHkPo6GCDdSRJqRZ3h/yD4u/l4cowAEA0uts3/nRpW7KNJClO8+OSBB7oyz8vWVLUXn7DGcMoLyWSEn2J9wRdGdOAtGDGRQY0MkMB8IB/vedJwAf//wFoSgrDB3gkwdfHf9/3jlnF4AxDkrkr8z8gVqK4wEhCU4KkxkYK2miz9r60d5zb/V6AZdt22uYZqhrK8J4CUiIF5z9EsZ7y2dUV0X8HjiQ5zfQM4QIsOPsJ9z+prK8vbXhl0xc244ct1Az5w5WN2jRhq5yZYpuhnTlmkGqnA6H8YQiSPh41P75WJHSb9fHtt74BAokQK/0d59q3EAjEyOfil3Myjf1ZqhenIF3fzh7CjxpFM9qa8L1y0bcEFqTHVv+/qsDB9W0dANgFAIMguo59dRdAP16JxADAKngiZezpZI2WosrQC6mDAo/bZQAuDQBkTzbBZijfAKFTBZ6MAK7FoE42zVFAaSvZHBdg0XIzNs8Cha2ngvo4RGhLOG0LRgHZIjaEDIrXdaNgVKfWKhqV2AAQrriHk1W3sQfPIDbWPoK0I3eNRiORf0Vmq3GwyyicJ8eMMncVp1Pu8db7qECpWKXnKcXOVmBwSoFsslZOGSqeCXqe0szmxKPDlGfWxa1ZnnWtKBCOYp6y7ApbsxLjgnVaMSwLxZOruXqUnEpC0f9axbr/SPQErh1lsCb4+3KvMGG0ORUgdTTA6P1UHQYveci140Ydjnrji6KCshJZ7/daV0AhpZUlw2JCdggT4XATUmExIbUgOhqPW62l22bi7b0NH+/r/Q8qdw==",Ry="data:image/webp;base64,UklGRqwCAABXRUJQVlA4TKACAAAvX8AXEEehoI0kZe+ZDbyBz/vXxmSDbWxbiR7uRIQUQ/+dEMm6r9oAABHdzewQ///UwTaSpDjNj0sSeKAv/7xkSVFT+yVnJKOMlIyQ3JcZT6SocYoZJQSePP9GYigAHvDXe04CHvz/A9BkFIYP8DCCr///+34njopD27t+DKXATq2+2lBWMoopfTr+D+RcSEGxj2ACsFJxRvJag2zbduO2gYbQrucRCFnastlYpP7/DyeKBLT6lIeI/jtw28aRJHt3tu/1e0P3K9Xtfifjno0LinljK4lpb1x9NA8Rn00fpnoxXR+OI6iR4x+hvTEUyX0+jt/hXpGwH+Z3WL8qBVRIhJiZ67TrUgJQiJP8Tf44Ryuccyq7nlGLUjCj5+WUw+QI2RAeMyelpLBBWjbl7yqgl+vbGgDYAYBKEa3rMnsTQFmviVQFwAp8UdP6EHzrrMoKlMq60Q1+npsKuKgAyAcf8VGlD0C52A2GVgHXpGqCj/tRkLqW/Jx/gIXNqvXzbiBxbUi4Pw4IfYrhmbAXkE/yQcjAdJ63F9RNkCZpr8gAQPU3tzh8s6pLGKzUw/sl4HrnHmPrkGj4RM7eTS87bYPa9Gq0c48ihLnX270nN2gbVpw2MV8+wxZNTGTDe2tmzHgnOG3i6p/AwwfNrNolr53X8aBNiq/EtSny/G83Y7P3sibNjRxGu5TdtBTJWtdO+GlGT6VrWytG8g74cq5BHfkY+PAWgcvJ66QXi27H4HInE76Xiw3Darfg1eY9fLjNkjEav40MrP6XQFmIg42SRLH8r0P1peVa506oZxzBUhbb8S6jSBbJJtPdLOI0ksX7rssITSNdhmzYpU2k267LjZTRsoQkRtEuchgrSwhJwsnZeCI1t/2YycNRxtNx2/1CtQM=",Cy="data:image/webp;base64,UklGRsICAABXRUJQVlA4TLUCAAAvX8AXEDehKJKkZu/I8U0hAf/K8o+zwTYAgCR0d6v/v8fkSCiOJCk53L72JQ7yz8gdRpEkRUoCDVjgdyMC/2p2X0yMnCIKwzPFUyUuxxuiRs3MIAglSEFhArqzkoZC9AGTAvDbXycDPLj/AeDKCCUBcBiSJSjfuV+0dj+a8XeKCEywUHv/Jhf0zzKMUoch8kVuRKkkoUGWAKBtW7nDFYmheypRQhKP+19R1kS0b35E9J+B20aK0vaYlu7uDct/qfq8/2ijezFeqJnexILNZN+ksnO7Jto7b6FMzcQSfiFC144Tkn0TCCGfxnRt8IlLdWJOMjIh+cX6EA6Zxf11d1Wqrs9gB6JKv4ahy5TRpS90d4XZlX3kr+LhHGY3TnkNXeHWOf98jgI/l/IRHERTieaSozosO3gX1PtTJdG88qjuxs01PIpQdFSXWOp6/3DqmNzdzVW36rr3I18D7JUr48iEiC5b8JG9xBkdgfECsrlSzHOuvfkYPaB1ojCYlA5ThUYyKZEY02RNRhU9gcGkBedZhguZrICLt+bFMoAp0aFwa4mI6iE0oaqPsqZMQzsMcPYwdRhjeYw4O2P0EY7CA3MwIhsjoD9OAHRjeRzPTjEcvSi2isgnMujEhvuCz74e8vMzgAtmGoHRs5ZnvQFpZVxhrZjzepPoHqASF/5YBd9hpRdKfY63StnGtmrfG+DWBd5qfq8CEXzX7wI0Qq40xONoNZEvDQW/8UdVJEuTeqODKtKlgTGEdJEuTcRG1yRdGjuvLcRGF5nSHNeXobLTsqUB2qgcd0CbH+6/jtqCEgx9S/qBUGDS30K73NRO0BO6YbCKz/CQwC1DaItZ3ixR7Jah94+lwhi7dQQ8iAuHRD6XpdatlIyIscVSMioXUxExErZQdDUZt5pbvyykh8c2enr8XP5D1QIA";yh();const ua=0,Py=1.05;let xt;try{xt=new q0}catch(n){throw document.getElementById("start").outerHTML='<p class="near">This browser could not start WebGL, which the game is drawn with. Turn on hardware acceleration in the browser settings (Chrome: Settings, System, Use graphics acceleration) and reload, or open the game in another browser.</p>',document.querySelector("#title small").remove(),document.getElementById("title").style.setProperty("--art",`url(${zh})`),n}xt.setPixelRatio(Math.min(devicePixelRatio,2));xt.setSize(innerWidth,innerHeight);const Wi=ry(xt);Wi.setSize(innerWidth*xt.getPixelRatio(),innerHeight*xt.getPixelRatio());document.body.appendChild(xt.domElement);const sn=new j0;sn.background=new De(329740);sn.fog=new nl(329740,28,60);const _t=new vn(42,innerWidth/innerHeight,.1,200);sn.add(new Q0(10924992,1513756,1.25));const Vh=new n_(13951214,2.5);Vh.position.set(-8,20,10);sn.add(Vh);const Da=Mx(),_l=Ex();Da.material.color.setRGB(.3,.18,.08);const Ly=new De(24,5,1.4),Dy=new De(2.2,.25,.15),Uy=new De(28,3.5,.4),Mu=1.45;sn.add(Da,_l);const $t=dy(sn);$t.setHeight(innerHeight*xt.getPixelRatio());new bs().load(Sy,n=>{n.colorSpace=St,xt.initTexture(n);const e=new Je(new Nt(84,60).rotateX(-Math.PI/2),new In({map:n,fog:!1}));e.position.y=-5,sn.add(e),xl()});Ih.then(n=>{n.forEach(e=>xt.initTexture(e)),xl()});Th.then(n=>n.forEach(e=>xt.initTexture(e)));Zu.onLoad=()=>sn.traverse(n=>{if(n.material)for(const e of[n.material.map,...Object.values(n.material.uniforms??{}).map(t=>t.value)])e?.isTexture&&e.image&&xt.initTexture(e)});const tn={doorShut:new Zn({map:ru(),color:16743010,roughness:.45,metalness:.45,emissive:2754050}),doorOpen:new Zn({map:ru(),color:9429160,roughness:.45,metalness:.45,emissive:204812}),hatch:new Zn({color:16765286,emissive:11567104,emissiveIntensity:1.2,metalness:.5,roughness:.35}),hatchRing:new Zn({color:2830131,metalness:.8,roughness:.35}),breach:new Zn({color:729651,emissive:670298}),foam:new Zn({color:15853252,emissive:3813920,roughness:.95})},Ho=[.5,.34,.5],Su=n=>{const e=Wv(n);return new Zn({map:e,emissive:16777215,emissiveMap:e,emissiveIntensity:.45,metalness:.25,roughness:.55})};tn.cache=[1,1,0,0,1,1].map(((n,e)=>t=>t?n:e)(Su(Ho[1]/Ho[0]),Su(1)));const Iy=n=>Object.assign(n.clone(),{transparent:!0,opacity:.2,depthWrite:!1});tn.wallGhost=new In({color:7311270,transparent:!0,opacity:.1,depthWrite:!1});tn.doorGhost=Object.assign(Iy(tn.doorShut),{opacity:.35});const Vo={tile:new ji(1,1,1)},vl={pump:"+1 pump",patch:`+${hl} HP`,foam:"foam can"},Fy=new Set(Object.values(Vo)),mn=n=>n/vi*Py;function Ny(n,e,t){const i=2*n.w+1,r=2*n.h+1,s=new Float32Array(i*r*3),a=new Float32Array(i*r),o=new Float32Array(i*r*2),l=[],c=(f,m)=>(f%2?[(f-1)/2]:[f/2-1,f/2]).filter(_=>_>=0&&_<m);for(let f=0;f<r;f++)for(let m=0;m<i;m++){const _=f*i+m;s[_*3]=m/2-.5-e,s[_*3+2]=f/2-.5-t;const g=[];for(const p of c(f,n.h))for(const M of c(m,n.w))g.push(p*n.w+M);l.push(g)}const u=[];for(let f=0;f<r-1;f++)for(let m=0;m<i-1;m++){const _=f*i+m,g=_+1,p=_+i,M=p+1;u.push(_,p,g,g,p,M)}const d=new Vt;d.setAttribute("position",new Ft(s,3).setUsage(35048)),d.setAttribute("aDepth",new Ft(a,1).setUsage(35048)),d.setAttribute("aFlow",new Ft(o,2).setUsage(35048)),d.setIndex(u);const h=new Je(d,px);return h.renderOrder=2,h.frustumCulled=!1,{mesh:h,taps:l,pos:s,depthA:a,flow:o,nu:i,wet:new Uint8Array(i*r)}}const ky=.42,Oy=.2,Wh=n=>Y.here.has(n)?0:Y.seen.has(n)?Oy:ky,Xh=()=>a_(I.d,Y.room,I.player.i,Y.here,Y.seen),na=new N;function Ui(n,e){const t=I.d,i=Y;na.set(_t.position.x-n,_t.position.y-.2,_t.position.z-e).normalize();for(let r=.15;.2+na.y*r<pn;r+=.15){const s=Math.round(e+na.z*r+i.cz)*t.w+Math.round(n+na.x*r+i.cx);(t.tile[s]===zt||t.tile[s]===Gt&&!t.doorOpen[s])&&i.blocking.add(s)}}function By(){const n=I.d,e=Y,t=e.player.position;e.blocking.clear(),Ui(t.x-.3,t.z),Ui(t.x+.3,t.z),Ui(e.hatchAt.x,e.hatchAt.z);for(const i of I.enemies)if(e.seen.has(e.room[i.i])){const r=e.foes.get(i.id).position;Ui(r.x,r.z)}for(const i of e.wrecks)e.seen.has(e.room[i.userData.i])&&Ui(i.position.x,i.position.z);e.box&&!I.cache.taken&&Ui(e.box.position.x,e.box.position.z);for(const[i,r]of e.doors)n.doorOpen[i]&&yt(n,i).some(s=>e.here.has(e.room[s]))&&Ui(r.position.x,r.position.z);for(const[i,r]of e.ghosts)e.blocking.has(i)||(e.ghosts.delete(i),r&&(r.visible=!1,e.spare.push(r),e.deck.lower(i,!1)));for(const i of e.blocking){if(e.ghosts.has(i))continue;if(n.tile[i]===Gt){e.ghosts.set(i,null);continue}const r=e.spare.pop();if(!r)continue;const s=e.pos(i);r.position.set(s.x,(pn+_s)/2,s.z),r.visible=!0,e.ghosts.set(i,r),e.deck.lower(i,!0)}}function xl(){xt.setRenderTarget(Wi.target),xt.compile(sn,_t),xt.setRenderTarget(null)}const jn=new wt,On=new wt;let on=Sh(),bi=!0,nt=1,I=null,Ut="n",yl=0,Wo=!1,xa=null,Ml=!1,Xo=0,mr=0,gr=0,ys=0,Y=null;function Sl(){Y&&(sn.remove(Y.root),Y.root.traverse(U=>{U.isInstancedMesh&&U.dispose(),U.geometry&&!Fy.has(U.geometry)&&U.geometry.dispose()})),$t.clear();const n=I.d,e=new gi,t=n.w*n.h;rn.uBand.value.set(mn(ul),mn(cl*fn),mn(I.drownLevel*fn));const i=(n.w-1)/2,r=(n.h-1)/2,s=U=>new N(U%n.w-i,0,(U/n.w|0)-r),a=new Map,o=Ny(n,i,r),l=new Float32Array(t),{room:c,count:u}=ws(n);rn.uArcMask.value?.dispose(),rn.uArcMask.value=new il(new Uint8Array(t),n.w,n.h,1028),rn.uArcMask.value.magFilter=rn.uArcMask.value.minFilter=1006,rn.uArcMap.value.set(i,r,1/n.w,1/n.h);const d=n.w===Mt*(Bt+1)+1&&n.h===en*(dn+1)+1?Gy(n):[],h=lx(n,s,c,d);e.add(...h.meshes);for(let U=0;U<t;U++)if(n.tile[U]!==zt){if(n.tile[U]===Gt){const V=s(U),Z=new Je(Vo.tile,tn.doorShut);Z.position.set(V.x,0,V.z),Z.userData.door=U,a.set(U,Z),e.add(Z)}l[U]=n.water[U]}const f=[];for(const U of n.breaches){const V=new Je(new xr(.32,.32,.04,16),tn.breach),Z=s(U.i);V.position.set(Z.x,.02,Z.z),e.add(V);const K=new Je(new al(.36,16,8),tn.foam);K.scale.y=.4,K.position.set(Z.x,0,Z.z),K.visible=!1,e.add(K),f.push({b:U,m:K})}let m=null;if(I.cache){m=new Je(new ji(...Ho),tn.cache);const U=s(I.cache.i);m.position.set(U.x,.17,U.z),m.rotation.y=.4,e.add(m),ye("cache").textContent=`Supplies · ${vl[I.cache.kind]}`}const _=s(I.exit),g=_s+.03,p=new Je(new xr(.47,.52,g,24),tn.hatchRing);p.position.set(_.x,g/2,_.z),e.add(p);const M=new Je(new xr(.38,.38,.04,24),tn.hatch);M.position.set(_.x,g,_.z),e.add(M);const x={at:new N(_.x,.9,_.z),rgb:new De(2.4,1.5,.4),reach:3.5,power:0,room:c[I.exit]},v={at:new N,rgb:new De(1.3,1.9,3),reach:3.2,power:0,room:-1,left:0,i:-1,id:-1},L=Jx();L.position.set(_.x,g,_.z),e.add(L);const w=ey(t);e.add(...w.marks,...w.rings);const A=[];for(let U=0;U<12;U++){const V=new Je(Vo.tile,tn.wallGhost);V.scale.set(1,pn-_s,1),V.visible=!1,V.renderOrder=1,e.add(V),A.push(V)}e.add(o.mesh);const P=Zx(n,c,u,s,pn-.03);e.add(...P);const b=Ox();e.add(b);const{lamps:y,shine:D}=Ax(e,n,s,d,nt);Wi.grade(Dh(nt));for(let U=0;U<vs;U++)yr.uLampRgb.value[U].setScalar(0),y[U]&&yr.uLampAt.value[U].set(y[U].light.x,y[U].light.y,y[U].light.z,1/(Mu*Mu));const G=Qx(a.size);e.add(G),b.position.copy(s(I.player.i)),Ut=[..."nswe"].find(U=>yi(n,I.player.i+It(U)))??Ut,pi=nt===1&&yi(n,I.player.i+It(Ut))?I.player.i+It(Ut):-1,ld=c[I.player.i],Y={root:e,pos:s,doors:a,marks:G,beat:0,water:o,shown:l,deck:h,player:b,foes:new Map,cx:i,cz:r,flash:new Map,shake:0,hatchGlow:x,arc:v,lamps:y,shine:D,rush:{at:new N,door:-1,power:0,burst:0},room:c,fog:P,here:new Set,seen:new Set,beam:L,hatchAt:_,spare:A,ghosts:new Map,blocking:new Set,fc:w,flow:[],hits:[],knots:[],hatchAfter:null,leak:null,wrecks:[],shortTurns:[],falling:[],prompts:[],plugs:f,box:m},Xh();for(let U=0;U<u;U++)P[U].material.opacity=Wh(U);sn.add(e),xl(),Y.fit=hd(),Rl(!0)}function qh(n){const e=I.d,t=Y,i=1-Math.exp(-n*6);for(let h=0;h<e.w*e.h;h++){if(e.tile[h]===zt)continue;const f=Kt(e,h)?e.water[h]:0;t.shown[h]+=(f-t.shown[h])*i,f>0&&t.deck.wet(h)}const r=t.water;for(let h=0;h<r.taps.length;h++){let f=0,m=0;for(const g of r.taps[h])Kt(e,g)&&(f+=t.shown[g],m++);const _=m?mn(f/m):0;r.pos[h*3+1]=ua+.01+_,r.depthA[h]=m?_:-10,r.wet[h]=m}const s=(h,f)=>r.wet[h]&&r.wet[f]?r.depthA[f]-r.depthA[h]:0;for(let h=r.nu;h<r.taps.length-r.nu;h++)r.flow[h*2]=s(h-1,h+1),r.flow[h*2+1]=s(h-r.nu,h+r.nu);for(const h of["position","aDepth","aFlow"])r.mesh.geometry.attributes[h].needsUpdate=!0;for(const[h,f]of t.doors){const m=e.doorOpen[h]===1;f.material=m?tn.doorOpen:t.ghosts.has(h)?tn.doorGhost:tn.doorShut;const _=m?.12:pn;f.scale.y+=(_-f.scale.y)*i,f.scale.x=f.scale.z=m?.9:.96,f.position.y=f.scale.y/2}t.beat+=n,t.marks.count=0;for(const h of t.doors.keys()){const f=yi(e,h);if(!f||t.fc.on&&h===I.player.i+It(Ut))continue;const m=t.pos(h),_=t.pos(f.from),g=t.pos(f.to),p=Math.sin(t.beat*5+h)*.07;On.position.set(m.x+(g.x-_.x)*p,pn+.02,m.z+(g.z-_.z)*p),On.rotation.y=Math.atan2(_.z-g.z,g.x-_.x),On.scale.setScalar(Math.min(1,.7+.1*f.levels)),On.updateMatrix(),t.marks.setMatrixAt(t.marks.count++,On.matrix)}t.marks.instanceMatrix.needsUpdate=!0;const a=h=>Math.max(0,mn(t.shown[h]));for(const{b:h,m:f}of t.plugs)f.visible=h.sealed>0,f.visible&&(f.position.y=ua+.04+a(h.i));t.box&&(t.box.visible=!I.cache.taken,t.box.position.y=ua+.17+a(I.cache.i)*.85);const o=t.pos(I.player.i);t.player.position.lerp(new N(o.x,0,o.z),i*1.5),bu(t.player,"player",I.player.hp,n);const l=Math.hypot(o.x-t.player.position.x,o.z-t.player.position.z),c=t.player.userData.rig;c.face(Ut),c.base(l>.05?"walk":"idle"),c.wade(a(I.player.i)),c.update(n);const u=new Set;for(const h of I.enemies){u.add(h.id);let f=t.foes.get(h.id);if(!f){f=h.kind==="guard"?Vx():jv();const x=t.pos(h.i);f.position.set(x.x,0,x.z),t.root.add(f),t.foes.set(h.id,f)}const m=t.pos(h.i),_=h.kind==="eel"?Math.max(.1,a(h.i)-.08):0,g=m.x-f.position.x,p=m.z-f.position.z,M=Math.hypot(g,p);if(f.position.lerp(new N(m.x,_,m.z),i*1.5),bu(f,h.id,h.hp,n),f.userData.i=h.i,h.kind==="eel")M>.05&&(f.userData.heading=Math.atan2(g,p)),f.userData.heading!==void 0&&Yv(f,f.userData.heading,i*1.5),$v(f,Kn,Math.min(1,M));else{const x=f.userData.rig;M>.05&&x.face(jh(g,p)),x.base(M>.05?"walk":"idle"),x.wade(a(h.i)),x.backed(M<.05&&e.tile[h.i-e.w]===zt&&!t.ghosts.has(h.i-e.w)),x.dim(h.wet>0&&Math.random()<.5?.55:1),x.update(n)}}const d=[];for(const[h,f]of t.foes){if(u.has(h))continue;t.foes.delete(h),t.flash.delete(h);const m=f.userData.rig,_=M_(I,h);if(m&&_?.why==="shorted out"){f.userData.i=_.i;const g=t.pos(_.i);m.shot("death",!0),m.dim(.8),m.flash(0),m.wade(0),$t.burst(g,"flash",1,.7),$t.burst(g,"spark",26,.7),t.wrecks.push(f),d.push(_)}else m?(m.shot("death",!0),m.flash(0),t.falling.push({m:f,left:.9})):t.root.remove(f)}if(d.length){const h=l_(t.shortTurns,d,g=>eh(e,t.room,t.here,t.seen,I.player.i,g)),f=t.pos(h[0].i);$t.playAll("short",h.slice(0,2).map(g=>({p:t.pos(g.i),y:.75,tag:{i:g.i,id:g.id}})));const m=o_(e,t.room,h[0].i,t.here,t.seen),_=rn.uArcMask.value;_.image.data.set(m.tiles),_.needsUpdate=!0,t.arc.at.set(f.x,.6,f.z),t.arc.room=m.room,t.arc.left=ud,t.arc.i=h[0].i,t.arc.id=h[0].id,At("guard_short"),t.shake=Math.max(t.shake,.1)}t.shortTurns.length=0,t.arc.left=Math.max(0,t.arc.left-n);for(const h of t.wrecks){const f=t.pos(h.userData.i);h.position.lerp(f,i*1.5),h.userData.rig.update(n)}for(const h of t.falling)h.m.userData.rig.update(n),h.left-=n,h.left<=0&&t.root.remove(h.m);t.falling=t.falling.filter(h=>h.left>0),_l.position.set(t.player.position.x,.016,t.player.position.z),Da.position.set(t.player.position.x,.014,t.player.position.z+.5),By(),t.fog.forEach((h,f)=>{h.material.opacity+=(Wh(f)-h.material.opacity)*(1-Math.exp(-n*5)),h.visible=h.material.opacity>.01})}function zy(n,e){n.traverse(t=>{t.isMesh&&t.userData.flash!==!1&&e(t.material)})}function Gy(n){const e=[];for(let t=0;t<en;t++)for(let i=0;i<Mt;i++){const r=1+i*(Bt+1),s=1+t*(dn+1),a=[3,2,4,1].find(o=>n.tile[(s-1)*n.w+r+o]===zt&&n.tile[s*n.w+r+o]!==zt);a&&e.push({wall:(s-1)*n.w+r+a,floor:s*n.w+r+a})}return e}function bu(n,e,t,i){const r=Y,s=r.flash.get(e)||{hp:t,t:0};t<s.hp&&(s.t=.35,r.shake=Math.max(r.shake,e==="player"?.25:.08)),s.hp=t,s.t=Math.max(0,s.t-i),r.flash.set(e,s);const a=s.t/.35;n.userData.rig?n.userData.rig.flash(a):zy(n,o=>{o.userData.base||(o.userData.base=o.emissive.clone()),o.emissive.copy(o.userData.base).lerp(Hy,a)})}const Hy=new De(16777215),jh=(n,e)=>Math.abs(n)>Math.abs(e)?n>0?"e":"w":e>0?"s":"n",It=n=>({n:-I.d.w,s:I.d.w,w:-1,e:1})[n],Vy={swim:6018278,wade:5348347,over:16739424},yo={dry:0,film:0,swim:1,wade:2,over:3},Wy={shorts:16777215,later:11577488,loose:16744560};function $h(n){const e=o=>n.filter(l=>l.what===o),t=[],i=e("loose").length,r=e("shorts").length,s=e("later"),a=Math.max(...s.map(o=>o.in));return i&&t.push({what:"loose",text:i>1?`${i} eels get loose`:"eel gets loose"}),r&&t.push({what:"shorts",text:r>1?`${r} guards short out`:"guard shorts out"}),s.length&&t.push({what:"later",text:r?`${s.length} more within ${a} turns`:s.length>1?`${s.length} guards short within ${a} turns`:`guard shorts in ${a} turns`}),t}const Yh=(n,e)=>$h(n).map(t=>`<span class="${t.what}">${t.text}</span>`).join(e),Xy=new De;function qy(){const n=I.d,e=Y,t=e.fc,i=I.player.i+It(Ut);let r=0;for(const l of t.marks)l.count=0;if(e.flow.length=e.hits.length=e.knots.length=0,e.hatchAfter=e.leak=null,I.status==="playing"&&n.tile[i]===Gt&&!n.doorOpen[i]){const{after:l,idle:c,reach:u,ebb:d,hits:h}=pa(I,i);if(d[I.exit]>=0){const m=Aa(l.d,I.player.i,_=>_===I.exit,_=>n.tile[_]===zt?1/0:jt(l,_)==="over"?26:1);e.hatchAfter={band:jt(l,I.exit),under:m.filter(_=>jt(l,_)==="over").length}}const f=m=>u[m]>=0||d[m]>=0&&yo[jt(l,m)]>=2;for(let m=0;m<u.length;m++){if(!f(m))continue;const _=jt(l,m),g=e.pos(m),p=ua+.03+mn(n.water[m]);if(r++,(_==="over"||yo[_]>yo[jt(c,m)])&&(jn.position.set(g.x,p,g.z),jn.rotation.y=0,jn.updateMatrix(),t.tiles[_].setMatrixAt(t.tiles[_].count++,jn.matrix)),[[0,-1],[1,0],[0,1],[-1,0]].forEach(([x,v],L)=>{const w=m+x+v*n.w;f(w)||(jn.position.set(g.x+x*.48,p,g.z+v*.48),jn.rotation.y=L%2?Math.PI/2:0,jn.updateMatrix(),t.edges.setMatrixAt(t.edges.count,jn.matrix),t.edges.setColorAt(t.edges.count++,Xy.setHex(Vy[_]??4161424)))}),u[m]<1||u[m]>5)continue;const M=yt(n,m).find(x=>u[x]===u[m]-1);e.flow.push({x:g.x,y:p+.02,z:g.z,dx:m%n.w-M%n.w,dz:(m/n.w|0)-(M/n.w|0)})}if(jn.rotation.y=0,r>1){for(const m of h.concat(P_(I,i,h)))e.hits.push({...m,e:I.enemies.find(_=>_.id===m.id)});e.leak=L_(I,i)}}if(t.on=r>1,!t.on){e.flow.length=0;for(const l of t.marks)l.count=0}const s=ii?6:2,a=l=>l.e.i%n.w,o=l=>l.e.i/n.w|0;for(const l of e.hits){const c=e.knots.filter(u=>u.some(d=>Math.abs(a(d)-a(l))<=s&&Math.abs(o(d)-o(l))<=s/2));e.knots=e.knots.filter(u=>!c.includes(u)).concat([[l,...c.flat()]])}t.arrows.count=e.flow.length;for(const l of t.marks)l.instanceMatrix.needsUpdate=!0;t.edges.instanceColor.needsUpdate=!0,t.rings.forEach((l,c)=>{l.visible=c<e.hits.length,l.visible&&l.material.color.setHex(Wy[e.hits[c].what])}),[...ye("tags").children].forEach((l,c)=>{const u=e.knots[c];l.className=u?`on ${$h(u)[0].what}`:"",u&&(l.innerHTML=Yh(u,"<br>"),l.wide=l.offsetWidth,l.high=l.offsetHeight)})}function jy(n){const e=Y,t=e.fc;if(Ma.length=0,!t.on)return;t.edges.material.opacity=.45+.1*Math.sin(n*4),e.flow.forEach((r,s)=>{const a=(n*.9+s*.17)%1,o=(a-.5)*.5;On.position.set(r.x+r.dx*o,r.y,r.z+r.dz*o),On.rotation.y=Math.atan2(-r.dz,r.dx),On.scale.setScalar(.5+.5*Math.sin(Math.PI*a)),On.updateMatrix(),t.arrows.setMatrixAt(s,On.matrix)}),t.arrows.instanceMatrix.needsUpdate=!0,e.hits.forEach((r,s)=>{const a=e.foes.get(r.id),o=t.rings[s];o.position.set(a.position.x,a.position.y+.06,a.position.z),o.scale.setScalar(1+.12*Math.sin(n*6))});const i=ye("tags").children;e.knots.forEach((r,s)=>{Dt.set(0,0,0);for(const u of r)Dt.add(e.foes.get(u.id).position);Dt.divideScalar(r.length).setY(1.5).project(_t);const a=(Dt.x*.5+.5)*innerWidth,o=(.5-Dt.y*.5)*innerHeight,c=a<yn.right+120&&o<yn.bottom+30?yn.bottom+30:o;i[s].style.transform=`translate(${a}px, ${c}px) translate(-50%, -100%)`,Ma.push({left:a-i[s].wide/2,right:a+i[s].wide/2,top:c-i[s].high,bottom:c})})}const ye=n=>document.getElementById(n),Kh={n:"W",s:"S",w:"A",e:"D"};function $y(){const n=I.d,e=Y;e.prompts.length=0,[..."nswe"].forEach((t,i)=>{const r=ye("prompts").children[i],s=I.player.i+It(t),a=n.doorOpen[s],o=I.status==="playing"&&!ii&&n.tile[s]===Gt&&!I.enemies.some(l=>l.i===s);r.className=o?t===Ut?"on faced":"on":"",o&&(r.innerHTML=t===Ut?`<b>E</b> ${a?"shut":"open"}`:`<b>${a?"Shift+":""}${Kh[t]}</b> then <b>E</b>`,e.prompts.push({el:r,door:e.doors.get(s),shift:t==="s"?.3:t==="n"&&a?-.5:0,wide:r.offsetWidth,side:t==="w"?-1:1}))})}const Yt=(n,e,t)=>(Dt.set(n,e,t).project(_t),[(Dt.x*.5+.5)*innerWidth,(.5-Dt.y*.5)*innerHeight]);function Yy(){const n=Y.player.position,[e,t]=Yt(n.x,0,n.z),i=t-Yt(n.x,1.5,n.z)[1];for(const{el:r,door:s,shift:a,wide:o,side:l}of Y.prompts){let[c,u]=Yt(s.position.x,a>0?0:s.scale.y,s.position.z+a);u>t-i*1.5&&u<t&&Math.abs(c-e)<o/2+i*.3&&(c=e+l*(o/2+i*.38)),r.style.transform=`translate(${c}px, ${u}px) translate(-50%, -50%)`}}const fr=n=>`<span class="n">${n}</span>`,Ky=(n,e,t,i="·")=>t.repeat(n)+i.repeat(Math.max(0,e-n)),ya={hp:0,o2:0};function Zy(n,e){const t=ya.hp;return ya.hp=n,`<span class="pips">${Array.from({length:e},(i,r)=>`<b${r<n?"":r<t?' class="off went"':' class="off"'}></b>`).join("")}</span>`}function Jy(n,e){const t=ya.o2;return ya.o2=n,`<span class="gauge${n<=2?" low":""}" style="--from:${t/e*100}%;--to:${n/e*100}%;--of:${e}"><b></b></span> ${fr(`${n}/${e}`)}`}const hr={n:"north",s:"south",w:"west",e:"east"},Zr=n=>(Math.max(Math.floor(n*10/fn),n>0?1:0)/10).toFixed(1),Ua=()=>Math.floor(I.player.maxO2/2);function Qy({band:n,under:e}){const t=`${e} tile${e>1?"s":""} under water on the way`;if(n==="wade")return`waist-deep ${fa} turns after this door`;if(n!=="over")return"";const i=Ua();return e<=i?`over your head, but you can swim it: ${t}`:`still over your head ${fa} turns after this door: ${t}, a full breath covers ${i}`}function eM(){const n=I.d,e=I.player.i,t=[],i=o=>n.tile[e+It(o)]===Gt&&!n.doorOpen[e+It(o)];if(Y.fc.on){t.push(`<span class="hint">door ${hr[Ut]}: the deck shows the water ${fa} turns after you open it</span>`,'<span class="legend"><span class="w-swim">■ shallow</span><span class="w-wade">■ waist-deep</span><span class="w-over">■ over your head</span></span>'),Y.hits.length&&t.push(Yh(Y.hits," · "));const o=Y.hatchAfter&&Qy(Y.hatchAfter);if(o&&t.push(`<span class="hint">the hatch is in that water: <span class="w-${Y.hatchAfter.band}">${o}</span></span>`),Y.leak){const{door:l,shut:c,guards:u,here:d,hatch:h,under:f}=Y.leak,m=[..."nswe"].find(g=>e+It(g)===l),_=u[1]>u[0]?`${u[1]} guard${u[1]>1?"s short":" shorts"} out, not ${u[0]||"none"}`:f[1]<f[0]?`${f[1]||"no"} tile${f[1]===1?"":"s"} on the way to the hatch over your head, not ${f[0]}`:`the hatch stands ${Zr(h[1])}/4, not ${Zr(h[0])}/4`;t.push(c?`<span class="hint">water escapes through the open door ${hr[m]}: shut it first (Shift+${Kh[m]}, then E) and ${_}</span>`:`<span class="hint">the open door ${hr[m]} drains some of it: ${Zr(d[0])}/4 here left open, ${Zr(d[1])}/4 shut</span>`)}}else{const o=[..."nswe"].find(l=>yi(n,e+It(l)));if(o){const{levels:l}=yi(n,e+It(o));t.push(`<span class="hint">door ${hr[o]} holds back ${l} level${l>1?"s":""}: face it to see where the water will go</span>`)}}const r=o=>I.enemies.filter(l=>l.kind==="guard"&&Y.room[l.i]===Y.room[e+2*It(o)]).length,s=[..."nswe"].find(o=>i(o)&&r(o));s&&!Y.hits.some(o=>o.what!=="loose")&&t.push(`<span class="hint">door ${hr[s]}: ${r(s)>1?`${r(s)} guards`:"a guard"} behind it. Guards short out in knee-deep water</span>`);const a=I.deck.params.fork&&!Y.fc.on&&Ra(I);if(a){const o=m=>m.findIndex(_=>n.tile[_]===Gt),l=m=>hr[[..."nswe"].find(_=>m[o(m)]-(m[o(m)-1]??e)===It(_))],[c,u]=l(a.short)===l(a.dry)?["",""]:[a.short,a.dry].map(m=>`, ${l(m)} door`),d=["over","wade","swim"].find(m=>a.wet.some(_=>jt(I,_)===m));t.push(`<span class="hint">short way${c}: ${a.short.length} steps · ${a.wet.length} tile${a.wet.length>1?"s":""} in flooding cabins${d?` · <span class="w-${d}">${Zh[d].split(":")[0]} at worst</span>`:""}</span>`,`<span class="hint">${a.end.length?"way round the breach":"dry way"}${u}: ${a.dry.length} steps${a.guards?`, ${a.guards>1?`${a.guards} guards`:"a guard"} on this branch`:""}</span>`);const h=a.end.length,f=Ua();h&&t.push(`<span class="hint">both ways end in <span class="w-over">${h} tile${h>1?"s":""} over your head</span>: a full breath covers ${f}, ${h>f?"so let it out through a door before you swim":"so get there on full O2"}</span>`)}return t.length?`<div class="hints">${t.map(o=>`<p>${o}</p>`).join("")}</div>`:""}const Zh={dry:"dry",film:"wet floor",swim:"shallow: eels swim here",wade:"waist-deep: every step takes 2 turns",over:"over your head: O2 draining, 2 turns a step"},wu={plate:by,hp:wy,o2:Ey,pump:Ay,dry:Ty,film:yu,swim:yu,wade:Ry,over:Cy};for(const n in wu)ye("hud").style.setProperty(`--${n}`,`url(${wu[n]})`);const ia=n=>`<i style="background-image:var(--${n})"></i>`;function tM(n){const e=[n.waders&&"waders",(tt.suit||Un[tt.diver].suit)&&`mesh suit <span class="${n.suit?"hint":"w-dry"}">${n.suit?"holds one hit":"spent this deck"}</span>`].filter(Boolean),t=tt.foam||Un[tt.diver].foam||n.foam||I.d.breaches.some(i=>i.sealed);return(e.length?`<br><span class="bar">${e.join(" · ")}</span>`:"")+(t?`<br><span class="bar">${nM(n)}</span>`:"")}const nM=n=>My(n.foam,Math.max(0,...I.d.breaches.map(e=>e.sealed)),!!dl(I));function Xi(){Xh(),$t.ambient([...I.d.tile.keys()].filter(t=>I.d.tile[t]!==zt&&Y.seen.has(Y.room[t])).map(t=>({...Y.pos(t),top:mn(I.d.water[t])}))),$y(),qy(),cd();const n=I.player,e=jt(I,n.i);Ov(I.status==="playing"?I.d.water[n.i]/vi:0),ye("hud").innerHTML=`<div class="plate"><span class="head">${bi?`Daily ship ${bh()}`:`Ship #${on}`} · Deck ${fr(`${nt}/${Dn}`)} · turn ${fr(I.turn)}${ii?' · <span class="hint">Ship map, Tab goes back</span>':""}</span><br><span class="bar hp">${ia("hp")}HP${Zy(n.hp,6)} ${fr(`${n.hp}/6`)}</span><br><span class="bar o2">${ia("o2")}O2${Jy(n.o2,n.maxO2)}</span><br><span class="bar pump">${ia("pump")}pumps ${fr(n.pumps)}</span> · ${ia(e)}underfoot <span class="w-${e}">${fr(`${Zr(I.d.water[n.i])}/4`)} ${e==="wade"&&n.waders?"waist-deep: 1 turn a step in waders":Zh[e]}</span>${tM(n)}</div>`+eM(),ye("log").textContent=I.log.slice(-6).join(`
`),Ia()}function Ia(){if(yn=ye("hud").getBoundingClientRect(),bl=ye("keys").getBoundingClientRect(),wl=ye("log").getBoundingClientRect(),Jr=[...ye("hud").querySelectorAll(".plate, .hints")].map(n=>n.getBoundingClientRect()),Jr.length===2){const[n,e]=Jr;Jr.push({left:Math.max(n.left,e.left),right:Math.min(n.right,e.right),top:n.bottom-1,bottom:e.top+1})}Yn=parseFloat(getComputedStyle(ye("exit")).fontSize)}document.fonts?.ready.then(()=>{Y&&Ia()});const Dt=new N,Mo=new N;let Eu=!1,yn=null,Jr=[],bl=null,wl=null,Yn=16;const Ma=[];function iM(){Dt.copy(Y.hatchAt).project(_t),Mo.set(Y.hatchAt.x,_s+.05,Y.hatchAt.z).project(_t);const n=(Mo.x*.5+.5)*innerWidth,e=(.5-Mo.y*.5)*innerHeight,t=Jr.some(m=>n>m.left&&n<m.right&&e>m.top&&e<m.bottom),i=!ii&&I.status==="playing"&&(Math.abs(Dt.x)>.94||Dt.y>.7||Dt.y<-.86||t);if(i!==Eu&&(Eu=i,ye("exit").classList.toggle("on",i)),!i)return;const r=Math.min(.9/Math.abs(Dt.x),.66/Math.abs(Dt.y)),s=(Dt.x*r*.5+.5)*innerWidth,a=(.5-Dt.y*r*.5)*innerHeight,o=Bn!==null&&s>_r.left-30&&a<_r.bottom+30,l=s<yn.right+30&&a<yn.bottom+30,c=o?_r.bottom+30:l?yn.bottom+30:a,u=[...Ma,bl,wl,yn,...Bn!==null?[_r]:[]],d=m=>m-Yn>0&&m+2.4*Yn<innerHeight&&!u.some(_=>s-1.7*Yn<_.right&&s+1.7*Yn>_.left&&m-Yn<_.bottom&&m+2.4*Yn>_.top),h=d(c)?c:u.flatMap(m=>[m.bottom+Yn+4,m.top-2.4*Yn-4]).sort((m,_)=>Math.abs(m-c)-Math.abs(_-c)).find(d)??c;ye("exit").style.transform=`translate(${s}px, ${h}px)`;const f=t?Math.atan2(e-h,n-s):Math.atan2(-Dt.y,Dt.x);ye("exit").firstChild.style.transform=`rotate(${f}rad)`}let qo=!1;const rM=(n,e)=>n.left<e.right&&n.right>e.left&&n.top<e.bottom&&n.bottom>e.top;function sM(){const n=I.cache,e=ye("cache"),t=8;let i=!!n&&!n.taken&&I.status==="playing"&&!Ln&&!ei&&ys<=0&&(ii||Y.seen.has(Y.room[n.i]));if(i){const r=Y.pos(n.i),s=e.offsetWidth/2+t,a=e.offsetHeight,o=Y.player.position,[l,c]=Yt(o.x,0,o.z),u=c-Yt(o.x,1.5,o.z)[1],d=[yn,bl,wl,{left:l-u*.4,right:l+u*.4,top:c-u*1.6,bottom:c}],[h,f]=Yt(r.x,1.1,r.z),m=Yt(r.x,0,r.z+.5)[1]+a+t,_=[f,m].find(g=>{const p={left:h-s,right:h+s,top:g-a-t,bottom:g+t};return p.left>0&&p.right<innerWidth&&p.top>0&&p.bottom<innerHeight&&!d.some(M=>rM(p,M))});i=_!==void 0,i&&(e.style.transform=`translate(${h}px, ${_}px) translate(-50%, -100%)`)}i!==qo&&(qo=i,e.classList.toggle("on",i))}const aM={drowning:"Drowned",guard:"Killed by a guard",eel:"Killed by an eel"},oM={drowning:Go,eel:Go,guard:Hh},Au={won:"From the boat, you watched the Kittiwake's last light go out.",drowning:"The boat waited as long as it could.",guard:"It never checked whether you were crew.",eel:"The eels came out of the lab tanks with the water. One found you."},lM=n=>n.won?Au.won:nt===Dn?"They kept the hatch light on for you.":Au[I.cause],cM=()=>I.status==="dead"||I.status==="escaped"&&nt===Dn;let Ln=!0,Er=!1,Jh=!1;Promise.allSettled([Th,Ih]).then(()=>{Jh=!0,ye("start").disabled=!1,ye("start").textContent="Start"});ye("title").style.setProperty("--art",`url(${zh})`);function Qh(){if(!(!Ln||!Jh||Pn())){Ln=!1,ye("title").classList.remove("on"),id();for(const n of[Go,Hh,Gh])new Image().src=n;At("retry")}}function uM(){const n=E_(I),e=i=>`${i} tile${i>1?"s":""}`,t=[n.hatch?`${e(n.hatch)} from the hatch`:"on the hatch tile"];return I.cause==="guard"&&t.push(n.guards>1?`${n.guards} guards left with ${n.guardHp} HP between them`:`the last guard had ${n.guardHp} HP left`),n.to==="hatch"&&t.push(n.steps?`about ${n.o2Short} more O2 if water levels stay the same`:`${n.o2Short} more O2 would have saved you`),n.to==="air"&&t.push(`with doors and water levels unchanged, air is ${e(n.steps)} away (~${n.o2Short} more O2)`),t.join(" · ")}const ed=n=>`${Mh(n)}${xa?` · board: ${xa}`:""}`;function hM(){Fa();const n=od(),e=ye("result");e.style.setProperty("--art",`url(${n.won?Gh:oM[I.cause]})`),e.innerHTML=`<div class="panel"><h1>${n.won?"You made the lifeboat":`${aM[I.cause]} on deck ${nt}`}</h1><p class="end">${lM(n)}</p>${n.won?"":`<p class="near">${uM()}</p>`}<dl><dt>ship</dt><dd>${bi?`daily ${bh()}`:`#${on}`}</dd><dt>decks escaped</dt><dd>${n.cleared} of ${Dn}</dd><dt>diver</dt><dd>${jo[Na][0]}</dd><dt>turns</dt><dd>${n.turns}</dd><dt>HP left</dt><dd><span class="hp">${Ky(n.hp,6,"■")}</span> ${n.hp}</dd>${tt.bottles+tt.pumps||tt.waders||tt.suit||tt.foam?`<dt>from the lockers</dt><dd>${[[tt.bottles,"bottle"],[tt.pumps,"pump"]].filter(([t])=>t).map(([t,i])=>`${t} ${i}${t>1?"s":""}`).concat(tt.waders?["waders"]:[],tt.suit?["mesh suit"]:[],tt.foam?["sealant foam"]:[]).join(", ")}</dd>`:""}<dt>score</dt><dd id="score">${ed(n)}</dd></dl><button id="again">Same ship again · Enter</button><button id="fresh" class="alt">New random ship · R</button>${bi?"":"<small>T goes back to today's ship</small>"}${nd("Next run · 1–4 swaps the diver")}</div>`,e.classList.add("on"),Er=!0,ye("again").focus()}ye("start").addEventListener("click",n=>{n.isTrusted&&xn(),Qh()});const jo={deckhand:["Deckhand","the ship as it plays"],rigger:["Rigger","plugs a breach every deck"],freediver:["Free diver","swims what others pump"],bosun:["Bosun","walks into the guards"]},td=["never","once","twice","three times"];function nd(n){return`<div class="divers"><b>${n}</b>`+Object.entries(Un).map(([e,t],i)=>{const r=Es+(t.pumps||0),s=[`${r} pump${r===1?"":"s"}`,`O2 ${Ro+(t.air||0)}`].concat(t.suit?["mesh suit"]:[],t.foam?["foam"]:[]).join(" · ");return`<button data-diver="${e}" aria-pressed="${e===tt.diver}"><kbd>${i+1}</kbd> <strong>${jo[e][0]}</strong><span>${s}</span><small>${jo[e][1]}</small></button>`}).join("")+"</div>"}function os(n){if(!(!Un[n]||Pn())){tt.diver=n,Ln&&(Na=n);for(const e of document.querySelectorAll("[data-diver]"))e.setAttribute("aria-pressed",e.dataset.diver===n);if(document.activeElement?.dataset?.diver&&ye(Ln?"start":"again").focus(),Ln){const{pumps:e,o2:t,maxO2:i,suit:r,foam:s}=Ur(on,nt,{hp:an,...tt}).player;Object.assign(I.player,{pumps:e,o2:t,maxO2:i,suit:r,foam:s}),Xi()}ye("pumpsper").textContent=td[Es+(Un[n].pumps||0)],At("open")}}ye("title").addEventListener("click",n=>{const e=n.target.closest("[data-diver]");e&&(n.isTrusted&&xn(),os(e.dataset.diver))});const Tu=n=>Object.keys(Un)[["Digit1","Digit2","Digit3","Digit4"].indexOf(n.replace("Numpad","Digit"))];ye("result").addEventListener("click",n=>{if(Pn())return;const e=n.target.closest("[data-diver]");if(e){n.isTrusted&&xn(),os(e.dataset.diver),ye("again").focus();return}n.target.tagName==="BUTTON"&&(n.isTrusted&&xn(),n.target.id==="again"?Sa(on,bi):$o(),At("retry"))});const dM={airlock:["Airlock","Guards hold the hatch room. Shut yourself in the airlock, flood it, then open up."],crawlway:["Crawlway","Guards at the far end. Whoever opens the tank stands in what comes out."],hold:["Flooded hold","The hatch is deep in the tank. Drain it into the guards' room, then check your air."]},Ru=[["Bridge","All hands, we've hit something. Get up top. Now."],null,["Bridge","Lockdown's stuck. Get the guards knee-deep."],["Galley","Has anyone seen Pell? He was on four."],["Bridge","Boat two's under. We've got one left."],["Engine room","Water's in the generators. You're on emergency lights."],["Bridge","Pell's aboard. We're still missing you."],["Lifeboat","We can see the hatch light from here. Come on."]],fM={"shorted out":"I heard that short all the way up here.",you:"You took on a guard with your bare hands?"};let El=null;const pM=()=>nt===2?["Pell · deck 4",fM[El]||"Can anyone hear me down there?"]:Ru[Math.min(Ru.length,nt)-1];function Al(){const[n,e]=dM[I.deck.finale]||["The duct","One tile wide, a guard coming down it, a flooded tank beside you."],t=o=>o.enemies.some(l=>l.kind==="eel"),i=[t(I)&&![...Array(nt-1)].some((o,l)=>t(Ur(on,l+1)))&&"New: eels from the broken lab tanks. They reach you through ankle-deep water.",I.cache&&`Supplies aboard: ${vl[I.cache.kind]}, off the way to the hatch. Tab shows where.`,I.deck.params.fork&&Ra(I)&&"Two ways up. The shortcut is flooding.",nt===Dn&&"Last deck. The lifeboat is through this hatch."].filter(Boolean),[r,s]=pM(),a=`<span>${r.toUpperCase()}</span> ${s}`;ye("deckcard").innerHTML=`<b>DECK ${nt} OF ${Dn}</b><h2>${n}</h2><p>${e}</p>${i.slice(0,1).map(o=>`<p class="new">${o}</p>`).join("")}<p class="radio">${a}</p>`,ye("deckline").innerHTML=`<b>Deck ${nt}, ${n}.</b> ${e}${i.map(o=>` ${o.startsWith("Supplies")?`<span id="supplies">${o}</span>`:o}`).join("")}<br><i>${a}</i>`,Ln||id()}function id(){/(^|[#&])(acts|wait)=/.test(location.hash)||(ye("deckcard").classList.add("on"),ys=3.2)}function Fa(){ye("deckcard").classList.remove("on"),ys=0}function Sa(n,e){Xo++,mr=gr=0,ye("result").classList.remove("on"),Er=ii=!1,tt={diver:tt.diver,bottles:0,pumps:0,waders:!1,suit:!1,foam:!1},Na=tt.diver,sd(),on=n,bi=e,nt=1,yl=0,El=null,Wo=!1,xa=null,Ml=!1,I=Ur(on,nt,{hp:an,...tt}),Sl(),Xi(),Al(),Tl(),fi=null,ls=0,ye("exit").classList.remove("ping"),As(gy(Vi))}let Na="deckhand",tt={diver:"deckhand",bottles:0,pumps:0,waders:!1,suit:!1,foam:!1},ei=null;function mM(n,e){const t=I.player,i=Ua();if(n==="bottle")return["Spare bottle",`O2 ${t.maxO2} → ${t.maxO2+Uo}`,e.under?`${i} → ${Math.floor((t.maxO2+Uo)/2)} tiles per full breath`:"on every deck from here"];if(n==="pump"){const r=Es+tt.pumps+(Un[tt.diver].pumps||0);return["Extra pump",`pumps ${r} → ${r+1}`,"on every deck from here"]}return n==="waders"?["Waders","waist-deep 2 turns → 1","All decks · no swim bonus"]:n==="suit"?["Mesh suit","blocks the first hit","once a deck · not drowning"]:n==="foam"?["Sealant foam",`plugs a breach ${Co} turns`,e.breaches?"F beside it · once a deck":"no breaches next deck · keep for later"]:["Trauma kit",`HP ${Math.min(an,t.hp+pl)} → ${an}`,"after the +2 patch-up, then spent"]}const gM={dry:"no breaches",slow:"floods slow",steady:"floods steady",fast:"floods fast"},_M={airlock:n=>`an airlock, ${n.hatchGuards} guards holding the hatch room`,crawlway:n=>`a crawlway, ${n.hatchGuards} guards in it and no airlock between you and the tank`,hold:n=>`a flooded hold: ${n.under} tiles to swim to the hatch, a full breath covers ${Ua()}`};function vM(n){const e=n.deck.params.fork&&C_(n);if(!e)return"";const t=a=>`${a} tile${a>1?"s":""}`,i=e.wet.length,r=e.guards?`${e.guards} guard${e.guards>1?"s":""} on this branch`:"no extra guards",s=e.end.length?` · both end in ${t(e.end.length)} over your head`:"";return`<br>Short way: ${i} flooding tiles, ${e.soon===i?"all":e.soon||"none"} over your head after ${ch} waits at the start.<br>Detour: ${e.dry.length-e.short.length} steps longer, ${r}${s}.`}function xM(){if(ka)return ad();Tl(),Fa(),ei=B_(on,nt,I.player.hp,tt);const n=Ur(on,nt+1),e=R_(n),t=[[e.guards,"guard"],[e.eels,"eel"]].filter(([i])=>i).map(([i,r])=>`${i} ${r}${i>1?"s":""}`).join(", ");ye("locker").innerHTML=`<b>DECK ${nt} CLEARED · ${Dn-nt} TO GO</b><h2>Hatch locker</h2><p>Room for one. Deck ${nt+1} has ${t||"nobody aboard"}, ${gM[z_(n)]}.<br>It ends in ${_M[n.deck.finale](e)}.${vM(n)}</p><div>`+ei.map((i,r)=>{const[s,a,o]=mM(i,e);return`<button data-pick="${r}"><kbd>${r+1}</kbd><strong>${s}</strong><span>${a}</span><small>${o}</small></button>`}).join("")+"</div>",ye("locker").classList.add("on")}function rd(n){if(!ei||!ei[n]||Pn())return;const e=G_({hp:I.player.hp,...tt},ei[n]);At(ei[n]==="pump"?"pump":"open"),tt={diver:e.diver,bottles:e.bottles,pumps:e.pumps,waders:e.waders,suit:e.suit,foam:e.foam},sd(),ad(e)}function sd(){ei=null,ye("locker").classList.remove("on")}ye("locker").addEventListener("click",n=>{const e=n.target.closest("button");e&&(n.isTrusted&&xn(),rd(Number(e.dataset.pick)))});function $o(){Sa((on*1103515245+12345)%2147483647,!1)}function ad(n={hp:I.player.hp,...tt}){nt===1&&(El=I.deaths.find(e=>e.kind==="guard")?.why||null),yl+=I.turn,nt++,I=Ur(on,nt,n),Sl(),Xi(),Al(),Tl(),fi=null,As(_y(Vi))}function od(){const n=I.status==="escaped"&&nt===Dn;return{cleared:nt-1+(I.status==="escaped"?1:0),won:n,hp:I.player.hp,turns:yl+I.turn,daily:bi}}function yM(){if(Wo||Ml)return;Wo=!0;const n=od(),e=Xo;Gv(n).then(t=>{!t||e!==Xo||(xa=t.best?"new best":"saved",Er&&(ye("score").textContent=ed(n)))})}function Cn(n){if(I.status!=="playing"||Pn())return!1;const{hp:e,o2:t,i,suit:r}=I.player,s=jt(I,i),a=n.type==="door"?i+It(n.dir):-1,o=new Map(I.enemies.map(A=>[A.id,A.i])),l=a>=0?yi(I.d,a):null,c=I.deaths.length,u=n.type==="seal"?dl(I):null,d=I.cache&&!I.cache.taken;if(!ah(I,n))return!1;const{healed:h,hurt:f}=yy(e,I,d);I.status==="dead"?At("death"):f?At("hit"):I.player.suit<r?At("shut"):I.status==="escaped"?At(nt<Dn?"hatch":"escape"):n.type==="door"?At(I.d.doorOpen[a]?I.rush===da-1?"rush":"open":"shut"):n.type==="pump"||n.type==="seal"?At("pump"):n.type==="wait"?At("wait"):I.player.i!==i&&At(I.d.water[I.player.i]?"wade":"step"),I.status==="playing"&&I.player.suit<r&&di(1,I.player.i,"Suit held"),u&&I.status==="playing"&&di(0,u.i,"Breach plugged"),d&&I.cache.taken&&(ye("deckcard").querySelector(".new")?.textContent.startsWith("Supplies")&&Fa(),ye("supplies")&&(ye("supplies").textContent=`Supplies collected: ${I.cache.kind==="patch"?`+${h} HP`:vl[I.cache.kind]}.`),I.status==="playing"&&!f&&I.player.suit===r&&At("shut"),I.status==="playing"&&di(0,I.cache.i,{pump:"Pump +1",foam:"Foam: F beside a breach",patch:`Patched +${h} HP`}[I.cache.kind]),f&&h&&Y.flash.has("player")&&(Y.flash.get("player").hp=e+h)),d&&!I.cache.taken&&I.player.i===I.cache.i&&i!==I.cache.i&&I.status==="playing"&&di(0,I.cache.i,f?"Kit saved. Step off and back to heal.":"HP full: the kit stays here"),I.status==="playing"&&t>1&&I.player.o2<=1&&At("oxygen"),I.status==="playing"&&s!=="over"&&jt(I,I.player.i)==="over"&&At("submerge");const _=I.d.w,g=I.player.i,p=A=>Math.abs(A.i%_-g%_)+Math.abs((A.i/_|0)-(g/_|0)),M=Math.min(...I.enemies.filter(A=>A.kind==="guard"&&o.get(A.id)!==A.i).map(p));M<1/0&&At("guard_step",Math.min(1,3/M),.12);const x=xy(I,n,a,c,nt),v=MM(x);if(x.rushed&&l&&(fi={door:a,...l}),v==="water"&&l&&di(0,a,"Tank water",l),v==="short"){const A=wi[1].t>0&&wi[1].el.lastChild.textContent==="Suit held";di(A?2:1,x.guard.i,"Shorted out"),fi&&I.player.i===fi.to&&di(0,fi.door,"Way out",{from:fi.to,to:fi.from}),EM()}n.type==="door"&&a===Y.rush.door&&!I.d.doorOpen[a]&&(Y.rush.door=-1),n.type==="door"&&I.rush===da-1?($t.burst(Y.pos(a),"spray",44,.3),$t.play("splash",Y.pos(a),mn(I.d.water[a])),Y.rush.at.copy(Y.pos(a)),Y.rush.door=a,Y.rush.burst=1):I.rush>0&&Y.rush.door>=0&&$t.burst(Y.pos(Y.rush.door),"spray",14,.25),I.player.o2<t&&($t.burst(Y.player.position,"air",7,1.3),$t.play("bubbles",Y.player.position,1.25));const L=Y.player.userData.rig;if(I.status==="dead"?L.shot("death",!0):f?L.shot("hit"):n.type==="door"||n.type==="pump"||n.type==="seal"?L.shot("work"):n.type==="move"&&I.player.i===i&&L.shot("strike"),f||I.player.suit<r)for(const A of I.enemies){const P=Y.foes.get(A.id),b=Math.abs(A.i-I.player.i);if(A.kind!=="guard"||!P||b!==1&&b!==I.d.w)continue;const y=Y.pos(A.i),D=Y.pos(I.player.i);P.userData.rig.face(jh(D.x-y.x,D.z-y.z)),P.userData.rig.shot("strike")}Xi();const w=I.deaths.slice(c).filter(A=>A.why==="shorted out");return w.length&&Y.shortTurns.push(eh(I.d,Y.room,Y.here,Y.seen,I.player.i,w)),I.status==="escaped"&&nt<Dn?mr=.6:I.status!=="playing"&&(yM(),gr=.8),!0}const Cu={KeyW:"n",ArrowUp:"n",KeyS:"s",ArrowDown:"s",KeyA:"w",ArrowLeft:"w",KeyD:"e",ArrowRight:"e"};addEventListener("keydown",n=>{if(Pn())return;if((Ln||Er)&&Tu(n.code)){n.repeat||(n.isTrusted&&xn(),os(Tu(n.code)));return}const e=document.activeElement?.dataset?.diver;if(Ln){if(n.repeat||!["Enter","Space","NumpadEnter"].includes(n.code))return;n.isTrusted&&xn(),e&&e!==tt.diver?os(e):Qh(),n.preventDefault();return}if(!(Er&&n.code==="Tab")){if(ei){const t=["Digit1","Numpad1"].includes(n.code)?0:["Digit2","Numpad2"].includes(n.code)?1:-1;t>=0&&!n.repeat&&(n.isTrusted&&xn(),rd(t));return}if(Cu[n.code]){n.isTrusted&&xn(),Ut=Cu[n.code],(n.shiftKey||!Cn({type:"move",dir:Ut}))&&Xi(),n.preventDefault();return}if(n.code==="Space"&&n.preventDefault(),!n.repeat){if(n.isTrusted&&["KeyE","KeyP","KeyF","Space","KeyR","KeyT","Enter","NumpadEnter"].includes(n.code)&&xn(),n.code==="KeyE")Cn({type:"door",dir:Ut});else if(n.code==="KeyP")Cn({type:"pump"});else if(n.code==="KeyF")Cn({type:"seal"});else if(n.code==="Space")Cn({type:"wait"});else if(n.code==="KeyR")$o(),At("retry");else if(n.code==="KeyT")Sa(Sh(),!0),At("retry");else if(n.code==="Tab"||n.code==="KeyM")ii=!ii,Xi(),n.preventDefault();else if(n.code==="KeyH")ba=!ba,As(Vi.part);else if((n.code==="Enter"||n.code==="NumpadEnter")&&cM()){if(n.preventDefault(),e&&e!==tt.diver)return os(e);document.activeElement?.id==="fresh"?$o():Sa(on,bi),At("retry")}}}});const Vi=my();let Bn=null,ba=!1,_r=null,fi=null,pi=-1,ld=-1;function As(n){n!==null&&n!==Vi.part&&Jn(Vi,n),Vi.part=n,Bn=ba?"all":n,ye("intro").classList.toggle("on",Bn!==null),Bn!==null&&(ye("intro").dataset.part=Bn),cd(),_r=ye("intro").getBoundingClientRect(),Ia()}function cd(){if(pi<0||!Y)return;const n=I.player.i+It(Ut)===pi&&!I.d.doorOpen[pi];ye("intro").dataset.at=n?"door":"away";const e=I.status==="playing"&&Y.room[I.player.i]===ld&&(Bn==="go"&&!n||Bn==="beaten"),t=wi[2],i=Bn==="beaten"?"Way out":"Tank door";e&&!(t.hold&&t.i===pi&&t.el.lastChild.textContent===i)?di(2,pi,i,null,!0):!e&&t.t>0&&(t.hold=!1,t.el.lastChild.textContent==="Tank door"&&I.d.doorOpen[pi]&&(t.t=0,t.el.classList.remove("on")))}function MM(n){const e=vy(Vi,n,ba);return e!==void 0&&As(e),e}const SM=3,wi=[...ye("callouts").children].map(n=>({el:n,i:-1,flow:null,t:0}));function di(n,e,t,i=null,r=!1){if(/(^|[#&])(acts|wait)=/.test(location.hash))return;const s=wi[n];s.i=e,s.flow=i,s.t=SM,s.hold=r,s.el.className=i?"":"short",s.el.lastChild.textContent=t,s.el.offsetWidth,s.el.classList.add("on")}function bM(n){if(!wi.some(c=>c.t>0))return;const e=Y.player.position,[t,i]=Yt(e.x,0,e.z),r=i-Yt(e.x,1.5,e.z)[1],a=[{left:t-r*.4,right:t+r*.4,top:i-r*1.6,bottom:i},...Y.prompts.map(({el:c})=>c.getBoundingClientRect())];Bn!==null&&a.push(ye("intro").getBoundingClientRect()),qo&&a.push(ye("cache").getBoundingClientRect());const o=8,l=Ni.clamp;for(const c of wi){if(c.t<=0)continue;if(!c.hold&&(c.t-=n)<=0||I.status!=="playing"){c.t=0,c.hold=!1,c.el.classList.remove("on");continue}const u=Y.pos(c.i),d=c.el.offsetWidth,h=c.el.offsetHeight;let[f,m]=Yt(u.x,1.3,u.z);if(m>i-r*1.6&&m-h<i&&Math.abs(f-t)<d/2+r*.4){const x=f>=t?1:-1;f=t+x*(d/2+r*.45),m=Math.min(m,i-r*1.1)}const _=d/2;f=l(f,_+o,innerWidth-_-o),m=l(m,h+o,innerHeight-o);const g=a.filter(x=>f+_+o>x.left&&f-_-o<x.right),M=[m,...g.flatMap(x=>[x.top-o,x.bottom+o+h])].sort((x,v)=>Math.abs(x-m)-Math.abs(v-m)).find(x=>x>=h+o&&x<=innerHeight-o&&g.every(v=>x<=v.top-o||x-h>=v.bottom+o));c.el.style.visibility=M===void 0?"hidden":"",M!==void 0&&(c.el.style.transform=`translate(${f}px, ${M}px) translate(-50%, -100%)`,a.push({left:f-_,right:f+_,top:M-h,bottom:M}),c.flow&&(c.el.firstChild.style.transform=`rotate(${wM(c.flow.from,c.flow.to)}rad)`))}}function Tl(){for(const n of wi)n.t=0,n.hold=!1,n.el.classList.remove("on")}function wM(n,e){const t=Y.pos(n),i=Y.pos(e),[r,s]=Yt(t.x,0,t.z),[a,o]=Yt(i.x,0,i.z);return Math.atan2(o-s,a-r)}let ls=0;const ud=.9;function EM(){ls=2,ye("exit").classList.remove("ping"),ye("exit").offsetWidth,ye("exit").classList.add("ping")}const Pu=new r_,Lu=new We;xt.domElement.addEventListener("pointerdown",n=>{n.isTrusted&&!Pn()&&xn()});xt.domElement.addEventListener("click",n=>{if(Pn())return;Lu.set(n.clientX/innerWidth*2-1,-(n.clientY/innerHeight)*2+1),Pu.setFromCamera(Lu,_t);const e=Pu.intersectObjects([...Y.doors.values()])[0];if(!e)return;const t=e.object.userData.door,i=I.d.w,r=I.player.i,s=t===r-i?"n":t===r+i?"s":t===r-1?"w":t===r+1?"e":null;s&&(Ut=s,Cn({type:"door",dir:s}))});const Du=9.6,So=12.5;_t.position.copy(Si);_t.lookAt(0,0,0);let ii=!1;const Qn={focus:new N,dist:0},ut={focus:new N,dist:0};function hd(){const n=I.d,e=n.w/2+.15,t=n.h/2+.15,i=_t.clone(),r=[];for(const m of[-e,e])for(const _ of[-t,t])for(const g of[0,pn])r.push(new N(m,g,_));const s=parseFloat(getComputedStyle(ye("hud")).fontSize)*(1.5*9+2.6)+22,a=.975,o=Math.max(.6,1-2*s/innerHeight),l=-.9,c=new N(0,0,.6),u=new N,d=m=>{i.position.copy(c).addScaledVector(Si,m),i.updateMatrixWorld()},h=()=>{let m=0,_=1/0,g=-1/0;for(const p of r)u.copy(p).project(i),m=Math.max(m,Math.abs(u.x)),_=Math.min(_,u.y),g=Math.max(g,u.y);return{ax:m,lo:_,hi:g}};let f=n.h*1.67;for(let m=0;m<8;m++){let _=2,g=300;for(let x=0;x<26;x++){f=(_+g)/2,d(f);const v=h();v.ax>a||v.hi-v.lo>o-l?_=f:g=f}f=g,d(f);const p=h(),M=(p.hi+p.lo)/2-(o+l)/2;if(Math.abs(M)<.004)break;c.z-=M*f*.45}return{focus:c,dist:f}}const Qr=_t.clone(),bo=new N,Ar=(n,e,t)=>(bo.set(n,e,t).project(Qr),[(bo.x*.5+.5)*innerWidth,(.5-bo.y*.5)*innerHeight]),Uu=(n,e=0)=>t=>{const[i,r]=Ar(n.x,e,n.z),s=Math.min(140,innerWidth*.1);return t?i>s&&i<innerWidth-s&&r<innerHeight*.93&&Ar(n.x,e+1.9,n.z)[1]>innerHeight*.05:i>0&&i<innerWidth&&r>0&&r<innerHeight},AM=n=>n.kind==="eel"?Math.max(.1,mn(I.d.water[n.i])-.08):0,TM=(n,e)=>t=>{const[i,r]=Ar(n.x,1.5,n.z),s=yn&&i<yn.right+120&&r<yn.bottom+30;return t?i-e.wide/2>4&&i+e.wide/2<innerWidth-4&&(s||r-e.high>4)&&r<innerHeight*.93:i+e.wide/2>0&&i-e.wide/2<innerWidth&&(s||r>0)&&r-e.high<innerHeight},RM=n=>e=>{const t=([i,r],s=2)=>i>s&&i<innerWidth-s&&r>s&&r<innerHeight-s;if(!e)return t(Ar(n.x,n.y,n.z),0);for(const i of[-.65,.65])for(const r of[-.4,.4])if(!t(Ar(n.x+n.dx*i-n.dz*r,n.y,n.z+n.dz*i+n.dx*r)))return!1;return!0},Iu=(n,e)=>t=>{const[i,r]=Ar(n.x,e,n.z),s=t?Math.min(80,innerWidth*.06):0;return i>s&&i<innerWidth-s&&r>s&&r<innerHeight-s},ra=new We(NaN,NaN),wo=new N;function Rl(n){if(ii)ut.focus.copy(Y.fit.focus),ut.dist=Y.fit.dist;else{const e=I.d,t=Y,i=t.pos(I.player.i),r=Math.max(1,1.2/_t.aspect),s=Math.tan(Ni.degToRad(_t.fov/2)),a=p=>{const M=p*s*_t.aspect,x=Math.max(0,e.w/2-M*.7),v=Math.max(0,e.h/2-3.2);ut.focus.x=Ni.clamp(ut.focus.x,-x,x),ut.focus.z=Ni.clamp(ut.focus.z,-v,v)},o=p=>{Qr.position.copy(ut.focus).addScaledVector(Si,p),Qr.updateMatrixWorld()};Qr.projectionMatrix.copy(_t.projectionMatrix),Qr.quaternion.copy(_t.quaternion),ut.focus.set(i.x,.5,i.z),a(So*r),o(So*r);const l=I.enemies.map(p=>({at:t.pos(p.i),ok:Uu(t.pos(p.i),AM(p))})),c=I.cache,u=[];c&&!c.taken&&t.seen.has(t.room[c.i])&&u.push({at:t.pos(c.i),ok:Iu(t.pos(c.i),.2)});const d=t.fc.on&&yi(e,I.player.i+It(Ut));if(d&&l.push({at:t.pos(d.from),ok:Iu(t.pos(d.from),mn(e.water[d.from]))}),t.fc.on){for(const M of t.flow)l.push({at:M,ok:RM(M)});const p=ye("tags").children;t.knots.forEach((M,x)=>{const v=new N;for(const L of M)v.add(t.pos(L.e.i));v.divideScalar(M.length),l.push({at:v,ok:TM(v,p[x])})})}const h=l.filter(p=>p.ok(!1)),f=u.filter(p=>p.ok(!1)),m=Uu(i);n&&ra.set(NaN,NaN);const _=(p,M,x,v=null)=>{let L=i.x,w=i.x,A=i.z,P=i.z;for(const{at:b}of p)L=Math.min(L,b.x),w=Math.max(w,b.x),A=Math.min(A,b.z),P=Math.max(P,b.z);for(let b=M;b<=x;b++){if(ut.dist=(Du+(So-Du)*b/4)*r,b===4)return ut.focus.set(i.x,.5,i.z),a(ut.dist),b;const y=ut.dist*s,D=y*_t.aspect*.34,G=y*.3,U=Ni.clamp((L+w)/2-i.x,-D,D),V=Ni.clamp((A+P)/2-i.z,-G,G);for(let Z=0;Z<=4;Z++){ut.focus.set(i.x+U*Z/4,.5,i.z+V*Z/4),a(ut.dist);const K=v?ut.focus.distanceTo(v):0;if(K>1.499&&ut.focus.lerpVectors(v,ut.focus,1.499/K),o(ut.dist),!(Math.hypot(ut.focus.x-i.x-ra.x,ut.focus.z-i.z-ra.y)>1.5)&&m(!0)&&p.every($=>$.ok(!0)))return b}}return-1},g=_(h,0,4);f.length&&g<4&&(wo.copy(ut.focus),_(h.concat(f),g,g,wo)<0&&ut.focus.copy(wo)),ra.set(ut.focus.x-i.x,ut.focus.z-i.z)}n&&(Qn.focus.copy(ut.focus),Qn.dist=ut.dist)}addEventListener("resize",()=>{$t.setHeight(innerHeight*xt.getPixelRatio()),_t.aspect=innerWidth/innerHeight,_t.updateProjectionMatrix(),xt.setSize(innerWidth,innerHeight),Wi.setSize(innerWidth*xt.getPixelRatio(),innerHeight*xt.getPixelRatio()),Y.fit=hd(),Rl(!0),_r=ye("intro").getBoundingClientRect(),Ia();for(const n of ye("tags").children)n.classList.contains("on")&&(n.wide=n.offsetWidth,n.high=n.offsetHeight)});const CM=new i_;let Kn=0,Fu=!1;xt.setAnimationLoop(()=>{const n=Math.min(.1,CM.getDelta());if(document.body.classList.toggle("held",Pn()),Pn()||(mr>0&&(mr=Math.max(0,mr-n),mr===0&&xM()),gr>0&&(gr=Math.max(0,gr-n),gr===0&&hM()),ys>0&&(ys-=n)<=0&&Fa(),ls=Math.max(0,ls-n)),!((Ln||Er)&&Fu)){if(!Pn()){qh(n),$t.update(n),Kn+=n,jy(Kn),rn.uTime.value=Kn,Rl(!1);const e=1-Math.exp(-n*7);Qn.focus.lerp(ut.focus,e),Qn.dist+=(ut.dist-Qn.dist)*e,_t.position.copy(Qn.focus).addScaledVector(Si,Qn.dist),Y.shake>0&&(Y.shake=Math.max(0,Y.shake-n),_t.position.x+=(Math.random()-.5)*Y.shake*.6,_t.position.z+=(Math.random()-.5)*Y.shake*.6),iM(),sM(),Yy(),bM(n);const t=Math.max(1,Qn.dist/(I.d.h*1.671));sn.fog.near=28*t,sn.fog.far=60*t;const r=(.08+.5*(I.d.water[I.player.i]/vi))*(.5+.5*Math.sin(Kn*4));_l.material.color.setScalar(r),Y.arc.power=3*(Y.arc.left/ud)**2,Y.rush.burst=Math.max(0,Y.rush.burst-n);const s=I.rush>0&&Y.rush.door>=0;Y.rush.power+=((s?Y.rush.burst>0?1:.65:0)-Y.rush.power)*(1-Math.exp(-n*(s||Y.rush.door<0?8:1.2))),rn.uRush.value.set(Y.rush.at.x,Y.rush.at.z,Y.rush.power),rn.uArc.value.set(Y.arc.at.x,Y.arc.at.z,Y.arc.power),Y.hatchGlow.power=.8+.25*Math.sin(Kn*2.2)+ls*(.6+.6*Math.sin(Kn*9));const a=rn.uWake.value;let o=0;const l=(d,h)=>{const f=mn(Y.shown[h]);f>.03&&o<xs&&a[o++].set(d.position.x,d.position.z,Math.min(1,f*4))};l(Y.player,I.player.i);for(const d of I.enemies)l(Y.foes.get(d.id),d.i);for(;o<xs;)a[o++].z=0;for(const d of Y.lamps){const h=I.d.water[d.i]/vi,f=.92+.08*Math.sin(Kn*7+d.seed),m=d.red?.72+.28*Math.sin(Kn*1.7+d.seed):f,_=d.red?m*(1-Ni.smoothstep(h,.35,.85)):h>.85?0:h>.35?Math.random()<.3?.15:m*(1-h):m;Y.shine(d,_,mn(Y.shown[d.i])),d.power=_}for(const d of Y.lamps)yr.uLampRgb.value[d.slot].copy(Uy).multiply(d.hue).multiplyScalar(d.power);const c=Y.room[I.player.i];[{at:Da.position,rgb:Ly,reach:2.3,power:1,room:c},{at:Y.player.position,rgb:Dy,reach:5,power:r,room:c},Y.hatchGlow,Y.arc].forEach((d,h)=>{yr.uGlowAt.value[h].set(d.at.x,d.at.y,d.at.z,1/(d.reach*d.reach)),yr.uGlowRgb.value[h].set(d.rgb.r*d.power,d.rgb.g*d.power,d.rgb.b*d.power,d.room)}),[[Y.player.position,.55,1.3,.45],[Y.hatchAt,.1,1,.3]].forEach(([d,h,f,m],_)=>{const[g,p]=Yt(d.x,h,d.z),[M]=Yt(d.x+f,h,d.z);Wi.focus[_].set(g/innerWidth,1-p/innerHeight,(M-g)/innerHeight,m)})}Wi.render(sn,_t),Fu=!0,zv()}});const Ht=new URLSearchParams(location.hash.slice(1));Ht.has("seed")&&(on=Number(Ht.get("seed"))|0,bi=!1);Un[Ht.get("diver")]&&(Na=tt.diver=Ht.get("diver"));nt=Math.min(Dn,Math.max(1,Math.trunc(Number(Ht.get("deck")))||1));I=Ur(on,nt,{hp:an,...tt});Ht.has("hp")&&(I.player.hp=Math.min(an,Math.max(1,Number(Ht.get("hp"))||an)));ye("title").querySelector(".panel p:not(.story)").insertAdjacentHTML("afterend",nd("Choose your diver · 1–4"));ye("pumpsper").textContent=td[Es+(Un[tt.diver].pumps||0)];Sl();Xi();Al();const ka=Ht.has("acts")||Ht.has("wait");Ml=ka||Ht.has("deck")||Ht.has("hp");(!ka&&nt===1||Ht.has("intro"))&&As("go");ka&&(Ln=!1,ye("title").classList.remove("on"));for(let n=Number(Ht.get("wait")||0);n>0;n--)Cn({type:"wait"});for(const n of(Ht.get("acts")||"").split(",").filter(Boolean))"nsew".includes(n)?(Ut=n,Cn({type:"move",dir:n})):n[0]==="D"?Cn({type:"door",dir:n[1]}):n==="p"?Cn({type:"pump"}):n==="."&&Cn({type:"wait"});if(Ht.has("wait")||Ht.has("acts"))for(let n=0;n<200;n++)qh(.1);const $n=n=>{const[e,t]=Yt(n.x,n.y,n.z);return{x:e,y:t}};window.__bulkhead={get game(){return{...Ta(I),log:[...I.log],deaths:I.deaths.map(n=>({...n}))}},get programs(){return xt.info.programs.length},get tier(){return Wi.tier},get audio(){return Bv()},get falls(){return{arc:Y.arc.left,lit:Y.arc.i,litId:Y.arc.id,litRoom:Y.arc.room,cards:$t.showing("short"),sparks:$t.live(),here:[...Y.here],seen:[...Y.seen],wrecks:Y.wrecks.map(n=>n.userData.i),falling:Y.falling.length}},get labels(){return wi.filter(n=>n.t>0).map(n=>({text:n.el.lastChild.textContent,i:n.i}))},get startDoor(){return pi},get rush(){return{door:Y.rush.door,power:Y.rush.power}},get spot(){return $n(Y.player.position)},get hatch(){return $n(Y.hatchAt)},get lamps(){return Y.lamps.map(n=>$n(n.light.clone().setY(0)))},get forecast(){return{on:Y.fc.on,arrows:Y.flow.map($n),rings:Y.hits.map(n=>$n(Y.foes.get(n.id).position)),tags:Ma.map(n=>({...n})),dist:Qn.dist,runs:Y.flow.map(n=>[-.65,.65].flatMap(e=>[-.4,.4].map(t=>$n({x:n.x+n.dx*e-n.dz*t,y:n.y,z:n.z+n.dz*e+n.dx*t})))),foes:[...Y.foes.values()].filter(n=>n.visible).map(n=>$n(n.position)),tank:(()=>{const n=Y.fc.on&&yi(I.d,I.player.i+It(Ut));return n?$n({...Y.pos(n.from),y:mn(I.d.water[n.from])}):null})(),box:Y.box&&Y.box.visible&&Y.seen.has(Y.room[I.cache.i])?$n(Y.box.position):null}}};requestAnimationFrame(()=>{globalThis.requestIdleCallback?requestIdleCallback(zo,{timeout:500}):setTimeout(zo,0)});
