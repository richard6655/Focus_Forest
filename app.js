var Rl="170";var tf=0,Mc=1,ef=2;var _h=1,nf=2,Nn=3,ai=0,He=1,_e=2,si=0,as=1,Hs=2,wc=3,bc=4,sf=5,Ri=100,rf=101,af=102,of=103,lf=104,cf=200,hf=201,uf=202,ff=203,fo=204,po=205,df=206,pf=207,mf=208,gf=209,vf=210,xf=211,yf=212,_f=213,Mf=214,mo=0,go=1,vo=2,hs=3,xo=4,yo=5,_o=6,Mo=7,Mh=0,wf=1,bf=2,ri=0,Sf=1,Ef=2,Tf=3,Af=4,Rf=5,Cf=6,Pf=7;var wh=300,us=301,fs=302,wo=303,bo=304,ta=306,So=1e3,Ii=1001,Eo=1002,Ae=1003,If=1004;var ur=1005;var Ve=1006,Fa=1007;var Li=1008;var kn=1009,bh=1010,Sh=1011,Gs=1012,Cl=1013,cn=1014,Fn=1015,zi=1016,Pl=1017,Il=1018,ds=1020,Eh=35902,Th=1021,Ah=1022,vn=1023,Rh=1024,Ch=1025,os=1026,ps=1027,Ph=1028,Ll=1029,Ih=1030,Dl=1031;var Nl=1033,Dr=33776,Nr=33777,Ur=33778,Fr=33779,To=35840,Ao=35841,Ro=35842,Co=35843,Po=36196,Io=37492,Lo=37496,Do=37808,No=37809,Uo=37810,Fo=37811,zo=37812,Oo=37813,ko=37814,Bo=37815,Vo=37816,Ho=37817,Go=37818,Wo=37819,Xo=37820,qo=37821,zr=36492,Yo=36494,Ko=36495,Lh=36283,$o=36284,Zo=36285,Jo=36286;var Or=2300,jo=2301,za=2302,Sc=2400,Ec=2401,Tc=2402;var Lf=3200,Df=3201;var Nf=0,Uf=1,ni="",ln="srgb",hi="srgb-linear",ea="linear",ue="srgb";var Xi=7680;var Ac=519,Ff=512,zf=513,Of=514,Dh=515,kf=516,Bf=517,Vf=518,Hf=519,Rc=35044,ui=35048;var Cc="300 es",zn=2e3,kr=2001,oi=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},ke=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Oa=Math.PI/180,Qo=180/Math.PI;function Ys(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(ke[i&255]+ke[i>>8&255]+ke[i>>16&255]+ke[i>>24&255]+"-"+ke[t&255]+ke[t>>8&255]+"-"+ke[t>>16&15|64]+ke[t>>24&255]+"-"+ke[e&63|128]+ke[e>>8&255]+"-"+ke[e>>16&255]+ke[e>>24&255]+ke[n&255]+ke[n>>8&255]+ke[n>>16&255]+ke[n>>24&255]).toLowerCase()}function $e(i,t,e){return Math.max(t,Math.min(e,i))}function Gf(i,t){return(i%t+t)%t}function ka(i,t,e){return(1-e)*i+e*t}function Ns(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Ke(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Qt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},qt=class i{constructor(t,e,n,s,r,a,o,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],u=n[7],d=n[2],f=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],_=s[4],y=s[7],P=s[2],S=s[5],T=s[8];return r[0]=a*v+o*x+l*P,r[3]=a*m+o*_+l*S,r[6]=a*p+o*y+l*T,r[1]=h*v+c*x+u*P,r[4]=h*m+c*_+u*S,r[7]=h*p+c*y+u*T,r[2]=d*v+f*x+g*P,r[5]=d*m+f*_+g*S,r[8]=d*p+f*y+g*T,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,d=o*l-c*r,f=h*r-a*l,g=e*u+n*d+s*f;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*h-c*n)*v,t[2]=(o*n-s*a)*v,t[3]=d*v,t[4]=(c*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=f*v,t[7]=(n*l-h*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ba.makeScale(t,e)),this}rotate(t){return this.premultiply(Ba.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ba.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ba=new qt;function Nh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Br(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Wf(){let i=Br("canvas");return i.style.display="block",i}var Pc={};function ks(i){i in Pc||(Pc[i]=!0,console.warn(i))}function Xf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function qf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Yf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ne={enabled:!0,workingColorSpace:hi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ue&&(i.r=On(i.r),i.g=On(i.g),i.b=On(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ue&&(i.r=ls(i.r),i.g=ls(i.g),i.b=ls(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===ni?ea:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function On(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function ls(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Ic=[.64,.33,.3,.6,.15,.06],Lc=[.2126,.7152,.0722],Dc=[.3127,.329],Nc=new qt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Uc=new qt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ne.define({[hi]:{primaries:Ic,whitePoint:Dc,transfer:ea,toXYZ:Nc,fromXYZ:Uc,luminanceCoefficients:Lc,workingColorSpaceConfig:{unpackColorSpace:ln},outputColorSpaceConfig:{drawingBufferColorSpace:ln}},[ln]:{primaries:Ic,whitePoint:Dc,transfer:ue,toXYZ:Nc,fromXYZ:Uc,luminanceCoefficients:Lc,outputColorSpaceConfig:{drawingBufferColorSpace:ln}}});var qi,tl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{qi===void 0&&(qi=Br("canvas")),qi.width=t.width,qi.height=t.height;let n=qi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=qi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Br("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=On(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(On(e[n]/255)*255):e[n]=On(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Kf=0,Vr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Kf++}),this.uuid=Ys(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Va(s[a].image)):r.push(Va(s[a]))}else r=Va(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Va(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?tl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var $f=0,nn=class i extends oi{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ii,s=Ii,r=Ve,a=Li,o=vn,l=kn,h=i.DEFAULT_ANISOTROPY,c=ni){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Ys(),this.name="",this.source=new Vr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Qt(0,0),this.repeat=new Qt(1,1),this.center=new Qt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new qt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==wh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case So:t.x=t.x-Math.floor(t.x);break;case Ii:t.x=t.x<0?0:1;break;case Eo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case So:t.y=t.y-Math.floor(t.y);break;case Ii:t.y=t.y<0?0:1;break;case Eo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};nn.DEFAULT_IMAGE=null;nn.DEFAULT_MAPPING=wh;nn.DEFAULT_ANISOTROPY=1;var be=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],u=l[8],d=l[1],f=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(c-d)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+d)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(h+f+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,y=(f+1)/2,P=(p+1)/2,S=(c+d)/4,T=(u+v)/4,R=(g+m)/4;return _>y&&_>P?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=T/n):y>P?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=R/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=T/r,s=R/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(d-c)*(d-c));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(d-c)/x,this.w=Math.acos((h+f+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},el=class extends oi{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new be(0,0,t,e),this.scissorTest=!1,this.viewport=new be(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ve,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new nn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Vr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ue=class extends el{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Hr=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var nl=class extends nn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ae,this.minFilter=Ae,this.wrapR=Ii,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var bn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3],d=r[a+0],f=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=d,t[e+1]=f,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==d||h!==f||c!==g){let m=1-o,p=l*d+h*f+c*g+u*v,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let P=Math.sqrt(_),S=Math.atan2(P,p*x);m=Math.sin(m*S)/P,o=Math.sin(o*S)/P}let y=o*x;if(l=l*m+d*y,h=h*m+f*y,c=c*m+g*y,u=u*m+v*y,m===1-o){let P=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=P,h*=P,c*=P,u*=P}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=r[a],d=r[a+1],f=r[a+2],g=r[a+3];return t[e]=o*g+c*u+l*f-h*d,t[e+1]=l*g+c*d+h*u-o*f,t[e+2]=h*g+c*f+o*d-l*u,t[e+3]=c*g-o*u-l*d-h*f,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),u=o(r/2),d=l(n/2),f=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"YXZ":this._x=d*c*u+h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"ZXY":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u-d*f*g;break;case"ZYX":this._x=d*c*u-h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u+d*f*g;break;case"YZX":this._x=d*c*u+h*f*g,this._y=h*f*u+d*c*g,this._z=h*c*g-d*f*u,this._w=h*c*u-d*f*g;break;case"XZY":this._x=d*c*u-h*f*g,this._y=h*f*u-d*c*g,this._z=h*c*g+d*f*u,this._w=h*c*u+d*f*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],d=n+o+u;if(d>0){let f=.5/Math.sqrt(d+1);this._w=.25/f,this._x=(c-l)*f,this._y=(r-h)*f,this._z=(a-s)*f}else if(n>o&&n>u){let f=2*Math.sqrt(1+n-o-u);this._w=(c-l)/f,this._x=.25*f,this._y=(s+a)/f,this._z=(r+h)/f}else if(o>u){let f=2*Math.sqrt(1+o-n-u);this._w=(r-h)/f,this._x=(s+a)/f,this._y=.25*f,this._z=(l+c)/f}else{let f=2*Math.sqrt(1+u-n-o);this._w=(a-s)/f,this._x=(r+h)/f,this._y=(l+c)/f,this._z=.25*f}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs($e(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let f=1-e;return this._w=f*a+e*this._w,this._x=f*n+e*this._x,this._y=f*s+e*this._y,this._z=f*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-e)*c)/h,d=Math.sin(e*c)/h;return this._w=a*u+this._w*d,this._x=n*u+this._x*d,this._y=s*u+this._y*d,this._z=r*u+this._z*d,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Fc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Fc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*h+a*u-o*c,this.y=n+l*c+o*h-r*u,this.z=s+l*u+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return Ha.copy(this).projectOnVector(t),this.sub(Ha)}reflect(t){return this.sub(Ha.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos($e(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},Ha=new D,Fc=new bn,Di=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(pn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(pn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=pn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,pn):pn.fromBufferAttribute(r,a),pn.applyMatrix4(t.matrixWorld),this.expandByPoint(pn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),fr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),fr.copy(n.boundingBox)),fr.applyMatrix4(t.matrixWorld),this.union(fr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,pn),pn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(Us),dr.subVectors(this.max,Us),Yi.subVectors(t.a,Us),Ki.subVectors(t.b,Us),$i.subVectors(t.c,Us),Zn.subVectors(Ki,Yi),Jn.subVectors($i,Ki),Mi.subVectors(Yi,$i);let e=[0,-Zn.z,Zn.y,0,-Jn.z,Jn.y,0,-Mi.z,Mi.y,Zn.z,0,-Zn.x,Jn.z,0,-Jn.x,Mi.z,0,-Mi.x,-Zn.y,Zn.x,0,-Jn.y,Jn.x,0,-Mi.y,Mi.x,0];return!Ga(e,Yi,Ki,$i,dr)||(e=[1,0,0,0,1,0,0,0,1],!Ga(e,Yi,Ki,$i,dr))?!1:(pr.crossVectors(Zn,Jn),e=[pr.x,pr.y,pr.z],Ga(e,Yi,Ki,$i,dr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,pn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(pn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Cn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Cn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Cn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Cn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Cn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Cn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Cn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Cn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Cn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Cn=[new D,new D,new D,new D,new D,new D,new D,new D],pn=new D,fr=new Di,Yi=new D,Ki=new D,$i=new D,Zn=new D,Jn=new D,Mi=new D,Us=new D,dr=new D,pr=new D,wi=new D;function Ga(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){wi.fromArray(i,r);let o=s.x*Math.abs(wi.x)+s.y*Math.abs(wi.y)+s.z*Math.abs(wi.z),l=t.dot(wi),h=e.dot(wi),c=n.dot(wi);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Zf=new Di,Fs=new D,Wa=new D,Ws=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Zf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Fs.subVectors(t,this.center);let e=Fs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Fs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Wa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Fs.copy(t.center).add(Wa)),this.expandByPoint(Fs.copy(t.center).sub(Wa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},Pn=new D,Xa=new D,mr=new D,jn=new D,qa=new D,gr=new D,Ya=new D,il=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,Pn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=Pn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(Pn.copy(this.origin).addScaledVector(this.direction,e),Pn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Xa.copy(t).add(e).multiplyScalar(.5),mr.copy(e).sub(t).normalize(),jn.copy(this.origin).sub(Xa);let r=t.distanceTo(e)*.5,a=-this.direction.dot(mr),o=jn.dot(this.direction),l=-jn.dot(mr),h=jn.lengthSq(),c=Math.abs(1-a*a),u,d,f,g;if(c>0)if(u=a*l-o,d=a*o-l,g=r*c,u>=0)if(d>=-g)if(d<=g){let v=1/c;u*=v,d*=v,f=u*(u+a*d+2*o)+d*(a*u+d+2*l)+h}else d=r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;else d=-r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;else d<=-g?(u=Math.max(0,-(-a*r+o)),d=u>0?-r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h):d<=g?(u=0,d=Math.min(Math.max(-r,-l),r),f=d*(d+2*l)+h):(u=Math.max(0,-(a*r+o)),d=u>0?r:Math.min(Math.max(-r,-l),r),f=-u*u+d*(d+2*l)+h);else d=a>0?-r:r,u=Math.max(0,-(a*d+o)),f=-u*u+d*(d+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Xa).addScaledVector(mr,d),f}intersectSphere(t,e){Pn.subVectors(t.center,this.origin);let n=Pn.dot(this.direction),s=Pn.dot(Pn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,d=this.origin;return h>=0?(n=(t.min.x-d.x)*h,s=(t.max.x-d.x)*h):(n=(t.max.x-d.x)*h,s=(t.min.x-d.x)*h),c>=0?(r=(t.min.y-d.y)*c,a=(t.max.y-d.y)*c):(r=(t.max.y-d.y)*c,a=(t.min.y-d.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-d.z)*u,l=(t.max.z-d.z)*u):(o=(t.max.z-d.z)*u,l=(t.min.z-d.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,Pn)!==null}intersectTriangle(t,e,n,s,r){qa.subVectors(e,t),gr.subVectors(n,t),Ya.crossVectors(qa,gr);let a=this.direction.dot(Ya),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;jn.subVectors(this.origin,t);let l=o*this.direction.dot(gr.crossVectors(jn,gr));if(l<0)return null;let h=o*this.direction.dot(qa.cross(jn));if(h<0||l+h>a)return null;let c=-o*jn.dot(Ya);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ie=class i{constructor(t,e,n,s,r,a,o,l,h,c,u,d,f,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,u,d,f,g,v,m)}set(t,e,n,s,r,a,o,l,h,c,u,d,f,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=h,p[6]=c,p[10]=u,p[14]=d,p[3]=f,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Zi.setFromMatrixColumn(t,0).length(),r=1/Zi.setFromMatrixColumn(t,1).length(),a=1/Zi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let d=a*c,f=a*u,g=o*c,v=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=f+g*h,e[5]=d-v*h,e[9]=-o*l,e[2]=v-d*h,e[6]=g+f*h,e[10]=a*l}else if(t.order==="YXZ"){let d=l*c,f=l*u,g=h*c,v=h*u;e[0]=d+v*o,e[4]=g*o-f,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=f*o-g,e[6]=v+d*o,e[10]=a*l}else if(t.order==="ZXY"){let d=l*c,f=l*u,g=h*c,v=h*u;e[0]=d-v*o,e[4]=-a*u,e[8]=g+f*o,e[1]=f+g*o,e[5]=a*c,e[9]=v-d*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let d=a*c,f=a*u,g=o*c,v=o*u;e[0]=l*c,e[4]=g*h-f,e[8]=d*h+v,e[1]=l*u,e[5]=v*h+d,e[9]=f*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let d=a*l,f=a*h,g=o*l,v=o*h;e[0]=l*c,e[4]=v-d*u,e[8]=g*u+f,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=f*u+g,e[10]=d-v*u}else if(t.order==="XZY"){let d=a*l,f=a*h,g=o*l,v=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=d*u+v,e[5]=a*c,e[9]=f*u-g,e[2]=g*u-f,e[6]=o*c,e[10]=v*u+d}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Jf,t,jf)}lookAt(t,e,n){let s=this.elements;return tn.subVectors(t,e),tn.lengthSq()===0&&(tn.z=1),tn.normalize(),Qn.crossVectors(n,tn),Qn.lengthSq()===0&&(Math.abs(n.z)===1?tn.x+=1e-4:tn.z+=1e-4,tn.normalize(),Qn.crossVectors(n,tn)),Qn.normalize(),vr.crossVectors(tn,Qn),s[0]=Qn.x,s[4]=vr.x,s[8]=tn.x,s[1]=Qn.y,s[5]=vr.y,s[9]=tn.y,s[2]=Qn.z,s[6]=vr.z,s[10]=tn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],u=n[5],d=n[9],f=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],_=n[7],y=n[11],P=n[15],S=s[0],T=s[4],R=s[8],b=s[12],M=s[1],C=s[5],I=s[9],F=s[13],k=s[2],V=s[6],N=s[10],q=s[14],H=s[3],Q=s[7],it=s[11],lt=s[15];return r[0]=a*S+o*M+l*k+h*H,r[4]=a*T+o*C+l*V+h*Q,r[8]=a*R+o*I+l*N+h*it,r[12]=a*b+o*F+l*q+h*lt,r[1]=c*S+u*M+d*k+f*H,r[5]=c*T+u*C+d*V+f*Q,r[9]=c*R+u*I+d*N+f*it,r[13]=c*b+u*F+d*q+f*lt,r[2]=g*S+v*M+m*k+p*H,r[6]=g*T+v*C+m*V+p*Q,r[10]=g*R+v*I+m*N+p*it,r[14]=g*b+v*F+m*q+p*lt,r[3]=x*S+_*M+y*k+P*H,r[7]=x*T+_*C+y*V+P*Q,r[11]=x*R+_*I+y*N+P*it,r[15]=x*b+_*F+y*q+P*lt,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],d=t[10],f=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*h*u-r*o*d+n*h*d+s*o*f-n*l*f)+v*(+e*l*f-e*h*d+r*a*d-s*a*f+s*h*c-r*l*c)+m*(+e*h*u-e*o*f-r*a*u+n*a*f+r*o*c-n*h*c)+p*(-s*o*c-e*l*u+e*o*d+s*a*u-n*a*d+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],d=t[10],f=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=u*m*h-v*d*h+v*l*f-o*m*f-u*l*p+o*d*p,_=g*d*h-c*m*h-g*l*f+a*m*f+c*l*p-a*d*p,y=c*v*h-g*u*h+g*o*f-a*v*f-c*o*p+a*u*p,P=g*u*l-c*v*l-g*o*d+a*v*d+c*o*m-a*u*m,S=e*x+n*_+s*y+r*P;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let T=1/S;return t[0]=x*T,t[1]=(v*d*r-u*m*r-v*s*f+n*m*f+u*s*p-n*d*p)*T,t[2]=(o*m*r-v*l*r+v*s*h-n*m*h-o*s*p+n*l*p)*T,t[3]=(u*l*r-o*d*r-u*s*h+n*d*h+o*s*f-n*l*f)*T,t[4]=_*T,t[5]=(c*m*r-g*d*r+g*s*f-e*m*f-c*s*p+e*d*p)*T,t[6]=(g*l*r-a*m*r-g*s*h+e*m*h+a*s*p-e*l*p)*T,t[7]=(a*d*r-c*l*r+c*s*h-e*d*h-a*s*f+e*l*f)*T,t[8]=y*T,t[9]=(g*u*r-c*v*r-g*n*f+e*v*f+c*n*p-e*u*p)*T,t[10]=(a*v*r-g*o*r+g*n*h-e*v*h-a*n*p+e*o*p)*T,t[11]=(c*o*r-a*u*r-c*n*h+e*u*h+a*n*f-e*o*f)*T,t[12]=P*T,t[13]=(c*v*s-g*u*s+g*n*d-e*v*d-c*n*m+e*u*m)*T,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*T,t[15]=(a*u*s-c*o*s+c*n*l-e*u*l-a*n*d+e*o*d)*T,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,u=o+o,d=r*h,f=r*c,g=r*u,v=a*c,m=a*u,p=o*u,x=l*h,_=l*c,y=l*u,P=n.x,S=n.y,T=n.z;return s[0]=(1-(v+p))*P,s[1]=(f+y)*P,s[2]=(g-_)*P,s[3]=0,s[4]=(f-y)*S,s[5]=(1-(d+p))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(g+_)*T,s[9]=(m-x)*T,s[10]=(1-(d+v))*T,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Zi.set(s[0],s[1],s[2]).length(),a=Zi.set(s[4],s[5],s[6]).length(),o=Zi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],mn.copy(this);let h=1/r,c=1/a,u=1/o;return mn.elements[0]*=h,mn.elements[1]*=h,mn.elements[2]*=h,mn.elements[4]*=c,mn.elements[5]*=c,mn.elements[6]*=c,mn.elements[8]*=u,mn.elements[9]*=u,mn.elements[10]*=u,e.setFromRotationMatrix(mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=zn){let l=this.elements,h=2*r/(e-t),c=2*r/(n-s),u=(e+t)/(e-t),d=(n+s)/(n-s),f,g;if(o===zn)f=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===kr)f=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=d,l[13]=0,l[2]=0,l[6]=0,l[10]=f,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=zn){let l=this.elements,h=1/(e-t),c=1/(n-s),u=1/(a-r),d=(e+t)*h,f=(n+s)*c,g,v;if(o===zn)g=(a+r)*u,v=-2*u;else if(o===kr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-d,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-f,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Zi=new D,mn=new ie,Jf=new D(0,0,0),jf=new D(1,1,1),Qn=new D,vr=new D,tn=new D,zc=new ie,Oc=new bn,Bn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],u=s[2],d=s[6],f=s[10];switch(e){case"XYZ":this._y=Math.asin($e(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,f),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(d,h),this._z=0);break;case"YXZ":this._x=Math.asin(-$e(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,f),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin($e(d,-1,1)),Math.abs(d)<.9999999?(this._y=Math.atan2(-u,f),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-$e(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(d,f),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin($e(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,f));break;case"XZY":this._z=Math.asin(-$e(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(d,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,f),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return zc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(zc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Oc.setFromEuler(this),this.setFromQuaternion(Oc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Bn.DEFAULT_ORDER="XYZ";var Gr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Qf=0,kc=new D,Ji=new bn,In=new ie,xr=new D,zs=new D,td=new D,ed=new bn,Bc=new D(1,0,0),Vc=new D(0,1,0),Hc=new D(0,0,1),Gc={type:"added"},nd={type:"removed"},ji={type:"childadded",child:null},Ka={type:"childremoved",child:null},xn=class i extends oi{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Qf++}),this.uuid=Ys(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Bn,n=new bn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ie},normalMatrix:{value:new qt}}),this.matrix=new ie,this.matrixWorld=new ie,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Gr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.multiply(Ji),this}rotateOnWorldAxis(t,e){return Ji.setFromAxisAngle(t,e),this.quaternion.premultiply(Ji),this}rotateX(t){return this.rotateOnAxis(Bc,t)}rotateY(t){return this.rotateOnAxis(Vc,t)}rotateZ(t){return this.rotateOnAxis(Hc,t)}translateOnAxis(t,e){return kc.copy(t).applyQuaternion(this.quaternion),this.position.add(kc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Bc,t)}translateY(t){return this.translateOnAxis(Vc,t)}translateZ(t){return this.translateOnAxis(Hc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(In.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?xr.copy(t):xr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),zs.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?In.lookAt(zs,xr,this.up):In.lookAt(xr,zs,this.up),this.quaternion.setFromRotationMatrix(In),s&&(In.extractRotation(s.matrixWorld),Ji.setFromRotationMatrix(In),this.quaternion.premultiply(Ji.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Gc),ji.child=t,this.dispatchEvent(ji),ji.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(nd),Ka.child=t,this.dispatchEvent(Ka),Ka.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),In.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),In.multiply(t.parent.matrixWorld)),t.applyMatrix4(In),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Gc),ji.child=t,this.dispatchEvent(ji),ji.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,t,td),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(zs,ed,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),d=a(t.skeletons),f=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),d.length>0&&(n.skeletons=d),f.length>0&&(n.animations=f),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};xn.DEFAULT_UP=new D(0,1,0);xn.DEFAULT_MATRIX_AUTO_UPDATE=!0;xn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var gn=new D,Ln=new D,$a=new D,Dn=new D,Qi=new D,ts=new D,Wc=new D,Za=new D,Ja=new D,ja=new D,Qa=new be,to=new be,eo=new be,Ci=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),gn.subVectors(t,e),s.cross(gn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){gn.subVectors(s,e),Ln.subVectors(n,e),$a.subVectors(t,e);let a=gn.dot(gn),o=gn.dot(Ln),l=gn.dot($a),h=Ln.dot(Ln),c=Ln.dot($a),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let d=1/u,f=(h*l-o*c)*d,g=(a*c-o*l)*d;return r.set(1-f-g,g,f)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Dn)===null?!1:Dn.x>=0&&Dn.y>=0&&Dn.x+Dn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Dn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Dn.x),l.addScaledVector(a,Dn.y),l.addScaledVector(o,Dn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Qa.setScalar(0),to.setScalar(0),eo.setScalar(0),Qa.fromBufferAttribute(t,e),to.fromBufferAttribute(t,n),eo.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Qa,r.x),a.addScaledVector(to,r.y),a.addScaledVector(eo,r.z),a}static isFrontFacing(t,e,n,s){return gn.subVectors(n,e),Ln.subVectors(t,e),gn.cross(Ln).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return gn.subVectors(this.c,this.b),Ln.subVectors(this.a,this.b),gn.cross(Ln).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Qi.subVectors(s,n),ts.subVectors(r,n),Za.subVectors(t,n);let l=Qi.dot(Za),h=ts.dot(Za);if(l<=0&&h<=0)return e.copy(n);Ja.subVectors(t,s);let c=Qi.dot(Ja),u=ts.dot(Ja);if(c>=0&&u<=c)return e.copy(s);let d=l*u-c*h;if(d<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(Qi,a);ja.subVectors(t,r);let f=Qi.dot(ja),g=ts.dot(ja);if(g>=0&&f<=g)return e.copy(r);let v=f*h-l*g;if(v<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(n).addScaledVector(ts,o);let m=c*g-f*u;if(m<=0&&u-c>=0&&f-g>=0)return Wc.subVectors(r,s),o=(u-c)/(u-c+(f-g)),e.copy(s).addScaledVector(Wc,o);let p=1/(m+v+d);return a=v*p,o=d*p,e.copy(n).addScaledVector(Qi,a).addScaledVector(ts,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Uh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ti={h:0,s:0,l:0},yr={h:0,s:0,l:0};function no(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=ln){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ne.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ne.workingColorSpace){return this.r=t,this.g=e,this.b=n,ne.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ne.workingColorSpace){if(t=Gf(t,1),e=$e(e,0,1),n=$e(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=no(a,r,t+1/3),this.g=no(a,r,t),this.b=no(a,r,t-1/3)}return ne.toWorkingColorSpace(this,s),this}setStyle(t,e=ln){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=ln){let n=Uh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=On(t.r),this.g=On(t.g),this.b=On(t.b),this}copyLinearToSRGB(t){return this.r=ls(t.r),this.g=ls(t.g),this.b=ls(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=ln){return ne.fromWorkingColorSpace(Be.copy(this),t),Math.round($e(Be.r*255,0,255))*65536+Math.round($e(Be.g*255,0,255))*256+Math.round($e(Be.b*255,0,255))}getHexString(t=ln){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ne.workingColorSpace){ne.fromWorkingColorSpace(Be.copy(this),e);let n=Be.r,s=Be.g,r=Be.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=ne.workingColorSpace){return ne.fromWorkingColorSpace(Be.copy(this),e),t.r=Be.r,t.g=Be.g,t.b=Be.b,t}getStyle(t=ln){ne.fromWorkingColorSpace(Be.copy(this),t);let e=Be.r,n=Be.g,s=Be.b;return t!==ln?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ti),this.setHSL(ti.h+t,ti.s+e,ti.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ti),t.getHSL(yr);let n=ka(ti.h,yr.h,e),s=ka(ti.s,yr.s,e),r=ka(ti.l,yr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Be=new Bt;Bt.NAMES=Uh;var id=0,ms=class extends oi{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:id++}),this.uuid=Ys(),this.name="",this.blending=as,this.side=ai,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=fo,this.blendDst=po,this.blendEquation=Ri,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=hs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Ac,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Xi,this.stencilZFail=Xi,this.stencilZPass=Xi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==as&&(n.blending=this.blending),this.side!==ai&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==fo&&(n.blendSrc=this.blendSrc),this.blendDst!==po&&(n.blendDst=this.blendDst),this.blendEquation!==Ri&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==hs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Ac&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Xi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Xi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Xi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Wr=class extends ms{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Bn,this.combine=Mh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Te=new D,_r=new Qt,xe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Rc,this.updateRanges=[],this.gpuType=Fn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)_r.fromBufferAttribute(this,e),_r.applyMatrix3(t),this.setXY(e,_r.x,_r.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix3(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyMatrix4(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.applyNormalMatrix(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Te.fromBufferAttribute(this,e),Te.transformDirection(t),this.setXYZ(e,Te.x,Te.y,Te.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Ns(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Ke(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Ns(e,this.array)),e}setX(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Ns(e,this.array)),e}setY(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Ns(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Ns(e,this.array)),e}setW(t,e){return this.normalized&&(e=Ke(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Ke(e,this.array),n=Ke(n,this.array),s=Ke(s,this.array),r=Ke(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Rc&&(t.usage=this.usage),t}};var Xr=class extends xe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var qr=class extends xe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ot=class extends xe{constructor(t,e,n){super(new Float32Array(t),e,n)}},sd=0,on=new ie,io=new xn,es=new D,en=new Di,Os=new Di,Ne=new D,Se=class i extends oi{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:sd++}),this.uuid=Ys(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Nh(t)?qr:Xr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new qt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return on.makeRotationFromQuaternion(t),this.applyMatrix4(on),this}rotateX(t){return on.makeRotationX(t),this.applyMatrix4(on),this}rotateY(t){return on.makeRotationY(t),this.applyMatrix4(on),this}rotateZ(t){return on.makeRotationZ(t),this.applyMatrix4(on),this}translate(t,e,n){return on.makeTranslation(t,e,n),this.applyMatrix4(on),this}scale(t,e,n){return on.makeScale(t,e,n),this.applyMatrix4(on),this}lookAt(t){return io.lookAt(t),io.updateMatrix(),this.applyMatrix4(io.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(es).negate(),this.translate(es.x,es.y,es.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Di);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];en.setFromBufferAttribute(r),this.morphTargetsRelative?(Ne.addVectors(this.boundingBox.min,en.min),this.boundingBox.expandByPoint(Ne),Ne.addVectors(this.boundingBox.max,en.max),this.boundingBox.expandByPoint(Ne)):(this.boundingBox.expandByPoint(en.min),this.boundingBox.expandByPoint(en.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ws);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(en.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Os.setFromBufferAttribute(o),this.morphTargetsRelative?(Ne.addVectors(en.min,Os.min),en.expandByPoint(Ne),Ne.addVectors(en.max,Os.max),en.expandByPoint(Ne)):(en.expandByPoint(Os.min),en.expandByPoint(Os.max))}en.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ne.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ne));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)Ne.fromBufferAttribute(o,h),l&&(es.fromBufferAttribute(t,h),Ne.add(es)),s=Math.max(s,n.distanceToSquared(Ne))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new xe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new D,l[R]=new D;let h=new D,c=new D,u=new D,d=new Qt,f=new Qt,g=new Qt,v=new D,m=new D;function p(R,b,M){h.fromBufferAttribute(n,R),c.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),d.fromBufferAttribute(r,R),f.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),c.sub(h),u.sub(h),f.sub(d),g.sub(d);let C=1/(f.x*g.y-g.x*f.y);isFinite(C)&&(v.copy(c).multiplyScalar(g.y).addScaledVector(u,-f.y).multiplyScalar(C),m.copy(u).multiplyScalar(f.x).addScaledVector(c,-g.x).multiplyScalar(C),o[R].add(v),o[b].add(v),o[M].add(v),l[R].add(m),l[b].add(m),l[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let R=0,b=x.length;R<b;++R){let M=x[R],C=M.start,I=M.count;for(let F=C,k=C+I;F<k;F+=3)p(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let _=new D,y=new D,P=new D,S=new D;function T(R){P.fromBufferAttribute(s,R),S.copy(P);let b=o[R];_.copy(b),_.sub(P.multiplyScalar(P.dot(b))).normalize(),y.crossVectors(S,b);let C=y.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,C)}for(let R=0,b=x.length;R<b;++R){let M=x[R],C=M.start,I=M.count;for(let F=C,k=C+I;F<k;F+=3)T(t.getX(F+0)),T(t.getX(F+1)),T(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new xe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let d=0,f=n.count;d<f;d++)n.setXYZ(d,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,h=new D,c=new D,u=new D;if(t)for(let d=0,f=t.count;d<f;d+=3){let g=t.getX(d+0),v=t.getX(d+1),m=t.getX(d+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),h.fromBufferAttribute(n,m),o.add(c),l.add(c),h.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let d=0,f=e.count;d<f;d+=3)s.fromBufferAttribute(e,d+0),r.fromBufferAttribute(e,d+1),a.fromBufferAttribute(e,d+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),n.setXYZ(d+0,c.x,c.y,c.z),n.setXYZ(d+1,c.x,c.y,c.z),n.setXYZ(d+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ne.fromBufferAttribute(t,e),Ne.normalize(),t.setXYZ(e,Ne.x,Ne.y,Ne.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,d=new h.constructor(l.length*c),f=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?f=l[v]*o.data.stride+o.offset:f=l[v]*c;for(let p=0;p<c;p++)d[g++]=h[f++]}return new xe(d,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){let d=h[c],f=t(d,n);l.push(f)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,d=h.length;u<d;u++){let f=h[u];c.push(f.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let d=0,f=u.length;d<f;d++)c.push(u[d].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xc=new ie,bi=new il,Mr=new Ws,qc=new D,wr=new D,br=new D,Sr=new D,so=new D,Er=new D,Yc=new D,Tr=new D,jt=class extends xn{constructor(t=new Se,e=new Wr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Er.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],u=r[l];c!==0&&(so.fromBufferAttribute(u,t),a?Er.addScaledVector(so,c):Er.addScaledVector(so.sub(e),c))}e.add(Er)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Mr.copy(n.boundingSphere),Mr.applyMatrix4(r),bi.copy(t.ray).recast(t.near),!(Mr.containsPoint(bi.origin)===!1&&(bi.intersectSphere(Mr,qc)===null||bi.origin.distanceToSquared(qc)>(t.far-t.near)**2))&&(Xc.copy(r).invert(),bi.copy(t.ray).applyMatrix4(Xc),!(n.boundingBox!==null&&bi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,bi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,d=r.groups,f=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(o.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,P=_;y<P;y+=3){let S=o.getX(y),T=o.getX(y+1),R=o.getX(y+2);s=Ar(this,p,t,n,h,c,u,S,T,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(o.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let x=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);s=Ar(this,a,t,n,h,c,u,x,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=d.length;g<v;g++){let m=d[g],p=a[m.materialIndex],x=Math.max(m.start,f.start),_=Math.min(l.count,Math.min(m.start+m.count,f.start+f.count));for(let y=x,P=_;y<P;y+=3){let S=y,T=y+1,R=y+2;s=Ar(this,p,t,n,h,c,u,S,T,R),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,f.start),v=Math.min(l.count,f.start+f.count);for(let m=g,p=v;m<p;m+=3){let x=m,_=m+1,y=m+2;s=Ar(this,a,t,n,h,c,u,x,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function rd(i,t,e,n,s,r,a,o){let l;if(t.side===He?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===ai,o),l===null)return null;Tr.copy(o),Tr.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(Tr);return h<e.near||h>e.far?null:{distance:h,point:Tr.clone(),object:i}}function Ar(i,t,e,n,s,r,a,o,l,h){i.getVertexPosition(o,wr),i.getVertexPosition(l,br),i.getVertexPosition(h,Sr);let c=rd(i,t,e,n,wr,br,Sr,Yc);if(c){let u=new D;Ci.getBarycoord(Yc,wr,br,Sr,u),s&&(c.uv=Ci.getInterpolatedAttribute(s,o,l,h,u,new Qt)),r&&(c.uv1=Ci.getInterpolatedAttribute(r,o,l,h,u,new Qt)),a&&(c.normal=Ci.getInterpolatedAttribute(a,o,l,h,u,new D),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let d={a:o,b:l,c:h,normal:new D,materialIndex:0};Ci.getNormal(wr,br,Sr,d.normal),c.face=d,c.barycoord=u}return c}var Xs=class i extends Se{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],d=0,f=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ot(h,3)),this.setAttribute("normal",new Ot(c,3)),this.setAttribute("uv",new Ot(u,2));function g(v,m,p,x,_,y,P,S,T,R,b){let M=y/T,C=P/R,I=y/2,F=P/2,k=S/2,V=T+1,N=R+1,q=0,H=0,Q=new D;for(let it=0;it<N;it++){let lt=it*C-F;for(let Ct=0;Ct<V;Ct++){let Rt=Ct*M-I;Q[v]=Rt*x,Q[m]=lt*_,Q[p]=k,h.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[p]=S>0?1:-1,c.push(Q.x,Q.y,Q.z),u.push(Ct/T),u.push(1-it/R),q+=1}}for(let it=0;it<R;it++)for(let lt=0;lt<T;lt++){let Ct=d+lt+V*it,Rt=d+lt+V*(it+1),W=d+(lt+1)+V*(it+1),tt=d+(lt+1)+V*it;l.push(Ct,Rt,tt),l.push(Rt,W,tt),H+=6}o.addGroup(f,H,b),f+=H,d+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function gs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ge(i){let t={};for(let e=0;e<i.length;e++){let n=gs(i[e]);for(let s in n)t[s]=n[s]}return t}function ad(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Fh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ne.workingColorSpace}var od={clone:gs,merge:Ge},ld=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,cd=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,te=class extends ms{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ld,this.fragmentShader=cd,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=gs(t.uniforms),this.uniformsGroups=ad(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},vs=class extends xn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ie,this.projectionMatrix=new ie,this.projectionMatrixInverse=new ie,this.coordinateSystem=zn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},ei=new D,Kc=new Qt,$c=new Qt,ze=class extends vs{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Qo*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Oa*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Qo*2*Math.atan(Math.tan(Oa*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){ei.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(ei.x,ei.y).multiplyScalar(-t/ei.z),ei.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(ei.x,ei.y).multiplyScalar(-t/ei.z)}getViewSize(t,e){return this.getViewBounds(t,Kc,$c),e.subVectors($c,Kc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Oa*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ns=-90,is=1,sl=class extends xn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new ze(ns,is,t,e);s.layers=this.layers,this.add(s);let r=new ze(ns,is,t,e);r.layers=this.layers,this.add(r);let a=new ze(ns,is,t,e);a.layers=this.layers,this.add(a);let o=new ze(ns,is,t,e);o.layers=this.layers,this.add(o);let l=new ze(ns,is,t,e);l.layers=this.layers,this.add(l);let h=new ze(ns,is,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===zn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===kr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,u=t.getRenderTarget(),d=t.getActiveCubeFace(),f=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(u,d,f),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Yr=class extends nn{constructor(t,e,n,s,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:us,super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},rl=class extends Ue{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Yr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ve}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Xs(5,5,5),r=new te({name:"CubemapFromEquirect",uniforms:gs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:He,blending:si});r.uniforms.tEquirect.value=e;let a=new jt(s,r),o=e.minFilter;return e.minFilter===Li&&(e.minFilter=Ve),new sl(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},ro=new D,hd=new D,ud=new qt,Un=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=ro.subVectors(n,e).cross(hd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(ro),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ud.getNormalMatrix(t),s=this.coplanarPoint(ro).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Si=new Ws,Rr=new D,Kr=class{constructor(t=new Un,e=new Un,n=new Un,s=new Un,r=new Un,a=new Un){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=zn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],u=s[6],d=s[7],f=s[8],g=s[9],v=s[10],m=s[11],p=s[12],x=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-r,d-h,m-f,y-p).normalize(),n[1].setComponents(l+r,d+h,m+f,y+p).normalize(),n[2].setComponents(l+a,d+c,m+g,y+x).normalize(),n[3].setComponents(l-a,d-c,m-g,y-x).normalize(),n[4].setComponents(l-o,d-u,m-v,y-_).normalize(),e===zn)n[5].setComponents(l+o,d+u,m+v,y+_).normalize();else if(e===kr)n[5].setComponents(o,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Si.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Si.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Si)}intersectsSprite(t){return Si.center.set(0,0,0),Si.radius=.7071067811865476,Si.applyMatrix4(t.matrixWorld),this.intersectsSphere(Si)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Rr.x=s.normal.x>0?t.max.x:t.min.x,Rr.y=s.normal.y>0?t.max.y:t.min.y,Rr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Rr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function zh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function fd(i){let t=new WeakMap;function e(o,l){let h=o.array,c=o.usage,u=h.byteLength,d=i.createBuffer();i.bindBuffer(l,d),i.bufferData(l,h,c),o.onUploadCallback();let f;if(h instanceof Float32Array)f=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?f=i.HALF_FLOAT:f=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)f=i.SHORT;else if(h instanceof Uint32Array)f=i.UNSIGNED_INT;else if(h instanceof Int32Array)f=i.INT;else if(h instanceof Int8Array)f=i.BYTE;else if(h instanceof Uint8Array)f=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)f=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:d,type:f,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,h){let c=l.array,u=l.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,c);else{u.sort((f,g)=>f.start-g.start);let d=0;for(let f=1;f<u.length;f++){let g=u[d],v=u[f];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++d,u[d]=v)}u.length=d+1;for(let f=0,g=u.length;f<g;f++){let v=u[f];i.bufferSubData(h,v.start*c.BYTES_PER_ELEMENT,c,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var Ni=class i extends Se{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,u=t/o,d=e/l,f=[],g=[],v=[],m=[];for(let p=0;p<c;p++){let x=p*d-a;for(let _=0;_<h;_++){let y=_*u-r;g.push(y,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let _=x+h*p,y=x+h*(p+1),P=x+1+h*(p+1),S=x+1+h*p;f.push(_,y,S),f.push(y,P,S)}this.setIndex(f),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},dd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,pd=`#ifdef USE_ALPHAHASH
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
#endif`,md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,gd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,vd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,xd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,yd=`#ifdef USE_AOMAP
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
#endif`,_d=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Md=`#ifdef USE_BATCHING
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
#endif`,wd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,bd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Sd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Ed=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Td=`#ifdef USE_IRIDESCENCE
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
#endif`,Ad=`#ifdef USE_BUMPMAP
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
#endif`,Rd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Cd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Pd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Id=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ld=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Dd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Nd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ud=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Fd=`#define PI 3.141592653589793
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
} // validated`,zd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Od=`vec3 transformedNormal = objectNormal;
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
#endif`,kd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Bd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Vd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Hd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Gd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Wd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Xd=`#ifdef USE_ENVMAP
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
#endif`,qd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Yd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,$d=`#ifdef USE_ENVMAP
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
#endif`,Zd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Jd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,jd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Qd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,tp=`#ifdef USE_GRADIENTMAP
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
}`,ep=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,np=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,ip=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,sp=`uniform bool receiveShadow;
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
#endif`,rp=`#ifdef USE_ENVMAP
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
#endif`,ap=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,op=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,lp=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,cp=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,hp=`PhysicalMaterial material;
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
#endif`,up=`struct PhysicalMaterial {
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
}`,fp=`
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
#endif`,dp=`#if defined( RE_IndirectDiffuse )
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
#endif`,pp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,mp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,gp=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,vp=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,xp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,yp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,_p=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Mp=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,wp=`#if defined( USE_POINTS_UV )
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
#endif`,bp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Sp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Ep=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Tp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Ap=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Rp=`#ifdef USE_MORPHTARGETS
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
#endif`,Cp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Pp=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
		mat3 tbn = getTangentFrame( - vViewPosition, normal,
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
		mat3 tbn2 = getTangentFrame( - vViewPosition, normal, vClearcoatNormalMapUv );
	#endif
	#if defined( DOUBLE_SIDED ) && ! defined( FLAT_SHADED )
		tbn2[0] *= faceDirection;
		tbn2[1] *= faceDirection;
	#endif
#endif
vec3 nonPerturbedNormal = normal;`,Ip=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Lp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Dp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Np=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Up=`#ifdef USE_NORMALMAP
	uniform sampler2D normalMap;
	uniform vec2 normalScale;
#endif
#ifdef USE_NORMALMAP_OBJECTSPACE
	uniform mat3 normalMatrix;
#endif
#if ! defined ( USE_TANGENT ) && ( defined ( USE_NORMALMAP_TANGENTSPACE ) || defined ( USE_CLEARCOAT_NORMALMAP ) || defined( USE_ANISOTROPY ) )
	mat3 getTangentFrame( vec3 eye_pos, vec3 surf_norm, vec2 uv ) {
		vec3 q0 = dFdx( eye_pos.xyz );
		vec3 q1 = dFdy( eye_pos.xyz );
		vec2 st0 = dFdx( uv.st );
		vec2 st1 = dFdy( uv.st );
		vec3 N = surf_norm;
		vec3 q1perp = cross( q1, N );
		vec3 q0perp = cross( N, q0 );
		vec3 T = q1perp * st0.x + q0perp * st1.x;
		vec3 B = q1perp * st0.y + q0perp * st1.y;
		float det = max( dot( T, T ), dot( B, B ) );
		float scale = ( det == 0.0 ) ? 0.0 : inversesqrt( det );
		return mat3( T * scale, B * scale, N );
	}
#endif`,Fp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,zp=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Op=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,kp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Bp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Vp=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Hp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Gp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Wp=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Xp=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,qp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Yp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Kp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,$p=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Zp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Jp=`float getShadowMask() {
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
#endif`,Qp=`#ifdef USE_SKINNING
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
#endif`,t0=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,e0=`#ifdef USE_SKINNING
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
#endif`,n0=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,i0=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,s0=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,r0=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,a0=`#ifdef USE_TRANSMISSION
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
#endif`,o0=`#ifdef USE_TRANSMISSION
	uniform float transmission;
	uniform float thickness;
	uniform float attenuationDistance;
	uniform vec3 attenuationColor;
	#ifdef USE_TRANSMISSIONMAP
		uniform sampler2D transmissionMap;
	#endif
	#ifdef USE_THICKNESSMAP
		uniform sampler2D thicknessMap;
	#endif
	uniform vec2 transmissionSamplerSize;
	uniform sampler2D transmissionSamplerMap;
	uniform mat4 modelMatrix;
	uniform mat4 projectionMatrix;
	varying vec3 vWorldPosition;
	float w0( float a ) {
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - a + 3.0 ) - 3.0 ) + 1.0 );
	}
	float w1( float a ) {
		return ( 1.0 / 6.0 ) * ( a *  a * ( 3.0 * a - 6.0 ) + 4.0 );
	}
	float w2( float a ){
		return ( 1.0 / 6.0 ) * ( a * ( a * ( - 3.0 * a + 3.0 ) + 3.0 ) + 1.0 );
	}
	float w3( float a ) {
		return ( 1.0 / 6.0 ) * ( a * a * a );
	}
	float g0( float a ) {
		return w0( a ) + w1( a );
	}
	float g1( float a ) {
		return w2( a ) + w3( a );
	}
	float h0( float a ) {
		return - 1.0 + w1( a ) / ( w0( a ) + w1( a ) );
	}
	float h1( float a ) {
		return 1.0 + w3( a ) / ( w2( a ) + w3( a ) );
	}
	vec4 bicubic( sampler2D tex, vec2 uv, vec4 texelSize, float lod ) {
		uv = uv * texelSize.zw + 0.5;
		vec2 iuv = floor( uv );
		vec2 fuv = fract( uv );
		float g0x = g0( fuv.x );
		float g1x = g1( fuv.x );
		float h0x = h0( fuv.x );
		float h1x = h1( fuv.x );
		float h0y = h0( fuv.y );
		float h1y = h1( fuv.y );
		vec2 p0 = ( vec2( iuv.x + h0x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p1 = ( vec2( iuv.x + h1x, iuv.y + h0y ) - 0.5 ) * texelSize.xy;
		vec2 p2 = ( vec2( iuv.x + h0x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		vec2 p3 = ( vec2( iuv.x + h1x, iuv.y + h1y ) - 0.5 ) * texelSize.xy;
		return g0( fuv.y ) * ( g0x * textureLod( tex, p0, lod ) + g1x * textureLod( tex, p1, lod ) ) +
			g1( fuv.y ) * ( g0x * textureLod( tex, p2, lod ) + g1x * textureLod( tex, p3, lod ) );
	}
	vec4 textureBicubic( sampler2D sampler, vec2 uv, float lod ) {
		vec2 fLodSize = vec2( textureSize( sampler, int( lod ) ) );
		vec2 cLodSize = vec2( textureSize( sampler, int( lod + 1.0 ) ) );
		vec2 fLodSizeInv = 1.0 / fLodSize;
		vec2 cLodSizeInv = 1.0 / cLodSize;
		vec4 fSample = bicubic( sampler, uv, vec4( fLodSizeInv, fLodSize ), floor( lod ) );
		vec4 cSample = bicubic( sampler, uv, vec4( cLodSizeInv, cLodSize ), ceil( lod ) );
		return mix( fSample, cSample, fract( lod ) );
	}
	vec3 getVolumeTransmissionRay( const in vec3 n, const in vec3 v, const in float thickness, const in float ior, const in mat4 modelMatrix ) {
		vec3 refractionVector = refract( - v, normalize( n ), 1.0 / ior );
		vec3 modelScale;
		modelScale.x = length( vec3( modelMatrix[ 0 ].xyz ) );
		modelScale.y = length( vec3( modelMatrix[ 1 ].xyz ) );
		modelScale.z = length( vec3( modelMatrix[ 2 ].xyz ) );
		return normalize( refractionVector ) * thickness * modelScale;
	}
	float applyIorToRoughness( const in float roughness, const in float ior ) {
		return roughness * clamp( ior * 2.0 - 2.0, 0.0, 1.0 );
	}
	vec4 getTransmissionSample( const in vec2 fragCoord, const in float roughness, const in float ior ) {
		float lod = log2( transmissionSamplerSize.x ) * applyIorToRoughness( roughness, ior );
		return textureBicubic( transmissionSamplerMap, fragCoord.xy, lod );
	}
	vec3 volumeAttenuation( const in float transmissionDistance, const in vec3 attenuationColor, const in float attenuationDistance ) {
		if ( isinf( attenuationDistance ) ) {
			return vec3( 1.0 );
		} else {
			vec3 attenuationCoefficient = -log( attenuationColor ) / attenuationDistance;
			vec3 transmittance = exp( - attenuationCoefficient * transmissionDistance );			return transmittance;
		}
	}
	vec4 getIBLVolumeRefraction( const in vec3 n, const in vec3 v, const in float roughness, const in vec3 diffuseColor,
		const in vec3 specularColor, const in float specularF90, const in vec3 position, const in mat4 modelMatrix,
		const in mat4 viewMatrix, const in mat4 projMatrix, const in float dispersion, const in float ior, const in float thickness,
		const in vec3 attenuationColor, const in float attenuationDistance ) {
		vec4 transmittedLight;
		vec3 transmittance;
		#ifdef USE_DISPERSION
			float halfSpread = ( ior - 1.0 ) * 0.025 * dispersion;
			vec3 iors = vec3( ior - halfSpread, ior, ior + halfSpread );
			for ( int i = 0; i < 3; i ++ ) {
				vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, iors[ i ], modelMatrix );
				vec3 refractedRayExit = position + transmissionRay;
		
				vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
				vec2 refractionCoords = ndcPos.xy / ndcPos.w;
				refractionCoords += 1.0;
				refractionCoords /= 2.0;
		
				vec4 transmissionSample = getTransmissionSample( refractionCoords, roughness, iors[ i ] );
				transmittedLight[ i ] = transmissionSample[ i ];
				transmittedLight.a += transmissionSample.a;
				transmittance[ i ] = diffuseColor[ i ] * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance )[ i ];
			}
			transmittedLight.a /= 3.0;
		
		#else
		
			vec3 transmissionRay = getVolumeTransmissionRay( n, v, thickness, ior, modelMatrix );
			vec3 refractedRayExit = position + transmissionRay;
			vec4 ndcPos = projMatrix * viewMatrix * vec4( refractedRayExit, 1.0 );
			vec2 refractionCoords = ndcPos.xy / ndcPos.w;
			refractionCoords += 1.0;
			refractionCoords /= 2.0;
			transmittedLight = getTransmissionSample( refractionCoords, roughness, ior );
			transmittance = diffuseColor * volumeAttenuation( length( transmissionRay ), attenuationColor, attenuationDistance );
		
		#endif
		vec3 attenuatedColor = transmittance * transmittedLight.rgb;
		vec3 F = EnvironmentBRDF( n, v, specularColor, specularF90, roughness );
		float transmittanceFactor = ( transmittance.r + transmittance.g + transmittance.b ) / 3.0;
		return vec4( ( 1.0 - F ) * attenuatedColor, 1.0 - ( 1.0 - transmittedLight.a ) * transmittanceFactor );
	}
#endif`,l0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,c0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,h0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,u0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,f0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,d0=`uniform sampler2D t2D;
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
}`,p0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,m0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,g0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,v0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,x0=`#include <common>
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
}`,y0=`#if DEPTH_PACKING == 3200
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
}`,_0=`#define DISTANCE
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
}`,M0=`#define DISTANCE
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
}`,w0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,b0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,S0=`uniform float scale;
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
}`,E0=`uniform vec3 diffuse;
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
}`,T0=`#include <common>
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
}`,A0=`uniform vec3 diffuse;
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
}`,R0=`#define LAMBERT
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
}`,C0=`#define LAMBERT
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
}`,P0=`#define MATCAP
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
}`,I0=`#define MATCAP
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
}`,L0=`#define NORMAL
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
}`,D0=`#define NORMAL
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
}`,N0=`#define PHONG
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
}`,U0=`#define PHONG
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
}`,F0=`#define STANDARD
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
}`,z0=`#define STANDARD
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
}`,O0=`#define TOON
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
}`,k0=`#define TOON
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
}`,B0=`uniform float size;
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
}`,V0=`uniform vec3 diffuse;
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
}`,H0=`#include <common>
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
}`,G0=`uniform vec3 color;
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
}`,W0=`uniform float rotation;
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
}`,X0=`uniform vec3 diffuse;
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
}`,$t={alphahash_fragment:dd,alphahash_pars_fragment:pd,alphamap_fragment:md,alphamap_pars_fragment:gd,alphatest_fragment:vd,alphatest_pars_fragment:xd,aomap_fragment:yd,aomap_pars_fragment:_d,batching_pars_vertex:Md,batching_vertex:wd,begin_vertex:bd,beginnormal_vertex:Sd,bsdfs:Ed,iridescence_fragment:Td,bumpmap_pars_fragment:Ad,clipping_planes_fragment:Rd,clipping_planes_pars_fragment:Cd,clipping_planes_pars_vertex:Pd,clipping_planes_vertex:Id,color_fragment:Ld,color_pars_fragment:Dd,color_pars_vertex:Nd,color_vertex:Ud,common:Fd,cube_uv_reflection_fragment:zd,defaultnormal_vertex:Od,displacementmap_pars_vertex:kd,displacementmap_vertex:Bd,emissivemap_fragment:Vd,emissivemap_pars_fragment:Hd,colorspace_fragment:Gd,colorspace_pars_fragment:Wd,envmap_fragment:Xd,envmap_common_pars_fragment:qd,envmap_pars_fragment:Yd,envmap_pars_vertex:Kd,envmap_physical_pars_fragment:rp,envmap_vertex:$d,fog_vertex:Zd,fog_pars_vertex:Jd,fog_fragment:jd,fog_pars_fragment:Qd,gradientmap_pars_fragment:tp,lightmap_pars_fragment:ep,lights_lambert_fragment:np,lights_lambert_pars_fragment:ip,lights_pars_begin:sp,lights_toon_fragment:ap,lights_toon_pars_fragment:op,lights_phong_fragment:lp,lights_phong_pars_fragment:cp,lights_physical_fragment:hp,lights_physical_pars_fragment:up,lights_fragment_begin:fp,lights_fragment_maps:dp,lights_fragment_end:pp,logdepthbuf_fragment:mp,logdepthbuf_pars_fragment:gp,logdepthbuf_pars_vertex:vp,logdepthbuf_vertex:xp,map_fragment:yp,map_pars_fragment:_p,map_particle_fragment:Mp,map_particle_pars_fragment:wp,metalnessmap_fragment:bp,metalnessmap_pars_fragment:Sp,morphinstance_vertex:Ep,morphcolor_vertex:Tp,morphnormal_vertex:Ap,morphtarget_pars_vertex:Rp,morphtarget_vertex:Cp,normal_fragment_begin:Pp,normal_fragment_maps:Ip,normal_pars_fragment:Lp,normal_pars_vertex:Dp,normal_vertex:Np,normalmap_pars_fragment:Up,clearcoat_normal_fragment_begin:Fp,clearcoat_normal_fragment_maps:zp,clearcoat_pars_fragment:Op,iridescence_pars_fragment:kp,opaque_fragment:Bp,packing:Vp,premultiplied_alpha_fragment:Hp,project_vertex:Gp,dithering_fragment:Wp,dithering_pars_fragment:Xp,roughnessmap_fragment:qp,roughnessmap_pars_fragment:Yp,shadowmap_pars_fragment:Kp,shadowmap_pars_vertex:$p,shadowmap_vertex:Zp,shadowmask_pars_fragment:Jp,skinbase_vertex:jp,skinning_pars_vertex:Qp,skinning_vertex:t0,skinnormal_vertex:e0,specularmap_fragment:n0,specularmap_pars_fragment:i0,tonemapping_fragment:s0,tonemapping_pars_fragment:r0,transmission_fragment:a0,transmission_pars_fragment:o0,uv_pars_fragment:l0,uv_pars_vertex:c0,uv_vertex:h0,worldpos_vertex:u0,background_vert:f0,background_frag:d0,backgroundCube_vert:p0,backgroundCube_frag:m0,cube_vert:g0,cube_frag:v0,depth_vert:x0,depth_frag:y0,distanceRGBA_vert:_0,distanceRGBA_frag:M0,equirect_vert:w0,equirect_frag:b0,linedashed_vert:S0,linedashed_frag:E0,meshbasic_vert:T0,meshbasic_frag:A0,meshlambert_vert:R0,meshlambert_frag:C0,meshmatcap_vert:P0,meshmatcap_frag:I0,meshnormal_vert:L0,meshnormal_frag:D0,meshphong_vert:N0,meshphong_frag:U0,meshphysical_vert:F0,meshphysical_frag:z0,meshtoon_vert:O0,meshtoon_frag:k0,points_vert:B0,points_frag:V0,shadow_vert:H0,shadow_frag:G0,sprite_vert:W0,sprite_frag:X0},ft={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new qt}},envmap:{envMap:{value:null},envMapRotation:{value:new qt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new qt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new qt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new qt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new qt},normalScale:{value:new Qt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new qt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new qt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new qt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new qt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0},uvTransform:{value:new qt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new Qt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new qt},alphaMap:{value:null},alphaMapTransform:{value:new qt},alphaTest:{value:0}}},wn={basic:{uniforms:Ge([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.fog]),vertexShader:$t.meshbasic_vert,fragmentShader:$t.meshbasic_frag},lambert:{uniforms:Ge([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)}}]),vertexShader:$t.meshlambert_vert,fragmentShader:$t.meshlambert_frag},phong:{uniforms:Ge([ft.common,ft.specularmap,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:$t.meshphong_vert,fragmentShader:$t.meshphong_frag},standard:{uniforms:Ge([ft.common,ft.envmap,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.roughnessmap,ft.metalnessmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag},toon:{uniforms:Ge([ft.common,ft.aomap,ft.lightmap,ft.emissivemap,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.gradientmap,ft.fog,ft.lights,{emissive:{value:new Bt(0)}}]),vertexShader:$t.meshtoon_vert,fragmentShader:$t.meshtoon_frag},matcap:{uniforms:Ge([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,ft.fog,{matcap:{value:null}}]),vertexShader:$t.meshmatcap_vert,fragmentShader:$t.meshmatcap_frag},points:{uniforms:Ge([ft.points,ft.fog]),vertexShader:$t.points_vert,fragmentShader:$t.points_frag},dashed:{uniforms:Ge([ft.common,ft.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:$t.linedashed_vert,fragmentShader:$t.linedashed_frag},depth:{uniforms:Ge([ft.common,ft.displacementmap]),vertexShader:$t.depth_vert,fragmentShader:$t.depth_frag},normal:{uniforms:Ge([ft.common,ft.bumpmap,ft.normalmap,ft.displacementmap,{opacity:{value:1}}]),vertexShader:$t.meshnormal_vert,fragmentShader:$t.meshnormal_frag},sprite:{uniforms:Ge([ft.sprite,ft.fog]),vertexShader:$t.sprite_vert,fragmentShader:$t.sprite_frag},background:{uniforms:{uvTransform:{value:new qt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:$t.background_vert,fragmentShader:$t.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new qt}},vertexShader:$t.backgroundCube_vert,fragmentShader:$t.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:$t.cube_vert,fragmentShader:$t.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:$t.equirect_vert,fragmentShader:$t.equirect_frag},distanceRGBA:{uniforms:Ge([ft.common,ft.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:$t.distanceRGBA_vert,fragmentShader:$t.distanceRGBA_frag},shadow:{uniforms:Ge([ft.lights,ft.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:$t.shadow_vert,fragmentShader:$t.shadow_frag}};wn.physical={uniforms:Ge([wn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new qt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new qt},clearcoatNormalScale:{value:new Qt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new qt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new qt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new qt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new qt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new qt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new qt},transmissionSamplerSize:{value:new Qt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new qt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new qt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new qt},anisotropyVector:{value:new Qt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new qt}}]),vertexShader:$t.meshphysical_vert,fragmentShader:$t.meshphysical_frag};var Cr={r:0,b:0,g:0},Ei=new Bn,q0=new ie;function Y0(i,t,e,n,s,r,a){let o=new Bt(0),l=r===!0?0:1,h,c,u=null,d=0,f=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1,y=g(x);y===null?p(o,l):y&&y.isColor&&(p(y,1),_=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===ta)?(c===void 0&&(c=new jt(new Xs(1,1,1),new te({name:"BackgroundCubeMaterial",uniforms:gs(wn.backgroundCube.uniforms),vertexShader:wn.backgroundCube.vertexShader,fragmentShader:wn.backgroundCube.fragmentShader,side:He,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(P,S,T){this.matrixWorld.copyPosition(T.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),Ei.copy(_.backgroundRotation),Ei.x*=-1,Ei.y*=-1,Ei.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ei.y*=-1,Ei.z*=-1),c.material.uniforms.envMap.value=y,c.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(q0.makeRotationFromEuler(Ei)),c.material.toneMapped=ne.getTransfer(y.colorSpace)!==ue,(u!==y||d!==y.version||f!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null)):y&&y.isTexture&&(h===void 0&&(h=new jt(new Ni(2,2),new te({name:"BackgroundMaterial",uniforms:gs(wn.background.uniforms),vertexShader:wn.background.vertexShader,fragmentShader:wn.background.fragmentShader,side:ai,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=y,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=ne.getTransfer(y.colorSpace)!==ue,y.matrixAutoUpdate===!0&&y.updateMatrix(),h.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||d!==y.version||f!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,d=y.version,f=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null))}function p(x,_){x.getRGB(Cr,Fh(i)),n.buffers.color.setClear(Cr.r,Cr.g,Cr.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:v,addToRenderList:m}}function K0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=d(null),r=s,a=!1;function o(M,C,I,F,k){let V=!1,N=u(F,I,C);r!==N&&(r=N,h(r.object)),V=f(M,F,I,k),V&&g(M,F,I,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(V||a)&&(a=!1,y(M,C,I,F),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function h(M){return i.bindVertexArray(M)}function c(M){return i.deleteVertexArray(M)}function u(M,C,I){let F=I.wireframe===!0,k=n[M.id];k===void 0&&(k={},n[M.id]=k);let V=k[C.id];V===void 0&&(V={},k[C.id]=V);let N=V[F];return N===void 0&&(N=d(l()),V[F]=N),N}function d(M){let C=[],I=[],F=[];for(let k=0;k<e;k++)C[k]=0,I[k]=0,F[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:F,object:M,attributes:{},index:null}}function f(M,C,I,F){let k=r.attributes,V=C.attributes,N=0,q=I.getAttributes();for(let H in q)if(q[H].location>=0){let it=k[H],lt=V[H];if(lt===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(lt=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(lt=M.instanceColor)),it===void 0||it.attribute!==lt||lt&&it.data!==lt.data)return!0;N++}return r.attributesNum!==N||r.index!==F}function g(M,C,I,F){let k={},V=C.attributes,N=0,q=I.getAttributes();for(let H in q)if(q[H].location>=0){let it=V[H];it===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(it=M.instanceColor));let lt={};lt.attribute=it,it&&it.data&&(lt.data=it.data),k[H]=lt,N++}r.attributes=k,r.attributesNum=N,r.index=F}function v(){let M=r.newAttributes;for(let C=0,I=M.length;C<I;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){let I=r.newAttributes,F=r.enabledAttributes,k=r.attributeDivisors;I[M]=1,F[M]===0&&(i.enableVertexAttribArray(M),F[M]=1),k[M]!==C&&(i.vertexAttribDivisor(M,C),k[M]=C)}function x(){let M=r.newAttributes,C=r.enabledAttributes;for(let I=0,F=C.length;I<F;I++)C[I]!==M[I]&&(i.disableVertexAttribArray(I),C[I]=0)}function _(M,C,I,F,k,V,N){N===!0?i.vertexAttribIPointer(M,C,I,k,V):i.vertexAttribPointer(M,C,I,F,k,V)}function y(M,C,I,F){v();let k=F.attributes,V=I.getAttributes(),N=C.defaultAttributeValues;for(let q in V){let H=V[q];if(H.location>=0){let Q=k[q];if(Q===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){let it=Q.normalized,lt=Q.itemSize,Ct=t.get(Q);if(Ct===void 0)continue;let Rt=Ct.buffer,W=Ct.type,tt=Ct.bytesPerElement,ot=W===i.INT||W===i.UNSIGNED_INT||Q.gpuType===Cl;if(Q.isInterleavedBufferAttribute){let K=Q.data,pt=K.stride,gt=Q.offset;if(K.isInstancedInterleavedBuffer){for(let zt=0;zt<H.locationSize;zt++)p(H.location+zt,K.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let zt=0;zt<H.locationSize;zt++)m(H.location+zt);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let zt=0;zt<H.locationSize;zt++)_(H.location+zt,lt/H.locationSize,W,it,pt*tt,(gt+lt/H.locationSize*zt)*tt,ot)}else{if(Q.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)p(H.location+K,Q.meshPerAttribute);M.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let K=0;K<H.locationSize;K++)m(H.location+K);i.bindBuffer(i.ARRAY_BUFFER,Rt);for(let K=0;K<H.locationSize;K++)_(H.location+K,lt/H.locationSize,W,it,lt*tt,lt/H.locationSize*K*tt,ot)}}else if(N!==void 0){let it=N[q];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(H.location,it);break;case 3:i.vertexAttrib3fv(H.location,it);break;case 4:i.vertexAttrib4fv(H.location,it);break;default:i.vertexAttrib1fv(H.location,it)}}}}x()}function P(){R();for(let M in n){let C=n[M];for(let I in C){let F=C[I];for(let k in F)c(F[k].object),delete F[k];delete C[I]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let I in C){let F=C[I];for(let k in F)c(F[k].object),delete F[k];delete C[I]}delete n[M.id]}function T(M){for(let C in n){let I=n[C];if(I[M.id]===void 0)continue;let F=I[M.id];for(let k in F)c(F[k].object),delete F[k];delete I[M.id]}}function R(){b(),a=!0,r!==s&&(r=s,h(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfProgram:T,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function $0(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),e.update(c,n,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let f=0;for(let g=0;g<u;g++)f+=c[g];e.update(f,n,1)}function l(h,c,u,d){if(u===0)return;let f=t.get("WEBGL_multi_draw");if(f===null)for(let g=0;g<h.length;g++)a(h[g],c[g],d[g]);else{f.multiDrawArraysInstancedWEBGL(n,h,0,c,0,d,0,u);let g=0;for(let v=0;v<u;v++)g+=c[v]*d[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function Z0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let T=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(T.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(T){return!(T!==vn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(T){let R=T===zi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(T!==kn&&n.convert(T)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&T!==Fn&&!R)}function l(T){if(T==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";T="mediump"}return T==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.logarithmicDepthBuffer===!0,d=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),f=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:d,maxTextures:f,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:P,maxSamples:S}}function J0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Un,o=new qt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,d){let f=u.length!==0||d||n!==0||s;return s=d,n=u.length,f},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,d){e=c(u,d,0)},this.setState=function(u,d,f){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?c(null):h();else{let x=r?0:n,_=x*4,y=p.clippingState||null;l.value=y,y=c(g,d,_,f);for(let P=0;P!==_;++P)y[P]=e[P];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,d,f,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=f+v*4,x=d.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=f;_!==v;++_,y+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function j0(i){let t=new WeakMap;function e(a,o){return o===wo?a.mapping=us:o===bo&&(a.mapping=fs),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===wo||o===bo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new rl(l.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var xs=class extends vs{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},rs=4,Zc=[.125,.215,.35,.446,.526,.582],Pi=20,ao=new xs,Jc=new Bt,oo=null,lo=0,co=0,ho=!1,Ai=(1+Math.sqrt(5))/2,ss=1/Ai,jc=[new D(-Ai,ss,0),new D(Ai,ss,0),new D(-ss,0,Ai),new D(ss,0,Ai),new D(0,Ai,-ss),new D(0,Ai,ss),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],$r=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){oo=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=eh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=th(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(oo,lo,co),this._renderer.xr.enabled=ho,t.scissorTest=!1,Pr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===us||t.mapping===fs?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),oo=this._renderer.getRenderTarget(),lo=this._renderer.getActiveCubeFace(),co=this._renderer.getActiveMipmapLevel(),ho=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ve,minFilter:Ve,generateMipmaps:!1,type:zi,format:vn,colorSpace:hi,depthBuffer:!1},s=Qc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Qc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=Q0(r)),this._blurMaterial=tm(r,t,e)}return s}_compileMaterial(t){let e=new jt(this._lodPlanes[0],t);this._renderer.compile(e,ao)}_sceneToCubeUV(t,e,n,s){let o=new ze(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,d=c.toneMapping;c.getClearColor(Jc),c.toneMapping=ri,c.autoClear=!1;let f=new Wr({name:"PMREM.Background",side:He,depthWrite:!1,depthTest:!1}),g=new jt(new Xs,f),v=!1,m=t.background;m?m.isColor&&(f.color.copy(m),t.background=null,v=!0):(f.color.copy(Jc),v=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(h[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,h[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,h[p]));let _=this._cubeSize;Pr(s,x*_,p>2?_:0,_,_),c.setRenderTarget(s),v&&c.render(g,o),c.render(t,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=d,c.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===us||t.mapping===fs;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=eh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=th());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new jt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Pr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ao)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=jc[(s-r-1)%jc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new jt(this._lodPlanes[s],h),d=h.uniforms,f=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*f):2*Math.PI/(2*Pi-1),v=r/g,m=isFinite(r)?1+Math.floor(c*v):Pi;m>Pi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Pi}`);let p=[],x=0;for(let T=0;T<Pi;++T){let R=T/v,b=Math.exp(-R*R/2);p.push(b),T===0?x+=b:T<m&&(x+=2*b)}for(let T=0;T<p.length;T++)p[T]=p[T]/x;d.envMap.value=t.texture,d.samples.value=m,d.weights.value=p,d.latitudinal.value=a==="latitudinal",o&&(d.poleAxis.value=o);let{_lodMax:_}=this;d.dTheta.value=g,d.mipInt.value=_-n;let y=this._sizeLods[s],P=3*y*(s>_-rs?s-_+rs:0),S=4*(this._cubeSize-y);Pr(e,P,S,3*y,2*y),l.setRenderTarget(e),l.render(u,ao)}};function Q0(i){let t=[],e=[],n=[],s=i,r=i-rs+1+Zc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-rs?l=Zc[a-i+rs-1]:a===0&&(l=0),n.push(l);let h=1/(o-2),c=-h,u=1+h,d=[c,c,u,c,u,u,c,c,u,u,c,u],f=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*f),_=new Float32Array(m*g*f),y=new Float32Array(p*g*f);for(let S=0;S<f;S++){let T=S%3*2/3-1,R=S>2?0:-1,b=[T,R,0,T+2/3,R,0,T+2/3,R+1,0,T,R,0,T+2/3,R+1,0,T,R+1,0];x.set(b,v*g*S),_.set(d,m*g*S);let M=[S,S,S,S,S,S];y.set(M,p*g*S)}let P=new Se;P.setAttribute("position",new xe(x,v)),P.setAttribute("uv",new xe(_,m)),P.setAttribute("faceIndex",new xe(y,p)),t.push(P),s>rs&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Qc(i,t,e){let n=new Ue(i,t,e);return n.texture.mapping=ta,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Pr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function tm(i,t,e){let n=new Float32Array(Pi),s=new D(0,1,0);return new te({name:"SphericalGaussianBlur",defines:{n:Pi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function th(){return new te({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ul(),fragmentShader:`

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
		`,blending:si,depthTest:!1,depthWrite:!1})}function eh(){return new te({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ul(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:si,depthTest:!1,depthWrite:!1})}function Ul(){return`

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
	`}function em(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,h=l===wo||l===bo,c=l===us||l===fs;if(h||c){let u=t.get(o),d=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==d)return e===null&&(e=new $r(i)),u=h?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let f=o.image;return h&&f&&f.height>0||c&&f&&s(f)?(e===null&&(e=new $r(i)),u=h?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function nm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ks("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function im(i,t,e,n){let s={},r=new WeakMap;function a(u){let d=u.target;d.index!==null&&t.remove(d.index);for(let g in d.attributes)t.remove(d.attributes[g]);for(let g in d.morphAttributes){let v=d.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}d.removeEventListener("dispose",a),delete s[d.id];let f=r.get(d);f&&(t.remove(f),r.delete(d)),n.releaseStatesOfGeometry(d),d.isInstancedBufferGeometry===!0&&delete d._maxInstanceCount,e.memory.geometries--}function o(u,d){return s[d.id]===!0||(d.addEventListener("dispose",a),s[d.id]=!0,e.memory.geometries++),d}function l(u){let d=u.attributes;for(let g in d)t.update(d[g],i.ARRAY_BUFFER);let f=u.morphAttributes;for(let g in f){let v=f[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function h(u){let d=[],f=u.index,g=u.attributes.position,v=0;if(f!==null){let x=f.array;v=f.version;for(let _=0,y=x.length;_<y;_+=3){let P=x[_+0],S=x[_+1],T=x[_+2];d.push(P,S,S,T,T,P)}}else if(g!==void 0){let x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let P=_+0,S=_+1,T=_+2;d.push(P,S,S,T,T,P)}}else return;let m=new(Nh(d)?qr:Xr)(d,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function c(u){let d=r.get(u);if(d){let f=u.index;f!==null&&d.version<f.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function sm(i,t,e){let n;function s(d){n=d}let r,a;function o(d){r=d.type,a=d.bytesPerElement}function l(d,f){i.drawElements(n,f,r,d*a),e.update(f,n,1)}function h(d,f,g){g!==0&&(i.drawElementsInstanced(n,f,r,d*a,g),e.update(f,n,g))}function c(d,f,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,f,0,r,d,0,g);let m=0;for(let p=0;p<g;p++)m+=f[p];e.update(m,n,1)}function u(d,f,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<d.length;p++)h(d[p]/a,f[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,f,0,r,d,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=f[x]*v[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function rm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function am(i,t,e){let n=new WeakMap,s=new be;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,d=n.get(o);if(d===void 0||d.count!==u){let b=function(){T.dispose(),n.delete(o),o.removeEventListener("dispose",b)};d!==void 0&&d.texture.dispose();let f=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;f===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,P=1;y>t.maxTextureSize&&(P=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*P*4*u),T=new Hr(S,y,P,u);T.type=Fn,T.needsUpdate=!0;let R=_*4;for(let M=0;M<u;M++){let C=m[M],I=p[M],F=x[M],k=y*P*4*M;for(let V=0;V<C.count;V++){let N=V*R;f===!0&&(s.fromBufferAttribute(C,V),S[k+N+0]=s.x,S[k+N+1]=s.y,S[k+N+2]=s.z,S[k+N+3]=0),g===!0&&(s.fromBufferAttribute(I,V),S[k+N+4]=s.x,S[k+N+5]=s.y,S[k+N+6]=s.z,S[k+N+7]=0),v===!0&&(s.fromBufferAttribute(F,V),S[k+N+8]=s.x,S[k+N+9]=s.y,S[k+N+10]=s.z,S[k+N+11]=F.itemSize===4?s.w:1)}}d={count:u,texture:T,size:new Qt(y,P)},n.set(o,d),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let f=0;for(let v=0;v<h.length;v++)f+=h[v];let g=o.morphTargetsRelative?1:1-f;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",d.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",d.size)}return{update:r}}function om(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let d=l.skeleton;s.get(d)!==h&&(d.update(),s.set(d,h))}return u}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var Vn=class extends nn{constructor(t,e,n,s,r,a,o,l,h,c=os){if(c!==os&&c!==ps)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===os&&(n=cn),n===void 0&&c===ps&&(n=ds),super(null,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ae,this.minFilter=l!==void 0?l:Ae,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Oh=new nn,nh=new Vn(1,1),kh=new Hr,Bh=new nl,Vh=new Yr,ih=[],sh=[],rh=new Float32Array(16),ah=new Float32Array(9),oh=new Float32Array(4);function _s(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ih[s];if(r===void 0&&(r=new Float32Array(s),ih[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Pe(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ie(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function na(i,t){let e=sh[t];e===void 0&&(e=new Int32Array(t),sh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function lm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2fv(this.addr,t),Ie(e,t)}}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Pe(e,t))return;i.uniform3fv(this.addr,t),Ie(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4fv(this.addr,t),Ie(e,t)}}function fm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;oh.set(n),i.uniformMatrix2fv(this.addr,!1,oh),Ie(e,n)}}function dm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;ah.set(n),i.uniformMatrix3fv(this.addr,!1,ah),Ie(e,n)}}function pm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Pe(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ie(e,t)}else{if(Pe(e,n))return;rh.set(n),i.uniformMatrix4fv(this.addr,!1,rh),Ie(e,n)}}function mm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2iv(this.addr,t),Ie(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3iv(this.addr,t),Ie(e,t)}}function xm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4iv(this.addr,t),Ie(e,t)}}function ym(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function _m(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Pe(e,t))return;i.uniform2uiv(this.addr,t),Ie(e,t)}}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Pe(e,t))return;i.uniform3uiv(this.addr,t),Ie(e,t)}}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Pe(e,t))return;i.uniform4uiv(this.addr,t),Ie(e,t)}}function bm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(nh.compareFunction=Dh,r=nh):r=Oh,e.setTexture2D(t||r,s)}function Sm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Bh,s)}function Em(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Vh,s)}function Tm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||kh,s)}function Am(i){switch(i){case 5126:return lm;case 35664:return cm;case 35665:return hm;case 35666:return um;case 35674:return fm;case 35675:return dm;case 35676:return pm;case 5124:case 35670:return mm;case 35667:case 35671:return gm;case 35668:case 35672:return vm;case 35669:case 35673:return xm;case 5125:return ym;case 36294:return _m;case 36295:return Mm;case 36296:return wm;case 35678:case 36198:case 36298:case 36306:case 35682:return bm;case 35679:case 36299:case 36307:return Sm;case 35680:case 36300:case 36308:case 36293:return Em;case 36289:case 36303:case 36311:case 36292:return Tm}}function Rm(i,t){i.uniform1fv(this.addr,t)}function Cm(i,t){let e=_s(t,this.size,2);i.uniform2fv(this.addr,e)}function Pm(i,t){let e=_s(t,this.size,3);i.uniform3fv(this.addr,e)}function Im(i,t){let e=_s(t,this.size,4);i.uniform4fv(this.addr,e)}function Lm(i,t){let e=_s(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Dm(i,t){let e=_s(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Nm(i,t){let e=_s(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Um(i,t){i.uniform1iv(this.addr,t)}function Fm(i,t){i.uniform2iv(this.addr,t)}function zm(i,t){i.uniform3iv(this.addr,t)}function Om(i,t){i.uniform4iv(this.addr,t)}function km(i,t){i.uniform1uiv(this.addr,t)}function Bm(i,t){i.uniform2uiv(this.addr,t)}function Vm(i,t){i.uniform3uiv(this.addr,t)}function Hm(i,t){i.uniform4uiv(this.addr,t)}function Gm(i,t,e){let n=this.cache,s=t.length,r=na(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Oh,r[a])}function Wm(i,t,e){let n=this.cache,s=t.length,r=na(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Bh,r[a])}function Xm(i,t,e){let n=this.cache,s=t.length,r=na(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Vh,r[a])}function qm(i,t,e){let n=this.cache,s=t.length,r=na(e,s);Pe(n,r)||(i.uniform1iv(this.addr,r),Ie(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||kh,r[a])}function Ym(i){switch(i){case 5126:return Rm;case 35664:return Cm;case 35665:return Pm;case 35666:return Im;case 35674:return Lm;case 35675:return Dm;case 35676:return Nm;case 5124:case 35670:return Um;case 35667:case 35671:return Fm;case 35668:case 35672:return zm;case 35669:case 35673:return Om;case 5125:return km;case 36294:return Bm;case 36295:return Vm;case 36296:return Hm;case 35678:case 36198:case 36298:case 36306:case 35682:return Gm;case 35679:case 36299:case 36307:return Wm;case 35680:case 36300:case 36308:case 36293:return Xm;case 36289:case 36303:case 36311:case 36292:return qm}}var al=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Am(e.type)}},ol=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Ym(e.type)}},ll=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},uo=/(\w+)(\])?(\[|\.)?/g;function lh(i,t){i.seq.push(t),i.map[t.id]=t}function Km(i,t,e){let n=i.name,s=n.length;for(uo.lastIndex=0;;){let r=uo.exec(n),a=uo.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){lh(e,h===void 0?new al(o,i,t):new ol(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new ll(o),lh(e,u)),e=u}}}var cs=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Km(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function ch(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var $m=37297,Zm=0;function Jm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var hh=new qt;function jm(i){ne._getMatrix(hh,ne.workingColorSpace,i);let t=`mat3( ${hh.elements.map(e=>e.toFixed(4))} )`;switch(ne.getTransfer(i)){case ea:return[t,"LinearTransferOETF"];case ue:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function uh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Jm(i.getShaderSource(t),a)}else return s}function Qm(i,t){let e=jm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function tg(i,t){let e;switch(t){case Sf:e="Linear";break;case Ef:e="Reinhard";break;case Tf:e="Cineon";break;case Af:e="ACESFilmic";break;case Cf:e="AgX";break;case Pf:e="Neutral";break;case Rf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Ir=new D;function eg(){ne.getLuminanceCoefficients(Ir);let i=Ir.x.toFixed(4),t=Ir.y.toFixed(4),e=Ir.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function ng(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Bs).join(`
`)}function ig(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function sg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Bs(i){return i!==""}function fh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function dh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var rg=/^[ \t]*#include +<([\w\d./]+)>/gm;function cl(i){return i.replace(rg,og)}var ag=new Map;function og(i,t){let e=$t[t];if(e===void 0){let n=ag.get(t);if(n!==void 0)e=$t[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return cl(e)}var lg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function ph(i){return i.replace(lg,cg)}function cg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function mh(i){let t=`precision ${i.precision} float;
	precision ${i.precision} int;
	precision ${i.precision} sampler2D;
	precision ${i.precision} samplerCube;
	precision ${i.precision} sampler3D;
	precision ${i.precision} sampler2DArray;
	precision ${i.precision} sampler2DShadow;
	precision ${i.precision} samplerCubeShadow;
	precision ${i.precision} sampler2DArrayShadow;
	precision ${i.precision} isampler2D;
	precision ${i.precision} isampler3D;
	precision ${i.precision} isamplerCube;
	precision ${i.precision} isampler2DArray;
	precision ${i.precision} usampler2D;
	precision ${i.precision} usampler3D;
	precision ${i.precision} usamplerCube;
	precision ${i.precision} usampler2DArray;
	`;return i.precision==="highp"?t+=`
#define HIGH_PRECISION`:i.precision==="mediump"?t+=`
#define MEDIUM_PRECISION`:i.precision==="lowp"&&(t+=`
#define LOW_PRECISION`),t}function hg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===_h?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===nf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Nn&&(t="SHADOWMAP_TYPE_VSM"),t}function ug(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case us:case fs:t="ENVMAP_TYPE_CUBE";break;case ta:t="ENVMAP_TYPE_CUBE_UV";break}return t}function fg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case fs:t="ENVMAP_MODE_REFRACTION";break}return t}function dg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Mh:t="ENVMAP_BLENDING_MULTIPLY";break;case wf:t="ENVMAP_BLENDING_MIX";break;case bf:t="ENVMAP_BLENDING_ADD";break}return t}function pg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function mg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=hg(e),h=ug(e),c=fg(e),u=dg(e),d=pg(e),f=ng(e),g=ig(r),v=s.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Bs).join(`
`),p.length>0&&(p+=`
`)):(m=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Bs).join(`
`),p=[mh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",d?"#define CUBEUV_TEXEL_WIDTH "+d.texelWidth:"",d?"#define CUBEUV_TEXEL_HEIGHT "+d.texelHeight:"",d?"#define CUBEUV_MAX_MIP "+d.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ri?"#define TONE_MAPPING":"",e.toneMapping!==ri?$t.tonemapping_pars_fragment:"",e.toneMapping!==ri?tg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",$t.colorspace_pars_fragment,Qm("linearToOutputTexel",e.outputColorSpace),eg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Bs).join(`
`)),a=cl(a),a=fh(a,e),a=dh(a,e),o=cl(o),o=fh(o,e),o=dh(o,e),a=ph(a),o=ph(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[f,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Cc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Cc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+m+a,y=x+p+o,P=ch(s,s.VERTEX_SHADER,_),S=ch(s,s.FRAGMENT_SHADER,y);s.attachShader(v,P),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function T(C){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(v).trim(),F=s.getShaderInfoLog(P).trim(),k=s.getShaderInfoLog(S).trim(),V=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(V=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,S);else{let q=uh(s,P,"vertex"),H=uh(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+q+`
`+H)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(F===""||k==="")&&(N=!1);N&&(C.diagnostics={runnable:V,programLog:I,vertexShader:{log:F,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(P),s.deleteShader(S),R=new cs(s,v),b=sg(s,v)}let R;this.getUniforms=function(){return R===void 0&&T(this),R};let b;this.getAttributes=function(){return b===void 0&&T(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,$m)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=Zm++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=S,this}var gg=0,hl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ul(t),e.set(t,n)),n}},ul=class{constructor(t){this.id=gg++,this.code=t,this.usedTimes=0}};function vg(i,t,e,n,s,r,a){let o=new Gr,l=new hl,h=new Set,c=[],u=s.logarithmicDepthBuffer,d=s.vertexTextures,f=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return h.add(b),b===0?"uv":`uv${b}`}function m(b,M,C,I,F){let k=I.fog,V=F.geometry,N=b.isMeshStandardMaterial?I.environment:null,q=(b.isMeshStandardMaterial?e:t).get(b.envMap||N),H=q&&q.mapping===ta?q.image.height:null,Q=g[b.type];b.precision!==null&&(f=s.getMaxPrecision(b.precision),f!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",f,"instead."));let it=V.morphAttributes.position||V.morphAttributes.normal||V.morphAttributes.color,lt=it!==void 0?it.length:0,Ct=0;V.morphAttributes.position!==void 0&&(Ct=1),V.morphAttributes.normal!==void 0&&(Ct=2),V.morphAttributes.color!==void 0&&(Ct=3);let Rt,W,tt,ot;if(Q){let le=wn[Q];Rt=le.vertexShader,W=le.fragmentShader}else Rt=b.vertexShader,W=b.fragmentShader,l.update(b),tt=l.getVertexShaderID(b),ot=l.getFragmentShaderID(b);let K=i.getRenderTarget(),pt=i.state.buffers.depth.getReversed(),gt=F.isInstancedMesh===!0,zt=F.isBatchedMesh===!0,Yt=!!b.map,dt=!!b.matcap,Ft=!!q,L=!!b.aoMap,Zt=!!b.lightMap,ht=!!b.bumpMap,wt=!!b.normalMap,ut=!!b.displacementMap,Nt=!!b.emissiveMap,bt=!!b.metalnessMap,A=!!b.roughnessMap,w=b.anisotropy>0,B=b.clearcoat>0,J=b.dispersion>0,j=b.iridescence>0,Z=b.sheen>0,St=b.transmission>0,ct=w&&!!b.anisotropyMap,vt=B&&!!b.clearcoatMap,Jt=B&&!!b.clearcoatNormalMap,rt=B&&!!b.clearcoatRoughnessMap,Et=j&&!!b.iridescenceMap,kt=j&&!!b.iridescenceThicknessMap,Ht=Z&&!!b.sheenColorMap,Tt=Z&&!!b.sheenRoughnessMap,ee=!!b.specularMap,Kt=!!b.specularColorMap,pe=!!b.specularIntensityMap,U=St&&!!b.transmissionMap,mt=St&&!!b.thicknessMap,$=!!b.gradientMap,nt=!!b.alphaMap,_t=b.alphaTest>0,xt=!!b.alphaHash,Wt=!!b.extensions,Me=ri;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Me=i.toneMapping);let Oe={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:Rt,fragmentShader:W,defines:b.defines,customVertexShaderID:tt,customFragmentShaderID:ot,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:f,batching:zt,batchingColor:zt&&F._colorsTexture!==null,instancing:gt,instancingColor:gt&&F.instanceColor!==null,instancingMorph:gt&&F.morphTexture!==null,supportsVertexTextures:d,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:hi,alphaToCoverage:!!b.alphaToCoverage,map:Yt,matcap:dt,envMap:Ft,envMapMode:Ft&&q.mapping,envMapCubeUVHeight:H,aoMap:L,lightMap:Zt,bumpMap:ht,normalMap:wt,displacementMap:d&&ut,emissiveMap:Nt,normalMapObjectSpace:wt&&b.normalMapType===Uf,normalMapTangentSpace:wt&&b.normalMapType===Nf,metalnessMap:bt,roughnessMap:A,anisotropy:w,anisotropyMap:ct,clearcoat:B,clearcoatMap:vt,clearcoatNormalMap:Jt,clearcoatRoughnessMap:rt,dispersion:J,iridescence:j,iridescenceMap:Et,iridescenceThicknessMap:kt,sheen:Z,sheenColorMap:Ht,sheenRoughnessMap:Tt,specularMap:ee,specularColorMap:Kt,specularIntensityMap:pe,transmission:St,transmissionMap:U,thicknessMap:mt,gradientMap:$,opaque:b.transparent===!1&&b.blending===as&&b.alphaToCoverage===!1,alphaMap:nt,alphaTest:_t,alphaHash:xt,combine:b.combine,mapUv:Yt&&v(b.map.channel),aoMapUv:L&&v(b.aoMap.channel),lightMapUv:Zt&&v(b.lightMap.channel),bumpMapUv:ht&&v(b.bumpMap.channel),normalMapUv:wt&&v(b.normalMap.channel),displacementMapUv:ut&&v(b.displacementMap.channel),emissiveMapUv:Nt&&v(b.emissiveMap.channel),metalnessMapUv:bt&&v(b.metalnessMap.channel),roughnessMapUv:A&&v(b.roughnessMap.channel),anisotropyMapUv:ct&&v(b.anisotropyMap.channel),clearcoatMapUv:vt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Jt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:rt&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Et&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:kt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Tt&&v(b.sheenRoughnessMap.channel),specularMapUv:ee&&v(b.specularMap.channel),specularColorMapUv:Kt&&v(b.specularColorMap.channel),specularIntensityMapUv:pe&&v(b.specularIntensityMap.channel),transmissionMapUv:U&&v(b.transmissionMap.channel),thicknessMapUv:mt&&v(b.thicknessMap.channel),alphaMapUv:nt&&v(b.alphaMap.channel),vertexTangents:!!V.attributes.tangent&&(wt||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!V.attributes.color&&V.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!V.attributes.uv&&(Yt||nt),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:pt,skinning:F.isSkinnedMesh===!0,morphTargets:V.morphAttributes.position!==void 0,morphNormals:V.morphAttributes.normal!==void 0,morphColors:V.morphAttributes.color!==void 0,morphTargetsCount:lt,morphTextureStride:Ct,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Me,decodeVideoTexture:Yt&&b.map.isVideoTexture===!0&&ne.getTransfer(b.map.colorSpace)===ue,decodeVideoTextureEmissive:Nt&&b.emissiveMap.isVideoTexture===!0&&ne.getTransfer(b.emissiveMap.colorSpace)===ue,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===_e,flipSided:b.side===He,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Wt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Wt&&b.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Oe.vertexUv1s=h.has(1),Oe.vertexUv2s=h.has(2),Oe.vertexUv3s=h.has(3),h.clear(),Oe}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(x(M,b),_(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function x(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let M=g[b.type],C;if(M){let I=wn[M];C=od.clone(I.uniforms)}else C=b.uniforms;return C}function P(b,M){let C;for(let I=0,F=c.length;I<F;I++){let k=c[I];if(k.cacheKey===M){C=k,++C.usedTimes;break}}return C===void 0&&(C=new mg(i,M,b,r),c.push(C)),C}function S(b){if(--b.usedTimes===0){let M=c.indexOf(b);c[M]=c[c.length-1],c.pop(),b.destroy()}}function T(b){l.remove(b)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:S,releaseShaderCache:T,programs:c,dispose:R}}function xg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function yg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function gh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function vh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,d,f,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:d,material:f,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=d,p.material=f,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?n.push(p):f.transparent===!0?s.push(p):e.push(p)}function l(u,d,f,g,v,m){let p=a(u,d,f,g,v,m);f.transmission>0?n.unshift(p):f.transparent===!0?s.unshift(p):e.unshift(p)}function h(u,d){e.length>1&&e.sort(u||yg),n.length>1&&n.sort(d||gh),s.length>1&&s.sort(d||gh)}function c(){for(let u=t,d=i.length;u<d;u++){let f=i[u];if(f.id===null)break;f.id=null,f.object=null,f.geometry=null,f.material=null,f.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function _g(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new vh,i.set(n,[a])):s>=r.length?(a=new vh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Mg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Bt};break;case"SpotLight":e={position:new D,direction:new D,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function wg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Qt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var bg=0;function Sg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Eg(i){let t=new Mg,e=wg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new D);let s=new D,r=new ie,a=new ie;function o(h){let c=0,u=0,d=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let f=0,g=0,v=0,m=0,p=0,x=0,_=0,y=0,P=0,S=0,T=0;h.sort(Sg);for(let b=0,M=h.length;b<M;b++){let C=h[b],I=C.color,F=C.intensity,k=C.distance,V=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)c+=I.r*F,u+=I.g*F,d+=I.b*F;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],F);T++}else if(C.isDirectionalLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,H=e.get(C);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,n.directionalShadow[f]=H,n.directionalShadowMap[f]=V,n.directionalShadowMatrix[f]=C.shadow.matrix,x++}n.directional[f]=N,f++}else if(C.isSpotLight){let N=t.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(I).multiplyScalar(F),N.distance=k,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[v]=N;let q=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,q.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[v]=q.matrix,C.castShadow){let H=e.get(C);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=V,y++}v++}else if(C.isRectAreaLight){let N=t.get(C);N.color.copy(I).multiplyScalar(F),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=N,m++}else if(C.isPointLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let q=C.shadow,H=e.get(C);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,H.shadowCameraNear=q.camera.near,H.shadowCameraFar=q.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=V,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=N,g++}else if(C.isHemisphereLight){let N=t.get(C);N.skyColor.copy(C.color).multiplyScalar(F),N.groundColor.copy(C.groundColor).multiplyScalar(F),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ft.LTC_FLOAT_1,n.rectAreaLTC2=ft.LTC_FLOAT_2):(n.rectAreaLTC1=ft.LTC_HALF_1,n.rectAreaLTC2=ft.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=d;let R=n.hash;(R.directionalLength!==f||R.pointLength!==g||R.spotLength!==v||R.rectAreaLength!==m||R.hemiLength!==p||R.numDirectionalShadows!==x||R.numPointShadows!==_||R.numSpotShadows!==y||R.numSpotMaps!==P||R.numLightProbes!==T)&&(n.directional.length=f,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+P-S,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=T,R.directionalLength=f,R.pointLength=g,R.spotLength=v,R.rectAreaLength=m,R.hemiLength=p,R.numDirectionalShadows=x,R.numPointShadows=_,R.numSpotShadows=y,R.numSpotMaps=P,R.numLightProbes=T,n.version=bg++)}function l(h,c){let u=0,d=0,f=0,g=0,v=0,m=c.matrixWorldInverse;for(let p=0,x=h.length;p<x;p++){let _=h[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=n.spot[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),f++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let y=n.point[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),d++}else if(_.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function xh(i){let t=new Eg(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function a(c){n.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Tg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new xh(i),t.set(s,[o])):r>=a.length?(o=new xh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var fl=class extends ms{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Lf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},dl=class extends ms{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Ag=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Rg=`uniform sampler2D shadow_pass;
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
}`;function Cg(i,t,e){let n=new Kr,s=new Qt,r=new Qt,a=new be,o=new fl({depthPacking:Df}),l=new dl,h={},c=e.maxTextureSize,u={[ai]:He,[He]:ai,[_e]:_e},d=new te({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Qt},radius:{value:4}},vertexShader:Ag,fragmentShader:Rg}),f=d.clone();f.defines.HORIZONTAL_PASS=1;let g=new Se;g.setAttribute("position",new xe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new jt(g,d),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=_h;let p=this.type;this.render=function(S,T,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(si),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let F=p!==Nn&&this.type===Nn,k=p===Nn&&this.type!==Nn;for(let V=0,N=S.length;V<N;V++){let q=S[V],H=q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Q=H.getFrameExtents();if(s.multiply(Q),r.copy(H.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y)),H.map===null||F===!0||k===!0){let lt=this.type!==Nn?{minFilter:Ae,magFilter:Ae}:{};H.map!==null&&H.map.dispose(),H.map=new Ue(s.x,s.y,lt),H.map.texture.name=q.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let it=H.getViewportCount();for(let lt=0;lt<it;lt++){let Ct=H.getViewport(lt);a.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),I.viewport(a),H.updateMatrices(q,lt),n=H.getFrustum(),y(T,R,H.camera,q,this.type)}H.isPointLightShadow!==!0&&this.type===Nn&&x(H,R),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,C)};function x(S,T){let R=t.update(v);d.defines.VSM_SAMPLES!==S.blurSamples&&(d.defines.VSM_SAMPLES=S.blurSamples,f.defines.VSM_SAMPLES=S.blurSamples,d.needsUpdate=!0,f.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ue(s.x,s.y)),d.uniforms.shadow_pass.value=S.map.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(T,null,R,d,v,null),f.uniforms.shadow_pass.value=S.mapPass.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(T,null,R,f,v,null)}function _(S,T,R,b){let M=null,C=R.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)M=C;else if(M=R.isPointLight===!0?l:o,i.localClippingEnabled&&T.clipShadows===!0&&Array.isArray(T.clippingPlanes)&&T.clippingPlanes.length!==0||T.displacementMap&&T.displacementScale!==0||T.alphaMap&&T.alphaTest>0||T.map&&T.alphaTest>0){let I=M.uuid,F=T.uuid,k=h[I];k===void 0&&(k={},h[I]=k);let V=k[F];V===void 0&&(V=M.clone(),k[F]=V,T.addEventListener("dispose",P)),M=V}if(M.visible=T.visible,M.wireframe=T.wireframe,b===Nn?M.side=T.shadowSide!==null?T.shadowSide:T.side:M.side=T.shadowSide!==null?T.shadowSide:u[T.side],M.alphaMap=T.alphaMap,M.alphaTest=T.alphaTest,M.map=T.map,M.clipShadows=T.clipShadows,M.clippingPlanes=T.clippingPlanes,M.clipIntersection=T.clipIntersection,M.displacementMap=T.displacementMap,M.displacementScale=T.displacementScale,M.displacementBias=T.displacementBias,M.wireframeLinewidth=T.wireframeLinewidth,M.linewidth=T.linewidth,R.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=i.properties.get(M);I.light=R}return M}function y(S,T,R,b,M){if(S.visible===!1)return;if(S.layers.test(T.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Nn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,S.matrixWorld);let F=t.update(S),k=S.material;if(Array.isArray(k)){let V=F.groups;for(let N=0,q=V.length;N<q;N++){let H=V[N],Q=k[H.materialIndex];if(Q&&Q.visible){let it=_(S,Q,b,M);S.onBeforeShadow(i,S,T,R,F,it,H),i.renderBufferDirect(R,null,F,it,S,H),S.onAfterShadow(i,S,T,R,F,it,H)}}}else if(k.visible){let V=_(S,k,b,M);S.onBeforeShadow(i,S,T,R,F,V,null),i.renderBufferDirect(R,null,F,V,S,null),S.onAfterShadow(i,S,T,R,F,V,null)}}let I=S.children;for(let F=0,k=I.length;F<k;F++)y(I[F],T,R,b,M)}function P(S){S.target.removeEventListener("dispose",P);for(let R in h){let b=h[R],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Pg={[mo]:go,[vo]:_o,[xo]:Mo,[hs]:yo,[go]:mo,[_o]:vo,[Mo]:xo,[yo]:hs};function Ig(i,t){function e(){let U=!1,mt=new be,$=null,nt=new be(0,0,0,0);return{setMask:function(_t){$!==_t&&!U&&(i.colorMask(_t,_t,_t,_t),$=_t)},setLocked:function(_t){U=_t},setClear:function(_t,xt,Wt,Me,Oe){Oe===!0&&(_t*=Me,xt*=Me,Wt*=Me),mt.set(_t,xt,Wt,Me),nt.equals(mt)===!1&&(i.clearColor(_t,xt,Wt,Me),nt.copy(mt))},reset:function(){U=!1,$=null,nt.set(-1,0,0,0)}}}function n(){let U=!1,mt=!1,$=null,nt=null,_t=null;return{setReversed:function(xt){if(mt!==xt){let Wt=t.get("EXT_clip_control");mt?Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.ZERO_TO_ONE_EXT):Wt.clipControlEXT(Wt.LOWER_LEFT_EXT,Wt.NEGATIVE_ONE_TO_ONE_EXT);let Me=_t;_t=null,this.setClear(Me)}mt=xt},getReversed:function(){return mt},setTest:function(xt){xt?K(i.DEPTH_TEST):pt(i.DEPTH_TEST)},setMask:function(xt){$!==xt&&!U&&(i.depthMask(xt),$=xt)},setFunc:function(xt){if(mt&&(xt=Pg[xt]),nt!==xt){switch(xt){case mo:i.depthFunc(i.NEVER);break;case go:i.depthFunc(i.ALWAYS);break;case vo:i.depthFunc(i.LESS);break;case hs:i.depthFunc(i.LEQUAL);break;case xo:i.depthFunc(i.EQUAL);break;case yo:i.depthFunc(i.GEQUAL);break;case _o:i.depthFunc(i.GREATER);break;case Mo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=xt}},setLocked:function(xt){U=xt},setClear:function(xt){_t!==xt&&(mt&&(xt=1-xt),i.clearDepth(xt),_t=xt)},reset:function(){U=!1,$=null,nt=null,_t=null,mt=!1}}}function s(){let U=!1,mt=null,$=null,nt=null,_t=null,xt=null,Wt=null,Me=null,Oe=null;return{setTest:function(le){U||(le?K(i.STENCIL_TEST):pt(i.STENCIL_TEST))},setMask:function(le){mt!==le&&!U&&(i.stencilMask(le),mt=le)},setFunc:function(le,fn,An){($!==le||nt!==fn||_t!==An)&&(i.stencilFunc(le,fn,An),$=le,nt=fn,_t=An)},setOp:function(le,fn,An){(xt!==le||Wt!==fn||Me!==An)&&(i.stencilOp(le,fn,An),xt=le,Wt=fn,Me=An)},setLocked:function(le){U=le},setClear:function(le){Oe!==le&&(i.clearStencil(le),Oe=le)},reset:function(){U=!1,mt=null,$=null,nt=null,_t=null,xt=null,Wt=null,Me=null,Oe=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,h=new WeakMap,c={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,P=null,S=null,T=new Bt(0,0,0),R=0,b=!1,M=null,C=null,I=null,F=null,k=null,V=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,q=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=q>=2);let Q=null,it={},lt=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),Rt=new be().fromArray(lt),W=new be().fromArray(Ct);function tt(U,mt,$,nt){let _t=new Uint8Array(4),xt=i.createTexture();i.bindTexture(U,xt),i.texParameteri(U,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(U,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Wt=0;Wt<$;Wt++)U===i.TEXTURE_3D||U===i.TEXTURE_2D_ARRAY?i.texImage3D(mt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,_t):i.texImage2D(mt+Wt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,_t);return xt}let ot={};ot[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(hs),ht(!1),wt(Mc),K(i.CULL_FACE),L(si);function K(U){c[U]!==!0&&(i.enable(U),c[U]=!0)}function pt(U){c[U]!==!1&&(i.disable(U),c[U]=!1)}function gt(U,mt){return u[U]!==mt?(i.bindFramebuffer(U,mt),u[U]=mt,U===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=mt),U===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=mt),!0):!1}function zt(U,mt){let $=f,nt=!1;if(U){$=d.get(mt),$===void 0&&($=[],d.set(mt,$));let _t=U.textures;if($.length!==_t.length||$[0]!==i.COLOR_ATTACHMENT0){for(let xt=0,Wt=_t.length;xt<Wt;xt++)$[xt]=i.COLOR_ATTACHMENT0+xt;$.length=_t.length,nt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,nt=!0);nt&&i.drawBuffers($)}function Yt(U){return g!==U?(i.useProgram(U),g=U,!0):!1}let dt={[Ri]:i.FUNC_ADD,[rf]:i.FUNC_SUBTRACT,[af]:i.FUNC_REVERSE_SUBTRACT};dt[of]=i.MIN,dt[lf]=i.MAX;let Ft={[cf]:i.ZERO,[hf]:i.ONE,[uf]:i.SRC_COLOR,[fo]:i.SRC_ALPHA,[vf]:i.SRC_ALPHA_SATURATE,[mf]:i.DST_COLOR,[df]:i.DST_ALPHA,[ff]:i.ONE_MINUS_SRC_COLOR,[po]:i.ONE_MINUS_SRC_ALPHA,[gf]:i.ONE_MINUS_DST_COLOR,[pf]:i.ONE_MINUS_DST_ALPHA,[xf]:i.CONSTANT_COLOR,[yf]:i.ONE_MINUS_CONSTANT_COLOR,[_f]:i.CONSTANT_ALPHA,[Mf]:i.ONE_MINUS_CONSTANT_ALPHA};function L(U,mt,$,nt,_t,xt,Wt,Me,Oe,le){if(U===si){v===!0&&(pt(i.BLEND),v=!1);return}if(v===!1&&(K(i.BLEND),v=!0),U!==sf){if(U!==m||le!==b){if((p!==Ri||y!==Ri)&&(i.blendEquation(i.FUNC_ADD),p=Ri,y=Ri),le)switch(U){case as:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFunc(i.ONE,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}else switch(U){case as:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case wc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case bc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",U);break}x=null,_=null,P=null,S=null,T.set(0,0,0),R=0,m=U,b=le}return}_t=_t||mt,xt=xt||$,Wt=Wt||nt,(mt!==p||_t!==y)&&(i.blendEquationSeparate(dt[mt],dt[_t]),p=mt,y=_t),($!==x||nt!==_||xt!==P||Wt!==S)&&(i.blendFuncSeparate(Ft[$],Ft[nt],Ft[xt],Ft[Wt]),x=$,_=nt,P=xt,S=Wt),(Me.equals(T)===!1||Oe!==R)&&(i.blendColor(Me.r,Me.g,Me.b,Oe),T.copy(Me),R=Oe),m=U,b=!1}function Zt(U,mt){U.side===_e?pt(i.CULL_FACE):K(i.CULL_FACE);let $=U.side===He;mt&&($=!$),ht($),U.blending===as&&U.transparent===!1?L(si):L(U.blending,U.blendEquation,U.blendSrc,U.blendDst,U.blendEquationAlpha,U.blendSrcAlpha,U.blendDstAlpha,U.blendColor,U.blendAlpha,U.premultipliedAlpha),a.setFunc(U.depthFunc),a.setTest(U.depthTest),a.setMask(U.depthWrite),r.setMask(U.colorWrite);let nt=U.stencilWrite;o.setTest(nt),nt&&(o.setMask(U.stencilWriteMask),o.setFunc(U.stencilFunc,U.stencilRef,U.stencilFuncMask),o.setOp(U.stencilFail,U.stencilZFail,U.stencilZPass)),Nt(U.polygonOffset,U.polygonOffsetFactor,U.polygonOffsetUnits),U.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):pt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ht(U){M!==U&&(U?i.frontFace(i.CW):i.frontFace(i.CCW),M=U)}function wt(U){U!==tf?(K(i.CULL_FACE),U!==C&&(U===Mc?i.cullFace(i.BACK):U===ef?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):pt(i.CULL_FACE),C=U}function ut(U){U!==I&&(N&&i.lineWidth(U),I=U)}function Nt(U,mt,$){U?(K(i.POLYGON_OFFSET_FILL),(F!==mt||k!==$)&&(i.polygonOffset(mt,$),F=mt,k=$)):pt(i.POLYGON_OFFSET_FILL)}function bt(U){U?K(i.SCISSOR_TEST):pt(i.SCISSOR_TEST)}function A(U){U===void 0&&(U=i.TEXTURE0+V-1),Q!==U&&(i.activeTexture(U),Q=U)}function w(U,mt,$){$===void 0&&(Q===null?$=i.TEXTURE0+V-1:$=Q);let nt=it[$];nt===void 0&&(nt={type:void 0,texture:void 0},it[$]=nt),(nt.type!==U||nt.texture!==mt)&&(Q!==$&&(i.activeTexture($),Q=$),i.bindTexture(U,mt||ot[U]),nt.type=U,nt.texture=mt)}function B(){let U=it[Q];U!==void 0&&U.type!==void 0&&(i.bindTexture(U.type,null),U.type=void 0,U.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function St(){try{i.texSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function ct(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function vt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Jt(){try{i.texStorage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function rt(){try{i.texStorage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Et(){try{i.texImage2D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function kt(){try{i.texImage3D.apply(i,arguments)}catch(U){console.error("THREE.WebGLState:",U)}}function Ht(U){Rt.equals(U)===!1&&(i.scissor(U.x,U.y,U.z,U.w),Rt.copy(U))}function Tt(U){W.equals(U)===!1&&(i.viewport(U.x,U.y,U.z,U.w),W.copy(U))}function ee(U,mt){let $=h.get(mt);$===void 0&&($=new WeakMap,h.set(mt,$));let nt=$.get(U);nt===void 0&&(nt=i.getUniformBlockIndex(mt,U.name),$.set(U,nt))}function Kt(U,mt){let nt=h.get(mt).get(U);l.get(mt)!==nt&&(i.uniformBlockBinding(mt,nt,U.__bindingPointIndex),l.set(mt,nt))}function pe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},Q=null,it={},u={},d=new WeakMap,f=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,P=null,S=null,T=new Bt(0,0,0),R=0,b=!1,M=null,C=null,I=null,F=null,k=null,Rt.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:pt,bindFramebuffer:gt,drawBuffers:zt,useProgram:Yt,setBlending:L,setMaterial:Zt,setFlipSided:ht,setCullFace:wt,setLineWidth:ut,setPolygonOffset:Nt,setScissorTest:bt,activeTexture:A,bindTexture:w,unbindTexture:B,compressedTexImage2D:J,compressedTexImage3D:j,texImage2D:Et,texImage3D:kt,updateUBOMapping:ee,uniformBlockBinding:Kt,texStorage2D:Jt,texStorage3D:rt,texSubImage2D:Z,texSubImage3D:St,compressedTexSubImage2D:ct,compressedTexSubImage3D:vt,scissor:Ht,viewport:Tt,reset:pe}}function yh(i,t,e,n){let s=Lg(n);switch(e){case Th:return i*t;case Rh:return i*t;case Ch:return i*t*2;case Ph:return i*t/s.components*s.byteLength;case Ll:return i*t/s.components*s.byteLength;case Ih:return i*t*2/s.components*s.byteLength;case Dl:return i*t*2/s.components*s.byteLength;case Ah:return i*t*3/s.components*s.byteLength;case vn:return i*t*4/s.components*s.byteLength;case Nl:return i*t*4/s.components*s.byteLength;case Dr:case Nr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Ur:case Fr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ao:case Co:return Math.max(i,16)*Math.max(t,8)/4;case To:case Ro:return Math.max(i,8)*Math.max(t,8)/2;case Po:case Io:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Lo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Do:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case No:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Uo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Fo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case zo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Oo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case ko:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Bo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Vo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Ho:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Go:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Wo:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Xo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case qo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case zr:case Yo:case Ko:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Lh:case $o:return Math.ceil(i/4)*Math.ceil(t/4)*8;case Zo:case Jo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Lg(i){switch(i){case kn:case bh:return{byteLength:1,components:1};case Gs:case Sh:case zi:return{byteLength:2,components:1};case Pl:case Il:return{byteLength:2,components:4};case cn:case Cl:case Fn:return{byteLength:4,components:1};case Eh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Dg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Qt,c=new WeakMap,u,d=new WeakMap,f=!1;try{f=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(A,w){return f?new OffscreenCanvas(A,w):Br("canvas")}function v(A,w,B){let J=1,j=bt(A);if((j.width>B||j.height>B)&&(J=B/Math.max(j.width,j.height)),J<1)if(typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&A instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&A instanceof ImageBitmap||typeof VideoFrame<"u"&&A instanceof VideoFrame){let Z=Math.floor(J*j.width),St=Math.floor(J*j.height);u===void 0&&(u=g(Z,St));let ct=w?g(Z,St):u;return ct.width=Z,ct.height=St,ct.getContext("2d").drawImage(A,0,0,Z,St),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Z+"x"+St+")."),ct}else return"data"in A&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),A;return A}function m(A){return A.generateMipmaps}function p(A){i.generateMipmap(A)}function x(A){return A.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:A.isWebGL3DRenderTarget?i.TEXTURE_3D:A.isWebGLArrayRenderTarget||A.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(A,w,B,J,j=!1){if(A!==null){if(i[A]!==void 0)return i[A];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+A+"'")}let Z=w;if(w===i.RED&&(B===i.FLOAT&&(Z=i.R32F),B===i.HALF_FLOAT&&(Z=i.R16F),B===i.UNSIGNED_BYTE&&(Z=i.R8)),w===i.RED_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.R8UI),B===i.UNSIGNED_SHORT&&(Z=i.R16UI),B===i.UNSIGNED_INT&&(Z=i.R32UI),B===i.BYTE&&(Z=i.R8I),B===i.SHORT&&(Z=i.R16I),B===i.INT&&(Z=i.R32I)),w===i.RG&&(B===i.FLOAT&&(Z=i.RG32F),B===i.HALF_FLOAT&&(Z=i.RG16F),B===i.UNSIGNED_BYTE&&(Z=i.RG8)),w===i.RG_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RG8UI),B===i.UNSIGNED_SHORT&&(Z=i.RG16UI),B===i.UNSIGNED_INT&&(Z=i.RG32UI),B===i.BYTE&&(Z=i.RG8I),B===i.SHORT&&(Z=i.RG16I),B===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),B===i.UNSIGNED_INT&&(Z=i.RGB32UI),B===i.BYTE&&(Z=i.RGB8I),B===i.SHORT&&(Z=i.RGB16I),B===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(B===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),B===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),B===i.UNSIGNED_INT&&(Z=i.RGBA32UI),B===i.BYTE&&(Z=i.RGBA8I),B===i.SHORT&&(Z=i.RGBA16I),B===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&B===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),w===i.RGBA){let St=j?ea:ne.getTransfer(J);B===i.FLOAT&&(Z=i.RGBA32F),B===i.HALF_FLOAT&&(Z=i.RGBA16F),B===i.UNSIGNED_BYTE&&(Z=St===ue?i.SRGB8_ALPHA8:i.RGBA8),B===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),B===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(A,w){let B;return A?w===null||w===cn||w===ds?B=i.DEPTH24_STENCIL8:w===Fn?B=i.DEPTH32F_STENCIL8:w===Gs&&(B=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===cn||w===ds?B=i.DEPTH_COMPONENT24:w===Fn?B=i.DEPTH_COMPONENT32F:w===Gs&&(B=i.DEPTH_COMPONENT16),B}function P(A,w){return m(A)===!0||A.isFramebufferTexture&&A.minFilter!==Ae&&A.minFilter!==Ve?Math.log2(Math.max(w.width,w.height))+1:A.mipmaps!==void 0&&A.mipmaps.length>0?A.mipmaps.length:A.isCompressedTexture&&Array.isArray(A.image)?w.mipmaps.length:1}function S(A){let w=A.target;w.removeEventListener("dispose",S),R(w),w.isVideoTexture&&c.delete(w)}function T(A){let w=A.target;w.removeEventListener("dispose",T),M(w)}function R(A){let w=n.get(A);if(w.__webglInit===void 0)return;let B=A.source,J=d.get(B);if(J){let j=J[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(A),Object.keys(J).length===0&&d.delete(B)}n.remove(A)}function b(A){let w=n.get(A);i.deleteTexture(w.__webglTexture);let B=A.source,J=d.get(B);delete J[w.__cacheKey],a.memory.textures--}function M(A){let w=n.get(A);if(A.depthTexture&&(A.depthTexture.dispose(),n.remove(A.depthTexture)),A.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let j=0;j<w.__webglFramebuffer[J].length;j++)i.deleteFramebuffer(w.__webglFramebuffer[J][j]);else i.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)i.deleteFramebuffer(w.__webglFramebuffer[J]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let B=A.textures;for(let J=0,j=B.length;J<j;J++){let Z=n.get(B[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(B[J])}n.remove(A)}let C=0;function I(){C=0}function F(){let A=C;return A>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+A+" texture units while this GPU supports only "+s.maxTextures),C+=1,A}function k(A){let w=[];return w.push(A.wrapS),w.push(A.wrapT),w.push(A.wrapR||0),w.push(A.magFilter),w.push(A.minFilter),w.push(A.anisotropy),w.push(A.internalFormat),w.push(A.format),w.push(A.type),w.push(A.generateMipmaps),w.push(A.premultiplyAlpha),w.push(A.flipY),w.push(A.unpackAlignment),w.push(A.colorSpace),w.join()}function V(A,w){let B=n.get(A);if(A.isVideoTexture&&ut(A),A.isRenderTargetTexture===!1&&A.version>0&&B.__version!==A.version){let J=A.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(B,A,w);return}}e.bindTexture(i.TEXTURE_2D,B.__webglTexture,i.TEXTURE0+w)}function N(A,w){let B=n.get(A);if(A.version>0&&B.__version!==A.version){W(B,A,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,B.__webglTexture,i.TEXTURE0+w)}function q(A,w){let B=n.get(A);if(A.version>0&&B.__version!==A.version){W(B,A,w);return}e.bindTexture(i.TEXTURE_3D,B.__webglTexture,i.TEXTURE0+w)}function H(A,w){let B=n.get(A);if(A.version>0&&B.__version!==A.version){tt(B,A,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,B.__webglTexture,i.TEXTURE0+w)}let Q={[So]:i.REPEAT,[Ii]:i.CLAMP_TO_EDGE,[Eo]:i.MIRRORED_REPEAT},it={[Ae]:i.NEAREST,[If]:i.NEAREST_MIPMAP_NEAREST,[ur]:i.NEAREST_MIPMAP_LINEAR,[Ve]:i.LINEAR,[Fa]:i.LINEAR_MIPMAP_NEAREST,[Li]:i.LINEAR_MIPMAP_LINEAR},lt={[Ff]:i.NEVER,[Hf]:i.ALWAYS,[zf]:i.LESS,[Dh]:i.LEQUAL,[Of]:i.EQUAL,[Vf]:i.GEQUAL,[kf]:i.GREATER,[Bf]:i.NOTEQUAL};function Ct(A,w){if(w.type===Fn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ve||w.magFilter===Fa||w.magFilter===ur||w.magFilter===Li||w.minFilter===Ve||w.minFilter===Fa||w.minFilter===ur||w.minFilter===Li)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(A,i.TEXTURE_WRAP_S,Q[w.wrapS]),i.texParameteri(A,i.TEXTURE_WRAP_T,Q[w.wrapT]),(A===i.TEXTURE_3D||A===i.TEXTURE_2D_ARRAY)&&i.texParameteri(A,i.TEXTURE_WRAP_R,Q[w.wrapR]),i.texParameteri(A,i.TEXTURE_MAG_FILTER,it[w.magFilter]),i.texParameteri(A,i.TEXTURE_MIN_FILTER,it[w.minFilter]),w.compareFunction&&(i.texParameteri(A,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(A,i.TEXTURE_COMPARE_FUNC,lt[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Ae||w.minFilter!==ur&&w.minFilter!==Li||w.type===Fn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let B=t.get("EXT_texture_filter_anisotropic");i.texParameterf(A,B.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Rt(A,w){let B=!1;A.__webglInit===void 0&&(A.__webglInit=!0,w.addEventListener("dispose",S));let J=w.source,j=d.get(J);j===void 0&&(j={},d.set(J,j));let Z=k(w);if(Z!==A.__cacheKey){j[Z]===void 0&&(j[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,B=!0),j[Z].usedTimes++;let St=j[A.__cacheKey];St!==void 0&&(j[A.__cacheKey].usedTimes--,St.usedTimes===0&&b(w)),A.__cacheKey=Z,A.__webglTexture=j[Z].texture}return B}function W(A,w,B){let J=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=i.TEXTURE_3D);let j=Rt(A,w),Z=w.source;e.bindTexture(J,A.__webglTexture,i.TEXTURE0+B);let St=n.get(Z);if(Z.version!==St.__version||j===!0){e.activeTexture(i.TEXTURE0+B);let ct=ne.getPrimaries(ne.workingColorSpace),vt=w.colorSpace===ni?null:ne.getPrimaries(w.colorSpace),Jt=w.colorSpace===ni||ct===vt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Jt);let rt=v(w.image,!1,s.maxTextureSize);rt=Nt(w,rt);let Et=r.convert(w.format,w.colorSpace),kt=r.convert(w.type),Ht=_(w.internalFormat,Et,kt,w.colorSpace,w.isVideoTexture);Ct(J,w);let Tt,ee=w.mipmaps,Kt=w.isVideoTexture!==!0,pe=St.__version===void 0||j===!0,U=Z.dataReady,mt=P(w,rt);if(w.isDepthTexture)Ht=y(w.format===ps,w.type),pe&&(Kt?e.texStorage2D(i.TEXTURE_2D,1,Ht,rt.width,rt.height):e.texImage2D(i.TEXTURE_2D,0,Ht,rt.width,rt.height,0,Et,kt,null));else if(w.isDataTexture)if(ee.length>0){Kt&&pe&&e.texStorage2D(i.TEXTURE_2D,mt,Ht,ee[0].width,ee[0].height);for(let $=0,nt=ee.length;$<nt;$++)Tt=ee[$],Kt?U&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Tt.width,Tt.height,Et,kt,Tt.data):e.texImage2D(i.TEXTURE_2D,$,Ht,Tt.width,Tt.height,0,Et,kt,Tt.data);w.generateMipmaps=!1}else Kt?(pe&&e.texStorage2D(i.TEXTURE_2D,mt,Ht,rt.width,rt.height),U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,rt.width,rt.height,Et,kt,rt.data)):e.texImage2D(i.TEXTURE_2D,0,Ht,rt.width,rt.height,0,Et,kt,rt.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Kt&&pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Ht,ee[0].width,ee[0].height,rt.depth);for(let $=0,nt=ee.length;$<nt;$++)if(Tt=ee[$],w.format!==vn)if(Et!==null)if(Kt){if(U)if(w.layerUpdates.size>0){let _t=yh(Tt.width,Tt.height,w.format,w.type);for(let xt of w.layerUpdates){let Wt=Tt.data.subarray(xt*_t/Tt.data.BYTES_PER_ELEMENT,(xt+1)*_t/Tt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,xt,Tt.width,Tt.height,1,Et,Wt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Tt.width,Tt.height,rt.depth,Et,Tt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Ht,Tt.width,Tt.height,rt.depth,0,Tt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Kt?U&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,Tt.width,Tt.height,rt.depth,Et,kt,Tt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Ht,Tt.width,Tt.height,rt.depth,0,Et,kt,Tt.data)}else{Kt&&pe&&e.texStorage2D(i.TEXTURE_2D,mt,Ht,ee[0].width,ee[0].height);for(let $=0,nt=ee.length;$<nt;$++)Tt=ee[$],w.format!==vn?Et!==null?Kt?U&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,Tt.width,Tt.height,Et,Tt.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Ht,Tt.width,Tt.height,0,Tt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Kt?U&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Tt.width,Tt.height,Et,kt,Tt.data):e.texImage2D(i.TEXTURE_2D,$,Ht,Tt.width,Tt.height,0,Et,kt,Tt.data)}else if(w.isDataArrayTexture)if(Kt){if(pe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,mt,Ht,rt.width,rt.height,rt.depth),U)if(w.layerUpdates.size>0){let $=yh(rt.width,rt.height,w.format,w.type);for(let nt of w.layerUpdates){let _t=rt.data.subarray(nt*$/rt.data.BYTES_PER_ELEMENT,(nt+1)*$/rt.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,rt.width,rt.height,1,Et,kt,_t)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,rt.width,rt.height,rt.depth,Et,kt,rt.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,rt.width,rt.height,rt.depth,0,Et,kt,rt.data);else if(w.isData3DTexture)Kt?(pe&&e.texStorage3D(i.TEXTURE_3D,mt,Ht,rt.width,rt.height,rt.depth),U&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,rt.width,rt.height,rt.depth,Et,kt,rt.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,rt.width,rt.height,rt.depth,0,Et,kt,rt.data);else if(w.isFramebufferTexture){if(pe)if(Kt)e.texStorage2D(i.TEXTURE_2D,mt,Ht,rt.width,rt.height);else{let $=rt.width,nt=rt.height;for(let _t=0;_t<mt;_t++)e.texImage2D(i.TEXTURE_2D,_t,Ht,$,nt,0,Et,kt,null),$>>=1,nt>>=1}}else if(ee.length>0){if(Kt&&pe){let $=bt(ee[0]);e.texStorage2D(i.TEXTURE_2D,mt,Ht,$.width,$.height)}for(let $=0,nt=ee.length;$<nt;$++)Tt=ee[$],Kt?U&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Et,kt,Tt):e.texImage2D(i.TEXTURE_2D,$,Ht,Et,kt,Tt);w.generateMipmaps=!1}else if(Kt){if(pe){let $=bt(rt);e.texStorage2D(i.TEXTURE_2D,mt,Ht,$.width,$.height)}U&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Et,kt,rt)}else e.texImage2D(i.TEXTURE_2D,0,Ht,Et,kt,rt);m(w)&&p(J),St.__version=Z.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function tt(A,w,B){if(w.image.length!==6)return;let J=Rt(A,w),j=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,A.__webglTexture,i.TEXTURE0+B);let Z=n.get(j);if(j.version!==Z.__version||J===!0){e.activeTexture(i.TEXTURE0+B);let St=ne.getPrimaries(ne.workingColorSpace),ct=w.colorSpace===ni?null:ne.getPrimaries(w.colorSpace),vt=w.colorSpace===ni||St===ct?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,vt);let Jt=w.isCompressedTexture||w.image[0].isCompressedTexture,rt=w.image[0]&&w.image[0].isDataTexture,Et=[];for(let nt=0;nt<6;nt++)!Jt&&!rt?Et[nt]=v(w.image[nt],!0,s.maxCubemapSize):Et[nt]=rt?w.image[nt].image:w.image[nt],Et[nt]=Nt(w,Et[nt]);let kt=Et[0],Ht=r.convert(w.format,w.colorSpace),Tt=r.convert(w.type),ee=_(w.internalFormat,Ht,Tt,w.colorSpace),Kt=w.isVideoTexture!==!0,pe=Z.__version===void 0||J===!0,U=j.dataReady,mt=P(w,kt);Ct(i.TEXTURE_CUBE_MAP,w);let $;if(Jt){Kt&&pe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,ee,kt.width,kt.height);for(let nt=0;nt<6;nt++){$=Et[nt].mipmaps;for(let _t=0;_t<$.length;_t++){let xt=$[_t];w.format!==vn?Ht!==null?Kt?U&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,0,0,xt.width,xt.height,Ht,xt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,ee,xt.width,xt.height,0,xt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,0,0,xt.width,xt.height,Ht,Tt,xt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t,ee,xt.width,xt.height,0,Ht,Tt,xt.data)}}}else{if($=w.mipmaps,Kt&&pe){$.length>0&&mt++;let nt=bt(Et[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,mt,ee,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(rt){Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Et[nt].width,Et[nt].height,Ht,Tt,Et[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ee,Et[nt].width,Et[nt].height,0,Ht,Tt,Et[nt].data);for(let _t=0;_t<$.length;_t++){let Wt=$[_t].image[nt].image;Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,0,0,Wt.width,Wt.height,Ht,Tt,Wt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,ee,Wt.width,Wt.height,0,Ht,Tt,Wt.data)}}else{Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Ht,Tt,Et[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ee,Ht,Tt,Et[nt]);for(let _t=0;_t<$.length;_t++){let xt=$[_t];Kt?U&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,0,0,Ht,Tt,xt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,_t+1,ee,Ht,Tt,xt.image[nt])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),Z.__version=j.version,w.onUpdate&&w.onUpdate(w)}A.__version=w.version}function ot(A,w,B,J,j,Z){let St=r.convert(B.format,B.colorSpace),ct=r.convert(B.type),vt=_(B.internalFormat,St,ct,B.colorSpace),Jt=n.get(w),rt=n.get(B);if(rt.__renderTarget=w,!Jt.__hasExternalTextures){let Et=Math.max(1,w.width>>Z),kt=Math.max(1,w.height>>Z);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,Z,vt,Et,kt,w.depth,0,St,ct,null):e.texImage2D(j,Z,vt,Et,kt,0,St,ct,null)}e.bindFramebuffer(i.FRAMEBUFFER,A),wt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,j,rt.__webglTexture,0,ht(w)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,j,rt.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(A,w,B){if(i.bindRenderbuffer(i.RENDERBUFFER,A),w.depthBuffer){let J=w.depthTexture,j=J&&J.isDepthTexture?J.type:null,Z=y(w.stencilBuffer,j),St=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ct=ht(w);wt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ct,Z,w.width,w.height):B?i.renderbufferStorageMultisample(i.RENDERBUFFER,ct,Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,St,i.RENDERBUFFER,A)}else{let J=w.textures;for(let j=0;j<J.length;j++){let Z=J[j],St=r.convert(Z.format,Z.colorSpace),ct=r.convert(Z.type),vt=_(Z.internalFormat,St,ct,Z.colorSpace),Jt=ht(w);B&&wt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Jt,vt,w.width,w.height):wt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Jt,vt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,vt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function pt(A,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,A),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),V(w.depthTexture,0);let j=J.__webglTexture,Z=ht(w);if(w.depthTexture.format===os)wt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(w.depthTexture.format===ps)wt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function gt(A){let w=n.get(A),B=A.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==A.depthTexture){let J=A.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",j)};J.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=J}if(A.depthTexture&&!w.__autoAllocateDepthBuffer){if(B)throw new Error("target.depthTexture not supported in Cube render targets");pt(w.__webglFramebuffer,A)}else if(B){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=i.createRenderbuffer(),K(w.__webglDepthbuffer[J],A,!1);else{let j=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),K(w.__webglDepthbuffer,A,!1);else{let J=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,j)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(A,w,B){let J=n.get(A);w!==void 0&&ot(J.__webglFramebuffer,A,A.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),B!==void 0&&gt(A)}function Yt(A){let w=A.texture,B=n.get(A),J=n.get(w);A.addEventListener("dispose",T);let j=A.textures,Z=A.isWebGLCubeRenderTarget===!0,St=j.length>1;if(St||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=w.version,a.memory.textures++),Z){B.__webglFramebuffer=[];for(let ct=0;ct<6;ct++)if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer[ct]=[];for(let vt=0;vt<w.mipmaps.length;vt++)B.__webglFramebuffer[ct][vt]=i.createFramebuffer()}else B.__webglFramebuffer[ct]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){B.__webglFramebuffer=[];for(let ct=0;ct<w.mipmaps.length;ct++)B.__webglFramebuffer[ct]=i.createFramebuffer()}else B.__webglFramebuffer=i.createFramebuffer();if(St)for(let ct=0,vt=j.length;ct<vt;ct++){let Jt=n.get(j[ct]);Jt.__webglTexture===void 0&&(Jt.__webglTexture=i.createTexture(),a.memory.textures++)}if(A.samples>0&&wt(A)===!1){B.__webglMultisampledFramebuffer=i.createFramebuffer(),B.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,B.__webglMultisampledFramebuffer);for(let ct=0;ct<j.length;ct++){let vt=j[ct];B.__webglColorRenderbuffer[ct]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,B.__webglColorRenderbuffer[ct]);let Jt=r.convert(vt.format,vt.colorSpace),rt=r.convert(vt.type),Et=_(vt.internalFormat,Jt,rt,vt.colorSpace,A.isXRRenderTarget===!0),kt=ht(A);i.renderbufferStorageMultisample(i.RENDERBUFFER,kt,Et,A.width,A.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ct,i.RENDERBUFFER,B.__webglColorRenderbuffer[ct])}i.bindRenderbuffer(i.RENDERBUFFER,null),A.depthBuffer&&(B.__webglDepthRenderbuffer=i.createRenderbuffer(),K(B.__webglDepthRenderbuffer,A,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,w);for(let ct=0;ct<6;ct++)if(w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)ot(B.__webglFramebuffer[ct][vt],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,vt);else ot(B.__webglFramebuffer[ct],A,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ct,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(St){for(let ct=0,vt=j.length;ct<vt;ct++){let Jt=j[ct],rt=n.get(Jt);e.bindTexture(i.TEXTURE_2D,rt.__webglTexture),Ct(i.TEXTURE_2D,Jt),ot(B.__webglFramebuffer,A,Jt,i.COLOR_ATTACHMENT0+ct,i.TEXTURE_2D,0),m(Jt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ct=i.TEXTURE_2D;if((A.isWebGL3DRenderTarget||A.isWebGLArrayRenderTarget)&&(ct=A.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ct,J.__webglTexture),Ct(ct,w),w.mipmaps&&w.mipmaps.length>0)for(let vt=0;vt<w.mipmaps.length;vt++)ot(B.__webglFramebuffer[vt],A,w,i.COLOR_ATTACHMENT0,ct,vt);else ot(B.__webglFramebuffer,A,w,i.COLOR_ATTACHMENT0,ct,0);m(w)&&p(ct),e.unbindTexture()}A.depthBuffer&&gt(A)}function dt(A){let w=A.textures;for(let B=0,J=w.length;B<J;B++){let j=w[B];if(m(j)){let Z=x(A),St=n.get(j).__webglTexture;e.bindTexture(Z,St),p(Z),e.unbindTexture()}}}let Ft=[],L=[];function Zt(A){if(A.samples>0){if(wt(A)===!1){let w=A.textures,B=A.width,J=A.height,j=i.COLOR_BUFFER_BIT,Z=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,St=n.get(A),ct=w.length>1;if(ct)for(let vt=0;vt<w.length;vt++)e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,St.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglFramebuffer);for(let vt=0;vt<w.length;vt++){if(A.resolveDepthBuffer&&(A.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),A.stencilBuffer&&A.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ct){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let Jt=n.get(w[vt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Jt,0)}i.blitFramebuffer(0,0,B,J,0,0,B,J,j,i.NEAREST),l===!0&&(Ft.length=0,L.length=0,Ft.push(i.COLOR_ATTACHMENT0+vt),A.depthBuffer&&A.resolveDepthBuffer===!1&&(Ft.push(Z),L.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ft))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ct)for(let vt=0;vt<w.length;vt++){e.bindFramebuffer(i.FRAMEBUFFER,St.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.RENDERBUFFER,St.__webglColorRenderbuffer[vt]);let Jt=n.get(w[vt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,St.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+vt,i.TEXTURE_2D,Jt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,St.__webglMultisampledFramebuffer)}else if(A.depthBuffer&&A.resolveDepthBuffer===!1&&l){let w=A.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ht(A){return Math.min(s.maxSamples,A.samples)}function wt(A){let w=n.get(A);return A.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ut(A){let w=a.render.frame;c.get(A)!==w&&(c.set(A,w),A.update())}function Nt(A,w){let B=A.colorSpace,J=A.format,j=A.type;return A.isCompressedTexture===!0||A.isVideoTexture===!0||B!==hi&&B!==ni&&(ne.getTransfer(B)===ue?(J!==vn||j!==kn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",B)),w}function bt(A){return typeof HTMLImageElement<"u"&&A instanceof HTMLImageElement?(h.width=A.naturalWidth||A.width,h.height=A.naturalHeight||A.height):typeof VideoFrame<"u"&&A instanceof VideoFrame?(h.width=A.displayWidth,h.height=A.displayHeight):(h.width=A.width,h.height=A.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=I,this.setTexture2D=V,this.setTexture2DArray=N,this.setTexture3D=q,this.setTextureCube=H,this.rebindTextures=zt,this.setupRenderTarget=Yt,this.updateRenderTargetMipmap=dt,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=gt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=wt}function Ng(i,t){function e(n,s=ni){let r,a=ne.getTransfer(s);if(n===kn)return i.UNSIGNED_BYTE;if(n===Pl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Il)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Eh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===bh)return i.BYTE;if(n===Sh)return i.SHORT;if(n===Gs)return i.UNSIGNED_SHORT;if(n===Cl)return i.INT;if(n===cn)return i.UNSIGNED_INT;if(n===Fn)return i.FLOAT;if(n===zi)return i.HALF_FLOAT;if(n===Th)return i.ALPHA;if(n===Ah)return i.RGB;if(n===vn)return i.RGBA;if(n===Rh)return i.LUMINANCE;if(n===Ch)return i.LUMINANCE_ALPHA;if(n===os)return i.DEPTH_COMPONENT;if(n===ps)return i.DEPTH_STENCIL;if(n===Ph)return i.RED;if(n===Ll)return i.RED_INTEGER;if(n===Ih)return i.RG;if(n===Dl)return i.RG_INTEGER;if(n===Nl)return i.RGBA_INTEGER;if(n===Dr||n===Nr||n===Ur||n===Fr)if(a===ue)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Dr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Dr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Nr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===To||n===Ao||n===Ro||n===Co)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===To)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ao)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ro)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Co)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Po||n===Io||n===Lo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Po||n===Io)return a===ue?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Lo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===Do||n===No||n===Uo||n===Fo||n===zo||n===Oo||n===ko||n===Bo||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===Do)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===No)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Uo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Fo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===zo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Oo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===ko)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Bo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Vo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Ho)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Go)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Wo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Xo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===qo)return a===ue?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===zr||n===Yo||n===Ko)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===zr)return a===ue?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Yo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Ko)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Lh||n===$o||n===Zo||n===Jo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===zr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===$o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===Zo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Jo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ds?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var pl=class extends ze{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ii=class extends xn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Ug={type:"move"},Vs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ii,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ii,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ii,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(h,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],d=c.position.distanceTo(u.position),f=.02,g=.005;h.inputState.pinching&&d>f+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&d<=f-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Ug)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ii;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Fg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,zg=`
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

}`,ml=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new nn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new te({vertexShader:Fg,fragmentShader:zg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new jt(new Ni(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},gl=class extends oi{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,d=null,f=null,g=null,v=new ml,m=e.getContextAttributes(),p=null,x=null,_=[],y=[],P=new Qt,S=null,T=new ze;T.viewport=new be;let R=new ze;R.viewport=new be;let b=[T,R],M=new pl,C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let tt=_[W];return tt===void 0&&(tt=new Vs,_[W]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(W){let tt=_[W];return tt===void 0&&(tt=new Vs,_[W]=tt),tt.getGripSpace()},this.getHand=function(W){let tt=_[W];return tt===void 0&&(tt=new Vs,_[W]=tt),tt.getHandSpace()};function F(W){let tt=y.indexOf(W.inputSource);if(tt===-1)return;let ot=_[tt];ot!==void 0&&(ot.update(W.inputSource,W.frame,h||a),ot.dispatchEvent({type:W.type,data:W.inputSource}))}function k(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",V);for(let W=0;W<_.length;W++){let tt=y[W];tt!==null&&(y[W]=null,_[W].disconnect(tt))}C=null,I=null,v.reset(),t.setRenderTarget(p),f=null,d=null,u=null,s=null,x=null,Rt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(W){h=W},this.getBaseLayer=function(){return d!==null?d:f},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",k),s.addEventListener("inputsourceschange",V),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};f=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:f}),t.setPixelRatio(1),t.setSize(f.framebufferWidth,f.framebufferHeight,!1),x=new Ue(f.framebufferWidth,f.framebufferHeight,{format:vn,type:kn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,ot=null,K=null;m.depth&&(K=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?ps:os,ot=m.stencil?ds:cn);let pt={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};u=new XRWebGLBinding(s,e),d=u.createProjectionLayer(pt),s.updateRenderState({layers:[d]}),t.setPixelRatio(1),t.setSize(d.textureWidth,d.textureHeight,!1),x=new Ue(d.textureWidth,d.textureHeight,{format:vn,type:kn,depthTexture:new Vn(d.textureWidth,d.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:d.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Rt.setContext(s),Rt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function V(W){for(let tt=0;tt<W.removed.length;tt++){let ot=W.removed[tt],K=y.indexOf(ot);K>=0&&(y[K]=null,_[K].disconnect(ot))}for(let tt=0;tt<W.added.length;tt++){let ot=W.added[tt],K=y.indexOf(ot);if(K===-1){for(let gt=0;gt<_.length;gt++)if(gt>=y.length){y.push(ot),K=gt;break}else if(y[gt]===null){y[gt]=ot,K=gt;break}if(K===-1)break}let pt=_[K];pt&&pt.connect(ot)}}let N=new D,q=new D;function H(W,tt,ot){N.setFromMatrixPosition(tt.matrixWorld),q.setFromMatrixPosition(ot.matrixWorld);let K=N.distanceTo(q),pt=tt.projectionMatrix.elements,gt=ot.projectionMatrix.elements,zt=pt[14]/(pt[10]-1),Yt=pt[14]/(pt[10]+1),dt=(pt[9]+1)/pt[5],Ft=(pt[9]-1)/pt[5],L=(pt[8]-1)/pt[0],Zt=(gt[8]+1)/gt[0],ht=zt*L,wt=zt*Zt,ut=K/(-L+Zt),Nt=ut*-L;if(tt.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(Nt),W.translateZ(ut),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),pt[10]===-1)W.projectionMatrix.copy(tt.projectionMatrix),W.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let bt=zt+ut,A=Yt+ut,w=ht-Nt,B=wt+(K-Nt),J=dt*Yt/A*bt,j=Ft*Yt/A*bt;W.projectionMatrix.makePerspective(w,B,J,j,bt,A),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function Q(W,tt){tt===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(tt.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let tt=W.near,ot=W.far;v.texture!==null&&(v.depthNear>0&&(tt=v.depthNear),v.depthFar>0&&(ot=v.depthFar)),M.near=R.near=T.near=tt,M.far=R.far=T.far=ot,(C!==M.near||I!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,I=M.far),T.layers.mask=W.layers.mask|2,R.layers.mask=W.layers.mask|4,M.layers.mask=T.layers.mask|R.layers.mask;let K=W.parent,pt=M.cameras;Q(M,K);for(let gt=0;gt<pt.length;gt++)Q(pt[gt],K);pt.length===2?H(M,T,R):M.projectionMatrix.copy(T.projectionMatrix),it(W,M,K)};function it(W,tt,ot){ot===null?W.matrix.copy(tt.matrixWorld):(W.matrix.copy(ot.matrixWorld),W.matrix.invert(),W.matrix.multiply(tt.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(tt.projectionMatrix),W.projectionMatrixInverse.copy(tt.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Qo*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(d===null&&f===null))return l},this.setFoveation=function(W){l=W,d!==null&&(d.fixedFoveation=W),f!==null&&f.fixedFoveation!==void 0&&(f.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let lt=null;function Ct(W,tt){if(c=tt.getViewerPose(h||a),g=tt,c!==null){let ot=c.views;f!==null&&(t.setRenderTargetFramebuffer(x,f.framebuffer),t.setRenderTarget(x));let K=!1;ot.length!==M.cameras.length&&(M.cameras.length=0,K=!0);for(let gt=0;gt<ot.length;gt++){let zt=ot[gt],Yt=null;if(f!==null)Yt=f.getViewport(zt);else{let Ft=u.getViewSubImage(d,zt);Yt=Ft.viewport,gt===0&&(t.setRenderTargetTextures(x,Ft.colorTexture,d.ignoreDepthValues?void 0:Ft.depthStencilTexture),t.setRenderTarget(x))}let dt=b[gt];dt===void 0&&(dt=new ze,dt.layers.enable(gt),dt.viewport=new be,b[gt]=dt),dt.matrix.fromArray(zt.transform.matrix),dt.matrix.decompose(dt.position,dt.quaternion,dt.scale),dt.projectionMatrix.fromArray(zt.projectionMatrix),dt.projectionMatrixInverse.copy(dt.projectionMatrix).invert(),dt.viewport.set(Yt.x,Yt.y,Yt.width,Yt.height),gt===0&&(M.matrix.copy(dt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),K===!0&&M.cameras.push(dt)}let pt=s.enabledFeatures;if(pt&&pt.includes("depth-sensing")){let gt=u.getDepthInformation(ot[0]);gt&&gt.isValid&&gt.texture&&v.init(t,gt,s.renderState)}}for(let ot=0;ot<_.length;ot++){let K=y[ot],pt=_[ot];K!==null&&pt!==void 0&&pt.update(K,tt,h||a)}lt&&lt(W,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Rt=new zh;Rt.setAnimationLoop(Ct),this.setAnimationLoop=function(W){lt=W},this.dispose=function(){}}},Ti=new Bn,Og=new ie;function kg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Fh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),c(m,p)):p.isMeshStandardMaterial?(r(m,p),d(m,p),p.isMeshPhysicalMaterial&&f(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,_):p.isSpriteMaterial?h(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===He&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===He&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,Ti.copy(y),Ti.x*=-1,Ti.y*=-1,Ti.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Ti.y*=-1,Ti.z*=-1),m.envMapRotation.value.setFromMatrix4(Og.makeRotationFromEuler(Ti)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function d(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function f(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===He&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Bg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let y=_.program;n.uniformBlockBinding(x,y)}function h(x,_){let y=s[x.id];y===void 0&&(g(x),y=c(x),s[x.id]=y,x.addEventListener("dispose",m));let P=_.program;n.updateUBOMapping(x,P);let S=t.render.frame;r[x.id]!==S&&(d(x),r[x.id]=S)}function c(x){let _=u();x.__bindingPointIndex=_;let y=i.createBuffer(),P=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,P,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function d(x){let _=s[x.id],y=x.uniforms,P=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,T=y.length;S<T;S++){let R=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,M=R.length;b<M;b++){let C=R[b];if(f(C,S,b,P)===!0){let I=C.__offset,F=Array.isArray(C.value)?C.value:[C.value],k=0;for(let V=0;V<F.length;V++){let N=F[V],q=v(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,I+k,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,k),k+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function f(x,_,y,P){let S=x.value,T=_+"_"+y;if(P[T]===void 0)return typeof S=="number"||typeof S=="boolean"?P[T]=S:P[T]=S.clone(),!0;{let R=P[T];if(typeof S=="number"||typeof S=="boolean"){if(R!==S)return P[T]=S,!0}else if(R.equals(S)===!1)return R.copy(S),!0}return!1}function g(x){let _=x.uniforms,y=0,P=16;for(let T=0,R=_.length;T<R;T++){let b=Array.isArray(_[T])?_[T]:[_[T]];for(let M=0,C=b.length;M<C;M++){let I=b[M],F=Array.isArray(I.value)?I.value:[I.value];for(let k=0,V=F.length;k<V;k++){let N=F[k],q=v(N),H=y%P,Q=H%q.boundary,it=H+Q;y+=Q,it!==0&&P-it<q.storage&&(y+=P-it),I.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=q.storage}}}let S=y%P;return S>0&&(y+=P-S),x.__size=y,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:h,dispose:p}}var Zr=class{constructor(t={}){let{canvas:e=Wf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:d=!1}=t;this.isWebGLRenderer=!0;let f;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");f=n.getContextAttributes().alpha}else f=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,x=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=ln,this.toneMapping=ri,this.toneMappingExposure=1;let y=this,P=!1,S=0,T=0,R=null,b=-1,M=null,C=new be,I=new be,F=null,k=new Bt(0),V=0,N=e.width,q=e.height,H=1,Q=null,it=null,lt=new be(0,0,N,q),Ct=new be(0,0,N,q),Rt=!1,W=new Kr,tt=!1,ot=!1,K=new ie,pt=new ie,gt=new D,zt=new be,Yt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},dt=!1;function Ft(){return R===null?H:1}let L=n;function Zt(E,z){return e.getContext(E,z)}try{let E={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Rl}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",_t,!1),e.addEventListener("webglcontextcreationerror",xt,!1),L===null){let z="webgl2";if(L=Zt(z,E),L===null)throw Zt(z)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(E){throw console.error("THREE.WebGLRenderer: "+E.message),E}let ht,wt,ut,Nt,bt,A,w,B,J,j,Z,St,ct,vt,Jt,rt,Et,kt,Ht,Tt,ee,Kt,pe,U;function mt(){ht=new nm(L),ht.init(),Kt=new Ng(L,ht),wt=new Z0(L,ht,t,Kt),ut=new Ig(L,ht),wt.reverseDepthBuffer&&d&&ut.buffers.depth.setReversed(!0),Nt=new rm(L),bt=new xg,A=new Dg(L,ht,ut,bt,wt,Kt,Nt),w=new j0(y),B=new em(y),J=new fd(L),pe=new K0(L,J),j=new im(L,J,Nt,pe),Z=new om(L,j,J,Nt),Ht=new am(L,wt,A),rt=new J0(bt),St=new vg(y,w,B,ht,wt,pe,rt),ct=new kg(y,bt),vt=new _g,Jt=new Tg(ht),kt=new Y0(y,w,B,ut,Z,f,l),Et=new Cg(y,Z,wt),U=new Bg(L,Nt,wt,ut),Tt=new $0(L,ht,Nt),ee=new sm(L,ht,Nt),Nt.programs=St.programs,y.capabilities=wt,y.extensions=ht,y.properties=bt,y.renderLists=vt,y.shadowMap=Et,y.state=ut,y.info=Nt}mt();let $=new gl(y,L);this.xr=$,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let E=ht.get("WEBGL_lose_context");E&&E.loseContext()},this.forceContextRestore=function(){let E=ht.get("WEBGL_lose_context");E&&E.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(E){E!==void 0&&(H=E,this.setSize(N,q,!1))},this.getSize=function(E){return E.set(N,q)},this.setSize=function(E,z,G=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=E,q=z,e.width=Math.floor(E*H),e.height=Math.floor(z*H),G===!0&&(e.style.width=E+"px",e.style.height=z+"px"),this.setViewport(0,0,E,z)},this.getDrawingBufferSize=function(E){return E.set(N*H,q*H).floor()},this.setDrawingBufferSize=function(E,z,G){N=E,q=z,H=G,e.width=Math.floor(E*G),e.height=Math.floor(z*G),this.setViewport(0,0,E,z)},this.getCurrentViewport=function(E){return E.copy(C)},this.getViewport=function(E){return E.copy(lt)},this.setViewport=function(E,z,G,X){E.isVector4?lt.set(E.x,E.y,E.z,E.w):lt.set(E,z,G,X),ut.viewport(C.copy(lt).multiplyScalar(H).round())},this.getScissor=function(E){return E.copy(Ct)},this.setScissor=function(E,z,G,X){E.isVector4?Ct.set(E.x,E.y,E.z,E.w):Ct.set(E,z,G,X),ut.scissor(I.copy(Ct).multiplyScalar(H).round())},this.getScissorTest=function(){return Rt},this.setScissorTest=function(E){ut.setScissorTest(Rt=E)},this.setOpaqueSort=function(E){Q=E},this.setTransparentSort=function(E){it=E},this.getClearColor=function(E){return E.copy(kt.getClearColor())},this.setClearColor=function(){kt.setClearColor.apply(kt,arguments)},this.getClearAlpha=function(){return kt.getClearAlpha()},this.setClearAlpha=function(){kt.setClearAlpha.apply(kt,arguments)},this.clear=function(E=!0,z=!0,G=!0){let X=0;if(E){let O=!1;if(R!==null){let at=R.texture.format;O=at===Nl||at===Dl||at===Ll}if(O){let at=R.texture.type,yt=at===kn||at===cn||at===Gs||at===ds||at===Pl||at===Il,It=kt.getClearColor(),Lt=kt.getClearAlpha(),Gt=It.r,Xt=It.g,Dt=It.b;yt?(g[0]=Gt,g[1]=Xt,g[2]=Dt,g[3]=Lt,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=Gt,v[1]=Xt,v[2]=Dt,v[3]=Lt,L.clearBufferiv(L.COLOR,0,v))}else X|=L.COLOR_BUFFER_BIT}z&&(X|=L.DEPTH_BUFFER_BIT),G&&(X|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(X)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",_t,!1),e.removeEventListener("webglcontextcreationerror",xt,!1),vt.dispose(),Jt.dispose(),bt.dispose(),w.dispose(),B.dispose(),Z.dispose(),pe.dispose(),U.dispose(),St.dispose(),$.dispose(),$.removeEventListener("sessionstart",dc),$.removeEventListener("sessionend",pc),_i.stop()};function nt(E){E.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function _t(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let E=Nt.autoReset,z=Et.enabled,G=Et.autoUpdate,X=Et.needsUpdate,O=Et.type;mt(),Nt.autoReset=E,Et.enabled=z,Et.autoUpdate=G,Et.needsUpdate=X,Et.type=O}function xt(E){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",E.statusMessage)}function Wt(E){let z=E.target;z.removeEventListener("dispose",Wt),Me(z)}function Me(E){Oe(E),bt.remove(E)}function Oe(E){let z=bt.get(E).programs;z!==void 0&&(z.forEach(function(G){St.releaseProgram(G)}),E.isShaderMaterial&&St.releaseShaderCache(E))}this.renderBufferDirect=function(E,z,G,X,O,at){z===null&&(z=Yt);let yt=O.isMesh&&O.matrixWorld.determinant()<0,It=Ju(E,z,G,X,O);ut.setMaterial(X,yt);let Lt=G.index,Gt=1;if(X.wireframe===!0){if(Lt=j.getWireframeAttribute(G),Lt===void 0)return;Gt=2}let Xt=G.drawRange,Dt=G.attributes.position,se=Xt.start*Gt,me=(Xt.start+Xt.count)*Gt;at!==null&&(se=Math.max(se,at.start*Gt),me=Math.min(me,(at.start+at.count)*Gt)),Lt!==null?(se=Math.max(se,0),me=Math.min(me,Lt.count)):Dt!=null&&(se=Math.max(se,0),me=Math.min(me,Dt.count));let ge=me-se;if(ge<0||ge===1/0)return;pe.setup(O,X,It,G,Lt);let Ye,ae=Tt;if(Lt!==null&&(Ye=J.get(Lt),ae=ee,ae.setIndex(Ye)),O.isMesh)X.wireframe===!0?(ut.setLineWidth(X.wireframeLinewidth*Ft()),ae.setMode(L.LINES)):ae.setMode(L.TRIANGLES);else if(O.isLine){let Ut=X.linewidth;Ut===void 0&&(Ut=1),ut.setLineWidth(Ut*Ft()),O.isLineSegments?ae.setMode(L.LINES):O.isLineLoop?ae.setMode(L.LINE_LOOP):ae.setMode(L.LINE_STRIP)}else O.isPoints?ae.setMode(L.POINTS):O.isSprite&&ae.setMode(L.TRIANGLES);if(O.isBatchedMesh)if(O._multiDrawInstances!==null)ae.renderMultiDrawInstances(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount,O._multiDrawInstances);else if(ht.get("WEBGL_multi_draw"))ae.renderMultiDraw(O._multiDrawStarts,O._multiDrawCounts,O._multiDrawCount);else{let Ut=O._multiDrawStarts,Rn=O._multiDrawCounts,oe=O._multiDrawCount,dn=Lt?J.get(Lt).bytesPerElement:1,Wi=bt.get(X).currentProgram.getUniforms();for(let Qe=0;Qe<oe;Qe++)Wi.setValue(L,"_gl_DrawID",Qe),ae.render(Ut[Qe]/dn,Rn[Qe])}else if(O.isInstancedMesh)ae.renderInstances(se,ge,O.count);else if(G.isInstancedBufferGeometry){let Ut=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Rn=Math.min(G.instanceCount,Ut);ae.renderInstances(se,ge,Rn)}else ae.render(se,ge)};function le(E,z,G){E.transparent===!0&&E.side===_e&&E.forceSinglePass===!1?(E.side=He,E.needsUpdate=!0,hr(E,z,G),E.side=ai,E.needsUpdate=!0,hr(E,z,G),E.side=_e):hr(E,z,G)}this.compile=function(E,z,G=null){G===null&&(G=E),p=Jt.get(G),p.init(z),_.push(p),G.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),E!==G&&E.traverseVisible(function(O){O.isLight&&O.layers.test(z.layers)&&(p.pushLight(O),O.castShadow&&p.pushShadow(O))}),p.setupLights();let X=new Set;return E.traverse(function(O){if(!(O.isMesh||O.isPoints||O.isLine||O.isSprite))return;let at=O.material;if(at)if(Array.isArray(at))for(let yt=0;yt<at.length;yt++){let It=at[yt];le(It,G,O),X.add(It)}else le(at,G,O),X.add(at)}),_.pop(),p=null,X},this.compileAsync=function(E,z,G=null){let X=this.compile(E,z,G);return new Promise(O=>{function at(){if(X.forEach(function(yt){bt.get(yt).currentProgram.isReady()&&X.delete(yt)}),X.size===0){O(E);return}setTimeout(at,10)}ht.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let fn=null;function An(E){fn&&fn(E)}function dc(){_i.stop()}function pc(){_i.start()}let _i=new zh;_i.setAnimationLoop(An),typeof self<"u"&&_i.setContext(self),this.setAnimationLoop=function(E){fn=E,$.setAnimationLoop(E),E===null?_i.stop():_i.start()},$.addEventListener("sessionstart",dc),$.addEventListener("sessionend",pc),this.render=function(E,z){if(z!==void 0&&z.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(E.matrixWorldAutoUpdate===!0&&E.updateMatrixWorld(),z.parent===null&&z.matrixWorldAutoUpdate===!0&&z.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(z),z=$.getCamera()),E.isScene===!0&&E.onBeforeRender(y,E,z,R),p=Jt.get(E,_.length),p.init(z),_.push(p),pt.multiplyMatrices(z.projectionMatrix,z.matrixWorldInverse),W.setFromProjectionMatrix(pt),ot=this.localClippingEnabled,tt=rt.init(this.clippingPlanes,ot),m=vt.get(E,x.length),m.init(),x.push(m),$.enabled===!0&&$.isPresenting===!0){let at=y.xr.getDepthSensingMesh();at!==null&&Ua(at,z,-1/0,y.sortObjects)}Ua(E,z,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Q,it),dt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,dt&&kt.addToRenderList(m,E),this.info.render.frame++,tt===!0&&rt.beginShadows();let G=p.state.shadowsArray;Et.render(G,E,z),tt===!0&&rt.endShadows(),this.info.autoReset===!0&&this.info.reset();let X=m.opaque,O=m.transmissive;if(p.setupLights(),z.isArrayCamera){let at=z.cameras;if(O.length>0)for(let yt=0,It=at.length;yt<It;yt++){let Lt=at[yt];gc(X,O,E,Lt)}dt&&kt.render(E);for(let yt=0,It=at.length;yt<It;yt++){let Lt=at[yt];mc(m,E,Lt,Lt.viewport)}}else O.length>0&&gc(X,O,E,z),dt&&kt.render(E),mc(m,E,z);R!==null&&(A.updateMultisampleRenderTarget(R),A.updateRenderTargetMipmap(R)),E.isScene===!0&&E.onAfterRender(y,E,z),pe.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],tt===!0&&rt.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Ua(E,z,G,X){if(E.visible===!1)return;if(E.layers.test(z.layers)){if(E.isGroup)G=E.renderOrder;else if(E.isLOD)E.autoUpdate===!0&&E.update(z);else if(E.isLight)p.pushLight(E),E.castShadow&&p.pushShadow(E);else if(E.isSprite){if(!E.frustumCulled||W.intersectsSprite(E)){X&&zt.setFromMatrixPosition(E.matrixWorld).applyMatrix4(pt);let yt=Z.update(E),It=E.material;It.visible&&m.push(E,yt,It,G,zt.z,null)}}else if((E.isMesh||E.isLine||E.isPoints)&&(!E.frustumCulled||W.intersectsObject(E))){let yt=Z.update(E),It=E.material;if(X&&(E.boundingSphere!==void 0?(E.boundingSphere===null&&E.computeBoundingSphere(),zt.copy(E.boundingSphere.center)):(yt.boundingSphere===null&&yt.computeBoundingSphere(),zt.copy(yt.boundingSphere.center)),zt.applyMatrix4(E.matrixWorld).applyMatrix4(pt)),Array.isArray(It)){let Lt=yt.groups;for(let Gt=0,Xt=Lt.length;Gt<Xt;Gt++){let Dt=Lt[Gt],se=It[Dt.materialIndex];se&&se.visible&&m.push(E,yt,se,G,zt.z,Dt)}}else It.visible&&m.push(E,yt,It,G,zt.z,null)}}let at=E.children;for(let yt=0,It=at.length;yt<It;yt++)Ua(at[yt],z,G,X)}function mc(E,z,G,X){let O=E.opaque,at=E.transmissive,yt=E.transparent;p.setupLightsView(G),tt===!0&&rt.setGlobalState(y.clippingPlanes,G),X&&ut.viewport(C.copy(X)),O.length>0&&cr(O,z,G),at.length>0&&cr(at,z,G),yt.length>0&&cr(yt,z,G),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function gc(E,z,G,X){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[X.id]===void 0&&(p.state.transmissionRenderTarget[X.id]=new Ue(1,1,{generateMipmaps:!0,type:ht.has("EXT_color_buffer_half_float")||ht.has("EXT_color_buffer_float")?zi:kn,minFilter:Li,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ne.workingColorSpace}));let at=p.state.transmissionRenderTarget[X.id],yt=X.viewport||C;at.setSize(yt.z,yt.w);let It=y.getRenderTarget();y.setRenderTarget(at),y.getClearColor(k),V=y.getClearAlpha(),V<1&&y.setClearColor(16777215,.5),y.clear(),dt&&kt.render(G);let Lt=y.toneMapping;y.toneMapping=ri;let Gt=X.viewport;if(X.viewport!==void 0&&(X.viewport=void 0),p.setupLightsView(X),tt===!0&&rt.setGlobalState(y.clippingPlanes,X),cr(E,G,X),A.updateMultisampleRenderTarget(at),A.updateRenderTargetMipmap(at),ht.has("WEBGL_multisampled_render_to_texture")===!1){let Xt=!1;for(let Dt=0,se=z.length;Dt<se;Dt++){let me=z[Dt],ge=me.object,Ye=me.geometry,ae=me.material,Ut=me.group;if(ae.side===_e&&ge.layers.test(X.layers)){let Rn=ae.side;ae.side=He,ae.needsUpdate=!0,vc(ge,G,X,Ye,ae,Ut),ae.side=Rn,ae.needsUpdate=!0,Xt=!0}}Xt===!0&&(A.updateMultisampleRenderTarget(at),A.updateRenderTargetMipmap(at))}y.setRenderTarget(It),y.setClearColor(k,V),Gt!==void 0&&(X.viewport=Gt),y.toneMapping=Lt}function cr(E,z,G){let X=z.isScene===!0?z.overrideMaterial:null;for(let O=0,at=E.length;O<at;O++){let yt=E[O],It=yt.object,Lt=yt.geometry,Gt=X===null?yt.material:X,Xt=yt.group;It.layers.test(G.layers)&&vc(It,z,G,Lt,Gt,Xt)}}function vc(E,z,G,X,O,at){E.onBeforeRender(y,z,G,X,O,at),E.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,E.matrixWorld),E.normalMatrix.getNormalMatrix(E.modelViewMatrix),O.onBeforeRender(y,z,G,X,E,at),O.transparent===!0&&O.side===_e&&O.forceSinglePass===!1?(O.side=He,O.needsUpdate=!0,y.renderBufferDirect(G,z,X,O,E,at),O.side=ai,O.needsUpdate=!0,y.renderBufferDirect(G,z,X,O,E,at),O.side=_e):y.renderBufferDirect(G,z,X,O,E,at),E.onAfterRender(y,z,G,X,O,at)}function hr(E,z,G){z.isScene!==!0&&(z=Yt);let X=bt.get(E),O=p.state.lights,at=p.state.shadowsArray,yt=O.state.version,It=St.getParameters(E,O.state,at,z,G),Lt=St.getProgramCacheKey(It),Gt=X.programs;X.environment=E.isMeshStandardMaterial?z.environment:null,X.fog=z.fog,X.envMap=(E.isMeshStandardMaterial?B:w).get(E.envMap||X.environment),X.envMapRotation=X.environment!==null&&E.envMap===null?z.environmentRotation:E.envMapRotation,Gt===void 0&&(E.addEventListener("dispose",Wt),Gt=new Map,X.programs=Gt);let Xt=Gt.get(Lt);if(Xt!==void 0){if(X.currentProgram===Xt&&X.lightsStateVersion===yt)return yc(E,It),Xt}else It.uniforms=St.getUniforms(E),E.onBeforeCompile(It,y),Xt=St.acquireProgram(It,Lt),Gt.set(Lt,Xt),X.uniforms=It.uniforms;let Dt=X.uniforms;return(!E.isShaderMaterial&&!E.isRawShaderMaterial||E.clipping===!0)&&(Dt.clippingPlanes=rt.uniform),yc(E,It),X.needsLights=Qu(E),X.lightsStateVersion=yt,X.needsLights&&(Dt.ambientLightColor.value=O.state.ambient,Dt.lightProbe.value=O.state.probe,Dt.directionalLights.value=O.state.directional,Dt.directionalLightShadows.value=O.state.directionalShadow,Dt.spotLights.value=O.state.spot,Dt.spotLightShadows.value=O.state.spotShadow,Dt.rectAreaLights.value=O.state.rectArea,Dt.ltc_1.value=O.state.rectAreaLTC1,Dt.ltc_2.value=O.state.rectAreaLTC2,Dt.pointLights.value=O.state.point,Dt.pointLightShadows.value=O.state.pointShadow,Dt.hemisphereLights.value=O.state.hemi,Dt.directionalShadowMap.value=O.state.directionalShadowMap,Dt.directionalShadowMatrix.value=O.state.directionalShadowMatrix,Dt.spotShadowMap.value=O.state.spotShadowMap,Dt.spotLightMatrix.value=O.state.spotLightMatrix,Dt.spotLightMap.value=O.state.spotLightMap,Dt.pointShadowMap.value=O.state.pointShadowMap,Dt.pointShadowMatrix.value=O.state.pointShadowMatrix),X.currentProgram=Xt,X.uniformsList=null,Xt}function xc(E){if(E.uniformsList===null){let z=E.currentProgram.getUniforms();E.uniformsList=cs.seqWithValue(z.seq,E.uniforms)}return E.uniformsList}function yc(E,z){let G=bt.get(E);G.outputColorSpace=z.outputColorSpace,G.batching=z.batching,G.batchingColor=z.batchingColor,G.instancing=z.instancing,G.instancingColor=z.instancingColor,G.instancingMorph=z.instancingMorph,G.skinning=z.skinning,G.morphTargets=z.morphTargets,G.morphNormals=z.morphNormals,G.morphColors=z.morphColors,G.morphTargetsCount=z.morphTargetsCount,G.numClippingPlanes=z.numClippingPlanes,G.numIntersection=z.numClipIntersection,G.vertexAlphas=z.vertexAlphas,G.vertexTangents=z.vertexTangents,G.toneMapping=z.toneMapping}function Ju(E,z,G,X,O){z.isScene!==!0&&(z=Yt),A.resetTextureUnits();let at=z.fog,yt=X.isMeshStandardMaterial?z.environment:null,It=R===null?y.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:hi,Lt=(X.isMeshStandardMaterial?B:w).get(X.envMap||yt),Gt=X.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Xt=!!G.attributes.tangent&&(!!X.normalMap||X.anisotropy>0),Dt=!!G.morphAttributes.position,se=!!G.morphAttributes.normal,me=!!G.morphAttributes.color,ge=ri;X.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(ge=y.toneMapping);let Ye=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,ae=Ye!==void 0?Ye.length:0,Ut=bt.get(X),Rn=p.state.lights;if(tt===!0&&(ot===!0||E!==M)){let an=E===M&&X.id===b;rt.setState(X,E,an)}let oe=!1;X.version===Ut.__version?(Ut.needsLights&&Ut.lightsStateVersion!==Rn.state.version||Ut.outputColorSpace!==It||O.isBatchedMesh&&Ut.batching===!1||!O.isBatchedMesh&&Ut.batching===!0||O.isBatchedMesh&&Ut.batchingColor===!0&&O.colorTexture===null||O.isBatchedMesh&&Ut.batchingColor===!1&&O.colorTexture!==null||O.isInstancedMesh&&Ut.instancing===!1||!O.isInstancedMesh&&Ut.instancing===!0||O.isSkinnedMesh&&Ut.skinning===!1||!O.isSkinnedMesh&&Ut.skinning===!0||O.isInstancedMesh&&Ut.instancingColor===!0&&O.instanceColor===null||O.isInstancedMesh&&Ut.instancingColor===!1&&O.instanceColor!==null||O.isInstancedMesh&&Ut.instancingMorph===!0&&O.morphTexture===null||O.isInstancedMesh&&Ut.instancingMorph===!1&&O.morphTexture!==null||Ut.envMap!==Lt||X.fog===!0&&Ut.fog!==at||Ut.numClippingPlanes!==void 0&&(Ut.numClippingPlanes!==rt.numPlanes||Ut.numIntersection!==rt.numIntersection)||Ut.vertexAlphas!==Gt||Ut.vertexTangents!==Xt||Ut.morphTargets!==Dt||Ut.morphNormals!==se||Ut.morphColors!==me||Ut.toneMapping!==ge||Ut.morphTargetsCount!==ae)&&(oe=!0):(oe=!0,Ut.__version=X.version);let dn=Ut.currentProgram;oe===!0&&(dn=hr(X,z,O));let Wi=!1,Qe=!1,Ls=!1,ve=dn.getUniforms(),Mn=Ut.uniforms;if(ut.useProgram(dn.program)&&(Wi=!0,Qe=!0,Ls=!0),X.id!==b&&(b=X.id,Qe=!0),Wi||M!==E){ut.buffers.depth.getReversed()?(K.copy(E.projectionMatrix),qf(K),Yf(K),ve.setValue(L,"projectionMatrix",K)):ve.setValue(L,"projectionMatrix",E.projectionMatrix),ve.setValue(L,"viewMatrix",E.matrixWorldInverse);let Kn=ve.map.cameraPosition;Kn!==void 0&&Kn.setValue(L,gt.setFromMatrixPosition(E.matrixWorld)),wt.logarithmicDepthBuffer&&ve.setValue(L,"logDepthBufFC",2/(Math.log(E.far+1)/Math.LN2)),(X.isMeshPhongMaterial||X.isMeshToonMaterial||X.isMeshLambertMaterial||X.isMeshBasicMaterial||X.isMeshStandardMaterial||X.isShaderMaterial)&&ve.setValue(L,"isOrthographic",E.isOrthographicCamera===!0),M!==E&&(M=E,Qe=!0,Ls=!0)}if(O.isSkinnedMesh){ve.setOptional(L,O,"bindMatrix"),ve.setOptional(L,O,"bindMatrixInverse");let an=O.skeleton;an&&(an.boneTexture===null&&an.computeBoneTexture(),ve.setValue(L,"boneTexture",an.boneTexture,A))}O.isBatchedMesh&&(ve.setOptional(L,O,"batchingTexture"),ve.setValue(L,"batchingTexture",O._matricesTexture,A),ve.setOptional(L,O,"batchingIdTexture"),ve.setValue(L,"batchingIdTexture",O._indirectTexture,A),ve.setOptional(L,O,"batchingColorTexture"),O._colorsTexture!==null&&ve.setValue(L,"batchingColorTexture",O._colorsTexture,A));let Ds=G.morphAttributes;if((Ds.position!==void 0||Ds.normal!==void 0||Ds.color!==void 0)&&Ht.update(O,G,dn),(Qe||Ut.receiveShadow!==O.receiveShadow)&&(Ut.receiveShadow=O.receiveShadow,ve.setValue(L,"receiveShadow",O.receiveShadow)),X.isMeshGouraudMaterial&&X.envMap!==null&&(Mn.envMap.value=Lt,Mn.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),X.isMeshStandardMaterial&&X.envMap===null&&z.environment!==null&&(Mn.envMapIntensity.value=z.environmentIntensity),Qe&&(ve.setValue(L,"toneMappingExposure",y.toneMappingExposure),Ut.needsLights&&ju(Mn,Ls),at&&X.fog===!0&&ct.refreshFogUniforms(Mn,at),ct.refreshMaterialUniforms(Mn,X,H,q,p.state.transmissionRenderTarget[E.id]),cs.upload(L,xc(Ut),Mn,A)),X.isShaderMaterial&&X.uniformsNeedUpdate===!0&&(cs.upload(L,xc(Ut),Mn,A),X.uniformsNeedUpdate=!1),X.isSpriteMaterial&&ve.setValue(L,"center",O.center),ve.setValue(L,"modelViewMatrix",O.modelViewMatrix),ve.setValue(L,"normalMatrix",O.normalMatrix),ve.setValue(L,"modelMatrix",O.matrixWorld),X.isShaderMaterial||X.isRawShaderMaterial){let an=X.uniformsGroups;for(let Kn=0,$n=an.length;Kn<$n;Kn++){let _c=an[Kn];U.update(_c,dn),U.bind(_c,dn)}}return dn}function ju(E,z){E.ambientLightColor.needsUpdate=z,E.lightProbe.needsUpdate=z,E.directionalLights.needsUpdate=z,E.directionalLightShadows.needsUpdate=z,E.pointLights.needsUpdate=z,E.pointLightShadows.needsUpdate=z,E.spotLights.needsUpdate=z,E.spotLightShadows.needsUpdate=z,E.rectAreaLights.needsUpdate=z,E.hemisphereLights.needsUpdate=z}function Qu(E){return E.isMeshLambertMaterial||E.isMeshToonMaterial||E.isMeshPhongMaterial||E.isMeshStandardMaterial||E.isShadowMaterial||E.isShaderMaterial&&E.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return T},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(E,z,G){bt.get(E.texture).__webglTexture=z,bt.get(E.depthTexture).__webglTexture=G;let X=bt.get(E);X.__hasExternalTextures=!0,X.__autoAllocateDepthBuffer=G===void 0,X.__autoAllocateDepthBuffer||ht.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),X.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(E,z){let G=bt.get(E);G.__webglFramebuffer=z,G.__useDefaultFramebuffer=z===void 0},this.setRenderTarget=function(E,z=0,G=0){R=E,S=z,T=G;let X=!0,O=null,at=!1,yt=!1;if(E){let Lt=bt.get(E);if(Lt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(L.FRAMEBUFFER,null),X=!1;else if(Lt.__webglFramebuffer===void 0)A.setupRenderTarget(E);else if(Lt.__hasExternalTextures)A.rebindTextures(E,bt.get(E.texture).__webglTexture,bt.get(E.depthTexture).__webglTexture);else if(E.depthBuffer){let Dt=E.depthTexture;if(Lt.__boundDepthTexture!==Dt){if(Dt!==null&&bt.has(Dt)&&(E.width!==Dt.image.width||E.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");A.setupDepthRenderbuffer(E)}}let Gt=E.texture;(Gt.isData3DTexture||Gt.isDataArrayTexture||Gt.isCompressedArrayTexture)&&(yt=!0);let Xt=bt.get(E).__webglFramebuffer;E.isWebGLCubeRenderTarget?(Array.isArray(Xt[z])?O=Xt[z][G]:O=Xt[z],at=!0):E.samples>0&&A.useMultisampledRTT(E)===!1?O=bt.get(E).__webglMultisampledFramebuffer:Array.isArray(Xt)?O=Xt[G]:O=Xt,C.copy(E.viewport),I.copy(E.scissor),F=E.scissorTest}else C.copy(lt).multiplyScalar(H).floor(),I.copy(Ct).multiplyScalar(H).floor(),F=Rt;if(ut.bindFramebuffer(L.FRAMEBUFFER,O)&&X&&ut.drawBuffers(E,O),ut.viewport(C),ut.scissor(I),ut.setScissorTest(F),at){let Lt=bt.get(E.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+z,Lt.__webglTexture,G)}else if(yt){let Lt=bt.get(E.texture),Gt=z||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Lt.__webglTexture,G||0,Gt)}b=-1},this.readRenderTargetPixels=function(E,z,G,X,O,at,yt){if(!(E&&E.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(It=It[yt]),It){ut.bindFramebuffer(L.FRAMEBUFFER,It);try{let Lt=E.texture,Gt=Lt.format,Xt=Lt.type;if(!wt.textureFormatReadable(Gt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!wt.textureTypeReadable(Xt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}z>=0&&z<=E.width-X&&G>=0&&G<=E.height-O&&L.readPixels(z,G,X,O,Kt.convert(Gt),Kt.convert(Xt),at)}finally{let Lt=R!==null?bt.get(R).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(E,z,G,X,O,at,yt){if(!(E&&E.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=bt.get(E).__webglFramebuffer;if(E.isWebGLCubeRenderTarget&&yt!==void 0&&(It=It[yt]),It){let Lt=E.texture,Gt=Lt.format,Xt=Lt.type;if(!wt.textureFormatReadable(Gt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!wt.textureTypeReadable(Xt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(z>=0&&z<=E.width-X&&G>=0&&G<=E.height-O){ut.bindFramebuffer(L.FRAMEBUFFER,It);let Dt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Dt),L.bufferData(L.PIXEL_PACK_BUFFER,at.byteLength,L.STREAM_READ),L.readPixels(z,G,X,O,Kt.convert(Gt),Kt.convert(Xt),0);let se=R!==null?bt.get(R).__webglFramebuffer:null;ut.bindFramebuffer(L.FRAMEBUFFER,se);let me=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Xf(L,me,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Dt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,at),L.deleteBuffer(Dt),L.deleteSync(me),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(E,z=null,G=0){E.isTexture!==!0&&(ks("WebGLRenderer: copyFramebufferToTexture function signature has changed."),z=arguments[0]||null,E=arguments[1]);let X=Math.pow(2,-G),O=Math.floor(E.image.width*X),at=Math.floor(E.image.height*X),yt=z!==null?z.x:0,It=z!==null?z.y:0;A.setTexture2D(E,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,yt,It,O,at),ut.unbindTexture()},this.copyTextureToTexture=function(E,z,G=null,X=null,O=0){E.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture function signature has changed."),X=arguments[0]||null,E=arguments[1],z=arguments[2],O=arguments[3]||0,G=null);let at,yt,It,Lt,Gt,Xt,Dt,se,me,ge=E.isCompressedTexture?E.mipmaps[O]:E.image;G!==null?(at=G.max.x-G.min.x,yt=G.max.y-G.min.y,It=G.isBox3?G.max.z-G.min.z:1,Lt=G.min.x,Gt=G.min.y,Xt=G.isBox3?G.min.z:0):(at=ge.width,yt=ge.height,It=ge.depth||1,Lt=0,Gt=0,Xt=0),X!==null?(Dt=X.x,se=X.y,me=X.z):(Dt=0,se=0,me=0);let Ye=Kt.convert(z.format),ae=Kt.convert(z.type),Ut;z.isData3DTexture?(A.setTexture3D(z,0),Ut=L.TEXTURE_3D):z.isDataArrayTexture||z.isCompressedArrayTexture?(A.setTexture2DArray(z,0),Ut=L.TEXTURE_2D_ARRAY):(A.setTexture2D(z,0),Ut=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,z.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,z.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,z.unpackAlignment);let Rn=L.getParameter(L.UNPACK_ROW_LENGTH),oe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),dn=L.getParameter(L.UNPACK_SKIP_PIXELS),Wi=L.getParameter(L.UNPACK_SKIP_ROWS),Qe=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ge.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ge.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Lt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Gt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Xt);let Ls=E.isDataArrayTexture||E.isData3DTexture,ve=z.isDataArrayTexture||z.isData3DTexture;if(E.isRenderTargetTexture||E.isDepthTexture){let Mn=bt.get(E),Ds=bt.get(z),an=bt.get(Mn.__renderTarget),Kn=bt.get(Ds.__renderTarget);ut.bindFramebuffer(L.READ_FRAMEBUFFER,an.__webglFramebuffer),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,Kn.__webglFramebuffer);for(let $n=0;$n<It;$n++)Ls&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.get(E).__webglTexture,O,Xt+$n),E.isDepthTexture?(ve&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,bt.get(z).__webglTexture,O,me+$n),L.blitFramebuffer(Lt,Gt,at,yt,Dt,se,at,yt,L.DEPTH_BUFFER_BIT,L.NEAREST)):ve?L.copyTexSubImage3D(Ut,O,Dt,se,me+$n,Lt,Gt,at,yt):L.copyTexSubImage2D(Ut,O,Dt,se,me+$n,Lt,Gt,at,yt);ut.bindFramebuffer(L.READ_FRAMEBUFFER,null),ut.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else ve?E.isDataTexture||E.isData3DTexture?L.texSubImage3D(Ut,O,Dt,se,me,at,yt,It,Ye,ae,ge.data):z.isCompressedArrayTexture?L.compressedTexSubImage3D(Ut,O,Dt,se,me,at,yt,It,Ye,ge.data):L.texSubImage3D(Ut,O,Dt,se,me,at,yt,It,Ye,ae,ge):E.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,O,Dt,se,at,yt,Ye,ae,ge.data):E.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,O,Dt,se,ge.width,ge.height,Ye,ge.data):L.texSubImage2D(L.TEXTURE_2D,O,Dt,se,at,yt,Ye,ae,ge);L.pixelStorei(L.UNPACK_ROW_LENGTH,Rn),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,oe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,dn),L.pixelStorei(L.UNPACK_SKIP_ROWS,Wi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Qe),O===0&&z.generateMipmaps&&L.generateMipmap(Ut),ut.unbindTexture()},this.copyTextureToTexture3D=function(E,z,G=null,X=null,O=0){return E.isTexture!==!0&&(ks("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,X=arguments[1]||null,E=arguments[2],z=arguments[3],O=arguments[4]||0),ks('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(E,z,G,X,O)},this.initRenderTarget=function(E){bt.get(E).__webglFramebuffer===void 0&&A.setupRenderTarget(E)},this.initTexture=function(E){E.isCubeTexture?A.setTextureCube(E,0):E.isData3DTexture?A.setTexture3D(E,0):E.isDataArrayTexture||E.isCompressedArrayTexture?A.setTexture2DArray(E,0):A.setTexture2D(E,0),ut.unbindTexture()},this.resetState=function(){S=0,T=0,R=null,ut.reset(),pe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return zn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ne._getDrawingBufferColorSpace(t),e.unpackColorSpace=ne._getUnpackColorSpace()}};var li=class extends xn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Bn,this.environmentIntensity=1,this.environmentRotation=new Bn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Jr=class extends nn{constructor(t=null,e=1,n=1,s,r,a,o,l,h=Ae,c=Ae,u,d){super(null,a,o,l,h,c,s,r,u,d),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Le=class extends xe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ci=class i extends Se{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],d=[],f=[],g=0,v=[],m=n/2,p=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(d,3)),this.setAttribute("uv",new Ot(f,2));function x(){let y=new D,P=new D,S=0,T=(e-t)/n;for(let R=0;R<=r;R++){let b=[],M=R/r,C=M*(e-t)+t;for(let I=0;I<=s;I++){let F=I/s,k=F*l+o,V=Math.sin(k),N=Math.cos(k);P.x=C*V,P.y=-M*n+m,P.z=C*N,u.push(P.x,P.y,P.z),y.set(V,T,N).normalize(),d.push(y.x,y.y,y.z),f.push(F,1-M),b.push(g++)}v.push(b)}for(let R=0;R<s;R++)for(let b=0;b<r;b++){let M=v[b][R],C=v[b+1][R],I=v[b+1][R+1],F=v[b][R+1];(t>0||b!==0)&&(c.push(M,C,F),S+=3),(e>0||b!==r-1)&&(c.push(C,I,F),S+=3)}h.addGroup(p,S,0),p+=S}function _(y){let P=g,S=new Qt,T=new D,R=0,b=y===!0?t:e,M=y===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*M,0),d.push(0,M,0),f.push(.5,.5),g++;let C=g;for(let I=0;I<=s;I++){let k=I/s*l+o,V=Math.cos(k),N=Math.sin(k);T.x=b*N,T.y=m*M,T.z=b*V,u.push(T.x,T.y,T.z),d.push(0,M,0),S.x=V*.5+.5,S.y=N*.5*M+.5,f.push(S.x,S.y),g++}for(let I=0;I<s;I++){let F=P+I,k=C+I;y===!0?c.push(k,k+1,F):c.push(k+1,k,F),R+=3}h.addGroup(p,R,y===!0?1:2),p+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var vl=class i extends Se{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),c(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new D,y=new D,P=new D;for(let S=0;S<e.length;S+=3)f(e[S+0],_),f(e[S+1],y),f(e[S+2],P),l(_,y,P,x)}function l(x,_,y,P){let S=P+1,T=[];for(let R=0;R<=S;R++){T[R]=[];let b=x.clone().lerp(y,R/S),M=_.clone().lerp(y,R/S),C=S-R;for(let I=0;I<=C;I++)I===0&&R===S?T[R][I]=b:T[R][I]=b.clone().lerp(M,I/C)}for(let R=0;R<S;R++)for(let b=0;b<2*(S-R)-1;b++){let M=Math.floor(b/2);b%2===0?(d(T[R][M+1]),d(T[R+1][M]),d(T[R][M])):(d(T[R][M+1]),d(T[R+1][M+1]),d(T[R+1][M]))}}function h(x){let _=new D;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function c(){let x=new D;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let y=m(x)/2/Math.PI+.5,P=p(x)/Math.PI+.5;a.push(y,1-P)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){let _=a[x+0],y=a[x+2],P=a[x+4],S=Math.max(_,y,P),T=Math.min(_,y,P);S>.9&&T<.1&&(_<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),P<.2&&(a[x+4]+=1))}}function d(x){r.push(x.x,x.y,x.z)}function f(x,_){let y=x*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){let x=new D,_=new D,y=new D,P=new D,S=new Qt,T=new Qt,R=new Qt;for(let b=0,M=0;b<r.length;b+=9,M+=6){x.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),S.set(a[M+0],a[M+1]),T.set(a[M+2],a[M+3]),R.set(a[M+4],a[M+5]),P.copy(x).add(_).add(y).divideScalar(3);let C=m(P);v(S,M+0,x,C),v(T,M+2,_,C),v(R,M+4,y,C)}}function v(x,_,y,P){P<0&&x.x===1&&(a[_]=x.x-1),y.x===0&&y.z===0&&(a[_]=P/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var jr=class i extends vl{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var qs=class i extends Se{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new D,d=new D,f=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],_=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){let S=P/e;u.x=-t*Math.cos(s+S*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+S*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),d.copy(u).normalize(),v.push(d.x,d.y,d.z),m.push(S+y,1-_),x.push(h++)}c.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let _=c[p][x+1],y=c[p][x],P=c[p+1][x],S=c[p+1][x+1];(p!==0||a>0)&&f.push(_,y,S),(p!==n-1||l<Math.PI)&&f.push(y,P,S)}this.setIndex(f),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Lr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Vg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ys=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},xl=class extends ys{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Sc,endingEnd:Sc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Ec:r=t,o=2*e-n;break;case Tc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Ec:a=t,l=2*n-e;break;case Tc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,d=this._weightPrev,f=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-d*m+2*d*v-d*g,x=(1+d)*m+(-1.5-2*d)*v+(-.5+d)*g+1,_=(-1-f)*m+(1.5+f)*v+.5*g,y=f*m-f*v;for(let P=0;P!==o;++P)r[P]=p*a[c+P]+x*a[h+P]+_*a[l+P]+y*a[u+P];return r}},yl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),u=1-c;for(let d=0;d!==o;++d)r[d]=a[h+d]*u+a[l+d]*c;return r}},_l=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},yn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Lr(e,this.TimeBufferType),this.values=Lr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Lr(t.times,Array),values:Lr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new _l(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new yl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new xl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case jo:e=this.InterpolantFactoryMethodLinear;break;case za:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return jo;case this.InterpolantFactoryMethodSmooth:return za}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Vg(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===za,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let u=o*n,d=u-n,f=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[d+g]||v!==e[f+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,d=a*n;for(let f=0;f!==n;++f)e[d+f]=e[u+f]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};yn.prototype.TimeBufferType=Float32Array;yn.prototype.ValueBufferType=Float32Array;yn.prototype.DefaultInterpolation=jo;var Ui=class extends yn{constructor(t,e,n){super(t,e,n)}};Ui.prototype.ValueTypeName="bool";Ui.prototype.ValueBufferType=Array;Ui.prototype.DefaultInterpolation=Or;Ui.prototype.InterpolantFactoryMethodLinear=void 0;Ui.prototype.InterpolantFactoryMethodSmooth=void 0;var Ml=class extends yn{};Ml.prototype.ValueTypeName="color";var wl=class extends yn{};wl.prototype.ValueTypeName="number";var bl=class extends ys{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)bn.slerpFlat(r,0,a,h-o,a,h,l);return r}},Qr=class extends yn{InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}};Qr.prototype.ValueTypeName="quaternion";Qr.prototype.InterpolantFactoryMethodSmooth=void 0;var Fi=class extends yn{constructor(t,e,n){super(t,e,n)}};Fi.prototype.ValueTypeName="string";Fi.prototype.ValueBufferType=Array;Fi.prototype.DefaultInterpolation=Or;Fi.prototype.InterpolantFactoryMethodLinear=void 0;Fi.prototype.InterpolantFactoryMethodSmooth=void 0;var Sl=class extends yn{};Sl.prototype.ValueTypeName="vector";var El=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,d=h.length;u<d;u+=2){let f=h[u],g=h[u+1];if(f.global&&(f.lastIndex=0),f.test(c))return g}return null}}},Hg=new El,Tl=class{constructor(t){this.manager=t!==void 0?t:Hg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Tl.DEFAULT_MATERIAL_NAME="__DEFAULT";var De=class extends Se{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Fl="\\[\\]\\.:\\/",Gg=new RegExp("["+Fl+"]","g"),zl="[^"+Fl+"]",Wg="[^"+Fl.replace("\\.","")+"]",Xg=/((?:WC+[\/:])*)/.source.replace("WC",zl),qg=/(WCOD+)?/.source.replace("WCOD",Wg),Yg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",zl),Kg=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",zl),$g=new RegExp("^"+Xg+qg+Yg+Kg+"$"),Zg=["material","materials","bones","map"],Al=class{constructor(t,e,n){let s=n||ye.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},ye=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Gg,"")}static parseTrackName(t){let e=$g.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);Zg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};ye.Composite=Al;ye.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};ye.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};ye.prototype.GetterByBindingType=[ye.prototype._getValue_direct,ye.prototype._getValue_array,ye.prototype._getValue_arrayElement,ye.prototype._getValue_toArray];ye.prototype.SetterByBindingTypeAndVersioning=[[ye.prototype._setValue_direct,ye.prototype._setValue_direct_setNeedsUpdate,ye.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_array,ye.prototype._setValue_array_setNeedsUpdate,ye.prototype._setValue_array_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_arrayElement,ye.prototype._setValue_arrayElement_setNeedsUpdate,ye.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[ye.prototype._setValue_fromArray,ye.prototype._setValue_fromArray_setNeedsUpdate,ye.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Vx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Rl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Rl);var Ks=72,Jg=[396047,659986,1315089,989973,1120042,1448735,1317422,1252905,1253915,1451549,1712432,1714717,3743256,2042684,2241824,3291174,2376237,5582112,4079165,3819046,3034929,4214060,5327172,3692860,5133613,7620399,4416054,5528413,6512949,4812092,4812400,9461562,5733183,7107424,6061944,5999428,7441996,11106633,7897517,7638402,6790986,8364116,9804185,9090395,7972584,11775138,15644546,13096161,13650474,15632940,15779904,15245504,10119888,5926624,16052970,10512440,13142096,6957594,11062512,16763008,12099808,12606090,15780056,7360688,7383264,5937824,10275008,15251656,14192816,16047332,13146808],Hh=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,jg=`
uniform sampler2D tCol; uniform sampler2D tDep; uniform vec2 uRes; uniform float uNear; uniform float uFar;
uniform float uGrade; uniform float uDof; uniform float uFocusD; uniform float uBloom; uniform sampler2D tBloom; uniform float uVig; uniform float uHi; uniform vec3 uHaze;
uniform float uOut; uniform float uQuant; uniform float uLevels; uniform vec3 uPal[${Ks}]; uniform float uPalN; uniform float uSat; uniform float uDith;
// light in the air: the sun's (or moon's) shadow maps, marched along each view ray
uniform float uVol; uniform sampler2D uShadow; uniform sampler2D uShadowN; uniform mat4 uShadowMat; uniform mat4 uShadowMatN; uniform float uShadowOn;
uniform vec3 uSun; uniform vec3 uSunCol; uniform vec3 uAmb; uniform float uTime; uniform vec2 uWind; uniform float uCloud; uniform float uNight;
uniform mat4 uProjInv; uniform mat4 uCamWorld; uniform vec3 uCamPos; uniform float uGroundY; uniform float uVolDen; uniform float uVolI; uniform int uVolN;
varying vec2 vUv;
float lin(vec2 uv){ float d = texture2D(tDep, uv).r; return uNear * uFar / (uFar - d * (uFar - uNear)); }
float bay(vec2 p){ vec2 q = mod(floor(p), 4.0); int i = int(q.x) + int(q.y) * 4;
  int m[16] = int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5); return (float(m[i]) + 0.5) / 16.0; }
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1,0)), f.x), mix(h21(i + vec2(0,1)), h21(i + vec2(1,1)), f.x), f.y); }
float lit(vec3 w){
  vec3 q = (uShadowMatN * vec4(w, 1.0)).xyz;
  if (q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0 && q.z < 1.0) return step(q.z - 0.0002, texture2D(uShadowN, q.xy).r);
  q = (uShadowMat * vec4(w, 1.0)).xyz;
  if (q.x > 0.0 && q.x < 1.0 && q.y > 0.0 && q.y < 1.0 && q.z < 1.0) return step(q.z - 0.0004, texture2D(uShadow, q.xy).r);
  return 1.0;
}
float cloudLit(vec3 w){
  if (uCloud < 0.5) return 1.0;
  vec2 q = w.xz * 0.011 + uWind * uTime * 0.006; float v = vn(q) * 0.65 + vn(q * 2.3 + 5.0) * 0.35;
  return 1.0 - 0.7 * smoothstep(0.52, 0.6, v);
}
// sunlight scattered toward the eye by the air between it and the scene: thicker low down (mist in the hollows) and
// strongest looking toward the light; wherever leaves, trunks or clouds shade the air the shafts break up
vec3 airLight(vec2 uv, float d, bool sky){
  vec4 v = uProjInv * vec4(uv * 2.0 - 1.0, d * 2.0 - 1.0, 1.0); v /= v.w;
  vec3 wp = (uCamWorld * vec4(v.xyz, 1.0)).xyz, ro = uCamPos, rd = wp - ro;
  float len = min(length(rd), sky ? 32.0 : 60.0); rd = normalize(rd);
  // steps grow with distance (fine near the eye, where trees' shadows are big on screen), offset per pixel
  float j = bay(gl_FragCoord.xy), acc = 0.0, t0 = 0.0, cl = 1.0, FN = float(uVolN);
  for (int i = 0; i < 28; i++) {
    if (i >= uVolN) break;
    float u = (float(i) + j) / FN, t1 = len * u * u, ds = t1 - t0; t0 = t1;
    vec3 p = ro + rd * t1;
    if ((i & 3) == 0) cl = cloudLit(p);                      // cloud shade changes slowly along a ray
    float den = 0.12 + exp(-max(0.0, p.y - uGroundY) * 0.45);
    acc += lit(p) * cl * den * ds;
  }
  float c = dot(rd, normalize(uSun)), g = 0.55;
  float hg = (1.0 - g * g) / pow(1.0 + g * g - 2.0 * g * c, 1.5);
  float ph = 0.25 + 0.15 * hg;
  return uSunCol * acc * uVolDen * ph * uVolI;
}
void main(){
  vec2 px = 1.0 / uRes;
  vec3 c = texture2D(tCol, vUv).rgb;
  // outline: this pixel is on the near side of a jump in depth (a jump, not a slope: the second difference)
  if (uOut > 0.0) {
    float d = lin(vUv), l = lin(vUv - vec2(px.x, 0.0)), r = lin(vUv + vec2(px.x, 0.0)), u = lin(vUv + vec2(0.0, px.y)), b = lin(vUv - vec2(0.0, px.y));
    float far = max(max(l, r), max(u, b));
    float lap = max(abs(l + r - 2.0 * d), abs(u + b - 2.0 * d));
    float th = d * 1.04 + 0.05;
    float thin = max(step(th, l) * step(th, r), step(th, u) * step(th, b));   // a one-pixel thread (a reed, a twig): keep its colour
    float edge = step(0.07 * d + 0.08, lap) * step(th, far) * (1.0 - smoothstep(35.0, 110.0, d)) * step(d, uFar * 0.5) * (1.0 - thin);
    edge *= step(0.5, texture2D(tCol, vUv).a);                           // things on the water surface ask for no outline (alpha 0)
    c = mix(c, c * vec3(0.30, 0.28, 0.34), edge * uOut);
  }
  float dC = lin(vUv); bool sky = dC > uFar * 0.5;
  if (uVol > 0.5 && uShadowOn > 0.5 && uVolN > 0) c += airLight(vUv, sky ? 0.9999 : texture2D(tDep, vUv).r, sky);
  // HD-2D depth of field: the far background (and anything right at the lens) goes soft; the subject stays crisp
  if (uDof > 0.5) {
    float coc = smoothstep(uFocusD * 1.6, uFocusD * 5.0, dC) * 2.6 + smoothstep(uFocusD * 0.45, uFocusD * 0.2, dC) * 2.0;
    if (coc > 0.3) {
      vec3 acc = c; float wsum = 1.0;
      for (int k = 0; k < 12; k++) {
        float a = float(k) * 2.39996, rr = sqrt((float(k) + 0.5) / 12.0) * coc;
        vec2 o = vec2(cos(a), sin(a)) * rr * px;
        float ds = lin(vUv + o); float w = ds > dC * 0.7 ? 1.0 : 0.15;     // a sharp thing in front does not smear over the blur
        acc += texture2D(tCol, vUv + o).rgb * w; wsum += w;
      }
      c = acc / wsum;
    }
  }
  // light on the top edges: where a thing stands in front of what is above it, its upper rim catches the sky
  if (uHi > 0.0 && !sky) {
    float th = dC * 1.04 + 0.05, up = lin(vUv + vec2(0.0, px.y)), dn = lin(vUv - vec2(0.0, px.y));
    float rim = step(th, up) * (1.0 - step(th, dn));
    c = mix(c, c * 1.32 + vec3(0.03, 0.03, 0.02), rim * uHi);
  }
  if (uGrade > 0.5) {
    // a soft glow round the brightest things (sun on water, sky by the sun, the lamp)
    // a soft glow round the brightest things (from a chain of smaller and smaller copies, so it spreads wide)
    c += texture2D(tBloom, vUv).rgb * uBloom;
    // the air between: far things fade into a blue haze (the sky itself already has it)
    if (!sky) c = mix(c, uHaze, smoothstep(25.0, 260.0, dC) * 0.28);
    // light warm, shade cool, a gentle S-curve
    float lum = dot(c, vec3(0.299, 0.587, 0.114));
    c *= mix(vec3(0.95, 0.98, 1.06), vec3(1.07, 1.02, 0.93), smoothstep(0.12, 0.7, lum)) * 1.05;
    c = mix(c, c * c * (3.0 - 2.0 * clamp(c, 0.0, 1.0)), 0.12);
    vec2 vq = vUv - 0.5; c *= 1.0 - uVig * pow(length(vq * vec2(1.0, uRes.y / uRes.x)) * 1.3, 2.6);
  }
  // a touch more colour
  float g = dot(c, vec3(0.299, 0.587, 0.114)); c = max(vec3(0.0), mix(vec3(g), c, uSat));
  float t = bay(gl_FragCoord.xy) - 0.5;
  if (uQuant > 1.5) {
    // the nearest palette colour, after an ordered dither nudge (weighted for the eye: green counts most)
    vec3 q = c + t * uDith;
    float bd = 1e9; vec3 best = c;
    for (int i = 0; i < ${Ks}; i++) {
      if (float(i) >= uPalN) break;
      vec3 e = uPal[i] - q; float dd = dot(e * e, vec3(0.32, 0.42, 0.26));
      if (dd < bd) { bd = dd; best = uPal[i]; }
    }
    c = best;
  } else if (uQuant > 0.5) {
    c = floor(c * uLevels + 0.5 + t * uDith * 2.0) / uLevels;      // a few steps a channel
  }
  gl_FragColor = vec4(c, 1.0);
}`,Qg=`
uniform sampler2D tSrc; uniform sampler2D tAdd; uniform vec2 uTexel; uniform float uMode; uniform float uThr;
varying vec2 vUv;
void main(){
  vec2 o = uTexel;
  if (uMode < 0.5) {            // the first step: keep what is brighter than the threshold (a soft knee)
    vec3 c = (texture2D(tSrc, vUv + vec2(-o.x, -o.y)).rgb + texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb + texture2D(tSrc, vUv + vec2(-o.x, o.y)).rgb + texture2D(tSrc, vUv + o).rgb) * 0.25;
    float l = max(c.r, max(c.g, c.b)), k = clamp((l - uThr) / 0.25, 0.0, 1.0);
    gl_FragColor = vec4(c * k * k, 1.0);
  } else if (uMode < 1.5) {     // down: a 13-tap-ish box of 5
    vec3 c = texture2D(tSrc, vUv).rgb * 0.5 + (texture2D(tSrc, vUv + vec2(-o.x, -o.y)).rgb + texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb + texture2D(tSrc, vUv + vec2(-o.x, o.y)).rgb + texture2D(tSrc, vUv + o).rgb) * 0.125;
    gl_FragColor = vec4(c, 1.0);
  } else {                      // up: a tent of the smaller copy, added to this size
    vec3 c = texture2D(tSrc, vUv).rgb * 0.25 + (texture2D(tSrc, vUv + vec2(o.x, 0.0)).rgb + texture2D(tSrc, vUv - vec2(o.x, 0.0)).rgb + texture2D(tSrc, vUv + vec2(0.0, o.y)).rgb + texture2D(tSrc, vUv - vec2(0.0, o.y)).rgb) * 0.125
      + (texture2D(tSrc, vUv + o).rgb + texture2D(tSrc, vUv - o).rgb + texture2D(tSrc, vUv + vec2(o.x, -o.y)).rgb + texture2D(tSrc, vUv + vec2(-o.x, o.y)).rgb) * 0.0625;
    gl_FragColor = vec4(c + texture2D(tAdd, vUv).rgb, 1.0);
  }
}`,di=4,ia=class{constructor(){let t=new Vn(64,64);t.type=cn,t.minFilter=t.magFilter=Ae,this.rt=new Ue(64,64,{depthTexture:t,depthBuffer:!0,minFilter:Ae,magFilter:Ae}),this.U={tCol:{value:this.rt.texture},tDep:{value:t},uRes:{value:new Qt(64,64)},uNear:{value:.1},uFar:{value:2e3},uOut:{value:1},uQuant:{value:0},uLevels:{value:7},uPal:{value:Array.from({length:Ks},()=>new D)},uPalN:{value:0},uSat:{value:1.08},uDith:{value:.08},uVol:{value:1},uProjInv:{value:new ie},uCamWorld:{value:new ie},uCamPos:{value:new D},uGroundY:{value:0},uVolDen:{value:.022},uVolI:{value:1},uVolN:{value:28},uGrade:{value:0},uDof:{value:0},uFocusD:{value:10},uBloom:{value:.14},uVig:{value:.35},uHi:{value:0},uHaze:{value:new Bt(.7,.8,.92)}},this.mat=new te({uniforms:this.U,vertexShader:Hh,fragmentShader:jg,depthTest:!1,depthWrite:!1});let e={minFilter:Ve,magFilter:Ve,type:zi,depthBuffer:!1};this.down=Array.from({length:di},()=>new Ue(16,16,e)),this.up=Array.from({length:di-1},()=>new Ue(16,16,e)),this.BU={tSrc:{value:null},tAdd:{value:null},uTexel:{value:new Qt},uMode:{value:0},uThr:{value:.8}},this.bmat=new te({uniforms:this.BU,vertexShader:Hh,fragmentShader:Qg,depthTest:!1,depthWrite:!1}),this.U.tBloom={value:this.up[0].texture};let n=new Se;n.setAttribute("position",new Ot([-1,-1,0,3,-1,0,-1,3,0],3)),n.setAttribute("uv",new Ot([0,0,2,0,0,2],2)),this.quad=new jt(n,this.mat),this.quad.frustumCulled=!1,this.sc=new li,this.sc.add(this.quad),this.cam=new vs,this.bquad=new jt(n,this.bmat),this.bquad.frustumCulled=!1,this.bsc=new li,this.bsc.add(this.bquad),this.setPalette(Jg)}setSize(t,e){this.rt.setSize(t,e),this.U.uRes.value.set(t,e);for(let n=0;n<di;n++){let s=2<<n;this.down[n].setSize(Math.max(4,Math.round(t/s)),Math.max(4,Math.round(e/s))),n<di-1&&this.up[n].setSize(Math.max(4,Math.round(t/s)),Math.max(4,Math.round(e/s)))}}bloom(t){let e=this.BU,n=(s,r,a,o)=>{e.tSrc.value=s.texture||s,e.tAdd.value=r?r.texture:null,e.uMode.value=o;let l=(s.texture||s).image;e.uTexel.value.set(1/(l.width||64),1/(l.height||64)),t.setRenderTarget(a),t.render(this.bsc,this.cam)};n(this.rt,null,this.down[0],0);for(let s=1;s<di;s++)n(this.down[s-1],null,this.down[s],1);for(let s=di-2;s>=0;s--)n(s===di-2?this.down[di-1]:this.up[s+1],this.down[s],this.up[s],2)}setPalette(t){t.slice(0,Ks).forEach((e,n)=>this.U.uPal.value[n].set((e>>16&255)/255,(e>>8&255)/255,(e&255)/255)),this.U.uPalN.value=Math.min(Ks,t.length)}share(t){for(let e of["uShadow","uShadowN","uShadowMat","uShadowMatN","uShadowOn","uSun","uSunCol","uAmb","uTime","uWind","uCloud","uNight"])this.U[e]=t[e]}render(t,e,n,s){this.U.uNear.value=n.near,this.U.uFar.value=n.far,this.U.uProjInv.value.copy(n.projectionMatrixInverse),this.U.uCamWorld.value.copy(n.matrixWorld),this.U.uCamPos.value.copy(n.position),s&&(this.U.uGroundY.value=s.cam.ty),t.setRenderTarget(this.rt),t.render(e,n),this.U.uGrade.value>.5&&this.bloom(t),t.setRenderTarget(null),t.render(this.sc,this.cam)}};var Ze={BARK:0,LEAF:1,FLOWER:2,NEEDLE:3,DOT:4},Re={DEFAULT:0,FAN:1,BLOSSOM:2,LOBED:3,PALMATE:4,HEART:5,COMPOUND:6},Fe={DEFAULT:0,CHERRY:1,FURROWED:2,SMOOTH:3,FLAKING:4,BIRCH:5,POPLAR:6};function Oi(i){let t=i>>>0||1,e=()=>(t=t*1664525+1013904223>>>0,t/4294967296);return e.r=(n,s)=>n+(s-n)*e(),e}var Pt=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],he=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],tv=i=>Math.hypot(i[0],i[1],i[2]),Ce=i=>{let t=tv(i)||1;return[i[0]/t,i[1]/t,i[2]/t]},Gh=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],de=(i,t)=>[Math.cos(i)*Math.cos(t),Math.sin(t),Math.sin(i)*Math.cos(t)];function gi(i){let t=Math.abs(i[1])<.9?[0,1,0]:[1,0,0],e=Ce(Gh(t,i));return[e,Gh(i,e)]}var Hn=class{constructor(){this.p=[]}bark(t,e,n,s,r=3){this.p.push(Ze.BARK,r,t[0],t[1],t[2],e[0],e[1],e[2],n,s)}clump(t,e,n,s,r){this.p.push(t,e,n[0],n[1],n[2],n[0],n[1],n[2],s,r)}dot(t,e,n){this.p.push(Ze.DOT,t,e[0],e[1],e[2],e[0],e[1],e[2],n,0)}out(){return new Float32Array(this.p)}};function sn(i,t,e,n,s,r,a,o={}){let l=Math.max(2,Math.round(s/(o.seg||.06))),h=s/l,c=[e],u=[n],d=[r],f=Ce(n),g=e,v=t()*6.28;for(let m=1;m<=l;m++){let p=m/l,x=(o.up0||0)+((o.up1||0)-(o.up0||0))*p;v+=t.r(-1,1)*1.4;let[_,y]=gi(f),P=(o.wig||0)*t.r(.4,1);if(f=Ce(Pt(Pt(f,[0,x*h*6,0]),Pt(he(_,Math.cos(v)*P),he(y,Math.sin(v)*P)))),o.out){let R=Ce([f[0],0,f[2]]);f=Ce(Pt(f,he(R,o.out*h*6)))}o.minY!=null&&g[1]+f[1]*h<o.minY&&(f=Ce([f[0],Math.max(f[1],.25),f[2]]));let S=Pt(g,he(f,h)),T=r+(a-r)*p;i.bark(g,S,d[d.length-1],T),c.push(S),u.push(f),d.push(T),g=S}return{pts:c,dirs:u,ws:d,L:s}}function fe(i,t){let e=Math.min(i.pts.length-1.001,Math.max(0,t*(i.pts.length-1))),n=Math.floor(e),s=e-n,r=i.pts[n],a=i.pts[n+1];return{p:[r[0]+(a[0]-r[0])*s,r[1]+(a[1]-r[1])*s,r[2]+(a[2]-r[2])*s],d:i.dirs[n+1],w:i.ws[n]+(i.ws[n+1]-i.ws[n])*s}}function ki(i,t,e,n,s=4){for(let r=0;r<s;r++){let a=r/s*6.28+t.r(-.4,.4),o=de(a,0);i.bark(Pt(e,[o[0]*n*.15,n*.9,o[2]*n*.15]),Pt(e,[o[0]*n*.95,-n*.15,o[2]*n*.95]),n*.55,n*.25)}}function ev(i,t){let e=new Hn,n=Oi(t*2654435761+6),s=de(n()*6.28,Math.PI/2-n.r(0,.06)),r=i*.07;ki(e,n,[0,0,0],r);let a=sn(e,n,[0,0,0],s,i*.97,r,i*.012,{seg:i*.05,wig:.03,up0:.15,up1:.2}),o=i*.032,l=(u,d,f,g=1)=>{for(let v=d;v<=1.001;v+=f/u.L*n.r(.8,1.25)){let m=fe(u,v),[p,x]=gi(m.d);for(let _=n()<.55?2:1,y=n()<.5?1:-1;_>0;_--,y=-y){let P=Pt(Pt(he(p,y*n.r(.4,.9)*o),he(x,n.r(-.6,.6)*o)),[0,o*n.r(.1,.6),0]);e.clump(Ze.LEAF,0,Pt(m.p,P),o*g*n.r(.75,1.2)*(.8+.3*v),n.r(.6,.8))}}},h=10+Math.floor(n()*4),c=n()*6.28;for(let u=0;u<h;u++){let d=.2+.68*(u+n.r(-.3,.3))/h,f=fe(a,d);c+=2.4+n.r(-.5,.5);let g=n.r(.55,.85)+d*.2,v=i*(.52-.38*d)*n.r(.8,1.15),m=sn(e,n,f.p,de(c,g),v,f.w*.5,i*.008,{seg:i*.05,wig:.02,up0:.02,up1:-.04}),p=2+Math.floor(n()*3);for(let x=0;x<p;x++){let _=.3+.6*(x+n()*.5)/p,y=fe(m,_),P=x%2?1:-1,S=Math.atan2(y.d[2],y.d[0])+P*n.r(.6,1),T=sn(e,n,y.p,de(S,n.r(.2,.5)),v*n.r(.28,.42),y.w*.6,i*.005,{seg:i*.045,wig:.03,up0:0,up1:-.05});if(n()<.7){let R=fe(T,n.r(.35,.7)),b=Math.atan2(R.d[2],R.d[0])-P*n.r(.5,.9);l(sn(e,n,R.p,de(b,n.r(.2,.6)),v*n.r(.12,.2),R.w*.7,i*.004,{seg:i*.04,wig:.04}),.2,i*.04,.9)}l(T,.15,i*.04,.95)}l(m,.25,i*.042)}return l({...a,pts:a.pts.slice(-6),dirs:a.dirs.slice(-6),ws:a.ws.slice(-6),L:i*.2},0,i*.04,.9),e.out()}function nv(i,t){let e=new Hn,n=Oi(t*2246822519+2),s=i*.12,r=n()*6.28;ki(e,n,[0,0,0],s,5);let a=sn(e,n,[0,0,0],de(r,Math.PI/2-n.r(.1,.22)),i*n.r(.4,.46),s,s*.45,{seg:i*.05,wig:.07}),o=(h,c,u,d)=>{for(let f=c;f<=1.001;f+=u/h.L*n.r(.75,1.3)){let g=fe(h,f),[v,m]=gi(g.d),p=i*.046*d*n.r(.8,1.2),x=Pt(Pt(he(v,n.r(-.5,.5)*p),he(m,n.r(-.5,.5)*p)),[0,p*n.r(.2,.55),0]);e.clump(Ze.FLOWER,1,Pt(g.p,x),p,n.r(.55,.72))}},l=4+Math.floor(n()*3);for(let h=0;h<=l;h++){let c=h===l,u=c?1:.5+.45*(h+n()*.6)/l,d=fe(a,u),f=r+h/l*6.28+n.r(-.35,.35),g=c?n.r(1.1,1.3):n.r(.55,.85)-.15*(1-u),v=i*(c?n.r(.45,.55):n.r(.62,.82)*(1.1-.25*u)),m=sn(e,n,d.p,de(f,g),v,d.w*(c?.95:.7),i*.016,{seg:i*.05,wig:.09,up0:c?0:.04,up1:-.09,out:c?0:.02}),p=4+Math.floor(n()*3);for(let x=0;x<p;x++){let _=.25+.7*(x+n()*.6)/p,y=fe(m,_),P=x%2?1:-1,S=(c||x%3===0)&&Math.hypot(y.p[0],y.p[2])>i*.08,T=S?Math.atan2(-y.p[2],-y.p[0])+n.r(-.5,.5):Math.atan2(y.d[2],y.d[0])+P*n.r(.5,1.1),R=i*n.r(.24,.38)*(1.15-.4*_)*(S?.8:1),b=sn(e,n,y.p,de(T,S?n.r(.45,.8):n.r(.05,.45)),R,y.w*.6,i*.006,{seg:i*.045,wig:.1,up0:.02,up1:-.06}),M=3+Math.floor(n()*2);for(let C=0;C<M;C++){let I=fe(b,.35+.55*(C+n()*.5)/M),F=Math.atan2(I.d[2],I.d[0])+(C%2?1:-1)*n.r(.5,1),k=sn(e,n,I.p,de(F,n.r(-.1,.5)),R*n.r(.35,.55),I.w*.7,i*.004,{seg:i*.04,wig:.12,up1:-.03});if(o(k,.15,i*.034,.85),n()<.6){let V=fe(k,n.r(.5,1));e.clump(Ze.FLOWER,1,Pt(V.p,[0,i*n.r(.05,.09),0]),i*.042*n.r(.8,1.2),n.r(.6,.75))}}o(b,.3,i*.038,1)}o(m,c?.3:.45,i*.04,1.1);for(let x=0;x<3;x++){let _=fe(m,n.r(.15,.6));e.dot(1,Pt(_.p,[0,_.w*.6,0]),i*.012)}}return e.out()}function mi(i,t,e,n,s,r,a,o={}){let l=Math.max(1,Math.round(s/(o.seg||.08))),h=[e],c=[Ce(n)],u=[r],d=Ce(n),f=d,g=e,v=t()<.5?1:-1,m=0,[p,x]=gi(d);for(let _=1;_<=l;_++){if(_>1){v=-v;let T=v*t.r(.45,1)*(o.kink||.5),R=t.r(-.6,.6);f=Ce(Pt(f,Pt(he(p,Math.cos(R)*T),he(x,Math.sin(R)*T)))),d=Ce(Pt(d,[0,o.up||0,0])),f=Ce(Pt(f,he(d,o.keep||.4)))}o.minY!=null&&g[1]<o.minY+.05&&f[1]<.2&&(f=Ce([f[0],.2,f[2]]));let y=_===l?s-m:Math.min(s-m,s/l*t.r(.7,1.3));m+=y;let P=Pt(g,he(f,y)),S=r+(a-r)*m/s;i.bark(g,P,u[u.length-1],S),h.push(P),c.push(f),u.push(S),g=P}return{pts:h,dirs:c,ws:u,L:s}}function qh(i,t,e,n,s,r){let a=Pt(t,he(Ce(e),n));return i.bark(t,a,s,r),{pts:[t,a],dirs:[Ce(e),Ce(e)],ws:[s,r],L:n}}function pi(i,t,e,n,s,r,a={}){for(let o=n;o<=1.001;o+=s/e.L*t.r(.7,1.3)){if(t()>(a.chance??.9))continue;let l=fe(e,o),[h,c]=gi(l.d),u=t()<(a.pair??.35)?2:1;for(let d=0;d<u;d++){let f=t()*6.28,g=l.w*.6+r*.5,v=Pt(l.p,Pt(he(h,Math.cos(f)*g),he(c,Math.sin(f)*g))),m=o>.85&&t()<(a.bud??.5);i.dot(m?2:1,Pt(v,[0,r*.3,0]),r*(m?.55:t.r(.85,1.15)))}}}function iv(i,t){let e=new Hn,n=Oi(t*1597334677+45),s=i*.085,r=n()*6.28;ki(e,n,[0,0,0],s,4);let a=mi(e,n,[0,0,0],de(r,Math.PI/2-n.r(.25,.5)),i*n.r(.26,.34),s,s*.62,{seg:i*.08,kink:.32,keep:.5}),o=i*.017,l=(c,u,d,f)=>{for(let g=0;g<d;g++){let v=fe(c,u+(1-u)*(g+n()*.7)/d),m=Math.atan2(v.d[2],v.d[0])+n.r(-.9,.9),p=qh(e,Pt(v.p,[0,v.w*.4,0]),de(m,n.r(.7,1.35)),i*n.r(.08,.18)*f,i*.0055,i*.0028);pi(e,n,p,.15,i*.03,o,{bud:.6,pair:.2})}},h=3+Math.floor(n()*2);for(let c=0;c<h;c++){let u=c===0?1:n.r(.5,.95),d=fe(a,u),f=r+(c/h-.4)*4.4+n.r(-.35,.35),g=c===0?n.r(.6,.95):n.r(.02,.45),v=i*(c===0?n.r(.42,.55):n.r(.5,.68)),m=mi(e,n,d.p,de(f,g),v,d.w*(c===0?.9:.68),i*.01,{seg:i*.075,kink:.75,keep:.35,up:.015,minY:i*.1}),p=4+Math.floor(n()*3);for(let x=0;x<p;x++){let _=.15+.8*(x+n()*.6)/p,y=fe(m,_),P=x%2?1:-1,S=Math.atan2(y.d[2],y.d[0])+P*n.r(.6,1.4),T=mi(e,n,y.p,de(S,n.r(.1,.8)),i*n.r(.14,.26)*(1.15-.5*_),y.w*.62,i*.005,{seg:i*.05,kink:.7,keep:.3,up:.06});l(T,.25,1+Math.floor(n()*3),1),pi(e,n,T,.25,i*.034,o,{chance:.75});for(let R=0,b=1+Math.floor(n()*2);R<b;R++){let M=fe(T,n.r(.35,.9)),C=mi(e,n,M.p,de(Math.atan2(M.d[2],M.d[0])+(R%2?1:-1)*n.r(.5,1.2),n.r(-.1,.6)),i*n.r(.06,.12),M.w*.7,i*.003,{seg:i*.035,kink:.6,keep:.3});pi(e,n,C,.2,i*.03,o,{chance:.8,pair:.2})}}l(m,.35,1+Math.floor(n()*2),1.2),pi(e,n,m,.3,i*.045,o,{chance:.6,pair:.2})}return pi(e,n,a,.6,i*.06,o,{chance:.5,pair:0,bud:0}),e.out()}function sv(i,t){let e=new Hn,n=Oi(t*3266489917+46),s=2+Math.floor(n()*2),r=n()*6.28,a=i*.0125,o=(l,h,c,u,d)=>{for(let f=h;f<=1.001;f+=c/l.L*n.r(.7,1.3)){if(n()>d)continue;let g=fe(l,f),[v,m]=gi(g.d),p=2+Math.floor(n()*3),x=n()*6.28,_=Pt(g.p,Pt(he(v,Math.cos(x)*(g.w*.7+a)),he(m,Math.sin(x)*(g.w*.7+a))));for(let y=0;y<p;y++)e.dot(y===0&&n()<.4?2:1,Pt(_,[n.r(-1,1)*a*1.2*u,n.r(-.6,1)*a*1.2*u,n.r(-1,1)*a*1.2*u]),a*n.r(.8,1.15)*u)}};for(let l=0;l<s;l++){let h=r+l/s*6.28+n.r(-.4,.4),c=i*n.r(.04,.055);ki(e,n,[0,0,0],c*1.3,3);let u=mi(e,n,[Math.cos(h)*c*.5,0,Math.sin(h)*c*.5],de(h,Math.PI/2-n.r(.28,.5)),i*n.r(.26,.34),c,c*.6,{seg:i*.09,kink:.25,keep:.5});o(u,.3,i*.05,1,.45);let d=3+Math.floor(n()*2);for(let f=0;f<d;f++){let g=f===0,v=fe(u,g?1:n.r(.55,.95)),m=g?h+Math.PI+n.r(-.6,.6):h+(f-d/2)*.9+n.r(-.3,.3),p=mi(e,n,v.p,de(m,g?n.r(.85,1.15):n.r(.25,.7)),i*(g?n.r(.32,.4):n.r(.42,.56)),v.w*.72,i*.008,{seg:i*.07,kink:.5,keep:.4,up:-.03,minY:i*.2});o(p,.15,i*.045,1,.5);let x=3+Math.floor(n()*3);for(let _=0;_<x;_++){let y=.25+.7*(_+n()*.6)/x,P=fe(p,y),S=_%2?1:-1,T=mi(e,n,P.p,de(Math.atan2(P.d[2],P.d[0])+S*n.r(.5,1.1),n.r(.1,.8)),i*n.r(.12,.22)*(1.2-.5*y),P.w*.65,i*.004,{seg:i*.04,kink:.6,keep:.3,up:.02});o(T,.1,i*.027,.95,.9);for(let R=0;R<2;R++){let b=fe(T,.3+.5*R+n()*.2),M=mi(e,n,b.p,de(Math.atan2(b.d[2],b.d[0])+(R?1:-1)*n.r(.5,1),n.r(.2,.9)),i*n.r(.06,.11),b.w*.7,i*.003,{seg:i*.03,kink:.6,keep:.3});o(M,.15,i*.025,.9,.95)}}}}return e.out()}function rv(i,t){let e=new Hn,n=Oi(t*2654435761+41),s=i*.085,r=n()*6.28;ki(e,n,[0,0,0],s,4);let a=sn(e,n,[0,0,0],de(r,Math.PI/2-n.r(.03,.12)),i*n.r(.15,.2),s,s*.8,{seg:i*.06,wig:.05}),o=i*.0175,l=(u,d,f,g,v)=>{for(let m=0;m<f;m++){let p=fe(u,d+(1-d)*(m+n()*.6)/f),x=v&&m%2?Math.atan2(-p.p[2],-p.p[0])+n.r(-.4,.4):Math.atan2(p.d[2],p.d[0])+n.r(-1.2,1.2),_=qh(e,Pt(p.p,[0,p.w*.4,0]),de(x,n.r(.9,1.35)),i*n.r(.09,.17)*g,i*.006,i*.003);if(pi(e,n,_,.1,i*.019,o,{pair:.5,bud:.4}),n()<.75){let y=fe(_,n.r(.3,.8));e.clump(Ze.FLOWER,1,Pt(y.p,[0,o*.6,0]),i*n.r(.024,.032),n.r(.8,1))}if(n()<.45){let y=fe(_,1);e.clump(Ze.LEAF,0,Pt(y.p,[0,o*.5,0]),i*n.r(.012,.017),n.r(.9,1.2))}}},h=3+Math.floor(n()*2),c=n()*6.28;for(let u=0;u<h;u++){let d=fe(a,.7+.3*(u+n()*.5)/h),f=c+u/h*6.28+n.r(-.3,.3),g=sn(e,n,d.p,de(f,n.r(.6,.85)),i*n.r(.44,.54),d.w*.72,i*.012,{seg:i*.06,wig:.08,up0:-.01,up1:.05});l(g,.2,4+Math.floor(n()*2),1.1,!0);let v=3+Math.floor(n()*2);for(let m=0;m<v;m++){let p=.25+.6*(m+n()*.5)/v,x=fe(g,p),_=m%2?1:-1,y=sn(e,n,x.p,de(Math.atan2(x.d[2],x.d[0])+_*n.r(.6,1.2),n.r(.4,.8)),i*n.r(.2,.3)*(1.1-.4*p),x.w*.65,i*.006,{seg:i*.05,wig:.1,up1:.04});l(y,.15,3+Math.floor(n()*2),1,!1),pi(e,n,y,.4,i*.03,o,{chance:.7})}pi(e,n,g,.5,i*.04,o,{chance:.5})}return e.out()}function Yh(i,t){return i.type==="cone"?e=>{let n=e[1]/t,s=Math.hypot(e[0],e[2])/t;return n<i.y0-.05?!0:n>i.y1?!1:s<=i.r0*Math.pow(Math.min(1,(i.y1-n)/(i.y1-i.y0)),i.p||1)}:i.type==="vase"?e=>{let n=e[1]/t,s=Math.hypot(e[0],e[2])/t;if(n<i.y0-.05)return!0;if(n<=i.y1)return s<=i.r0+(i.r1-i.r0)*Math.max(0,(n-i.y0)/(i.y1-i.y0));let r=(n-i.y1)/i.capH;return r<1&&s<=i.r1*Math.sqrt(1-r*r)}:e=>{let n=e[1]/t-i.cy,s=Math.hypot(e[0],e[2])/t,r=n>0?i.ryT:i.ryB;return e[1]/t<i.cy-i.ryB-.05?!0:s*s/(i.rx*i.rx)+n*n/(r*r)<=1}}function av(i,t,e,n){let s=i(t);for(let r=1;r<=14;r++){let a=n*r/14,o=Pt(t,he(e,a)),l=i(o);if(s&&!l)return Math.max(n*.25,a-n/14);s=s||l}return n}function ov(i,t,e){let n=new Hn,s=Oi(t*374761393+(e.salt||1)),r=Yh(e.env,i),a=i*e.tw,o=s()*6.28;ki(n,s,[0,0,0],a,e.flare||4);let l=i*e.trunk*s.r(.92,1.08),h=e.leader?i*e.leader:l,c=sn(n,s,[0,0,0],de(o,Math.PI/2-s.r(0,e.lean||.05)),h,a,e.leader?i*.012:a*.7,{seg:i*.05,wig:e.wig*.5,up0:.1,up1:.1}),u=i*e.clu*1.45,d=(_,y)=>{r(he(_,.96))&&n.clump(Ze.LEAF,0,_,u*y*s.r(.8,1.2),s.r(e.flat[0],e.flat[1]))},f=(_,y,P,S)=>{for(let T=y;T<=1.001;T+=P/_.L*s.r(.75,1.3)){let R=fe(_,T),[b,M]=gi(R.d);for(let C=s()<Math.min(.9,e.pair+.15)?2:1,I=s()<.5?1:-1;C>0;C--,I=-I)d(Pt(Pt(R.p,Pt(he(b,I*s.r(.3,.8)*u),he(M,s.r(-.5,.5)*u))),[0,u*s.r(e.rise[0],e.rise[1]),0]),S*(.8+.3*T))}},g=[],v=(_,y,P,S,T)=>{P=av(r,_,y,P);let R=e.br[T-1],b=sn(n,s,_,y,P,S,Math.max(i*.004,S*R.taper),{seg:i*(T===1?.05:.04),wig:e.wig*(T===1?1:1.3),up0:R.up0,up1:R.up1,out:T===1&&e.out||0,minY:i*.2});if(T<3){let M=R.kids+(s()<.5?1:0);for(let C=0;C<M;C++){let I=R.from+(1-R.from)*(C+s()*.7)/M,F=fe(b,I),k=C%2?1:-1,V=Math.atan2(F.d[2],F.d[0])+k*s.r(R.spread*.6,R.spread*1.2);s()<(e.inward||.2)&&Math.hypot(F.p[0],F.p[2])>i*.06&&(V=Math.atan2(-F.p[2],-F.p[0])+s.r(-.6,.6));let N=s.r(R.el[0],R.el[1]);v(F.p,de(V,N),P*s.r(R.len[0],R.len[1])*(1.1-.3*I),F.w*.6,T+1)}}return T>=e.leafFrom?f(b,T===3?.1:.35,u*e.step*.85,T===3?.9:1):T===1&&f(b,.6,u*e.step*1.6,.9),g.push([b,T]),b},m=e.limbs[0]+Math.floor(s()*(e.limbs[1]-e.limbs[0]+1)),p=s()*6.28;for(let _=0;_<m;_++){let y=e.leader?e.lfrom+(e.lto-e.lfrom)*(_+s()*.6)/m:.75+.25*(_+s())/m,P=fe(c,y);p+=e.leader?2.4+s.r(-.4,.4):6.28/m+s.r(-.4,.4);let S=s.r(e.el[0],e.el[1])+(e.leader?-.25*(1-y):0),T=i*s.r(e.len[0],e.len[1])*(e.leader?1.25-.9*y:1);v(P.p,de(p,S),T,P.w*(e.leader?.45:.7),1)}e.leader?f({...c,pts:c.pts.slice(-5),dirs:c.dirs.slice(-5),ws:c.ws.slice(-5),L:i*.18},0,u*e.step,.9):v(c.pts[c.pts.length-1],de(p+1,s.r(1.2,1.45)),i*e.len[1]*.8,a*.6,1);let x=e.fl;if(x){for(let[_,y]of g)if(!(y<x.order))for(let P=x.from;P<=1.001;P+=x.step*i/_.L*s.r(.7,1.4)){if(s()>x.chance)continue;let S=fe(_,P);if(x.kind==="dot")n.dot(x.ramp,Pt(S.p,[s.r(-1,1)*u*.6,s.r(x.dy[0],x.dy[1])*u,s.r(-1,1)*u*.6]),i*x.size*s.r(.8,1.2));else if(x.kind==="hang")for(let T=0;T<4;T++)n.dot(x.ramp,Pt(S.p,[s.r(-.3,.3)*u,-u*(.4+T*.45),s.r(-.3,.3)*u]),i*x.size*(1-T*.15));else if(x.kind==="panicle"){let T=Pt(S.p,[0,u*s.r(x.dy[0],x.dy[1]),0]),R=i*x.size*s.r(.8,1.2);for(let b=0;b<3;b++)n.clump(Ze.FLOWER,x.ramp,Pt(T,[0,R*b*1.1,0]),R*(1-b*.28),1)}else n.clump(Ze.FLOWER,x.ramp,Pt(S.p,[0,u*s.r(x.dy[0],x.dy[1]),0]),i*x.size*s.r(.8,1.2),x.flat||.7)}}return n.out()}function Ol(i,t,e){let n=new Hn,s=Oi(t*374761393+(e.salt||1)),r=Yh(e.env,i),a=e.env,o=a.type==="vase"?[a.r1*1.05,a.y0,a.y1+a.capH]:a.type==="cone"?[a.r0*1.05,a.y0,a.y1]:[a.rx,a.cy-a.ryB,a.cy+a.ryT],l=[],h=e.nA||320;for(let N=0;l.length<h&&N<h*40;N++){let q=[s.r(-o[0],o[0])*i,s.r(o[1],o[2])*i,s.r(-o[0],o[0])*i];if(q[1]<o[1]*i||!r(q)||e.bands&&(q[1]/i-o[1])/e.bands[0]%1>e.bands[1])continue;let H=he(q,.82);H[1]=q[1]*.82+(a.type==="vase"?0:(a.type==="cone"?a.y0+(a.y1-a.y0)*.35:a.cy)*i*.18),!(r(H)&&s()<(e.shell||.55))&&l.push(q)}let c=s()*6.28,u=s.r(0,e.lean||.05),d=(a.type==="vase"||a.type==="cone"?a.y0:a.cy-a.ryB)*i*(e.trunkK||1),f=[{p:[0,0,0],par:-1,d:[0,1,0],kids:0,n:0}],g=i*(e.D||.045),v=i*(e.di||.32),m=i*(e.dk||.07),p=0,x=de(c,Math.PI/2-u),_;if(e.leader||e.stems){let N=e.stems?e.stems[0]+Math.floor(s()*(e.stems[1]-e.stems[0]+1)):1,q=s()*6.28;for(let H=0;H<N;H++){let Q=0,it=N>1?de(q+H/N*6.28+s.r(-.5,.5),Math.PI/2-s.r(e.stemLean[0],e.stemLean[1])):x,lt=(e.leader||d/i)*i*(H?s.r(.8,.95):1);for(;f[Q].p[1]<lt;)it=Ce(Pt(it,[s.r(-1,1)*.03,N>1?.03:0,s.r(-1,1)*.03])),f.push({p:Pt(f[Q].p,he(it,g)),par:Q,d:it,kids:0,n:0}),f[Q].kids++,Q=f.length-1}_=0}else{for(;f[p].p[1]<d;)x=Ce(Pt(x,[s.r(-1,1)*.05,0,s.r(-1,1)*.05])),f.push({p:Pt(f[p].p,he(x,g)),par:p,d:x,kids:0,n:0}),f[p].kids++,p=f.length-1;_=p}let y=[0,e.trop||0,0],P=new Map,S=N=>Math.floor(N/v),T=(N,q,H)=>(N+512)*1048576+(q+512)*1024+(H+512),R=N=>{let q=f[N].p,H=T(S(q[0]),S(q[1]),S(q[2])),Q=P.get(H);Q?Q.push(N):P.set(H,[N])};if(e.leader||e.stems)for(let N=1;N<f.length;N++)f[N].p[1]>=d*.85&&R(N);else for(let N=_;N<f.length;N++)R(N);for(let N=0;N<90&&l.length;N++){let q=new Map;for(let H=l.length-1;H>=0;H--){let Q=l[H],it=-1,lt=v,Ct=S(Q[0]),Rt=S(Q[1]),W=S(Q[2]);for(let K=Ct-1;K<=Ct+1;K++)for(let pt=Rt-1;pt<=Rt+1;pt++)for(let gt=W-1;gt<=W+1;gt++){let zt=P.get(T(K,pt,gt));if(zt)for(let Yt of zt){let dt=f[Yt].p,Ft=Math.hypot(Q[0]-dt[0],Q[1]-dt[1],Q[2]-dt[2]);Ft<lt&&(lt=Ft,it=Yt)}}if(it<0)continue;if(lt<m){l.splice(H,1);continue}let tt=Ce([Q[0]-f[it].p[0],Q[1]-f[it].p[1],Q[2]-f[it].p[2]]),ot=q.get(it);ot?(ot[0]+=tt[0],ot[1]+=tt[1],ot[2]+=tt[2]):q.set(it,tt.slice())}if(!q.size)break;for(let[H,Q]of q){let it=f[H],lt=Ce(Pt(Pt(he(Ce(Q),1),he(it.d,e.stiff||.5)),Pt(y,[s.r(-1,1)*(e.wig||.1),s.r(-1,1)*(e.wig||.1)*.5,s.r(-1,1)*(e.wig||.1)])));if(it.kids>=3)continue;let Ct=Pt(it.p,he(lt,g));Ct[1]<i*.12||(f.push({p:Ct,par:H,d:lt,kids:0,n:0}),it.kids++,R(f.length-1))}}for(let N=f.length-1;N>0;N--){let q=f[N];q.n||(q.n=1),f[q.par].n+=q.n}f[0].n=Math.max(f[0].n,1);let b=i*(e.tipW||.005),M=f[0].n,C=i*e.tw,I=N=>Math.max(b,C*Math.pow(f[N].n/M,1/2.3)),F=i*(e.twigW||0);for(let N=1;N<f.length;N++){let q=f[N],H=f[q.par],Q=I(N);n.bark(H.p,q.p,I(q.par),Q,Q<F?2:3)}ki(n,s,[0,0,0],C,e.flare||4);let k=i*e.clu;for(let N=_+1;N<f.length;N++){let q=f[N];if(q.n>(e.leafN||3)||s()>(e.leafP??.85))continue;let[H,Q]=gi(q.d),it=Pt(Pt(q.p,Pt(he(H,s.r(-.5,.5)*k),he(Q,s.r(-.5,.5)*k))),[0,k*s.r(e.rise[0],e.rise[1]),0]);n.clump(Ze.LEAF,0,it,k*s.r(.8,1.2)*(q.n===1?1:.9),s.r(e.flat[0],e.flat[1]))}let V=e.fl;if(V)for(let N=_+1;N<f.length;N++){let q=f[N];if(q.n>V.n||s()>V.chance)continue;let H=q.p;if(V.kind==="dot")n.dot(V.ramp,Pt(H,[s.r(-1,1)*k*.6,s.r(V.dy[0],V.dy[1])*k,s.r(-1,1)*k*.6]),i*V.size*s.r(.8,1.2));else if(V.kind==="hang")for(let Q=0;Q<4;Q++)n.dot(V.ramp,Pt(H,[s.r(-.3,.3)*k,-k*(.4+Q*.45),s.r(-.3,.3)*k]),i*V.size*(1-Q*.15));else if(V.kind==="panicle"){let Q=Pt(H,[0,k*s.r(V.dy[0],V.dy[1]),0]),it=i*V.size*s.r(.8,1.2);for(let lt=0;lt<3;lt++)n.clump(Ze.FLOWER,V.ramp,Pt(Q,[0,it*lt*1.1,0]),it*(1-lt*.28),1)}else if(V.kind==="umbel"){let Q=Pt(H,[s.r(-.3,.3)*k,k*s.r(V.dy[0],V.dy[1]),s.r(-.3,.3)*k]),it=3+Math.floor(s()*3),lt=i*V.size;for(let Ct=0;Ct<it;Ct++){let Rt=Ct/it*6.28+s.r(-.4,.4),W=s.r(-1,.6),tt=lt*s.r(1.2,2),ot=s()<(V.bud||.3);n.dot(ot?2:V.ramp,Pt(Q,[Math.cos(Rt)*Math.cos(W)*tt,Math.sin(W)*tt,Math.sin(Rt)*Math.cos(W)*tt]),lt*(ot?.6:s.r(.85,1.15)))}s()<(V.mass||0)&&n.clump(Ze.FLOWER,V.ramp,Pt(Q,[0,lt*.5,0]),lt*s.r(2.2,2.9),s.r(.75,.95))}else n.clump(Ze.FLOWER,V.ramp,Pt(H,[0,k*s.r(V.dy[0],V.dy[1]),0]),i*V.size*s.r(.8,1.2),V.flat||.7)}return n.out()}var ce=(i,t,e,n,s,r,a,o,l,h=.35)=>({kids:i,from:t,spread:e,el:[n,s],len:[r,a],up0:o,up1:l,taper:h}),Ms={0:{trunk:.3,tw:.1,lean:.04,limbs:[5,6],el:[.45,.9],len:[.6,.72],wig:.12,out:.02,env:{type:"ell",cy:.62,rx:.58,ryT:.38,ryB:.4},clu:.05,step:1.3,pair:.6,rise:[.1,.5],flat:[.7,.85],leafFrom:2,br:[ce(4,.3,.9,.1,.5,.45,.6,.02,-.06),ce(3,.3,.9,0,.5,.35,.55,.02,-.03)]},4:{trunk:.3,tw:.08,limbs:[4,5],el:[.6,.95],len:[.45,.6],wig:.08,env:{type:"ell",cy:.6,rx:.42,ryT:.4,ryB:.3},clu:.048,step:1.25,pair:.6,rise:[.1,.5],flat:[.75,.9],leafFrom:2,br:[ce(4,.3,.8,.2,.7,.45,.6,.03,-.04),ce(3,.3,.8,.1,.6,.35,.55,.02,-.02)]},34:{trunk:.38,tw:.08,limbs:[4,5],el:[.5,.9],len:[.5,.62],wig:.1,env:{type:"ell",cy:.64,rx:.5,ryT:.36,ryB:.28},clu:.055,step:1.4,pair:.5,rise:[.1,.5],flat:[.7,.85],leafFrom:2,br:[ce(4,.3,.9,.1,.6,.45,.6,.02,-.05),ce(3,.3,.9,0,.5,.35,.5,0,-.04)],fl:{kind:"dot",ramp:2,order:3,from:.4,step:.12,chance:.4,dy:[-1,-.6],size:.014}},35:{trunk:.28,tw:.075,limbs:[5,6],el:[.95,1.22],len:[.62,.75],wig:.06,out:.03,env:{type:"vase",y0:.3,r0:.1,y1:.78,r1:.5,capH:.2},clu:.04,step:1.3,pair:.6,rise:[-.2,.3],flat:[.7,.85],leafFrom:2,inward:.1,br:[ce(4,.35,.6,.3,.8,.4,.55,-.01,-.07),ce(3,.3,.8,-.2,.3,.35,.5,-.02,-.06)]},36:{trunk:.22,tw:.075,leader:.9,lfrom:.25,lto:.92,limbs:[10,12],el:[.55,.85],len:[.42,.5],wig:.05,env:{type:"ell",cy:.55,rx:.38,ryT:.45,ryB:.33},clu:.046,step:1.2,pair:.65,rise:[.1,.5],flat:[.75,.9],leafFrom:1,br:[ce(3,.3,.9,0,.5,.4,.55,.02,-.04),ce(2,.3,.8,0,.5,.35,.5,0,-.03)]},38:{trunk:.48,tw:.065,leader:.75,lfrom:.62,lto:.95,limbs:[5,6],el:[.6,.95],len:[.36,.44],wig:.04,env:{type:"ell",cy:.74,rx:.36,ryT:.26,ryB:.2},clu:.06,step:1.5,pair:.4,rise:[.2,.6],flat:[.7,.85],leafFrom:2,br:[ce(3,.4,.8,.2,.6,.4,.55,.03,-.02),ce(2,.4,.8,.1,.5,.35,.5,.02,0)]},39:{trunk:.24,tw:.08,limbs:[5,6],el:[.7,1.05],len:[.55,.68],wig:.06,env:{type:"ell",cy:.58,rx:.46,ryT:.42,ryB:.34},clu:.042,step:1.2,pair:.7,rise:[0,.4],flat:[.6,.75],leafFrom:2,br:[ce(4,.25,.9,.1,.6,.45,.6,.02,-.05),ce(3,.3,.9,-.1,.4,.35,.5,0,-.04)]},9:{trunk:.26,tw:.09,lean:.1,limbs:[4,5],el:[.45,.85],len:[.5,.62],wig:.12,env:{type:"ell",cy:.58,rx:.5,ryT:.36,ryB:.26},clu:.05,step:1.3,pair:.6,rise:[.1,.5],flat:[.75,.9],leafFrom:2,br:[ce(4,.3,.9,.1,.6,.45,.6,.02,-.06),ce(3,.3,.9,0,.5,.35,.5,0,-.05)],fl:{kind:"dot",ramp:1,order:2,from:.3,step:.07,chance:.6,dy:[-.6,.2],size:.022}},40:{trunk:.16,tw:.07,lean:.15,limbs:[4,5],el:[.7,1.1],len:[.6,.72],wig:.08,env:{type:"ell",cy:.58,rx:.44,ryT:.42,ryB:.36},clu:.045,step:1.5,pair:.4,rise:[.1,.5],flat:[.75,.9],leafFrom:2,br:[ce(3,.3,.8,.3,.8,.45,.6,.03,-.02),ce(3,.3,.8,.2,.7,.35,.5,.03,0)],fl:{kind:"clump",ramp:1,order:2,from:.4,step:.06,chance:.8,dy:[.3,.8],size:.026,flat:1.15}},43:{trunk:.3,tw:.075,limbs:[4,5],el:[.5,.9],len:[.5,.62],wig:.08,env:{type:"ell",cy:.6,rx:.48,ryT:.36,ryB:.28},clu:.045,step:1.3,pair:.6,rise:[.1,.5],flat:[.65,.8],leafFrom:2,br:[ce(4,.3,.9,.1,.6,.45,.6,.02,-.04),ce(3,.3,.9,0,.5,.35,.5,0,-.03)],fl:{kind:"panicle",ramp:1,order:3,from:.7,step:.12,chance:.85,dy:[.5,.9],size:.022}},44:{trunk:.32,tw:.09,limbs:[3,4],el:[.5,.9],len:[.5,.62],wig:.06,env:{type:"ell",cy:.62,rx:.48,ryT:.34,ryB:.26},clu:.065,step:1.6,pair:.4,rise:[.2,.6],flat:[.75,.9],leafFrom:2,br:[ce(3,.35,.9,.2,.6,.45,.6,.02,-.02),ce(2,.35,.8,.1,.6,.4,.55,.02,0)],fl:{kind:"panicle",ramp:1,order:3,from:.75,step:.12,chance:.9,dy:[.5,.9],size:.026}},54:{trunk:.3,tw:.065,limbs:[4,5],el:[.8,1.1],len:[.5,.62],wig:.06,env:{type:"ell",cy:.62,rx:.34,ryT:.38,ryB:.28},clu:.042,step:1.25,pair:.6,rise:[0,.4],flat:[.65,.8],leafFrom:2,br:[ce(3,.3,.8,.3,.8,.45,.6,.03,-.02),ce(3,.3,.8,.1,.6,.35,.5,0,-.03)],fl:{kind:"dot",ramp:1,order:3,from:.7,step:.1,chance:.7,dy:[.2,.7],size:.02}},55:{trunk:.28,tw:.065,limbs:[4,5],el:[.7,1],len:[.5,.62],wig:.08,env:{type:"ell",cy:.6,rx:.4,ryT:.4,ryB:.3},clu:.045,step:1.3,pair:.6,rise:[.1,.5],flat:[.7,.85],leafFrom:2,br:[ce(4,.3,.8,.2,.7,.45,.6,.02,-.05),ce(3,.3,.8,0,.5,.35,.5,0,-.05)],fl:{kind:"hang",ramp:1,order:3,from:.5,step:.09,chance:.6,size:.016}},96:{trunk:.2,tw:.075,lean:.2,limbs:[4,5],el:[.45,.8],len:[.6,.75],wig:.12,out:.02,env:{type:"ell",cy:.58,rx:.62,ryT:.38,ryB:.32},clu:.05,step:1.25,pair:.6,rise:[0,.25],flat:[.42,.55],leafFrom:2,br:[ce(4,.25,.9,-.05,.25,.45,.6,0,-.04),ce(3,.3,.9,-.1,.2,.35,.5,0,-.03)]}};for(let i in Ms)Ms[i].br.push(ce(0,0,0,0,0,0,0,0,0)),Ms[i].salt=+i;var $s={6:ev,2:nv,45:iv,46:sv,41:rv};for(let i in Ms)$s[i]=(t,e)=>ov(t,e,Ms[i]);var Wh={0:{nA:380,shell:.5,wig:.2,stiff:.35,trop:-.02,clu:.068},4:{nA:340,shell:.55,wig:.1,stiff:.5,trop:.04,clu:.062},34:{nA:330,shell:.6,wig:.14,stiff:.45,trop:0,clu:.07},35:{nA:320,shell:.85,wig:.08,stiff:.7,trop:.1,clu:.055,trunkK:.85,env:{type:"vase",y0:.28,r0:.06,y1:.8,r1:.56,capH:.16}},36:{nA:360,shell:.45,wig:.06,stiff:.6,trop:.05,clu:.06},38:{nA:160,shell:.6,wig:.05,stiff:.7,trop:.06,clu:.08},39:{nA:380,shell:.5,wig:.08,stiff:.5,trop:.02,clu:.058,trunkK:.8},9:{nA:240,shell:.5,wig:.18,stiff:.4,trop:-.02,clu:.065},40:{nA:150,shell:.6,wig:.1,stiff:.6,trop:.06,clu:.058,trunkK:.6,leafP:0,fl:{kind:"clump",ramp:1,n:1,chance:.85,dy:[.25,.55],size:.026,flat:1.35}},43:{nA:280,shell:.6,wig:.1,stiff:.5,trop:0,clu:.06},44:{nA:200,shell:.6,wig:.08,stiff:.55,trop:.02,clu:.085},54:{nA:240,shell:.55,wig:.08,stiff:.55,trop:.05,clu:.056},55:{nA:280,shell:.55,wig:.1,stiff:.5,trop:0,clu:.06},96:{nA:300,shell:.4,wig:.14,stiff:.45,trop:-.03,clu:.062,trunkK:.7,bands:[.16,.5],flat:[.4,.52]}};$s[42]=(i,t)=>Ol(i,t,{env:{type:"ell",cy:.6,rx:.48,ryT:.34,ryB:.3},tw:.085,lean:.06,nA:340,shell:.5,wig:.17,stiff:.4,trop:.02,trunkK:.85,clu:.034,leafP:.3,leafN:2,rise:[-.1,.4],flat:[.75,.9],salt:42,fl:{kind:"umbel",ramp:1,n:2,chance:.7,dy:[-.4,.3],size:.014,bud:.3,mass:.75}});var Xh={37:{env:{type:"ell",cy:.55,rx:.12,ryT:.45,ryB:.43},tw:.065,lean:.02,leader:.97,nA:420,shell:.55,wig:.06,stiff:.6,trop:.3,D:.035,di:.2,dk:.05,clu:.027,leafN:4,leafP:.95,flat:[1.1,1.35],salt:37},3:{env:{type:"ell",cy:.62,rx:.27,ryT:.36,ryB:.34},tw:.05,lean:.06,stems:[1,3],stemLean:[.06,.2],leader:.86,nA:340,shell:.45,wig:.14,stiff:.45,trop:-.06,clu:.029,leafN:4,leafP:.8,flat:[.8,1],twigW:.007,salt:3},53:{env:{type:"ell",cy:.7,rx:.2,ryT:.28,ryB:.28},tw:.05,lean:.03,leader:.94,nA:260,shell:.5,wig:.1,stiff:.5,trop:.06,clu:.032,leafN:4,leafP:.85,flat:[.8,1],twigW:.005,salt:53},49:{env:{type:"cone",y0:.2,y1:1,r0:.34,p:.45},tw:.06,lean:.02,leader:.93,nA:320,shell:.5,wig:.1,stiff:.55,trop:.02,clu:.037,leafN:4,flat:[.7,.85],salt:49,fl:{kind:"hang",ramp:2,n:1,chance:.18,size:.007}},50:{env:{type:"ell",cy:.64,rx:.22,ryT:.36,ryB:.34},tw:.07,lean:.03,leader:.9,nA:280,shell:.6,wig:.08,stiff:.55,trop:.14,clu:.039,leafN:4,leafP:.85,flat:[.85,1.05],salt:50}};for(let i in Xh)$s[i]=(t,e)=>Ol(t,e,{rise:[-.1,.35],...Xh[i]});for(let i in Wh){let t=Ms[i],e=Wh[i],n={...t,...e,rise:[-.1,.4],flat:e.flat||t.flat,fl:e.fl!==void 0?e.fl:t.fl?{...t.fl,n:t.fl.order>=3?1:3}:null};$s[i]=(s,r)=>Ol(s,r,n)}var kl={0:{leafK:Re.LOBED},4:{leafK:Re.PALMATE},34:{leafK:Re.PALMATE,barkK:Fe.FLAKING},35:{leafK:Re.DEFAULT},36:{leafK:Re.HEART},38:{leafK:Re.PALMATE,barkK:Fe.SMOOTH},39:{leafK:Re.DEFAULT,barkK:Fe.SMOOTH},9:{leafK:Re.DEFAULT},40:{leafK:Re.DEFAULT,barkK:Fe.SMOOTH},43:{leafK:Re.COMPOUND},44:{leafK:Re.HEART},54:{leafK:Re.COMPOUND,barkK:Fe.SMOOTH},55:{leafK:Re.DEFAULT,barkK:Fe.CHERRY},96:{leafK:Re.PALMATE,barkK:Fe.SMOOTH},45:{ramp:[[2578979,10473849],[12087432,16775930],[9190488,15769784],[1446416,5918278]],leafK:Re.BLOSSOM,barkK:Fe.FURROWED},46:{leafK:Re.BLOSSOM,barkK:Fe.SMOOTH},41:{leafK:Re.BLOSSOM,barkK:Fe.CHERRY},42:{leafK:Re.BLOSSOM,barkK:Fe.FLAKING},37:{ramp:[[2575388,10471780],[2575388,10471780],[3813414,9075300],[2894888,15131864]],barkK:Fe.POPLAR},3:{ramp:[[4023331,13360767],[4023331,13360767],[2758674,8014908],[1841688,16184298]],barkK:Fe.BIRCH},53:{ramp:[[8542733,15918211],[8542733,15918211],[3813414,9075300],[2500130,14738130]],barkK:Fe.POPLAR},49:{ramp:[[1652766,7380823],[1652766,7380823],[2365458,6965812],[2959396,7957601]],barkK:Fe.FURROWED},50:{barkK:Fe.FURROWED},6:{ramp:[[8015366,16770688],[8015366,16770688],[8015366,16770688],[3090724,10260868]],leafK:Re.FAN,barkK:Fe.FURROWED,brush:3},2:{ramp:[[8802410,16773620],[8802410,16773620],[10107994,15902396],[2167573,9069920]],leafK:Re.BLOSSOM,barkK:Fe.CHERRY,brush:3}};function Kh(i,t,e){let n=$s[i];return n?n(e,t):null}var lv=[0,0,0],re={BARK:0,LEAF:1,FLOWER:2,NEEDLE:3,DOT:4,FROND:5,PADDLE:6,SPIKE:7,STRAND:8},cv=[0,.23492,.43838,.63145,.81805,1],$h=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],sa=i=>Math.max(0,Math.min(1,i));function hv(i,t,e){let n=t<4?t:0,s=$h(i.ramp[n][0]),r=$h(i.ramp[n][1]);t===4&&(s=[s[0]+.03,s[1]+.02,s[2]-.02],r=[r[0]+.07,r[1]+.05,r[2]-.05]),t===5&&(s=[s[0]-.02,s[1],s[2]+.03],r=[r[0]-.05,r[1]-.01,r[2]+.05]);let a=e*.2,o=(1-a)*(1-a),l=a*a,h=cv[e],c=[0,1,2].map(u=>s[u]+(r[u]-s[u])*h);return[sa(c[0]-.015*o+.045*l),sa(c[1]+.03*l),sa(c[2]+.05*o-.035*l)]}function uv(i){let t=i>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function fv(i,t,e=!1){let n=i.length/10,s=[];for(let C=0;C<n;C++)s.push(Array.from(i.subarray(C*10,C*10+10)));let r=t.height,a=[0,0,0],o=0,l=C=>C===re.LEAF||C===re.FLOWER||C===re.NEEDLE||C===re.DOT;for(let C of s)l(C[0])&&(a[0]+=C[2],a[1]+=C[3],a[2]+=C[4],o++);o?a=a.map(C=>C/o):a=[0,r*.6,0];let h=.05;for(let C of s)l(C[0])&&(h=Math.max(h,Math.hypot(C[2]-a[0],C[3]-a[1],C[4]-a[2])));h*=.85;let c=[],u=[],d=[],f=[],g=[],v=[],m=[],p=[],x=0;for(let C of s)l(C[0])&&x++;let _=e?[]:s.filter(C=>C[0]===re.LEAF||C[0]===re.FLOWER||C[0]===re.NEEDLE).map(C=>[C[2],C[3],C[4],C[8]*1.02,C[8]*C[9]*1.02]),y=C=>{let I=[0,0,0];for(let V of _){if(V===C)continue;let N=V[0]-C[0],q=V[1]-C[1],H=V[2]-C[2],Q=Math.hypot(N,q,H)||1,it=Q/(C[3]+V[3]);if(it>1.6)continue;let lt=Math.min(1,(1.6-it)/.9)*Math.min(1.5,V[3]/C[3]);I[0]+=N/Q*lt,I[1]+=q/Q*lt,I[2]+=H/Q*lt}let F=Math.hypot(...I),k=F>1.2?1.2/F:1;return I.map(V=>V*k)},P=-1,S=uv(t.sp*7919+13),T=(C,I,F,k,V,N,q=lv)=>{c.push(C[0],C[1],C[2]),u.push(I[0],I[1]),d.push(F[0],F[1]),f.push(k[0],k[1],k[2]),g.push(V[0],V[1],V[2],V[3]),v.push(N),m.push(q[0],q[1],q[2])},R=(C,I,F,k)=>{let V=c.length/3;T(...C),T(...I),T(...F),T(...k),p.push(V,V+1,V+2,V,V+2,V+3)},b=C=>Math.max(0,Math.min(1.3,C/r));for(let C of s){let[I,F,k,V,N,q,H,Q,it,lt]=C,Ct=S();if(I===re.LEAF||I===re.FLOWER||I===re.NEEDLE||I===re.DOT){if(e&&x>10&&Ct>.5)continue;let Rt=[(k-a[0])/h,(V-a[1])/h,(N-a[2])/h],W=Math.hypot(Rt[0],Rt[1]+.3,Rt[2])||1,tt=[Rt[0]/W,(Rt[1]+.3)/W,Rt[2]/W],ot=Math.min(1,Math.hypot(...Rt)),K=sa(-Rt[1]),pt=(I===re.DOT,it),gt=I===re.DOT?it:it*lt,zt=(I===re.DOT?1:1.18)*(e&&x>10?1.3:1),Yt=(I===re.LEAF||I===re.NEEDLE)&&F===0?Ct<.125?4:Ct<.25?5:0:F,dt=[I,Yt,Ct,Math.min(ot,.999)+Math.floor(K*99)*2],Ft=[k,V,N],L=[pt*zt,gt*zt],Zt=b(V);if(I!==re.DOT&&P++,!e&&I===re.DOT){let ht=null,wt=1.08;for(let ut of _){let Nt=(k-ut[0])/ut[3],bt=(V-ut[1])/ut[4],A=(N-ut[2])/ut[3],w=Math.hypot(Nt,bt,A);w<wt&&(wt=w,ht=[ut,Nt,bt,A,w])}if(ht){let[ut,Nt,bt,A,w]=ht,B=1.06/Math.max(w,.05);Ft[0]=ut[0]+Nt*B*ut[3],Ft[1]=ut[1]+bt*B*ut[4],Ft[2]=ut[2]+A*B*ut[3]}}if(!e&&I!==re.DOT){let ht=y(_[P]),wt=[I+30,dt[1],dt[2],dt[3]];R([Ft,[-1,-1],L,tt,wt,Zt,ht],[Ft,[1,-1],L,tt,wt,Zt,ht],[Ft,[1,1],L,tt,wt,Zt,ht],[Ft,[-1,1],L,tt,wt,Zt,ht]);continue}R([Ft,[-1,-1],L,tt,dt,Zt],[Ft,[1,-1],L,tt,dt,Zt],[Ft,[1,1],L,tt,dt,Zt],[Ft,[-1,1],L,tt,dt,Zt])}else if(I===re.BARK){if(e&&it<.03)continue;let Rt=[k,V,N],W=[q,H,Q],tt=[q-k,H-V,Q-N],ot=Math.hypot(...tt)||1e-4,K=tt.map(ht=>ht/ot),pt=Math.abs(K[1])<.9?[0,1,0]:[1,0,0],gt=[pt[1]*K[2]-pt[2]*K[1],pt[2]*K[0]-pt[0]*K[2],pt[0]*K[1]-pt[1]*K[0]],zt=Math.hypot(...gt);gt=gt.map(ht=>ht/zt);let Yt=[K[1]*gt[2]-K[2]*gt[1],K[2]*gt[0]-K[0]*gt[2],K[0]*gt[1]-K[1]*gt[0]],dt=e?it>.1?5:3:it>.06?7:5,Ft=Math.max(.004,it*.5),L=Math.max(.003,lt*.5),Zt=[I,F,Ct,0];for(let ht=0;ht<dt;ht++){let wt=ht/dt*Math.PI*2,ut=(ht+1)/dt*Math.PI*2,Nt=[0,1,2].map(j=>gt[j]*Math.cos(wt)+Yt[j]*Math.sin(wt)),bt=[0,1,2].map(j=>gt[j]*Math.cos(ut)+Yt[j]*Math.sin(ut)),A=[0,1,2].map(j=>Rt[j]+Nt[j]*Ft),w=[0,1,2].map(j=>Rt[j]+bt[j]*Ft),B=[0,1,2].map(j=>W[j]+Nt[j]*L),J=[0,1,2].map(j=>W[j]+bt[j]*L);R([A,[0,0],[0,0],Nt,Zt,b(A[1])],[w,[0,0],[0,0],bt,Zt,b(w[1])],[J,[0,1],[0,0],bt,Zt,b(J[1])],[B,[0,1],[0,0],Nt,Zt,b(B[1])])}}else if(I===re.FROND||I===re.PADDLE){let Rt=q,W=H,tt=Q,ot=[Math.cos(Rt),0,Math.sin(Rt)],K=[-Math.sin(Rt),0,Math.cos(Rt)],pt=Math.round(lt),gt=I===re.FROND?.55:pt===2?.05:pt===1?.22:.38,zt=(I===re.FROND?12:9)/(e?2:1),Yt=Ft=>[k+ot[0]*tt*Ft*Math.cos(W),V+tt*Ft*Math.sin(W)-gt*tt*Ft*Ft,N+ot[2]*tt*Ft*Math.cos(W)],dt=[I,F,Ct,pt];for(let Ft=0;Ft<zt;Ft++){let L=Ft/zt,Zt=(Ft+1)/zt,ht=Yt(L),wt=Yt(Zt),ut=[wt[0]-ht[0],wt[1]-ht[1],wt[2]-ht[2]],Nt=[K[1]*ut[2]-K[2]*ut[1],K[2]*ut[0]-K[0]*ut[2],K[0]*ut[1]-K[1]*ut[0]],bt=Math.hypot(...Nt)||1;if(Nt=Nt.map(A=>A/bt),Nt[1]<0&&(Nt=Nt.map(A=>-A)),I===re.PADDLE){let A=Jt=>it*.5*Math.sin(Math.PI*Math.min(1,Jt*1.08))*(pt===2?.8:1),w=A(L),B=A(Zt),J=[ht[0]-K[0]*w,ht[1],ht[2]-K[2]*w],j=[ht[0]+K[0]*w,ht[1],ht[2]+K[2]*w],Z=[wt[0]-K[0]*B,wt[1],wt[2]-K[2]*B],St=[wt[0]+K[0]*B,wt[1],wt[2]+K[2]*B],ct=b(ht[1])+L*.4,vt=b(wt[1])+Zt*.4;R([J,[-1,L],[0,0],Nt,dt,ct],[j,[1,L],[0,0],Nt,dt,ct],[St,[1,Zt],[0,0],Nt,dt,vt],[Z,[-1,Zt],[0,0],Nt,dt,vt])}else{let A=it*Math.sin(Math.PI*Math.min(1,L*1.15))*(1-.25*L),w=b(ht[1])+L*.5,B=.01;R([[ht[0]-K[0]*B,ht[1],ht[2]-K[2]*B],[0,L],[0,0],Nt,dt,w],[[ht[0]+K[0]*B,ht[1],ht[2]+K[2]*B],[0,L],[0,0],Nt,dt,w],[[wt[0]+K[0]*B,wt[1],wt[2]+K[2]*B],[0,Zt],[0,0],Nt,dt,w],[[wt[0]-K[0]*B,wt[1],wt[2]-K[2]*B],[0,Zt],[0,0],Nt,dt,w]);for(let J of[-1,1])for(let j of e?[.25]:[0,.5]){let Z=L+j/zt,St=Yt(Z),ct=Yt(Z+.6/zt),vt=[St[0]+K[0]*A*J+ot[0]*A*.3,St[1]-A*.55,St[2]+K[2]*A*J+ot[2]*A*.3],Jt=[ct[0]+K[0]*A*J*.9+ot[0]*A*.35,ct[1]-A*.6,ct[2]+K[2]*A*J*.9+ot[2]*A*.35],rt=b(vt[1])+Z*.5;R([St,[.2*J,Z],[0,0],Nt,dt,w],[vt,[J,Z],[0,0],Nt,dt,rt],[Jt,[J,Z],[0,0],Nt,dt,rt],[ct,[.2*J,Z],[0,0],Nt,dt,w])}}}}else if(I===re.STRAND&&!e){let Rt=H,W=Math.max(.01,r*.008)*1.15,tt=Math.hypot(k,N)||1,ot=k/tt,K=N/tt,pt=Math.max(3,Math.min(14,Math.round(Rt/.1))),gt=[I+10,F,Ct,Rt],zt=b(V);for(let Yt=0;Yt<2;Yt++){let dt=null;for(let Ft=0;Ft<=pt;Ft++){let L=Ft/pt,Zt=.1*Rt*Math.sin(Math.min(1,L*2.5)*Math.PI/2)+.02*Rt*Math.sin(L*7+Ct*20),ht=[k+ot*Zt+K*.03*Rt*Math.sin(L*5+Ct*9),V-Rt*L,N+K*Zt-ot*.03*Rt*Math.sin(L*5+Ct*9)],wt=Ct*6.2832+Yt*Math.PI/2+L*2.4,ut=Math.cos(wt)*W,Nt=Math.sin(wt)*W,bt=[-Math.sin(wt),0,Math.cos(wt)],A={L:[ht[0]-ut,ht[1],ht[2]-Nt],R:[ht[0]+ut,ht[1],ht[2]+Nt],t:L,nn:bt,sw:zt};dt&&R([dt.L,[-1,dt.t],[W,-1],dt.nn,gt,dt.sw],[dt.R,[1,dt.t],[W,-1],dt.nn,gt,dt.sw],[A.R,[1,L],[W,-1],bt,gt,A.sw],[A.L,[-1,L],[W,-1],bt,gt,A.sw]),dt=A}}}else if(I===re.SPIKE||I===re.STRAND){if(e&&Ct>.5)continue;let Rt=H,W=I===re.SPIKE?Math.max(.018,r*.022):Math.max(.01,r*.008),tt=I===re.SPIKE?[k,V+Rt,N]:[k,V-Rt,N],ot=[k,V,N],K=[I,F,Ct,Rt],pt=b(V),gt=I===re.STRAND?pt:b(tt[1]);R([ot,[-1,0],[W,-1],[0,1,0],K,pt],[ot,[1,0],[W,-1],[0,1,0],K,pt],[tt,[1,1],[W,-1],[0,1,0],K,gt],[tt,[-1,1],[W,-1],[0,1,0],K,gt])}}let M=new Se;return M.setAttribute("position",new Ot(c,3)),M.setAttribute("aCorner",new Ot(u,2)),M.setAttribute("aSize",new Ot(d,2)),M.setAttribute("normal",new Ot(f,3)),M.setAttribute("aInfo",new Ot(g,4)),M.setAttribute("aSway",new Ot(v,1)),M.setAttribute("aLocal",new Ot(m,3)),M.setIndex(p),M}var Zh=`
attribute vec2 aCorner; attribute vec2 aSize; attribute vec4 aInfo; attribute float aSway; attribute vec3 aLocal;
attribute vec3 iPos; attribute float iScale; attribute float iRot; attribute vec3 iTint; attribute float iFade;
uniform float uH;
varying vec2 vCor; varying vec3 vN; varying vec4 vInfo; varying vec3 vW; varying float vD; varying float vFade; varying vec3 vTint; varying vec3 vVL; varying float vY;
varying vec3 vLoc; varying vec3 vV; varying float vRad;
void main(){
  float c = cos(iRot), s = sin(iRot);
  vec3 p = position * iScale; p = vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z);
  vec3 nn = vec3(c * normal.x - s * normal.z, normal.y, s * normal.x + c * normal.z);
  // layered sway: the whole plant leans with the wind and its gusts, clusters and leaves flutter on top
  float g = gust(iPos.xz), ph = iPos.x * 0.37 + iPos.z * 0.21;
  float w = pow(aSway, 1.5) * iScale * uH;
  vec2 bend = uWind * (0.035 + 0.12 * g) * (0.75 + 0.25 * sin(uTime * 1.3 + ph));
  float fl = aInfo.x > 0.5 ? 1.0 : 0.25;
  bend += vec2(sin(uTime * 4.1 + ph * 3.0 + aInfo.z * 20.0), cos(uTime * 3.6 + ph * 2.0 + aInfo.z * 13.0)) * 0.016 * (0.4 + g) * fl;
  p.xz += bend * w; p.y -= dot(bend, bend) * w * 0.4;
  if (aInfo.x == 8.0 || aInfo.x == 18.0) {
    // strands trail in the wind from where they hang (in metres, by the strand's own length) and swing a little
    float sl = aInfo.w * iScale, t2 = aCorner.y * aCorner.y;
    vec2 tr = (uWind * (0.25 + 0.6 * g) * 0.3 + vec2(sin(uTime * 1.7 + ph * 2.0 + aInfo.z * 9.0), cos(uTime * 1.3 + ph + aInfo.z * 7.0)) * 0.05) * t2 * sl;
    p.xz += tr; p.y += 0.5 * dot(tr, tr) / max(aCorner.y * sl, 0.05);
  }
  vec4 wp = modelMatrix * vec4(iPos + p, 1.0);
  vec4 v = viewMatrix * wp;
  float k = aInfo.x; vec3 vo = vec3(0.0);
  if (k == 1.0 || k == 2.0 || k == 3.0 || k == 4.0 || k > 30.5) vo.xy = aCorner * aSize * iScale;   // a card facing the eye
  else if (k == 7.0 || k == 8.0) {                                                           // a card turned round the upright
    vec3 r = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]) + vec3(1e-5, 0.0, 0.0));
    vo = mat3(viewMatrix) * (r * aCorner.x * aSize.x * iScale);
  }
  v.xyz += vo; vV = v.xyz; vRad = aSize.x * iScale / 1.18;
  vW = wp.xyz + transpose(mat3(viewMatrix)) * vo;
  vCor = aCorner; vN = nn; vInfo = aInfo; vFade = iFade; vTint = iTint; vY = position.y / uH;
  vLoc = vec3(c * aLocal.x - s * aLocal.z, aLocal.y, s * aLocal.x + c * aLocal.z);
  vVL = mat3(viewMatrix) * uSun;
  vD = -v.z; gl_Position = projectionMatrix * v;
}`,Jh=`
uniform vec3 uRamp[36]; uniform float uFloor; uniform float uGrain; uniform float uBrush; uniform float uH; uniform float uLeafK; uniform float uBarkK;
float uFlut = 0.0;
#ifdef IMPOSTOR
uniform mat4 projectionMatrix;
#endif
varying vec2 vCor; varying vec3 vN; varying vec4 vInfo; varying vec3 vW; varying float vD; varying float vFade; varying vec3 vTint; varying vec3 vVL; varying float vY;
varying vec3 vLoc; varying vec3 vV; varying float vRad;
vec3 ramp(int k, float tone, vec2 fc){
  float vv = tone * 5.0 + (bayer(fc) - 0.5) * 0.42 * (1.0 - 0.75 * uClean) + 0.21;
  int i = int(clamp(floor(vv + 0.5), 0.0, 5.0));
  return uRamp[k * 6 + i];
}
// close up, a cluster shows its leaves: jittered leaf shapes in a cell grid (two staggered layers);
float gShape = 0.0;   // the kind's own leaf shape for this pixel (0 the ADV leaf, 1 ginkgo fan, 2 cherry blossom)
// returns how far inside a leaf the point is (0 outside, 1 on the midrib), the leaf's random tone and the place along it
float leafCell(vec2 f, float rot0, float len, float wid, float spread, out float t, out float along){
  vec2 ci = floor(f), u = fract(f) - 0.5;
  float r1 = h21(ci), r2 = h21(ci + 17.3);
  u -= (vec2(r1, r2) - 0.5) * 0.28;
  float a = rot0 + (r1 - 0.5) * spread + uFlut * sin(uTime * (4.0 + 3.0 * r2) + r1 * 40.0), c = cos(a), s = sin(a);
  vec2 v = vec2(c * u.x + s * u.y, -s * u.x + c * u.y);
  if (gShape > 2.5) {
    t = r2;
    if (gShape < 3.5) {   // oak: an oblong leaf with rounded lobes down both sides
      float x = v.x / 0.46; along = x; if (abs(x) > 1.0) return 0.0;
      float w = 0.21 * pow(1.0 - x * x, 0.5) * (0.6 + 0.4 * abs(cos((x + 1.0) * 4.7)));
      return abs(v.y) > w ? 0.0 : 1.0 - abs(v.y) / w;
    }
    if (gShape < 4.5) {   // palmate (maple, plane, parasol): five pointed lobes spreading from the stalk
      vec2 q = v - vec2(-0.2, 0.0); float rr = length(q), aa = atan(q.y, q.x); along = rr * 2.0 - 1.0;
      if (abs(aa) > 1.75) return (abs(q.y) < 0.03 && q.x > -0.2) ? 0.5 : 0.0;
      float R = 0.46 * (0.36 + 0.64 * pow(abs(cos(aa * 3.93)), 1.6));
      return rr > R ? 0.0 : 1.0 - 0.9 * rr / R;
    }
    if (gShape < 5.5) {   // heart (linden, paulownia): broad, a notch at the stalk, a short point
      float x = v.x / 0.42; along = x; if (abs(x) > 1.0) return 0.0;
      if (x < -0.72 && abs(v.y) < 0.07) return 0.0;
      float w = 0.34 * pow(1.0 - x * x, 0.45) * (1.05 - 0.45 * max(x, 0.0));
      return abs(v.y) > w ? 0.0 : 1.0 - abs(v.y) / w;
    }
    // compound (rowan, golden rain): paired leaflets along a stalk and one at its end
    float x = v.x / 0.46; along = x; if (abs(x) > 1.0) return 0.0;
    if (abs(v.y) < 0.014) return 0.5;
    float xi = floor(x * 2.5 + 0.5) / 2.5, lx = (x - xi) * 0.46, ly = x > 0.85 ? abs(v.y) : abs(v.y) - 0.085;
    float e = (lx * lx) / (0.045 * 0.045) + (ly * ly) / (0.075 * 0.075);
    return e < 1.0 ? 0.75 - 0.4 * e : 0.0;
  }
  if (gShape > 0.5) {
    t = r2;
    if (gShape < 1.5) {   // a ginkgo fan: a wedge spreading from its stalk, notched in the middle of the outer edge
      vec2 q = v - vec2(-0.32, 0.0); float rr = length(q) / 0.64, aa = atan(q.y, q.x); along = rr * 2.0 - 1.0;
      if (rr < 0.34) return (abs(q.y) < 0.035 && q.x > 0.0) ? 0.5 : 0.0;   // the stalk
      if (rr > 1.0 - 0.28 * exp(-aa * aa * 40.0) || abs(aa) > 1.05) return 0.0;
      return 0.3 + 0.5 * (1.0 - rr);
    }
    // a cherry blossom: five round petals, each with a nick at its tip, and a deeper pink eye
    float rr = length(v) / 0.45, aa = atan(v.y, v.x), lobe = abs(cos(2.5 * aa)); along = rr;
    if (rr > 0.62 + 0.38 * lobe - 0.16 * pow(lobe, 30.0)) return 0.0;
    return rr < 0.24 ? 0.95 : 0.62 - 0.25 * rr;
  }
  float x = v.x / len; t = r2; along = x;
  if (abs(x) > 1.0) return 0.0;
  float w = wid * pow(1.0 - x * x, 0.65);
  return abs(v.y) > w ? 0.0 : 1.0 - abs(v.y) / w;
}
// the scene's light as a tint for the pre-lit ramps (1 in full daylight)
vec3 lightTint(){ return (uAmb * 0.55 + uSunCol * 0.75) / 1.01; }
void main(){
  if (vW.y < uClipY) discard;
  vec2 fc = gl_FragCoord.xy;
  float kind = floor(vInfo.x + 0.5); int pal = int(vInfo.y + 0.5); float rnd = vInfo.z;
  bool imp = kind > 29.5; if (imp) kind -= 30.0;      // near clumps: sphere impostors
  bool solid = kind > 9.5; if (solid) kind -= 10.0;   // near strands: 3D tresses
#ifdef IMPOSTOR
  gl_FragDepth = gl_FragCoord.z;
#endif
  vec3 L = normalize(uSun);
  vec3 col, glow = vec3(0.0); float tone;
  if (kind == 1.0 || kind == 2.0 || kind == 3.0) {
    // a cluster dab (v2_dab): brush cells, ragged edge, crown-volume light, dark rim on the shadow side.
    // Near (imp), the dab is a ball: each pixel finds the point of the sphere behind it, and the leaves, the brush and the
    // ragged rim are painted from that point's direction in the world (a cube-sphere chart), its light is the true
    // sphere normal's, and it writes the sphere's depth. Turning round a tree shows the same clumps from another side.
    vec2 qd = vCor * 1.18, q = qd; float d2 = dot(qd, qd), lamL, upY = q.y, pxK = 0.0;
    vec3 Nb = vec3(0.0);
    if (imp) {
      float z = sqrt(max(0.0, 1.0 - d2));
      vec3 nV = d2 < 1.0 ? vec3(qd, z) : vec3(qd * inversesqrt(d2), 0.0);
      Nb = normalize(nV * mat3(viewMatrix));                   // view to world (the transpose of the view's turn)
      // the paint uses a slightly rounder-than-true point near the rim, so rim leaves are not smeared thin
      vec3 Np = normalize(normalize(vec3(qd, max(z, 0.6))) * mat3(viewMatrix)), ad = abs(Np); vec2 uv; float fo;
      if (ad.x >= ad.y && ad.x >= ad.z) { uv = Np.zy / ad.x; fo = Np.x > 0.0 ? 0.0 : 1.0; }
      else if (ad.y >= ad.z) { uv = Np.xz / ad.y; fo = Np.y > 0.0 ? 2.0 : 3.0; }
      else { uv = Np.xy / ad.z; fo = Np.z > 0.0 ? 4.0 : 5.0; }
      q = uv * 0.95 + fo * 3.71;
      lamL = dot(Nb, L); upY = Nb.y;
      pxK = length(fwidth(vV.xy)) * 0.95 / max(vRad, 0.01);   // a screen pixel in the chart's units (smooth across seams)
      uFlut = 0.12 + 0.25 * gust(vW.xz);
#ifdef IMPOSTOR
      vec4 cp = projectionMatrix * vec4(vV.xy, vV.z + z * vRad * 0.6, 1.0);   // a ball a little flattened toward the eye
      gl_FragDepth = cp.z / cp.w * 0.5 + 0.5;
#endif
    }
    bool needle = kind == 3.0;
    gShape = kind == 1.0 ? (abs(uLeafK - 2.0) < 0.5 ? 0.0 : uLeafK) : ((kind == 2.0 && abs(uLeafK - 2.0) < 0.5) ? 2.0 : 0.0);
    float br = needle ? 2.0 : (kind == 2.0 ? 3.0 : uBrush);
    vec2 f = q * 18.0 * (0.05 / uGrain) * 0.5 + rnd * 37.0;
    float n, inner = 0.0;
    if (br == 2.0) n = h21(floor(vec2(f.x * 0.45, f.y * 1.4)));
    else if (br == 1.0) { vec2 c = f * 1.4, ci = floor(c), u = c - ci - 0.5; n = h21(ci); inner = 0.25 - dot(u, u); }
    else if (br == 3.0) n = h21(floor(f * 1.6));
    else { vec2 c = f * 0.8, ci = floor(c), u = c - ci - 0.5; n = h21(ci); inner = (-u.x * 0.6 + u.y) * 0.35; }
    float edge = 1.15 - 0.5 * n;
    if (needle && upY < 0.0) edge += 0.35 * upY * n;
    // near: the cluster's own leaves (needles, petals) instead of brush cells, when they are several pixels big
    // leaves across a clump: a ginkgo tuft is 3-5 fans, a cherry cluster 4-6 blossoms; ADV's clumps are many small leaves
    float gk = gShape > 2.5 ? 0.95 : gShape > 1.5 ? 1.15 : (gShape > 0.5 ? 0.85 : (needle ? 6.0 : (kind == 2.0 ? 4.4 : 3.4)));
    vec2 g = q * gk + rnd * 19.0;
    float px = imp ? pxK * gk : length(fwidth(g)), gap = 0.0, leafT = 0.0, rib = 0.0;
    if (px < (gShape > 0.5 ? 0.17 : 0.1) + 0.06 * bayer(fc)) {   // a kind with its own leaf shape shows it down to a few pixels a leaf
      float t1, a1, t2, a2, L1, L2;
      float len = needle ? 0.5 : (kind == 2.0 ? 0.3 : 0.47), wid = needle ? 0.055 : (kind == 2.0 ? 0.3 : 0.2), spr = needle ? 0.5 : (gShape > 0.5 ? 1.2 : 2.4);
      L1 = leafCell(g, rnd * 6.28, len, wid, spr, t1, a1);
      L2 = leafCell(g + vec2(0.5, 0.41), rnd * 6.28 + 0.9, len, wid, spr, t2, a2);
      float L = max(L1, L2); bool two = L2 > 0.0;
      edge = 1.12 - 0.3 * h21(floor(g) + 3.0);
      if (L <= 0.0) { if (d2 > edge - 0.32) discard; gap = 1.0; }
      else { n = two ? t2 : t1; leafT = two ? a2 : a1; rib = (two ? L2 : L1) > 0.86 && !needle ? 1.0 : 0.0; }
      inner = 0.0;
    }
    if (d2 > edge) discard;
    if (uDepthPass > 0.5) {
      // seen from the sun: gaps between the leaves that open and close as they flutter (moving flecks of light below)
      // gaps are laid across the light's view (so a gap goes through every layer of the crown, as real gaps do) and
      // shift as the wind moves the leaves; each dab's own rim is more open
      float gu = gust(vW.xz);
      vec3 T1 = normalize(cross(L, vec3(0.0, 1.0, 0.0))), T2 = cross(T1, L);
      vec2 hp = vec2(dot(vW, T1), dot(vW, T2)) * 4.8 + vec2(sin(uTime * 1.9 + vW.x * 4.0), cos(uTime * 1.6 + vW.z * 4.0)) * (0.15 + 0.45 * gu);
      float gapN = vnoise(hp) * 0.65 + vnoise(hp * 2.3 + 7.0) * 0.35;
      if (gapN + 0.12 * d2 > (needle ? 0.58 : 0.6)) discard;
      gl_FragColor = vec4(1.0); return;
    }
    if (vFade < 0.999 && bayer(fc) > vFade) discard;
    float outer = fract(vInfo.w), below = floor(vInfo.w * 0.5) / 99.0;
    vec3 N = normalize(vN);
    // near, the light reaching the ball's own surface point (clumps shade the ones below them); far, the crown's
    vec3 pW = imp ? vW + normalize(cameraPosition - vW) * sqrt(max(0.0, 1.0 - d2)) * vRad : vW;   // the ball's surface point
    float sh = imp ? shadowAt(pW + L * vRad * 0.8 + Nb * 0.02, Nb) : shadowAt(vW + L * 0.35 * uH, N);
    float lam = max(0.0, dot(N, L)) * (imp ? 0.5 + 0.5 * sh : 0.35 + 0.65 * sh);
    vec3 V = normalize(cameraPosition - vW);
    float facing = dot(N, V), back = clamp(-dot(normalize(vec3(L.x, 0.0, L.z)), normalize(vec3(V.x, 0.0, V.z))), 0.0, 1.0);
    float rim = back * clamp(1.0 - abs(facing), 0.0, 1.0) * outer * 0.35;
    tone = max(uFloor, clamp(0.08 + 0.50 * lam + 0.20 * outer + 0.08 * facing - 0.28 * below + rim + 0.1 * max(N.y, 0.0), 0.0, 1.0));
    if (!imp) { float qq = 1.0 - min(d2, 1.0), zz = qq * (1.5 - 0.5 * qq); lamL = q.x * vVL.x + q.y * vVL.y + zz * vVL.z; }
    tone += uClean * (lam - 0.35) * 0.25;   // clean look: the clump's own light and shade, less speckle
    // near balls: the sky still lights the shaded side (never a black hole): lift the sun's light softly, keeping its
    // order, then add the sky from above and draw the brush, creases and leaves on top, so a ball in shade keeps its
    // roundness, its leaves and the dark gaps between them
    if (imp) { float fl = 0.26 + 0.5 * uFloor; if (tone < fl) tone = fl - 0.2 * (1.0 - exp((tone - fl) / 0.2)); tone += 0.12 * Nb.y * (1.0 - sh); }
    tone += (n - 0.5) * 0.3 * (1.0 - 0.65 * uClean) + inner * 0.5 * (1.0 - 0.5 * uClean) + (lamL - 0.25) * (imp ? 0.2 : 0.28) * (0.4 + 0.6 * sh) - (upY < -0.4 ? (-upY - 0.4) * 0.3 : 0.0);
    if (d2 > edge - 0.14 && lamL < -0.15) tone -= imp ? 0.09 : 0.2;
    if (imp && needle) tone += (n - 0.5) * 0.2;              // a needle ball keeps its combed strokes in the clean look
    if (imp) tone -= 0.26 * max(0.0, dot(Nb, vLoc)) + 0.04 * length(vLoc);   // the side crowded by its neighbours: the creases
    tone += -0.32 * gap + leafT * 0.07 * sign(imp ? lamL + 0.2 : vVL.x + 0.2) - 0.07 * rib;   // depth between leaves, each leaf's own turn
    col = ramp(pal, tone, fc);
    if (gShape > 1.5 && rib > 0.5) col = ramp(2, tone + 0.15, fc);   // the blossom's deeper eye
    // against the sun, light comes through the leaves: the thin rims and outer clumps glow warm
    float bk = max(0.0, dot(-V, L)), thin = imp ? smoothstep(0.35, 1.0, d2) * 0.7 + 0.3 * outer : 0.4 + 0.6 * outer;
    glow = uRamp[pal * 6 + 5] * vec3(1.06, 1.02, 0.78) * pow(bk, 3.0) * sh * thin * (1.0 - 0.5 * gap) * 0.75;
  } else if (kind == 4.0) {
    // a blossom dot: five petals with a dark eye when big, a round speck when small
    float r = length(vCor), a = atan(vCor.y, vCor.x) + rnd * 6.28;
    float petal = 0.62 + 0.38 * abs(cos(a * 2.5));
    if (r > petal) discard;
    if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
    if (vFade < 0.999 && bayer(fc) > vFade) discard;
    vec3 N = normalize(vN); float sh = shadowAt(vW + L * 0.2 * uH, N);
    tone = clamp(0.45 + 0.4 * max(0.0, dot(N, L)) * sh + (vCor.x * vVL.x + vCor.y * vVL.y) * 0.2 - (1.0 - sh) * 0.15, 0.0, 1.0);
    col = (r < 0.2 && pal == 1) ? uRamp[2 * 6 + 1] : ramp(pal, tone, fc);
  } else if (kind == 0.0) {
    // bark: lit side, shadow side, dark foot; birch dashes, bamboo nodes, rings
    if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
    if (vFade < 0.999 && bayer(fc) > vFade) discard;
    vec3 N = normalize(vN); float sh = shadowAt(vW, N);
    float lam = dot(N, L) * sh;
    float idx = lam > 0.35 ? 3.0 : (lam < -0.1 ? 0.0 : 1.0);
    if (pal == 6) { idx = lam > 0.35 ? 4.0 : (lam < -0.1 ? 2.0 : 3.0); if (h21(floor(vec2(atan(N.z, N.x) * 3.0, vW.y * 30.0))) < 0.16) idx = 0.0; }
    else if (pal == 9) { idx = lam > 0.35 ? 4.0 : (lam < -0.1 ? 1.0 : 2.0); if (fract(vY * uH * 10.0) < 0.12) idx = 5.0; }
    else if (pal == 5 && fract(vY * uH * 9.0) < 0.16) idx = max(0.0, idx - 1.0);
    else if (vY < 0.08 && uBarkK < 4.5) idx = max(0.0, idx - 1.0);
    else if (uBarkK > 0.5) {
      float ang = atan(N.z, N.x), nearK = 1.0 - smoothstep(0.012, 0.045, length(fwidth(vW)));
      if (uBarkK > 4.5) {
        // white bark (5 birch, 6 white poplar / aspen): stays pale in the shade; the thin twigs (pal 2) are plain dark wood
        if (pal != 2) {
          idx = lam > 0.35 ? 5.0 : (lam < -0.1 ? 3.0 : 4.0);
          float foot = smoothstep(0.22, 0.02, vY);   // the foot turns dark and rough
          if (uBarkK < 5.5) {
            // birch: black lenticel dashes across the trunk, black patches, a black furrowed foot
            float row = vW.y * 30.0 + rnd * 7.0, dash = h21(floor(vec2(ang * 4.0 + floor(row) * 2.3, row)));
            if (fract(row) < mix(0.3, 0.22, nearK) && dash < 0.3) idx = nearK > 0.3 ? 0.0 : idx - 1.0;
            float pn = vnoise(vec2(ang * 2.0 + rnd * 5.0, vW.y * 5.0));
            if (pn < 0.14 + 0.75 * foot) idx = (pn < 0.07 + 0.7 * foot) ? 0.0 : 1.0;
          } else {
            // white poplar / aspen: smooth pale bark, dark diamond 'eyes' where old twigs fell, rough and dark at the foot
            vec2 g = vec2(ang * 1.6 + rnd * 3.0, vW.y * 14.0 + rnd * 2.0), c = floor(g), f = fract(g) - 0.5;
            float dz = abs(f.x) + abs(f.y) * 3.0, sz = 0.26 * (0.6 + 0.8 * h21(c + 7.0));
            if (h21(c) < 0.45 && dz < sz) idx = dz < sz * 0.4 ? 1.0 : 0.0;
            float rowp = vW.y * 26.0 + rnd * 3.0; if (fract(rowp) < 0.12 && h21(floor(vec2(ang * 6.0, rowp))) < 0.35 && nearK > 0.4) idx = max(0.0, idx - 1.0);
            if (foot > 0.5) { float fu = abs(fract(ang * 4.0 + vnoise(vec2(vW.y * 4.0, rnd)) * 0.8) - 0.5); idx = fu > 0.3 ? 0.0 : min(idx, 2.0); }
          }
        }
      } else if (uBarkK < 1.5) {
        // cherry: smooth, glossy, dark; pale lenticels in short horizontal dashes; a sheen where the sun glances off
        float row = vW.y * 36.0 + rnd * 5.0, dash = h21(floor(vec2(ang * 5.0 + floor(row) * 1.7, row)));
        if (fract(row) < 0.2 && dash < 0.45 && nearK > 0.3) idx = min(5.0, idx + 1.0);
        float gl = pow(max(0.0, dot(reflect(-L, N), normalize(cameraPosition - vW))), 10.0) * sh;
        if (gl > 0.45) idx = min(5.0, idx + 1.0);
      } else if (uBarkK > 3.5) {
        // flaking (plane): cream and olive patches where the bark has peeled
        float pn = vnoise(vec2(ang * 2.2 + rnd * 7.0, vW.y * 5.5)) * 0.7 + vnoise(vec2(ang * 5.0, vW.y * 13.0)) * 0.3;
        if (pn > 0.6 && nearK > 0.1) idx = min(5.0, idx + 2.0); else if (pn < 0.3) idx = max(0.0, idx - 1.0);
      } else if (uBarkK > 2.5) {
        // smooth (beech, parasol): even, with faint rings and an odd dark mark
        float wr = fract(vW.y * 22.0 + vnoise(vec2(ang * 3.0, vW.y * 2.0)) * 1.5);
        if (wr < 0.06 && nearK > 0.5) idx = max(0.0, idx - 1.0);
        if (h21(floor(vec2(ang * 3.0 + rnd * 5.0, vW.y * 9.0))) < 0.04) idx = max(0.0, idx - 1.0);
      } else {
        // furrowed (ginkgo): tight ridges running up the trunk, dark furrows between them
        float fu = ang * 5.0 + rnd * 9.0 + vnoise(vec2(vW.y * 3.0, rnd * 5.0)) * 0.6, fis = abs(fract(fu) - 0.5);
        if (fis > 0.36 && nearK > 0.2) idx = max(0.0, idx - 1.0 - step(0.45, fis));
        else if (fis < 0.08 && nearK > 0.5 && idx > 0.5 && idx < 3.5) idx += 1.0;
      }
    }
    else {                                                         // close up: deep fissures winding up the trunk between plates
      float ang = atan(N.z, N.x), nearK = 1.0 - smoothstep(0.012, 0.045, length(fwidth(vW)));
      float fu = ang * 3.2 + rnd * 9.0 + vnoise(vec2(vW.y * 2.5, rnd * 7.0)) * 0.9;
      float fis = abs(vnoise(vec2(fu, vW.y * 1.4)) - 0.5);
      float plate = h21(floor(vec2(fu * 2.0, vW.y * 6.0 + floor(fu * 2.0) * 0.5)));
      if (fis < 0.075 * nearK) idx = max(0.0, idx - 1.0 - step(fis, 0.03));
      else if (plate > 0.8 && nearK > 0.5 && idx > 0.5 && idx < 3.5) idx += 1.0;   // the edges of the plates catch the light
      else if (nearK < 0.5 && h21(floor(vec2(ang * 4.0, vW.y * 40.0))) < 0.13) idx = max(0.0, idx - 1.0);
    }
    col = uRamp[3 * 6 + int(idx)];
    if (pal == 2) col = uRamp[2 * 6 + int(idx)];   // fine twigs in their own colour (birch: dark red-brown)
    if (pal == 7 || pal == 8) {
      float pn = h21(floor(vec2(atan(N.z, N.x) * 2.0, vY * uH * 14.0)) + rnd);
      if (pal == 8) { if (pn < 0.2) col = uRamp[3 * 6 + int(max(idx, 3.0))]; }
      else if (pn < 0.33) col = uRamp[1 * 6 + int(min(5.0, idx + 1.0))]; else if (pn < 0.6) col = uRamp[2 * 6 + int(min(5.0, idx + 1.0))];
    }
    tone = 0.5;
  } else if (kind == 5.0 || kind == 6.0) {
    // fronds and broad leaves: lit by their slope, a darker midrib, torn or holed blades
    float u = vCor.x, t = vCor.y, mode = floor(vInfo.w + 0.5);
    if (kind == 6.0) {
      if (mode == 1.0 && abs(u) > 0.35 && h21(vec2(floor(t * 20.0), u > 0.0 ? 1.0 : 0.0) + rnd) < 0.14) discard;
      if (mode == 3.0 && abs(u) > 0.25 && abs(u) < 0.8 && h21(vec2(floor(t * 14.0), floor(u * 3.0)) + rnd) < 0.16) discard;
    }
    if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
    if (vFade < 0.999 && bayer(fc) > vFade) discard;
    vec3 N = normalize(vN); if (!gl_FrontFacing) N = -N;
    float sh = shadowAt(vW, N);
    tone = 0.18 + 0.55 * max(0.0, dot(N, L)) * sh + 0.1 * (1.0 - t) * 0.0 - (t < 0.3 ? 0.1 : 0.0);
    if (kind == 6.0) tone += u * 0.12 - (abs(u) < 0.08 ? 0.15 : 0.0) - (abs(u) > 0.9 ? 0.1 : 0.0);
    else tone += (abs(u) > 0.5 ? 0.08 : -0.05);
    col = ramp(pal, tone, fc);
  } else {
    // spikes (stem, then florets) and hanging strands
    float t = vCor.y;
    if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
    if (vFade < 0.999 && bayer(fc) > vFade) discard;
    float sh = shadowAt(vW, vec3(0, 1, 0));
    if (kind == 7.0) {
      if (t < 0.4) { if (abs(vCor.x) > 0.45) discard; col = uRamp[2]; }
      else { if (abs(vCor.x) > 0.75 + 0.25 * sin(t * 40.0)) discard; tone = 0.5 + 0.25 * sh + (mod(floor(t * 18.0), 2.0) * 0.3 - 0.15); col = ramp(1, tone, fc); }
    } else {
      // a hanging strand (willow, weeping blossom): close up, a thin twig with small leaves set left and right along it;
      // far off, the plain band (no shimmer)
      float yy = vW.y * 15.0 + rnd * 7.0, cell = floor(yy), f = fract(yy) - 0.5, u = vCor.x;
      float near = 1.0 - smoothstep(0.35, 0.7, fwidth(yy));
      tone = 0.35 + 0.35 * sh - (t > 0.8 ? 0.15 : 0.0);
      if (near > 0.5) {
        float side = mod(cell, 2.0) * 2.0 - 1.0, cx = side * 0.42, lr = h21(vec2(cell, rnd * 13.0));
        float leaf = length(vec2((u - cx) * 1.15, f * 1.9 + (u - cx) * side * 0.6));
        float leaf2 = length(vec2((u + cx * 0.9) * 1.3, (fract(yy + 0.5) - 0.5) * 2.1));
        if (leaf < 0.52 + 0.1 * lr) tone += (lr - 0.5) * 0.25 + 0.06 * side + (leaf < 0.18 ? -0.05 : 0.04);
        else if (leaf2 < 0.4 && lr > 0.45) tone += -0.08;
        else if (abs(u) < 0.13) tone -= 0.22;                                // the twig between the leaves
        else discard;
      } else tone += mod(floor(t * 10.0), 2.0) * 0.06;
      col = ramp(pal, tone, fc);
    }
  }
  vec3 c = col * vTint * lightTint() * (0.82 + 0.18 * clamp(vY * 2.0, 0.0, 1.0)) + glow * uSunCol * 1.4;
  c += col * lampAt(vW, normalize(vN), fc) * 0.9;
  if (kind < 4.5 && kind > 0.5) c += col * lampAt(vW, normalize(uLampPos - vW), fc) * 0.25;   // the lamp glows through the crown
  gl_FragColor = vec4(fogit(c, vD), 1.0);
}`,Zs=[["iPos",3],["iScale",1],["iRot",1],["iTint",3],["iFade",1]];function Bl(i,t){let e=new De;for(let n of Object.keys(i.attributes))e.setAttribute(n,i.attributes[n]);i.index&&e.setIndex(i.index);for(let[n,s]of Zs){let r=new Le(t[n],s);r.setUsage(ui),e.setAttribute(n,r)}return e.instanceCount=0,e}var Vl=i=>({iPos:new Float32Array(i*3),iScale:new Float32Array(i),iRot:new Float32Array(i),iTint:new Float32Array(i*3),iFade:new Float32Array(i).fill(1)}),Bi=class i{static near=1;constructor(t,e,n,s=null){this.full=t,this.lodGeo=s,this.mat=e,this.cap=n,this.n=0,this.owner=[],this.alloc(n)}alloc(t){let e=this.A,n=this.n;if(this.cap=t,this.A=Vl(t),e)for(let[r,a]of Zs)this.A[r].set(e[r].subarray(0,n*a));this.pos=this.A.iPos,this.scale=this.A.iScale,this.rot=this.A.iRot,this.tint=this.A.iTint,this.fade=this.A.iFade;let s=Bl(this.lodGeo||this.full,this.A);if(s.instanceCount=n,this.mesh?this.mesh.geometry=s:(this.mesh=new jt(s,this.mat),this.mesh.frustumCulled=!1),this.geo=s,this.lodGeo){this.N=Vl(t),this.F=Vl(t);let r=Bl(this.full,this.N),a=Bl(this.lodGeo,this.F);this.meshN?(this.meshN.geometry=r,this.meshF.geometry=a):(this.meshN=new jt(r,this.mat.near||this.mat),this.meshF=new jt(a,this.mat),this.meshN.frustumCulled=this.meshF.frustumCulled=!1,this.mesh.visible=!1),this.geoN=r,this.geoF=a,this.splitV=-1}}grow(){this.alloc(this.cap*2)}version(){let t=0;for(let[e]of Zs)t+=this.geo.attributes[e].version;return t+this.n*1e6}split(t,e,n,s,r){let a=this.version();if(!r&&a===this.splitV)return;this.splitV=a;let o=this.A,l=this.N,h=this.F,c=0,u=0;for(let d=0;d<this.n;d++){let f=o.iPos[d*3]-t,g=o.iPos[d*3+1]-e,v=o.iPos[d*3+2]-n,m=i.near*(20+4.5*s*o.iScale[d]),p=f*f+g*g+v*v<m*m?l:h,x=p===l?c++:u++;p.iPos[x*3]=o.iPos[d*3],p.iPos[x*3+1]=o.iPos[d*3+1],p.iPos[x*3+2]=o.iPos[d*3+2],p.iScale[x]=o.iScale[d],p.iRot[x]=o.iRot[d],p.iFade[x]=o.iFade[d],p.iTint[x*3]=o.iTint[d*3],p.iTint[x*3+1]=o.iTint[d*3+1],p.iTint[x*3+2]=o.iTint[d*3+2]}this.geoN.instanceCount=c,this.geoF.instanceCount=u,this.nn=c,this.nf=u,this.mesh.visible||(this.meshN.visible=c>0,this.meshF.visible=u>0);for(let[d]of Zs)this.geoN.attributes[d].needsUpdate=!0,this.geoF.attributes[d].needsUpdate=!0}add(t,e,n,s,r,a){this.n>=this.cap&&this.grow();let o=this.n++;return this.pos.set([t,e,n],o*3),this.scale[o]=s,this.rot[o]=r,this.tint.set(a,o*3),this.fade[o]=1,this.geo.instanceCount=this.n,this.dirty(),o}removeAt(t){let e=this.n-1;if(t!==e){let n=this.owner[e];this.owner[t]=n,n&&(n.i=t),this.pos.copyWithin(t*3,e*3,e*3+3),this.scale[t]=this.scale[e],this.rot[t]=this.rot[e],this.tint.copyWithin(t*3,e*3,e*3+3),this.fade[t]=this.fade[e]}this.owner.length=this.n-1,this.n--,this.geo.instanceCount=this.n,this.dirty()}clear(){this.n=0,this.owner.length=0,this.geo.instanceCount=0,this.dirty()}dirty(){for(let[t]of Zs)this.geo.attributes[t].needsUpdate=!0}},dv=3,ra=class{constructor(t,e,n,s){this.core=t,this.U=e,this.scene=n,this.common=s,this.species=t.species();for(let r in kl)this.species[r]&&Object.assign(this.species[r],kl[r]);this.groups=new Map,this.mats=new Map}material(t){if(this.mats.has(t))return this.mats.get(t);let e=this.species[t],n=[];for(let a=0;a<6;a++)for(let o=0;o<6;o++)n.push(new D(...hv(e,a,o)));let s=Object.assign({},this.U,{uRamp:{value:n},uFloor:{value:e.floor},uGrain:{value:e.grain},uBrush:{value:e.brush},uH:{value:e.height},uLeafK:{value:e.leafK||0},uBarkK:{value:e.barkK||0}}),r=new te({uniforms:s,vertexShader:this.common+Zh,fragmentShader:this.common+Jh,side:_e});return r.near=new te({uniforms:s,vertexShader:this.common+Zh,fragmentShader:this.common+Jh,side:_e,defines:{IMPOSTOR:1}}),this.mats.set(t,r),r}geometry(t,e,n=!1){let s=t+":"+e+(n?":f":"");if(this.geos||(this.geos=new Map),!this.geos.has(s)){this.parts||(this.parts=new Map);let r=t+":"+e,a=1e3+e*7717+t*31;this.parts.has(r)||this.parts.set(r,Kh(t,a,this.species[t].height)||this.core.plant(t,a)),this.geos.set(s,fv(this.parts.get(r),this.species[t],n))}return this.geos.get(s)}group(t,e){let n=t+":"+e,s=this.groups.get(n);if(!s){let r=this.geometry(t,e);s=new Bi(r,this.material(t),64,this.geometry(t,e,!0)),s.sp=t,s.v=e,this.groups.set(n,s),this.scene.add(s.mesh,s.meshN,s.meshF)}return s}add(t,e,n,s,r,a,o,l=Math.floor(Math.random()*dv)){let h=this.group(t,l),c={g:h,i:h.add(e,n,s,r,a,o)};return h.owner[c.i]=c,c}update(t){let e=!this.eye||this.eye.distanceToSquared(t)>16;e&&(this.eye=t.clone());for(let n of this.groups.values())n.lodGeo&&n.split(this.eye.x,this.eye.y,this.eye.z,this.species[n.sp].height,e)}light(t){for(let e of this.groups.values())if(e.lodGeo){let n=t==="near";e.mesh.visible=t===!0&&e.n>0,e.meshN.visible=(!t||n)&&e.nn>0,e.meshF.visible=!t&&e.nf>0}}tris(){let t=0,e=0;for(let n of this.groups.values())t+=n.full.index.count/3*n.n,e+=(n.lodGeo?n.lodGeo.index.count/3:0)*n.n;return{full:t,lite:e}}remove(t){t&&t.i>=0&&(t.g.removeAt(t.i),t.i=-1)}count(){let t=0;for(let e of this.groups.values())t+=e.n;return t}*all(){for(let t of this.groups.values())for(let e=0;e<t.n;e++)yield[t,e]}};var jh=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],pv=`
attribute vec3 aPart;                     // x: card corner -1..1, y: 0..1 up the card, z: 0 stem, 1 head, 2 leaf
attribute vec3 iPos; attribute vec4 iA;   // height, head size, head kind, random
attribute vec3 iP; attribute vec3 iC; attribute float iShow;
varying vec3 vPart; varying vec4 vA; varying vec3 vP; varying vec3 vC; varying vec3 vW; varying float vD;
void main(){
  float h = iA.x * iShow, R = iA.y * 0.5 * iShow, rnd = iA.w;
  float g = gust(iPos.xz), ph = iPos.x * 0.7 + iPos.z * 0.5 + rnd * 6.0;
  vec2 lean = vec2(rnd - 0.5, fract(rnd * 7.3) - 0.5) * 0.25 * h;
  vec2 sway = (uWind * (0.06 + 0.22 * g) + vec2(sin(uTime * 2.7 + ph), cos(uTime * 2.3 + ph)) * 0.03 * (0.4 + g)) * h;
  vec3 right = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]) + vec3(1e-5, 0.0, 0.0));
  vec3 p; vec3 vo = vec3(0.0);
  if (aPart.z < 0.5) {            // the stem bends with the wind
    float t = aPart.y;
    p = vec3(iPos.x + (lean.x + sway.x) * t * t, iPos.y + h * t, iPos.z + (lean.y + sway.y) * t * t);
    p += right * aPart.x * max(0.006, h * 0.03);
  } else if (aPart.z < 1.5) {     // the head faces the eye
    float spike = iA.z == 2.0 ? 1.0 : 0.0;
    p = vec3(iPos.x + lean.x + sway.x, iPos.y + h, iPos.z + lean.y + sway.y);
    vo.xy = vec2(aPart.x * 1.25, (aPart.y * 2.0 - 1.0) * 1.25 + spike * 1.2) * R * (1.0 + spike * 0.0);
    if (spike > 0.5) vo.y = (aPart.y * 3.4 - 0.8) * R;
  } else {                        // a leaf near the foot
    float t = aPart.y;
    p = vec3(iPos.x, iPos.y + h * (0.18 + 0.12 * t), iPos.z) + right * aPart.x * h * 0.22 * (fract(rnd * 13.0) > 0.5 ? 1.0 : -1.0) * t;
    p.xz += sway * 0.15;
  }
  vec4 v = viewMatrix * vec4(p, 1.0); v.xyz += vo;
  vW = p + transpose(mat3(viewMatrix)) * vo;
  vPart = aPart; vA = iA; vP = iP; vC = iC;
  vD = -v.z; gl_Position = projectionMatrix * v;
}`,mv=`
varying vec3 vPart; varying vec4 vA; varying vec3 vP; varying vec3 vC; varying vec3 vW; varying float vD;
// ADV's head_px: 0 empty, 1 dark petal, 2 light petal, 3 centre (dx right, dy down, in head radii)
int headPx(float kind, float dx, float dy){
  float d2 = dx * dx + dy * dy;
  if (kind == 0.0) { if (d2 > 1.05 || dy < -0.65) return 0; if (dy < -0.3) return abs(dx) < 0.2 ? 1 : 2; return dx < 0.0 ? 2 : 1; }
  if (kind == 1.0) { float e = dx * dx + dy * dy * 2.2; if (e > 1.05) return 0; if (e < 0.16) return 3; return int(mod(floor((atan(dy, dx) + 3.1416) * 2.55), 2.0)) == 1 ? 2 : 1; }
  if (kind == 2.0) { float t = (0.4 - dy) / 2.8; if (t < 0.0 || t > 1.0) return 0; if (abs(dx) > 0.55 * (1.0 - t * 0.75) + 0.12) return 0; if (t > 0.86) return 3; return mod(floor(dy * 2.5), 2.0) == 1.0 ? 2 : 1; }
  if (kind == 3.0) {
    vec2 P[5] = vec2[5](vec2(0.0), vec2(-0.55, 0.2), vec2(0.55, 0.15), vec2(-0.2, -0.5), vec2(0.32, -0.45));
    for (int k = 0; k < 5; k++) { vec2 e = vec2(dx, dy) - P[k]; if (dot(e, e) <= 0.24) return (k == 1 || k == 3) ? 1 : 2; }
    return 0; }
  if (kind == 4.0) { if (d2 > 1.05 || dy < -0.75) return 0; if (dy > 0.45) return 3; return dx < 0.0 ? 2 : 1; }
  if (kind == 5.0) { float a = atan(dy, dx), rr = 0.5 + 0.5 * abs(cos(2.5 * a)); if (d2 > rr * rr) return 0; if (d2 < 0.09) return 3; return dx + dy < 0.0 ? 2 : 1; }
  if (kind == 7.0) { if (d2 > 1.0) return 0; return d2 < 0.12 ? 3 : (h21(floor(vec2(dx, dy) * 5.0)) > 0.5 ? 2 : 1); }   // a puff
  if (kind == 8.0) { float t = (0.6 - dy) / 1.8; if (t < 0.0 || t > 1.0 || abs(dx) > 0.75 * (1.0 - t * 0.5)) return 0; return t > 0.75 ? 3 : (dx < 0.0 ? 2 : 1); }   // protea
  if (kind == 9.0) { if (dx * dx * 1.8 + (dy + 0.1) * (dy + 0.1) > 1.0) return 0; if (abs(dx) < 0.12 && dy > -0.2) return 3; return dx < 0.0 ? 2 : 1; }   // calla
  if (kind == 10.0) { if (d2 > 1.0) return 0; if (d2 < 0.08) return 3; if (d2 < 0.3) return mod(floor(atan(dy, dx) * 6.0), 2.0) == 0.0 ? 3 : 1; return 2; }   // passion flower
  vec2 Q[3] = vec2[3](vec2(-0.5, -0.2), vec2(0.45, -0.55), vec2(0.1, 0.35));   // small blooms
  for (int k = 0; k < 3; k++) { vec2 e = vec2(dx, dy) - Q[k]; if (dot(e, e) <= 0.1) return dot(e, e) < 0.025 ? 3 : 2; }
  return 0;
}
void main(){
  if (vW.y < uClipY) discard;
  vec3 col;
  vec3 lt = (uAmb * 0.55 + uSunCol * 0.75) / 1.01;
  float sh = shadowFast(vW + vec3(0.0, 0.02, 0.0));
  if (vPart.z > 0.5 && vPart.z < 1.5) {
    float kind = floor(vA.z + 0.5);
    vec2 q = vec2(vPart.x * 1.25, (vPart.y * 2.0 - 1.0) * -1.25);
    if (kind == 2.0) q = vec2(vPart.x * 1.25, 2.6 - vPart.y * 3.4);
    int k = headPx(kind, q.x, q.y);
    if (k == 0) discard;
    if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
    col = k == 3 ? vC : (k == 2 ? vP : vP * 0.72);
    col *= 0.75 + 0.25 * sh;
  } else {
    if (abs(vPart.x) > 0.999) discard;
    if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
    col = vec3(0.25, 0.48, 0.19) * (0.7 + 0.3 * vPart.y) * (0.7 + 0.3 * sh);
  }
  vec3 c = col * lt + col * lampAt(vW, vec3(0.0, 1.0, 0.0), gl_FragCoord.xy);
  gl_FragColor = vec4(fogit(c, vD), 1.0);
}`;function gv(){let i=[],t=n=>{i.push(...n[0],...n[1],...n[2],...n[0],...n[2],...n[3])};t([[-1,0,0],[1,0,0],[1,1,0],[-1,1,0]]),t([[-1,0,1],[1,0,1],[1,1,1],[-1,1,1]]),t([[0,0,2],[.2,0,2],[1,1,2],[.6,1,2]]);let e=new Se;return e.setAttribute("aPart",new Ot(i,3)),e.setAttribute("position",new Ot(new Array(i.length).fill(0),3)),e}var Js=class{constructor(t,e,n,s,r=2e4){this.kinds=t.flowers();let a=gv(),o=new De;o.setAttribute("aPart",a.attributes.aPart),o.setAttribute("position",a.attributes.position),this.cap=r,this.n=0,this.pos=new Float32Array(r*3),this.a=new Float32Array(r*4),this.p=new Float32Array(r*3),this.c=new Float32Array(r*3),this.show=new Float32Array(r).fill(1);let l=(h,c)=>{let u=new Le(h,c);return u.setUsage(ui),u};o.setAttribute("iPos",l(this.pos,3)),o.setAttribute("iA",l(this.a,4)),o.setAttribute("iP",l(this.p,3)),o.setAttribute("iC",l(this.c,3)),o.setAttribute("iShow",l(this.show,1)),o.instanceCount=0,this.geo=o,this.mesh=new jt(o,new te({uniforms:e,vertexShader:s+pv,fragmentShader:s+mv,side:_e})),this.mesh.frustumCulled=!1,n.add(this.mesh)}kindsFor(t){return this.kinds.filter(e=>e.biome===t).map(e=>e.f)}add(t,e,n,s,r=Math.random){if(this.n>=this.cap)return-1;let a=this.kinds[t],o=this.n++,l=a.petal2!==a.petal&&r()<.5,h=.92+r()*.16;return this.pos.set([e,n,s],o*3),this.a.set([a.height*(.85+.3*r()),a.size*(.9+.2*r()),a.head,r()],o*4),this.p.set(jh(l?a.petal2:a.petal).map(c=>c*h),o*3),this.c.set(jh(a.centre),o*3),this.show[o]=1,this.geo.instanceCount=this.n,this.dirty(),o}patch(t,e,n,s,r,a,o=Math.random){let l=o()*6.2832,h=[];for(let c=0;c<r;c++){let u=s*Math.sqrt((c+.5)/r)*(.9+.2*o()),d=l+c*2.39996,f=e+Math.cos(d)*u,g=n+Math.sin(d)*u;h.push(this.add(t,f,a(f,g)-.01,g,o))}return h}dirty(){for(let t of["iPos","iA","iP","iC","iShow"])this.geo.attributes[t].needsUpdate=!0}};var vv=`
attribute vec3 aB;                        // blade: x across (-1..1), y up (0, 0.5, 1), z: which blade (0..4)
attribute vec4 iPos;                      // xyz, height
attribute vec2 iR;                        // turn, random
uniform vec3 uFocus; uniform float uRad;
varying float vY; varying float vR; varying float vB; varying vec3 vW; varying float vD;
void main(){
  float d = length(iPos.xz - uFocus.xz), k = 1.0 - smoothstep(uRad * 0.55, uRad, d);
  k *= smoothstep(uPlant.z * 0.6, uPlant.z * 1.6, length(iPos.xz - uPlant.xy));   // a clearing round the sapling
  float bi = aB.z, r1 = fract(sin(bi * 12.9898 + iR.y * 78.233) * 43758.5453), r2 = fract(r1 * 7.31 + bi * 0.37);
  float h = iPos.w * k * (0.6 + 0.6 * r1);
  float a = iR.x + bi * 2.39996;            // the blades of a tuft fan out all round
  vec2 dir = vec2(cos(a), sin(a));
  vec2 base = iPos.xz + dir * 0.03 * r2;
  float lean = 0.2 + 0.55 * r2;             // and arch outwards, more at the tip
  float g = gust(iPos.xz), ph = iPos.x * 1.7 + iPos.z * 1.3 + iR.y * 6.0 + bi;
  vec2 sway = uWind * (0.18 + 0.55 * g) + vec2(sin(uTime * 3.1 + ph), cos(uTime * 2.7 + ph)) * 0.06 * (0.4 + g);
  float t = aB.y;
  vec2 bend = dir * lean * t * t * h + sway * t * t * h;
  float up = t * h * (1.0 - 0.3 * lean * t);
  vec2 side = vec2(dir.y, -dir.x) * aB.x * 0.012 * (1.0 - t * 0.85) * (0.7 + iPos.w * 3.0);
  vec3 p = vec3(base.x + bend.x + side.x, iPos.y + up, base.y + bend.y + side.y);
  vY = t; vR = iR.y; vB = r1; vW = p;
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,xv=`
varying float vY; varying float vR; varying float vB; varying vec3 vW; varying float vD;
void main(){
  if (vW.y < uClipY) discard;
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  vec3 g1 = vec3(0.247, 0.498, 0.208), g2 = vec3(0.471, 0.682, 0.275), straw = vec3(0.70, 0.70, 0.36);
  vec3 tip = mix(g1, g2, 0.3 + 0.7 * vR) * (0.9 + 0.22 * vB);
  if (vB > 0.86) tip = mix(tip, straw, 0.55);                          // the odd dry blade
  vec3 c = mix(g1 * 0.5, tip, smoothstep(0.0, 0.75, vY));               // dark in the tuft, light at the tips
  c += vec3(0.06, 0.07, 0.02) * gust(vW.xz) * vY;
  float sh = shadowFast(vW + vec3(0.0, 0.02, 0.0));
  vec3 lit = shade(c, vec3(0.0, 1.0, 0.0), 0.5 + 0.5 * vY, sh) + c * lampAt(vW, vec3(0.0, 1.0, 0.0), gl_FragCoord.xy);
  // against the sun the blade tips let light through
  float bk = max(0.0, dot(normalize(vW - cameraPosition), normalize(uSun)));
  lit += tip * uSunCol * pow(bk, 3.0) * sh * vY * vY * 0.9;
  gl_FragColor = vec4(fogit(lit, vD), 1.0);
}`,aa=class{constructor(t,e,n,s=11e3){let r=[],a=[];for(let l=0;l<5;l++){let h=l*5;r.push(-1,0,l,1,0,l,-1,.5,l,1,.5,l,0,1,l),a.push(h,h+1,h+3,h,h+3,h+2,h+2,h+3,h+4)}let o=new De;o.setAttribute("aB",new Ot(r,3)),o.setIndex(a),o.setAttribute("position",new Ot(new Array(r.length).fill(0),3)),this.cap=s,this.pos=new Float32Array(s*4),this.r=new Float32Array(s*2),o.setAttribute("iPos",new Le(this.pos,4)),o.setAttribute("iR",new Le(this.r,2)),o.instanceCount=0,this.geo=o,this.U=Object.assign({},t,{uFocus:{value:new D(1e6,0,1e6)},uRad:{value:13}}),this.mesh=new jt(o,new te({uniforms:this.U,vertexShader:n+vv,fragmentShader:n+xv,side:_e})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.at=null}follow(t,e,n,s){let r=Math.max(6,Math.min(16,n*.6));if(n>45){this.mesh.visible=!1;return}if(this.mesh.visible=!0,this.at&&Math.hypot(this.at[0]-t,this.at[1]-e)<r*.25&&Math.abs(this.at[2]-r)<2)return;this.at=[t,e,r],this.U.uFocus.value.set(t,0,e),this.U.uRad.value=r;let a=0,o=r*2/Math.sqrt(this.cap*1.25);for(let l=e-r;l<e+r&&a<this.cap;l+=o)for(let h=t-r;h<t+r&&a<this.cap;h+=o){let c=Math.round(h/o),u=Math.round(l/o),d=Hl(c,u,1),f=Hl(c,u,2),g=Hl(c,u,3),v=(c+d-.5)*o,m=(u+f-.5)*o;if(Math.hypot(v-t,m-e)>r)continue;let p=s.at(v,m);if(!p||p.templ<0||p.sw<.25||p.sp<.3||p.soil>.25||p.soil<-.2)continue;let x=s.groundY(v,m);if(x>14.3)continue;let _=.05+.09*g*(.6+.4*(p.patch??.5))+(p.sw<.6?.05:0);this.pos.set([v,x-.01,m,_],a*4),this.r.set([d*6.28,f],a*2),a++}this.geo.instanceCount=a,this.geo.attributes.iPos.needsUpdate=!0,this.geo.attributes.iR.needsUpdate=!0}};function Hl(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function Wl(i,t,e,n,s,r){i.pos.push(t.x,t.y,t.z),i.nor.push(e.x,e.y,e.z),i.part.push(n),i.piv.push(...s),i.piv2.push(...r)}function Je(i,t,e,n,s=6,r=n){let a=t.map((l,h)=>{let c=t[Math.max(0,h-1)],u=t[Math.min(t.length-1,h+1)],d=new D(u[0]-c[0],u[1]-c[1],u[2]-c[2]).normalize(),f=Math.abs(d.y)>.9?new D(1,0,0):new D(0,1,0),g=new D().crossVectors(d,f).normalize(),v=new D().crossVectors(g,d).normalize();Math.abs(d.y)>.9&&(g.set(1,0,0),v.crossVectors(g,d).normalize()),g.x<0&&(g.negate(),v.negate());let m=[];for(let p=0;p<s;p++){let x=p/s*Math.PI*2+Math.PI/s,_=Math.cos(x),y=Math.sin(x),P=new D(l[0],l[1],l[2]).addScaledVector(g,_*l[3]).addScaledVector(v,y*l[4]),S=new D().addScaledVector(g,_/Math.max(.001,l[3])).addScaledVector(v,y/Math.max(.001,l[4])).normalize(),T=Math.hypot(u[0]-c[0],u[1]-c[1],u[2]-c[2])||1,R=Math.abs(_),b=Math.abs(y),M=((u[3]-c[3])*R+(u[4]-c[4])*b)/(R+b)/T;S.addScaledVector(d,-M).normalize(),m.push([P,S])}return{pts:m,c:new D(l[0],l[1],l[2]),t:d}}),o=(l,h,c)=>{for(let[u,d]of[l,h,c])Wl(i,u,d,e,n,r)};for(let l=0;l<a.length-1;l++)for(let h=0;h<s;h++){let c=a[l].pts,u=a[l+1].pts,d=(h+1)%s;o(c[h],u[h],u[d]),o(c[h],u[d],c[d])}for(let[l,h]of[[a[0],-1],[a[a.length-1],1]]){let c=l.t.clone().multiplyScalar(h);for(let u=0;u<s;u++){let d=l.pts[u],f=l.pts[(u+1)%s];h>0?o([l.c,c],d,f):o([l.c,c],f,d)}}}function Qh(i,t,e,n){let s=t.map(a=>new D(...a)),r=new D().crossVectors(s[1].clone().sub(s[0]),s[2].clone().sub(s[0])).normalize();for(let a=1;a<s.length-1;a++)for(let o of[s[0],s[a],s[a+1]])Wl(i,o,r,e,n,n)}function la(i,t,e,n,s,r,a,o,l,h=5,c=4){let u=new D(...t),d=new D(...e).normalize(),f=new D(...n).normalize(),g=new D().crossVectors(f,d).normalize(),v=[];for(let p=0;p<=h;p++){let x=p/h,_=r*Math.pow(Math.sin(Math.PI*(.22+.78*x)),.75),y=[];for(let P=0;P<=c;P++){let S=P/c*2-1,T=u.clone().addScaledVector(d,s*x).addScaledVector(f,S*_).addScaledVector(g,a*S*S*(_/r)*r),R=g.clone().addScaledVector(f,-2*a*S).normalize();y.push([T,R])}v.push(y)}let m=(p,x,_)=>{for(let[y,P]of[p,x,_])Wl(i,y,P,o,l,l)};for(let p=0;p<h;p++)for(let x=0;x<c;x++)m(v[p][x],v[p+1][x],v[p+1][x+1]),m(v[p][x],v[p+1][x+1],v[p][x+1])}function Xl(i){let t=new De;return t.setAttribute("position",new Ot(i.pos,3)),t.setAttribute("normal",new Ot(i.nor,3)),t.setAttribute("aPart",new Ot(i.part,1)),t.setAttribute("aPiv",new Ot(i.piv,3)),t.setAttribute("aPiv2",new Ot(i.piv2,3)),t}var ql=()=>({pos:[],nor:[],part:[],piv:[],piv2:[]});function yv(i,t,e){let n={};for(let[s,r]of e){let a=new Float32Array(t*r),o=new Le(a,r);o.setUsage(ui),i.setAttribute(s,o),n[s]=a}return i.instanceCount=0,n}var Yl=`
mat3 rx(float a){ float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
mat3 ry(float a){ float c = cos(a), s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
mat3 rz(float a){ float c = cos(a), s = sin(a); return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0); }
`,oa=i=>`vec3(${i.map(t=>t.toFixed(3)).join(", ")})`,Gl=[0,.86,.42],Vi=[0,1.27,.64];function _v(){let i=ql();Je(i,[[0,.95,-.63,.025,.03],[0,.94,-.6,.085,.1],[0,.925,-.54,.135,.165],[0,.91,-.45,.158,.2],[0,.9,-.34,.16,.208],[0,.885,-.2,.148,.2],[0,.875,-.05,.158,.21],[0,.885,.1,.168,.225],[0,.91,.24,.158,.225],[0,.95,.35,.135,.2],[0,.99,.43,.105,.16],[0,1.02,.48,.07,.1],[0,1.03,.5,.02,.03]],0,[0,.88,0],16),Je(i,[[0,.93,.36,.1,.14],[0,1.02,.45,.085,.115],[0,1.12,.52,.068,.088],[0,1.21,.58,.058,.07],[0,1.28,.62,.054,.062]],1,Gl,12),Je(i,[[0,1.3,.575,.03,.03],[0,1.325,.6,.058,.062],[0,1.335,.645,.066,.07],[0,1.322,.695,.062,.064],[0,1.298,.755,.048,.052],[0,1.276,.815,.037,.043],[0,1.262,.87,.031,.037],[0,1.255,.905,.027,.03],[0,1.252,.925,.012,.016]],2,Vi,12);for(let t of[1,-1])la(i,[.04*t,1.37,.615],[.75*t,.5,-.3],[.2*t,-.2,1],.16,.048,.022,3,[.04*t,1.37,.615]);for(let t of[1,-1]){let e=.082*t,n=4+(t>0?0:1),s=6+(t>0?0:1),r=[e,.9,.3],a=[e,.44,.33];Je(i,[[e,.9,.29,.045,.08],[e*1.05,.8,.31,.055,.085],[e*1.1,.7,.335,.05,.065],[e,.6,.34,.038,.045],[e,.5,.335,.029,.034],[e,.42,.33,.027,.03]],n,r,10),Je(i,[[e,.47,.332,.029,.032],[e,.4,.33,.021,.026],[e,.26,.334,.016,.02],[e,.12,.338,.016,.019],[e,.075,.345,.021,.024],[e,.035,.36,.021,.026],[e,0,.375,.023,.03],[e,-.005,.38,.01,.012]],n+6,r,8,a);let o=.085*t,l=[o,.92,-.4],h=[o,.46,-.5];Je(i,[[o,.92,-.38,.05,.12],[o*1.12,.8,-.385,.068,.15],[o*1.12,.7,-.39,.06,.12],[o,.63,-.42,.05,.08],[o,.54,-.465,.034,.05],[o,.45,-.5,.028,.034]],s,l,10),Je(i,[[o,.49,-.505,.028,.036],[o,.42,-.49,.02,.027],[o,.26,-.455,.016,.02],[o,.12,-.425,.016,.019],[o,.075,-.415,.021,.024],[o,.035,-.4,.021,.026],[o,0,-.385,.023,.03],[o,-.005,-.38,.01,.012]],s+6,l,8,h)}Je(i,[[0,.98,-.585,.04,.03],[0,.95,-.64,.045,.028],[0,.89,-.69,.035,.02],[0,.84,-.7,.015,.01]],8,[0,.97,-.58],8);for(let t of[1,-1])Je(i,[[.035*t,1.385,.62,.014,.014],[.08*t,1.47,.58,.012,.012],[.13*t,1.58,.56,.01,.01],[.16*t,1.68,.6,.008,.008],[.15*t,1.77,.66,.005,.005]],9,Vi,6),Je(i,[[.07*t,1.45,.59,.009,.009],[.08*t,1.5,.68,.007,.007],[.07*t,1.52,.74,.003,.003]],9,Vi,5),Je(i,[[.13*t,1.58,.56,.008,.008],[.15*t,1.65,.65,.005,.005],[.14*t,1.68,.7,.003,.003]],9,Vi,5),Je(i,[[.155*t,1.67,.6,.007,.007],[.22*t,1.75,.58,.004,.004],[.25*t,1.79,.58,.002,.002]],9,Vi,5);return Xl(i)}var Mv=`
attribute float aPart; attribute vec3 aPiv; attribute vec3 aPiv2;
attribute vec4 iPos;    // x, y, z, yaw
attribute vec4 iPose;   // neck down 0..1, leg phase, stride (0 still .. 1 walk), lying 0..1
attribute vec4 iPose2;  // body pitch, head nod, tail, running 0..1
attribute vec4 iMisc;   // head turn, ear flick, scale, kind (0 doe, 1 fawn, 2 stag)
varying vec3 vL; varying vec3 vN; varying vec3 vW; varying float vD; varying float vPart; varying float vKind; varying vec3 vLN;
${Yl}
void main(){
  float part = floor(aPart + 0.5), kind = iMisc.w;
  vec3 p = position, n = normal;
  vL = position; vLN = normal; vPart = part; vKind = kind;
  float neck = iPose.x, ph = iPose.y, stride = iPose.z, lie = iPose.w, run = iPose2.w;
  if (part > 8.5 && part < 9.5 && kind < 1.5) p = aPiv;            // antlers: the stag only
  if ((part > 3.5 && part < 7.5) || part > 9.5) {                 // legs
    float leg = part > 9.5 ? part - 6.0 : part;
    bool front = leg < 5.5, left = mod(leg, 2.0) < 0.5;
    float o = run > 0.5 ? (front ? 0.0 : 2.6) + (left ? 0.0 : 0.4) : ((front == left) ? 0.0 : 3.1416);
    float sw = sin(ph + o) * stride * mix(0.36, 0.72, run);
    float lift = max(0.0, -cos(ph + o)) * min(stride, 1.0) * mix(1.0, 1.7, run);   // the knee bends as the leg swings forward
    if (part > 9.5) {
      mat3 K = rx(front ? lift * 1.1 + lie * 2.75 : lift * 0.9 + lie * 2.45);
      p = aPiv2 + K * (p - aPiv2); n = K * n;
    }
    mat3 R = rx(sw + lie * (front ? -1.42 : -1.25) + (front ? 0.0 : -lift * 0.25));
    p = aPiv + R * (p - aPiv); n = R * n;
    p.x += lie * (left ? 0.035 : -0.035);
  }
  if (part > 7.5 && part < 8.5) { mat3 R = rx(-0.5 + iPose2.z); p = aPiv + R * (p - aPiv); n = R * n; }
  if (part > 2.5 && part < 3.5) { mat3 R = rz(sign(p.x) * iMisc.y * 0.6) * rx(-iMisc.y * 0.3); p = aPiv + R * (p - aPiv); n = R * n; }
  bool headish = (part > 1.5 && part < 3.5) || (part > 8.5 && part < 9.5);
  if (headish) { mat3 R = ry(iMisc.x) * rx(neck * -0.38 + iPose2.y); p = ${oa(Vi)} + R * (p - ${oa(Vi)}); n = R * n; }
  if (headish || (part > 0.5 && part < 1.5)) { mat3 R = rx(neck * 1.95 - lie * 0.25); p = ${oa(Gl)} + R * (p - ${oa(Gl)}); n = R * n; }
  p.y -= lie * 0.64;
  p.y += run * abs(sin(ph)) * 0.09;
  mat3 B = ry(iPos.w) * rx(iPose2.x);
  p = B * (p * iMisc.z) + iPos.xyz; n = B * n;
  vN = n; vW = p;
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,wv=`
varying vec3 vL; varying vec3 vN; varying vec3 vW; varying float vD; varying float vPart; varying float vKind; varying vec3 vLN;
void main(){
  if (vW.y < uClipY) discard;
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  float part = floor(vPart + 0.5);
  vec3 coat = vKind > 1.5 ? vec3(0.50, 0.33, 0.20) : vec3(0.62, 0.41, 0.23);
  vec3 dark = coat * vec3(0.62, 0.6, 0.6), light = vec3(0.84, 0.74, 0.60), white = vec3(0.94, 0.92, 0.86), black = vec3(0.07, 0.06, 0.06);
  float hair = vnoise(vec2(vL.z * 16.0 + vL.y * 8.0, (vL.y - vL.z * 0.4 + vL.x) * 70.0)) * 0.55 + vnoise(vec2(vL.z * 7.0, (vL.y + vL.x) * 18.0)) * 0.45;
  hair = mix(hair, 0.5, min(uPix, 1.0));   // the pixel styles: flat colour, no hair
  vec3 c = coat * (0.93 + 0.14 * hair);
  float ny = vLN.y;
  if (part < 0.5) {
    c = mix(c, light, smoothstep(-0.25, -0.6, ny) * smoothstep(0.3, 0.12, vL.z));                              // pale belly
    c = mix(c, dark, smoothstep(0.82, 0.97, ny) * 0.75);                         // the darker line down the spine
    float rump = smoothstep(-0.2, -0.5, vLN.z) * smoothstep(0.095, 0.065, abs(vL.x)) * smoothstep(0.76, 0.8, vL.y) * step(vL.z, -0.4);
    float rim = smoothstep(-0.05, -0.25, vLN.z) * smoothstep(0.12, 0.095, abs(vL.x)) * smoothstep(0.74, 0.78, vL.y) * step(vL.z, -0.4);
    c = mix(c, black * 1.6, clamp(rim - rump, 0.0, 1.0) * 0.75); c = mix(c, white, rump);
    if (vKind > 0.5 && vKind < 1.5) {                                            // a fawn's spots, in rows along the back
      vec2 g = vec2(vL.z * 13.0, atan(vL.x, vL.y - 0.88) * 3.2);
      vec2 f = fract(g + vec2(0.5 * floor(g.y), 0.0)) - 0.5;
      if (ny > 0.15 && vL.z > -0.5 && vL.z < 0.32 && length(f * vec2(1.0, 1.3)) < 0.13 + 0.06 * h21(floor(g)) && abs(g.y) > 0.4 && h21(floor(g) + 3.1) > 0.25) c = mix(c, white, 0.85);
    }
  } else if (part < 1.5) {
    c = mix(c, light, smoothstep(-0.2, -0.65, vLN.y) * smoothstep(0.48, 0.58, vL.z));   // pale front of the neck
    float th = smoothstep(0.03, 0.0, abs(vL.y - 1.245 + (vL.z - 0.6) * 0.3)) * step(vLN.y, -0.1);
    c = mix(c, white, th);                                                        // the white throat patch
    c = mix(c, dark, smoothstep(0.75, 0.95, vLN.y) * 0.5);
  } else if (part < 2.5) {
    c = coat * (0.96 + 0.12 * hair);
    c = mix(c, dark, smoothstep(0.6, 0.95, vLN.y) * 0.45 * step(0.7, vL.z));    // a darker brow and nose bridge
    if (vLN.y < -0.35 && vL.z > 0.66) c = light;                                 // pale chin and jaw
    float band = smoothstep(0.012, 0.0, abs(vL.z - 0.86)) * step(-0.2, vLN.y);
    c = mix(c, white * 0.95, band * 0.85);                                        // a pale band behind the nose
    if (vL.z > 0.885) c = mix(black, vec3(0.2, 0.16, 0.14), step(0.2, vLN.y) * 0.4);   // the black nose
    vec2 e = vec2(vL.y - 1.338, vL.z - 0.7);
    float eye = length(e * vec2(1.0, 0.8));
    if (abs(vL.x) > 0.035 && eye < 0.022) c = mix(c, light, 0.65);                              // a pale ring round the eye
    if (abs(vL.x) > 0.035 && eye < 0.015) c = black;
    if (abs(vL.x) > 0.035 && length(e - vec2(0.006, 0.004)) < 0.004) c = vec3(0.7);   // a glint
  } else if (part < 3.5) {
    bool inside = gl_FrontFacing == (vL.x < 0.0);
    float r = length(vL - vec3(sign(vL.x) * 0.1, 1.42, 0.59));
    c = inside ? mix(vec3(0.86, 0.80, 0.74), vec3(0.62, 0.46, 0.40), smoothstep(0.06, 0.0, r)) : coat * (0.92 + 0.12 * hair);
    if (r > 0.085) c = mix(c, black * 2.0, 0.7);                                  // the dark ear tips
  } else if (part < 7.5) {                                                        // upper legs: pale inside, coat outside
    float inside = smoothstep(0.1, -0.4, vLN.x * sign(vL.x));
    c = mix(c, light, inside * 0.7 * smoothstep(0.8, 0.6, vL.y));
  } else if (part < 8.5) { c = vLN.y < 0.0 ? white : mix(coat, black, 0.5); }
  else if (part < 9.5) { c = mix(vec3(0.52, 0.42, 0.32), vec3(0.88, 0.82, 0.70), smoothstep(1.55, 1.75, vL.y)) * (0.9 + 0.2 * hair); }
  else {                                                                         // lower legs: slender, darker down to the hooves
    float inside = smoothstep(0.1, -0.4, vLN.x * sign(vL.x));
    c = mix(c * 0.92, light * 0.95, inside * 0.6);
    c = mix(c, coat * 0.55, smoothstep(0.14, 0.06, vL.y));
    if (vL.y < 0.045) c = mix(vec3(0.10, 0.08, 0.07), vec3(0.2, 0.17, 0.14), step(0.3, vLN.y));
    if (vL.y > 0.06 && vL.y < 0.1 && vL.z * sign(vL.z) > 0.0 && vLN.z * sign(-vL.z) > 0.5) c = vec3(0.12, 0.10, 0.09);   // the dew claws
  }
  vec3 n = normalize(vN); if (part > 2.5 && part < 3.5 && !gl_FrontFacing) n = -n;   // only the ears are thin
  if (uPix > 1.5) { vec3 fn = normalize(cross(dFdx(vW), dFdy(vW))); n = normalize(mix(n, fn, 0.8)); }   // carved: flat facets
  float sh = shadowAt(vW, n);
  vec3 col = shade(c, n, 1.0, sh) + c * lampAt(vW, n, gl_FragCoord.xy);
  if (uPix > 0.5) {                                                    // pixel styles: three clean tones, no dither
    float l = max(dot(n, uSun), 0.0) * sh, band = l > 0.45 ? 1.0 : (l > 0.08 ? 0.55 : 0.0);
    col = c * (uAmb * (0.75 + 0.25 * n.y) + uSunCol * band) + c * lampAt(vW, n, gl_FragCoord.xy);
  }
  vec3 vd = normalize(cameraPosition - vW);
  col += (1.0 - min(uPix, 1.0)) * c * uSunCol * 0.35 * pow(1.0 - max(0.0, dot(n, vd)), 3.0) * max(0.0, -dot(vd, uSun)) * sh;   // a bright rim against the sun
  gl_FragColor = vec4(fogit(col, vD), 1.0);
}`;function bv(){let i=ql();Je(i,[[0,0,-.13,.01,.008],[0,.005,-.07,.035,.03],[0,.01,.03,.04,.038],[0,.015,.09,.025,.025],[0,.01,.12,.008,.008]],0,[0,0,0],5),Qh(i,[[0,0,-.13],[.05,0,-.19],[-.05,0,-.19]],0,[0,0,0]);for(let t of[1,-1])Qh(i,[[.02*t,.015,.05],[.02*t,.015,-.05],[.2*t,.015,-.06],[.27*t,.015,0],[.14*t,.015,.05]],t>0?1:2,[.02*t,.015,0]);return Xl(i)}var Sv=`
attribute float aPart; attribute vec3 aPiv;
attribute vec4 iPos;    // x, y, z, yaw
attribute vec4 iFly;    // wing angle, bank, scale, shade
varying vec3 vN; varying vec3 vW; varying float vD; varying float vS; varying float vPart;
${Yl}
void main(){
  float part = floor(aPart + 0.5); vec3 p = position, n = normal; vPart = part; vS = iFly.w;
  if (part > 0.5) { mat3 R = rz((part < 1.5 ? 1.0 : -1.0) * iFly.x); p = aPiv + R * (p - aPiv); n = R * n; }
  mat3 B = ry(iPos.w) * rz(iFly.y);
  p = B * (p * iFly.z) + iPos.xyz; n = B * n;
  vN = n; vW = p; vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,Ev=`
varying vec3 vN; varying vec3 vW; varying float vD; varying float vS; varying float vPart;
void main(){
  if (vW.y < uClipY) discard;
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 c = mix(vec3(0.16, 0.15, 0.15), vec3(0.30, 0.24, 0.20), vS);
  if (vPart < 0.5 && n.y < -0.2) c *= 1.6;
  vec3 col = shade(c, n, 1.0, 1.0);
  gl_FragColor = vec4(fogit(col, vD), 1.0);
}`;function Tv(){let i=ql();Je(i,[[0,0,-.25,.006,.008],[0,0,-.22,.016,.022],[0,.002,-.17,.03,.034],[0,.004,-.1,.052,.048],[0,.006,-.02,.068,.058],[0,.006,.05,.072,.06],[0,.004,.11,.066,.054],[0,0,.16,.053,.044],[0,-.004,.2,.036,.032],[0,-.006,.23,.018,.02],[0,-.007,.245,.004,.006]],0,[0,0,0],12);for(let t of[1,-1])la(i,[0,0,-.235],[.42*t,0,-1],[1,0,.42*t],.15,.05,.004,1,[0,0,-.235],5,3);for(let t of[1,-1])la(i,[.05*t,-.022,.1],[t,-.25,-.55],[0,0,1],.1,.034,.006,2,[.05*t,-.022,.1],4,2);return la(i,[0,.05,.08],[0,.18,-1],[0,1,0],.2,.026,0,3,[0,.05,0],5,2),Xl(i)}var Av=`
attribute float aPart; attribute vec3 aPiv;
attribute vec4 iPos;    // x, y, z, yaw
attribute vec4 iSwim;   // wave phase, wave strength, scale, pattern seed
varying vec3 vL; varying vec3 vN; varying vec3 vW; varying float vD; varying vec2 vK; varying float vPart; varying vec3 vLN;
${Yl}
void main(){
  float part = floor(aPart + 0.5); vec3 p = position, n = normal;
  vL = position; vLN = normal; vPart = part; vK = vec2(iSwim.w, iSwim.z);
  // the body waves from the head back (more towards the tail); fins paddle
  float tailK = clamp((0.2 - p.z) / 0.5, 0.0, 1.0);
  float wv = sin(iSwim.x - p.z * 9.0) * iSwim.y * 0.06 * tailK * tailK;
  p.x += wv; n.x -= cos(iSwim.x - p.z * 9.0) * iSwim.y * 0.25 * tailK * tailK;
  if (part > 1.5 && part < 2.5) { mat3 R = rz(sign(p.x) * sin(iSwim.x * 0.5) * 0.4); p = aPiv + R * (p - aPiv); n = R * n; }
  mat3 B = ry(iPos.w);
  p = B * (p * iSwim.z) + iPos.xyz; n = B * n;
  vN = n; vW = p; vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,Rv=`
varying vec3 vL; varying vec3 vN; varying vec3 vW; varying float vD; varying vec2 vK; varying float vPart; varying vec3 vLN;
void main(){
  if (vW.y < uClipY || uDepthPass > 0.5) discard;   // under the water: no shadow, not in the mirror image
  float seed = vK.x, kind = floor(fract(seed * 7.13) * 10.0);
  vec2 q = vec2(vL.x * 1.3 + vL.y, vL.z);
  float blot = vnoise(q * 11.0 + seed * 31.0) * 0.65 + vnoise(q * 23.0 + seed * 13.0) * 0.35;
  float blk = vnoise(q * 17.0 + seed * 57.0);
  vec3 white = vec3(0.98, 0.96, 0.92), red = vec3(0.93, 0.22, 0.08), orange = vec3(1.0, 0.52, 0.12), black = vec3(0.06, 0.06, 0.08), gold = vec3(1.0, 0.8, 0.34);
  vec3 c;
  float head = smoothstep(0.15, 0.19, vL.z);
  if (kind < 3.5) c = blot > 0.5 - 0.08 * step(0.5, vLN.y) ? red : white;
  else if (kind < 6.0) c = head > 0.5 && blot > 0.35 ? white : (blot > 0.42 ? red : orange);
  else if (kind < 8.0) { c = blot > 0.52 ? red : white; if (blk > 0.72 && vL.z < 0.15 && vLN.y > 0.0) c = black; }
  else if (kind < 9.0) c = gold * (0.92 + 0.16 * blot);
  else c = blk > 0.55 ? black : (blot > 0.5 ? red : white);
  if (vLN.y < -0.35 && vPart < 0.5) c = mix(c, white, 0.7);                              // a pale belly
  // scales: rows of small crescents along the back
  vec2 sc = vec2(vL.z * 64.0, atan(vL.x, vL.y + 0.02) * 7.0);
  vec2 sf = fract(sc + vec2(0.5 * floor(sc.y), 0.0)) - 0.5;
  if (vPart < 0.5 && vL.z < 0.17) c *= 0.9 + 0.12 * smoothstep(0.15, 0.4, length(sf));
  // eyes
  if (vPart < 0.5 && abs(abs(vL.x) - 0.038) < 0.012 && abs(vL.z - 0.2) < 0.012 && vL.y > -0.01) c = black;
  vec3 n = normalize(vN); if (vPart > 0.5 && !gl_FrontFacing) n = -n;
  if (vPart > 0.5) {                                                                     // fins: pale and see-through, with rays
    float ray = vPart < 1.5 ? fract(atan(vL.x, -vL.z - 0.235) * 18.0) : fract(vL.z * 90.0);
    c = mix(c, white, 0.45) * (0.85 + 0.2 * step(0.5, ray));
  }
  vec3 V = normalize(cameraPosition - vW);
  vec3 col = shade(c, n, 1.0, 1.0) * 1.12;
  float spec = pow(max(dot(reflect(-uSun, n), V), 0.0), 24.0);
  col += uSunCol * spec * 0.35 * step(vPart, 0.5);                                       // a wet sheen on the back
  col = mix(col * vec3(0.86, 0.96, 1.0), vec3(0.22, 0.42, 0.46) * (uAmb + uSunCol * 0.5), 0.16);   // seen through a little water
  gl_FragColor = vec4(fogit(col, vD), vPart > 0.5 ? 0.8 : 1.0);
}`,vi=Math.PI*2,Cv=i=>{for(;i>Math.PI;)i-=vi;for(;i<-Math.PI;)i+=vi;return i},Gn=(i,t,e)=>i+(t-i)*e,ha=[10,20,35,55,80,120],Kl=!1;function js(i){if(!Kl)return 0;let t=0;for(let e of ha)i>=e&&t++;return t}var ca=class{constructor(t,e,n){this.sc=t,this.U=e,this.score=0,this.rand=Math.random;let s=(r,a,o,l,h)=>{let c=yv(r,l,h),u=new jt(r,new te({uniforms:e,vertexShader:n+a,fragmentShader:n+o,side:_e}));return u.frustumCulled=!1,t.scene.add(u),{geo:r,at:c,m:u}};this.D=s(_v(),Mv,wv,16,[["iPos",4],["iPose",4],["iPose2",4],["iMisc",4]]),this.B=s(bv(),Sv,Ev,40,[["iPos",4],["iFly",4]]),this.K=s(Tv(),Av,Rv,80,[["iPos",4],["iSwim",4]]),this.K.m.renderOrder=3,this.K.m.material.transparent=!0,this.deer=[],this.flocks=[],this.koi=[],this.birdWait=8,this.obst=null,this.obstAt=-1}setHabitat(t){this.score=t;let e=js(t);for(;this.deer.length>e;)this.deer.pop();this.deer.length<e&&this.sc.land&&this.addDeer(e-this.deer.length)}reset(){this.deer=[],this.flocks=[],this.obst=null,this.findPonds(),this.setHabitat(this.score)}obstacles(){let t=performance.now();if(this.obst&&t-this.obstAt<2500)return this.obst;let e=new Map,n=(s,r,a)=>{let o=Math.floor(s)+","+Math.floor(r),l=e.get(o);l||e.set(o,l=[]),l.push(s,r,a)};for(let[s,r]of this.sc.plants.all()){let a=this.sc.species[s.sp],o=s.scale[r];n(s.pos[r*3],s.pos[r*3+2],a.shrub?.25+.35*o:.22+.12*o*Math.min(3,a.height))}for(let s of this.sc.rocks)for(let r=0;r<s.n;r++)s.scale[r]>.3&&n(s.pos[r*3],s.pos[r*3+2],s.scale[r]*.85);return this.obst=e,this.obstAt=t,e}blocked(t,e,n=.35){let s=this.obstacles(),r=Math.floor(t),a=Math.floor(e);for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++){let h=s.get(r+l+","+(a+o));if(h){for(let c=0;c<h.length;c+=3)if(Math.hypot(h[c]-t,h[c+1]-e)<h[c+2]+n)return!0}}return!1}walkable(t,e){let n=this.sc.at(t,e);return!!n&&n.templ>=0&&n.dOut===0&&n.sw>.08&&this.sc.slope(t,e)<.7}free(t,e,n){return this.walkable(t,e)&&!this.blocked(t,e,n)}openSpot(t,e,n,s,r=40){let a=this.rand;for(let o=0;o<r;o++){let l=a()*vi,h=n+(s-n)*Math.sqrt(a()),c=t+Math.cos(l)*h,u=e+Math.sin(l)*h;if(this.free(c,u,.5)&&this.sc.slope(c,u)<.45)return[c,u]}return null}addDeer(t){let e=this.sc.land.tiles,n=this.rand;for(let s=0;s<t;s++){let r=null;if(this.deer.length){let l=this.deer[Math.floor(n()*this.deer.length)];r=this.openSpot(l.x,l.z,1.5,5)}for(let l=0;!r&&l<30;l++){let h=e[Math.floor(n()*e.length)];r=this.openSpot(h.gx*32+16,h.gz*32+16,0,15,20)}if(!r)return;let a=this.deer.length,o=a===1?2:a===2||a===5?1:0;this.deer.push({x:r[0],z:r[1],yaw:n()*vi,kind:o,scale:o===1?.62:o===2?1.08:.95+n()*.08,state:"graze",t:2+n()*6,neck:1,lie:0,ph:n()*vi,stride:0,speed:0,head:0,headGoal:0,ear:0,earT:n()*3,nod:0,tail:0,run:0,pitch:0,tx:0,tz:0,stuck:0})}}decide(t,e){let n=this.rand(),s=this.herdCentre(t);if(t.state==="lie"){t.state="look",t.t=2+this.rand()*3;return}if(n<(e?.3:.07)&&t.state!=="walk"){t.state="lie",t.t=25+this.rand()*50;return}if(n<.45){t.state="graze",t.t=5+this.rand()*10;return}if(n<.65){t.state="look",t.t=2+this.rand()*4,t.headGoal=(this.rand()-.5)*1.6;return}let r=s?t.x*.4+s[0]*.6:t.x,a=s?t.z*.4+s[1]*.6:t.z,o=this.openSpot(r,a,2,9);o&&!this.nearEye(o[0],o[1],8)?(t.state="walk",t.tx=o[0],t.tz=o[1],t.t=30):(t.state="graze",t.t=4+this.rand()*6)}herdCentre(t){let e=0,n=0,s=0;for(let r of this.deer)r!==t&&(e+=r.x,n+=r.z,s++);return s?[e/s,n/s]:null}nearEye(t,e,n){if(this.tame)return!1;let s=this.sc.camera.position;return Math.hypot(s.x-t,s.z-e)<n&&s.y-this.sc.groundY(s.x,s.z)<8}step(t,e,n){let s=Math.atan2(t.tx-t.x,t.tz-t.z),r=.5+n*.25,a=null;for(let d of[0,.4,-.4,.8,-.8,1.2,-1.2,1.7,-1.7]){let f=s+d,g=t.x+Math.sin(f)*r,v=t.z+Math.cos(f)*r;if(this.free(g,v,.3*t.scale)){a=f;break}}if(a==null)return t.stuck+=e,t.speed=Gn(t.speed,0,e*4),t.stuck<1.5;t.stuck=0;let o=Cv(a-t.yaw),l=n>2?4:2.2;t.yaw+=Math.max(-l*e,Math.min(l*e,o));let h=n*Math.max(.15,Math.cos(Math.min(1.5,Math.abs(o))));t.speed=Gn(t.speed,h,e*3);let c=t.x+Math.sin(t.yaw)*t.speed*e,u=t.z+Math.cos(t.yaw)*t.speed*e;return this.free(c,u,.25*t.scale)?(t.x=c,t.z=u):t.speed=0,!0}updateDeer(t,e){let n=this.U.uNight.value>.6;for(let r of this.deer){if(r.state!=="run"&&r.lie<.5&&this.nearEye(r.x,r.z,5.5)){let u=this.sc.camera.position,d=Math.atan2(r.x-u.x,r.z-u.z),f=null;for(let g of[0,.5,-.5,1,-1,1.5,-1.5]){let v=r.x+Math.sin(d+g)*14,m=r.z+Math.cos(d+g)*14;if(this.walkable(v,m)){f=[v,m];break}}f&&(r.state="run",r.tx=f[0],r.tz=f[1],r.t=8)}else r.state==="lie"&&r.lie>.5&&this.nearEye(r.x,r.z,4)&&(r.state="look",r.t=1);r.t-=t;let a=0,o=0,l=0;r.state==="graze"?(a=1,Math.sin(e*.7+r.ph)>.92&&(o=.12)):r.state==="look"?(a=0,r.headGoal=Math.sin(e*.5+r.ph)*.8):r.state==="lie"?(l=1,a=.15,r.headGoal=Math.sin(e*.13+r.ph)*.9):r.state==="walk"?(o=.7,a=.05,Math.hypot(r.tx-r.x,r.tz-r.z)<.5&&(r.t=0)):r.state==="run"&&(o=4.2,a=0,Math.hypot(r.tx-r.x,r.tz-r.z)<1&&(r.t=0)),o>.3?this.step(r,t,o)||(r.t=0):o>0?(r.tx=r.x+Math.sin(r.yaw)*2,r.tz=r.z+Math.cos(r.yaw)*2,this.step(r,t,o)||(r.yaw+=t*.6)):r.speed=Gn(r.speed,0,t*5),r.lie>.05&&l<.5&&(r.speed=0),r.t<=0&&(r.state==="run"?(r.state="look",r.t=3+this.rand()*3,r.headGoal=0):this.decide(r,n)),r.neck=Gn(r.neck,a,t*2.2),r.lie=Gn(r.lie,l,t*1.1),r.head=Gn(r.head,r.state==="look"||r.state==="lie"?r.headGoal:0,t*2.5),r.run=Gn(r.run,r.state==="run"?1:0,t*5),r.stride=Math.min(1,r.speed/.7),r.ph+=t*(r.run>.5?r.speed*2.6:r.speed*7.5),r.earT-=t,r.earT<0&&(r.earT=1+this.rand()*5,r.ear=1),r.ear=Gn(r.ear,0,t*6),r.tail=.3*Math.max(0,Math.sin(e*9+r.ph))*(r.state==="graze"?1:0)+r.run*.9,r.nod=r.state==="graze"?.12*Math.sin(e*2.3+r.ph):0;let h=this.sc.groundY(r.x+Math.sin(r.yaw)*.4,r.z+Math.cos(r.yaw)*.4),c=this.sc.groundY(r.x-Math.sin(r.yaw)*.4,r.z-Math.cos(r.yaw)*.4);r.pitch=Math.atan2(c-h,.8)*.8+r.neck*.08+r.run*.05*Math.sin(r.ph*1)}let s=this.D.at;this.deer.forEach((r,a)=>{s.iPos.set([r.x,this.sc.groundY(r.x,r.z)-.02,r.z,r.yaw],a*4),s.iPose.set([r.neck,r.ph,r.stride,r.lie],a*4),s.iPose2.set([r.pitch,r.nod,r.tail,r.run],a*4),s.iMisc.set([r.head,r.ear,r.scale,r.kind],a*4)}),this.D.geo.instanceCount=this.deer.length;for(let r of["iPos","iPose","iPose2","iMisc"])this.D.geo.attributes[r].needsUpdate=!0}updateBirds(t,e,n){let s=this.U.uNight.value>.4,r=this.rand;if(this.birdWait-=t,this.birdWait<=0&&!s&&this.score>=3){let l=n>=6&&n<9||n>=16&&n<19,h=n>=11&&n<14,c=(l?35:h?80:60)*(this.score>=30?.6:1);this.birdWait=Math.max(12,c*(.2+1.6*r())),this.startFlock()}let a=0,o=this.B.at;for(let l of this.flocks){l.t+=t;let h=l.t*l.v,c=l.x0+l.dx*h-l.dz*Math.sin(l.t*l.bend)*4,u=l.z0+l.dz*h+l.dx*Math.sin(l.t*l.bend)*4,d=Math.atan2(l.dx,l.dz)+Math.cos(l.t*l.bend)*l.bend*.6,f=l.t%6>4.2;for(let g of l.b){if(a>=40)break;let v=Math.sin(l.t*.7+g.ph)*g.lag,m=g.ox*Math.cos(d)+(g.oz-v)*Math.sin(d),p=-g.ox*Math.sin(d)+(g.oz-v)*Math.cos(d);g.ph+=t*g.rate*(f?.15:1);let x=f?.12:Math.sin(g.ph)*.95;o.iPos.set([c+m,l.y+g.oy+Math.sin(l.t*1.3+g.ph)*.15,u+p,d],a*4),o.iFly.set([x,-Math.sin(l.t*l.bend)*l.bend*.5,l.scale,g.shade],a*4),a++}}this.flocks=this.flocks.filter(l=>l.t*l.v<l.len),this.B.geo.instanceCount=a,this.B.geo.attributes.iPos.needsUpdate=!0,this.B.geo.attributes.iFly.needsUpdate=!0}startFlock(){let t=this.rand,e=this.sc.cam,n=[20,8,18,20,16,8,5,3,2],s=t()*100,r=1;for(let x=0,_=0;x<9;x++)if(_+=n[x],s<_){r=x+1;break}this.score<10&&(r=Math.min(r,2));let a=-Math.sin(e.yaw),o=-Math.cos(e.yaw),l=6+30*t()*t(),h=e.tx+a*(l-e.dist*.5),c=e.tz+o*(l-e.dist*.5),u=t()<.5?1:-1,d=Math.atan2(o,a)+u*Math.PI/2+(t()-.5)*.8,f=Math.cos(d),g=Math.sin(d),v=70+e.dist,m=Math.max(this.sc.groundY(h,c),this.sc.surfaceY(h,c))+5+t()*9+e.dist*.15,p=[];for(let x=0;x<r;x++){let _=Math.ceil(x/2),y=x%2?1:-1;p.push({ox:_*.55*y+(t()-.5)*.2,oz:-_*.6+(t()-.5)*.2,oy:(t()-.5)*.4,ph:t()*vi,rate:15+t()*6,lag:t()<.2?.6:.1,shade:t()})}this.flocks.push({x0:h-f*v/2,z0:c-g*v/2,dx:f,dz:g,y:m,v:6+t()*3,t:0,len:v,bend:(t()-.5)*.25,scale:.9+t()*.3,b:p})}callBirds(){this.birdWait=0}findPonds(){let t=this.sc.land;if(this.koi=[],!t)return;let e=Math.ceil(t.NX*.5),n=Math.ceil(t.NZ*.5),s=new Uint8Array(e*n),r=this.rand,a=(o,l)=>{let h=this.sc.at(o,l);return!h||h.templ<0||h.sw>=-.05?!1:this.sc.surfaceY(o,l)-this.sc.groundY(o,l)>.32};for(let o=0;o<n;o++)for(let l=0;l<e;l++){if(s[o*e+l])continue;let h=t.x0+l+.5,c=t.z0+o+.5;if(s[o*e+l]=1,!a(h,c))continue;let u=[[l,o]],d=[[l,o]];for(;d.length&&u.length<4e3;){let[g,v]=d.pop();for(let[m,p]of[[1,0],[-1,0],[0,1],[0,-1]]){let x=g+m,_=v+p;x<0||_<0||x>=e||_>=n||s[_*e+x]||(s[_*e+x]=1,a(t.x0+x+.5,t.z0+_+.5)&&(u.push([x,_]),d.push([x,_])))}}if(u.length<8)continue;let f=Math.min(9,Math.max(2,Math.round(u.length/14)));for(let g=0;g<f&&this.koi.length<80;g++){let[v,m]=u[Math.floor(r()*u.length)];this.koi.push({x:t.x0+v+.5,z:t.z0+m+.5,yaw:r()*vi,turn:0,v:.25,vGoal:.3,ph:r()*vi,seed:r(),scale:.9+r()*.55,dep:.09+r()*.1,rest:0})}}this.deep=a}updateKoi(t){let e=this.rand,n=this.K.at,s=this.sc;this.koi.forEach((r,a)=>{r.turn+=(e()-.5)*t*2,r.turn*=Math.pow(.4,t),e()<t*.08&&(r.vGoal=e()<.25?.04:.2+e()*.35);let o=.45*r.scale+.3;if(!this.deep(r.x+Math.sin(r.yaw)*o,r.z+Math.cos(r.yaw)*o)){let u=this.deep(r.x+Math.sin(r.yaw+.9)*o,r.z+Math.cos(r.yaw+.9)*o);r.turn=(u?1:-1)*1.6,r.v*=.9}r.yaw+=r.turn*t,r.v=Gn(r.v,r.vGoal,t*.8);let l=r.x+Math.sin(r.yaw)*r.v*t,h=r.z+Math.cos(r.yaw)*r.v*t;this.deep(l,h)?(r.x=l,r.z=h):r.yaw+=2.5*t,r.ph+=t*(3+r.v*14);let c=Math.max(s.surfaceY(r.x,r.z)-r.dep,s.groundY(r.x,r.z)+.06);n.iPos.set([r.x,c,r.z,r.yaw],a*4),n.iSwim.set([r.ph,.4+r.v*1.6+Math.abs(r.turn)*.3,r.scale,r.seed],a*4)}),this.K.geo.instanceCount=this.koi.length,this.K.geo.attributes.iPos.needsUpdate=!0,this.K.geo.attributes.iSwim.needsUpdate=!0}update(t,e,n){this.sc.land&&(this.updateDeer(t,e),this.updateBirds(t,e,n),this.updateKoi(t))}count(){return{deer:this.deer.length,birds:this.flocks.reduce((t,e)=>t+e.b.length,0),koi:this.koi.length}}};var ws=.5;function bs(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function Pv(i,t,e){let n={};for(let[s,r]of e){let a=new Float32Array(t*r);i.setAttribute(s,new Le(a,r)),n[s]=a}return i.instanceCount=0,n}function Iv(){let i=[],t=[],e=[0,.4,.7,.72,.9,.92,1];for(let s=0;s<7;s++){let r=i.length/3;for(let a of e)i.push(-1,a,s,1,a,s);for(let a=0;a<e.length-1;a++){let o=r+a*2;t.push(o,o+1,o+3,o,o+3,o+2)}}let n=new De;return n.setAttribute("position",new Ot(i,3)),n.setIndex(t),n}var Lv=`
attribute vec4 iPos; attribute vec4 iP;   // x, y, z, turn; height, seed, cattails, -
varying float vT; varying float vB; varying float vHead; varying vec3 vW; varying float vD; varying float vR;
void main(){
  float side = position.x, t = position.y, bi = position.z;
  float r1 = fract(sin(bi * 12.9898 + iP.y * 78.233) * 43758.5453), r2 = fract(r1 * 7.31 + bi * 0.37);
  float a = iPos.w + bi * 2.39996; vec2 dir = vec2(cos(a), sin(a));
  float h = iP.x * (0.55 + 0.6 * r1);
  bool head = bi < 1.5 && iP.z > 0.5;
  if (head) h = iP.x * 1.05;
  vec2 base = iPos.xz + dir * 0.06 * r2;
  float lean = head ? 0.05 : 0.1 + 0.25 * r2;
  float g = gust(iPos.xz), ph = iPos.x * 1.3 + iPos.z * 1.7 + bi;
  vec2 sway = uWind * (0.12 + 0.4 * g) + vec2(sin(uTime * 1.9 + ph), cos(uTime * 1.6 + ph)) * 0.05 * (0.4 + g);
  vec2 bend = (dir * lean + sway) * t * t * h;
  float w = head ? (t > 0.71 && t < 0.91 ? 0.022 : (t > 0.91 ? 0.003 : 0.006)) : 0.014 * (1.0 - t * 0.92);
  vec2 sd = vec2(-dir.y, dir.x) * side * w;
  if (head) sd = vec2(-sin(a + 0.8), cos(a + 0.8)) * side * w;   // the heads turn their broad side out
  vec3 p = vec3(base.x + bend.x + sd.x, iPos.y + t * h * (1.0 - 0.2 * lean * t), base.y + bend.y + sd.y);
  vT = t; vB = r1; vHead = head && t > 0.71 && t < 0.91 ? 1.0 : 0.0; vR = iP.y; vW = p;
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,Dv=`
varying float vT; varying float vB; varying float vHead; varying vec3 vW; varying float vD; varying float vR;
void main(){
  if (vW.y < uClipY) discard;
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  vec3 lo = vec3(0.20, 0.33, 0.16), hi = mix(vec3(0.46, 0.58, 0.26), vec3(0.62, 0.62, 0.34), step(0.8, vB));
  vec3 c = mix(lo, hi, smoothstep(0.0, 0.8, vT)) * (0.9 + 0.2 * vR);
  if (vHead > 0.5) c = vec3(0.36, 0.22, 0.12);                        // a cattail
  float sh = shadowAt(vW, vec3(0.0, 1.0, 0.0));
  vec3 col = shade(c, vec3(0.0, 1.0, 0.0), 0.55 + 0.45 * vT, sh) + c * lampAt(vW, vec3(0.0, 1.0, 0.0), gl_FragCoord.xy);
  gl_FragColor = vec4(fogit(col, vD), 1.0);
}`;function Nv(){let i=[0,0,0,0,0],t=16,e=[];for(let a=0;a<=t;a++){let o=.32+a/t*(Math.PI*2-.64);i.push(Math.cos(o),0,Math.sin(o),1,o)}for(let a=1;a<=t;a++)e.push(0,a+1,a);let n=new De,s=[],r=[];for(let a=0;a<i.length;a+=5)s.push(i[a],i[a+1],i[a+2]),r.push(i[a+3],i[a+4]);return n.setAttribute("position",new Ot(s,3)),n.setAttribute("aR",new Ot(r,2)),n.setIndex(e),n}var Uv=`
attribute vec2 aR; attribute vec4 iPos; attribute vec4 iP;   // x, y, z, turn; radius, seed, flower, tint
varying vec2 vL; varying float vRim; varying vec3 vW; varying float vD; varying vec2 vS;
void main(){
  float c = cos(iPos.w), s = sin(iPos.w);
  vec2 q = position.xz * iP.x;
  float bob = sin(uTime * 0.9 + iP.y * 30.0) * 0.006;
  vec3 p = vec3(iPos.x + c * q.x - s * q.y, iPos.y + bob + position.y + aR.x * 0.004, iPos.z + s * q.x + c * q.y);
  vL = position.xz; vRim = aR.x; vS = iP.yw; vW = p;
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,Fv=`
varying vec2 vL; varying float vRim; varying vec3 vW; varying float vD; varying vec2 vS;
void main(){
  if (vW.y < uClipY || uDepthPass > 0.5) discard;
  float r = length(vL), a = atan(vL.y, vL.x);
  vec3 c = mix(vec3(0.24, 0.46, 0.20), vec3(0.36, 0.58, 0.24), vS.y);
  c *= 0.92 + 0.14 * step(0.5, fract(a * 2.6));                         // veins from the middle
  if (r > 0.86) c = mix(c * 0.7, vec3(0.55, 0.32, 0.22), 0.35 * vS.y);  // a darker, reddish rim
  if (r < 0.1) c *= 0.8;
  vec3 col = shade(c, vec3(0.0, 1.0, 0.0), 1.0, shadowAt(vW, vec3(0.0, 1.0, 0.0))) + c * lampAt(vW, vec3(0.0, 1.0, 0.0), gl_FragCoord.xy);
  gl_FragColor = vec4(fogit(col, vD), 0.0);   // alpha 0: no outline on the water
}`;function zv(){let i=[],t=[],e=[],n=(a,o,l,h)=>(i.push(a,o,l),t.push(h),i.length/3-1);for(let a=0;a<16;a++){let o=a>=8,l=a%8/8*Math.PI*2+(o?.39:0),h=o?.07:.095,c=o?.075:.05,u=o?.022:.028,d=Math.cos(l),f=Math.sin(l),g=n(-f*u*.4,.005,d*u*.4,0),v=n(f*u*.4,.005,-d*u*.4,0),m=n(d*h*.6-f*u,c*.55,f*h*.6+d*u,.6),p=n(d*h*.6+f*u,c*.55,f*h*.6-d*u,.6),x=n(d*h,c,f*h,1);e.push(g,v,p,g,p,m,m,p,x)}let s=n(0,.03,0,2);for(let a=0;a<6;a++){let o=a/6*Math.PI*2,l=(a+1)/6*Math.PI*2;e.push(s,n(Math.cos(l)*.02,.025,Math.sin(l)*.02,2),n(Math.cos(o)*.02,.025,Math.sin(o)*.02,2))}let r=new De;return r.setAttribute("position",new Ot(i,3)),r.setAttribute("aT",new Ot(t,1)),r.setIndex(e),r}var Ov=`
attribute float aT; attribute vec4 iPos; attribute vec4 iP;   // x, y, z, turn; size, seed, pink, -
varying float vT; varying float vPink; varying vec3 vW; varying float vD; varying vec3 vN;
void main(){
  float c = cos(iPos.w), s = sin(iPos.w);
  vec3 q = position * iP.x;
  float bob = sin(uTime * 0.9 + iP.y * 30.0) * 0.006;
  vec3 p = vec3(iPos.x + c * q.x - s * q.z, iPos.y + bob + q.y, iPos.z + s * q.x + c * q.z);
  vT = aT; vPink = iP.z; vW = p; vN = normalize(vec3(c * position.x - s * position.z, 0.6, s * position.x + c * position.z));
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,kv=`
varying float vT; varying float vPink; varying vec3 vW; varying float vD; varying vec3 vN;
void main(){
  if (vW.y < uClipY || uDepthPass > 0.5) discard;
  vec3 tip = vPink > 0.5 ? vec3(0.96, 0.62, 0.74) : vec3(0.98, 0.97, 0.92), base = vPink > 0.5 ? vec3(0.92, 0.82, 0.86) : vec3(0.9, 0.92, 0.78);
  vec3 c = vT > 1.5 ? vec3(1.0, 0.82, 0.25) : mix(base, tip, vT);
  vec3 col = shade(c, normalize(vN), 1.0, shadowAt(vW, vec3(0.0, 1.0, 0.0))) + c * lampAt(vW, vec3(0.0, 1.0, 0.0), gl_FragCoord.xy);
  gl_FragColor = vec4(fogit(col, vD), 0.0);
}`;function Bv(){let i=[],t=[];for(let n=0;n<4;n++){let s=i.length/3;for(let r=0;r<=5;r++)i.push(-1,r/5,n,1,r/5,n);for(let r=0;r<5;r++){let a=s+r*2;t.push(a,a+1,a+3,a,a+3,a+2)}}let e=new De;return e.setAttribute("position",new Ot(i,3)),e.setIndex(t),e}var Vv=`
attribute vec4 iPos; attribute vec4 iP;   // x, y, z, turn; height, seed, -, -
varying float vT; varying float vB; varying vec3 vW; varying float vD;
void main(){
  float side = position.x, t = position.y, bi = position.z;
  float r1 = fract(sin(bi * 12.9898 + iP.y * 78.233) * 43758.5453);
  float a = iPos.w + bi * 1.7; vec2 dir = vec2(cos(a), sin(a));
  float h = iP.x * (0.6 + 0.5 * r1);
  float ph = uTime * 1.3 + iP.y * 20.0 + bi * 1.1;
  vec2 wave = (dir * 0.12 + vec2(sin(ph - t * 3.0), cos(ph * 0.8 - t * 2.5)) * 0.1) * t * h;
  vec2 base = iPos.xz + dir * 0.05 * r1;
  vec2 sd = vec2(-sin(a + t * 2.0), cos(a + t * 2.0)) * side * 0.018 * (1.0 - t * 0.6);
  vec3 p = vec3(base.x + wave.x + sd.x, iPos.y + t * h, base.y + wave.y + sd.y);
  vT = t; vB = r1; vW = p;
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,Hv=`
varying float vT; varying float vB; varying vec3 vW; varying float vD;
void main(){
  if (vW.y < uClipY || uDepthPass > 0.5) discard;
  vec3 c = mix(vec3(0.10, 0.24, 0.14), mix(vec3(0.24, 0.42, 0.18), vec3(0.36, 0.40, 0.16), vB), vT);
  vec3 col = shade(c, vec3(0.0, 1.0, 0.0), 0.6 + 0.4 * vT, 1.0);
  gl_FragColor = vec4(fogit(col, vD), 1.0);
}`,ua=class{constructor(t,e,n){this.sc=t;let s=(a,o,l,h,c,u={})=>{let d=Pv(a,h,c),f=new jt(a,new te(Object.assign({uniforms:e,vertexShader:n+o,fragmentShader:n+l,side:_e},u)));return f.frustumCulled=!1,t.scene.add(f),{geo:a,at:d,m:f,cap:h}},r=[["iPos",4],["iP",4]];this.reeds=s(Iv(),Lv,Dv,9e3,r),this.pads=s(Nv(),Uv,Fv,6e3,r),this.flow=s(zv(),Ov,kv,800,r),this.weed=s(Bv(),Vv,Hv,6e3,r)}bodies(){let t=this.sc.land,e=t.NX,n=t.NZ,s=new Uint8Array(e*n),r=[],a=o=>t.S[o*5+2];for(let o=0;o<e*n;o++){if(s[o]||a(o)>=-.02||t.templ[o]<0)continue;let l=[o],h=[];s[o]=1;let c=0;for(;l.length;){let u=l.pop();h.push(u),a(u)<-.6&&c++;for(let d of[1,-1,e,-e]){let f=u+d;f<0||f>=e*n||s[f]||a(f)>=-.02||(s[f]=1,l.push(f))}}c>=10&&r.push(h)}return r}build(){let t=this.sc.land,e=t.NX,n=this;for(let r of[this.reeds,this.pads,this.flow,this.weed])r.n=0;if(!t)return;let s=(r,a,o)=>{r.n>=r.cap||(r.at.iPos.set(a,r.n*4),r.at.iP.set(o,r.n*4),r.n++)};for(let r of this.bodies())for(let a of r){let o=a%e,l=(a-o)/e,h=t.S[a*5+2],c=t.x0+o*ws,u=t.z0+l*ws,d=bs(o,l,1),f=bs(o,l,2),g=bs(o,l,3),v=bs(o,l,4),m=t.surf[a],p=t.H[a],x=m-p,_=Math.abs(t.surf[Math.min(a+1,e*t.NZ-1)]-m)+Math.abs(t.surf[Math.min(a+e,e*t.NZ-1)]-m)<.02,y=bs(o>>4,l>>4,9),P=bs(o>>3,l>>3,7);if(h>-.6&&h<-.04&&d<.22+.55*y*y){let S=(f-.5)*ws,T=(g-.5)*ws;s(this.reeds,[c+S,this.sc.groundY(c+S,u+T)-.05,u+T,v*6.28],[Math.max(.6,x+.55)*(.8+.5*f),g,v<.35?1:0,0])}else if(_&&h<-.7&&P>.45&&d<.55*(P-.45)/.55+.08){let S=.12+.12*f,T=(g-.5)*.3,R=(v-.5)*.3;s(this.pads,[c+T,m+.012,u+R,d*40],[S,g,0,v]),f>.82&&s(this.flow,[c+T,m+.016,u+R,g*6.28],[.8+S*1.6,v,d>.5?1:0,0])}else h<-.45&&x>.35&&d>.94-.08*y&&s(this.weed,[c+(f-.5)*ws,p-.03,u+(g-.5)*ws,v*6.28],[Math.min(.85,x-.15)*(.6+.4*f),g,0,0])}for(let r of[this.reeds,this.pads,this.flow,this.weed])r.geo.instanceCount=r.n,r.geo.attributes.iPos.needsUpdate=!0,r.geo.attributes.iP.needsUpdate=!0}count(){return{reeds:this.reeds.n,pads:this.pads.n,flowers:this.flow.n,weed:this.weed.n}}meshes(){return[this.reeds.m,this.pads.m,this.flow.m,this.weed.m]}};var tu=/cherry|plum|peach|sakura|almond|apple|magnolia|blossom|crab|pear|wisteria|redbud|dogwood|jacaranda/i,eu=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],Gv=`
attribute vec2 aC;                         // quad corner
attribute vec4 iA;                         // spawn x, y, z, fall height
attribute vec4 iB;                         // seed, life (s), kind (0 leaf, 1 petal, 2 pollen, 3 firefly), size
attribute vec3 iCol;
varying vec3 vC; varying float vK; varying float vA; varying vec2 vUv; varying vec3 vW; varying float vD;
void main(){
  float seed = iB.x, life = iB.y, kind = iB.z, size = iB.w;
  float t = fract(uTime / life + seed), ph = seed * 61.0;
  vec3 p = iA.xyz;
  float spin = 0.0, alpha = 1.0;
  if (kind < 1.5) {                                                   // a leaf or petal: falls, flutters, drifts with the wind
    float g = gust(p.xz);
    p.y -= t * iA.w;
    p.xz += uWind * t * (1.2 + 2.5 * g) * (kind > 0.5 ? 1.6 : 1.0) + vec2(sin(t * 9.0 + ph), cos(t * 7.0 + ph)) * 0.35;
    spin = t * (kind > 0.5 ? 26.0 : 15.0) + ph;
    alpha = smoothstep(0.0, 0.06, t) * smoothstep(1.0, 0.9, t);
  } else {                                                             // pollen and fireflies: slow wandering loops
    float a = uTime * (kind > 2.5 ? 0.35 : 0.18) + ph;
    p += vec3(sin(a) * 0.9 + sin(a * 2.3) * 0.3, sin(a * 1.7) * 0.35, cos(a * 0.8) * 0.9);
    alpha = kind > 2.5 ? pow(max(0.0, sin(uTime * 1.3 + ph)), 3.0) : 0.8;     // fireflies blink
  }
  alpha *= smoothstep(1.5, 4.0, length(p - cameraPosition));        // nothing big and blurry right at the lens
  vec3 r = vec3(viewMatrix[0][0], viewMatrix[1][0], viewMatrix[2][0]), u = vec3(viewMatrix[0][1], viewMatrix[1][1], viewMatrix[2][1]);
  float w = abs(cos(spin)) * 0.75 + 0.25;                              // tumbling: the leaf turns edge-on and back
  vec3 wp = p + (r * aC.x * w + u * aC.y) * size;
  vC = iCol; vK = kind; vA = alpha; vUv = aC; vW = wp;
  vec4 v = viewMatrix * vec4(wp, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,Wv=`
varying vec3 vC; varying float vK; varying float vA; varying vec2 vUv; varying vec3 vW; varying float vD;
void main(){
  if (vW.y < uClipY || uDepthPass > 0.5) discard;
  if (vA < bayer(gl_FragCoord.xy) * 0.999 + 0.001) discard;          // fade by pixel dither, no blending
  float r = length(vUv);
  if (vK < 0.5) { if (abs(vUv.x) > 0.55 * (1.0 - vUv.y * vUv.y) + 0.05) discard; }   // a leaf shape
  else if (r > 1.0) discard;
  vec3 c = vC;
  if (vK > 2.5) { gl_FragColor = vec4(c * (1.0 + uNight), 1.0); return; }            // fireflies glow by themselves
  vec3 col = c * (uAmb * 0.9 + uSunCol * 0.85) * cloudAt(vW);
  if (vK > 1.5) {
    // pollen and dust: faint in the shade, glinting where the sun catches them (most against the light): motes in the shafts
    float sh = shadowFast(vW), bk = max(0.0, dot(normalize(vW - cameraPosition), normalize(uSun)));
    if (sh < 0.3 && bayer(gl_FragCoord.xy + 1.0) > 0.25) discard;
    col = c * (uAmb * 0.6 + uSunCol * (0.8 + 2.2 * pow(bk, 4.0)) * sh);
  }
  gl_FragColor = vec4(fogit(col, vD), 1.0);
}`,fa=class{constructor(t,e,n,s=1200){this.sc=t,this.cap=s;let r=new De;r.setAttribute("aC",new Ot([-1,-1,1,-1,1,1,-1,1],2)),r.setAttribute("position",new Ot(new Array(12).fill(0),3)),r.setIndex([0,1,2,0,2,3]),this.A=new Float32Array(s*4),this.B=new Float32Array(s*4),this.C=new Float32Array(s*3),r.setAttribute("iA",new Le(this.A,4)),r.setAttribute("iB",new Le(this.B,4)),r.setAttribute("iCol",new Le(this.C,3)),r.instanceCount=0,this.geo=r,this.mesh=new jt(r,new te({uniforms:e,vertexShader:n+Gv,fragmentShader:n+Wv,side:_e})),this.mesh.frustumCulled=!1,t.scene.add(this.mesh),this.at=null,this.night=-1}follow(t,e,n,s){let r=this.sc;if(!r.land)return;let a=Math.max(8,Math.min(30,n*.8)),o=s?1:0;if(this.at&&Math.hypot(this.at[0]-t,this.at[1]-e)<a*.3&&Math.abs(this.at[2]-a)<4&&this.night===o)return;this.at=[t,e,a],this.night=o;let l=Math.random,h=[];for(let[d,f]of r.plants.all()){let g=d.pos[f*3],v=d.pos[f*3+2];if(Math.hypot(g-t,v-e)>a)continue;let m=r.species[d.sp];m.shrub&&!tu.test(m.name||"")||h.push([g,d.pos[f*3+1],v,m.height*d.scale[f],m])}let c=0,u=(d,f,g)=>{c>=this.cap||(this.A.set(d,c*4),this.B.set(f,c*4),this.C.set(g,c*3),c++)};for(let[d,f,g,v,m]of h){let p=tu.test(m.name||""),x=p?Math.min(26,6+v*4):l()<.45?1+v*.5:0;for(let _=0;_<x;_++){let y=l()*6.28,P=Math.sqrt(l())*Math.max(.6,v*.35),S=f+v*(.45+.4*l()),T=p&&m.ramp[1]?eu(m.ramp[1][1]):eu(m.ramp[0][l()<.5?0:1]);!p&&l()<.3&&(T[0]=Math.min(1,T[0]+.35),T[1]=Math.min(1,T[1]+.1),T[2]*=.6),u([d+Math.cos(y)*P,S,g+Math.sin(y)*P,S-f+.1],[l(),p?7+l()*5:9+l()*7,p?1:0,p?.016+l()*.008:.024+l()*.012],T)}}for(let d=0;d<(s?90:70)&&c<this.cap;d++){let f=l()*6.28,g=Math.sqrt(l())*a,v=t+Math.cos(f)*g,m=e+Math.sin(f)*g,p=r.at(v,m);if(!p||p.templ<0||p.sw<-.3)continue;let x=r.groundY(v,m)+(s?.3+l()*1.2:.6+l()*2);u([v,x,m,0],[l(),1,s?3:2,s?.03:.008],s?[.75,1,.35]:[.95,.9,.7])}this.geo.instanceCount=c;for(let d of["iA","iB","iCol"])this.geo.attributes[d].needsUpdate=!0}};var Zl=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function nu(i){return Qs(i)}function Qs(i){let t=i>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Xv(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}var iu=new D(-.55,.62,-.45).normalize(),rn=`
uniform float uTime; uniform vec3 uSun; uniform vec3 uSunCol; uniform vec3 uAmb; uniform vec3 uFogCol; uniform float uFog;
uniform vec2 uWind; uniform float uClipY; uniform float uSoft;
uniform sampler2D uShadow; uniform mat4 uShadowMat; uniform float uShadowOn; uniform float uShadowTexel; uniform float uDepthPass;
uniform vec3 uLampPos; uniform vec3 uLampCol; uniform float uNight; uniform vec3 uPlant; uniform float uPix; uniform float uCloud; uniform float uFill; uniform float uClean;
uniform float uShadowE; uniform float uShadowRange; uniform float uSunSize;
uniform sampler2D uShadowN; uniform mat4 uShadowMatN; uniform float uShadowEN; uniform float uLightQ;
float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
float vnoise(vec2 p){ vec2 i = floor(p), f = fract(p); f = f * f * (3.0 - 2.0 * f);
  return mix(mix(h21(i), h21(i + vec2(1,0)), f.x), mix(h21(i + vec2(0,1)), h21(i + vec2(1,1)), f.x), f.y); }
// travelling gusts: the same field moves grass, trees and water
float gust(vec2 p){
  float s = length(uWind) + 1e-4; vec2 d = uWind / s;
  float a = dot(p, d) * 0.09 - uTime * (0.6 + 0.8 * s);
  float g = 0.5 + 0.5 * sin(a + 2.0 * vnoise(p * 0.05 + uTime * 0.05));
  return g * g * s;
}
float bayer(vec2 p){ vec2 q = mod(floor(p), 4.0);
  int i = int(q.x) + int(q.y) * 4;
  int m[16] = int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);
  return (float(m[i]) + 0.5) / 16.0; }
// screen dither for the pixel light (fragment stage only; three defines gl_FragColor there)
#ifdef gl_FragColor
float dith(){ return bayer(gl_FragCoord.xy); }
#else
float dith(){ return 0.5; }
#endif
// light: soft (smooth lambert, wrapped) or pixel (four bands, dithered where they meet)
vec3 shade(vec3 c, vec3 n, float ao, float sh){
  float d = max(dot(n, uSun), 0.0);
  float l = uSoft > 0.5 ? smoothstep(-0.25, 1.0, dot(n, uSun)) : min(1.0, floor(d * 4.0 + 0.35 + 0.6 * dith()) / 4.0);
  l *= sh;
  float sky = 0.6 + 0.4 * n.y;
  vec3 fill = uAmb * uFill * 0.4 * max(0.0, dot(n, normalize(vec3(-uSun.x, 0.35, -uSun.z))));   // sky bounce from the far side
  return c * (uAmb * sky * (0.7 + 0.3 * ao) + uSunCol * l + fill);
}
// sun (or moon) shadow from the shadow map: one hard sample (pixel light) or a soft 3x3 filter
// shadows of clouds drifting over the land (the richer looks)
float cloudAt(vec3 wp){
  if (uCloud < 0.5) return 1.0;
  vec2 q = wp.xz * 0.011 + uWind * uTime * 0.006;
  float v = vnoise(q) * 0.65 + vnoise(q * 2.3 + 5.0) * 0.35;
  return 1.0 - 0.55 * smoothstep(0.52, 0.6, v);
}
float shadowAt0(vec3 wp, vec3 n);
float shadowAt(vec3 wp, vec3 n){ return shadowAt0(wp, n) * cloudAt(wp); }
// one sample, for the many small things (grass blades, petals, motes): cheap, and crisp like pixel light
float shadowFast(vec3 wp){
  if (uShadowOn < 0.5) return 1.0;
  vec3 qn = (uShadowMatN * vec4(wp, 1.0)).xyz;
  if (qn.x > 0.0 && qn.x < 1.0 && qn.y > 0.0 && qn.y < 1.0 && qn.z < 1.0 && uLightQ < 2.5) return step(qn.z - 0.0001, texture2D(uShadowN, qn.xy).r) * cloudAt(wp);
  vec3 q = (uShadowMat * vec4(wp, 1.0)).xyz;
  if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0 || q.z > 1.0) return cloudAt(wp);
  return step(q.z - 0.0003, texture2D(uShadow, q.xy).r) * cloudAt(wp);
}
// Contact-hardening shadows, as a ray tracer gives them: a few taps find how far above the blockers are, and the
// penumbra widens with that distance (the sun is a disc, uSunSize its apparent width, a little more than the real one).
// Light through gaps in a crown lands as soft round flecks; a trunk's shadow is sharp at its foot.
// Pixel light keeps three steps of shade, dithered where they meet.
const vec2 PD[8] = vec2[8](vec2(-0.613, 0.617), vec2(0.170, -0.040), vec2(-0.299, -0.791), vec2(0.645, 0.493), vec2(-0.651, -0.120), vec2(0.421, -0.668), vec2(-0.082, 0.935), vec2(0.896, -0.096));
float pcss(sampler2D sm, vec3 q, float E){
  float texW = 2.0 * E * uShadowTexel, b = (0.01 + texW * 1.5) / uShadowRange;
  if (uLightQ > 1.5) return step(q.z - b, texture2D(sm, q.xy).r);          // the lightest setting: one sample
  float m2uv = 0.5 / E, rs = max(3.0 * uShadowTexel, 0.07 * m2uv), bs = 0.0, bn = 0.0;
  for (int i = 0; i < 6; i++) { float d = texture2D(sm, q.xy + PD[i] * rs).r; if (d < q.z - b) { bs += d; bn += 1.0; } }
  if (bn < 0.5) return 1.0;
  float dz = max(0.0, q.z - bs / bn) * uShadowRange;                     // how far below its blockers this point is
  float pr = clamp(dz * uSunSize * m2uv, 0.7 * uShadowTexel, rs), a = dith() * 6.2832, ca = cos(a), sa = sin(a), s = 0.0;
  for (int i = 0; i < 8; i++) { vec2 o = PD[i]; s += step(q.z - b, texture2D(sm, q.xy + vec2(ca * o.x - sa * o.y, sa * o.x + ca * o.y) * pr).r); }
  s *= 0.125;
  if (uSoft < 0.5) s = clamp(floor(s * 3.0 + dith() * 0.999) / 3.0, 0.0, 1.0);
  return s;
}
// two maps: a fine one round the look point (flecks of light under a crown, sharp contact shadows) and a wide one
float shadowAt0(vec3 wp, vec3 n){
  if (uShadowOn < 0.5) return 1.0;
  vec3 qn = (uShadowMatN * vec4(wp + n * (2.0 * uShadowEN * uShadowTexel * 1.5), 1.0)).xyz;
  float en = min(min(qn.x, 1.0 - qn.x), min(qn.y, 1.0 - qn.y));
  if (en > 0.0 && qn.z < 1.0 && en > 0.05 * dith() && uLightQ < 2.5) return pcss(uShadowN, qn, uShadowEN);
  vec3 q = (uShadowMat * vec4(wp + n * (2.0 * uShadowE * uShadowTexel * 1.5), 1.0)).xyz;
  if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0 || q.z > 1.0) return 1.0;
  float edge = smoothstep(0.0, 0.1, min(min(q.x, 1.0 - q.x), min(q.y, 1.0 - q.y)));
  return mix(1.0, pcss(uShadow, q, uShadowE), edge);
}
// the night grow light: a warm pool round the sapling, in dithered rings with pixel light
vec3 lampAt(vec3 wp, vec3 n, vec2 fc){
  if (uLampCol.r + uLampCol.g + uLampCol.b < 0.001) return vec3(0.0);
  vec3 d = uLampPos - wp; float r = length(d);
  float k = max(dot(n, d / r), 0.0) * 0.75 + 0.25;
  float att = smoothstep(5.0, 0.0, r) / (1.0 + r * r * 0.3);
  if (uSoft < 0.5) att = floor(att * 6.0 + bayer(fc)) / 6.0;
  return uLampCol * att * k;
}
vec3 fogit(vec3 c, float dist){ float f = 1.0 - exp(-dist * uFog); return mix(c, uFogCol, clamp(f, 0.0, 1.0)); }
`,Sn=2048,we=.5,Ss=16;function qv(i){let t=i.tiles(),e=1e9,n=1e9,s=-1e9,r=-1e9;for(let S of t)e=Math.min(e,S.gx),n=Math.min(n,S.gz),s=Math.max(s,S.gx),r=Math.max(r,S.gz);let a=e*32-Ss,o=n*32-Ss,l=Math.round(((s-e+1)*32+2*Ss)/we)+1,h=Math.round(((r-n+1)*32+2*Ss)/we)+1,c=i.sample(a,o,l,h,we),u=l*h,d=new Float32Array(u),f=new Float32Array(u),g=new Int8Array(u),v=new Float32Array(u),m=new Map(t.map(S=>[S.i,S.templ]));for(let S=0;S<h;S++)for(let T=0;T<l;T++){let R=S*l+T,b=i.tileAt(a+T*we,o+S*we);g[R]=b>=0?m.get(b):-1}let p=new Int32Array(u);for(let S=0;S<u;S++)v[S]=g[S]>=0?0:1e9,p[S]=S;let x=we,_=we*1.414,y=(S,T,R)=>{v[T]+R<v[S]&&(v[S]=v[T]+R,p[S]=p[T])};for(let S=0;S<h;S++)for(let T=0;T<l;T++){let R=S*l+T;T>0&&y(R,R-1,x),S>0&&(y(R,R-l,x),T>0&&y(R,R-l-1,_),T<l-1&&y(R,R-l+1,_))}for(let S=h-1;S>=0;S--)for(let T=l-1;T>=0;T--){let R=S*l+T;T<l-1&&y(R,R+1,x),S<h-1&&(y(R,R+l,x),T<l-1&&y(R,R+l+1,_),T>0&&y(R,R+l-1,_))}let P=1e9;for(let S=0;S<u;S++)g[S]>=0&&(P=Math.min(P,c[S*5]));for(let S=0;S<u;S++){let T=c[S*5],R=c[S*5+2];if(g[S]<0){let M=p[S],C=Zl(0,Ss*.8,v[S]),I=S%l,F=S/l|0,k=Math.sin(I*.9)*Math.sin(F*.7)+.5*Math.sin(I*2.3+F*1.7);T=Math.max(c[M*5],P)*(1-C)+(P-7)*C+k*.5*C*(1-C)*4,R=Math.max(1,c[M*5+2]),c[S*5]=T,c[S*5+2]=R,c[S*5+1]=c[M*5+1],c[S*5+3]=Math.max(1,c[M*5+3]),c[S*5+4]=Math.max(c[M*5+4],C*.8)}f[S]=T;let b=T;R<0?b-=Math.min(2.4,.12+.62*-R):R<.3&&(b-=.08*(1-R/.3)),d[S]=b}return{tiles:t,x0:a,z0:o,NX:l,NZ:h,S:c,H:d,surf:f,templ:g,dOut:v,minTileH:P}}function Yv(i,t,e,n){let{NX:s,NZ:r}=i,a=t[n*s+Math.max(0,e-1)],o=t[n*s+Math.min(s-1,e+1)],l=t[Math.max(0,n-1)*s+e],h=t[Math.min(r-1,n+1)*s+e];return new D(a-o,4*we,l-h).normalize()}function Kv(i,t){let{NX:e,NZ:n,x0:s,z0:r,S:a,H:o,templ:l,dOut:h}=i,c=e*n,u=new Float32Array(c*3),d=new Float32Array(c*3),f=new Float32Array(c*4),g=new Float32Array(c*3);for(let x=0;x<n;x++)for(let _=0;_<e;_++){let y=x*e+_;u.set([s+_*we,o[y],r+x*we],y*3);let P=Yv(i,o,_,x);d.set([P.x,P.y,P.z],y*3),f.set([a[y*5+1],a[y*5+2],a[y*5+3],a[y*5+4]],y*4),g.set([l[y],h[y],a[y*5]],y*3)}let v=[];for(let x=0;x<n-1;x++)for(let _=0;_<e-1;_++){let y=x*e+_;Math.min(h[y],h[y+1],h[y+e],h[y+e+1])>Ss-.5||v.push(y,y+e,y+1,y+1,y+e,y+e+1)}let m=new Se;m.setAttribute("position",new xe(u,3)),m.setAttribute("normal",new xe(d,3)),m.setAttribute("aGround",new xe(f,4)),m.setAttribute("aExt",new xe(g,3)),m.setIndex(v);let p=new te({uniforms:t,vertexShader:`
      attribute vec4 aGround; attribute vec3 aExt;
      varying vec4 vG; varying vec3 vE; varying vec3 vN; varying vec3 vW; varying float vD;
      void main(){ vG = aGround; vE = aExt; vN = normal; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
        vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:rn+`
      varying vec4 vG; varying vec3 vE; varying vec3 vN; varying vec3 vW; varying float vD;
      vec3 hexc(float h){ return vec3(floor(h / 65536.0), mod(floor(h / 256.0), 256.0), mod(h, 256.0)) / 255.0; }
      vec3 slab(vec2 w, float n){   // stone slabs in rows turned 30 degrees
        float ru = (w.x * 0.866 + w.y * 0.5) * 2.4, rv = (-w.x * 0.5 + w.y * 0.866) * 2.4;
        float iv = floor(rv), fv = fract(rv), ru2 = ru + mod(iv, 2.0) * 0.5, fu = fract(ru2);
        if (fu < 0.12 || fv < 0.14) return hexc(5987925.0);
        return mix(hexc(9408136.0), hexc(12368302.0), clamp(h21(vec2(floor(ru2), iv)) * 0.8 + n * 0.3 + 0.1, 0.0, 1.0));
      }
      void main(){
        if (vW.y < uClipY) discard;
        if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
        float ptch = vG.x, sw = vG.y, sp = vG.z, soil = vG.w, tmpl = vE.x, dout = vE.y, h = vE.z;
        vec2 w = vW.xz;
        // detail fades out where a screen pixel covers more ground than the detail is big (no shimmer far off)
        float fw = length(fwidth(w)) + 1e-4;
        float k1 = 1.0 - smoothstep(0.03, 0.12, fw), k2 = 1.0 - smoothstep(0.012, 0.05, fw);
        float n = (vnoise(w * 9.0) - 0.5) * (0.4 + 0.6 * k1) + (vnoise(w * 23.0) - 0.5) * 0.5 * k2 * (1.0 - 0.6 * min(uPix, 1.0));   // fine grain
        float n2 = vnoise(w * 1.3) - 0.5 + (vnoise(w * 4.1) - 0.5) * 0.4;                            // mottling
        vec3 N = normalize(vN);
        // relief: small bumps and clods light and shade the ground (no geometry)
        vec2 e = vec2(0.09, 0.0);
        float b0 = vnoise(w * 3.1) + 0.35 * k1 * vnoise(w * 11.0), bx = vnoise((w + e.xy) * 3.1) + 0.35 * k1 * vnoise((w + e.xy) * 11.0), bz = vnoise((w + e.yx) * 3.1) + 0.35 * k1 * vnoise((w + e.yx) * 11.0);
        N = normalize(N + vec3(b0 - bx, 0.0, b0 - bz) * 0.5);
        float slope = 1.0 - N.y;
        vec3 g1 = hexc(4161333.0), g2 = hexc(7908934.0), dry = hexc(11120732.0), alp = hexc(7309898.0);
        vec3 a = mix(g1, g2, clamp(ptch + n2 * 0.4, 0.0, 1.0));
        a = mix(a, dry, clamp((h - 4.0) * 0.18, 0.0, 1.0) * 0.5);
        a = mix(a, alp, clamp((h - 8.0) * 0.3, 0.0, 1.0) * 0.6);
        // grass blades: darker and lighter flecks, brighter where a gust bends them
        float ang = vnoise(w * 0.25) * 6.28, ca = cos(ang), sa = sin(ang);
        vec2 r = vec2(ca * w.x + sa * w.y, -sa * w.x + ca * w.y);
        float streak = vnoise(vec2(r.x * 34.0, r.y * 7.0)), streak2 = vnoise(vec2(r.x * 61.0, r.y * 13.0) + 7.0);
        float cl = 1.0 - 0.55 * uClean;                                  // the clean look: broad light and shade, little speckle
        float bl = mix(0.5, streak * 0.65 + streak2 * 0.35, k1 * cl) + n * 0.3 * cl;
        a *= 0.84 + 0.32 * bl;
        a = mix(a, a * vec3(1.12, 1.1, 0.78), smoothstep(0.62, 0.85, streak2) * k2 * 0.6 * cl);   // sunlit blade tips
        a *= 1.0 - 0.18 * smoothstep(0.35, 0.1, streak) * k1 * cl;                               // the dark between blades
        float gst = gust(w);
        a += vec3(0.05, 0.07, 0.02) * gst * (0.5 + bl) * step(soil, 0.2);
        if (tmpl == 7.0 && soil < 0.0) soil = 0.0;                // round a marsh: wet grass, not sand
        // dirt between grass and rock, then gravel, then rock strata with ledges
        float dirtK = smoothstep(0.05, 0.35, soil + slope * 0.6 + n2 * 0.25);
        a = mix(a, mix(hexc(7034436.0), hexc(9205338.0), bl), dirtK * 0.55);
        float gravel = smoothstep(0.2, 0.5, soil + n2 * 0.3);
        if (gravel > 0.0) { vec2 gc = w * 7.0, gi = floor(gc), gf = fract(gc) - 0.5 - (vec2(h21(gi), h21(gi + 5.0)) - 0.5) * 0.4;
          float peb = dot(gf, gf); if (h21(gi + 3.0) < gravel * 0.8 && peb < 0.16) a = mix(hexc(8027246.0), hexc(11120796.0), h21(gi) * 0.7 + 0.3 * (0.16 - peb) / 0.16); }
        if (soil > 0.35) {
          // on a cliff the ground's own xz barely changes: texture the face by (along the face, height) instead
          vec3 N0 = normalize(vN);
          vec2 rw = vec2(abs(N0.x) > abs(N0.z) ? vW.z : vW.x, vW.y);
          float rf = length(fwidth(rw)) + 1e-4, r1k = 1.0 - smoothstep(0.03, 0.1, rf), r2k = 1.0 - smoothstep(0.012, 0.04, rf);
          float band = h * 1.35 + ptch * 1.6 + (vnoise(rw * vec2(0.7, 0.2)) - 0.5) * 0.5; band = fract(band);
          vec3 r0 = band < 0.5 ? hexc(7301986.0) : hexc(6252144.0), r1 = band < 0.5 ? hexc(11774876.0) : hexc(10397358.0);
          float grain = vnoise(rw * vec2(3.0, 5.0) + band * 7.0) * 0.6 + (vnoise(rw * 13.0) - 0.5) * 0.5 * r2k * (1.0 - 0.6 * uClean);
          vec3 rock = mix(r0, r1, clamp(grain * 0.9 + n * 0.25 + 0.1, 0.0, 1.0));
          float joint = abs(vnoise(vec2(rw.x * 2.2 + band * 5.0, rw.y * 0.5)) - 0.5);      // upright joints in the stone
          rock *= 1.0 - 0.35 * smoothstep(0.035, 0.0, joint) * r1k;
          if (band > 0.47 && band < 0.5) rock *= 0.62;                // ledges between layers: a dark seam, a lit lip above
          else if (band >= 0.5 && band < 0.53) rock *= 1.12;
          a = mix(a, rock, smoothstep(0.35, 0.75, soil));
        }
        if (soil < 0.0) a = mix(a, mix(hexc(13500300.0), hexc(15129780.0), n + 0.5), clamp(-soil * 1.6, 0.0, 1.0));   // sand
        // snow above the snow line, steep rock stays bare
        float sn = smoothstep(14.1, 15.0, h + vnoise(w * 1.7) * 0.9 + ptch * 0.8 - 0.8) * (1.0 - smoothstep(0.55, 0.9, soil));
        a = mix(a, mix(hexc(14673646.0), hexc(16514303.0), clamp(ptch + n, 0.0, 1.0)), sn);
        // banks and paths
        if (sw < 0.18 && sw > -0.05) a = soil < -0.3 ? mix(hexc(11049584.0), hexc(12760202.0), n + 0.5) : mix(hexc(5918262.0), hexc(9077862.0), clamp(n * 1.6 + 0.5, 0.0, 1.0));
        if (sp < 0.22 + n * 0.07 && sw > 0.0) a = (tmpl == 0.0 || tmpl == 3.0 || tmpl == 4.0 || tmpl == 6.0) ? slab(w, n) : mix(hexc(9664335.0), hexc(11966060.0), clamp(ptch * 0.6 + n + 0.3, 0.0, 1.0));
        else if (sp < 0.33 && sw > 0.0) a = mix(a, hexc(9407058.0), 0.45);
        // the freshly dug spot of the new tree
        float pd = length(w - uPlant.xy) / uPlant.z;
        if (pd < 1.0 + n * 0.25) a = mix(hexc(6244410.0), hexc(8019534.0), clamp(n + 0.5 - pd * 0.4, 0.0, 1.0));
        // under water: wet, darker bed with pebbles
        float caust = 0.0;
        if (sw < 0.0) {
          vec3 silt = mix(hexc(5922888.0), hexc(8291178.0), vnoise(w * 2.3) * 0.6 + n * 0.5 + 0.2);
          vec2 pc = w * 4.5, pi = floor(pc), pf = fract(pc) - 0.5 - (vec2(h21(pi + 1.7), h21(pi + 9.1)) - 0.5) * 0.5;
          float pr = 0.22 + 0.2 * h21(pi + 4.4), pd2 = length(pf * vec2(1.0, 1.0 + 0.5 * h21(pi)));
          if (h21(pi + 2.2) > 0.6 && pd2 < pr) {                                  // smooth stones of the bed, lit from above
            vec3 st = mix(hexc(6316128.0), hexc(11447192.0), h21(pi + 6.6));
            st = mix(st, st * vec3(0.8, 0.92, 0.7), step(0.7, h21(pi + 8.8)));    // some mossy
            silt = st * (1.08 - 0.45 * smoothstep(pr * 0.3, pr, pd2 + pf.y * 0.4));
          }
          a = mix(a, silt, 0.75) * 0.88;
          // caustics: the ripples focus the sun into a moving net of light on the bed
          float c1 = abs(vnoise(w * 4.3 + vec2(uTime * 0.31, uTime * 0.12)) - 0.5), c2 = abs(vnoise(w * 5.7 - vec2(uTime * 0.17, -uTime * 0.27) + 3.7) - 0.5);
          caust = smoothstep(0.05, 0.0, c1 * c2 * 6.0 + 0.04 * (1.0 - k2)) * smoothstep(0.0, -0.3, sw) * k1;
          if (uSoft < 0.5) caust = step(0.35 + 0.5 * dith(), caust);
        }
        // background land round the tiles: duller, then cloud
        if (tmpl < 0.0) a = mix(a, mix(hexc(5991248.0), hexc(7635039.0), ptch), 0.55);
        float shd = shadowAt(vW, normalize(vN));
        vec3 c = shade(a, N, 1.0, shd) + a * lampAt(vW, N, gl_FragCoord.xy);
        c += uSunCol * caust * 0.2 * shd * (1.0 - uNight);
        float cloud = smoothstep(1.0, 9.0, dout + (vnoise(w * 0.35 + uTime * 0.02) - 0.5) * 6.0);
        c = mix(c, uFogCol * 1.03, cloud);
        gl_FragColor = vec4(fogit(c, vD), 1.0);
      }`});return new jt(m,p)}function $v(i,t){let{NX:e,NZ:n,x0:s,z0:r,S:a,H:o,surf:l}=i,h=e*n,c=new Float32Array(h*3),u=new Float32Array(h*4);for(let m=0;m<n;m++)for(let p=0;p<e;p++){let x=m*e+p,_=a[x*5+2],y=_<0?l[x]:l[x]-.06,P=F=>a[F*5+2]<.02?l[F]:l[x],S=P(m*e+Math.max(0,p-1)),T=P(m*e+Math.min(e-1,p+1)),R=P(Math.max(0,m-1)*e+p),b=P(Math.min(n-1,m+1)*e+p),M=S-T,C=R-b,I=Math.hypot(M,C);c.set([s+p*we,y,r+m*we],x*3),u.set([Math.max(0,l[x]-o[x]),_,I>.001?M/I*Math.min(1,I*3):0,I>.001?C/I*Math.min(1,I*3):0],x*4)}let d=[];for(let m=0;m<n-1;m++)for(let p=0;p<e-1;p++){let x=m*e+p;Math.min(a[x*5+2],a[(x+1)*5+2],a[(x+e)*5+2],a[(x+e+1)*5+2])>=0||d.push(x,x+e,x+1,x+1,x+e,x+e+1)}let f=new Se;f.setAttribute("position",new xe(c,3)),f.setAttribute("aW",new xe(u,4)),f.setIndex(d);let g=new te({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 aW; uniform mat4 uReflMat;
      varying vec4 vA; varying vec3 vW; varying float vD; varying vec4 vR;
      void main(){ vA = aW; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vR = uReflMat * w;
        vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:rn+`
      uniform sampler2D uRefl; uniform vec3 uSkyTop; uniform vec3 uSkyHor; uniform float uReflOn;
      varying vec4 vA; varying vec3 vW; varying float vD; varying vec4 vR;
      void main(){
        float depth = vA.x, sw = vA.y; vec2 flow = vA.zw;
        if (sw >= 0.02) discard;
        vec2 p = floor(vW.xz * 4.0) / 4.0;                           // ripples on a pixel grid
        vec2 fp = p - flow * uTime * 1.2;                              // streams carry their ripples downhill
        float g = gust(vW.xz);
        float r1 = vnoise(fp * 1.7 + vec2(uTime * 0.25, 0.0)) - 0.5, r2 = vnoise(fp * 3.3 - vec2(0.0, uTime * 0.3)) - 0.5;
        float amp = 0.05 + 0.25 * g + 0.25 * length(flow);
        vec3 n = normalize(vec3(r1 * amp, 1.0, r2 * amp));
        vec3 V = normalize(cameraPosition - vW);
        float fres = 0.04 + 0.96 * pow(1.0 - max(dot(n, V), 0.0), 5.0);
        // clear water: the bed shows through, tinted by depth
        float dd = clamp(depth / 2.2, 0.0, 1.0);
        vec3 tint = mix(vec3(0.62, 0.86, 0.80), vec3(0.10, 0.34, 0.46), dd);
        float a = mix(0.18, 0.88, smoothstep(0.0, 2.0, depth));
        // what the water mirrors: the scene (planar reflection), or the sky
        vec2 ruv = vR.xy / vR.w + n.xz * 0.04;
        vec3 sky = mix(uSkyHor, uSkyTop, clamp(reflect(-V, n).y * 1.5, 0.0, 1.0));
        vec3 refl = uReflOn > 0.5 ? texture2D(uRefl, ruv).rgb : sky;
        vec3 c = mix(tint * shade(vec3(1.0), vec3(0,1,0), 1.0, 0.45 + 0.55 * shadowAt(vW, vec3(0,1,0))) + tint * lampAt(vW, vec3(0,1,0), gl_FragCoord.xy), refl, clamp(fres * 0.9 + 0.12, 0.0, 1.0));
        a = max(a, fres * 0.9);
        // sun glints where the surface is ruffled
        float spec = pow(max(dot(reflect(-uSun, n), V), 0.0), 140.0);
        if (spec > 0.5 && h21(p * 7.0 + floor(uTime * 4.0)) > 0.55) { c = uSunCol * 1.25 + 0.2 * (1.0 - uNight); a = 1.0; }
        // light edge at the shore, foam in rapids
        float edge = smoothstep(-0.18, 0.0, sw);
        c = mix(c, vec3(0.86, 0.95, 0.94) * (uAmb * 1.2 + uSunCol), edge * 0.6); a = max(a, edge * 0.5);
        float fo = vnoise(fp * 2.6) * 0.6 + vnoise(fp * 6.1 + 4.0) * 0.4;
        if (length(flow) > 0.45 && fo > 0.7 - 0.2 * min(1.0, length(flow) - 0.45) + 0.06 * (dith() - 0.5)) { c = vec3(0.93, 0.97, 0.98) * (uAmb * 1.1 + uSunCol * 0.9); a = 0.95; }
        gl_FragColor = vec4(fogit(c, vD), a);
      }`}),v=new jt(f,g);return v.renderOrder=2,v}function Zv(i,t){let e=new Ni(4e3,4e3,1,1);e.rotateX(-Math.PI/2);let n=new te({uniforms:t,transparent:!1,vertexShader:"varying vec3 vW; varying float vD; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }",fragmentShader:rn+`varying vec3 vW; varying float vD;
      void main(){
        if (vW.y < uClipY) discard;
        vec2 p = vW.xz * 0.04 + vec2(uTime * 0.01, uTime * 0.004);
        float c = vnoise(p) * 0.6 + vnoise(p * 2.7) * 0.3 + vnoise(p * 6.1) * 0.1;
        vec3 col = mix(uFogCol * 0.86, uFogCol * 1.06, smoothstep(0.35, 0.75, c));
        col = mix(col, uSunCol * 0.5 + uFogCol * 0.6, smoothstep(0.7, 0.9, c) * 0.4);
        gl_FragColor = vec4(fogit(col, vD * 0.6), 1.0);
      }`}),s=new jt(e,n);return s.position.set(i.x0+i.NX*we/2,i.minTileH-1.4,i.z0+i.NZ*we/2),s.renderOrder=0,s}function Jv(i){let t=new qs(900,32,16),e=new te({uniforms:i,side:He,depthWrite:!1,vertexShader:"varying vec3 vP; void main(){ vP = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`
      uniform vec3 uSkyTop; uniform vec3 uSkyHor; uniform vec3 uSunDir; uniform vec3 uMoonDir; uniform vec3 uSunCol; uniform float uTime; uniform float uNight; uniform float uDepthPass; varying vec3 vP;
      float h21(vec2 p){ return fract(sin(dot(p, vec2(127.1, 311.7))) * 43758.5453); }
      float vn(vec2 p){ vec2 i = floor(p), f = fract(p); f = f*f*(3.0-2.0*f); return mix(mix(h21(i), h21(i+vec2(1,0)), f.x), mix(h21(i+vec2(0,1)), h21(i+vec2(1,1)), f.x), f.y); }
      void main(){ if (uDepthPass > 0.5) discard;
        vec3 d = normalize(vP);
        float t = clamp(d.y * 2.0, 0.0, 1.0);
        vec3 c = mix(uSkyHor, uSkyTop, sqrt(t));
        // the glow round the sun, warmer near the horizon
        float s = max(dot(d, uSunDir), 0.0);
        vec3 glow = mix(vec3(1.0, 0.55, 0.3), vec3(1.0, 0.9, 0.75), clamp(uSunDir.y * 4.0, 0.0, 1.0));
        c += glow * (pow(s, 8.0) * 0.18 + pow(s, 60.0) * 0.25) * smoothstep(-0.25, 0.05, uSunDir.y);
        if (s > 0.9992 && uSunDir.y > -0.02) c = mix(glow, vec3(1.0, 0.98, 0.92), clamp(uSunDir.y * 8.0, 0.0, 1.0));
        // stars: fixed points on a grid of directions, twinkling
        if (uNight > 0.01 && d.y > 0.0) {
          vec2 q = vec2(atan(d.z, d.x) * 120.0, asin(d.y) * 120.0); vec2 qi = floor(q);
          float st = h21(qi), tw = 0.6 + 0.4 * sin(uTime * (1.0 + st * 3.0) + st * 40.0);
          if (st > 0.985) c += vec3(0.8, 0.85, 1.0) * (st - 0.985) * 66.0 * tw * uNight * smoothstep(0.0, 0.25, d.y) * 0.55;
        }
        // the moon, lit on the side facing the sun (its phase)
        float r = 0.045; vec3 dm = d - uMoonDir; float l2 = dot(dm, dm);
        if (l2 < r * r * 6.0) c += vec3(0.55, 0.62, 0.8) * (1.0 - sqrt(l2) / (r * 2.45)) * 0.35 * uNight;
        if (l2 < r * r) {
          vec3 nrm = normalize(dm / r + uMoonDir * sqrt(max(0.0, 1.0 - l2 / (r * r))));
          float lit = smoothstep(-0.05, 0.08, dot(nrm, uSunDir));
          float mare = vn(dm.xz / r * 2.2 + 3.0) * 0.25;
          vec3 mc = mix(vec3(0.10, 0.12, 0.2), vec3(0.95, 0.94, 0.86) * (1.0 - mare), lit);
          c = mix(c, mc, smoothstep(0.0, 0.08, d.y + 0.02) * max(uNight, 0.25));
        }
        // clouds, lit by the sky (dark at night, rosy at dusk)
        vec2 q = d.xz / max(d.y + 0.08, 0.05) * 1.4 + vec2(uTime * 0.008, 0.0);
        float cl = vn(q) * 0.65 + vn(q * 2.3) * 0.35;
        cl = smoothstep(0.55, 0.75, cl) * smoothstep(0.0, 0.2, d.y);
        vec3 cc = mix(uSkyHor * 1.05 + uSunCol * 0.35, vec3(0.97) * (1.0 - uNight * 0.9), 0.5 + 0.5 * clamp(uSunDir.y * 3.0, 0.0, 1.0) - uNight * 0.5);
        c = mix(c, cc, cl * 0.8);
        gl_FragColor = vec4(c, 1.0); }`}),n=new jt(t,e);return n.frustumCulled=!1,n.renderOrder=-1,n}var da=38*Math.PI/180,ma=new D(0,Math.sin(da),Math.cos(da)),su=new D(0,.27,0).addScaledVector(ma,.05),Es=su.clone().addScaledVector(ma,.115);function jv(i){let t=new ii,e=new Bt(.13,.14,.15),n=new Bt(.46,.45,.42),s=new Bt(1,.86,.62),r=(v,m,p)=>new ie().makeTranslation(v,m,p).multiply(new ie().makeRotationX(Math.PI/2-da)),a=su,o=Es,h=[[new ci(.018,.012,.3,6),e,$l(0,.1,0),0],[new qs(.035,8,6),n,$l(0,.255,0),0],[new ci(.068,.058,.22,16),e,r(a.x,a.y,a.z),0],[new ci(.074,.074,.025,16),n,r(o.x,o.y,o.z).multiply($l(0,-.012,0)),0],[new ci(.058,.058,.006,16),s,r(o.x,o.y,o.z),1]].map(([v,m,p,x])=>{let _=v.toNonIndexed();_.applyMatrix4(p),_.computeVertexNormals();let y=_.attributes.position.count,P=new Float32Array(y*3),S=new Float32Array(y);for(let T=0;T<y;T++)P.set([m.r,m.g,m.b],T*3),S[T]=x;return _.setAttribute("color",new xe(P,3)),_.setAttribute("glow",new xe(S,1)),_}),c=Qv(h),u=new jt(c,new te({uniforms:i,vertexShader:`attribute vec3 color; attribute float glow; varying vec3 vC; varying vec3 vN; varying float vG; varying vec3 vW; varying float vD;
      void main(){ vC = color; vG = glow; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:rn+`uniform float uLampOn; varying vec3 vC; varying vec3 vN; varying float vG; varying vec3 vW; varying float vD;
      void main(){ if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
        vec3 N = normalize(vN), c = shade(vC, N, 1.0, 1.0);
        c += vC * 0.6 * uLampCol * max(N.z, 0.0) * 0.3;                    // the lamp's own spill on its pole
        if (vG > 0.5) c = mix(vC * 0.35, vec3(1.0, 0.95, 0.82), uLampOn);   // the glowing face
        gl_FragColor = vec4(fogit(c, vD), 1.0); }`}));t.add(u);let d=new jt(new Ni(1.6,1.6),new te({uniforms:i,transparent:!0,depthWrite:!1,blending:Hs,vertexShader:"varying vec2 vU; void main(){ vU = uv * 2.0 - 1.0; vec4 c = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); c.xy += position.xy; gl_Position = projectionMatrix * c; }",fragmentShader:`uniform vec3 uLampCol; uniform float uDepthPass; uniform float uSoft; varying vec2 vU;
      float bayer(vec2 p){ vec2 q = mod(floor(p), 4.0); int i = int(q.x) + int(q.y) * 4; int m[16] = int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5); return (float(m[i]) + 0.5) / 16.0; }
      void main(){ if (uDepthPass > 0.5) discard; float r = length(vU); float a = pow(max(0.0, 1.0 - r), 2.2) * 0.55;
        if (uSoft < 0.5) a = floor(a * 5.0 + bayer(gl_FragCoord.xy)) / 5.0;
        gl_FragColor = vec4(uLampCol * a * 0.6, 1.0); }`}));d.position.copy(Es).addScaledVector(ma,.03),d.scale.setScalar(.45),d.renderOrder=5,t.add(d);let f=new ci(.55,.05,1.6,24,1,!0);f.translate(0,.8,0),f.applyMatrix4(new ie().makeTranslation(Es.x,Es.y,Es.z).multiply(new ie().makeRotationX(Math.PI/2-da)));let g=new jt(f,new te({uniforms:i,transparent:!0,depthWrite:!1,blending:Hs,side:_e,vertexShader:"varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vN = normalize(normalMatrix * normal); vec4 v = modelViewMatrix * vec4(position, 1.0); vV = normalize(-v.xyz); gl_Position = projectionMatrix * v; }",fragmentShader:`uniform vec3 uLampCol; uniform float uDepthPass; varying float vY; varying vec3 vN; varying vec3 vV;
      void main(){ if (uDepthPass > 0.5) discard; float rim = pow(abs(dot(normalize(vN), vV)), 2.0);
        float a = rim * pow(1.0 - vY, 1.3) * 0.11; gl_FragColor = vec4(uLampCol * a, 1.0); }`}));return g.renderOrder=4,t.add(g),t.visible=!1,t}function Qv(i){let t=i.reduce((n,s)=>n+s.attributes.position.count,0),e=new Se;for(let n of Object.keys(i[0].attributes)){let s=i[0].attributes[n].itemSize,r=new Float32Array(t*s),a=0;for(let o of i)r.set(o.attributes[n].array,a),a+=o.attributes[n].array.length;e.setAttribute(n,new xe(r,s))}return e}function tx(i,t,e,n,s,r){let a=i.index?i.toNonIndexed():i;s&&a.applyMatrix4(s),a.computeVertexNormals();let o=a.attributes.position.count,l=new Float32Array(o*3),h=new Float32Array(o);for(let c=0;c<o;c++){let u=r?r(a,c):t;l.set([u.r,u.g,u.b],c*3);let d=a.attributes.position.getY(c);h[c]=n==null?0:Math.max(0,(d-e)/(n-e))}return a.setAttribute("color",new xe(l,3)),a.setAttribute("sway",new xe(h,1)),a}var $l=(i,t,e,n=1,s=1,r=1)=>new ie().compose(new D(i,t,e),new bn,new D(n,s,r)),sy=new Bt(.36,.26,.19);function ex(i,t){let e=new jr(1,2),n=Qs(i),s=e.attributes.position,r=.85+n()*.5,a=.8+n()*.45,o=.5+n()*.3,l=.35+n()*.3,h=.2+n()*.35,c=[n()*9,n()*9,n()*9],u=new D,d=(x,_,y)=>Math.sin(x*2.1+c[0])*Math.sin(_*2.3+c[1])*Math.sin(y*1.9+c[2])*.6+Math.sin(x*4.7+c[1])*Math.sin(y*5.1+c[2])*.25;for(let x=0;x<s.count;x++){u.fromBufferAttribute(s,x);let _=1+.22*d(u.x,u.y,u.z),y=u.x*_*r,P=u.y*_*o,S=u.z*_*a;P>h*o+.2&&(P=h*o+.2+(P-h*o-.2)*l),P<-.1&&(P=-.1+(P+.1)*.25),s.setXYZ(x,y,P,S)}let f=.48+n()*.1,g=n()*.04,v=new Bt(.4,.52,.25),m=new Bt(.7,.69,.55);return tx(e,null,0,null,null,(x,_)=>{let y=x.attributes.position,P=Math.floor(_/3)*3,S=P/3,T=new D().fromBufferAttribute(y,P),R=new D().fromBufferAttribute(y,P+1),b=new D().fromBufferAttribute(y,P+2),M=R.clone().sub(T).cross(b.clone().sub(T)).normalize(),C=(T.y+R.y+b.y)/3,I=Xv(S,i,3),F=f*(.93+I*.12)+.08*Math.max(0,M.y)-.06*Math.max(0,-C*4),k=new Bt(F+g,F+g*.6,F-.01);return t&&M.y>.5&&I<.75?k.lerp(v,.55+.35*M.y):M.y>.2&&I>.88&&k.lerp(m,.6),k})}var nx=`
attribute vec3 color; attribute float sway;
attribute vec3 iPos; attribute float iScale; attribute float iRot; attribute vec3 iTint; attribute float iFade;
varying vec3 vC; varying vec3 vN; varying float vD; varying float vFade; varying float vAo; varying vec3 vW;
void main(){
  float c = cos(iRot), s = sin(iRot);
  vec3 p = position * iScale; p = vec3(c * p.x - s * p.z, p.y, s * p.x + c * p.z);
  vec3 nn = vec3(c * normal.x - s * normal.z, normal.y, s * normal.x + c * normal.z);
  float g = gust(iPos.xz);
  float w = pow(sway, 1.6) * iScale;
  float ph = iPos.x * 0.37 + iPos.z * 0.21;
  vec2 bend = uWind * (0.04 + 0.14 * g) * (0.7 + 0.3 * sin(uTime * 1.9 + ph));
  bend += vec2(sin(uTime * 3.7 + ph * 3.0 + position.y * 2.0), cos(uTime * 3.1 + ph * 2.0)) * 0.012 * (0.3 + g);
  p.xz += bend * w; p.y -= dot(bend, bend) * w * 0.5;
  vec4 wp = modelMatrix * vec4(iPos + p, 1.0); vW = wp.xyz;
  vC = color * iTint; vN = nn; vFade = iFade; vAo = clamp(position.y / 2.2, 0.0, 1.0);
  vec4 v = viewMatrix * wp; vD = -v.z; gl_Position = projectionMatrix * v;
}`,ix=`
varying vec3 vC; varying vec3 vN; varying float vD; varying float vFade; varying float vAo; varying vec3 vW;
void main(){
  if (vW.y < uClipY) discard;
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  if (vFade < 0.999 && bayer(gl_FragCoord.xy) > vFade) discard;   // see-through by pixel dither
  vec3 N = normalize(vN);
  vec3 c = shade(vC, N, vAo, shadowAt(vW, N)) + vC * lampAt(vW, N, gl_FragCoord.xy);
  gl_FragColor = vec4(fogit(c, vD), 1.0);
}`,Jl=class{constructor(t,e,n){let s=new De;for(let a of["position","normal","color","sway"])s.setAttribute(a,t.attributes[a]);this.cap=n,this.pos=new Float32Array(n*3),this.scale=new Float32Array(n),this.rot=new Float32Array(n),this.tint=new Float32Array(n*3),this.fade=new Float32Array(n).fill(1);let r=(a,o)=>{let l=new Le(a,o);return l.setUsage(ui),l};s.setAttribute("iPos",r(this.pos,3)),s.setAttribute("iScale",r(this.scale,1)),s.setAttribute("iRot",r(this.rot,1)),s.setAttribute("iTint",r(this.tint,3)),s.setAttribute("iFade",r(this.fade,1)),s.instanceCount=0,this.geo=s,this.n=0,this.mesh=new jt(s,new te({uniforms:e,vertexShader:rn+nx,fragmentShader:rn+ix})),this.mesh.frustumCulled=!1}add(t,e,n,s,r,a){if(this.n>=this.cap)return-1;let o=this.n++;return this.pos.set([t,e,n],o*3),this.scale[o]=s,this.rot[o]=r,this.tint.set(a,o*3),this.fade[o]=1,this.geo.instanceCount=this.n,this.dirty(),o}dirty(){for(let t of["iPos","iScale","iRot","iTint","iFade"])this.geo.attributes[t].needsUpdate=!0}},pa=class{constructor(t,e){this.canvas=t,this.core=e,this.renderer=new Zr({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=hi,this.scene=new li,this.camera=new ze(42,1,.1,2e3),this.reflCam=new ze(42,1,.1,2e3),this.reflRT=new Ue(64,64,{minFilter:Ve,magFilter:Ve}),this.post=new ia,this.style={post:!1},this.U={uTime:{value:0},uSun:{value:iu.clone()},uSunCol:{value:new Bt(1,.95,.85).multiplyScalar(.72)},uAmb:{value:new Bt(.5,.56,.66)},uFogCol:{value:new Bt(.8,.88,.95)},uFog:{value:.0038},uWind:{value:new Qt(.8,.6)},uClipY:{value:-1e9},uSoft:{value:0},uSkyTop:{value:new Bt(.27,.52,.88)},uSkyHor:{value:new Bt(.8,.88,.95)},uRefl:{value:this.reflRT.texture},uReflMat:{value:new ie},uReflOn:{value:1},uShadow:{value:null},uShadowMat:{value:new ie},uShadowOn:{value:1},uShadowTexel:{value:1/Sn},uDepthPass:{value:0},uLampPos:{value:new D},uPlant:{value:new D(1e6,1e6,.5)},uLampCol:{value:new Bt(0,0,0)},uLampOn:{value:0},uNight:{value:0},uShadowE:{value:22},uShadowRange:{value:499},uSunSize:{value:.014},uShadowN:{value:null},uShadowMatN:{value:new ie},uShadowEN:{value:6},uLightQ:{value:0},uPix:{value:0},uCloud:{value:0},uFill:{value:0},uClean:{value:0},uSunDir:{value:iu.clone()},uMoonDir:{value:new D(.3,.5,.8).normalize()}};let n=new Vn(Sn,Sn);n.type=cn,n.minFilter=n.magFilter=Ae,this.shadowRT=new Ue(Sn,Sn,{depthTexture:n,depthBuffer:!0}),this.U.uShadow.value=n;let s=new Vn(Sn,Sn);s.type=cn,s.minFilter=s.magFilter=Ae,this.shadowRTN=new Ue(Sn,Sn,{depthTexture:s,depthBuffer:!0}),this.U.uShadowN.value=s,this.sunCamN=new xs(-6,6,6,-6,1,500),this.post.share(this.U),this.blank=new Jr(new Uint8Array([255,255,255,255]),1,1),this.blank.needsUpdate=!0,this.sunCam=new xs(-50,50,50,-50,1,500),this.lamp=jv(this.U),this.lampK=0,this.lampWant=0,this.scene.add(Jv(this.U)),this.scene.add(this.lamp),this.plants=new ra(e,this.U,this.scene,rn),this.species=this.plants.species,this.flowers=new Js(e,this.U,this.scene,rn),this.grass=new aa(this.U,this.scene,rn),this.life=new ca(this,this.U,rn),this.hours=12,this.wplants=new ua(this,this.U,rn),this.parts=new fa(this,this.U,rn),this.rocks=[0,1,2,3,4,5].map(r=>{let a=new Jl(ex(r*7+3,r<3),this.U,1500);return this.scene.add(a.mesh),a}),this.cam={tx:0,tz:0,ty:0,yaw:.7,pitch:.5,dist:60},this.goal={...this.cam},this.occlude=!1,this.windA=Math.random()*6.28}setWorld(t=!1){if(this.land)for(let r of this.land.meshes)this.scene.remove(r),r.geometry.dispose();let e=performance.now(),n=qv(this.core);n.meshes=[Kv(n,this.U),$v(n,this.U),Zv(n,this.U)];for(let r of n.meshes)this.scene.add(r);this.land=n;for(let r of this.rocks)r.n=0,r.geo.instanceCount=0;this.scatterRocks(),this.flowers.n=0,this.scatterWildflowers(),this.life.reset(),this.wplants.build(),this.parts.at=null,this.buildMs=performance.now()-e;let s=n.tiles[0];s&&!t&&(Object.assign(this.goal,{tx:s.gx*32+16,tz:s.gz*32+16}),Object.assign(this.cam,{tx:s.gx*32+16,tz:s.gz*32+16}))}sampleGrid(t,e,n){let s=this.land;if(!s)return 0;let r=Math.min(s.NX-1.001,Math.max(0,(e-s.x0)/we)),a=Math.min(s.NZ-1.001,Math.max(0,(n-s.z0)/we)),o=Math.floor(r),l=Math.floor(a),h=r-o,c=a-l,u=s.NX,d=t[l*u+o],f=t[l*u+o+1],g=t[(l+1)*u+o],v=t[(l+1)*u+o+1];return(d+(f-d)*h)*(1-c)+(g+(v-g)*h)*c}groundY(t,e){return this.sampleGrid(this.land.H,t,e)}surfaceY(t,e){return this.sampleGrid(this.land.surf,t,e)}at(t,e){let n=this.land,s=Math.round((t-n.x0)/we),r=Math.round((e-n.z0)/we);if(s<0||r<0||s>=n.NX||r>=n.NZ)return null;let a=r*n.NX+s;return{patch:n.S[a*5+1],sw:n.S[a*5+2],sp:n.S[a*5+3],soil:n.S[a*5+4],templ:n.templ[a],dOut:n.dOut[a]}}slope(t,e){return Math.hypot(this.groundY(t+.6,e)-this.groundY(t-.6,e),this.groundY(t,e+.6)-this.groundY(t,e-.6))/(2*.6)}scatterRocks(){let t=this.land,e=Qs(911),n=[1.4,1,.5,.5,1.4,.35,1.8,.25];for(let s of t.tiles){let r=n[s.templ]??1;for(let a=0;a<2600;a++){let o=s.gx*32+e()*32,l=s.gz*32+e()*32,h=this.at(o,l);if(!h||h.templ<0||h.sw<-.3||h.sp<.5)continue;let c=this.slope(o,l);if(c>.9)continue;let u=Math.max(0,h.soil)+Math.max(0,c-.35),d=(u>.25?.008+u*.03:.0012)*r,f=h.sw>-.3&&h.sw<.35;if(f&&(d+=.035*r),e()>d)continue;let g=u>.6&&e()<.2?1.2+e()*1:.25+e()*(u>.25?.8:.45),v=f?.12+e()*.22:g,m=v*(.2+e()*.2+c*.5),p=this.rocks[(s.biome===2?3:0)+Math.floor(e()*3)],x=.92+e()*.16;p.add(o,this.groundY(o,l)-m,l,v,e()*6.28,[x,x,x])}}}clearGarden(){if(this.garden)for(let t of this.garden.values())this.dropEntry(t);this.garden=new Map}dropEntry(t){if(t.h&&this.plants.remove(t.h),t.fl){for(let e of t.fl)e>=0&&(this.flowers.show[e]=0);this.flowers.geo.attributes.iShow.needsUpdate=!0}}syncGarden(t){this.garden||(this.garden=new Map);let e=new Set,n=s=>s*s*(3-2*s);for(let s of t){e.add(s.id);let r=this.garden.get(s.id),a=s.grow>=255?1:Math.min(1,s.grow/254);if(r&&(r.sp!==s.sp||r.flower!==!!(s.flags&1))&&(this.dropEntry(r),this.garden.delete(s.id),r=null),!r){let o=l=>{let h=s.seed*2654435761+l*40503+s.id*97>>>0;return h=Math.imul(h^h>>>15,2246822519)>>>0,((h^h>>>13)>>>0)/4294967296};if(r={sp:s.sp,flower:!!(s.flags&1),size:s.size,g:-1},r.flower){let l=this.core.patchSize(s.sp,s.minutes,s.seed),h=Math.round(l.n),c=Math.max(1,Math.floor(h/8)),u=nu(s.seed*31+7),d=(f,g)=>this.groundY(f,g);r.fl=this.flowers.patch(s.sp,s.x,s.z,l.r,h-2*c,d,u);for(let f=0;f<2;f++){let g=o(10+f)*6.2832,v=l.r*.35,m=this.core.flowerMix(s.sp,f+s.seed%3);r.fl.push(...this.flowers.patch(m,s.x+Math.cos(g)*v,s.z+Math.sin(g)*v,l.r*.7,c,d,u))}for(let f=r.fl.length-1;f>0;f--){let g=Math.floor(o(100+f)*(f+1));[r.fl[f],r.fl[g]]=[r.fl[g],r.fl[f]]}}else{let l=.93+o(2)*.14;r.h=this.plants.add(s.sp,s.x,this.groundY(s.x,s.z)-.03,s.z,.01,o(1)*6.2832,[l,l*(.97+o(3)*.06),l],s.seed%3)}this.garden.set(s.id,r)}if(r.growing=!!(s.flags&128),Math.abs(r.g-a)>1e-4&&(r.g=a,r.h&&(r.h.g.scale[r.h.i]=r.size*(.18+.82*n(a)),r.h.g.geo.attributes.iScale.needsUpdate=!0),r.fl)){let o=this.flowers,l=r.fl.length;r.fl.forEach((h,c)=>{h>=0&&(o.show[h]=Math.max(0,Math.min(1,a*l*1.15-c)))}),o.geo.attributes.iShow.needsUpdate=!0}}for(let[s,r]of this.garden)e.has(s)||(this.dropEntry(r),this.garden.delete(s))}gardenCount(){let t=0,e=0;if(this.garden)for(let n of this.garden.values())n.flower?e++:t++;return{trees:t,patches:e}}areaCentre(t,e){let n=this.land.tiles.find(s=>s.i===t);return n?{x:n.gx*32+(e%10+.5)*3.2,z:n.gz*32+(Math.floor(e/10)+.5)*3.2,t:n}:null}areaAt(t,e){let n=this.core.tileAt(t,e);if(n<0)return null;let s=this.land.tiles.find(o=>o.i===n),r=Math.max(0,Math.min(9,Math.floor((t-s.gx*32)/3.2))),a=Math.max(0,Math.min(9,Math.floor((e-s.gz*32)/3.2)));return{tile:n,area:a*10+r,t:s}}thumb(t,e,n=!1){if(!this.th){let _=new li,y=new Ue(72,72),P=document.createElement("canvas");P.width=P.height=72,this.th={sc:_,rt:y,cv:P,cam:new ze(30,1,.02,100),px:72,flowers:null,cache:new Map}}let r=this.th,a=t+":"+e+(n?":s":"");if(r.cache.has(a))return r.cache.get(a);for(;r.sc.children.length;)r.sc.remove(r.sc.children[0]);let o;if(t==="flower")r.flowers||(r.flowers=new Js(this.core,this.U,r.sc,rn,64)),r.flowers.n=0,r.sc.add(r.flowers.mesh),r.flowers.patch(e,0,0,.16,9,()=>0,nu(e+5)),o=Math.max(.25,this.flowers.kinds[e].height*1.25);else{let _=this.species[e],y=new Bi(this.plants.geometry(e,0),this.plants.material(e),1);y.add(0,0,0,1,.7,[1,1,1]),r.sc.add(y.mesh),o=_.height}let l=this.U,h={},c={uShadowOn:0,uFog:0,uClipY:-1e9,uNight:0};for(let _ in c)h[_]=l[_].value,l[_].value=c[_];let u=["uSun","uSunCol","uAmb","uLampCol"].map(_=>[_,l[_].value.clone()]);l.uSun.value.set(-.5,.75,.45).normalize(),l.uSunCol.value.setRGB(.72,.68,.61),l.uAmb.value.setRGB(.5,.56,.66),l.uLampCol.value.setRGB(0,0,0),r.cam.position.set(0,o*.62,o*2.5+.3),r.cam.lookAt(0,o*.5,0),r.cam.updateMatrixWorld();let d=this.renderer,f=new Bt;d.getClearColor(f);let g=d.getClearAlpha();d.setClearColor(0,0),d.setRenderTarget(r.rt),d.clear(),d.render(r.sc,r.cam);let v=new Uint8Array(r.px*r.px*4);d.readRenderTargetPixels(r.rt,0,0,r.px,r.px,v),d.setRenderTarget(null),d.setClearColor(f,g);for(let _ in h)l[_].value=h[_];for(let[_,y]of u)l[_].value.copy(y);let m=r.cv.getContext("2d"),p=m.createImageData(r.px,r.px);for(let _=0;_<r.px;_++)p.data.set(v.subarray((r.px-1-_)*r.px*4,(r.px-_)*r.px*4),_*r.px*4);if(n)for(let _=0;_<p.data.length;_+=4)p.data[_+3]&&(p.data[_]=p.data[_+1]=p.data[_+2]=255,p.data[_+3]=40);m.putImageData(p,0,0);let x=r.cv.toDataURL();return r.cache.set(a,x),x}kindsFor(t,e=null){return this.species.filter(n=>n.biomes>>t&1&&(e==null||n.shrub===e)).map(n=>n.sp)}scatterWildflowers(){let t=Qs(4242),e=this.flowers;for(let n of this.land.tiles){let s=e.kindsFor(n.biome===2?2:n.biome);if(!s.length)continue;let r=[.6,1,.7,1.2,.5,1.4,.5,1.6][n.templ]??1,a=Math.round(14*r);for(let o=0;o<a;o++){let l=n.gx*32+2+t()*28,h=n.gz*32+2+t()*28,c=this.at(l,h);if(!c||c.sw<.4||c.sp<.4||c.soil>.15||this.slope(l,h)>.4)continue;let u=s[Math.floor(t()*s.length)],d=s[Math.floor(t()*s.length)],f=.6+t()*1.6,g=Math.round(f*f*(6+t()*10));for(let v=0;v<g;v++){let m=t()*6.2832,p=f*Math.pow(t(),.7),x=l+Math.cos(m)*p,_=h+Math.sin(m)*p,y=this.at(x,_);!y||y.sw<.3||y.sp<.35||y.soil>.2||e.add(t()<.8?u:d,x,this.groundY(x,_)-.01,_,t)}}for(let o=0;o<120*r;o++){let l=n.gx*32+t()*32,h=n.gz*32+t()*32,c=this.at(l,h);!c||c.sw<.4||c.sp<.4||c.soil>.15||this.slope(l,h)>.45||e.add(s[Math.floor(t()*s.length)],l,this.groundY(l,h)-.01,h,t)}}}plantDemo(t=.3){let e=Qs(77);for(let n of this.land.tiles){let s=this.kindsFor(n.biome,!1),r=this.kindsFor(n.biome,!0);for(let a=0;a<100;a++)for(let o of this.core.slots(n.i,a)){if(e()>t)continue;let l=this.at(o.x,o.z);if(!l||l.sw<.2||l.sp<.3)continue;let h=e()<.3,c=h?r:s,u=c[Math.floor(e()*c.length)];this.addTree(u,o.x,o.z,.8*(.8+e()*.5),e)}}}addTree(t,e,n,s,r=Math.random){let a=.92+r()*.16;return this.plants.add(t,e,this.groundY(e,n)-.03,n,s,r()*6.28,[a,a*(.97+r()*.06),a],Math.floor(r()*3))}treeCount(){return this.plants.count()}clearing(t,e,n){n>0?this.U.uPlant.value.set(t,e,n):this.U.uPlant.value.set(1e6,1e6,.5)}resetPlants(){this.clearGarden();for(let t of this.plants.groups.values())t.clear()}setStyle(t){let e=this.post.U;this.styleId=t,this.style.post=t>0,this.U.uPix.value=t===0?0:t===3?2:1;let n=t>=4;if(this.U.uCloud.value=n?1:0,this.U.uFill.value=n?1:0,this.U.uClean.value=t===6?1:0,e.uGrade.value=n?1:0,e.uDof.value=t===5?1:0,e.uHi.value=0,n){this.U.uPix.value=t===6?1:0,e.uOut.value=0,e.uQuant.value=0,e.uSat.value=1.06;return}e.uOut.value=1,e.uQuant.value=t===1?1:2,e.uLevels.value=8,e.uDith.value=t===1?.35:.05,e.uSat.value=t===1?1.1:1}resize(t,e,n){let s=Math.max(32,Math.round(t/n)),r=Math.max(32,Math.round(e/n));this.renderer.setSize(s,r,!1),this.camera.aspect=s/r,this.camera.updateProjectionMatrix(),this.reflRT.setSize(Math.max(32,s>>1),Math.max(32,r>>1)),this.post.setSize(s,r),this.size=[s,r]}pan(t,e,n){let s=this.goal.dist*1.25/n,r=Math.cos(this.goal.yaw),a=Math.sin(this.goal.yaw);this.goal.tx+=(-r*t-a*e)*s,this.goal.tz+=(a*t-r*e)*s;let o=this.land;o&&(this.goal.tx=Math.max(o.x0+8,Math.min(o.x0+o.NX*we-8,this.goal.tx)),this.goal.tz=Math.max(o.z0+8,Math.min(o.z0+o.NZ*we-8,this.goal.tz)))}turn(t,e){this.goal.yaw-=t*.006,this.goal.pitch=Math.max(.06,Math.min(1.4,this.goal.pitch+e*.004))}zoom(t){this.goal.dist=Math.max(this.minDist||3,Math.min(160,this.goal.dist*t))}update(t,e){let n=this.measure&&(this._mf=(this._mf||0)+1)%20===0,s=n?performance.now():0;if(n){let v=this.renderer.getContext();v.readPixels(0,0,1,1,v.RGBA,v.UNSIGNED_BYTE,this._px1||(this._px1=new Uint8Array(4)))}this.U.uTime.value=e;let r=this.windA+.9*Math.sin(e/97)+.4*Math.sin(e/37+1.3),a=.55+.35*Math.sin(e/23+.7)+.15*Math.sin(e/7.3);this.U.uWind.value.set(Math.cos(r)*a,Math.sin(r)*a);let o=this.goal,l=this.cam,h=1-Math.exp(-t*9);for(let v of["tx","tz","yaw","pitch","dist"])l[v]+=(o[v]-l[v])*h;let c=Math.max(this.surfaceY(l.tx,l.tz),this.groundY(l.tx,l.tz))+(o.lift||0);l.ty+=(c-l.ty)*h;let u=Math.cos(l.pitch),d=l.tx+l.dist*u*Math.sin(l.yaw),f=l.tz+l.dist*u*Math.cos(l.yaw),g=l.ty+l.dist*Math.sin(l.pitch);if(g=Math.max(g,Math.max(this.groundY(d,f),this.surfaceY(d,f))+.8),this.camera.position.set(d,g,f),this.camera.lookAt(l.tx,l.ty,l.tz),this.camera.updateMatrixWorld(),this.lampK+=(this.lampWant-this.lampK)*(1-Math.exp(-t*2.5)),this.lamp.visible=this.lampK>.01,this.U.uLampOn.value=this.lampK,this.U.uLampCol.value.setRGB(1,.78,.5).multiplyScalar(1.5*this.lampK),this.land&&this.grass.follow(l.tx,l.tz,l.dist,this),this.land&&this.parts.follow(l.tx,l.tz,l.dist,this.U.uNight.value>.5),this.fadeNearRocks(),(this.occlude||this._wasOcc)&&this.updateOcclusion(),this.land&&this.life.update(t,e,this.hours),this.plants.update(this.camera.position),this._fr=(this._fr||0)+1,this.renderShadow(l,this._fr%2===0||!this._shadowDone),this._wasOcc=this.occlude,(this._fr%2===1||!this._reflDone)&&(this.renderReflection(l),this._reflDone=!0),this.style.post?(this.post.U.uFocusD.value=l.dist,this.post.U.uHaze.value.copy(this.U.uFogCol.value),this.post.render(this.renderer,this.scene,this.camera,this)):this.renderer.render(this.scene,this.camera),n){let v=this.renderer.getContext();v.readPixels(0,0,1,1,v.RGBA,v.UNSIGNED_BYTE,this._px1||(this._px1=new Uint8Array(4)));let m=performance.now()-s;this.gpuMs=this.gpuMs?this.gpuMs*.6+m*.4:m}}renderShadow(t,e=!0){let n=this.U;if(!n.uShadowOn.value||!this.land)return;this._shadowDone=!0;let s=f=>Math.pow(1.25,Math.ceil(Math.log(f)/Math.log(1.25))),r=s(Math.max(22,Math.min(130,t.dist*.95+12))),a=s(Math.max(3.5,Math.min(16,t.dist*.5+2))),o=new D(t.tx,t.ty,t.tz),l=n.uSun.value,h=new ie().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),c=(f,g,v)=>{let m=2*g/Sn;f.right!==g&&(f.left=-g,f.right=g,f.top=g,f.bottom=-g,f.updateProjectionMatrix()),f.position.copy(o).addScaledVector(l,250),f.up.set(0,1,0),f.lookAt(o),f.updateMatrixWorld();let p=new D().setFromMatrixColumn(f.matrixWorld,0),x=new D().setFromMatrixColumn(f.matrixWorld,1),_=o.dot(p),y=o.dot(x),P=_-Math.round(_/m)*m,S=y-Math.round(y/m)*m;f.position.addScaledVector(p,-P).addScaledVector(x,-S),f.updateMatrixWorld(),f.matrixWorldInverse.copy(f.matrixWorld).invert(),v.copy(h).multiply(f.projectionMatrix).multiply(f.matrixWorldInverse)};e&&(c(this.sunCam,r,n.uShadowMat.value),n.uShadowE.value=r),c(this.sunCamN,a,n.uShadowMatN.value),n.uShadowEN.value=a,n.uShadowRange.value=this.sunCam.far-this.sunCam.near;let u=[this.land.meshes[1],this.land.meshes[2],this.lamp,this.grass.mesh,this.life.K.m,this.wplants.pads.m,this.wplants.flow.m,this.wplants.weed.m,this.parts.mesh];t.dist>12&&u.push(this.flowers.mesh);let d=u.map(f=>f.visible);u.forEach(f=>f.visible=!1),this.plants.light(!0),n.uDepthPass.value=1,n.uShadow.value=n.uShadowN.value=this.blank;for(let[f,g,v]of[[this.shadowRT,this.sunCam,!0],[this.shadowRTN,this.sunCamN,"near"]])v===!0&&!e||v==="near"&&this.lightQ>=3||(this.plants.light(v),this.renderer.setRenderTarget(f),this.renderer.clear(),this.renderer.render(this.scene,g));this.renderer.setRenderTarget(null),n.uDepthPass.value=0,n.uShadow.value=this.shadowRT.depthTexture,n.uShadowN.value=this.shadowRTN.depthTexture,u.forEach((f,g)=>f.visible=d[g]),this.plants.light(!1)}setSky(t){let e=this.U;e.uSun.value.set(...t.key).normalize(),e.uSunCol.value.setRGB(...t.keyCol),e.uSunDir.value.set(...t.sun).normalize(),e.uMoonDir.value.set(...t.moon).normalize(),e.uAmb.value.setRGB(...t.amb),e.uSkyTop.value.setRGB(...t.top),e.uSkyHor.value.setRGB(...t.hor),e.uFogCol.value.setRGB(...t.hor),e.uNight.value=t.night,this.night=t.night}setLightStyle(t){this.U.uSoft.value=t?1:0}setLightQ(t){this.lightQ=t,this.U.uLightQ.value=t,this.post.U.uVolN.value=t===0?28:t===1?14:t===2?10:0}showLamp(t,e){if(this.lampWant=t?1:0,t&&e){let n=this.cam.yaw+.9,s=e.x+Math.sin(n)*.85,r=e.z+Math.cos(n)*.85;this.lamp.position.set(s,this.groundY(s,r)-.02,r),this.lamp.rotation.y=Math.atan2(e.x-s,e.z-r),this.lamp.updateMatrixWorld(!0),this.U.uLampPos.value.copy(Es).addScaledVector(ma,.06).applyMatrix4(this.lamp.matrixWorld)}}renderReflection(t){let e=this.land;if(!e||!this.U.uReflOn.value)return;let n=this.waterLevelNear(t.tx,t.tz);if(n==null)return;let s=this.camera,r=this.reflCam;r.projectionMatrix.copy(s.projectionMatrix),r.projectionMatrixInverse.copy(s.projectionMatrixInverse),r.position.set(s.position.x,2*n-s.position.y,s.position.z),r.up.set(0,-1,0),r.lookAt(t.tx,2*n-t.ty,t.tz),r.updateMatrixWorld();let a=new ie().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);this.U.uReflMat.value.copy(a).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let o=[e.meshes[1],this.grass.mesh,this.flowers.mesh,this.life.K.m,this.wplants.pads.m,this.wplants.flow.m,this.wplants.weed.m,this.parts.mesh],l=o.map(h=>h.visible);o.forEach(h=>h.visible=!1),this.plants.light(!0),this.U.uClipY.value=n-.05,this.renderer.setRenderTarget(this.reflRT),this.renderer.render(this.scene,r),this.renderer.setRenderTarget(null),this.U.uClipY.value=-1e9,o.forEach((h,c)=>h.visible=l[c]),this.plants.light(!1)}waterLevelNear(t,e){if(this._wl&&Math.hypot(this._wl.x-t,this._wl.z-e)<4)return this._wl.y;let n=this.land,s=null,r=1e9,a=Math.round((t-n.x0)/we),o=Math.round((e-n.z0)/we);for(let l=0;l<120;l+=3)for(let h=o-l;h<=o+l;h+=3)for(let c=a-l;c<=a+l;c+=3){if(c<0||h<0||c>=n.NX||h>=n.NZ)continue;let u=h*n.NX+c;if(n.S[u*5+2]<-.3){let d=Math.hypot(c-a,h-o);d<r&&(r=d,s=n.surf[u])}if(s!=null&&l>r+6)break}return this._wl={x:t,z:e,y:s},s}bestYaw(t,e,n){let s=this.goal.yaw,r=1e9;for(let a=0;a<24;a++){let o=this.goal.yaw+a/24*Math.PI*2,l=t+Math.sin(o)*n,h=e+Math.cos(o)*n,c=Math.min(a,24-a)*.15,u=(d,f,g,v)=>{let m=((d-l)*(t-l)+(f-h)*(e-h))/(n*n);if(m<-.1||m>.92)return;let p=Math.abs((d-l)*(e-h)-(f-h)*(t-l))/n;p<g&&(c+=v*(1-p/g))};for(let[d,f]of this.plants.all())u(d.pos[f*3],d.pos[f*3+2],.5+.8*d.scale[f]*this.species[d.sp].height*.5,3);for(let d of this.rocks)for(let f=0;f<d.n;f++)u(d.pos[f*3],d.pos[f*3+2],d.scale[f]*1.2,2);for(let d=.2;d<.9;d+=.2){let f=l+(t-l)*d,g=h+(e-h)*d;this.groundY(f,g)>this.groundY(t,e)+.6+n*.4*(1-d)&&(c+=4)}c<r&&(r=c,s=o)}return s}fadeNearRocks(){let t=this.camera.position;for(let e of this.rocks){let n=!1;for(let s=0;s<e.n;s++){let r=Math.hypot(e.pos[s*3]-t.x,e.pos[s*3+1]-t.y,e.pos[s*3+2]-t.z),a=e.scale[s],o=r>a*2.5+1.2?1:Zl(a*1.2+.3,a*2.5+1.2,r);Math.abs(e.fade[s]-o)>.02&&(e.fade[s]=o,n=!0)}n&&(e.geo.attributes.iFade.needsUpdate=!0)}}updateOcclusion(){let t=this.camera.position,e=this.cam,n=t.x,s=t.z,r=e.tx,a=e.tz,o=Math.hypot(r-n,a-s)||1,l=new Set;if(this.occlude&&this.garden)for(let c of this.garden.values())c.growing&&c.h&&l.add(c.h);let h=(c,u)=>{for(let d of l)if(d.g===c&&d.i===u)return!0;return!1};for(let c of this.plants.groups.values()){let u=!1;for(let d=0;d<c.n;d++){let f=1;if(this.occlude&&!h(c,d)){let g=c.pos[d*3],v=c.pos[d*3+2],m=((g-n)*(r-n)+(v-s)*(a-s))/(o*o);if(m>0&&m<.97){let p=Math.abs((g-n)*(a-s)-(v-s)*(r-n))/o;f=Zl(.5,1.4*c.scale[d]+.4,p)}}Math.abs(c.fade[d]-f)>.01&&(c.fade[d]=f,u=!0)}u&&(c.geo.attributes.iFade.needsUpdate=!0)}}};async function ru(i){let t,e={environ_get:()=>0,environ_sizes_get:(l,h)=>{let c=new DataView(t.buffer);return c.setUint32(l,0,!0),c.setUint32(h,0,!0),0},fd_close:()=>0,fd_fdstat_get:()=>0,fd_seek:()=>0,fd_write:(l,h,c,u)=>{let d=new DataView(t.buffer),f="",g=0;for(let v=0;v<c;v++){let m=d.getUint32(h+v*8,!0),p=d.getUint32(h+v*8+4,!0);f+=new TextDecoder().decode(new Uint8Array(t.buffer,m,p)),g+=p}return d.setUint32(u,g,!0),f.trim()&&console.log("[core]",f.trimEnd()),0},proc_exit:l=>{throw new Error("core exit "+l)}},n=typeof i=="string"?await(await fetch(i)).arrayBuffer():i,{instance:s}=await WebAssembly.instantiate(n,{wasi_snapshot_preview1:e}),r=s.exports;t=r.memory,r._initialize();let a=l=>{let h=new Uint8Array(t.buffer,l),c=0;for(;h[c];)c++;return new TextDecoder().decode(h.subarray(0,c))},o=r.ffw_malloc(64);return{X:r,reset:()=>r.ffw_reset(),fits:(l,h,c)=>!!r.ffw_fits(l,h,c),add:(l,h,c,u)=>r.ffw_add(l,h,c,u),bake:()=>r.ffw_bake(),tiles(){let l=[];for(let h=0;h<r.ffw_ntiles();h++){r.ffw_tile(h,o);let c=new Int32Array(t.buffer,o,8);l.push({i:h,gx:c[0],gz:c[1],templ:c[2],level:c[3],biome:c[4],seed:c[5],lmx:c[6]/16,lmz:c[7]/16,name:a(r.ffw_templ_name(c[2]))})}return l},templName:l=>a(r.ffw_templ_name(l)),tileAt:(l,h)=>r.ffw_tile_at(l,h),sample(l,h,c,u,d){let f=r.ffw_malloc(c*u*20);r.ffw_sample(l,h,c,u,d,f);let g=new Float32Array(t.buffer,f,c*u*5).slice();return r.ffw_free(f),g},slots(l,h){let c=r.ffw_slots(l,h,o),u=new Float32Array(t.buffer,o,27),d=[];for(let f=0;f<c;f++)d.push({x:u[f*3],z:u[f*3+1],s:u[f*3+2]});return d},species(){let l=r.ffw_malloc(80),h=[];for(let c=0;c<r.ffw_nspecies();c++){r.ffw_species(c,l);let u=new Float32Array(t.buffer,l,17);h.push({sp:c,name:a(r.ffw_species_name(c)),cn:a(r.ffw_species_cn(c)),height:u[0],biomes:u[1],shrub:!!u[2],colour:!!u[3],rarity:u[4],wk:u[5],brush:u[6],floor:u[7],grain:u[8],ramp:[0,1,2,3].map(d=>[u[9+d*2]>>>0,u[10+d*2]>>>0])})}return r.ffw_free(l),h},plant(l,h){let u=r.ffw_malloc(28e3),d=r.ffw_plant(l,h|0,u,700),f=new Float32Array(t.buffer,u,d*10).slice();return r.ffw_free(u),f},flowers(){let l=r.ffw_malloc(48),h=[];for(let c=0;c<r.ffw_nflowers();c++){r.ffw_flower(c,l);let u=new Float32Array(t.buffer,l,9);h.push({f:c,name:a(r.ffw_flower_name(c)),cn:a(r.ffw_flower_cn(c)),biome:u[0],head:u[1],petal:u[2]>>>0,petal2:u[3]>>>0,centre:u[4]>>>0,height:u[5],size:u[6],vivid:!!u[7],rarity:u[8]})}return r.ffw_free(l),h},maxTiles:()=>r.ffw_max_tiles(),gardenRoom:(l,h,c,u)=>!!r.ffw_garden_room(l,h,c,u),roomCount(l,h){r.ffw_room_count(l,h,o);let c=new Int32Array(t.buffer,o,2);return{slots:c[0],spots:c[1]}},gardenStart:(l,h,c,u,d,f,g)=>!!r.ffw_garden_start(l,h,c,u,d,f|0,g),gardenUpdate:l=>r.ffw_garden_update(l),gardenSetMain:l=>!!r.ffw_garden_set_main(l),gardenFinish:l=>r.ffw_garden_finish(l|0),gardenAbandon:()=>r.ffw_garden_abandon(),gardenView(){r.ffw_garden_view(o);let l=new Float32Array(t.buffer,o,4);return{x:l[0],z:l[1],h:l[2],flower:l[3]>.5}},plants(){let h=r.ffw_malloc(208e4),c=r.ffw_plants(h,4e4),u=new Float32Array(t.buffer,h,c*13),d=[];for(let f=0;f<c;f++){let g=f*13;d.push({x:u[g],z:u[g+1],seed:u[g+2],sp:u[g+3],minutes:u[g+4],tile:u[g+5],area:u[g+6],pos:u[g+7],flags:u[g+8],grow:u[g+9],planted:u[g+10],size:u[g+11],id:u[g+12]})}return r.ffw_free(h),d},plantAdd:l=>r.ffw_plant_add(l.tile,l.area,l.pos,l.flags,l.sp,l.minutes,l.seed,l.planted|0),plantsClear:()=>r.ffw_plants_clear(),patchSize(l,h,c){r.ffw_patch_size(l,h,c,o);let u=new Float32Array(t.buffer,o,2);return{r:u[0],n:u[1]}},flowerMix:(l,h)=>r.ffw_flower_mix(l,h),areaCap:(l,h)=>r.ffw_area_cap(l,h)}}var tr=35*Math.PI/180,va=Math.PI/180;function sx(i){let t=29.530588853,e=Date.UTC(2e3,0,6,18,14)/864e5;return((i.getTime()/864e5-e)%t+t)%t/t}function ou(i){return Math.floor((i-new Date(i.getFullYear(),0,0))/864e5)}function au(i,t){let e=-Math.cos(t)*Math.sin(i),n=Math.sin(t)*Math.cos(tr)-Math.cos(t)*Math.cos(i)*Math.sin(tr),s=Math.sin(t)*Math.sin(tr)+Math.cos(t)*Math.cos(i)*Math.cos(tr);return[e,s,-n]}var jl=(i,t,e)=>i+(t-i)*e,ga=(i,t,e)=>[jl(i[0],t[0],e),jl(i[1],t[1],e),jl(i[2],t[2],e)],Ql=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},xi=[{e:-14,top:[.02,.035,.09],hor:[.07,.1,.19],amb:[.19,.23,.38],sun:[0,0,0]},{e:-6,top:[.08,.11,.28],hor:[.3,.28,.45],amb:[.27,.27,.42],sun:[0,0,0]},{e:-1.5,top:[.17,.24,.5],hor:[.93,.52,.36],amb:[.32,.29,.42],sun:[.4,.17,.08]},{e:4,top:[.27,.42,.76],hor:[.98,.76,.54],amb:[.44,.43,.52],sun:[.74,.5,.3]},{e:14,top:[.27,.5,.86],hor:[.82,.86,.9],amb:[.5,.55,.65],sun:[.72,.67,.58]},{e:40,top:[.25,.51,.9],hor:[.78,.87,.96],amb:[.5,.56,.66],sun:[.72,.68,.61]}];function rx(i){if(i<=xi[0].e)return xi[0];for(let t=1;t<xi.length;t++)if(i<=xi[t].e){let e=xi[t-1],n=xi[t],s=Ql(e.e,n.e,i);return{top:ga(e.top,n.top,s),hor:ga(e.hor,n.hor,s),amb:ga(e.amb,n.amb,s),sun:ga(e.sun,n.sun,s)}}return xi[xi.length-1]}function lu(i,t=new Date){let e=ou(t),n=23.44*va*Math.sin(2*Math.PI*(e-81)/365),s=(i-12)/24*2*Math.PI,r=au(s,n),a=Math.asin(r[1])/va,o=sx(t),l=(1-Math.cos(2*Math.PI*o))/2,h=au(s-o*2*Math.PI,-n*.8),c=Math.asin(h[1])/va,u=rx(a),d=Ql(-2,-10,a),f=r,g=u.sun.slice();if(a<-3){f=h;let m=d*Ql(-2,10,c)*(.45+.55*l);g=[.26*m,.33*m,.52*m]}if(f[1]<.12){let m=Math.hypot(f[0],f[2])||1,p=.12,x=Math.sqrt(1-p*p)/m;f=[f[0]*x,p,f[2]*x]}let v=u.amb.map((m,p)=>m*(1+d*.35*l*[.6,.8,1][p]));return{sun:r,sunE:a,moon:h,moonE:c,phase:o,illum:l,night:d,key:f,keyCol:g,amb:v,top:u.top,hor:u.hor}}function ax(i=new Date){let t=ou(i),e=23.44*va*Math.sin(2*Math.PI*(t-81)/365),n=Math.acos(Math.max(-1,Math.min(1,-Math.tan(tr)*Math.tan(e))))/Math.PI*12;return{rise:12-n,set:12+n}}function cu(i,t=new Date){let e=ax(t);return{dawn:e.rise+.45,day:13,dusk:e.set-.3,night:23.5}[i]}var st=i=>document.getElementById(i),We=st("stage"),yi=st("gl"),At={get(i,t){try{let e=localStorage.getItem("ff."+i);return e==null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem("ff."+i,JSON.stringify(t))}catch{}}},Y={page:"forest",orient:{forest:At.get("orient.forest","landscape"),focus:At.get("orient.focus","portrait")},side:At.get("side","auto"),lastSide:At.get("lastSide","left"),px:At.get("pxv",0)>=2?At.get("px",1):1,sleep:At.get("sleep","black"),showFps:At.get("fps",!1),focusMin:At.get("focusMin",25),totalMs:At.get("totalMs",0),light:At.get("light","pixel"),clock:At.get("clock","live")},xu=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,ox=/Android/i.test(navigator.userAgent),nc=2;if(At.get("v",0)<nc){for(let i of["world","planted","plants","totalMs","focus"])try{localStorage.removeItem("ff."+i)}catch{}At.set("v",nc)}Y.totalMs=At.get("totalMs",0);Y.sessions=At.get("sessions",[]);Y.showcase=!1;var et,Vt;function yu(i){document.body.innerHTML='<p style="color:#fff;padding:40px;font:16px sans-serif">'+i+"</p>"}try{Vt=await ru("ffcore.wasm?v=1796441298")}catch(i){throw yu("Could not load the world generator: "+i.message),i}var lx=[[7,7,2,4660+7*7+7*131]];function cx(){let i=[[7,7,2],[8,7,3],[7,8,1],[6,7,0],[7,6,6],[8,8,7],[6,8,4],[8,6,5],[6,6,0]],t=[];Vt.reset();for(let[e,n,s]of i)for(let r=0;r<8;r++){let a=(s+r)%8;if(!(t.some(o=>o[2]===a)&&r<7&&t.length<8)&&Vt.fits(e,n,a)){let o=4660+e*7+n*131;Vt.add(e,n,a,o),t.push([e,n,a,o]);break}}return t}function _a(i){Vt.reset();for(let[t,e,n,s]of i)Vt.fits(t,e,n)&&Vt.add(t,e,n,s);Vt.bake()}Y.world=At.get("world",null);Y.world||(Y.world=lx,At.set("world",Y.world));Y.plants=At.get("plants",[]);var hx=(i,t)=>Vt.tiles().findIndex(e=>e.gx===i&&e.gz===t);function lc(){Vt.plantsClear();let i=new Map(Vt.tiles().map(t=>[t.gx+","+t.gz,t.i]));for(let t of Y.plants){let e=i.get(t.g[0]+","+t.g[1]);e!=null&&Vt.plantAdd({tile:e,area:t.a,pos:t.p,flags:t.f,sp:t.sp,minutes:t.m,seed:t.s,planted:Math.floor((t.t||0)/1e3)})}}function ux(){let i=Vt.tiles(),t=new Map(Y.plants.map(e=>[e.g+":"+e.a+":"+e.p+":"+(e.f&2),e.t]));Y.plants=Vt.plants().filter(e=>e.grow>=255).map(e=>{let n=i[e.tile],s={g:[n.gx,n.gz],a:e.area,p:e.pos,f:e.flags&127,sp:e.sp,m:e.minutes,s:e.seed};return s.t=t.get(s.g+":"+s.a+":"+s.p+":"+(s.f&2))||Date.now(),s}),At.set("plants",Y.plants)}_a(Y.world);try{et=new pa(yi,Vt),et.setStyle(At.get("style",6))}catch(i){throw yu("WebGL is not available: "+i.message),i}et.setWorld();lc();et.syncGarden(Vt.plants());et.setLightStyle(Y.light==="soft");function fx(){let i=new Date;return Y.clock==="live"?i.getHours()+i.getMinutes()/60+i.getSeconds()/3600:cu(Y.clock)}function cc(){let i=fx();et.hours=i,et.setSky(lu(i))}cc();function _u(i){if(Y.showcase=i,i){let t=cx();_a(t)}else _a(Y.world);et.resetPlants(),sr.clear(),et.setWorld(),i?(Vt.plantsClear(),et.plantDemo()):(lc(),et.syncGarden(Vt.plants())),Ra()}function Ma(){let i=new Map,t=new Map;for(let e of Y.plants){let n=e.f&1?t:i;n.set(e.sp,(n.get(e.sp)||0)+1)}return{t:i,f:t}}function As(){return Y.showcase?200:Y.plants.reduce((i,t)=>i+(t.f&1?.5:1),0)}function Ra(){if(et.life.setHabitat(As()),Y.showcase){st("tileStats").textContent=`Showcase \xB7 ${et.treeCount()} plants (not your forest)`;return}let i=0,t=0,e=0;for(let s of Y.plants)s.f&1?e++:et.species[s.sp].shrub?t++:i++;let n=(s,r)=>`${s} ${r}${s===1?"":"s"}`;st("tileStats").textContent=[n(i,"tree"),t&&n(t,"shrub"),e&&n(e,"flower patch").replace("patchs","patches"),`${(Y.totalMs/36e5).toFixed(1)} h focused`].filter(Boolean).join(" \xB7 ")}Ra();var Xe={w:0,h:0,angle:0},Rs=0,hu=0,wa=!1,Mu=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,hc=navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches;function Ca(){let i=innerWidth,t=innerHeight;if(Mu&&hc&&screen.width&&screen.height){let e=Math.min(screen.width,screen.height),n=Math.max(screen.width,screen.height);i<=t?(i=e,t=n):(i=n,t=e)}return[i,t]}function wu(){let i=getComputedStyle(st("probe")),t={t:parseFloat(i.paddingTop)||0,r:parseFloat(i.paddingRight)||0,b:parseFloat(i.paddingBottom)||0,l:parseFloat(i.paddingLeft)||0},[e,n]=Ca();return Mu&&hc&&Math.max(e,n)>=812&&t.t+t.b+t.l+t.r===0&&(n>=e?(t.t=62,t.b=34):(t.l=62,t.r=62,t.b=21)),t}function bu(){return!wa||Math.abs(Rs)<4?null:(ox?-Rs:Rs)>0?"left":"right"}function dx(){return Y.side!=="auto"?Y.side:bu()||Y.lastSide}function px(i,t){let[e,n]=Ca();if(!xu){let o=2.174129353233831,l=40,h,c;return i==="portrait"?(c=Math.min(n-l,(e-l)*o),h=c/o):(h=Math.min(e-l,(n-l)*o),c=h/o),{w:Math.round(h),h:Math.round(c),angle:0,desk:!0}}let s=n>=e;return s===(i==="portrait")?{w:e,h:n,angle:0}:{w:n,h:e,angle:s&&t==="left"?90:-90}}function mx(i,t){let[e,n]=Ca(),s=Xe;We.classList.toggle("desk",!!i.desk),We.style.width=i.w+"px",We.style.height=i.h+"px",We.style.left=(e-i.w)/2+"px",We.style.top=(n-i.h)/2+"px",We.classList.toggle("port",i.h>=i.w),We.classList.toggle("land",i.w>i.h);let r=i.desk?{t:14,r:0,b:6,l:0}:wu(),a=r;i.angle===90?a={t:r.r,r:r.b,b:r.l,l:r.t}:i.angle===-90&&(a={t:r.l,r:r.t,b:r.r,l:r.b});for(let h of["t","r","b","l"])We.style.setProperty("--sa-"+h,a[h]+"px");let o=`rotate(${i.angle}deg)`;if(t&&s.w&&(s.angle!==i.angle||s.w!==i.w)){let h=s.angle,c=Math.abs(h)===90,u=c?i.h:i.w,d=c?i.w:i.h,f=Math.min(e/u,n/d,1);We.classList.remove("anim"),We.style.transform=`rotate(${h}deg) scale(${f})`,We.getBoundingClientRect(),We.classList.add("anim"),We.style.transform=o}else We.classList.remove("anim"),We.style.transform=o;let l=st("dark");l.style.width=e+"px",l.style.height=n+"px",Xe=i,et.resize(i.w,i.h,Y.px),et.minDist=Y.page==="focus"?1.5:2}function _n(i){let t=Y.orient[Y.page],e=t==="landscape"?dx():Y.lastSide;t==="landscape"&&(Y.lastSide=e,At.set("lastSide",e)),mx(px(t,e),i)}addEventListener("resize",()=>_n(!1));addEventListener("orientationchange",()=>setTimeout(()=>_n(!1),300));window.visualViewport?.addEventListener("resize",()=>_n(!1));for(let i of[250,800,2e3])setTimeout(()=>_n(!1),i);document.querySelectorAll("[data-rot]").forEach(i=>{i.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M3 9a9 9 0 0 1 4-5M21 15a9 9 0 0 1-4 5"/><path d="M3 4v5h5M21 20v-5h-5" /></svg>',i.addEventListener("click",()=>{let t=i.dataset.rot;Y.orient[t]=Y.orient[t]==="portrait"?"landscape":"portrait",At.set("orient."+t,Y.orient[t]),_n(!0)})});var Ts=0;function gx(i){if(Y.side!=="auto"||Y.orient[Y.page]!=="landscape"||Xe.angle===0){Ts=0;return}let t=bu(),e=Xe.angle===90?"left":"right";t&&t!==e?Ts?i-Ts>600&&(Ts=0,_n(!0)):Ts=i:Ts=0}async function Su(){try{return typeof DeviceMotionEvent<"u"&&typeof DeviceMotionEvent.requestPermission=="function"&&await DeviceMotionEvent.requestPermission()!=="granted"?!1:(addEventListener("devicemotion",i=>{let t=i.accelerationIncludingGravity;!t||t.x==null||(Rs=Rs*.7+t.x*.3,hu=hu*.7+t.y*.3,wa=!0)}),!0)}catch{return!1}}var uu=!1;addEventListener("pointerup",()=>{!uu&&xu&&(uu=!0,Su().then(hn))},{once:!1});var qe=new Map,Ee=null;function nr(i,t){let e=Xe.angle*Math.PI/180,n=Math.cos(e),s=Math.sin(e);return[i*n+t*s,-i*s+t*n]}function uc(){let i=0,t=0;for(let e of qe.values())i+=e.x,t+=e.y;return[i/qe.size,t/qe.size]}function Eu(){let i=[...qe.values()];return Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)}yi.addEventListener("pointerdown",i=>{yi.setPointerCapture(i.pointerId),qe.set(i.pointerId,{x:i.clientX,y:i.clientY}),qe.size===1&&(Ee={start:performance.now(),moved:0,sx:i.clientX,sy:i.clientY}),qe.size===2&&(Ee.moved=99,Ee.c=uc(),Ee.span=Eu())});yi.addEventListener("pointermove",i=>{let t=qe.get(i.pointerId);if(!t)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,!!Ee){if(Ee.moved=Math.max(Ee.moved,Math.hypot(i.clientX-Ee.sx,i.clientY-Ee.sy)),qe.size===1)if(i.pointerType==="mouse"&&(i.buttons&2||i.shiftKey)){let[s,r]=nr(e,n);et.turn(s,r)}else if(Y.page==="forest"){let[s,r]=nr(e,n);et.pan(s,r,Xe.h),ic()}else{let[s,r]=nr(e,n);et.turn(s,r*.5)}else if(qe.size===2){let s=uc(),r=Eu(),[a,o]=nr(s[0]-Ee.c[0],s[1]-Ee.c[1]);et.turn(a,o),r>10&&Ee.span>10&&et.zoom(Ee.span/r),Ee.c=s,Ee.span=r,ic()}}});function Tu(i){qe.has(i.pointerId)&&(qe.delete(i.pointerId),qe.size===1&&Ee&&(Ee.c=uc()),qe.size===0&&Ee&&(Ee.moved<8&&performance.now()-Ee.start<350&&xx(),Ee=null))}yi.addEventListener("pointerup",Tu);yi.addEventListener("pointercancel",Tu);yi.addEventListener("contextmenu",i=>i.preventDefault());yi.addEventListener("wheel",i=>{i.preventDefault(),et.zoom(Math.exp(i.deltaY*.0012))},{passive:!1});document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("dblclick",i=>i.preventDefault());var vx=setTimeout(ic,8e3);function ic(){let i=st("hint");i&&(i.style.opacity=0),clearTimeout(vx)}var sc=!1;st("bView").onclick=()=>{sc=!0,st("forest").classList.add("hide-ui"),Tn("Tap anywhere to show buttons",1600)};function xx(){sc&&(sc=!1,st("forest").classList.remove("hide-ui"))}document.querySelectorAll("[data-soon]").forEach(i=>i.onclick=()=>Tn(i.dataset.soon+" comes in a later version"));var fu;function Tn(i,t=1400){let e=st("toast");e.textContent=i,e.classList.add("on"),clearTimeout(fu),fu=setTimeout(()=>e.classList.remove("on"),t)}function Is(i){Yn(),st(i).classList.add("on"),st("scrim").classList.add("on")}function Yn(){document.querySelectorAll(".sheet.on").forEach(i=>i.classList.remove("on")),st("scrim").classList.remove("on")}st("scrim").onclick=()=>{st("sDone").classList.contains("on")||Yn()};function En(i,t,e,n){i.innerHTML="";for(let[s,r]of t){let a=document.createElement("button");a.className="hit"+(s===e?" sel":""),a.textContent=r,a.onclick=()=>{n(s)},i.appendChild(a)}}function hn(){En(st("segSide"),[["auto","Auto"],["left","Left"],["right","Right"]],Y.side,c=>{Y.side=c,At.set("side",c),c!=="auto"&&(Y.lastSide=c),_n(!0),hn()}),En(st("segPx"),[[1,"1"],[2,"2"],[3,"3"],[4,"4"]],Y.px,c=>{Y.px=c,At.set("px",c),At.set("pxv",2),et.resize(Xe.w,Xe.h,Y.px),hn()}),En(st("segSleep"),[["black","Black"],["dim","Dim"]],Y.sleep,c=>{Y.sleep=c,At.set("sleep",c),hn()}),En(st("segLight"),[["pixel","Pixel"],["soft","Soft"]],Y.light,c=>{Y.light=c,At.set("light",c),et.setLightStyle(c==="soft"),hn()}),En(st("segClock"),[["live","Live"],["dawn","Dawn"],["day","Day"],["dusk","Dusk"],["night","Night"]],Y.clock,c=>{Y.clock=c,At.set("clock",c),cc(),hn()}),En(st("segWorld"),[[!1,"Mine"],[!0,"Showcase"]],Y.showcase,c=>{Mt||(_u(c),hn())});let i=As(),t=js(i),e=Math.floor(i*2)/2;st("lifeNote").textContent=Y.showcase?"The showcase has every kind of animal.":i<3?`Birds start to visit once 3 trees grow here (you have ${e}).`:Kl?t<ha.length?`${t?t+" deer live here":"Birds visit"}; the ${t?"next deer comes":"first deer comes"} at ${ha[t]} trees (you have ${e}; a flower patch counts half).`:`${t} deer live in your forest.`:"Birds visit your forest.";let n=Na,s=At.get("lastBackup",0);st("restoreAsk").style.display=n?"":"none",n&&(st("restoreText").textContent=`Replace your forest with this copy from ${String(n.saved||"").slice(0,10)}: ${n.plants.length} plants on ${n.world.length} tiles, ${((n.totalMs||0)/36e5).toFixed(1)} h focused?`),st("backupNote").textContent=s?`Last copy saved ${new Date(s).toLocaleDateString()}.`:"Your forest lives on this phone. Save a copy now and then (Files or iCloud Drive).",En(st("segFps"),[[!1,"Hide"],[!0,"Show"]],Y.showFps,c=>{Y.showFps=c,et.measure=c,At.set("fps",c),st("fps").style.display=c?"block":"none",hn()}),st("bTilt").textContent=wa?"On":"Enable";let[r,a]=et.size||[0,0],o=wu(),[l,h]=Ca();st("menuInfo").textContent=`Test build \xB7 scene ${r}\xD7${a} px \xB7 pixel ${Y.px} pt \xB7 ${hc?"home screen":"browser"} \xB7 view ${l}\xD7${h} (inner ${innerWidth}\xD7${innerHeight}, screen ${screen.width}\xD7${screen.height}) \xB7 safe ${o.t}/${o.r}/${o.b}/${o.l}`+(wa?` \xB7 tilt x ${Rs.toFixed(1)}`:"")}st("bTilt").onclick=()=>Su().then(hn);st("bMenu").onclick=()=>{hn(),Is("sMenu")};st("bMenuClose").onclick=Yn;st("fps").style.display=Y.showFps?"block":"none";et.measure=Y.showFps;var yx=[1,5,10,15,20,25,30,40,50,60,90,120],rr=[["Tropical","Temperate","Boreal"],["Tropical","Temperate","Alpine"]],du=["Common","Uncommon","Rare"];Y.grow=At.get("grow","tree");Y.clim=null;Y.choice=At.get("choice",{});var rc=()=>Y.grow==="flower"?1:0,Au=(i,t)=>i?et.flowers.kinds[t].name:et.species[t].name;function Ru(){let i=et.areaAt(et.goal.tx,et.goal.tz);return i?i.t.biome:1}var Pa=()=>Y.clim??Ru();function Cu(){let i=Ma(),t=Pa();if(Y.grow==="flower")return et.flowers.kinds.filter(n=>n.biome===t&&i.f.has(n.f)).map(n=>n.f);let e=Y.focusMin<20;return et.species.filter(n=>n.shrub===e&&n.biomes>>t&1&&i.t.has(n.sp)).map(n=>n.sp)}var ba=()=>`${Y.grow}:${Pa()}:${Y.grow==="tree"&&Y.focusMin<20?"s":"t"}`;function Pu(){let i=Y.choice[ba()];return i!=null&&i>=0&&Cu().includes(i)?i:-1}function _x(i,t){let e=et.areaAt(et.goal.tx,et.goal.tz);if(e&&Vt.gardenRoom(e.tile,e.area,i,t))return{...e,here:!0};let n=[];for(let s of et.land.tiles)for(let r=0;r<100;r++){let a=s.gx*32+(r%10+.5)*3.2,o=s.gz*32+(Math.floor(r/10)+.5)*3.2;n.push([Math.hypot(a-et.goal.tx,o-et.goal.tz),s,r])}n.sort((s,r)=>s[0]-r[0]);for(let[,s,r]of n)if(Vt.gardenRoom(s.i,r,i,t))return{tile:s.i,area:r,t:s,here:!1};return null}function Mx(i=Y.focusMin,t=Y.grow==="flower"){if(t){let n=Math.max(1,Math.ceil(i/30));return n>1?`${n} flower patches, one after another`:i<30?"A small flower patch":"A flower patch"}if(i<20)return"A shrub (20 min or more grows a tree)";let e=Math.floor(i/20)-1;return"A tree"+(e>0?` and ${e} shrub${e>1?"s":""} beside it`:"")+(i>=60?", grown big":"")}function pu(i,t,e,n,s,r){let a=document.createElement("button");if(a.className="kind hit"+(t===s?" sel":""),n){let l=new Image;l.src=n,a.appendChild(l)}else{let l=document.createElement("i");l.textContent="?",a.appendChild(l)}let o=document.createElement("span");o.textContent=e,a.appendChild(o),a.onclick=()=>r(t),i.appendChild(a)}function Hi(){let i=st("durs");i.innerHTML="";for(let a of yx){let o=document.createElement("button");o.className="hit"+(a===Y.focusMin?" sel":""),o.textContent=a,o.onclick=()=>{Y.focusMin=a,At.set("focusMin",a),Hi()},i.appendChild(o)}En(st("segGrow"),[["tree","Trees"],["flower","Flowers"]],Y.grow,a=>{Y.grow=a,At.set("grow",a),Hi()}),En(st("segClim"),rr[rc()].map((a,o)=>[o,a]),Pa(),a=>{Y.clim=a,Hi()});let t=Y.grow==="flower",e=Cu(),n=Pu(),s=st("kinds");s.innerHTML="",pu(s,-1,"Random",null,n,a=>{Y.choice[ba()]=a,At.set("choice",Y.choice),Hi()});for(let a of e)pu(s,a,Au(t,a),et.thumb(t?"flower":"tree",a),n,o=>{Y.choice[ba()]=o,At.set("choice",Y.choice),Hi()});st("kindNote").textContent=e.length?n<0?"Random can find new kinds; longer focus makes rare ones likelier.":"":"Random finds new kinds. Kinds you have found can be picked here.";let r=_x(rc(),Y.focusMin);Y.spot=r,st("whatText").textContent=Mx(),st("whereText").textContent=r?r.here?`Here, in ${r.t.name}`:`The nearest free ground, in ${r.t.name}`:"No room left for this: add land on the Map",st("bStart").disabled=!r}st("bFocus").onclick=()=>{if(Y.showcase){Tn("This is the showcase: switch to Mine in the Menu to plant",2400);return}Y.clim=null,Hi(),Is("sFocus")};var Mt=null;function Cs(i=performance.now()){return Mt?Mt.acc+(Mt.runFrom!=null?i-Mt.runFrom:0):0}var ac=null;async function Iu(){try{ac=await navigator.wakeLock?.request("screen")}catch{}}st("bStart").onclick=()=>{let i=Y.spot;i&&(Yn(),Lu({g:[i.t.gx,i.t.gz],a:i.area,kind:rc(),bio:Pa(),min:Y.focusMin,seed:Math.random()*2147483647|0,main:Pu(),acc:0}))};function Ia(){Mt&&!Mt.done&&At.set("focus",{...Mt.P,acc:Cs()})}function Lu(i){let t=hx(i.g[0],i.g[1]);if(t<0)return At.set("focus",null),!1;if(i.yaw==null){let e=et.areaCentre(t,i.a);i.yaw=et.bestYaw(e.x,e.z,i.kind?2.5:4)}return Vt.gardenStart(t,i.a,i.kind,i.bio,i.min,i.seed,i.yaw+Math.PI)?(i.main>=0&&Vt.gardenSetMain(i.main),Mt={P:i,total:i.min*6e4,acc:i.acc||0,runFrom:performance.now(),done:!1,saved:{...et.goal},lastSync:-1},Vt.gardenUpdate(Mt.acc/6e4),et.syncGarden(Vt.plants()),Ia(),Y.page="focus",st("forest").classList.remove("on"),st("focus").classList.add("on"),st("fOf").textContent=`of ${i.min} min`,st("fNote").textContent=Du(),Nu(!0),et.occlude=!0,Mt.lamp=et.night>.35,et.showLamp(Mt.lamp,Mt.view),_n(!0),Iu(),La(),!0):(At.set("focus",null),Tn("No room there any more"),!1)}function mu(){return Vt.plants().find(i=>i.flags&128&&!(i.flags&4))}function Du(){let i=Mt.P.kind===1,t=i&&Uu()||mu(),e=t?Au(i,t.sp):i?"Flowers":"A tree";return i?`${e} coming up here`:`${e} growing here`}function Nu(i){let t=Vt.gardenView();Mt.view=t;let e=et.goal,n=Uu(t);if(t.flower){let s=n?Vt.patchSize(n.sp,n.minutes,n.seed).r:.8,r=n?et.flowers.kinds[n.sp].height:.4;Object.assign(e,{tx:t.x,tz:t.z,dist:2.4+2.2*s+2*r,pitch:.72,lift:.3*r})}else{let s=2.6+1.8*t.h;Object.assign(e,{tx:t.x,tz:t.z,dist:s,pitch:.5,lift:.4*t.h})}i&&(e.yaw=Mt.P.yaw),et.clearing(t.x,t.z,t.flower?0:.25+.06*t.h)}function Uu(i=Vt.gardenView()){return Vt.plants().find(t=>t.flags&128&&Math.abs(t.x-i.x)<.02&&Math.abs(t.z-i.z)<.02)}var ar=null;function La(){clearTimeout(ar),!(!Mt||Mt.runFrom==null)&&(ar=setTimeout(()=>{Mt&&!Mt.done&&Cs()>=Mt.total?Fu():La()},Math.max(50,Mt.total-Cs()+30)))}document.addEventListener("visibilitychange",()=>{if(!Mt||Mt.done)return;let i=performance.now();document.hidden?(Mt.runFrom!=null&&(Mt.acc+=i-Mt.runFrom,Mt.runFrom=null),clearTimeout(ar),Ia()):(Mt.runFrom=i,Iu(),La())});addEventListener("pagehide",Ia);function wx(i){let t=Cs(i),e=Math.min(1,t/Mt.total),n=Math.floor(Math.min(t,Mt.total)/1e3);if(st("fElapsed").textContent=`${String(Math.floor(n/60)).padStart(2,"0")}:${String(n%60).padStart(2,"0")}`,st("fPct").textContent=Math.floor(e*100)+"%",st("fBar").style.width=(e*100).toFixed(1)+"%",i-Mt.lastSync>200){Mt.lastSync=i;let s=Mt.view&&Mt.view.x+","+Mt.view.z;Vt.gardenUpdate(t/6e4),et.syncGarden(Vt.plants());let r=Vt.gardenView();r.x+","+r.z!==s&&(Nu(!1),st("fNote").textContent=Du(),Mt.lamp&&et.showLamp(!0,Mt.view)),i-(Mt.lastSave||0)>5e3&&(Mt.lastSave=i,Ia())}!Mt.done&&t>=Mt.total&&Fu()}function Fu(){if(!Mt||Mt.done)return;Mt.done=!0,clearTimeout(ar),Mt.runFrom!=null&&(Mt.acc+=performance.now()-Mt.runFrom,Mt.runFrom=null),$u();let i=Ma(),t=js(As()),e=As()>=3;Vt.gardenUpdate(Mt.P.min+1);let n=Vt.plants().filter(c=>c.flags&128),s=n.find(c=>!(c.flags&4));Vt.gardenFinish(Math.floor(Date.now()/1e3)),et.syncGarden(Vt.plants()),ux(),At.set("focus",null),Y.totalMs+=Mt.total,At.set("totalMs",Y.totalMs),Y.sessions.push({t:Date.now(),m:Mt.P.min,k:Mt.P.kind,sp:s?s.sp:-1}),At.set("sessions",Y.sessions.slice(-2e3)),et.occlude=!1,et.clearing(0,0,0);let r=Ma(),a=[];for(let[c]of r.t)i.t.has(c)||a.push(et.species[c].name);for(let[c]of r.f)i.f.has(c)||a.push(et.flowers.kinds[c].name);Object.assign(et.goal,{dist:26,pitch:.85,lift:0}),Ox();let o=bx(Mt.P.kind===1,n),h=js(As())>t?t?" Another deer has joined the herd.":" A deer has come to live in your forest.":!e&&As()>=3?" Birds have started to visit.":"";setTimeout(()=>{st("doneTitle").textContent=a.length?"A new kind!":"Planted",st("doneText").textContent=`${o} \xB7 ${Mt.P.min} min.`+(a.length?` ${a.join(", ")} ${a.length>1?"are":"is"} new in your album.`:" It now stands in your forest.")+h,Is("sDone")},2600)}function bx(i,t){if(i){let s=[...new Set(t.map(r=>et.flowers.kinds[r.sp].name))];return t.length>1?`${t.length} flower patches (${s.join(", ")})`:`A patch of ${s[0]}`}let e=t.find(s=>!(s.flags&4)),n=t.length-1;return(e?et.species[e.sp].name:"A tree")+(n>0?` with ${n} shrub${n>1?"s":""}`:"")}st("bDone").onclick=()=>{Yn(),zu()};function zu(){Mt=null,ac?.release?.(),ac=null,Y.page="forest",et.occlude=!1,et.showLamp(!1),et.clearing(0,0,0),st("focus").classList.remove("on"),st("forest").classList.add("on"),et.goal.lift=0,et.goal.dist<30&&(et.goal.dist=40,et.goal.pitch=.6),Ra(),_n(!0)}var Sa=null,Ou=0,or=st("bGive");or.addEventListener("pointerdown",i=>{or.setPointerCapture(i.pointerId),Ou=performance.now(),Sa=requestAnimationFrame(ku)});function ku(){let i=(performance.now()-Ou)/2e3;if(st("giveFill").style.width=Math.min(100,i*100)+"%",i>=1){Da(),Sx();return}Sa=requestAnimationFrame(ku)}function Da(){cancelAnimationFrame(Sa),Sa=null,st("giveFill").style.width="0"}or.addEventListener("pointerup",Da);or.addEventListener("pointercancel",Da);or.addEventListener("pointerleave",Da);function Sx(){Mt&&(clearTimeout(ar),Vt.gardenAbandon(),et.syncGarden(Vt.plants()),At.set("focus",null),Tn(Mt.P.kind?"The flowers are gone":"The sapling is gone"),zu())}var gu=["Lowland","Low hills","Upland","Highland"];Y.albumTab="tree";var ir=[],Ea=0,Ex="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";function Tx(i,t,e,n){ir.push([i,t,e,n]),Ea||(Ea=requestAnimationFrame(Bu))}function Bu(){Ea=0;let i=performance.now();for(;ir.length&&performance.now()-i<12;){let[t,e,n,s]=ir.shift();t.isConnected&&(t.src=et.thumb(e,n,s))}ir.length&&(Ea=requestAnimationFrame(Bu))}function Ax(i){if(i==="flower")return et.flowers.kinds.map(e=>({id:e.f,fl:!0,name:e.name,cn:e.cn,clim:[e.biome],rar:e.rarity})).sort((e,n)=>e.clim[0]-n.clim[0]||e.rar-n.rar);let t=i==="shrub";return et.species.filter(e=>e.shrub===t).map(e=>({id:e.sp,fl:!1,shrub:t,name:e.name,cn:e.cn,clim:[0,1,2].filter(n=>e.biomes>>n&1),rar:e.rarity})).sort((e,n)=>e.clim[0]-n.clim[0]||e.rar-n.rar||e.id-n.id)}function Vu(){let i=Ma(),t=et.species.length,e=et.flowers.kinds.length;st("albumCount").textContent=`${i.t.size+i.f.size} of ${t+e} found`,En(st("segAlbum"),[["tree","Trees"],["shrub","Shrubs"],["flower","Flowers"]],Y.albumTab,r=>{Y.albumTab=r,Vu()});let n=st("albumGrid");n.innerHTML="",ir=[];let s=-1;for(let r of Ax(Y.albumTab)){if(r.clim[0]!==s){s=r.clim[0];let c=document.createElement("div");c.className="ghead",c.textContent=rr[r.fl?1:0][s],n.appendChild(c)}let a=(r.fl?i.f:i.t).get(r.id)||0,o=document.createElement("button");o.className="cell hit"+(a?"":" unk");let l=new Image;l.alt="",l.src=Ex,o.appendChild(l),Tx(l,r.fl?"flower":"tree",r.id,!a);let h=document.createElement("span");if(h.textContent=a?r.name:"?",o.appendChild(h),a){let c=document.createElement("b");c.textContent=a,o.appendChild(c)}o.onclick=()=>Rx(r,a),n.appendChild(o)}st("albumDetail").classList.remove("on")}function Rx(i,t){let e=st("albumDetail");st("kImg").src=et.thumb(i.fl?"flower":"tree",i.id,!t),st("kName").textContent=t?i.name:"Not found yet",st("kCn").textContent=t?i.cn:"";let n=i.clim.map(s=>rr[i.fl?1:0][s]).join(" \xB7 ");st("kInfo").textContent=t?`${du[i.rar]||""} ${i.fl?"flower":i.shrub?"shrub":"tree"} \xB7 ${n}. You have grown ${t}${i.fl?t>1?" patches":" patch":""}.`:`${du[i.rar]||""} \xB7 ${n}. Grow ${i.fl?"flowers":i.shrub?"shrubs (under 20 min)":"trees (20 min or more)"} with Random in this climate to find it${i.rar?"; longer focus makes it likelier":""}.`,st("kGrow").style.display=t&&!Y.showcase?"":"none",st("kGrow").onclick=()=>{Y.grow=i.fl?"flower":"tree";let s=Ru();Y.clim=i.clim.includes(s)?s:i.clim[0],!i.fl&&i.shrub&&Y.focusMin>=20&&(Y.focusMin=15),!i.fl&&!i.shrub&&Y.focusMin<20&&(Y.focusMin=25),At.set("focusMin",Y.focusMin),At.set("grow",Y.grow),Y.choice[ba()]=i.id,At.set("choice",Y.choice),Hi(),Is("sFocus")},e.classList.add("on")}st("kBack").onclick=()=>st("albumDetail").classList.remove("on");st("bAlbum").onclick=()=>{Vu(),Is("sAlbum")};st("bAlbumClose").onclick=Yn;var vu=[[3,2],[2,1],[1,1],[0,1],[3,2],[0,1],[3,2],[0,1]],je=16,qn=null,un=!1,Gi=-1,sr=new Map;function Cx(i){let t=i.gx+","+i.gz+":"+i.templ+":"+Y.plants.length;if(sr.has(t))return sr.get(t);let e=32,n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d"),r=s.createImageData(e,e),a=[[.36,.66,.24],[.4,.64,.28],[.31,.53,.36]][i.biome]||[.4,.64,.28];for(let o=0;o<e;o++)for(let l=0;l<e;l++){let h=i.gx*32+l+.5,c=i.gz*32+o+.5,u=et.groundY(h,c),d=et.surfaceY(h,c),f=et.at(h,c),g;if(d>u+.04){let m=Math.min(1,(d-u)/1.5);g=[.38-.2*m,.62-.22*m,.78-.12*m]}else{let m=Math.max(-1,Math.min(1,(et.groundY(h-1,c-1)-u)*.9)),p=f?Math.max(0,Math.min(1,(f.soil-.1)*2.5+(et.slope(h,c)-.7))):0;g=a.map((x,_)=>(x*(1-p)+[.55,.54,.5][_]*p)*(1+.05*(u-8)*.25)*(1-.28*m))}let v=(o*e+l)*4;r.data[v]=g[0]*255,r.data[v+1]=g[1]*255,r.data[v+2]=g[2]*255,r.data[v+3]=255}s.putImageData(r,0,0),s.fillStyle="rgba(20,52,24,.85)";for(let o of Vt.plants())o.tile===i.i&&!(o.flags&1)&&s.fillRect(Math.floor(o.x-i.gx*32),Math.floor(o.z-i.gz*32),1,1);s.fillStyle="rgba(236,140,190,.9)";for(let o of Vt.plants())o.tile===i.i&&o.flags&1&&s.fillRect(Math.floor(o.x-i.gx*32),Math.floor(o.z-i.gz*32),1,1);return sr.set(t,n),n}var Ta=(i,t)=>et.land.tiles.find(e=>e.gx===i&&e.gz===t);function Hu(i,t){return i<0||t<0||i>=je||t>=je||Ta(i,t)?!1:[[1,0],[-1,0],[0,1],[0,-1]].some(([e,n])=>Ta(i+e,t+n))}var Px=(i,t)=>[0,1,2,3,4,5,6,7].filter(e=>Vt.fits(i,t,e));function Ix(){return Math.floor(Xe.w>Xe.h?Math.min(Xe.h-100,Xe.w-330,460):Math.min(Xe.w-68,460))}var Xn={x0:0,z0:0,n:je};function Lx(){let i=et.land.tiles;if(!i.length)return{x0:0,z0:0,n:je};let t=Math.min(...i.map(a=>a.gx))-2,e=Math.max(...i.map(a=>a.gx))+2,n=Math.min(...i.map(a=>a.gz))-2,s=Math.max(...i.map(a=>a.gz))+2,r=Math.min(je,Math.max(7,e-t+1,s-n+1));return t=Math.max(0,Math.min(je-r,Math.round((t+e+1-r)/2))),n=Math.max(0,Math.min(je-r,Math.round((n+s+1-r)/2))),{x0:t,z0:n,n:r}}function Gu(){Xn=Lx();let i=st("mapCv"),t=Ix(),e=Math.min(3,devicePixelRatio||1),n=t/Xn.n;i.style.width=i.style.height=t+"px",i.nextElementSibling.style.height=Xe.w>Xe.h?t+"px":"",i.width=i.height=Math.round(t*e);let s=i.getContext("2d");s.setTransform(e,0,0,e,0,0),s.imageSmoothingEnabled=!1,s.fillStyle="#0d1412",s.fillRect(0,0,t,t),s.strokeStyle="rgba(255,255,255,.06)",s.lineWidth=1,s.translate(-Xn.x0*n,-Xn.z0*n);for(let o=1;o<je;o++)s.beginPath(),s.moveTo(o*n,0),s.lineTo(o*n,je*n),s.moveTo(0,o*n),s.lineTo(je*n,o*n),s.stroke();for(let o of et.land.tiles)s.drawImage(Cx(o),o.gx*n,o.gz*n,n,n);if(!Y.showcase&&!un){s.setLineDash([3,3]),s.strokeStyle="rgba(200,240,190,.45)",s.fillStyle="rgba(200,240,190,.7)",s.font=`${Math.round(n*.6)}px -apple-system,sans-serif`,s.textAlign="center",s.textBaseline="middle";for(let o=0;o<je;o++)for(let l=0;l<je;l++)Hu(l,o)&&(s.strokeRect(l*n+2.5,o*n+2.5,n-5,n-5),s.fillText("+",l*n+n/2,o*n+n/2+1));s.setLineDash([])}let r=et.goal.tx/32*n,a=et.goal.tz/32*n;s.fillStyle="#fff",s.beginPath(),s.arc(r,a,Math.max(2.5,n*.12),0,7),s.fill(),qn&&(s.strokeStyle="#ffe27a",s.lineWidth=2,s.strokeRect(qn[0]*n+1,qn[1]*n+1,n-2,n-2)),Wu()}function Wu(){let i=st("mapPanel");i.innerHTML="";let t=(l,h,c)=>{let u=document.createElement(l);return h&&(u.className=h),c!=null&&(u.textContent=c),i.appendChild(u),u};if(un&&t("div","small big","Choose the land for your forest. You can add more land next to it later, on the Map."),!qn){t("div","small big",Y.showcase?"The showcase world. Tap a tile to go there.":"Tap a tile to go there, or a + to add land next to yours.");return}let[e,n]=qn,s=Ta(e,n);if(s&&!un){t("h4","",s.name);let[l]=vu[s.templ]||[0],h=Vt.plants().filter(d=>d.tile===s.i),c=h.filter(d=>!(d.flags&1)).length;t("div","small big",`${gu[l]} \xB7 ${rr[0][s.biome]} \xB7 ${c} trees and shrubs${h.length-c?`, ${h.length-c} flower patches`:""}`);let u=t("button","primary go hit","Go there");u.onclick=()=>{Yn(),Object.assign(et.goal,{tx:s.gx*32+16,tz:s.gz*32+16,dist:Math.max(et.goal.dist,34),lift:0})};return}let r=un?[0,1,2,3,4,5,6,7]:Px(e,n);if(!r.length){t("div","small big","No style of land fits here (the neighbours are too high or too low).");return}r.includes(Gi)||(Gi=r.includes(2)?2:r[0]),t("h4","",un?"Your first land":"New land here");let a=t("div","styles");for(let l of r){let[h,c]=vu[l],u=document.createElement("button");u.className="hit"+(l===Gi?" sel":""),u.innerHTML="<b></b><span></span>",u.children[0].textContent=Vt.templName(l),u.children[1].textContent=`${gu[h]} \xB7 ${rr[0][c]}`,u.onclick=()=>{Gi=l,Wu()},a.appendChild(u)}let o=t("button","primary go hit",un?"Start here":"Add this land");o.onclick=()=>Dx(e,n,Gi)}function Dx(i,t,e){let n=Math.random()*65535|0|1,s=un;s?(Y.world=[[i,t,e,n]],un=!1,At.set("firstDone",!0)):Y.world.push([i,t,e,n]),At.set("world",Y.world),Yn(),Nx(!s),Object.assign(et.goal,{tx:i*32+16,tz:t*32+16,dist:44,pitch:.6,lift:0}),Tn(`${Vt.templName(e)} added`,1800)}function Nx(i){et.resetPlants(),sr.clear(),_a(Y.world),et.setWorld(i),lc(),et.syncGarden(Vt.plants()),Ra()}st("mapCv").addEventListener("pointerdown",i=>{let t=st("mapCv"),e=t.getBoundingClientRect(),n=t.offsetWidth,[s,r]=nr(i.clientX-(e.left+e.width/2),i.clientY-(e.top+e.height/2)),a=Xn.x0+Math.floor((s+n/2)/n*Xn.n),o=Xn.z0+Math.floor((r+n/2)/n*Xn.n);a<0||o<0||a>=je||o>=je||un||(Ta(a,o)||!Y.showcase&&Hu(a,o)?(qn=[a,o],Gi=-1):qn=null,Gu())});function Xu(i=!1){if(un=i,i)qn=[Y.world[0][0],Y.world[0][1]];else{let t=et.areaAt(et.goal.tx,et.goal.tz);qn=t?[t.t.gx,t.t.gz]:null}Gi=i?Y.world[0][2]:-1,st("mapTitle").textContent=i?"Welcome to Focus Forest":"Map",Is("sMap"),Gu()}st("bMap").onclick=()=>Xu(!1);st("bMapClose").onclick=()=>{un&&(un=!1,At.set("firstDone",!0)),Yn()};function qu(){return{app:"Focus Forest",v:nc,saved:new Date().toISOString(),world:Y.world,plants:Y.plants,totalMs:Y.totalMs,sessions:Y.sessions,choice:Y.choice}}async function Ux(){let i=`focus-forest-${new Date().toISOString().slice(0,10)}.json`,t=new Blob([JSON.stringify(qu())],{type:"application/json"});try{let n=new File([t],i,{type:"application/json"});if(navigator.canShare?.({files:[n]})){await navigator.share({files:[n]}),At.set("lastBackup",Date.now()),Tn("Saved a copy");return}}catch(n){if(n.name==="AbortError")return}let e=document.createElement("a");e.href=URL.createObjectURL(t),e.download=i,document.body.appendChild(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3),At.set("lastBackup",Date.now()),Tn("Saved a copy")}var Na=null;async function Fx(i){let t=null;try{t=JSON.parse(await i.text())}catch{}if(!t||t.app!=="Focus Forest"||!Array.isArray(t.world)||!Array.isArray(t.plants)||!t.world.length){Tn("That is not a Focus Forest copy",2200);return}Na=t,hn()}function zx(){let i=Na;i&&(At.set("before-restore",qu()),At.set("world",i.world),At.set("plants",i.plants),At.set("totalMs",i.totalMs||0),At.set("sessions",i.sessions||[]),At.set("choice",i.choice||{}),At.set("focus",null),At.set("firstDone",!0),location.reload())}st("bBackup").onclick=Ux;st("bRestore").onclick=()=>st("fileIn").click();st("fileIn").onchange=i=>{let t=i.target.files[0];i.target.value="",t&&Fx(t)};st("bRestoreYes").onclick=zx;st("bRestoreNo").onclick=()=>{Na=null,hn()};navigator.storage?.persist?.().catch(()=>{});var Ps=!1,Yu=null;st("bDark").onclick=()=>{Ps=!0,st("dark").classList.add("on"),Y.sleep==="dim"&&Ku()};function Ku(){if(!Ps)return;let i=st("dimText");i.textContent=Math.floor(Cs()/6e4)+" min",i.style.left=40+Math.random()*(innerWidth-140)+"px",i.style.top=innerHeight*.55+Math.random()*innerHeight*.3+"px",Yu=setTimeout(Ku,6e4-Cs()%6e4+50)}function $u(){Ps&&(Ps=!1,clearTimeout(Yu),st("dark").classList.remove("on"),st("dimText").textContent="",fc())}st("dark").addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),$u()});var Wn=null;addEventListener("pointerdown",()=>{if(Wn)Wn.state==="suspended"&&Wn.resume();else try{Wn=new(window.AudioContext||window.webkitAudioContext)}catch{}},{capture:!0});function Ox(){if(!Wn)return;let i=Wn.currentTime;[[784,0],[988,.18],[1319,.36]].forEach(([t,e])=>{let n=Wn.createOscillator(),s=Wn.createGain();n.type="sine",n.frequency.value=t,s.gain.setValueAtTime(0,i+e),s.gain.linearRampToValueAtTime(.18,i+e+.02),s.gain.exponentialRampToValueAtTime(.001,i+e+1.2),n.connect(s).connect(Wn.destination),n.start(i+e),n.stop(i+e+1.3)})}var lr=performance.now(),tc=0,ec=lr;var er=0,xa=0,ya=0,Aa=performance.now()+6e3;et.setLightQ(0);var kx=At.get("guard",!0);function Bx(i,t){if(!kx||i<Aa||t>.09){er=0,xa=0;return}if(er+=t,xa++,er<2)return;let e=xa/er;er=0,xa=0,ya=e<54?ya+1:0,ya>=2&&et.lightQ<3&&(et.setLightQ(et.lightQ+1),ya=0,Aa=i+3e3)}window.addEventListener("resize",()=>{Aa=performance.now()+4e3});var oc=!1;function fc(){!oc&&!Ps&&!document.hidden&&(oc=!0,lr=performance.now(),Aa=lr+3e3,requestAnimationFrame(Zu))}document.addEventListener("visibilitychange",fc);function Zu(i){if(Ps||document.hidden){oc=!1;return}requestAnimationFrame(Zu);let t=Math.min(.1,(i-lr)/1e3);if(lr=i,Mt&&!Mt.done&&(wx(i),qe.size===0&&(et.goal.yaw+=t*.035)),gx(i),et.update(t,i/1e3),tc++,Bx(i,t),i-ec>500){cc(),Mt&&!Mt.done&&!Mt.lamp&&et.night>.35&&(Mt.lamp=!0,et.showLamp(!0,Mt.view));let e=Vt.tileAt(et.cam.tx,et.cam.tz),n=e>=0?et.land.tiles.find(r=>r.i===e):null,s=n?n.name:"";st("tileName").textContent!==s&&(st("tileName").textContent=s),Y.showFps&&(st("fps").textContent=`${Math.round(tc*1e3/(i-ec))} fps \xB7 frame ${(et.gpuMs||0).toFixed(1)} ms of 16.7 \xB7 light ${["full","-1","-2","-3"][et.lightQ]} \xB7 ${et.size[0]}\xD7${et.size[1]}`),tc=0,ec=i}}_n(!1);fc();if("serviceWorker"in navigator&&(location.hostname.endsWith("github.io")||location.search.includes("sw"))){navigator.serviceWorker.register("sw.js").catch(()=>{});let i=!1,t=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{i=t}),document.addEventListener("visibilitychange",()=>{i&&!document.hidden&&!Mt&&!document.querySelector(".sheet.on")&&location.reload()})}if(!At.get("firstDone",!1)&&!Y.plants.length)setTimeout(()=>Xu(!0),500);else{let i=At.get("focus",null);i&&Lu(i)&&Tn("Your focus goes on",2200)}window.__ff={S:Y,scene:et,core:Vt,relayout:_n,loadWorld:_u,Group:Bi,get F(){return Mt},MV:()=>Xn,skip(i){Mt&&(Mt.acc+=i,La())}};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
