var Ll="170";var of=0,Sc=1,lf=2;var bh=1,cf=2,Vn=3,fi=0,Xe=1,Se=2,hi=0,ls=1,Ws=2,Ec=3,Tc=4,hf=5,Li=100,uf=101,ff=102,df=103,pf=104,mf=200,gf=201,vf=202,xf=203,vo=204,xo=205,yf=206,_f=207,Mf=208,wf=209,bf=210,Sf=211,Ef=212,Tf=213,Af=214,yo=0,_o=1,Mo=2,fs=3,wo=4,bo=5,So=6,Eo=7,Sh=0,Rf=1,Cf=2,ui=0,Pf=1,If=2,Lf=3,Df=4,Nf=5,Uf=6,Ff=7;var Eh=300,ds=301,ps=302,To=303,Ao=304,ea=306,Ro=1e3,Ui=1001,Co=1002,Le=1003,zf=1004;var fr=1005;var We=1006,Ba=1007;var Fi=1008;var qn=1009,Th=1010,Ah=1011,Xs=1012,Dl=1013,pn=1014,Gn=1015,Vi=1016,Nl=1017,Ul=1018,ms=1020,Rh=35902,Ch=1021,Ph=1022,bn=1023,Ih=1024,Lh=1025,cs=1026,gs=1027,Dh=1028,Fl=1029,Nh=1030,zl=1031;var kl=1033,Nr=33776,Ur=33777,Fr=33778,zr=33779,Po=35840,Io=35841,Lo=35842,Do=35843,No=36196,Uo=37492,Fo=37496,zo=37808,ko=37809,Oo=37810,Bo=37811,Vo=37812,Ho=37813,Go=37814,Wo=37815,Xo=37816,qo=37817,Yo=37818,Ko=37819,$o=37820,Zo=37821,kr=36492,Jo=36494,jo=36495,Uh=36283,Qo=36284,tl=36285,el=36286;var Or=2300,nl=2301,Va=2302,Ac=2400,Rc=2401,Cc=2402;var kf=3200,Of=3201;var Bf=0,Vf=1,li="",dn="srgb",gi="srgb-linear",na="linear",ge="srgb";var Yi=7680;var Pc=519,Hf=512,Gf=513,Wf=514,Fh=515,Xf=516,qf=517,Yf=518,Kf=519,Ic=35044,vi=35048;var Lc="300 es",Wn=2e3,Br=2001,di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},He=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ha=Math.PI/180,il=180/Math.PI;function $s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(He[i&255]+He[i>>8&255]+He[i>>16&255]+He[i>>24&255]+"-"+He[t&255]+He[t>>8&255]+"-"+He[t>>16&15|64]+He[t>>24&255]+"-"+He[e&63|128]+He[e>>8&255]+"-"+He[e>>16&255]+He[e>>24&255]+He[n&255]+He[n>>8&255]+He[n>>16&255]+He[n>>24&255]).toLowerCase()}function Qe(i,t,e){return Math.max(t,Math.min(e,i))}function $f(i,t){return(i%t+t)%t}function Ga(i,t,e){return(1-e)*i+e*t}function Fs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function je(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var ie=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},$t=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],_=s[4],y=s[7],P=s[2],S=s[5],E=s[8];return r[0]=a*v+o*x+l*P,r[3]=a*m+o*_+l*S,r[6]=a*p+o*y+l*E,r[1]=c*v+h*x+u*P,r[4]=c*m+h*_+u*S,r[7]=c*p+h*y+u*E,r[2]=f*v+d*x+g*P,r[5]=f*m+d*_+g*S,r[8]=f*p+d*y+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Wa.makeScale(t,e)),this}rotate(t){return this.premultiply(Wa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Wa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Wa=new $t;function zh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Vr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Zf(){let i=Vr("canvas");return i.style.display="block",i}var Dc={};function Vs(i){i in Dc||(Dc[i]=!0,console.warn(i))}function Jf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function jf(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Qf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var oe={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ge&&(i.r=Xn(i.r),i.g=Xn(i.g),i.b=Xn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ge&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===li?na:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nc=[.64,.33,.3,.6,.15,.06],Uc=[.2126,.7152,.0722],Fc=[.3127,.329],zc=new $t().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),kc=new $t().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);oe.define({[gi]:{primaries:Nc,whitePoint:Fc,transfer:na,toXYZ:zc,fromXYZ:kc,luminanceCoefficients:Uc,workingColorSpaceConfig:{unpackColorSpace:dn},outputColorSpaceConfig:{drawingBufferColorSpace:dn}},[dn]:{primaries:Nc,whitePoint:Fc,transfer:ge,toXYZ:zc,fromXYZ:kc,luminanceCoefficients:Uc,outputColorSpaceConfig:{drawingBufferColorSpace:dn}}});var Ki,sl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ki===void 0&&(Ki=Vr("canvas")),Ki.width=t.width,Ki.height=t.height;let n=Ki.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ki}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Vr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},td=0,Hr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:td++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xa(s[a].image)):r.push(Xa(s[a]))}else r=Xa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ed=0,an=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ui,s=Ui,r=We,a=Fi,o=bn,l=qn,c=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ed++}),this.uuid=$s(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new ie(0,0),this.repeat=new ie(1,1),this.center=new ie(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new $t,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ro:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ro:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};an.DEFAULT_IMAGE=null;an.DEFAULT_MAPPING=Eh;an.DEFAULT_ANISOTROPY=1;var Re=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(d+1)/2,P=(p+1)/2,S=(h+f)/4,E=(u+v)/4,A=(g+m)/4;return _>y&&_>P?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=E/n):y>P?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=A/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=E/r,s=A/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends di{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Re(0,0,t,e),this.scissorTest=!1,this.viewport=new Re(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:We,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new an(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Hr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Oe=class extends rl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Gr=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var al=class extends an{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Le,this.minFilter=Le,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*v,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let P=Math.sqrt(_),S=Math.atan2(P,p*x);m=Math.sin(m*S)/P,o=Math.sin(o*S)/P}let y=o*x;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+v*y,m===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Qe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qa.copy(this).projectOnVector(t),this.sub(qa)}reflect(t){return this.sub(qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Qe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qa=new D,Oc=new Cn,zi=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),dr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),dr.copy(n.boundingBox)),dr.applyMatrix4(t.matrixWorld),this.union(dr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(zs),pr.subVectors(this.max,zs),$i.subVectors(t.a,zs),Zi.subVectors(t.b,zs),Ji.subVectors(t.c,zs),ni.subVectors(Zi,$i),ii.subVectors(Ji,Zi),Ei.subVectors($i,Ji);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-Ei.z,Ei.y,ni.z,0,-ni.x,ii.z,0,-ii.x,Ei.z,0,-Ei.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-Ei.y,Ei.x,0];return!Ya(e,$i,Zi,Ji,pr)||(e=[1,0,0,0,1,0,0,0,1],!Ya(e,$i,Zi,Ji,pr))?!1:(mr.crossVectors(ni,ii),e=[mr.x,mr.y,mr.z],Ya(e,$i,Zi,Ji,pr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Fn=[new D,new D,new D,new D,new D,new D,new D,new D],_n=new D,dr=new zi,$i=new D,Zi=new D,Ji=new D,ni=new D,ii=new D,Ei=new D,zs=new D,pr=new D,mr=new D,Ti=new D;function Ya(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ti.fromArray(i,r);let o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=t.dot(Ti),c=e.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var nd=new zi,ks=new D,Ka=new D,qs=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):nd.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;ks.subVectors(t,this.center);let e=ks.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(ks,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(ks.copy(t.center).add(Ka)),this.expandByPoint(ks.copy(t.center).sub(Ka))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},zn=new D,$a=new D,gr=new D,si=new D,Za=new D,vr=new D,Ja=new D,ol=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,zn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=zn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(zn.copy(this.origin).addScaledVector(this.direction,e),zn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$a.copy(t).add(e).multiplyScalar(.5),gr.copy(e).sub(t).normalize(),si.copy(this.origin).sub($a);let r=t.distanceTo(e)*.5,a=-this.direction.dot(gr),o=si.dot(this.direction),l=-si.dot(gr),c=si.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($a).addScaledVector(gr,f),d}intersectSphere(t,e){zn.subVectors(t.center,this.origin);let n=zn.dot(this.direction),s=zn.dot(zn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,zn)!==null}intersectTriangle(t,e,n,s,r){Za.subVectors(e,t),vr.subVectors(n,t),Ja.crossVectors(Za,vr);let a=this.direction.dot(Ja),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;si.subVectors(this.origin,t);let l=o*this.direction.dot(vr.crossVectors(si,vr));if(l<0)return null;let c=o*this.direction.dot(Za.cross(si));if(c<0||l+c>a)return null;let h=-o*si.dot(Ja);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},le=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),a=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(id,t,sd)}lookAt(t,e,n){let s=this.elements;return sn.subVectors(t,e),sn.lengthSq()===0&&(sn.z=1),sn.normalize(),ri.crossVectors(n,sn),ri.lengthSq()===0&&(Math.abs(n.z)===1?sn.x+=1e-4:sn.z+=1e-4,sn.normalize(),ri.crossVectors(n,sn)),ri.normalize(),xr.crossVectors(sn,ri),s[0]=ri.x,s[4]=xr.x,s[8]=sn.x,s[1]=ri.y,s[5]=xr.y,s[9]=sn.y,s[2]=ri.z,s[6]=xr.z,s[10]=sn.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],_=n[7],y=n[11],P=n[15],S=s[0],E=s[4],A=s[8],b=s[12],M=s[1],C=s[5],I=s[9],z=s[13],k=s[2],U=s[6],N=s[10],q=s[14],H=s[3],Q=s[7],it=s[11],at=s[15];return r[0]=a*S+o*M+l*k+c*H,r[4]=a*E+o*C+l*U+c*Q,r[8]=a*A+o*I+l*N+c*it,r[12]=a*b+o*z+l*q+c*at,r[1]=h*S+u*M+f*k+d*H,r[5]=h*E+u*C+f*U+d*Q,r[9]=h*A+u*I+f*N+d*it,r[13]=h*b+u*z+f*q+d*at,r[2]=g*S+v*M+m*k+p*H,r[6]=g*E+v*C+m*U+p*Q,r[10]=g*A+v*I+m*N+p*it,r[14]=g*b+v*z+m*q+p*at,r[3]=x*S+_*M+y*k+P*H,r[7]=x*E+_*C+y*U+P*Q,r[11]=x*A+_*I+y*N+P*it,r[15]=x*b+_*z+y*q+P*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+v*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,_=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,y=h*v*c-g*u*c+g*o*d-a*v*d-h*o*p+a*u*p,P=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,S=e*x+n*_+s*y+r*P;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=x*E,t[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*E,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*E,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*E,t[4]=_*E,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*E,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*E,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*E,t[8]=y*E,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*p-e*u*p)*E,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*E,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*E,t[12]=P*E,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*E,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*E,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,v=a*h,m=a*u,p=o*u,x=l*c,_=l*h,y=l*u,P=n.x,S=n.y,E=n.z;return s[0]=(1-(v+p))*P,s[1]=(d+y)*P,s[2]=(g-_)*P,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+p))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(g+_)*E,s[9]=(m-x)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ji.set(s[0],s[1],s[2]).length(),a=ji.set(s[4],s[5],s[6]).length(),o=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);let c=1/r,h=1/a,u=1/o;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,e.setFromRotationMatrix(Mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Wn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(o===Wn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Br)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Wn){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,d=(n+s)*h,g,v;if(o===Wn)g=(a+r)*u,v=-2*u;else if(o===Br)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ji=new D,Mn=new le,id=new D(0,0,0),sd=new D(1,1,1),ri=new D,xr=new D,sn=new D,Bc=new le,Vc=new Cn,Yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(Qe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Qe(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Qe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Qe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Qe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-Qe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var Wr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},rd=0,Hc=new D,Qi=new Cn,kn=new le,yr=new D,Os=new D,ad=new D,od=new Cn,Gc=new D(1,0,0),Wc=new D(0,1,0),Xc=new D(0,0,1),qc={type:"added"},ld={type:"removed"},ts={type:"childadded",child:null},ja={type:"childremoved",child:null},Sn=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:rd++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Yn,n=new Cn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new le},normalMatrix:{value:new $t}}),this.matrix=new le,this.matrixWorld=new le,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Wr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(Gc,t)}rotateY(t){return this.rotateOnAxis(Wc,t)}rotateZ(t){return this.rotateOnAxis(Xc,t)}translateOnAxis(t,e){return Hc.copy(t).applyQuaternion(this.quaternion),this.position.add(Hc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Gc,t)}translateY(t){return this.translateOnAxis(Wc,t)}translateZ(t){return this.translateOnAxis(Xc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(kn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?yr.copy(t):yr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?kn.lookAt(Os,yr,this.up):kn.lookAt(yr,Os,this.up),this.quaternion.setFromRotationMatrix(kn),s&&(kn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(kn),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qc),ts.child=t,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(ld),ja.child=t,this.dispatchEvent(ja),ja.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),kn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),kn.multiply(t.parent.matrixWorld)),t.applyMatrix4(kn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qc),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,ad),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,od,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Sn.DEFAULT_UP=new D(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new D,On=new D,Qa=new D,Bn=new D,es=new D,ns=new D,Yc=new D,to=new D,eo=new D,no=new D,io=new Re,so=new Re,ro=new Re,Di=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wn.subVectors(s,e),On.subVectors(n,e),Qa.subVectors(t,e);let a=wn.dot(wn),o=wn.dot(On),l=wn.dot(Qa),c=On.dot(On),h=On.dot(Qa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(a,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return io.setScalar(0),so.setScalar(0),ro.setScalar(0),io.fromBufferAttribute(t,e),so.fromBufferAttribute(t,n),ro.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(io,r.x),a.addScaledVector(so,r.y),a.addScaledVector(ro,r.z),a}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),On.subVectors(t,e),wn.cross(On).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),wn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;es.subVectors(s,n),ns.subVectors(r,n),to.subVectors(t,n);let l=es.dot(to),c=ns.dot(to);if(l<=0&&c<=0)return e.copy(n);eo.subVectors(t,s);let h=es.dot(eo),u=ns.dot(eo);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(es,a);no.subVectors(t,r);let d=es.dot(no),g=ns.dot(no);if(g>=0&&d<=g)return e.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ns,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Yc.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Yc,o);let p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(es,a).addScaledVector(ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},kh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},_r={h:0,s:0,l:0};function ao(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Vt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=dn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,oe.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=oe.workingColorSpace){return this.r=t,this.g=e,this.b=n,oe.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=oe.workingColorSpace){if(t=$f(t,1),e=Qe(e,0,1),n=Qe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ao(a,r,t+1/3),this.g=ao(a,r,t),this.b=ao(a,r,t-1/3)}return oe.toWorkingColorSpace(this,s),this}setStyle(t,e=dn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=dn){let n=kh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=dn){return oe.fromWorkingColorSpace(Ge.copy(this),t),Math.round(Qe(Ge.r*255,0,255))*65536+Math.round(Qe(Ge.g*255,0,255))*256+Math.round(Qe(Ge.b*255,0,255))}getHexString(t=dn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=oe.workingColorSpace){oe.fromWorkingColorSpace(Ge.copy(this),e);let n=Ge.r,s=Ge.g,r=Ge.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=oe.workingColorSpace){return oe.fromWorkingColorSpace(Ge.copy(this),e),t.r=Ge.r,t.g=Ge.g,t.b=Ge.b,t}getStyle(t=dn){oe.fromWorkingColorSpace(Ge.copy(this),t);let e=Ge.r,n=Ge.g,s=Ge.b;return t!==dn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(_r);let n=Ga(ai.h,_r.h,e),s=Ga(ai.s,_r.s,e),r=Ga(ai.l,_r.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Ge=new Vt;Vt.NAMES=kh;var cd=0,vs=class extends di{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:cd++}),this.uuid=$s(),this.name="",this.blending=ls,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vo,this.blendDst=xo,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Vt(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vo&&(n.blendSrc=this.blendSrc),this.blendDst!==xo&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Xr=class extends vs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Vt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ie=new D,Mr=new ie,Me=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ic,this.updateRanges=[],this.gpuType=Gn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Mr.fromBufferAttribute(this,e),Mr.applyMatrix3(t),this.setXY(e,Mr.x,Mr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix3(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyMatrix4(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.applyNormalMatrix(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ie.fromBufferAttribute(this,e),Ie.transformDirection(t),this.setXYZ(e,Ie.x,Ie.y,Ie.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=je(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=je(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=je(e,this.array),n=je(n,this.array),s=je(s,this.array),r=je(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ic&&(t.usage=this.usage),t}};var qr=class extends Me{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Yr=class extends Me{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ot=class extends Me{constructor(t,e,n){super(new Float32Array(t),e,n)}},hd=0,fn=new le,oo=new Sn,is=new D,rn=new zi,Bs=new zi,ke=new D,Ce=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:hd++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(zh(t)?Yr:qr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new $t().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return fn.makeRotationFromQuaternion(t),this.applyMatrix4(fn),this}rotateX(t){return fn.makeRotationX(t),this.applyMatrix4(fn),this}rotateY(t){return fn.makeRotationY(t),this.applyMatrix4(fn),this}rotateZ(t){return fn.makeRotationZ(t),this.applyMatrix4(fn),this}translate(t,e,n){return fn.makeTranslation(t,e,n),this.applyMatrix4(fn),this}scale(t,e,n){return fn.makeScale(t,e,n),this.applyMatrix4(fn),this}lookAt(t){return oo.lookAt(t),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ot(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new zi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];rn.setFromBufferAttribute(r),this.morphTargetsRelative?(ke.addVectors(this.boundingBox.min,rn.min),this.boundingBox.expandByPoint(ke),ke.addVectors(this.boundingBox.max,rn.max),this.boundingBox.expandByPoint(ke)):(this.boundingBox.expandByPoint(rn.min),this.boundingBox.expandByPoint(rn.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(rn.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(ke.addVectors(rn.min,Bs.min),rn.expandByPoint(ke),ke.addVectors(rn.max,Bs.max),rn.expandByPoint(ke)):(rn.expandByPoint(Bs.min),rn.expandByPoint(Bs.max))}rn.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)ke.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(ke));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)ke.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(t,c),ke.add(is)),s=Math.max(s,n.distanceToSquared(ke))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new Me(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new D,l[A]=new D;let c=new D,h=new D,u=new D,f=new ie,d=new ie,g=new ie,v=new D,m=new D;function p(A,b,M){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),o[A].add(v),o[b].add(v),o[M].add(v),l[A].add(m),l[b].add(m),l[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,b=x.length;A<b;++A){let M=x[A],C=M.start,I=M.count;for(let z=C,k=C+I;z<k;z+=3)p(t.getX(z+0),t.getX(z+1),t.getX(z+2))}let _=new D,y=new D,P=new D,S=new D;function E(A){P.fromBufferAttribute(s,A),S.copy(P);let b=o[A];_.copy(b),_.sub(P.multiplyScalar(P.dot(b))).normalize(),y.crossVectors(S,b);let C=y.dot(l[A])<0?-1:1;a.setXYZW(A,_.x,_.y,_.z,C)}for(let A=0,b=x.length;A<b;++A){let M=x[A],C=M.start,I=M.count;for(let z=C,k=C+I;z<k;z+=3)E(t.getX(z+0)),E(t.getX(z+1)),E(t.getX(z+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new Me(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)ke.fromBufferAttribute(t,e),ke.normalize(),t.setXYZ(e,ke.x,ke.y,ke.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new Me(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kc=new le,Ai=new ol,wr=new qs,$c=new D,br=new D,Sr=new D,Er=new D,lo=new D,Tr=new D,Zc=new D,Ar=new D,te=class extends Sn{constructor(t=new Ce,e=new Xr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Tr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(lo.fromBufferAttribute(u,t),a?Tr.addScaledVector(lo,h):Tr.addScaledVector(lo.sub(e),h))}e.add(Tr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),wr.copy(n.boundingSphere),wr.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(wr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(wr,$c)===null||Ai.origin.distanceToSquared($c)>(t.far-t.near)**2))&&(Kc.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(Kc),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,P=_;y<P;y+=3){let S=o.getX(y),E=o.getX(y+1),A=o.getX(y+2);s=Rr(this,p,t,n,c,h,u,S,E,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);s=Rr(this,a,t,n,c,h,u,x,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,P=_;y<P;y+=3){let S=y,E=y+1,A=y+2;s=Rr(this,p,t,n,c,h,u,S,E,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=m,_=m+1,y=m+2;s=Rr(this,a,t,n,c,h,u,x,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function ud(i,t,e,n,s,r,a,o){let l;if(t.side===Xe?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===fi,o),l===null)return null;Ar.copy(o),Ar.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Ar);return c<e.near||c>e.far?null:{distance:c,point:Ar.clone(),object:i}}function Rr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,br),i.getVertexPosition(l,Sr),i.getVertexPosition(c,Er);let h=ud(i,t,e,n,br,Sr,Er,Zc);if(h){let u=new D;Di.getBarycoord(Zc,br,Sr,Er,u),s&&(h.uv=Di.getInterpolatedAttribute(s,o,l,c,u,new ie)),r&&(h.uv1=Di.getInterpolatedAttribute(r,o,l,c,u,new ie)),a&&(h.normal=Di.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};Di.getNormal(br,Sr,Er,f.normal),h.face=f,h.barycoord=u}return h}var Ys=class i extends Ce{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ot(c,3)),this.setAttribute("normal",new Ot(h,3)),this.setAttribute("uv",new Ot(u,2));function g(v,m,p,x,_,y,P,S,E,A,b){let M=y/E,C=P/A,I=y/2,z=P/2,k=S/2,U=E+1,N=A+1,q=0,H=0,Q=new D;for(let it=0;it<N;it++){let at=it*C-z;for(let Pt=0;Pt<U;Pt++){let Ct=Pt*M-I;Q[v]=Ct*x,Q[m]=at*_,Q[p]=k,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[p]=S>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(Pt/E),u.push(1-it/A),q+=1}}for(let it=0;it<A;it++)for(let at=0;at<E;at++){let Pt=f+at+U*it,Ct=f+at+U*(it+1),X=f+(at+1)+U*(it+1),tt=f+(at+1)+U*it;l.push(Pt,Ct,tt),l.push(Ct,X,tt),H+=6}o.addGroup(d,H,b),d+=H,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function qe(i){let t={};for(let e=0;e<i.length;e++){let n=xs(i[e]);for(let s in n)t[s]=n[s]}return t}function fd(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Oh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:oe.workingColorSpace}var dd={clone:xs,merge:qe},pd=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,md=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,se=class extends vs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=pd,this.fragmentShader=md,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=fd(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ys=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new le,this.projectionMatrix=new le,this.projectionMatrixInverse=new le,this.coordinateSystem=Wn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},oi=new D,Jc=new ie,jc=new ie,Be=class extends ys{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=il*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ha*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return il*2*Math.atan(Math.tan(Ha*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,Jc,jc),e.subVectors(jc,Jc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ha*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ss=-90,rs=1,ll=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Be(ss,rs,t,e);s.layers=this.layers,this.add(s);let r=new Be(ss,rs,t,e);r.layers=this.layers,this.add(r);let a=new Be(ss,rs,t,e);a.layers=this.layers,this.add(a);let o=new Be(ss,rs,t,e);o.layers=this.layers,this.add(o);let l=new Be(ss,rs,t,e);l.layers=this.layers,this.add(l);let c=new Be(ss,rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Wn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Br)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Kr=class extends an{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ds,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cl=class extends Oe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Kr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:We}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ys(5,5,5),r=new se({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Xe,blending:hi});r.uniforms.tEquirect.value=e;let a=new te(s,r),o=e.minFilter;return e.minFilter===Fi&&(e.minFilter=We),new ll(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},co=new D,gd=new D,vd=new $t,Hn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=co.subVectors(n,e).cross(gd.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(co),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||vd.getNormalMatrix(t),s=this.coplanarPoint(co).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ri=new qs,Cr=new D,$r=class{constructor(t=new Hn,e=new Hn,n=new Hn,s=new Hn,r=new Hn,a=new Hn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Wn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],x=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,m-d,y-p).normalize(),n[1].setComponents(l+r,f+c,m+d,y+p).normalize(),n[2].setComponents(l+a,f+h,m+g,y+x).normalize(),n[3].setComponents(l-a,f-h,m-g,y-x).normalize(),n[4].setComponents(l-o,f-u,m-v,y-_).normalize(),e===Wn)n[5].setComponents(l+o,f+u,m+v,y+_).normalize();else if(e===Br)n[5].setComponents(o,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Cr.x=s.normal.x>0?t.max.x:t.min.x,Cr.y=s.normal.y>0?t.max.y:t.min.y,Cr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Cr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function xd(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var ki=class i extends Ce{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let x=p*f-a;for(let _=0;_<c;_++){let y=_*u-r;g.push(y,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let _=x+c*p,y=x+c*(p+1),P=x+1+c*(p+1),S=x+1+c*p;d.push(_,y,S),d.push(y,P,S)}this.setIndex(d),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},yd=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,_d=`#ifdef USE_ALPHAHASH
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
#endif`,Md=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,wd=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,bd=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,Sd=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Ed=`#ifdef USE_AOMAP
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
#endif`,Td=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ad=`#ifdef USE_BATCHING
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
#endif`,Rd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Cd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Id=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Ld=`#ifdef USE_IRIDESCENCE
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
#endif`,Dd=`#ifdef USE_BUMPMAP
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
#endif`,Nd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Ud=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Fd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,zd=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,kd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Od=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Vd=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Hd=`#define PI 3.141592653589793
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
} // validated`,Gd=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Wd=`vec3 transformedNormal = objectNormal;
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
#endif`,Xd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,qd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Yd=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Kd=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,$d="gl_FragColor = linearToOutputTexel( gl_FragColor );",Zd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Jd=`#ifdef USE_ENVMAP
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
#endif`,jd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Qd=`#ifdef USE_ENVMAP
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
#endif`,t0=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,e0=`#ifdef USE_ENVMAP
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
#endif`,n0=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,i0=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,s0=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,r0=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,a0=`#ifdef USE_GRADIENTMAP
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
}`,o0=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,l0=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,c0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,h0=`uniform bool receiveShadow;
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
#endif`,u0=`#ifdef USE_ENVMAP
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
#endif`,f0=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,d0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,p0=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,m0=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,g0=`PhysicalMaterial material;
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
#endif`,v0=`struct PhysicalMaterial {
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
}`,x0=`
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
#endif`,y0=`#if defined( RE_IndirectDiffuse )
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
#endif`,_0=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,M0=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,w0=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,b0=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,S0=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,E0=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,T0=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,A0=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,R0=`#if defined( USE_POINTS_UV )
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
#endif`,C0=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,P0=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,I0=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,L0=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,D0=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,N0=`#ifdef USE_MORPHTARGETS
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
#endif`,U0=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,F0=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,z0=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,k0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,O0=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,B0=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,V0=`#ifdef USE_NORMALMAP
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
#endif`,H0=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,G0=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,W0=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,X0=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,q0=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Y0=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,K0=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,$0=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Z0=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,J0=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,j0=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Q0=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,tp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,ep=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,np=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ip=`float getShadowMask() {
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
}`,sp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,rp=`#ifdef USE_SKINNING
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
#endif`,ap=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,op=`#ifdef USE_SKINNING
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
#endif`,lp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,cp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,hp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,up=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,fp=`#ifdef USE_TRANSMISSION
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
#endif`,dp=`#ifdef USE_TRANSMISSION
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,gp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,vp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,xp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,yp=`uniform sampler2D t2D;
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
}`,_p=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`#ifdef ENVMAP_TYPE_CUBE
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
}`,wp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,bp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Sp=`#include <common>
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
}`,Ep=`#if DEPTH_PACKING == 3200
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
}`,Tp=`#define DISTANCE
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
}`,Ap=`#define DISTANCE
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Cp=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`uniform float scale;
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Lp=`#include <common>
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
}`,Dp=`uniform vec3 diffuse;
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
}`,Np=`#define LAMBERT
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
}`,Up=`#define LAMBERT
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
}`,Fp=`#define MATCAP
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
}`,zp=`#define MATCAP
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
}`,kp=`#define NORMAL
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
}`,Op=`#define NORMAL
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
}`,Bp=`#define PHONG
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
}`,Vp=`#define PHONG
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
}`,Hp=`#define STANDARD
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
}`,Gp=`#define STANDARD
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
}`,Wp=`#define TOON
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
}`,Xp=`#define TOON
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
}`,qp=`uniform float size;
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
}`,Yp=`uniform vec3 diffuse;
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
}`,Kp=`#include <common>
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
}`,$p=`uniform vec3 color;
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
}`,Zp=`uniform float rotation;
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
}`,Jp=`uniform vec3 diffuse;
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
}`,Jt={alphahash_fragment:yd,alphahash_pars_fragment:_d,alphamap_fragment:Md,alphamap_pars_fragment:wd,alphatest_fragment:bd,alphatest_pars_fragment:Sd,aomap_fragment:Ed,aomap_pars_fragment:Td,batching_pars_vertex:Ad,batching_vertex:Rd,begin_vertex:Cd,beginnormal_vertex:Pd,bsdfs:Id,iridescence_fragment:Ld,bumpmap_pars_fragment:Dd,clipping_planes_fragment:Nd,clipping_planes_pars_fragment:Ud,clipping_planes_pars_vertex:Fd,clipping_planes_vertex:zd,color_fragment:kd,color_pars_fragment:Od,color_pars_vertex:Bd,color_vertex:Vd,common:Hd,cube_uv_reflection_fragment:Gd,defaultnormal_vertex:Wd,displacementmap_pars_vertex:Xd,displacementmap_vertex:qd,emissivemap_fragment:Yd,emissivemap_pars_fragment:Kd,colorspace_fragment:$d,colorspace_pars_fragment:Zd,envmap_fragment:Jd,envmap_common_pars_fragment:jd,envmap_pars_fragment:Qd,envmap_pars_vertex:t0,envmap_physical_pars_fragment:u0,envmap_vertex:e0,fog_vertex:n0,fog_pars_vertex:i0,fog_fragment:s0,fog_pars_fragment:r0,gradientmap_pars_fragment:a0,lightmap_pars_fragment:o0,lights_lambert_fragment:l0,lights_lambert_pars_fragment:c0,lights_pars_begin:h0,lights_toon_fragment:f0,lights_toon_pars_fragment:d0,lights_phong_fragment:p0,lights_phong_pars_fragment:m0,lights_physical_fragment:g0,lights_physical_pars_fragment:v0,lights_fragment_begin:x0,lights_fragment_maps:y0,lights_fragment_end:_0,logdepthbuf_fragment:M0,logdepthbuf_pars_fragment:w0,logdepthbuf_pars_vertex:b0,logdepthbuf_vertex:S0,map_fragment:E0,map_pars_fragment:T0,map_particle_fragment:A0,map_particle_pars_fragment:R0,metalnessmap_fragment:C0,metalnessmap_pars_fragment:P0,morphinstance_vertex:I0,morphcolor_vertex:L0,morphnormal_vertex:D0,morphtarget_pars_vertex:N0,morphtarget_vertex:U0,normal_fragment_begin:F0,normal_fragment_maps:z0,normal_pars_fragment:k0,normal_pars_vertex:O0,normal_vertex:B0,normalmap_pars_fragment:V0,clearcoat_normal_fragment_begin:H0,clearcoat_normal_fragment_maps:G0,clearcoat_pars_fragment:W0,iridescence_pars_fragment:X0,opaque_fragment:q0,packing:Y0,premultiplied_alpha_fragment:K0,project_vertex:$0,dithering_fragment:Z0,dithering_pars_fragment:J0,roughnessmap_fragment:j0,roughnessmap_pars_fragment:Q0,shadowmap_pars_fragment:tp,shadowmap_pars_vertex:ep,shadowmap_vertex:np,shadowmask_pars_fragment:ip,skinbase_vertex:sp,skinning_pars_vertex:rp,skinning_vertex:ap,skinnormal_vertex:op,specularmap_fragment:lp,specularmap_pars_fragment:cp,tonemapping_fragment:hp,tonemapping_pars_fragment:up,transmission_fragment:fp,transmission_pars_fragment:dp,uv_pars_fragment:pp,uv_pars_vertex:mp,uv_vertex:gp,worldpos_vertex:vp,background_vert:xp,background_frag:yp,backgroundCube_vert:_p,backgroundCube_frag:Mp,cube_vert:wp,cube_frag:bp,depth_vert:Sp,depth_frag:Ep,distanceRGBA_vert:Tp,distanceRGBA_frag:Ap,equirect_vert:Rp,equirect_frag:Cp,linedashed_vert:Pp,linedashed_frag:Ip,meshbasic_vert:Lp,meshbasic_frag:Dp,meshlambert_vert:Np,meshlambert_frag:Up,meshmatcap_vert:Fp,meshmatcap_frag:zp,meshnormal_vert:kp,meshnormal_frag:Op,meshphong_vert:Bp,meshphong_frag:Vp,meshphysical_vert:Hp,meshphysical_frag:Gp,meshtoon_vert:Wp,meshtoon_frag:Xp,points_vert:qp,points_frag:Yp,shadow_vert:Kp,shadow_frag:$p,sprite_vert:Zp,sprite_frag:Jp},dt={common:{diffuse:{value:new Vt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new $t}},envmap:{envMap:{value:null},envMapRotation:{value:new $t},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new $t}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new $t}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new $t},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new $t},normalScale:{value:new ie(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new $t},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new $t}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new $t}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new $t}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Vt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Vt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0},uvTransform:{value:new $t}},sprite:{diffuse:{value:new Vt(16777215)},opacity:{value:1},center:{value:new ie(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new $t},alphaMap:{value:null},alphaMapTransform:{value:new $t},alphaTest:{value:0}}},Rn={basic:{uniforms:qe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:Jt.meshbasic_vert,fragmentShader:Jt.meshbasic_frag},lambert:{uniforms:qe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshlambert_vert,fragmentShader:Jt.meshlambert_frag},phong:{uniforms:qe([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Vt(0)},specular:{value:new Vt(1118481)},shininess:{value:30}}]),vertexShader:Jt.meshphong_vert,fragmentShader:Jt.meshphong_frag},standard:{uniforms:qe([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Vt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag},toon:{uniforms:qe([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Vt(0)}}]),vertexShader:Jt.meshtoon_vert,fragmentShader:Jt.meshtoon_frag},matcap:{uniforms:qe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:Jt.meshmatcap_vert,fragmentShader:Jt.meshmatcap_frag},points:{uniforms:qe([dt.points,dt.fog]),vertexShader:Jt.points_vert,fragmentShader:Jt.points_frag},dashed:{uniforms:qe([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Jt.linedashed_vert,fragmentShader:Jt.linedashed_frag},depth:{uniforms:qe([dt.common,dt.displacementmap]),vertexShader:Jt.depth_vert,fragmentShader:Jt.depth_frag},normal:{uniforms:qe([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:Jt.meshnormal_vert,fragmentShader:Jt.meshnormal_frag},sprite:{uniforms:qe([dt.sprite,dt.fog]),vertexShader:Jt.sprite_vert,fragmentShader:Jt.sprite_frag},background:{uniforms:{uvTransform:{value:new $t},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Jt.background_vert,fragmentShader:Jt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new $t}},vertexShader:Jt.backgroundCube_vert,fragmentShader:Jt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Jt.cube_vert,fragmentShader:Jt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Jt.equirect_vert,fragmentShader:Jt.equirect_frag},distanceRGBA:{uniforms:qe([dt.common,dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Jt.distanceRGBA_vert,fragmentShader:Jt.distanceRGBA_frag},shadow:{uniforms:qe([dt.lights,dt.fog,{color:{value:new Vt(0)},opacity:{value:1}}]),vertexShader:Jt.shadow_vert,fragmentShader:Jt.shadow_frag}};Rn.physical={uniforms:qe([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new $t},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new $t},clearcoatNormalScale:{value:new ie(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new $t},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new $t},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new $t},sheen:{value:0},sheenColor:{value:new Vt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new $t},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new $t},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new $t},transmissionSamplerSize:{value:new ie},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new $t},attenuationDistance:{value:0},attenuationColor:{value:new Vt(0)},specularColor:{value:new Vt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new $t},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new $t},anisotropyVector:{value:new ie},anisotropyMap:{value:null},anisotropyMapTransform:{value:new $t}}]),vertexShader:Jt.meshphysical_vert,fragmentShader:Jt.meshphysical_frag};var Pr={r:0,b:0,g:0},Ci=new Yn,jp=new le;function Qp(i,t,e,n,s,r,a){let o=new Vt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1,y=g(x);y===null?p(o,l):y&&y.isColor&&(p(y,1),_=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===ea)?(h===void 0&&(h=new te(new Ys(1,1,1),new se({name:"BackgroundCubeMaterial",uniforms:xs(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Xe,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ci.copy(_.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(jp.makeRotationFromEuler(Ci)),h.material.toneMapped=oe.getTransfer(y.colorSpace)!==ge,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new te(new ki(2,2),new se({name:"BackgroundMaterial",uniforms:xs(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=oe.getTransfer(y.colorSpace)!==ge,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,_){x.getRGB(Pr,Oh(i)),n.buffers.color.setClear(Pr.r,Pr.g,Pr.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:v,addToRenderList:m}}function tm(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(M,C,I,z,k){let U=!1,N=u(z,I,C);r!==N&&(r=N,c(r.object)),U=d(M,z,I,k),U&&g(M,z,I,k),k!==null&&t.update(k,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,y(M,C,I,z),k!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(k).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,C,I){let z=I.wireframe===!0,k=n[M.id];k===void 0&&(k={},n[M.id]=k);let U=k[C.id];U===void 0&&(U={},k[C.id]=U);let N=U[z];return N===void 0&&(N=f(l()),U[z]=N),N}function f(M){let C=[],I=[],z=[];for(let k=0;k<e;k++)C[k]=0,I[k]=0,z[k]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:z,object:M,attributes:{},index:null}}function d(M,C,I,z){let k=r.attributes,U=C.attributes,N=0,q=I.getAttributes();for(let H in q)if(q[H].location>=0){let it=k[H],at=U[H];if(at===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),it===void 0||it.attribute!==at||at&&it.data!==at.data)return!0;N++}return r.attributesNum!==N||r.index!==z}function g(M,C,I,z){let k={},U=C.attributes,N=0,q=I.getAttributes();for(let H in q)if(q[H].location>=0){let it=U[H];it===void 0&&(H==="instanceMatrix"&&M.instanceMatrix&&(it=M.instanceMatrix),H==="instanceColor"&&M.instanceColor&&(it=M.instanceColor));let at={};at.attribute=it,it&&it.data&&(at.data=it.data),k[H]=at,N++}r.attributes=k,r.attributesNum=N,r.index=z}function v(){let M=r.newAttributes;for(let C=0,I=M.length;C<I;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){let I=r.newAttributes,z=r.enabledAttributes,k=r.attributeDivisors;I[M]=1,z[M]===0&&(i.enableVertexAttribArray(M),z[M]=1),k[M]!==C&&(i.vertexAttribDivisor(M,C),k[M]=C)}function x(){let M=r.newAttributes,C=r.enabledAttributes;for(let I=0,z=C.length;I<z;I++)C[I]!==M[I]&&(i.disableVertexAttribArray(I),C[I]=0)}function _(M,C,I,z,k,U,N){N===!0?i.vertexAttribIPointer(M,C,I,k,U):i.vertexAttribPointer(M,C,I,z,k,U)}function y(M,C,I,z){v();let k=z.attributes,U=I.getAttributes(),N=C.defaultAttributeValues;for(let q in U){let H=U[q];if(H.location>=0){let Q=k[q];if(Q===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){let it=Q.normalized,at=Q.itemSize,Pt=t.get(Q);if(Pt===void 0)continue;let Ct=Pt.buffer,X=Pt.type,tt=Pt.bytesPerElement,ct=X===i.INT||X===i.UNSIGNED_INT||Q.gpuType===Dl;if(Q.isInterleavedBufferAttribute){let K=Q.data,mt=K.stride,vt=Q.offset;if(K.isInstancedInterleavedBuffer){for(let Ut=0;Ut<H.locationSize;Ut++)p(H.location+Ut,K.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Ut=0;Ut<H.locationSize;Ut++)m(H.location+Ut);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let Ut=0;Ut<H.locationSize;Ut++)_(H.location+Ut,at/H.locationSize,X,it,mt*tt,(vt+at/H.locationSize*Ut)*tt,ct)}else{if(Q.isInstancedBufferAttribute){for(let K=0;K<H.locationSize;K++)p(H.location+K,Q.meshPerAttribute);M.isInstancedMesh!==!0&&z._maxInstanceCount===void 0&&(z._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let K=0;K<H.locationSize;K++)m(H.location+K);i.bindBuffer(i.ARRAY_BUFFER,Ct);for(let K=0;K<H.locationSize;K++)_(H.location+K,at/H.locationSize,X,it,at*tt,at/H.locationSize*K*tt,ct)}}else if(N!==void 0){let it=N[q];if(it!==void 0)switch(it.length){case 2:i.vertexAttrib2fv(H.location,it);break;case 3:i.vertexAttrib3fv(H.location,it);break;case 4:i.vertexAttrib4fv(H.location,it);break;default:i.vertexAttrib1fv(H.location,it)}}}}x()}function P(){A();for(let M in n){let C=n[M];for(let I in C){let z=C[I];for(let k in z)h(z[k].object),delete z[k];delete C[I]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let I in C){let z=C[I];for(let k in z)h(z[k].object),delete z[k];delete C[I]}delete n[M.id]}function E(M){for(let C in n){let I=n[C];if(I[M.id]===void 0)continue;let z=I[M.id];for(let k in z)h(z[k].object),delete z[k];delete I[M.id]}}function A(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function em(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function nm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==bn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let A=E===Vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==qn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Gn&&!A)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:P,maxSamples:S}}function im(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Hn,o=new $t,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,_=x*4,y=p.clippingState||null;l.value=y,y=h(g,f,_,d);for(let P=0;P!==_;++P)y[P]=e[P];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=d;_!==v;++_,y+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function sm(i){let t=new WeakMap;function e(a,o){return o===To?a.mapping=ds:o===Ao&&(a.mapping=ps),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===To||o===Ao)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new cl(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var _s=class extends ys{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},os=4,Qc=[.125,.215,.35,.446,.526,.582],Ni=20,ho=new _s,th=new Vt,uo=null,fo=0,po=0,mo=!1,Ii=(1+Math.sqrt(5))/2,as=1/Ii,eh=[new D(-Ii,as,0),new D(Ii,as,0),new D(-as,0,Ii),new D(as,0,Ii),new D(0,Ii,-as),new D(0,Ii,as),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Zr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){uo=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(uo,fo,po),this._renderer.xr.enabled=mo,t.scissorTest=!1,Ir(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),uo=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:We,minFilter:We,generateMipmaps:!1,type:Vi,format:bn,colorSpace:gi,depthBuffer:!1},s=nh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=rm(r)),this._blurMaterial=am(r,t,e)}return s}_compileMaterial(t){let e=new te(this._lodPlanes[0],t);this._renderer.compile(e,ho)}_sceneToCubeUV(t,e,n,s){let o=new Be(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(th),h.toneMapping=ui,h.autoClear=!1;let d=new Xr({name:"PMREM.Background",side:Xe,depthWrite:!1,depthTest:!1}),g=new te(new Ys,d),v=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(th),v=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;Ir(s,x*_,p>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ds||t.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ih());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new te(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Ir(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ho)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=eh[(s-r-1)%eh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new te(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ni-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ni;m>Ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ni}`);let p=[],x=0;for(let E=0;E<Ni;++E){let A=E/v,b=Math.exp(-A*A/2);p.push(b),E===0?x+=b:E<m&&(x+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let y=this._sizeLods[s],P=3*y*(s>_-os?s-_+os:0),S=4*(this._cubeSize-y);Ir(e,P,S,3*y,2*y),l.setRenderTarget(e),l.render(u,ho)}};function rm(i){let t=[],e=[],n=[],s=i,r=i-os+1+Qc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-os?l=Qc[a-i+os-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*d),_=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let S=0;S<d;S++){let E=S%3*2/3-1,A=S>2?0:-1,b=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];x.set(b,v*g*S),_.set(f,m*g*S);let M=[S,S,S,S,S,S];y.set(M,p*g*S)}let P=new Ce;P.setAttribute("position",new Me(x,v)),P.setAttribute("uv",new Me(_,m)),P.setAttribute("faceIndex",new Me(y,p)),t.push(P),s>os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nh(i,t,e){let n=new Oe(i,t,e);return n.texture.mapping=ea,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Ir(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function am(i,t,e){let n=new Float32Array(Ni),s=new D(0,1,0);return new se({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function ih(){return new se({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function sh(){return new se({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:hi,depthTest:!1,depthWrite:!1})}function Ol(){return`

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
	`}function om(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===To||l===Ao,h=l===ds||l===ps;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Zr(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new Zr(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function lm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function cm(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let x=d.array;v=d.version;for(let _=0,y=x.length;_<y;_+=3){let P=x[_+0],S=x[_+1],E=x[_+2];f.push(P,S,S,E,E,P)}}else if(g!==void 0){let x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let P=_+0,S=_+1,E=_+2;f.push(P,S,S,E,E,P)}}else return;let m=new(zh(f)?Yr:qr)(f,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function hm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*v[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function um(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function fm(i,t,e){let n=new WeakMap,s=new Re;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let b=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,P=1;y>t.maxTextureSize&&(P=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*P*4*u),E=new Gr(S,y,P,u);E.type=Gn,E.needsUpdate=!0;let A=_*4;for(let M=0;M<u;M++){let C=m[M],I=p[M],z=x[M],k=y*P*4*M;for(let U=0;U<C.count;U++){let N=U*A;d===!0&&(s.fromBufferAttribute(C,U),S[k+N+0]=s.x,S[k+N+1]=s.y,S[k+N+2]=s.z,S[k+N+3]=0),g===!0&&(s.fromBufferAttribute(I,U),S[k+N+4]=s.x,S[k+N+5]=s.y,S[k+N+6]=s.z,S[k+N+7]=0),v===!0&&(s.fromBufferAttribute(z,U),S[k+N+8]=s.x,S[k+N+9]=s.y,S[k+N+10]=s.z,S[k+N+11]=z.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new ie(y,P)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function dm(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Kn=class extends an{constructor(t,e,n,s,r,a,o,l,c,h=cs){if(h!==cs&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cs&&(n=pn),n===void 0&&h===gs&&(n=ms),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Le,this.minFilter=l!==void 0?l:Le,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vh=new an,rh=new Kn(1,1),Hh=new Gr,Gh=new al,Wh=new Kr,ah=[],oh=[],lh=new Float32Array(16),ch=new Float32Array(9),hh=new Float32Array(4);function ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ah[s];if(r===void 0&&(r=new Float32Array(s),ah[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function Ne(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Ue(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ia(i,t){let e=oh[t];e===void 0&&(e=new Int32Array(t),oh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function pm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2fv(this.addr,t),Ue(e,t)}}function gm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(Ne(e,t))return;i.uniform3fv(this.addr,t),Ue(e,t)}}function vm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4fv(this.addr,t),Ue(e,t)}}function xm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;hh.set(n),i.uniformMatrix2fv(this.addr,!1,hh),Ue(e,n)}}function ym(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;ch.set(n),i.uniformMatrix3fv(this.addr,!1,ch),Ue(e,n)}}function _m(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(Ne(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Ue(e,t)}else{if(Ne(e,n))return;lh.set(n),i.uniformMatrix4fv(this.addr,!1,lh),Ue(e,n)}}function Mm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2iv(this.addr,t),Ue(e,t)}}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3iv(this.addr,t),Ue(e,t)}}function Sm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4iv(this.addr,t),Ue(e,t)}}function Em(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(Ne(e,t))return;i.uniform2uiv(this.addr,t),Ue(e,t)}}function Am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(Ne(e,t))return;i.uniform3uiv(this.addr,t),Ue(e,t)}}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(Ne(e,t))return;i.uniform4uiv(this.addr,t),Ue(e,t)}}function Cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rh.compareFunction=Fh,r=rh):r=Vh,e.setTexture2D(t||r,s)}function Pm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Gh,s)}function Im(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Wh,s)}function Lm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Hh,s)}function Dm(i){switch(i){case 5126:return pm;case 35664:return mm;case 35665:return gm;case 35666:return vm;case 35674:return xm;case 35675:return ym;case 35676:return _m;case 5124:case 35670:return Mm;case 35667:case 35671:return wm;case 35668:case 35672:return bm;case 35669:case 35673:return Sm;case 5125:return Em;case 36294:return Tm;case 36295:return Am;case 36296:return Rm;case 35678:case 36198:case 36298:case 36306:case 35682:return Cm;case 35679:case 36299:case 36307:return Pm;case 35680:case 36300:case 36308:case 36293:return Im;case 36289:case 36303:case 36311:case 36292:return Lm}}function Nm(i,t){i.uniform1fv(this.addr,t)}function Um(i,t){let e=ws(t,this.size,2);i.uniform2fv(this.addr,e)}function Fm(i,t){let e=ws(t,this.size,3);i.uniform3fv(this.addr,e)}function zm(i,t){let e=ws(t,this.size,4);i.uniform4fv(this.addr,e)}function km(i,t){let e=ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Om(i,t){let e=ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Bm(i,t){let e=ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Vm(i,t){i.uniform1iv(this.addr,t)}function Hm(i,t){i.uniform2iv(this.addr,t)}function Gm(i,t){i.uniform3iv(this.addr,t)}function Wm(i,t){i.uniform4iv(this.addr,t)}function Xm(i,t){i.uniform1uiv(this.addr,t)}function qm(i,t){i.uniform2uiv(this.addr,t)}function Ym(i,t){i.uniform3uiv(this.addr,t)}function Km(i,t){i.uniform4uiv(this.addr,t)}function $m(i,t,e){let n=this.cache,s=t.length,r=ia(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Vh,r[a])}function Zm(i,t,e){let n=this.cache,s=t.length,r=ia(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Gh,r[a])}function Jm(i,t,e){let n=this.cache,s=t.length,r=ia(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Wh,r[a])}function jm(i,t,e){let n=this.cache,s=t.length,r=ia(e,s);Ne(n,r)||(i.uniform1iv(this.addr,r),Ue(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Hh,r[a])}function Qm(i){switch(i){case 5126:return Nm;case 35664:return Um;case 35665:return Fm;case 35666:return zm;case 35674:return km;case 35675:return Om;case 35676:return Bm;case 5124:case 35670:return Vm;case 35667:case 35671:return Hm;case 35668:case 35672:return Gm;case 35669:case 35673:return Wm;case 5125:return Xm;case 36294:return qm;case 36295:return Ym;case 36296:return Km;case 35678:case 36198:case 36298:case 36306:case 35682:return $m;case 35679:case 36299:case 36307:return Zm;case 35680:case 36300:case 36308:case 36293:return Jm;case 36289:case 36303:case 36311:case 36292:return jm}}var hl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Dm(e.type)}},ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Qm(e.type)}},fl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},go=/(\w+)(\])?(\[|\.)?/g;function uh(i,t){i.seq.push(t),i.map[t.id]=t}function tg(i,t,e){let n=i.name,s=n.length;for(go.lastIndex=0;;){let r=go.exec(n),a=go.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){uh(e,c===void 0?new hl(o,i,t):new ul(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new fl(o),uh(e,u)),e=u}}}var us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);tg(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function fh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var eg=37297,ng=0;function ig(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var dh=new $t;function sg(i){oe._getMatrix(dh,oe.workingColorSpace,i);let t=`mat3( ${dh.elements.map(e=>e.toFixed(4))} )`;switch(oe.getTransfer(i)){case na:return[t,"LinearTransferOETF"];case ge:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ph(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+ig(i.getShaderSource(t),a)}else return s}function rg(i,t){let e=sg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function ag(i,t){let e;switch(t){case Pf:e="Linear";break;case If:e="Reinhard";break;case Lf:e="Cineon";break;case Df:e="ACESFilmic";break;case Uf:e="AgX";break;case Ff:e="Neutral";break;case Nf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Lr=new D;function og(){oe.getLuminanceCoefficients(Lr);let i=Lr.x.toFixed(4),t=Lr.y.toFixed(4),e=Lr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function lg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Hs).join(`
`)}function cg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function hg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Hs(i){return i!==""}function mh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var ug=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(i){return i.replace(ug,dg)}var fg=new Map;function dg(i,t){let e=Jt[t];if(e===void 0){let n=fg.get(t);if(n!==void 0)e=Jt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return dl(e)}var pg=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(i){return i.replace(pg,mg)}function mg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function gg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===cf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function vg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ds:case ps:t="ENVMAP_TYPE_CUBE";break;case ea:t="ENVMAP_TYPE_CUBE_UV";break}return t}function xg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ps:t="ENVMAP_MODE_REFRACTION";break}return t}function yg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sh:t="ENVMAP_BLENDING_MULTIPLY";break;case Rf:t="ENVMAP_BLENDING_MIX";break;case Cf:t="ENVMAP_BLENDING_ADD";break}return t}function _g(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Mg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=gg(e),c=vg(e),h=xg(e),u=yg(e),f=_g(e),d=lg(e),g=cg(r),v=s.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Hs).join(`
`),p.length>0&&(p+=`
`)):(m=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Hs).join(`
`),p=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?Jt.tonemapping_pars_fragment:"",e.toneMapping!==ui?ag("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Jt.colorspace_pars_fragment,rg("linearToOutputTexel",e.outputColorSpace),og(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Hs).join(`
`)),a=dl(a),a=mh(a,e),a=gh(a,e),o=dl(o),o=mh(o,e),o=gh(o,e),a=vh(a),o=vh(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+m+a,y=x+p+o,P=fh(s,s.VERTEX_SHADER,_),S=fh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,P),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(C){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(v).trim(),z=s.getShaderInfoLog(P).trim(),k=s.getShaderInfoLog(S).trim(),U=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,S);else{let q=ph(s,P,"vertex"),H=ph(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+q+`
`+H)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(z===""||k==="")&&(N=!1);N&&(C.diagnostics={runnable:U,programLog:I,vertexShader:{log:z,prefix:m},fragmentShader:{log:k,prefix:p}})}s.deleteShader(P),s.deleteShader(S),A=new us(s,v),b=hg(s,v)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,eg)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=ng++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=S,this}var wg=0,pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ml(t),e.set(t,n)),n}},ml=class{constructor(t){this.id=wg++,this.code=t,this.usedTimes=0}};function bg(i,t,e,n,s,r,a){let o=new Wr,l=new pl,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,C,I,z){let k=I.fog,U=z.geometry,N=b.isMeshStandardMaterial?I.environment:null,q=(b.isMeshStandardMaterial?e:t).get(b.envMap||N),H=q&&q.mapping===ea?q.image.height:null,Q=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let it=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,at=it!==void 0?it.length:0,Pt=0;U.morphAttributes.position!==void 0&&(Pt=1),U.morphAttributes.normal!==void 0&&(Pt=2),U.morphAttributes.color!==void 0&&(Pt=3);let Ct,X,tt,ct;if(Q){let pe=Rn[Q];Ct=pe.vertexShader,X=pe.fragmentShader}else Ct=b.vertexShader,X=b.fragmentShader,l.update(b),tt=l.getVertexShaderID(b),ct=l.getFragmentShaderID(b);let K=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),vt=z.isInstancedMesh===!0,Ut=z.isBatchedMesh===!0,qt=!!b.map,pt=!!b.matcap,zt=!!q,L=!!b.aoMap,jt=!!b.lightMap,ft=!!b.bumpMap,Mt=!!b.normalMap,ht=!!b.displacementMap,Nt=!!b.emissiveMap,St=!!b.metalnessMap,R=!!b.roughnessMap,w=b.anisotropy>0,V=b.clearcoat>0,J=b.dispersion>0,j=b.iridescence>0,Z=b.sheen>0,Et=b.transmission>0,ut=w&&!!b.anisotropyMap,xt=V&&!!b.clearcoatMap,Qt=V&&!!b.clearcoatNormalMap,ot=V&&!!b.clearcoatRoughnessMap,Tt=j&&!!b.iridescenceMap,Bt=j&&!!b.iridescenceThicknessMap,Gt=Z&&!!b.sheenColorMap,At=Z&&!!b.sheenRoughnessMap,ae=!!b.specularMap,Zt=!!b.specularColorMap,ve=!!b.specularIntensityMap,F=Et&&!!b.transmissionMap,gt=Et&&!!b.thicknessMap,$=!!b.gradientMap,nt=!!b.alphaMap,wt=b.alphaTest>0,yt=!!b.alphaHash,Yt=!!b.extensions,Te=ui;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Te=i.toneMapping);let Ve={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:Ct,fragmentShader:X,defines:b.defines,customVertexShaderID:tt,customFragmentShaderID:ct,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ut,batchingColor:Ut&&z._colorsTexture!==null,instancing:vt,instancingColor:vt&&z.instanceColor!==null,instancingMorph:vt&&z.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:gi,alphaToCoverage:!!b.alphaToCoverage,map:qt,matcap:pt,envMap:zt,envMapMode:zt&&q.mapping,envMapCubeUVHeight:H,aoMap:L,lightMap:jt,bumpMap:ft,normalMap:Mt,displacementMap:f&&ht,emissiveMap:Nt,normalMapObjectSpace:Mt&&b.normalMapType===Vf,normalMapTangentSpace:Mt&&b.normalMapType===Bf,metalnessMap:St,roughnessMap:R,anisotropy:w,anisotropyMap:ut,clearcoat:V,clearcoatMap:xt,clearcoatNormalMap:Qt,clearcoatRoughnessMap:ot,dispersion:J,iridescence:j,iridescenceMap:Tt,iridescenceThicknessMap:Bt,sheen:Z,sheenColorMap:Gt,sheenRoughnessMap:At,specularMap:ae,specularColorMap:Zt,specularIntensityMap:ve,transmission:Et,transmissionMap:F,thicknessMap:gt,gradientMap:$,opaque:b.transparent===!1&&b.blending===ls&&b.alphaToCoverage===!1,alphaMap:nt,alphaTest:wt,alphaHash:yt,combine:b.combine,mapUv:qt&&v(b.map.channel),aoMapUv:L&&v(b.aoMap.channel),lightMapUv:jt&&v(b.lightMap.channel),bumpMapUv:ft&&v(b.bumpMap.channel),normalMapUv:Mt&&v(b.normalMap.channel),displacementMapUv:ht&&v(b.displacementMap.channel),emissiveMapUv:Nt&&v(b.emissiveMap.channel),metalnessMapUv:St&&v(b.metalnessMap.channel),roughnessMapUv:R&&v(b.roughnessMap.channel),anisotropyMapUv:ut&&v(b.anisotropyMap.channel),clearcoatMapUv:xt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Qt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Bt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Gt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:At&&v(b.sheenRoughnessMap.channel),specularMapUv:ae&&v(b.specularMap.channel),specularColorMapUv:Zt&&v(b.specularColorMap.channel),specularIntensityMapUv:ve&&v(b.specularIntensityMap.channel),transmissionMapUv:F&&v(b.transmissionMap.channel),thicknessMapUv:gt&&v(b.thicknessMap.channel),alphaMapUv:nt&&v(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Mt||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:z.isPoints===!0&&!!U.attributes.uv&&(qt||nt),fog:!!k,useFog:b.fog===!0,fogExp2:!!k&&k.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:mt,skinning:z.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:Pt,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Te,decodeVideoTexture:qt&&b.map.isVideoTexture===!0&&oe.getTransfer(b.map.colorSpace)===ge,decodeVideoTextureEmissive:Nt&&b.emissiveMap.isVideoTexture===!0&&oe.getTransfer(b.emissiveMap.colorSpace)===ge,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Se,flipSided:b.side===Xe,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Yt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Yt&&b.extensions.multiDraw===!0||Ut)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Ve.vertexUv1s=c.has(1),Ve.vertexUv2s=c.has(2),Ve.vertexUv3s=c.has(3),c.clear(),Ve}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(x(M,b),_(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function x(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let M=g[b.type],C;if(M){let I=Rn[M];C=dd.clone(I.uniforms)}else C=b.uniforms;return C}function P(b,M){let C;for(let I=0,z=h.length;I<z;I++){let k=h[I];if(k.cacheKey===M){C=k,++C.usedTimes;break}}return C===void 0&&(C=new Mg(i,M,b,r),h.push(C)),C}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:A}}function Sg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Eg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _h(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Eg),n.length>1&&n.sort(f||yh),s.length>1&&s.sort(f||yh)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Tg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new _h,i.set(n,[a])):s>=r.length?(a=new _h,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Ag(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Vt};break;case"SpotLight":e={position:new D,direction:new D,color:new Vt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Vt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Vt,groundColor:new Vt};break;case"RectAreaLight":e={color:new Vt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Rg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new ie,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Cg=0;function Pg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function Ig(i){let t=new Ag,e=Rg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new le,a=new le;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,x=0,_=0,y=0,P=0,S=0,E=0;c.sort(Pg);for(let b=0,M=c.length;b<M;b++){let C=c[b],I=C.color,z=C.intensity,k=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*z,u+=I.g*z,f+=I.b*z;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],z);E++}else if(C.isDirectionalLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,H=e.get(C);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,n.directionalShadow[d]=H,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=C.shadow.matrix,x++}n.directional[d]=N,d++}else if(C.isSpotLight){let N=t.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(I).multiplyScalar(z),N.distance=k,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[v]=N;let q=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,q.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[v]=q.matrix,C.castShadow){let H=e.get(C);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,n.spotShadow[v]=H,n.spotShadowMap[v]=U,y++}v++}else if(C.isRectAreaLight){let N=t.get(C);N.color.copy(I).multiplyScalar(z),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=N,m++}else if(C.isPointLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let q=C.shadow,H=e.get(C);H.shadowIntensity=q.intensity,H.shadowBias=q.bias,H.shadowNormalBias=q.normalBias,H.shadowRadius=q.radius,H.shadowMapSize=q.mapSize,H.shadowCameraNear=q.camera.near,H.shadowCameraFar=q.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=N,g++}else if(C.isHemisphereLight){let N=t.get(C);N.skyColor.copy(C.color).multiplyScalar(z),N.groundColor.copy(C.groundColor).multiplyScalar(z),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==x||A.numPointShadows!==_||A.numSpotShadows!==y||A.numSpotMaps!==P||A.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+P-S,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,A.directionalLength=d,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=x,A.numPointShadows=_,A.numSpotShadows=y,A.numSpotMaps=P,A.numLightProbes=E,n.version=Cg++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let _=c[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Mh(i){let t=new Ig(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function Lg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Mh(i),t.set(s,[o])):r>=a.length?(o=new Mh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var gl=class extends vs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=kf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vl=class extends vs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Dg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Ng=`uniform sampler2D shadow_pass;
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
}`;function Ug(i,t,e){let n=new $r,s=new ie,r=new ie,a=new Re,o=new gl({depthPacking:Of}),l=new vl,c={},h=e.maxTextureSize,u={[fi]:Xe,[Xe]:fi,[Se]:Se},f=new se({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new ie},radius:{value:4}},vertexShader:Dg,fragmentShader:Ng}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new Ce;g.setAttribute("position",new Me(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new te(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bh;let p=this.type;this.render=function(S,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(hi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let z=p!==Vn&&this.type===Vn,k=p===Vn&&this.type!==Vn;for(let U=0,N=S.length;U<N;U++){let q=S[U],H=q.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let Q=H.getFrameExtents();if(s.multiply(Q),r.copy(H.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,H.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,H.mapSize.y=r.y)),H.map===null||z===!0||k===!0){let at=this.type!==Vn?{minFilter:Le,magFilter:Le}:{};H.map!==null&&H.map.dispose(),H.map=new Oe(s.x,s.y,at),H.map.texture.name=q.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let it=H.getViewportCount();for(let at=0;at<it;at++){let Pt=H.getViewport(at);a.set(r.x*Pt.x,r.y*Pt.y,r.x*Pt.z,r.y*Pt.w),I.viewport(a),H.updateMatrices(q,at),n=H.getFrustum(),y(E,A,H.camera,q,this.type)}H.isPointLightShadow!==!0&&this.type===Vn&&x(H,A),H.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,C)};function x(S,E){let A=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Oe(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,A,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,A,d,v,null)}function _(S,E,A,b){let M=null,C=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)M=C;else if(M=A.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let I=M.uuid,z=E.uuid,k=c[I];k===void 0&&(k={},c[I]=k);let U=k[z];U===void 0&&(U=M.clone(),k[z]=U,E.addEventListener("dispose",P)),M=U}if(M.visible=E.visible,M.wireframe=E.wireframe,b===Vn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=i.properties.get(M);I.light=A}return M}function y(S,E,A,b,M){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Vn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let z=t.update(S),k=S.material;if(Array.isArray(k)){let U=z.groups;for(let N=0,q=U.length;N<q;N++){let H=U[N],Q=k[H.materialIndex];if(Q&&Q.visible){let it=_(S,Q,b,M);S.onBeforeShadow(i,S,E,A,z,it,H),i.renderBufferDirect(A,null,z,it,S,H),S.onAfterShadow(i,S,E,A,z,it,H)}}}else if(k.visible){let U=_(S,k,b,M);S.onBeforeShadow(i,S,E,A,z,U,null),i.renderBufferDirect(A,null,z,U,S,null),S.onAfterShadow(i,S,E,A,z,U,null)}}let I=S.children;for(let z=0,k=I.length;z<k;z++)y(I[z],E,A,b,M)}function P(S){S.target.removeEventListener("dispose",P);for(let A in c){let b=c[A],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Fg={[yo]:_o,[Mo]:So,[wo]:Eo,[fs]:bo,[_o]:yo,[So]:Mo,[Eo]:wo,[bo]:fs};function zg(i,t){function e(){let F=!1,gt=new Re,$=null,nt=new Re(0,0,0,0);return{setMask:function(wt){$!==wt&&!F&&(i.colorMask(wt,wt,wt,wt),$=wt)},setLocked:function(wt){F=wt},setClear:function(wt,yt,Yt,Te,Ve){Ve===!0&&(wt*=Te,yt*=Te,Yt*=Te),gt.set(wt,yt,Yt,Te),nt.equals(gt)===!1&&(i.clearColor(wt,yt,Yt,Te),nt.copy(gt))},reset:function(){F=!1,$=null,nt.set(-1,0,0,0)}}}function n(){let F=!1,gt=!1,$=null,nt=null,wt=null;return{setReversed:function(yt){if(gt!==yt){let Yt=t.get("EXT_clip_control");gt?Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.ZERO_TO_ONE_EXT):Yt.clipControlEXT(Yt.LOWER_LEFT_EXT,Yt.NEGATIVE_ONE_TO_ONE_EXT);let Te=wt;wt=null,this.setClear(Te)}gt=yt},getReversed:function(){return gt},setTest:function(yt){yt?K(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(yt){$!==yt&&!F&&(i.depthMask(yt),$=yt)},setFunc:function(yt){if(gt&&(yt=Fg[yt]),nt!==yt){switch(yt){case yo:i.depthFunc(i.NEVER);break;case _o:i.depthFunc(i.ALWAYS);break;case Mo:i.depthFunc(i.LESS);break;case fs:i.depthFunc(i.LEQUAL);break;case wo:i.depthFunc(i.EQUAL);break;case bo:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case Eo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}nt=yt}},setLocked:function(yt){F=yt},setClear:function(yt){wt!==yt&&(gt&&(yt=1-yt),i.clearDepth(yt),wt=yt)},reset:function(){F=!1,$=null,nt=null,wt=null,gt=!1}}}function s(){let F=!1,gt=null,$=null,nt=null,wt=null,yt=null,Yt=null,Te=null,Ve=null;return{setTest:function(pe){F||(pe?K(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(pe){gt!==pe&&!F&&(i.stencilMask(pe),gt=pe)},setFunc:function(pe,xn,Nn){($!==pe||nt!==xn||wt!==Nn)&&(i.stencilFunc(pe,xn,Nn),$=pe,nt=xn,wt=Nn)},setOp:function(pe,xn,Nn){(yt!==pe||Yt!==xn||Te!==Nn)&&(i.stencilOp(pe,xn,Nn),yt=pe,Yt=xn,Te=Nn)},setLocked:function(pe){F=pe},setClear:function(pe){Ve!==pe&&(i.clearStencil(pe),Ve=pe)},reset:function(){F=!1,gt=null,$=null,nt=null,wt=null,yt=null,Yt=null,Te=null,Ve=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,P=null,S=null,E=new Vt(0,0,0),A=0,b=!1,M=null,C=null,I=null,z=null,k=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,q=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(H)[1]),N=q>=1):H.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),N=q>=2);let Q=null,it={},at=i.getParameter(i.SCISSOR_BOX),Pt=i.getParameter(i.VIEWPORT),Ct=new Re().fromArray(at),X=new Re().fromArray(Pt);function tt(F,gt,$,nt){let wt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(F,yt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Yt=0;Yt<$;Yt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,nt,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(gt+Yt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return yt}let ct={};ct[i.TEXTURE_2D]=tt(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=tt(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=tt(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=tt(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(fs),ft(!1),Mt(Sc),K(i.CULL_FACE),L(hi);function K(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function mt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function vt(F,gt){return u[F]!==gt?(i.bindFramebuffer(F,gt),u[F]=gt,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=gt),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function Ut(F,gt){let $=d,nt=!1;if(F){$=f.get(gt),$===void 0&&($=[],f.set(gt,$));let wt=F.textures;if($.length!==wt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Yt=wt.length;yt<Yt;yt++)$[yt]=i.COLOR_ATTACHMENT0+yt;$.length=wt.length,nt=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,nt=!0);nt&&i.drawBuffers($)}function qt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let pt={[Li]:i.FUNC_ADD,[uf]:i.FUNC_SUBTRACT,[ff]:i.FUNC_REVERSE_SUBTRACT};pt[df]=i.MIN,pt[pf]=i.MAX;let zt={[mf]:i.ZERO,[gf]:i.ONE,[vf]:i.SRC_COLOR,[vo]:i.SRC_ALPHA,[bf]:i.SRC_ALPHA_SATURATE,[Mf]:i.DST_COLOR,[yf]:i.DST_ALPHA,[xf]:i.ONE_MINUS_SRC_COLOR,[xo]:i.ONE_MINUS_SRC_ALPHA,[wf]:i.ONE_MINUS_DST_COLOR,[_f]:i.ONE_MINUS_DST_ALPHA,[Sf]:i.CONSTANT_COLOR,[Ef]:i.ONE_MINUS_CONSTANT_COLOR,[Tf]:i.CONSTANT_ALPHA,[Af]:i.ONE_MINUS_CONSTANT_ALPHA};function L(F,gt,$,nt,wt,yt,Yt,Te,Ve,pe){if(F===hi){v===!0&&(mt(i.BLEND),v=!1);return}if(v===!1&&(K(i.BLEND),v=!0),F!==hf){if(F!==m||pe!==b){if((p!==Li||y!==Li)&&(i.blendEquation(i.FUNC_ADD),p=Li,y=Li),pe)switch(F){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ws:i.blendFunc(i.ONE,i.ONE);break;case Ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ws:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,_=null,P=null,S=null,E.set(0,0,0),A=0,m=F,b=pe}return}wt=wt||gt,yt=yt||$,Yt=Yt||nt,(gt!==p||wt!==y)&&(i.blendEquationSeparate(pt[gt],pt[wt]),p=gt,y=wt),($!==x||nt!==_||yt!==P||Yt!==S)&&(i.blendFuncSeparate(zt[$],zt[nt],zt[yt],zt[Yt]),x=$,_=nt,P=yt,S=Yt),(Te.equals(E)===!1||Ve!==A)&&(i.blendColor(Te.r,Te.g,Te.b,Ve),E.copy(Te),A=Ve),m=F,b=!1}function jt(F,gt){F.side===Se?mt(i.CULL_FACE):K(i.CULL_FACE);let $=F.side===Xe;gt&&($=!$),ft($),F.blending===ls&&F.transparent===!1?L(hi):L(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let nt=F.stencilWrite;o.setTest(nt),nt&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Nt(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function Mt(F){F!==of?(K(i.CULL_FACE),F!==C&&(F===Sc?i.cullFace(i.BACK):F===lf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),C=F}function ht(F){F!==I&&(N&&i.lineWidth(F),I=F)}function Nt(F,gt,$){F?(K(i.POLYGON_OFFSET_FILL),(z!==gt||k!==$)&&(i.polygonOffset(gt,$),z=gt,k=$)):mt(i.POLYGON_OFFSET_FILL)}function St(F){F?K(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function R(F){F===void 0&&(F=i.TEXTURE0+U-1),Q!==F&&(i.activeTexture(F),Q=F)}function w(F,gt,$){$===void 0&&(Q===null?$=i.TEXTURE0+U-1:$=Q);let nt=it[$];nt===void 0&&(nt={type:void 0,texture:void 0},it[$]=nt),(nt.type!==F||nt.texture!==gt)&&(Q!==$&&(i.activeTexture($),Q=$),i.bindTexture(F,gt||ct[F]),nt.type=F,nt.texture=gt)}function V(){let F=it[Q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Qt(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Bt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Gt(F){Ct.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Ct.copy(F))}function At(F){X.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),X.copy(F))}function ae(F,gt){let $=c.get(gt);$===void 0&&($=new WeakMap,c.set(gt,$));let nt=$.get(F);nt===void 0&&(nt=i.getUniformBlockIndex(gt,F.name),$.set(F,nt))}function Zt(F,gt){let nt=c.get(gt).get(F);l.get(gt)!==nt&&(i.uniformBlockBinding(gt,nt,F.__bindingPointIndex),l.set(gt,nt))}function ve(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,it={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,P=null,S=null,E=new Vt(0,0,0),A=0,b=!1,M=null,C=null,I=null,z=null,k=null,Ct.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:mt,bindFramebuffer:vt,drawBuffers:Ut,useProgram:qt,setBlending:L,setMaterial:jt,setFlipSided:ft,setCullFace:Mt,setLineWidth:ht,setPolygonOffset:Nt,setScissorTest:St,activeTexture:R,bindTexture:w,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:j,texImage2D:Tt,texImage3D:Bt,updateUBOMapping:ae,uniformBlockBinding:Zt,texStorage2D:Qt,texStorage3D:ot,texSubImage2D:Z,texSubImage3D:Et,compressedTexSubImage2D:ut,compressedTexSubImage3D:xt,scissor:Gt,viewport:At,reset:ve}}function wh(i,t,e,n){let s=kg(n);switch(e){case Ch:return i*t;case Ih:return i*t;case Lh:return i*t*2;case Dh:return i*t/s.components*s.byteLength;case Fl:return i*t/s.components*s.byteLength;case Nh:return i*t*2/s.components*s.byteLength;case zl:return i*t*2/s.components*s.byteLength;case Ph:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case kl:return i*t*4/s.components*s.byteLength;case Nr:case Ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fr:case zr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Io:case Do:return Math.max(i,16)*Math.max(t,8)/4;case Po:case Lo:return Math.max(i,8)*Math.max(t,8)/2;case No:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Go:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case kr:case Jo:case jo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uh:case Qo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case tl:case el:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function kg(i){switch(i){case qn:case Th:return{byteLength:1,components:1};case Xs:case Ah:case Vi:return{byteLength:2,components:1};case Nl:case Ul:return{byteLength:2,components:4};case pn:case Dl:case Gn:return{byteLength:4,components:1};case Rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Og(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new ie,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return d?new OffscreenCanvas(R,w):Vr("canvas")}function v(R,w,V){let J=1,j=St(R);if((j.width>V||j.height>V)&&(J=V/Math.max(j.width,j.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor(J*j.width),Et=Math.floor(J*j.height);u===void 0&&(u=g(Z,Et));let ut=w?g(Z,Et):u;return ut.width=Z,ut.height=Et,ut.getContext("2d").drawImage(R,0,0,Z,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Z+"x"+Et+")."),ut}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,w,V,J,j=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=w;if(w===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),w===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),w===i.RGBA){let Et=j?na:oe.getTransfer(J);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=Et===ge?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(R,w){let V;return R?w===null||w===pn||w===ms?V=i.DEPTH24_STENCIL8:w===Gn?V=i.DEPTH32F_STENCIL8:w===Xs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===pn||w===ms?V=i.DEPTH_COMPONENT24:w===Gn?V=i.DEPTH_COMPONENT32F:w===Xs&&(V=i.DEPTH_COMPONENT16),V}function P(R,w){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Le&&R.minFilter!==We?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function S(R){let w=R.target;w.removeEventListener("dispose",S),A(w),w.isVideoTexture&&h.delete(w)}function E(R){let w=R.target;w.removeEventListener("dispose",E),M(w)}function A(R){let w=n.get(R);if(w.__webglInit===void 0)return;let V=R.source,J=f.get(V);if(J){let j=J[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(R),Object.keys(J).length===0&&f.delete(V)}n.remove(R)}function b(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let V=R.source,J=f.get(V);delete J[w.__cacheKey],a.memory.textures--}function M(R){let w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let j=0;j<w.__webglFramebuffer[J].length;j++)i.deleteFramebuffer(w.__webglFramebuffer[J][j]);else i.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)i.deleteFramebuffer(w.__webglFramebuffer[J]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=R.textures;for(let J=0,j=V.length;J<j;J++){let Z=n.get(V[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(V[J])}n.remove(R)}let C=0;function I(){C=0}function z(){let R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function k(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function U(R,w){let V=n.get(R);if(R.isVideoTexture&&ht(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(V,R,w);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function N(R,w){let V=n.get(R);if(R.version>0&&V.__version!==R.version){X(V,R,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function q(R,w){let V=n.get(R);if(R.version>0&&V.__version!==R.version){X(V,R,w);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function H(R,w){let V=n.get(R);if(R.version>0&&V.__version!==R.version){tt(V,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let Q={[Ro]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[Co]:i.MIRRORED_REPEAT},it={[Le]:i.NEAREST,[zf]:i.NEAREST_MIPMAP_NEAREST,[fr]:i.NEAREST_MIPMAP_LINEAR,[We]:i.LINEAR,[Ba]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},at={[Hf]:i.NEVER,[Kf]:i.ALWAYS,[Gf]:i.LESS,[Fh]:i.LEQUAL,[Wf]:i.EQUAL,[Yf]:i.GEQUAL,[Xf]:i.GREATER,[qf]:i.NOTEQUAL};function Pt(R,w){if(w.type===Gn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===We||w.magFilter===Ba||w.magFilter===fr||w.magFilter===Fi||w.minFilter===We||w.minFilter===Ba||w.minFilter===fr||w.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Q[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Q[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Q[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,it[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,it[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,at[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Le||w.minFilter!==fr&&w.minFilter!==Fi||w.type===Gn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Ct(R,w){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",S));let J=w.source,j=f.get(J);j===void 0&&(j={},f.set(J,j));let Z=k(w);if(Z!==R.__cacheKey){j[Z]===void 0&&(j[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),j[Z].usedTimes++;let Et=j[R.__cacheKey];Et!==void 0&&(j[R.__cacheKey].usedTimes--,Et.usedTimes===0&&b(w)),R.__cacheKey=Z,R.__webglTexture=j[Z].texture}return V}function X(R,w,V){let J=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=i.TEXTURE_3D);let j=Ct(R,w),Z=w.source;e.bindTexture(J,R.__webglTexture,i.TEXTURE0+V);let Et=n.get(Z);if(Z.version!==Et.__version||j===!0){e.activeTexture(i.TEXTURE0+V);let ut=oe.getPrimaries(oe.workingColorSpace),xt=w.colorSpace===li?null:oe.getPrimaries(w.colorSpace),Qt=w.colorSpace===li||ut===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Qt);let ot=v(w.image,!1,s.maxTextureSize);ot=Nt(w,ot);let Tt=r.convert(w.format,w.colorSpace),Bt=r.convert(w.type),Gt=_(w.internalFormat,Tt,Bt,w.colorSpace,w.isVideoTexture);Pt(J,w);let At,ae=w.mipmaps,Zt=w.isVideoTexture!==!0,ve=Et.__version===void 0||j===!0,F=Z.dataReady,gt=P(w,ot);if(w.isDepthTexture)Gt=y(w.format===gs,w.type),ve&&(Zt?e.texStorage2D(i.TEXTURE_2D,1,Gt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Gt,ot.width,ot.height,0,Tt,Bt,null));else if(w.isDataTexture)if(ae.length>0){Zt&&ve&&e.texStorage2D(i.TEXTURE_2D,gt,Gt,ae[0].width,ae[0].height);for(let $=0,nt=ae.length;$<nt;$++)At=ae[$],Zt?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,At.width,At.height,Tt,Bt,At.data):e.texImage2D(i.TEXTURE_2D,$,Gt,At.width,At.height,0,Tt,Bt,At.data);w.generateMipmaps=!1}else Zt?(ve&&e.texStorage2D(i.TEXTURE_2D,gt,Gt,ot.width,ot.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,Tt,Bt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Gt,ot.width,ot.height,0,Tt,Bt,ot.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Zt&&ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Gt,ae[0].width,ae[0].height,ot.depth);for(let $=0,nt=ae.length;$<nt;$++)if(At=ae[$],w.format!==bn)if(Tt!==null)if(Zt){if(F)if(w.layerUpdates.size>0){let wt=wh(At.width,At.height,w.format,w.type);for(let yt of w.layerUpdates){let Yt=At.data.subarray(yt*wt/At.data.BYTES_PER_ELEMENT,(yt+1)*wt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,yt,At.width,At.height,1,Tt,Yt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,At.width,At.height,ot.depth,Tt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Gt,At.width,At.height,ot.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Zt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,At.width,At.height,ot.depth,Tt,Bt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Gt,At.width,At.height,ot.depth,0,Tt,Bt,At.data)}else{Zt&&ve&&e.texStorage2D(i.TEXTURE_2D,gt,Gt,ae[0].width,ae[0].height);for(let $=0,nt=ae.length;$<nt;$++)At=ae[$],w.format!==bn?Tt!==null?Zt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Gt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Zt?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,At.width,At.height,Tt,Bt,At.data):e.texImage2D(i.TEXTURE_2D,$,Gt,At.width,At.height,0,Tt,Bt,At.data)}else if(w.isDataArrayTexture)if(Zt){if(ve&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Gt,ot.width,ot.height,ot.depth),F)if(w.layerUpdates.size>0){let $=wh(ot.width,ot.height,w.format,w.type);for(let nt of w.layerUpdates){let wt=ot.data.subarray(nt*$/ot.data.BYTES_PER_ELEMENT,(nt+1)*$/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,nt,ot.width,ot.height,1,Tt,Bt,wt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Tt,Bt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Gt,ot.width,ot.height,ot.depth,0,Tt,Bt,ot.data);else if(w.isData3DTexture)Zt?(ve&&e.texStorage3D(i.TEXTURE_3D,gt,Gt,ot.width,ot.height,ot.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Tt,Bt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Gt,ot.width,ot.height,ot.depth,0,Tt,Bt,ot.data);else if(w.isFramebufferTexture){if(ve)if(Zt)e.texStorage2D(i.TEXTURE_2D,gt,Gt,ot.width,ot.height);else{let $=ot.width,nt=ot.height;for(let wt=0;wt<gt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Gt,$,nt,0,Tt,Bt,null),$>>=1,nt>>=1}}else if(ae.length>0){if(Zt&&ve){let $=St(ae[0]);e.texStorage2D(i.TEXTURE_2D,gt,Gt,$.width,$.height)}for(let $=0,nt=ae.length;$<nt;$++)At=ae[$],Zt?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Tt,Bt,At):e.texImage2D(i.TEXTURE_2D,$,Gt,Tt,Bt,At);w.generateMipmaps=!1}else if(Zt){if(ve){let $=St(ot);e.texStorage2D(i.TEXTURE_2D,gt,Gt,$.width,$.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Bt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Gt,Tt,Bt,ot);m(w)&&p(J),Et.__version=Z.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function tt(R,w,V){if(w.image.length!==6)return;let J=Ct(R,w),j=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let Z=n.get(j);if(j.version!==Z.__version||J===!0){e.activeTexture(i.TEXTURE0+V);let Et=oe.getPrimaries(oe.workingColorSpace),ut=w.colorSpace===li?null:oe.getPrimaries(w.colorSpace),xt=w.colorSpace===li||Et===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let Qt=w.isCompressedTexture||w.image[0].isCompressedTexture,ot=w.image[0]&&w.image[0].isDataTexture,Tt=[];for(let nt=0;nt<6;nt++)!Qt&&!ot?Tt[nt]=v(w.image[nt],!0,s.maxCubemapSize):Tt[nt]=ot?w.image[nt].image:w.image[nt],Tt[nt]=Nt(w,Tt[nt]);let Bt=Tt[0],Gt=r.convert(w.format,w.colorSpace),At=r.convert(w.type),ae=_(w.internalFormat,Gt,At,w.colorSpace),Zt=w.isVideoTexture!==!0,ve=Z.__version===void 0||J===!0,F=j.dataReady,gt=P(w,Bt);Pt(i.TEXTURE_CUBE_MAP,w);let $;if(Qt){Zt&&ve&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,ae,Bt.width,Bt.height);for(let nt=0;nt<6;nt++){$=Tt[nt].mipmaps;for(let wt=0;wt<$.length;wt++){let yt=$[wt];w.format!==bn?Gt!==null?Zt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,0,0,yt.width,yt.height,Gt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,ae,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,0,0,yt.width,yt.height,Gt,At,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt,ae,yt.width,yt.height,0,Gt,At,yt.data)}}}else{if($=w.mipmaps,Zt&&ve){$.length>0&&gt++;let nt=St(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,ae,nt.width,nt.height)}for(let nt=0;nt<6;nt++)if(ot){Zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Tt[nt].width,Tt[nt].height,Gt,At,Tt[nt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ae,Tt[nt].width,Tt[nt].height,0,Gt,At,Tt[nt].data);for(let wt=0;wt<$.length;wt++){let Yt=$[wt].image[nt].image;Zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,0,0,Yt.width,Yt.height,Gt,At,Yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,ae,Yt.width,Yt.height,0,Gt,At,Yt.data)}}else{Zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,0,0,Gt,At,Tt[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,0,ae,Gt,At,Tt[nt]);for(let wt=0;wt<$.length;wt++){let yt=$[wt];Zt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,0,0,Gt,At,yt.image[nt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+nt,wt+1,ae,Gt,At,yt.image[nt])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),Z.__version=j.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ct(R,w,V,J,j,Z){let Et=r.convert(V.format,V.colorSpace),ut=r.convert(V.type),xt=_(V.internalFormat,Et,ut,V.colorSpace),Qt=n.get(w),ot=n.get(V);if(ot.__renderTarget=w,!Qt.__hasExternalTextures){let Tt=Math.max(1,w.width>>Z),Bt=Math.max(1,w.height>>Z);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,Z,xt,Tt,Bt,w.depth,0,Et,ut,null):e.texImage2D(j,Z,xt,Tt,Bt,0,Et,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,j,ot.__webglTexture,0,ft(w)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,j,ot.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(R,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let J=w.depthTexture,j=J&&J.isDepthTexture?J.type:null,Z=y(w.stencilBuffer,j),Et=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=ft(w);Mt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,Z,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,R)}else{let J=w.textures;for(let j=0;j<J.length;j++){let Z=J[j],Et=r.convert(Z.format,Z.colorSpace),ut=r.convert(Z.type),xt=_(Z.internalFormat,Et,ut,Z.colorSpace),Qt=ft(w);V&&Mt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Qt,xt,w.width,w.height):Mt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Qt,xt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),U(w.depthTexture,0);let j=J.__webglTexture,Z=ft(w);if(w.depthTexture.format===cs)Mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(w.depthTexture.format===gs)Mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function vt(R){let w=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",j)};J.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=J}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");mt(w.__webglFramebuffer,R)}else if(V){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=i.createRenderbuffer(),K(w.__webglDepthbuffer[J],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),K(w.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,j)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ut(R,w,V){let J=n.get(R);w!==void 0&&ct(J.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&vt(R)}function qt(R){let w=R.texture,V=n.get(R),J=n.get(w);R.addEventListener("dispose",E);let j=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Et=j.length>1;if(Et||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=w.version,a.memory.textures++),Z){V.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[ut]=[];for(let xt=0;xt<w.mipmaps.length;xt++)V.__webglFramebuffer[ut][xt]=i.createFramebuffer()}else V.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ut=0;ut<w.mipmaps.length;ut++)V.__webglFramebuffer[ut]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Et)for(let ut=0,xt=j.length;ut<xt;ut++){let Qt=n.get(j[ut]);Qt.__webglTexture===void 0&&(Qt.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Mt(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ut=0;ut<j.length;ut++){let xt=j[ut];V.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ut]);let Qt=r.convert(xt.format,xt.colorSpace),ot=r.convert(xt.type),Tt=_(xt.internalFormat,Qt,ot,xt.colorSpace,R.isXRRenderTarget===!0),Bt=ft(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Bt,Tt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,V.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),K(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),Pt(i.TEXTURE_CUBE_MAP,w);for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)ct(V.__webglFramebuffer[ut][xt],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,xt);else ct(V.__webglFramebuffer[ut],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ut=0,xt=j.length;ut<xt;ut++){let Qt=j[ut],ot=n.get(Qt);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),Pt(i.TEXTURE_2D,Qt),ct(V.__webglFramebuffer,R,Qt,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),m(Qt)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,J.__webglTexture),Pt(ut,w),w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)ct(V.__webglFramebuffer[xt],R,w,i.COLOR_ATTACHMENT0,ut,xt);else ct(V.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,ut,0);m(w)&&p(ut),e.unbindTexture()}R.depthBuffer&&vt(R)}function pt(R){let w=R.textures;for(let V=0,J=w.length;V<J;V++){let j=w[V];if(m(j)){let Z=x(R),Et=n.get(j).__webglTexture;e.bindTexture(Z,Et),p(Z),e.unbindTexture()}}}let zt=[],L=[];function jt(R){if(R.samples>0){if(Mt(R)===!1){let w=R.textures,V=R.width,J=R.height,j=i.COLOR_BUFFER_BIT,Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(R),ut=w.length>1;if(ut)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);let Qt=n.get(w[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Qt,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,j,i.NEAREST),l===!0&&(zt.length=0,L.length=0,zt.push(i.COLOR_ATTACHMENT0+xt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(zt.push(Z),L.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,zt))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);let Qt=n.get(w[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,Qt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ft(R){return Math.min(s.maxSamples,R.samples)}function Mt(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ht(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Nt(R,w){let V=R.colorSpace,J=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==gi&&V!==li&&(oe.getTransfer(V)===ge?(J!==bn||j!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function St(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=z,this.resetTextureUnits=I,this.setTexture2D=U,this.setTexture2DArray=N,this.setTexture3D=q,this.setTextureCube=H,this.rebindTextures=Ut,this.setupRenderTarget=qt,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=jt,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Mt}function Bg(i,t){function e(n,s=li){let r,a=oe.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===Nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.BYTE;if(n===Ah)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===Dl)return i.INT;if(n===pn)return i.UNSIGNED_INT;if(n===Gn)return i.FLOAT;if(n===Vi)return i.HALF_FLOAT;if(n===Ch)return i.ALPHA;if(n===Ph)return i.RGB;if(n===bn)return i.RGBA;if(n===Ih)return i.LUMINANCE;if(n===Lh)return i.LUMINANCE_ALPHA;if(n===cs)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===Dh)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===Nh)return i.RG;if(n===zl)return i.RG_INTEGER;if(n===kl)return i.RGBA_INTEGER;if(n===Nr||n===Ur||n===Fr||n===zr)if(a===ge)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Nr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Nr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===Ur)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Fr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Po||n===Io||n===Lo||n===Do)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===No||n===Uo||n===Fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===No||n===Uo)return a===ge?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===zo||n===ko||n===Oo||n===Bo||n===Vo||n===Ho||n===Go||n===Wo||n===Xo||n===qo||n===Yo||n===Ko||n===$o||n===Zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===zo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===ko)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ho)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Go)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Wo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ko)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$o)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zo)return a===ge?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===kr||n===Jo||n===jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===kr)return a===ge?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uh||n===Qo||n===tl||n===el)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===kr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var xl=class extends Be{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ci=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Vg={type:"move"},Gs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Vg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Hg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Gg=`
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

}`,yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new an,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new se({vertexShader:Hg,fragmentShader:Gg,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new te(new ki(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_l=class extends di{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=new yl,m=e.getContextAttributes(),p=null,x=null,_=[],y=[],P=new ie,S=null,E=new Be;E.viewport=new Re;let A=new Be;A.viewport=new Re;let b=[E,A],M=new xl,C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let tt=_[X];return tt===void 0&&(tt=new Gs,_[X]=tt),tt.getTargetRaySpace()},this.getControllerGrip=function(X){let tt=_[X];return tt===void 0&&(tt=new Gs,_[X]=tt),tt.getGripSpace()},this.getHand=function(X){let tt=_[X];return tt===void 0&&(tt=new Gs,_[X]=tt),tt.getHandSpace()};function z(X){let tt=y.indexOf(X.inputSource);if(tt===-1)return;let ct=_[tt];ct!==void 0&&(ct.update(X.inputSource,X.frame,c||a),ct.dispatchEvent({type:X.type,data:X.inputSource}))}function k(){s.removeEventListener("select",z),s.removeEventListener("selectstart",z),s.removeEventListener("selectend",z),s.removeEventListener("squeeze",z),s.removeEventListener("squeezestart",z),s.removeEventListener("squeezeend",z),s.removeEventListener("end",k),s.removeEventListener("inputsourceschange",U);for(let X=0;X<_.length;X++){let tt=y[X];tt!==null&&(y[X]=null,_[X].disconnect(tt))}C=null,I=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,x=null,Ct.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",z),s.addEventListener("selectstart",z),s.addEventListener("selectend",z),s.addEventListener("squeeze",z),s.addEventListener("squeezestart",z),s.addEventListener("squeezeend",z),s.addEventListener("end",k),s.addEventListener("inputsourceschange",U),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let tt={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,tt),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Oe(d.framebufferWidth,d.framebufferHeight,{format:bn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let tt=null,ct=null,K=null;m.depth&&(K=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,tt=m.stencil?gs:cs,ct=m.stencil?ms:pn);let mt={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(mt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Oe(f.textureWidth,f.textureHeight,{format:bn,type:qn,depthTexture:new Kn(f.textureWidth,f.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,tt),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Ct.setContext(s),Ct.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function U(X){for(let tt=0;tt<X.removed.length;tt++){let ct=X.removed[tt],K=y.indexOf(ct);K>=0&&(y[K]=null,_[K].disconnect(ct))}for(let tt=0;tt<X.added.length;tt++){let ct=X.added[tt],K=y.indexOf(ct);if(K===-1){for(let vt=0;vt<_.length;vt++)if(vt>=y.length){y.push(ct),K=vt;break}else if(y[vt]===null){y[vt]=ct,K=vt;break}if(K===-1)break}let mt=_[K];mt&&mt.connect(ct)}}let N=new D,q=new D;function H(X,tt,ct){N.setFromMatrixPosition(tt.matrixWorld),q.setFromMatrixPosition(ct.matrixWorld);let K=N.distanceTo(q),mt=tt.projectionMatrix.elements,vt=ct.projectionMatrix.elements,Ut=mt[14]/(mt[10]-1),qt=mt[14]/(mt[10]+1),pt=(mt[9]+1)/mt[5],zt=(mt[9]-1)/mt[5],L=(mt[8]-1)/mt[0],jt=(vt[8]+1)/vt[0],ft=Ut*L,Mt=Ut*jt,ht=K/(-L+jt),Nt=ht*-L;if(tt.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Nt),X.translateZ(ht),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),mt[10]===-1)X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse);else{let St=Ut+ht,R=qt+ht,w=ft-Nt,V=Mt+(K-Nt),J=pt*qt/R*St,j=zt*qt/R*St;X.projectionMatrix.makePerspective(w,V,J,j,St,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Q(X,tt){tt===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(tt.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let tt=X.near,ct=X.far;v.texture!==null&&(v.depthNear>0&&(tt=v.depthNear),v.depthFar>0&&(ct=v.depthFar)),M.near=A.near=E.near=tt,M.far=A.far=E.far=ct,(C!==M.near||I!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,I=M.far),E.layers.mask=X.layers.mask|2,A.layers.mask=X.layers.mask|4,M.layers.mask=E.layers.mask|A.layers.mask;let K=X.parent,mt=M.cameras;Q(M,K);for(let vt=0;vt<mt.length;vt++)Q(mt[vt],K);mt.length===2?H(M,E,A):M.projectionMatrix.copy(E.projectionMatrix),it(X,M,K)};function it(X,tt,ct){ct===null?X.matrix.copy(tt.matrixWorld):(X.matrix.copy(ct.matrixWorld),X.matrix.invert(),X.matrix.multiply(tt.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(tt.projectionMatrix),X.projectionMatrixInverse.copy(tt.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=il*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let at=null;function Pt(X,tt){if(h=tt.getViewerPose(c||a),g=tt,h!==null){let ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let K=!1;ct.length!==M.cameras.length&&(M.cameras.length=0,K=!0);for(let vt=0;vt<ct.length;vt++){let Ut=ct[vt],qt=null;if(d!==null)qt=d.getViewport(Ut);else{let zt=u.getViewSubImage(f,Ut);qt=zt.viewport,vt===0&&(t.setRenderTargetTextures(x,zt.colorTexture,f.ignoreDepthValues?void 0:zt.depthStencilTexture),t.setRenderTarget(x))}let pt=b[vt];pt===void 0&&(pt=new Be,pt.layers.enable(vt),pt.viewport=new Re,b[vt]=pt),pt.matrix.fromArray(Ut.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(Ut.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(qt.x,qt.y,qt.width,qt.height),vt===0&&(M.matrix.copy(pt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),K===!0&&M.cameras.push(pt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")){let vt=u.getDepthInformation(ct[0]);vt&&vt.isValid&&vt.texture&&v.init(t,vt,s.renderState)}}for(let ct=0;ct<_.length;ct++){let K=y[ct],mt=_[ct];K!==null&&mt!==void 0&&mt.update(K,tt,c||a)}at&&at(X,tt),tt.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:tt}),g=null}let Ct=new Bh;Ct.setAnimationLoop(Pt),this.setAnimationLoop=function(X){at=X},this.dispose=function(){}}},Pi=new Yn,Wg=new le;function Xg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Oh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Xe&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Xe&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,Pi.copy(y),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),m.envMapRotation.value.setFromMatrix4(Wg.makeRotationFromEuler(Pi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Xe&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function qg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let y=_.program;n.uniformBlockBinding(x,y)}function c(x,_){let y=s[x.id];y===void 0&&(g(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",m));let P=_.program;n.updateUBOMapping(x,P);let S=t.render.frame;r[x.id]!==S&&(f(x),r[x.id]=S)}function h(x){let _=u();x.__bindingPointIndex=_;let y=i.createBuffer(),P=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,P,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let _=s[x.id],y=x.uniforms,P=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,E=y.length;S<E;S++){let A=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,M=A.length;b<M;b++){let C=A[b];if(d(C,S,b,P)===!0){let I=C.__offset,z=Array.isArray(C.value)?C.value:[C.value],k=0;for(let U=0;U<z.length;U++){let N=z[U],q=v(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,I+k,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,k),k+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,_,y,P){let S=x.value,E=_+"_"+y;if(P[E]===void 0)return typeof S=="number"||typeof S=="boolean"?P[E]=S:P[E]=S.clone(),!0;{let A=P[E];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return P[E]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(x){let _=x.uniforms,y=0,P=16;for(let E=0,A=_.length;E<A;E++){let b=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,C=b.length;M<C;M++){let I=b[M],z=Array.isArray(I.value)?I.value:[I.value];for(let k=0,U=z.length;k<U;k++){let N=z[k],q=v(N),H=y%P,Q=H%q.boundary,it=H+Q;y+=Q,it!==0&&P-it<q.storage&&(y+=P-it),I.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=q.storage}}}let S=y%P;return S>0&&(y+=P-S),x.__size=y,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Jr=class{constructor(t={}){let{canvas:e=Zf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,x=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=dn,this.toneMapping=ui,this.toneMappingExposure=1;let y=this,P=!1,S=0,E=0,A=null,b=-1,M=null,C=new Re,I=new Re,z=null,k=new Vt(0),U=0,N=e.width,q=e.height,H=1,Q=null,it=null,at=new Re(0,0,N,q),Pt=new Re(0,0,N,q),Ct=!1,X=new $r,tt=!1,ct=!1,K=new le,mt=new le,vt=new D,Ut=new Re,qt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function zt(){return A===null?H:1}let L=n;function jt(T,O){return e.getContext(T,O)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ll}`),e.addEventListener("webglcontextlost",nt,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),L===null){let O="webgl2";if(L=jt(O,T),L===null)throw jt(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ft,Mt,ht,Nt,St,R,w,V,J,j,Z,Et,ut,xt,Qt,ot,Tt,Bt,Gt,At,ae,Zt,ve,F;function gt(){ft=new lm(L),ft.init(),Zt=new Bg(L,ft),Mt=new nm(L,ft,t,Zt),ht=new zg(L,ft),Mt.reverseDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),Nt=new um(L),St=new Sg,R=new Og(L,ft,ht,St,Mt,Zt,Nt),w=new sm(y),V=new om(y),J=new xd(L),ve=new tm(L,J),j=new cm(L,J,Nt,ve),Z=new dm(L,j,J,Nt),Gt=new fm(L,Mt,R),ot=new im(St),Et=new bg(y,w,V,ft,Mt,ve,ot),ut=new Xg(y,St),xt=new Tg,Qt=new Lg(ft),Bt=new Qp(y,w,V,ht,Z,d,l),Tt=new Ug(y,Z,Mt),F=new qg(L,Nt,Mt,ht),At=new em(L,ft,Nt),ae=new hm(L,ft,Nt),Nt.programs=Et.programs,y.capabilities=Mt,y.extensions=ft,y.properties=St,y.renderLists=xt,y.shadowMap=Tt,y.state=ht,y.info=Nt}gt();let $=new _l(y,L);this.xr=$,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=ft.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ft.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(T){T!==void 0&&(H=T,this.setSize(N,q,!1))},this.getSize=function(T){return T.set(N,q)},this.setSize=function(T,O,G=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=T,q=O,e.width=Math.floor(T*H),e.height=Math.floor(O*H),G===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(N*H,q*H).floor()},this.setDrawingBufferSize=function(T,O,G){N=T,q=O,H=G,e.width=Math.floor(T*G),e.height=Math.floor(O*G),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(at)},this.setViewport=function(T,O,G,W){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,O,G,W),ht.viewport(C.copy(at).multiplyScalar(H).round())},this.getScissor=function(T){return T.copy(Pt)},this.setScissor=function(T,O,G,W){T.isVector4?Pt.set(T.x,T.y,T.z,T.w):Pt.set(T,O,G,W),ht.scissor(I.copy(Pt).multiplyScalar(H).round())},this.getScissorTest=function(){return Ct},this.setScissorTest=function(T){ht.setScissorTest(Ct=T)},this.setOpaqueSort=function(T){Q=T},this.setTransparentSort=function(T){it=T},this.getClearColor=function(T){return T.copy(Bt.getClearColor())},this.setClearColor=function(){Bt.setClearColor.apply(Bt,arguments)},this.getClearAlpha=function(){return Bt.getClearAlpha()},this.setClearAlpha=function(){Bt.setClearAlpha.apply(Bt,arguments)},this.clear=function(T=!0,O=!0,G=!0){let W=0;if(T){let B=!1;if(A!==null){let lt=A.texture.format;B=lt===kl||lt===zl||lt===Fl}if(B){let lt=A.texture.type,_t=lt===qn||lt===pn||lt===Xs||lt===ms||lt===Nl||lt===Ul,It=Bt.getClearColor(),Lt=Bt.getClearAlpha(),Wt=It.r,Kt=It.g,Dt=It.b;_t?(g[0]=Wt,g[1]=Kt,g[2]=Dt,g[3]=Lt,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=Wt,v[1]=Kt,v[2]=Dt,v[3]=Lt,L.clearBufferiv(L.COLOR,0,v))}else W|=L.COLOR_BUFFER_BIT}O&&(W|=L.DEPTH_BUFFER_BIT),G&&(W|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(W)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",nt,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),xt.dispose(),Qt.dispose(),St.dispose(),w.dispose(),V.dispose(),Z.dispose(),ve.dispose(),F.dispose(),Et.dispose(),$.dispose(),$.removeEventListener("sessionstart",gc),$.removeEventListener("sessionend",vc),Si.stop()};function nt(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let T=Nt.autoReset,O=Tt.enabled,G=Tt.autoUpdate,W=Tt.needsUpdate,B=Tt.type;gt(),Nt.autoReset=T,Tt.enabled=O,Tt.autoUpdate=G,Tt.needsUpdate=W,Tt.type=B}function yt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Yt(T){let O=T.target;O.removeEventListener("dispose",Yt),Te(O)}function Te(T){Ve(T),St.remove(T)}function Ve(T){let O=St.get(T).programs;O!==void 0&&(O.forEach(function(G){Et.releaseProgram(G)}),T.isShaderMaterial&&Et.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,G,W,B,lt){O===null&&(O=qt);let _t=B.isMesh&&B.matrixWorld.determinant()<0,It=sf(T,O,G,W,B);ht.setMaterial(W,_t);let Lt=G.index,Wt=1;if(W.wireframe===!0){if(Lt=j.getWireframeAttribute(G),Lt===void 0)return;Wt=2}let Kt=G.drawRange,Dt=G.attributes.position,ue=Kt.start*Wt,xe=(Kt.start+Kt.count)*Wt;lt!==null&&(ue=Math.max(ue,lt.start*Wt),xe=Math.min(xe,(lt.start+lt.count)*Wt)),Lt!==null?(ue=Math.max(ue,0),xe=Math.min(xe,Lt.count)):Dt!=null&&(ue=Math.max(ue,0),xe=Math.min(xe,Dt.count));let ye=xe-ue;if(ye<0||ye===1/0)return;ve.setup(B,W,It,G,Lt);let Je,fe=At;if(Lt!==null&&(Je=J.get(Lt),fe=ae,fe.setIndex(Je)),B.isMesh)W.wireframe===!0?(ht.setLineWidth(W.wireframeLinewidth*zt()),fe.setMode(L.LINES)):fe.setMode(L.TRIANGLES);else if(B.isLine){let Ft=W.linewidth;Ft===void 0&&(Ft=1),ht.setLineWidth(Ft*zt()),B.isLineSegments?fe.setMode(L.LINES):B.isLineLoop?fe.setMode(L.LINE_LOOP):fe.setMode(L.LINE_STRIP)}else B.isPoints?fe.setMode(L.POINTS):B.isSprite&&fe.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)fe.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))fe.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let Ft=B._multiDrawStarts,Un=B._multiDrawCounts,de=B._multiDrawCount,yn=Lt?J.get(Lt).bytesPerElement:1,qi=St.get(W).currentProgram.getUniforms();for(let nn=0;nn<de;nn++)qi.setValue(L,"_gl_DrawID",nn),fe.render(Ft[nn]/yn,Un[nn])}else if(B.isInstancedMesh)fe.renderInstances(ue,ye,B.count);else if(G.isInstancedBufferGeometry){let Ft=G._maxInstanceCount!==void 0?G._maxInstanceCount:1/0,Un=Math.min(G.instanceCount,Ft);fe.renderInstances(ue,ye,Un)}else fe.render(ue,ye)};function pe(T,O,G){T.transparent===!0&&T.side===Se&&T.forceSinglePass===!1?(T.side=Xe,T.needsUpdate=!0,ur(T,O,G),T.side=fi,T.needsUpdate=!0,ur(T,O,G),T.side=Se):ur(T,O,G)}this.compile=function(T,O,G=null){G===null&&(G=T),p=Qt.get(G),p.init(O),_.push(p),G.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==G&&T.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let W=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let lt=B.material;if(lt)if(Array.isArray(lt))for(let _t=0;_t<lt.length;_t++){let It=lt[_t];pe(It,G,B),W.add(It)}else pe(lt,G,B),W.add(lt)}),_.pop(),p=null,W},this.compileAsync=function(T,O,G=null){let W=this.compile(T,O,G);return new Promise(B=>{function lt(){if(W.forEach(function(_t){St.get(_t).currentProgram.isReady()&&W.delete(_t)}),W.size===0){B(T);return}setTimeout(lt,10)}ft.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let xn=null;function Nn(T){xn&&xn(T)}function gc(){Si.stop()}function vc(){Si.start()}let Si=new Bh;Si.setAnimationLoop(Nn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(T){xn=T,$.setAnimationLoop(T),T===null?Si.stop():Si.start()},$.addEventListener("sessionstart",gc),$.addEventListener("sessionend",vc),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(O),O=$.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,O,A),p=Qt.get(T,_.length),p.init(O),_.push(p),mt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),X.setFromProjectionMatrix(mt),ct=this.localClippingEnabled,tt=ot.init(this.clippingPlanes,ct),m=xt.get(T,x.length),m.init(),x.push(m),$.enabled===!0&&$.isPresenting===!0){let lt=y.xr.getDepthSensingMesh();lt!==null&&Oa(lt,O,-1/0,y.sortObjects)}Oa(T,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Q,it),pt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,pt&&Bt.addToRenderList(m,T),this.info.render.frame++,tt===!0&&ot.beginShadows();let G=p.state.shadowsArray;Tt.render(G,T,O),tt===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let W=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let lt=O.cameras;if(B.length>0)for(let _t=0,It=lt.length;_t<It;_t++){let Lt=lt[_t];yc(W,B,T,Lt)}pt&&Bt.render(T);for(let _t=0,It=lt.length;_t<It;_t++){let Lt=lt[_t];xc(m,T,Lt,Lt.viewport)}}else B.length>0&&yc(W,B,T,O),pt&&Bt.render(T),xc(m,T,O);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(y,T,O),ve.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],tt===!0&&ot.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Oa(T,O,G,W){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)G=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||X.intersectsSprite(T)){W&&Ut.setFromMatrixPosition(T.matrixWorld).applyMatrix4(mt);let _t=Z.update(T),It=T.material;It.visible&&m.push(T,_t,It,G,Ut.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||X.intersectsObject(T))){let _t=Z.update(T),It=T.material;if(W&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ut.copy(T.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ut.copy(_t.boundingSphere.center)),Ut.applyMatrix4(T.matrixWorld).applyMatrix4(mt)),Array.isArray(It)){let Lt=_t.groups;for(let Wt=0,Kt=Lt.length;Wt<Kt;Wt++){let Dt=Lt[Wt],ue=It[Dt.materialIndex];ue&&ue.visible&&m.push(T,_t,ue,G,Ut.z,Dt)}}else It.visible&&m.push(T,_t,It,G,Ut.z,null)}}let lt=T.children;for(let _t=0,It=lt.length;_t<It;_t++)Oa(lt[_t],O,G,W)}function xc(T,O,G,W){let B=T.opaque,lt=T.transmissive,_t=T.transparent;p.setupLightsView(G),tt===!0&&ot.setGlobalState(y.clippingPlanes,G),W&&ht.viewport(C.copy(W)),B.length>0&&hr(B,O,G),lt.length>0&&hr(lt,O,G),_t.length>0&&hr(_t,O,G),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function yc(T,O,G,W){if((G.isScene===!0?G.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[W.id]===void 0&&(p.state.transmissionRenderTarget[W.id]=new Oe(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Vi:qn,minFilter:Fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:oe.workingColorSpace}));let lt=p.state.transmissionRenderTarget[W.id],_t=W.viewport||C;lt.setSize(_t.z,_t.w);let It=y.getRenderTarget();y.setRenderTarget(lt),y.getClearColor(k),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),pt&&Bt.render(G);let Lt=y.toneMapping;y.toneMapping=ui;let Wt=W.viewport;if(W.viewport!==void 0&&(W.viewport=void 0),p.setupLightsView(W),tt===!0&&ot.setGlobalState(y.clippingPlanes,W),hr(T,G,W),R.updateMultisampleRenderTarget(lt),R.updateRenderTargetMipmap(lt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Kt=!1;for(let Dt=0,ue=O.length;Dt<ue;Dt++){let xe=O[Dt],ye=xe.object,Je=xe.geometry,fe=xe.material,Ft=xe.group;if(fe.side===Se&&ye.layers.test(W.layers)){let Un=fe.side;fe.side=Xe,fe.needsUpdate=!0,_c(ye,G,W,Je,fe,Ft),fe.side=Un,fe.needsUpdate=!0,Kt=!0}}Kt===!0&&(R.updateMultisampleRenderTarget(lt),R.updateRenderTargetMipmap(lt))}y.setRenderTarget(It),y.setClearColor(k,U),Wt!==void 0&&(W.viewport=Wt),y.toneMapping=Lt}function hr(T,O,G){let W=O.isScene===!0?O.overrideMaterial:null;for(let B=0,lt=T.length;B<lt;B++){let _t=T[B],It=_t.object,Lt=_t.geometry,Wt=W===null?_t.material:W,Kt=_t.group;It.layers.test(G.layers)&&_c(It,O,G,Lt,Wt,Kt)}}function _c(T,O,G,W,B,lt){T.onBeforeRender(y,O,G,W,B,lt),T.modelViewMatrix.multiplyMatrices(G.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(y,O,G,W,T,lt),B.transparent===!0&&B.side===Se&&B.forceSinglePass===!1?(B.side=Xe,B.needsUpdate=!0,y.renderBufferDirect(G,O,W,B,T,lt),B.side=fi,B.needsUpdate=!0,y.renderBufferDirect(G,O,W,B,T,lt),B.side=Se):y.renderBufferDirect(G,O,W,B,T,lt),T.onAfterRender(y,O,G,W,B,lt)}function ur(T,O,G){O.isScene!==!0&&(O=qt);let W=St.get(T),B=p.state.lights,lt=p.state.shadowsArray,_t=B.state.version,It=Et.getParameters(T,B.state,lt,O,G),Lt=Et.getProgramCacheKey(It),Wt=W.programs;W.environment=T.isMeshStandardMaterial?O.environment:null,W.fog=O.fog,W.envMap=(T.isMeshStandardMaterial?V:w).get(T.envMap||W.environment),W.envMapRotation=W.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,Wt===void 0&&(T.addEventListener("dispose",Yt),Wt=new Map,W.programs=Wt);let Kt=Wt.get(Lt);if(Kt!==void 0){if(W.currentProgram===Kt&&W.lightsStateVersion===_t)return wc(T,It),Kt}else It.uniforms=Et.getUniforms(T),T.onBeforeCompile(It,y),Kt=Et.acquireProgram(It,Lt),Wt.set(Lt,Kt),W.uniforms=It.uniforms;let Dt=W.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Dt.clippingPlanes=ot.uniform),wc(T,It),W.needsLights=af(T),W.lightsStateVersion=_t,W.needsLights&&(Dt.ambientLightColor.value=B.state.ambient,Dt.lightProbe.value=B.state.probe,Dt.directionalLights.value=B.state.directional,Dt.directionalLightShadows.value=B.state.directionalShadow,Dt.spotLights.value=B.state.spot,Dt.spotLightShadows.value=B.state.spotShadow,Dt.rectAreaLights.value=B.state.rectArea,Dt.ltc_1.value=B.state.rectAreaLTC1,Dt.ltc_2.value=B.state.rectAreaLTC2,Dt.pointLights.value=B.state.point,Dt.pointLightShadows.value=B.state.pointShadow,Dt.hemisphereLights.value=B.state.hemi,Dt.directionalShadowMap.value=B.state.directionalShadowMap,Dt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Dt.spotShadowMap.value=B.state.spotShadowMap,Dt.spotLightMatrix.value=B.state.spotLightMatrix,Dt.spotLightMap.value=B.state.spotLightMap,Dt.pointShadowMap.value=B.state.pointShadowMap,Dt.pointShadowMatrix.value=B.state.pointShadowMatrix),W.currentProgram=Kt,W.uniformsList=null,Kt}function Mc(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=us.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function wc(T,O){let G=St.get(T);G.outputColorSpace=O.outputColorSpace,G.batching=O.batching,G.batchingColor=O.batchingColor,G.instancing=O.instancing,G.instancingColor=O.instancingColor,G.instancingMorph=O.instancingMorph,G.skinning=O.skinning,G.morphTargets=O.morphTargets,G.morphNormals=O.morphNormals,G.morphColors=O.morphColors,G.morphTargetsCount=O.morphTargetsCount,G.numClippingPlanes=O.numClippingPlanes,G.numIntersection=O.numClipIntersection,G.vertexAlphas=O.vertexAlphas,G.vertexTangents=O.vertexTangents,G.toneMapping=O.toneMapping}function sf(T,O,G,W,B){O.isScene!==!0&&(O=qt),R.resetTextureUnits();let lt=O.fog,_t=W.isMeshStandardMaterial?O.environment:null,It=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:gi,Lt=(W.isMeshStandardMaterial?V:w).get(W.envMap||_t),Wt=W.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,Kt=!!G.attributes.tangent&&(!!W.normalMap||W.anisotropy>0),Dt=!!G.morphAttributes.position,ue=!!G.morphAttributes.normal,xe=!!G.morphAttributes.color,ye=ui;W.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(ye=y.toneMapping);let Je=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,fe=Je!==void 0?Je.length:0,Ft=St.get(W),Un=p.state.lights;if(tt===!0&&(ct===!0||T!==M)){let un=T===M&&W.id===b;ot.setState(W,T,un)}let de=!1;W.version===Ft.__version?(Ft.needsLights&&Ft.lightsStateVersion!==Un.state.version||Ft.outputColorSpace!==It||B.isBatchedMesh&&Ft.batching===!1||!B.isBatchedMesh&&Ft.batching===!0||B.isBatchedMesh&&Ft.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&Ft.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&Ft.instancing===!1||!B.isInstancedMesh&&Ft.instancing===!0||B.isSkinnedMesh&&Ft.skinning===!1||!B.isSkinnedMesh&&Ft.skinning===!0||B.isInstancedMesh&&Ft.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&Ft.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&Ft.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&Ft.instancingMorph===!1&&B.morphTexture!==null||Ft.envMap!==Lt||W.fog===!0&&Ft.fog!==lt||Ft.numClippingPlanes!==void 0&&(Ft.numClippingPlanes!==ot.numPlanes||Ft.numIntersection!==ot.numIntersection)||Ft.vertexAlphas!==Wt||Ft.vertexTangents!==Kt||Ft.morphTargets!==Dt||Ft.morphNormals!==ue||Ft.morphColors!==xe||Ft.toneMapping!==ye||Ft.morphTargetsCount!==fe)&&(de=!0):(de=!0,Ft.__version=W.version);let yn=Ft.currentProgram;de===!0&&(yn=ur(W,O,B));let qi=!1,nn=!1,Ns=!1,_e=yn.getUniforms(),An=Ft.uniforms;if(ht.useProgram(yn.program)&&(qi=!0,nn=!0,Ns=!0),W.id!==b&&(b=W.id,nn=!0),qi||M!==T){ht.buffers.depth.getReversed()?(K.copy(T.projectionMatrix),jf(K),Qf(K),_e.setValue(L,"projectionMatrix",K)):_e.setValue(L,"projectionMatrix",T.projectionMatrix),_e.setValue(L,"viewMatrix",T.matrixWorldInverse);let ti=_e.map.cameraPosition;ti!==void 0&&ti.setValue(L,vt.setFromMatrixPosition(T.matrixWorld)),Mt.logarithmicDepthBuffer&&_e.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(W.isMeshPhongMaterial||W.isMeshToonMaterial||W.isMeshLambertMaterial||W.isMeshBasicMaterial||W.isMeshStandardMaterial||W.isShaderMaterial)&&_e.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,nn=!0,Ns=!0)}if(B.isSkinnedMesh){_e.setOptional(L,B,"bindMatrix"),_e.setOptional(L,B,"bindMatrixInverse");let un=B.skeleton;un&&(un.boneTexture===null&&un.computeBoneTexture(),_e.setValue(L,"boneTexture",un.boneTexture,R))}B.isBatchedMesh&&(_e.setOptional(L,B,"batchingTexture"),_e.setValue(L,"batchingTexture",B._matricesTexture,R),_e.setOptional(L,B,"batchingIdTexture"),_e.setValue(L,"batchingIdTexture",B._indirectTexture,R),_e.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&_e.setValue(L,"batchingColorTexture",B._colorsTexture,R));let Us=G.morphAttributes;if((Us.position!==void 0||Us.normal!==void 0||Us.color!==void 0)&&Gt.update(B,G,yn),(nn||Ft.receiveShadow!==B.receiveShadow)&&(Ft.receiveShadow=B.receiveShadow,_e.setValue(L,"receiveShadow",B.receiveShadow)),W.isMeshGouraudMaterial&&W.envMap!==null&&(An.envMap.value=Lt,An.flipEnvMap.value=Lt.isCubeTexture&&Lt.isRenderTargetTexture===!1?-1:1),W.isMeshStandardMaterial&&W.envMap===null&&O.environment!==null&&(An.envMapIntensity.value=O.environmentIntensity),nn&&(_e.setValue(L,"toneMappingExposure",y.toneMappingExposure),Ft.needsLights&&rf(An,Ns),lt&&W.fog===!0&&ut.refreshFogUniforms(An,lt),ut.refreshMaterialUniforms(An,W,H,q,p.state.transmissionRenderTarget[T.id]),us.upload(L,Mc(Ft),An,R)),W.isShaderMaterial&&W.uniformsNeedUpdate===!0&&(us.upload(L,Mc(Ft),An,R),W.uniformsNeedUpdate=!1),W.isSpriteMaterial&&_e.setValue(L,"center",B.center),_e.setValue(L,"modelViewMatrix",B.modelViewMatrix),_e.setValue(L,"normalMatrix",B.normalMatrix),_e.setValue(L,"modelMatrix",B.matrixWorld),W.isShaderMaterial||W.isRawShaderMaterial){let un=W.uniformsGroups;for(let ti=0,ei=un.length;ti<ei;ti++){let bc=un[ti];F.update(bc,yn),F.bind(bc,yn)}}return yn}function rf(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function af(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,O,G){St.get(T.texture).__webglTexture=O,St.get(T.depthTexture).__webglTexture=G;let W=St.get(T);W.__hasExternalTextures=!0,W.__autoAllocateDepthBuffer=G===void 0,W.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),W.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){let G=St.get(T);G.__webglFramebuffer=O,G.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,G=0){A=T,S=O,E=G;let W=!0,B=null,lt=!1,_t=!1;if(T){let Lt=St.get(T);if(Lt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(L.FRAMEBUFFER,null),W=!1;else if(Lt.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Lt.__hasExternalTextures)R.rebindTextures(T,St.get(T.texture).__webglTexture,St.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Dt=T.depthTexture;if(Lt.__boundDepthTexture!==Dt){if(Dt!==null&&St.has(Dt)&&(T.width!==Dt.image.width||T.height!==Dt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let Wt=T.texture;(Wt.isData3DTexture||Wt.isDataArrayTexture||Wt.isCompressedArrayTexture)&&(_t=!0);let Kt=St.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Kt[O])?B=Kt[O][G]:B=Kt[O],lt=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?B=St.get(T).__webglMultisampledFramebuffer:Array.isArray(Kt)?B=Kt[G]:B=Kt,C.copy(T.viewport),I.copy(T.scissor),z=T.scissorTest}else C.copy(at).multiplyScalar(H).floor(),I.copy(Pt).multiplyScalar(H).floor(),z=Ct;if(ht.bindFramebuffer(L.FRAMEBUFFER,B)&&W&&ht.drawBuffers(T,B),ht.viewport(C),ht.scissor(I),ht.setScissorTest(z),lt){let Lt=St.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Lt.__webglTexture,G)}else if(_t){let Lt=St.get(T.texture),Wt=O||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Lt.__webglTexture,G||0,Wt)}b=-1},this.readRenderTargetPixels=function(T,O,G,W,B,lt,_t){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let It=St.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(It=It[_t]),It){ht.bindFramebuffer(L.FRAMEBUFFER,It);try{let Lt=T.texture,Wt=Lt.format,Kt=Lt.type;if(!Mt.textureFormatReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(Kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-W&&G>=0&&G<=T.height-B&&L.readPixels(O,G,W,B,Zt.convert(Wt),Zt.convert(Kt),lt)}finally{let Lt=A!==null?St.get(A).__webglFramebuffer:null;ht.bindFramebuffer(L.FRAMEBUFFER,Lt)}}},this.readRenderTargetPixelsAsync=async function(T,O,G,W,B,lt,_t){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let It=St.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(It=It[_t]),It){let Lt=T.texture,Wt=Lt.format,Kt=Lt.type;if(!Mt.textureFormatReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(Kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-W&&G>=0&&G<=T.height-B){ht.bindFramebuffer(L.FRAMEBUFFER,It);let Dt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Dt),L.bufferData(L.PIXEL_PACK_BUFFER,lt.byteLength,L.STREAM_READ),L.readPixels(O,G,W,B,Zt.convert(Wt),Zt.convert(Kt),0);let ue=A!==null?St.get(A).__webglFramebuffer:null;ht.bindFramebuffer(L.FRAMEBUFFER,ue);let xe=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await Jf(L,xe,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Dt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,lt),L.deleteBuffer(Dt),L.deleteSync(xe),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,G=0){T.isTexture!==!0&&(Vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);let W=Math.pow(2,-G),B=Math.floor(T.image.width*W),lt=Math.floor(T.image.height*W),_t=O!==null?O.x:0,It=O!==null?O.y:0;R.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,G,0,0,_t,It,B,lt),ht.unbindTexture()},this.copyTextureToTexture=function(T,O,G=null,W=null,B=0){T.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture function signature has changed."),W=arguments[0]||null,T=arguments[1],O=arguments[2],B=arguments[3]||0,G=null);let lt,_t,It,Lt,Wt,Kt,Dt,ue,xe,ye=T.isCompressedTexture?T.mipmaps[B]:T.image;G!==null?(lt=G.max.x-G.min.x,_t=G.max.y-G.min.y,It=G.isBox3?G.max.z-G.min.z:1,Lt=G.min.x,Wt=G.min.y,Kt=G.isBox3?G.min.z:0):(lt=ye.width,_t=ye.height,It=ye.depth||1,Lt=0,Wt=0,Kt=0),W!==null?(Dt=W.x,ue=W.y,xe=W.z):(Dt=0,ue=0,xe=0);let Je=Zt.convert(O.format),fe=Zt.convert(O.type),Ft;O.isData3DTexture?(R.setTexture3D(O,0),Ft=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),Ft=L.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),Ft=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let Un=L.getParameter(L.UNPACK_ROW_LENGTH),de=L.getParameter(L.UNPACK_IMAGE_HEIGHT),yn=L.getParameter(L.UNPACK_SKIP_PIXELS),qi=L.getParameter(L.UNPACK_SKIP_ROWS),nn=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,ye.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,ye.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Lt),L.pixelStorei(L.UNPACK_SKIP_ROWS,Wt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Kt);let Ns=T.isDataArrayTexture||T.isData3DTexture,_e=O.isDataArrayTexture||O.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let An=St.get(T),Us=St.get(O),un=St.get(An.__renderTarget),ti=St.get(Us.__renderTarget);ht.bindFramebuffer(L.READ_FRAMEBUFFER,un.__webglFramebuffer),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let ei=0;ei<It;ei++)Ns&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(T).__webglTexture,B,Kt+ei),T.isDepthTexture?(_e&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(O).__webglTexture,B,xe+ei),L.blitFramebuffer(Lt,Wt,lt,_t,Dt,ue,lt,_t,L.DEPTH_BUFFER_BIT,L.NEAREST)):_e?L.copyTexSubImage3D(Ft,B,Dt,ue,xe+ei,Lt,Wt,lt,_t):L.copyTexSubImage2D(Ft,B,Dt,ue,xe+ei,Lt,Wt,lt,_t);ht.bindFramebuffer(L.READ_FRAMEBUFFER,null),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else _e?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(Ft,B,Dt,ue,xe,lt,_t,It,Je,fe,ye.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(Ft,B,Dt,ue,xe,lt,_t,It,Je,ye.data):L.texSubImage3D(Ft,B,Dt,ue,xe,lt,_t,It,Je,fe,ye):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,B,Dt,ue,lt,_t,Je,fe,ye.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,B,Dt,ue,ye.width,ye.height,Je,ye.data):L.texSubImage2D(L.TEXTURE_2D,B,Dt,ue,lt,_t,Je,fe,ye);L.pixelStorei(L.UNPACK_ROW_LENGTH,Un),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,de),L.pixelStorei(L.UNPACK_SKIP_PIXELS,yn),L.pixelStorei(L.UNPACK_SKIP_ROWS,qi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,nn),B===0&&O.generateMipmaps&&L.generateMipmap(Ft),ht.unbindTexture()},this.copyTextureToTexture3D=function(T,O,G=null,W=null,B=0){return T.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),G=arguments[0]||null,W=arguments[1]||null,T=arguments[2],O=arguments[3],B=arguments[4]||0),Vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,G,W,B)},this.initRenderTarget=function(T){St.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),ht.unbindTexture()},this.resetState=function(){S=0,E=0,A=null,ht.reset(),ve.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Wn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=oe._getDrawingBufferColorSpace(t),e.unpackColorSpace=oe._getUnpackColorSpace()}};var pi=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var jr=class extends an{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Le,h=Le,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Fe=class extends Me{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var mi=class i extends Ce{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],m=n/2,p=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ot(u,3)),this.setAttribute("normal",new Ot(f,3)),this.setAttribute("uv",new Ot(d,2));function x(){let y=new D,P=new D,S=0,E=(e-t)/n;for(let A=0;A<=r;A++){let b=[],M=A/r,C=M*(e-t)+t;for(let I=0;I<=s;I++){let z=I/s,k=z*l+o,U=Math.sin(k),N=Math.cos(k);P.x=C*U,P.y=-M*n+m,P.z=C*N,u.push(P.x,P.y,P.z),y.set(U,E,N).normalize(),f.push(y.x,y.y,y.z),d.push(z,1-M),b.push(g++)}v.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){let M=v[b][A],C=v[b+1][A],I=v[b+1][A+1],z=v[b][A+1];(t>0||b!==0)&&(h.push(M,C,z),S+=3),(e>0||b!==r-1)&&(h.push(C,I,z),S+=3)}c.addGroup(p,S,0),p+=S}function _(y){let P=g,S=new ie,E=new D,A=0,b=y===!0?t:e,M=y===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let C=g;for(let I=0;I<=s;I++){let k=I/s*l+o,U=Math.cos(k),N=Math.sin(k);E.x=b*N,E.y=m*M,E.z=b*U,u.push(E.x,E.y,E.z),f.push(0,M,0),S.x=U*.5+.5,S.y=N*.5*M+.5,d.push(S.x,S.y),g++}for(let I=0;I<s;I++){let z=P+I,k=C+I;y===!0?h.push(k,k+1,z):h.push(k+1,k,z),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ml=class i extends Ce{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ot(r,3)),this.setAttribute("normal",new Ot(r.slice(),3)),this.setAttribute("uv",new Ot(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new D,y=new D,P=new D;for(let S=0;S<e.length;S+=3)d(e[S+0],_),d(e[S+1],y),d(e[S+2],P),l(_,y,P,x)}function l(x,_,y,P){let S=P+1,E=[];for(let A=0;A<=S;A++){E[A]=[];let b=x.clone().lerp(y,A/S),M=_.clone().lerp(y,A/S),C=S-A;for(let I=0;I<=C;I++)I===0&&A===S?E[A][I]=b:E[A][I]=b.clone().lerp(M,I/C)}for(let A=0;A<S;A++)for(let b=0;b<2*(S-A)-1;b++){let M=Math.floor(b/2);b%2===0?(f(E[A][M+1]),f(E[A+1][M]),f(E[A][M])):(f(E[A][M+1]),f(E[A+1][M+1]),f(E[A+1][M]))}}function c(x){let _=new D;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let x=new D;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let y=m(x)/2/Math.PI+.5,P=p(x)/Math.PI+.5;a.push(y,1-P)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){let _=a[x+0],y=a[x+2],P=a[x+4],S=Math.max(_,y,P),E=Math.min(_,y,P);S>.9&&E<.1&&(_<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),P<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,_){let y=x*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){let x=new D,_=new D,y=new D,P=new D,S=new ie,E=new ie,A=new ie;for(let b=0,M=0;b<r.length;b+=9,M+=6){x.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),S.set(a[M+0],a[M+1]),E.set(a[M+2],a[M+3]),A.set(a[M+4],a[M+5]),P.copy(x).add(_).add(y).divideScalar(3);let C=m(P);v(S,M+0,x,C),v(E,M+2,_,C),v(A,M+4,y,C)}}function v(x,_,y,P){P<0&&x.x===1&&(a[_]=x.x-1),y.x===0&&y.z===0&&(a[_]=P/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Qr=class i extends Ml{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ks=class i extends Ce{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,f=new D,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],_=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){let S=P/e;u.x=-t*Math.cos(s+S*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+S*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(S+y,1-_),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let _=h[p][x+1],y=h[p][x],P=h[p+1][x],S=h[p+1][x+1];(p!==0||a>0)&&d.push(_,y,S),(p!==n-1||l<Math.PI)&&d.push(y,P,S)}this.setIndex(d),this.setAttribute("position",new Ot(g,3)),this.setAttribute("normal",new Ot(v,3)),this.setAttribute("uv",new Ot(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Dr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Yg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rc:r=t,o=2*e-n;break;case Cc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rc:a=t,l=2*n-e;break;case Cc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,x=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*v+.5*g,y=d*m-d*v;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+x*a[c+P]+_*a[l+P]+y*a[u+P];return r}},bl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Sl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Dr(e,this.TimeBufferType),this.values=Dr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Dr(t.times,Array),values:Dr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Or:e=this.InterpolantFactoryMethodDiscrete;break;case nl:e=this.InterpolantFactoryMethodLinear;break;case Va:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Or;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return Va}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Yg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Va,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=nl;var Oi=class extends En{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Or;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends En{};El.prototype.ValueTypeName="color";var Tl=class extends En{};Tl.prototype.ValueTypeName="number";var Al=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},ta=class extends En{InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}};ta.prototype.ValueTypeName="quaternion";ta.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends En{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Or;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends En{};Rl.prototype.ValueTypeName="vector";var Cl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},Kg=new Cl,Pl=class{constructor(t){this.manager=t!==void 0?t:Kg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var ze=class extends Ce{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Bl="\\[\\]\\.:\\/",$g=new RegExp("["+Bl+"]","g"),Vl="[^"+Bl+"]",Zg="[^"+Bl.replace("\\.","")+"]",Jg=/((?:WC+[\/:])*)/.source.replace("WC",Vl),jg=/(WCOD+)?/.source.replace("WCOD",Zg),Qg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vl),tv=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vl),ev=new RegExp("^"+Jg+jg+Qg+tv+"$"),nv=["material","materials","bones","map"],Il=class{constructor(t,e,n){let s=n||be.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},be=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace($g,"")}static parseTrackName(t){let e=ev.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);nv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};be.Composite=Il;be.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};be.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};be.prototype.GetterByBindingType=[be.prototype._getValue_direct,be.prototype._getValue_array,be.prototype._getValue_arrayElement,be.prototype._getValue_toArray];be.prototype.SetterByBindingTypeAndVersioning=[[be.prototype._setValue_direct,be.prototype._setValue_direct_setNeedsUpdate,be.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[be.prototype._setValue_array,be.prototype._setValue_array_setNeedsUpdate,be.prototype._setValue_array_setMatrixWorldNeedsUpdate],[be.prototype._setValue_arrayElement,be.prototype._setValue_arrayElement_setNeedsUpdate,be.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[be.prototype._setValue_fromArray,be.prototype._setValue_fromArray_setNeedsUpdate,be.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Qx=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ll}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ll);var Zs=72,iv=[396047,659986,1315089,989973,1120042,1448735,1317422,1252905,1253915,1451549,1712432,1714717,3743256,2042684,2241824,3291174,2376237,5582112,4079165,3819046,3034929,4214060,5327172,3692860,5133613,7620399,4416054,5528413,6512949,4812092,4812400,9461562,5733183,7107424,6061944,5999428,7441996,11106633,7897517,7638402,6790986,8364116,9804185,9090395,7972584,11775138,15644546,13096161,13650474,15632940,15779904,15245504,10119888,5926624,16052970,10512440,13142096,6957594,11062512,16763008,12099808,12606090,15780056,7360688,7383264,5937824,10275008,15251656,14192816,16047332,13146808],Xh=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,sv=`
uniform sampler2D tCol; uniform sampler2D tDep; uniform vec2 uRes; uniform float uNear; uniform float uFar;
uniform float uGrade; uniform float uDof; uniform float uFocusD; uniform float uBloom; uniform sampler2D tBloom; uniform float uVig; uniform float uHi; uniform vec3 uHaze;
uniform float uOut; uniform float uQuant; uniform float uLevels; uniform vec3 uPal[${Zs}]; uniform float uPalN; uniform float uSat; uniform float uDith;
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
    for (int i = 0; i < ${Zs}; i++) {
      if (float(i) >= uPalN) break;
      vec3 e = uPal[i] - q; float dd = dot(e * e, vec3(0.32, 0.42, 0.26));
      if (dd < bd) { bd = dd; best = uPal[i]; }
    }
    c = best;
  } else if (uQuant > 0.5) {
    c = floor(c * uLevels + 0.5 + t * uDith * 2.0) / uLevels;      // a few steps a channel
  }
  gl_FragColor = vec4(c, 1.0);
}`,rv=`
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
}`,yi=4,sa=class{constructor(){let t=new Kn(64,64);t.type=pn,t.minFilter=t.magFilter=Le,this.rt=new Oe(64,64,{depthTexture:t,depthBuffer:!0,minFilter:Le,magFilter:Le}),this.U={tCol:{value:this.rt.texture},tDep:{value:t},uRes:{value:new ie(64,64)},uNear:{value:.1},uFar:{value:2e3},uOut:{value:1},uQuant:{value:0},uLevels:{value:7},uPal:{value:Array.from({length:Zs},()=>new D)},uPalN:{value:0},uSat:{value:1.08},uDith:{value:.08},uVol:{value:1},uProjInv:{value:new le},uCamWorld:{value:new le},uCamPos:{value:new D},uGroundY:{value:0},uVolDen:{value:.022},uVolI:{value:1},uVolN:{value:28},uGrade:{value:0},uDof:{value:0},uFocusD:{value:10},uBloom:{value:.14},uVig:{value:.35},uHi:{value:0},uHaze:{value:new Vt(.7,.8,.92)}},this.mat=new se({uniforms:this.U,vertexShader:Xh,fragmentShader:sv,depthTest:!1,depthWrite:!1});let e={minFilter:We,magFilter:We,type:Vi,depthBuffer:!1};this.down=Array.from({length:yi},()=>new Oe(16,16,e)),this.up=Array.from({length:yi-1},()=>new Oe(16,16,e)),this.BU={tSrc:{value:null},tAdd:{value:null},uTexel:{value:new ie},uMode:{value:0},uThr:{value:.8}},this.bmat=new se({uniforms:this.BU,vertexShader:Xh,fragmentShader:rv,depthTest:!1,depthWrite:!1}),this.U.tBloom={value:this.up[0].texture};let n=new Ce;n.setAttribute("position",new Ot([-1,-1,0,3,-1,0,-1,3,0],3)),n.setAttribute("uv",new Ot([0,0,2,0,0,2],2)),this.quad=new te(n,this.mat),this.quad.frustumCulled=!1,this.sc=new pi,this.sc.add(this.quad),this.cam=new ys,this.bquad=new te(n,this.bmat),this.bquad.frustumCulled=!1,this.bsc=new pi,this.bsc.add(this.bquad),this.setPalette(iv)}setSize(t,e){this.rt.setSize(t,e),this.U.uRes.value.set(t,e);for(let n=0;n<yi;n++){let s=2<<n;this.down[n].setSize(Math.max(4,Math.round(t/s)),Math.max(4,Math.round(e/s))),n<yi-1&&this.up[n].setSize(Math.max(4,Math.round(t/s)),Math.max(4,Math.round(e/s)))}}bloom(t){let e=this.BU,n=(s,r,a,o)=>{e.tSrc.value=s.texture||s,e.tAdd.value=r?r.texture:null,e.uMode.value=o;let l=(s.texture||s).image;e.uTexel.value.set(1/(l.width||64),1/(l.height||64)),t.setRenderTarget(a),t.render(this.bsc,this.cam)};n(this.rt,null,this.down[0],0);for(let s=1;s<yi;s++)n(this.down[s-1],null,this.down[s],1);for(let s=yi-2;s>=0;s--)n(s===yi-2?this.down[yi-1]:this.up[s+1],this.down[s],this.up[s],2)}setPalette(t){t.slice(0,Zs).forEach((e,n)=>this.U.uPal.value[n].set((e>>16&255)/255,(e>>8&255)/255,(e&255)/255)),this.U.uPalN.value=Math.min(Zs,t.length)}share(t){for(let e of["uShadow","uShadowN","uShadowMat","uShadowMatN","uShadowOn","uSun","uSunCol","uAmb","uTime","uWind","uCloud","uNight"])this.U[e]=t[e]}render(t,e,n,s){this.U.uNear.value=n.near,this.U.uFar.value=n.far,this.U.uProjInv.value.copy(n.projectionMatrixInverse),this.U.uCamWorld.value.copy(n.matrixWorld),this.U.uCamPos.value.copy(n.position),s&&(this.U.uGroundY.value=s.cam.ty),t.setRenderTarget(this.rt),t.render(e,n),this.U.uGrade.value>.5&&this.bloom(t),t.setRenderTarget(null),t.render(this.sc,this.cam)}};var re={BARK:0,LEAF:1,FLOWER:2,NEEDLE:3,DOT:4,SPIKE:7,STRAND:8},ee={DEFAULT:0,FAN:1,BLOSSOM:2,LOBED:3,PALMATE:4,HEART:5,COMPOUND:6},ne={DEFAULT:0,CHERRY:1,FURROWED:2,SMOOTH:3,FLAKING:4,BIRCH:5,POPLAR:6};function ln(i){let t=i>>>0||1,e=()=>(t=t*1664525+1013904223>>>0,t/4294967296);return e.r=(n,s)=>n+(s-n)*e(),e}var rt=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],ce=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],av=i=>Math.hypot(i[0],i[1],i[2]),De=i=>{let t=av(i)||1;return[i[0]/t,i[1]/t,i[2]/t]},qh=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Xt=(i,t)=>[Math.cos(i)*Math.cos(t),Math.sin(t),Math.sin(i)*Math.cos(t)];function Pn(i){let t=Math.abs(i[1])<.9?[0,1,0]:[1,0,0],e=De(qh(t,i));return[e,qh(i,e)]}var Ye=class{constructor(){this.p=[]}bark(t,e,n,s,r=3){this.p.push(re.BARK,r,t[0],t[1],t[2],e[0],e[1],e[2],n,s)}clump(t,e,n,s,r){this.p.push(t,e,n[0],n[1],n[2],n[0],n[1],n[2],s,r)}dot(t,e,n){this.p.push(re.DOT,t,e[0],e[1],e[2],e[0],e[1],e[2],n,0)}spike(t,e,n){this.p.push(re.SPIKE,t,e[0],e[1],e[2],0,n,0,0,0)}strand(t,e,n,s=0){this.p.push(re.STRAND,t,e[0],e[1],e[2],0,n,0,0,s)}out(){return new Float32Array(this.p)}};function Ee(i,t,e,n,s,r,a,o={}){let l=Math.max(2,Math.round(s/(o.seg||.06))),c=s/l,h=[e],u=[n],f=[r],d=De(n),g=e,v=t()*6.28;for(let m=1;m<=l;m++){let p=m/l,x=(o.up0||0)+((o.up1||0)-(o.up0||0))*p;v+=t.r(-1,1)*1.4;let[_,y]=Pn(d),P=(o.wig||0)*t.r(.4,1);if(d=De(rt(rt(d,[0,x*c*6,0]),rt(ce(_,Math.cos(v)*P),ce(y,Math.sin(v)*P)))),o.out){let A=De([d[0],0,d[2]]);d=De(rt(d,ce(A,o.out*c*6)))}o.minY!=null&&g[1]+d[1]*c<o.minY&&(d=De([d[0],Math.max(d[1],.25),d[2]]));let S=rt(g,ce(d,c)),E=r+(a-r)*p;i.bark(g,S,f[f.length-1],E),h.push(S),u.push(d),f.push(E),g=S}return{pts:h,dirs:u,ws:f,L:s}}function kt(i,t){let e=Math.min(i.pts.length-1.001,Math.max(0,t*(i.pts.length-1))),n=Math.floor(e),s=e-n,r=i.pts[n],a=i.pts[n+1];return{p:[r[0]+(a[0]-r[0])*s,r[1]+(a[1]-r[1])*s,r[2]+(a[2]-r[2])*s],d:i.dirs[n+1],w:i.ws[n]+(i.ws[n+1]-i.ws[n])*s}}function mn(i,t,e,n,s=4){for(let r=0;r<s;r++){let a=r/s*6.28+t.r(-.4,.4),o=Xt(a,0);i.bark(rt(e,[o[0]*n*.15,n*.9,o[2]*n*.15]),rt(e,[o[0]*n*.95,-n*.15,o[2]*n*.95]),n*.55,n*.25)}}function ov(i,t){let e=new Ye,n=ln(t*2654435761+6),s=Xt(n()*6.28,Math.PI/2-n.r(0,.06)),r=i*.07;mn(e,n,[0,0,0],r);let a=Ee(e,n,[0,0,0],s,i*.97,r,i*.012,{seg:i*.05,wig:.03,up0:.15,up1:.2}),o=i*.032,l=(u,f,d,g=1)=>{for(let v=f;v<=1.001;v+=d/u.L*n.r(.8,1.25)){let m=kt(u,v),[p,x]=Pn(m.d);for(let _=n()<.55?2:1,y=n()<.5?1:-1;_>0;_--,y=-y){let P=rt(rt(ce(p,y*n.r(.4,.9)*o),ce(x,n.r(-.6,.6)*o)),[0,o*n.r(.1,.6),0]);e.clump(re.LEAF,0,rt(m.p,P),o*g*n.r(.75,1.2)*(.8+.3*v),n.r(.6,.8))}}},c=10+Math.floor(n()*4),h=n()*6.28;for(let u=0;u<c;u++){let f=.2+.68*(u+n.r(-.3,.3))/c,d=kt(a,f);h+=2.4+n.r(-.5,.5);let g=n.r(.55,.85)+f*.2,v=i*(.52-.38*f)*n.r(.8,1.15),m=Ee(e,n,d.p,Xt(h,g),v,d.w*.5,i*.008,{seg:i*.05,wig:.02,up0:.02,up1:-.04}),p=2+Math.floor(n()*3);for(let x=0;x<p;x++){let _=.3+.6*(x+n()*.5)/p,y=kt(m,_),P=x%2?1:-1,S=Math.atan2(y.d[2],y.d[0])+P*n.r(.6,1),E=Ee(e,n,y.p,Xt(S,n.r(.2,.5)),v*n.r(.28,.42),y.w*.6,i*.005,{seg:i*.045,wig:.03,up0:0,up1:-.05});if(n()<.7){let A=kt(E,n.r(.35,.7)),b=Math.atan2(A.d[2],A.d[0])-P*n.r(.5,.9);l(Ee(e,n,A.p,Xt(b,n.r(.2,.6)),v*n.r(.12,.2),A.w*.7,i*.004,{seg:i*.04,wig:.04}),.2,i*.04,.9)}l(E,.15,i*.04,.95)}l(m,.25,i*.042)}return l({...a,pts:a.pts.slice(-6),dirs:a.dirs.slice(-6),ws:a.ws.slice(-6),L:i*.2},0,i*.04,.9),e.out()}function lv(i,t){let e=new Ye,n=ln(t*2246822519+2),s=i*.12,r=n()*6.28;mn(e,n,[0,0,0],s,5);let a=Ee(e,n,[0,0,0],Xt(r,Math.PI/2-n.r(.1,.22)),i*n.r(.4,.46),s,s*.45,{seg:i*.05,wig:.07}),o=(c,h,u,f)=>{for(let d=h;d<=1.001;d+=u/c.L*n.r(.75,1.3)){let g=kt(c,d),[v,m]=Pn(g.d),p=i*.046*f*n.r(.8,1.2),x=rt(rt(ce(v,n.r(-.5,.5)*p),ce(m,n.r(-.5,.5)*p)),[0,p*n.r(.2,.55),0]);e.clump(re.FLOWER,1,rt(g.p,x),p,n.r(.55,.72))}},l=4+Math.floor(n()*3);for(let c=0;c<=l;c++){let h=c===l,u=h?1:.5+.45*(c+n()*.6)/l,f=kt(a,u),d=r+c/l*6.28+n.r(-.35,.35),g=h?n.r(1.1,1.3):n.r(.55,.85)-.15*(1-u),v=i*(h?n.r(.45,.55):n.r(.62,.82)*(1.1-.25*u)),m=Ee(e,n,f.p,Xt(d,g),v,f.w*(h?.95:.7),i*.016,{seg:i*.05,wig:.09,up0:h?0:.04,up1:-.09,out:h?0:.02}),p=4+Math.floor(n()*3);for(let x=0;x<p;x++){let _=.25+.7*(x+n()*.6)/p,y=kt(m,_),P=x%2?1:-1,S=(h||x%3===0)&&Math.hypot(y.p[0],y.p[2])>i*.08,E=S?Math.atan2(-y.p[2],-y.p[0])+n.r(-.5,.5):Math.atan2(y.d[2],y.d[0])+P*n.r(.5,1.1),A=i*n.r(.24,.38)*(1.15-.4*_)*(S?.8:1),b=Ee(e,n,y.p,Xt(E,S?n.r(.45,.8):n.r(.05,.45)),A,y.w*.6,i*.006,{seg:i*.045,wig:.1,up0:.02,up1:-.06}),M=3+Math.floor(n()*2);for(let C=0;C<M;C++){let I=kt(b,.35+.55*(C+n()*.5)/M),z=Math.atan2(I.d[2],I.d[0])+(C%2?1:-1)*n.r(.5,1),k=Ee(e,n,I.p,Xt(z,n.r(-.1,.5)),A*n.r(.35,.55),I.w*.7,i*.004,{seg:i*.04,wig:.12,up1:-.03});if(o(k,.15,i*.034,.85),n()<.6){let U=kt(k,n.r(.5,1));e.clump(re.FLOWER,1,rt(U.p,[0,i*n.r(.05,.09),0]),i*.042*n.r(.8,1.2),n.r(.6,.75))}}o(b,.3,i*.038,1)}o(m,h?.3:.45,i*.04,1.1);for(let x=0;x<3;x++){let _=kt(m,n.r(.15,.6));e.dot(1,rt(_.p,[0,_.w*.6,0]),i*.012)}}return e.out()}function on(i,t,e,n,s,r,a,o={}){let l=Math.max(1,Math.round(s/(o.seg||.08))),c=[e],h=[De(n)],u=[r],f=De(n),d=f,g=e,v=t()<.5?1:-1,m=0,[p,x]=Pn(f);for(let _=1;_<=l;_++){if(_>1){v=-v;let E=v*t.r(.45,1)*(o.kink||.5),A=t.r(-.6,.6);d=De(rt(d,rt(ce(p,Math.cos(A)*E),ce(x,Math.sin(A)*E)))),f=De(rt(f,[0,o.up||0,0])),d=De(rt(d,ce(f,o.keep||.4)))}o.minY!=null&&g[1]<o.minY+.05&&d[1]<.2&&(d=De([d[0],.2,d[2]]));let y=_===l?s-m:Math.min(s-m,s/l*t.r(.7,1.3));m+=y;let P=rt(g,ce(d,y)),S=r+(a-r)*m/s;i.bark(g,P,u[u.length-1],S),c.push(P),h.push(d),u.push(S),g=P}return{pts:c,dirs:h,ws:u,L:s}}function Jh(i,t,e,n,s,r){let a=rt(t,ce(De(e),n));return i.bark(t,a,s,r),{pts:[t,a],dirs:[De(e),De(e)],ws:[s,r],L:n}}function _i(i,t,e,n,s,r,a={}){for(let o=n;o<=1.001;o+=s/e.L*t.r(.7,1.3)){if(t()>(a.chance??.9))continue;let l=kt(e,o),[c,h]=Pn(l.d),u=t()<(a.pair??.35)?2:1;for(let f=0;f<u;f++){let d=t()*6.28,g=l.w*.6+r*.5,v=rt(l.p,rt(ce(c,Math.cos(d)*g),ce(h,Math.sin(d)*g))),m=o>.85&&t()<(a.bud??.5);i.dot(m?2:1,rt(v,[0,r*.3,0]),r*(m?.55:t.r(.85,1.15)))}}}function cv(i,t){let e=new Ye,n=ln(t*1597334677+45),s=i*.085,r=n()*6.28;mn(e,n,[0,0,0],s,4);let a=on(e,n,[0,0,0],Xt(r,Math.PI/2-n.r(.25,.5)),i*n.r(.26,.34),s,s*.62,{seg:i*.08,kink:.32,keep:.5}),o=i*.017,l=(h,u,f,d)=>{for(let g=0;g<f;g++){let v=kt(h,u+(1-u)*(g+n()*.7)/f),m=Math.atan2(v.d[2],v.d[0])+n.r(-.9,.9),p=Jh(e,rt(v.p,[0,v.w*.4,0]),Xt(m,n.r(.7,1.35)),i*n.r(.08,.18)*d,i*.0055,i*.0028);_i(e,n,p,.15,i*.03,o,{bud:.6,pair:.2})}},c=3+Math.floor(n()*2);for(let h=0;h<c;h++){let u=h===0?1:n.r(.5,.95),f=kt(a,u),d=r+(h/c-.4)*4.4+n.r(-.35,.35),g=h===0?n.r(.6,.95):n.r(.02,.45),v=i*(h===0?n.r(.42,.55):n.r(.5,.68)),m=on(e,n,f.p,Xt(d,g),v,f.w*(h===0?.9:.68),i*.01,{seg:i*.075,kink:.75,keep:.35,up:.015,minY:i*.1}),p=4+Math.floor(n()*3);for(let x=0;x<p;x++){let _=.15+.8*(x+n()*.6)/p,y=kt(m,_),P=x%2?1:-1,S=Math.atan2(y.d[2],y.d[0])+P*n.r(.6,1.4),E=on(e,n,y.p,Xt(S,n.r(.1,.8)),i*n.r(.14,.26)*(1.15-.5*_),y.w*.62,i*.005,{seg:i*.05,kink:.7,keep:.3,up:.06});l(E,.25,1+Math.floor(n()*3),1),_i(e,n,E,.25,i*.034,o,{chance:.75});for(let A=0,b=1+Math.floor(n()*2);A<b;A++){let M=kt(E,n.r(.35,.9)),C=on(e,n,M.p,Xt(Math.atan2(M.d[2],M.d[0])+(A%2?1:-1)*n.r(.5,1.2),n.r(-.1,.6)),i*n.r(.06,.12),M.w*.7,i*.003,{seg:i*.035,kink:.6,keep:.3});_i(e,n,C,.2,i*.03,o,{chance:.8,pair:.2})}}l(m,.35,1+Math.floor(n()*2),1.2),_i(e,n,m,.3,i*.045,o,{chance:.6,pair:.2})}return _i(e,n,a,.6,i*.06,o,{chance:.5,pair:0,bud:0}),e.out()}function hv(i,t){let e=new Ye,n=ln(t*3266489917+46),s=2+Math.floor(n()*2),r=n()*6.28,a=i*.0125,o=(l,c,h,u,f)=>{for(let d=c;d<=1.001;d+=h/l.L*n.r(.7,1.3)){if(n()>f)continue;let g=kt(l,d),[v,m]=Pn(g.d),p=2+Math.floor(n()*3),x=n()*6.28,_=rt(g.p,rt(ce(v,Math.cos(x)*(g.w*.7+a)),ce(m,Math.sin(x)*(g.w*.7+a))));for(let y=0;y<p;y++)e.dot(y===0&&n()<.4?2:1,rt(_,[n.r(-1,1)*a*1.2*u,n.r(-.6,1)*a*1.2*u,n.r(-1,1)*a*1.2*u]),a*n.r(.8,1.15)*u)}};for(let l=0;l<s;l++){let c=r+l/s*6.28+n.r(-.4,.4),h=i*n.r(.04,.055);mn(e,n,[0,0,0],h*1.3,3);let u=on(e,n,[Math.cos(c)*h*.5,0,Math.sin(c)*h*.5],Xt(c,Math.PI/2-n.r(.28,.5)),i*n.r(.26,.34),h,h*.6,{seg:i*.09,kink:.25,keep:.5});o(u,.3,i*.05,1,.45);let f=3+Math.floor(n()*2);for(let d=0;d<f;d++){let g=d===0,v=kt(u,g?1:n.r(.55,.95)),m=g?c+Math.PI+n.r(-.6,.6):c+(d-f/2)*.9+n.r(-.3,.3),p=on(e,n,v.p,Xt(m,g?n.r(.85,1.15):n.r(.25,.7)),i*(g?n.r(.32,.4):n.r(.42,.56)),v.w*.72,i*.008,{seg:i*.07,kink:.5,keep:.4,up:-.03,minY:i*.2});o(p,.15,i*.045,1,.5);let x=3+Math.floor(n()*3);for(let _=0;_<x;_++){let y=.25+.7*(_+n()*.6)/x,P=kt(p,y),S=_%2?1:-1,E=on(e,n,P.p,Xt(Math.atan2(P.d[2],P.d[0])+S*n.r(.5,1.1),n.r(.1,.8)),i*n.r(.12,.22)*(1.2-.5*y),P.w*.65,i*.004,{seg:i*.04,kink:.6,keep:.3,up:.02});o(E,.1,i*.027,.95,.9);for(let A=0;A<2;A++){let b=kt(E,.3+.5*A+n()*.2),M=on(e,n,b.p,Xt(Math.atan2(b.d[2],b.d[0])+(A?1:-1)*n.r(.5,1),n.r(.2,.9)),i*n.r(.06,.11),b.w*.7,i*.003,{seg:i*.03,kink:.6,keep:.3});o(M,.15,i*.025,.9,.95)}}}}return e.out()}function uv(i,t){let e=new Ye,n=ln(t*2654435761+41),s=i*.085,r=n()*6.28;mn(e,n,[0,0,0],s,4);let a=Ee(e,n,[0,0,0],Xt(r,Math.PI/2-n.r(.03,.12)),i*n.r(.15,.2),s,s*.8,{seg:i*.06,wig:.05}),o=i*.0175,l=(u,f,d,g,v)=>{for(let m=0;m<d;m++){let p=kt(u,f+(1-f)*(m+n()*.6)/d),x=v&&m%2?Math.atan2(-p.p[2],-p.p[0])+n.r(-.4,.4):Math.atan2(p.d[2],p.d[0])+n.r(-1.2,1.2),_=Jh(e,rt(p.p,[0,p.w*.4,0]),Xt(x,n.r(.9,1.35)),i*n.r(.09,.17)*g,i*.006,i*.003);if(_i(e,n,_,.1,i*.019,o,{pair:.5,bud:.4}),n()<.75){let y=kt(_,n.r(.3,.8));e.clump(re.FLOWER,1,rt(y.p,[0,o*.6,0]),i*n.r(.024,.032),n.r(.8,1))}if(n()<.45){let y=kt(_,1);e.clump(re.LEAF,0,rt(y.p,[0,o*.5,0]),i*n.r(.012,.017),n.r(.9,1.2))}}},c=3+Math.floor(n()*2),h=n()*6.28;for(let u=0;u<c;u++){let f=kt(a,.7+.3*(u+n()*.5)/c),d=h+u/c*6.28+n.r(-.3,.3),g=Ee(e,n,f.p,Xt(d,n.r(.6,.85)),i*n.r(.44,.54),f.w*.72,i*.012,{seg:i*.06,wig:.08,up0:-.01,up1:.05});l(g,.2,4+Math.floor(n()*2),1.1,!0);let v=3+Math.floor(n()*2);for(let m=0;m<v;m++){let p=.25+.6*(m+n()*.5)/v,x=kt(g,p),_=m%2?1:-1,y=Ee(e,n,x.p,Xt(Math.atan2(x.d[2],x.d[0])+_*n.r(.6,1.2),n.r(.4,.8)),i*n.r(.2,.3)*(1.1-.4*p),x.w*.65,i*.006,{seg:i*.05,wig:.1,up1:.04});l(y,.15,3+Math.floor(n()*2),1,!1),_i(e,n,y,.4,i*.03,o,{chance:.7})}_i(e,n,g,.5,i*.04,o,{chance:.5})}return e.out()}function jh(i,t){return i.type==="cone"?e=>{let n=e[1]/t,s=Math.hypot(e[0],e[2])/t;return n<i.y0-.05?!0:n>i.y1?!1:s<=i.r0*Math.pow(Math.min(1,(i.y1-n)/(i.y1-i.y0)),i.p||1)}:i.type==="vase"?e=>{let n=e[1]/t,s=Math.hypot(e[0],e[2])/t;if(n<i.y0-.05)return!0;if(n<=i.y1)return s<=i.r0+(i.r1-i.r0)*Math.max(0,(n-i.y0)/(i.y1-i.y0));let r=(n-i.y1)/i.capH;return r<1&&s<=i.r1*Math.sqrt(1-r*r)}:e=>{let n=e[1]/t-i.cy,s=Math.hypot(e[0],e[2])/t,r=n>0?i.ryT:i.ryB;return e[1]/t<i.cy-i.ryB-.05?!0:s*s/(i.rx*i.rx)+n*n/(r*r)<=1}}function fv(i,t,e,n){let s=i(t);for(let r=1;r<=14;r++){let a=n*r/14,o=rt(t,ce(e,a)),l=i(o);if(s&&!l)return Math.max(n*.25,a-n/14);s=s||l}return n}function dv(i,t,e){let n=new Ye,s=ln(t*374761393+(e.salt||1)),r=jh(e.env,i),a=i*e.tw,o=s()*6.28;mn(n,s,[0,0,0],a,e.flare||4);let l=i*e.trunk*s.r(.92,1.08),c=e.leader?i*e.leader:l,h=Ee(n,s,[0,0,0],Xt(o,Math.PI/2-s.r(0,e.lean||.05)),c,a,e.leader?i*.012:a*.7,{seg:i*.05,wig:e.wig*.5,up0:.1,up1:.1}),u=i*e.clu*1.45,f=(_,y)=>{r(ce(_,.96))&&n.clump(re.LEAF,0,_,u*y*s.r(.8,1.2),s.r(e.flat[0],e.flat[1]))},d=(_,y,P,S)=>{for(let E=y;E<=1.001;E+=P/_.L*s.r(.75,1.3)){let A=kt(_,E),[b,M]=Pn(A.d);for(let C=s()<Math.min(.9,e.pair+.15)?2:1,I=s()<.5?1:-1;C>0;C--,I=-I)f(rt(rt(A.p,rt(ce(b,I*s.r(.3,.8)*u),ce(M,s.r(-.5,.5)*u))),[0,u*s.r(e.rise[0],e.rise[1]),0]),S*(.8+.3*E))}},g=[],v=(_,y,P,S,E)=>{P=fv(r,_,y,P);let A=e.br[E-1],b=Ee(n,s,_,y,P,S,Math.max(i*.004,S*A.taper),{seg:i*(E===1?.05:.04),wig:e.wig*(E===1?1:1.3),up0:A.up0,up1:A.up1,out:E===1&&e.out||0,minY:i*.2});if(E<3){let M=A.kids+(s()<.5?1:0);for(let C=0;C<M;C++){let I=A.from+(1-A.from)*(C+s()*.7)/M,z=kt(b,I),k=C%2?1:-1,U=Math.atan2(z.d[2],z.d[0])+k*s.r(A.spread*.6,A.spread*1.2);s()<(e.inward||.2)&&Math.hypot(z.p[0],z.p[2])>i*.06&&(U=Math.atan2(-z.p[2],-z.p[0])+s.r(-.6,.6));let N=s.r(A.el[0],A.el[1]);v(z.p,Xt(U,N),P*s.r(A.len[0],A.len[1])*(1.1-.3*I),z.w*.6,E+1)}}return E>=e.leafFrom?d(b,E===3?.1:.35,u*e.step*.85,E===3?.9:1):E===1&&d(b,.6,u*e.step*1.6,.9),g.push([b,E]),b},m=e.limbs[0]+Math.floor(s()*(e.limbs[1]-e.limbs[0]+1)),p=s()*6.28;for(let _=0;_<m;_++){let y=e.leader?e.lfrom+(e.lto-e.lfrom)*(_+s()*.6)/m:.75+.25*(_+s())/m,P=kt(h,y);p+=e.leader?2.4+s.r(-.4,.4):6.28/m+s.r(-.4,.4);let S=s.r(e.el[0],e.el[1])+(e.leader?-.25*(1-y):0),E=i*s.r(e.len[0],e.len[1])*(e.leader?1.25-.9*y:1);v(P.p,Xt(p,S),E,P.w*(e.leader?.45:.7),1)}e.leader?d({...h,pts:h.pts.slice(-5),dirs:h.dirs.slice(-5),ws:h.ws.slice(-5),L:i*.18},0,u*e.step,.9):v(h.pts[h.pts.length-1],Xt(p+1,s.r(1.2,1.45)),i*e.len[1]*.8,a*.6,1);let x=e.fl;if(x){for(let[_,y]of g)if(!(y<x.order))for(let P=x.from;P<=1.001;P+=x.step*i/_.L*s.r(.7,1.4)){if(s()>x.chance)continue;let S=kt(_,P);if(x.kind==="dot")n.dot(x.ramp,rt(S.p,[s.r(-1,1)*u*.6,s.r(x.dy[0],x.dy[1])*u,s.r(-1,1)*u*.6]),i*x.size*s.r(.8,1.2));else if(x.kind==="hang")for(let E=0;E<4;E++)n.dot(x.ramp,rt(S.p,[s.r(-.3,.3)*u,-u*(.4+E*.45),s.r(-.3,.3)*u]),i*x.size*(1-E*.15));else if(x.kind==="panicle"){let E=rt(S.p,[0,u*s.r(x.dy[0],x.dy[1]),0]),A=i*x.size*s.r(.8,1.2);for(let b=0;b<3;b++)n.clump(re.FLOWER,x.ramp,rt(E,[0,A*b*1.1,0]),A*(1-b*.28),1)}else n.clump(re.FLOWER,x.ramp,rt(S.p,[0,u*s.r(x.dy[0],x.dy[1]),0]),i*x.size*s.r(.8,1.2),x.flat||.7)}}return n.out()}function ra(i,t,e){let n=new Ye,s=ln(t*374761393+(e.salt||1)),r=jh(e.env,i),a=e.env,o=a.type==="vase"?[a.r1*1.05,a.y0,a.y1+a.capH]:a.type==="cone"?[a.r0*1.05,a.y0,a.y1]:[a.rx,a.cy-a.ryB,a.cy+a.ryT],l=[],c=e.nA||320;for(let N=0;l.length<c&&N<c*40;N++){let q=[s.r(-o[0],o[0])*i,s.r(o[1],o[2])*i,s.r(-o[0],o[0])*i];if(q[1]<o[1]*i||!r(q)||e.bands&&(q[1]/i-o[1])/e.bands[0]%1>e.bands[1])continue;let H=ce(q,.82);H[1]=q[1]*.82+(a.type==="vase"?0:(a.type==="cone"?a.y0+(a.y1-a.y0)*.35:a.cy)*i*.18),!(r(H)&&s()<(e.shell||.55))&&l.push(q)}let h=s()*6.28,u=s.r(0,e.lean||.05),f=(a.type==="vase"||a.type==="cone"?a.y0:a.cy-a.ryB)*i*(e.trunkK||1),d=[{p:[0,0,0],par:-1,d:[0,1,0],kids:0,n:0}],g=i*(e.D||.045),v=i*(e.di||.32),m=i*(e.dk||.07),p=0,x=Xt(h,Math.PI/2-u),_;if(e.leader||e.stems){let N=e.stems?e.stems[0]+Math.floor(s()*(e.stems[1]-e.stems[0]+1)):1,q=s()*6.28;for(let H=0;H<N;H++){let Q=0,it=N>1?Xt(q+H/N*6.28+s.r(-.5,.5),Math.PI/2-s.r(e.stemLean[0],e.stemLean[1])):x,at=(e.leader||f/i)*i*(H?s.r(.8,.95):1);for(;d[Q].p[1]<at;)it=De(rt(it,[s.r(-1,1)*.03,N>1?.03:0,s.r(-1,1)*.03])),d.push({p:rt(d[Q].p,ce(it,g)),par:Q,d:it,kids:0,n:0}),d[Q].kids++,Q=d.length-1}_=0}else{for(;d[p].p[1]<f;)x=De(rt(x,[s.r(-1,1)*.05,0,s.r(-1,1)*.05])),d.push({p:rt(d[p].p,ce(x,g)),par:p,d:x,kids:0,n:0}),d[p].kids++,p=d.length-1;_=p}let y=[0,e.trop||0,0],P=new Map,S=N=>Math.floor(N/v),E=(N,q,H)=>(N+512)*1048576+(q+512)*1024+(H+512),A=N=>{let q=d[N].p,H=E(S(q[0]),S(q[1]),S(q[2])),Q=P.get(H);Q?Q.push(N):P.set(H,[N])};if(e.leader||e.stems)for(let N=1;N<d.length;N++)d[N].p[1]>=f*.85&&A(N);else for(let N=_;N<d.length;N++)A(N);for(let N=0;N<90&&l.length;N++){let q=new Map;for(let H=l.length-1;H>=0;H--){let Q=l[H],it=-1,at=v,Pt=S(Q[0]),Ct=S(Q[1]),X=S(Q[2]);for(let K=Pt-1;K<=Pt+1;K++)for(let mt=Ct-1;mt<=Ct+1;mt++)for(let vt=X-1;vt<=X+1;vt++){let Ut=P.get(E(K,mt,vt));if(Ut)for(let qt of Ut){let pt=d[qt].p,zt=Math.hypot(Q[0]-pt[0],Q[1]-pt[1],Q[2]-pt[2]);zt<at&&(at=zt,it=qt)}}if(it<0)continue;if(at<m){l.splice(H,1);continue}let tt=De([Q[0]-d[it].p[0],Q[1]-d[it].p[1],Q[2]-d[it].p[2]]),ct=q.get(it);ct?(ct[0]+=tt[0],ct[1]+=tt[1],ct[2]+=tt[2]):q.set(it,tt.slice())}if(!q.size)break;for(let[H,Q]of q){let it=d[H],at=De(rt(rt(ce(De(Q),1),ce(it.d,e.stiff||.5)),rt(y,[s.r(-1,1)*(e.wig||.1),s.r(-1,1)*(e.wig||.1)*.5,s.r(-1,1)*(e.wig||.1)])));if(it.kids>=3)continue;let Pt=rt(it.p,ce(at,g));Pt[1]<i*.12||(d.push({p:Pt,par:H,d:at,kids:0,n:0}),it.kids++,A(d.length-1))}}for(let N=d.length-1;N>0;N--){let q=d[N];q.n||(q.n=1),d[q.par].n+=q.n}d[0].n=Math.max(d[0].n,1);let b=i*(e.tipW||.005),M=d[0].n,C=i*e.tw,I=N=>Math.max(b,C*Math.pow(d[N].n/M,1/2.3)),z=i*(e.twigW||0);for(let N=1;N<d.length;N++){let q=d[N],H=d[q.par],Q=I(N);n.bark(H.p,q.p,I(q.par),Q,Q<z?2:3)}mn(n,s,[0,0,0],C,e.flare||4);let k=i*e.clu;for(let N=_+1;N<d.length;N++){let q=d[N];if(q.n>(e.leafN||3)||s()>(e.leafP??.85))continue;let[H,Q]=Pn(q.d),it=rt(rt(q.p,rt(ce(H,s.r(-.5,.5)*k),ce(Q,s.r(-.5,.5)*k))),[0,k*s.r(e.rise[0],e.rise[1]),0]),at=e.leafRamps?e.leafRamps[Math.floor(s()*e.leafRamps.length)]:0;n.clump(e.leafKind||re.LEAF,at,it,k*s.r(.8,1.2)*(q.n===1?1:.9),s.r(e.flat[0],e.flat[1]))}let U=e.fl;if(U)for(let N=_+1;N<d.length;N++){let q=d[N];if(q.n>U.n||s()>U.chance)continue;let H=q.p;if(U.kind==="dot")n.dot(U.ramp,rt(H,[s.r(-1,1)*k*.6,s.r(U.dy[0],U.dy[1])*k,s.r(-1,1)*k*.6]),i*U.size*s.r(.8,1.2));else if(U.kind==="hang")for(let Q=0;Q<4;Q++)n.dot(U.ramp,rt(H,[s.r(-.3,.3)*k,-k*(.4+Q*.45),s.r(-.3,.3)*k]),i*U.size*(1-Q*.15));else if(U.kind==="panicle"){let Q=rt(H,[0,k*s.r(U.dy[0],U.dy[1]),0]),it=i*U.size*s.r(.8,1.2);for(let at=0;at<3;at++)n.clump(re.FLOWER,U.ramp,rt(Q,[0,it*at*1.1,0]),it*(1-at*.28),1)}else if(U.kind==="strand"){if(n.strand(U.ramp,rt(H,[s.r(-.4,.4)*k,-k*.2,s.r(-.4,.4)*k]),i*s.r(U.len[0],U.len[1]),U.taper||0),U.pod&&s()<U.pod){let Q=rt(H,[s.r(-.3,.3)*k,-k*.1,s.r(-.3,.3)*k]);n.bark(Q,rt(Q,[s.r(-.01,.01)*i,-i*s.r(.09,.15),s.r(-.01,.01)*i]),i*.007,i*.006,2)}}else if(U.kind==="umbel"){let Q=rt(H,[s.r(-.3,.3)*k,k*s.r(U.dy[0],U.dy[1]),s.r(-.3,.3)*k]),it=3+Math.floor(s()*3),at=i*U.size;for(let Pt=0;Pt<it;Pt++){let Ct=Pt/it*6.28+s.r(-.4,.4),X=s.r(-1,.6),tt=at*s.r(1.2,2),ct=s()<(U.bud||.3);n.dot(ct?2:U.ramp,rt(Q,[Math.cos(Ct)*Math.cos(X)*tt,Math.sin(X)*tt,Math.sin(Ct)*Math.cos(X)*tt]),at*(ct?.6:s.r(.85,1.15)))}s()<(U.mass||0)&&n.clump(re.FLOWER,U.ramp,rt(Q,[0,at*.5,0]),at*s.r(2.2,2.9),s.r(.75,.95))}else U.kind==="spike"?n.spike(U.ramp,rt(H,[s.r(-.3,.3)*k,k*.2,s.r(-.3,.3)*k]),i*s.r(U.len[0],U.len[1])):n.clump(re.FLOWER,U.ramps?U.ramps[Math.floor(s()*U.ramps.length)]:U.ramp,rt(H,[0,k*s.r(U.dy[0],U.dy[1]),0]),i*U.size*s.r(.8,1.2),U.flat||.7)}return n.out()}var me=(i,t,e,n,s,r,a,o,l,c=.35)=>({kids:i,from:t,spread:e,el:[n,s],len:[r,a],up0:o,up1:l,taper:c}),bs={0:{trunk:.3,tw:.1,lean:.04,limbs:[5,6],el:[.45,.9],len:[.6,.72],wig:.12,out:.02,env:{type:"ell",cy:.62,rx:.58,ryT:.38,ryB:.4},clu:.05,step:1.3,pair:.6,rise:[.1,.5],flat:[.7,.85],leafFrom:2,br:[me(4,.3,.9,.1,.5,.45,.6,.02,-.06),me(3,.3,.9,0,.5,.35,.55,.02,-.03)]},4:{trunk:.3,tw:.08,limbs:[4,5],el:[.6,.95],len:[.45,.6],wig:.08,env:{type:"ell",cy:.6,rx:.42,ryT:.4,ryB:.3},clu:.048,step:1.25,pair:.6,rise:[.1,.5],flat:[.75,.9],leafFrom:2,br:[me(4,.3,.8,.2,.7,.45,.6,.03,-.04),me(3,.3,.8,.1,.6,.35,.55,.02,-.02)]},34:{trunk:.38,tw:.08,limbs:[4,5],el:[.5,.9],len:[.5,.62],wig:.1,env:{type:"ell",cy:.64,rx:.5,ryT:.36,ryB:.28},clu:.055,step:1.4,pair:.5,rise:[.1,.5],flat:[.7,.85],leafFrom:2,br:[me(4,.3,.9,.1,.6,.45,.6,.02,-.05),me(3,.3,.9,0,.5,.35,.5,0,-.04)],fl:{kind:"dot",ramp:2,order:3,from:.4,step:.12,chance:.4,dy:[-1,-.6],size:.014}},35:{trunk:.28,tw:.075,limbs:[5,6],el:[.95,1.22],len:[.62,.75],wig:.06,out:.03,env:{type:"vase",y0:.3,r0:.1,y1:.78,r1:.5,capH:.2},clu:.04,step:1.3,pair:.6,rise:[-.2,.3],flat:[.7,.85],leafFrom:2,inward:.1,br:[me(4,.35,.6,.3,.8,.4,.55,-.01,-.07),me(3,.3,.8,-.2,.3,.35,.5,-.02,-.06)]},36:{trunk:.22,tw:.075,leader:.9,lfrom:.25,lto:.92,limbs:[10,12],el:[.55,.85],len:[.42,.5],wig:.05,env:{type:"ell",cy:.55,rx:.38,ryT:.45,ryB:.33},clu:.046,step:1.2,pair:.65,rise:[.1,.5],flat:[.75,.9],leafFrom:1,br:[me(3,.3,.9,0,.5,.4,.55,.02,-.04),me(2,.3,.8,0,.5,.35,.5,0,-.03)]},38:{trunk:.48,tw:.065,leader:.75,lfrom:.62,lto:.95,limbs:[5,6],el:[.6,.95],len:[.36,.44],wig:.04,env:{type:"ell",cy:.74,rx:.36,ryT:.26,ryB:.2},clu:.06,step:1.5,pair:.4,rise:[.2,.6],flat:[.7,.85],leafFrom:2,br:[me(3,.4,.8,.2,.6,.4,.55,.03,-.02),me(2,.4,.8,.1,.5,.35,.5,.02,0)]},39:{trunk:.24,tw:.08,limbs:[5,6],el:[.7,1.05],len:[.55,.68],wig:.06,env:{type:"ell",cy:.58,rx:.46,ryT:.42,ryB:.34},clu:.042,step:1.2,pair:.7,rise:[0,.4],flat:[.6,.75],leafFrom:2,br:[me(4,.25,.9,.1,.6,.45,.6,.02,-.05),me(3,.3,.9,-.1,.4,.35,.5,0,-.04)]},9:{trunk:.26,tw:.09,lean:.1,limbs:[4,5],el:[.45,.85],len:[.5,.62],wig:.12,env:{type:"ell",cy:.58,rx:.5,ryT:.36,ryB:.26},clu:.05,step:1.3,pair:.6,rise:[.1,.5],flat:[.75,.9],leafFrom:2,br:[me(4,.3,.9,.1,.6,.45,.6,.02,-.06),me(3,.3,.9,0,.5,.35,.5,0,-.05)],fl:{kind:"dot",ramp:1,order:2,from:.3,step:.07,chance:.6,dy:[-.6,.2],size:.022}},40:{trunk:.16,tw:.07,lean:.15,limbs:[4,5],el:[.7,1.1],len:[.6,.72],wig:.08,env:{type:"ell",cy:.58,rx:.44,ryT:.42,ryB:.36},clu:.045,step:1.5,pair:.4,rise:[.1,.5],flat:[.75,.9],leafFrom:2,br:[me(3,.3,.8,.3,.8,.45,.6,.03,-.02),me(3,.3,.8,.2,.7,.35,.5,.03,0)],fl:{kind:"clump",ramp:1,order:2,from:.4,step:.06,chance:.8,dy:[.3,.8],size:.026,flat:1.15}},43:{trunk:.3,tw:.075,limbs:[4,5],el:[.5,.9],len:[.5,.62],wig:.08,env:{type:"ell",cy:.6,rx:.48,ryT:.36,ryB:.28},clu:.045,step:1.3,pair:.6,rise:[.1,.5],flat:[.65,.8],leafFrom:2,br:[me(4,.3,.9,.1,.6,.45,.6,.02,-.04),me(3,.3,.9,0,.5,.35,.5,0,-.03)],fl:{kind:"panicle",ramp:1,order:3,from:.7,step:.12,chance:.85,dy:[.5,.9],size:.022}},44:{trunk:.32,tw:.09,limbs:[3,4],el:[.5,.9],len:[.5,.62],wig:.06,env:{type:"ell",cy:.62,rx:.48,ryT:.34,ryB:.26},clu:.065,step:1.6,pair:.4,rise:[.2,.6],flat:[.75,.9],leafFrom:2,br:[me(3,.35,.9,.2,.6,.45,.6,.02,-.02),me(2,.35,.8,.1,.6,.4,.55,.02,0)],fl:{kind:"panicle",ramp:1,order:3,from:.75,step:.12,chance:.9,dy:[.5,.9],size:.026}},54:{trunk:.3,tw:.065,limbs:[4,5],el:[.8,1.1],len:[.5,.62],wig:.06,env:{type:"ell",cy:.62,rx:.34,ryT:.38,ryB:.28},clu:.042,step:1.25,pair:.6,rise:[0,.4],flat:[.65,.8],leafFrom:2,br:[me(3,.3,.8,.3,.8,.45,.6,.03,-.02),me(3,.3,.8,.1,.6,.35,.5,0,-.03)],fl:{kind:"dot",ramp:1,order:3,from:.7,step:.1,chance:.7,dy:[.2,.7],size:.02}},55:{trunk:.28,tw:.065,limbs:[4,5],el:[.7,1],len:[.5,.62],wig:.08,env:{type:"ell",cy:.6,rx:.4,ryT:.4,ryB:.3},clu:.045,step:1.3,pair:.6,rise:[.1,.5],flat:[.7,.85],leafFrom:2,br:[me(4,.3,.8,.2,.7,.45,.6,.02,-.05),me(3,.3,.8,0,.5,.35,.5,0,-.05)],fl:{kind:"hang",ramp:1,order:3,from:.5,step:.09,chance:.6,size:.016}},96:{trunk:.2,tw:.075,lean:.2,limbs:[4,5],el:[.45,.8],len:[.6,.75],wig:.12,out:.02,env:{type:"ell",cy:.58,rx:.62,ryT:.38,ryB:.32},clu:.05,step:1.25,pair:.6,rise:[0,.25],flat:[.42,.55],leafFrom:2,br:[me(4,.25,.9,-.05,.25,.45,.6,0,-.04),me(3,.3,.9,-.1,.2,.35,.5,0,-.03)]}};for(let i in bs)bs[i].br.push(me(0,0,0,0,0,0,0,0,0)),bs[i].salt=+i;var cn={6:ov,2:lv,45:cv,46:hv,41:uv};for(let i in bs)cn[i]=(t,e)=>dv(t,e,bs[i]);var Yh={0:{nA:380,shell:.5,wig:.2,stiff:.35,trop:-.02,clu:.068},4:{nA:340,shell:.55,wig:.1,stiff:.5,trop:.04,clu:.062},34:{nA:330,shell:.6,wig:.14,stiff:.45,trop:0,clu:.07},35:{nA:320,shell:.85,wig:.08,stiff:.7,trop:.1,clu:.055,trunkK:.85,env:{type:"vase",y0:.28,r0:.06,y1:.8,r1:.56,capH:.16}},36:{nA:360,shell:.45,wig:.06,stiff:.6,trop:.05,clu:.06},38:{nA:160,shell:.6,wig:.05,stiff:.7,trop:.06,clu:.08},39:{nA:380,shell:.5,wig:.08,stiff:.5,trop:.02,clu:.058,trunkK:.8},9:{nA:240,shell:.5,wig:.18,stiff:.4,trop:-.02,clu:.065},40:{nA:150,shell:.6,wig:.1,stiff:.6,trop:.06,clu:.058,trunkK:.6,leafP:0,fl:{kind:"clump",ramp:1,n:1,chance:.85,dy:[.25,.55],size:.026,flat:1.35}},43:{nA:280,shell:.6,wig:.1,stiff:.5,trop:0,clu:.06},44:{nA:200,shell:.6,wig:.08,stiff:.55,trop:.02,clu:.085},54:{nA:240,shell:.55,wig:.08,stiff:.55,trop:.05,clu:.056},55:{nA:280,shell:.55,wig:.1,stiff:.5,trop:0,clu:.06},96:{nA:300,shell:.4,wig:.14,stiff:.45,trop:-.03,clu:.062,trunkK:.7,bands:[.16,.5],flat:[.4,.52]}};cn[42]=(i,t)=>ra(i,t,{env:{type:"ell",cy:.6,rx:.48,ryT:.34,ryB:.3},tw:.085,lean:.06,nA:340,shell:.5,wig:.17,stiff:.4,trop:.02,trunkK:.85,clu:.034,leafP:.3,leafN:2,rise:[-.1,.4],flat:[.75,.9],salt:42,fl:{kind:"umbel",ramp:1,n:2,chance:.7,dy:[-.4,.3],size:.014,bud:.3,mass:.75}});function pv(i,t,e){let n=new Ye,s=ln(t*2246822519+e.salt),r=i*e.tw,a=s()*6.28;mn(n,s,[0,0,0],r,5);let o=Ee(n,s,[0,0,0],Xt(a,Math.PI/2-s.r(e.lean[0],e.lean[1])),i*s.r(e.trunk[0],e.trunk[1]),r,r*.55,{seg:i*.06,wig:.08}),l=(h,u,f)=>{for(let d=u;d<=1.001;d+=f/h.L*s.r(.6,1.4)){let g=kt(h,d),[v,m]=Pn(g.d),p=s()*6.28,x=rt(ce(v,Math.cos(p)*g.w),ce(m,Math.sin(p)*g.w)),_=rt(g.p,x),y=_[1]-i*e.floor*s.r(.5,1.6),P=Math.min(y,i*s.r(e.sLen[0],e.sLen[1]));P>i*.05&&n.strand(e.sRamp,_,P,e.taper||0);let S=e.top;if(S&&s()<S.chance){let E=i*S.size*s.r(.8,1.2);n.clump(S.kind,S.ramp,rt(_,[s.r(-.5,.5)*E,E*s.r(.1,.5),s.r(-.5,.5)*E]),E,S.flat)}e.dots&&s()<e.dots&&n.dot(e.sRamp,rt(_,[0,i*.008,0]),i*.014)}},c=e.limbs[0]+Math.floor(s()*(e.limbs[1]-e.limbs[0]+1));for(let h=0;h<=c;h++){let u=h===c,f=kt(o,u?1:.55+.45*(h+s()*.6)/c),d=a+h/c*6.28+s.r(-.35,.35),g=u?s.r(1.25,1.45):s.r(e.el[0],e.el[1]),v=i*s.r(e.len[0],e.len[1])*(u?.75:1),m=Ee(n,s,f.p,Xt(d,g),v,f.w*(u?.85:.7),i*.01,{seg:i*.05,wig:e.wig||.08,up0:e.up0,up1:e.up1,out:u?0:.02}),p=e.sec[0]+Math.floor(s()*(e.sec[1]-e.sec[0]+1));for(let x=0;x<p;x++){let _=.25+.7*(x+s()*.6)/p,y=kt(m,_),P=x%2?1:-1,S=u?s()*6.28:Math.atan2(y.d[2],y.d[0])+P*s.r(.5,1.2),E=Ee(n,s,y.p,Xt(S,s.r(.35,.9)),i*s.r(e.sl[0],e.sl[1])*(1.1-.3*_),y.w*.65,i*.005,{seg:i*.04,wig:(e.wig||.08)*1.2,up0:.02,up1:e.up1*1.2});l(E,.25,i*e.step)}l(m,.45,i*e.step*1.4)}return n.out()}var Kh={7:{salt:7,trunk:[.28,.36],tw:.11,lean:[.06,.25],limbs:[4,6],el:[.8,1.15],len:[.45,.6],up0:.04,up1:-.11,sec:[3,5],sl:[.2,.3],sLen:[.4,.75],floor:.04,step:.022,sRamp:0,top:{kind:re.LEAF,ramp:0,chance:.3,size:.028,flat:.7},wig:.1},95:{salt:95,trunk:[.42,.5],tw:.09,lean:[0,.08],limbs:[5,6],el:[.6,.95],len:[.42,.55],up0:.07,up1:-.2,sec:[3,4],sl:[.18,.28],sLen:[.15,.8],floor:.06,step:.026,sRamp:1,top:{kind:re.FLOWER,ramp:1,chance:.5,size:.034,flat:.75},dots:.3}};for(let i in Kh)cn[i]=(t,e)=>pv(t,e,Kh[i]);function mv(i,t){let e=new Ye,n=ln(t*3266489917+92),s=2+Math.floor(n()*2),r=i*n.r(.46,.56),a=n()*6.28,o=n.r(.9,1.4),l=[n.r(-.03,.03)*i,r,n.r(-.03,.03)*i];for(let u=0;u<s;u++){let f=null,d=9,g=i*n.r(.04,.05);for(let v=0;v<=d;v++){let m=v/d,p=a+u/s*6.28+m*o*6.28,x=i*.03*(1-.5*m),_=[Math.cos(p)*x+l[0]*m,m*r,Math.sin(p)*x+l[2]*m];f&&e.bark(f,_,g*(1-.35*(m-1/d)),g*(1-.35*m)),f=_}}mn(e,n,[0,0,0],i*.07,4);let c=(u,f,d)=>{for(let g=f;g<=1.001;g+=d/u.L*n.r(.6,1.4)){let v=kt(u,g),m=rt(v.p,[n.r(-1,1)*i*.01,-v.w*.5,n.r(-1,1)*i*.01]),p=Math.min(m[1]-i*.06,i*n.r(.1,.2));if(p>i*.04&&e.strand(1,m,p,1),n()<.55){let x=i*n.r(.03,.042);e.clump(re.LEAF,0,rt(v.p,[n.r(-.5,.5)*x,x*n.r(.3,.7),n.r(-.5,.5)*x]),x,.6)}}},h=5+Math.floor(n()*3);for(let u=0;u<h;u++){let f=a+u/h*6.28+n.r(-.3,.3),d=Ee(e,n,l,Xt(f,n.r(.05,.4)),i*n.r(.32,.44),i*.035,i*.008,{seg:i*.045,wig:.2,up0:.01,up1:-.04});for(let g=0;g<3;g++){let v=kt(d,.25+.25*g+n()*.15),m=Ee(e,n,v.p,Xt(Math.atan2(v.d[2],v.d[0])+(g%2?1:-1)*n.r(.5,1.1),n.r(0,.4)),i*n.r(.12,.2),v.w*.7,i*.005,{seg:i*.04,wig:.2,up1:-.04});c(m,.2,i*.024)}c(d,.3,i*.03)}for(let u=0;u<5;u++){let f=i*.04;e.clump(re.LEAF,0,rt(l,[n.r(-1,1)*i*.12,i*n.r(.02,.07),n.r(-1,1)*i*.12]),f,.6)}return e.out()}cn[92]=mv;function gv(i,t){let e=i.pp||1;switch(i.prof){case"flame":return Math.pow(1-t,.85)*Math.min(1,.8+t*1.6);case"dome":return Math.pow(Math.max(0,1-Math.pow(t,2.5)),.5);case"tiers":return 1-.55*Math.pow(t,1.4);case"round":return Math.pow(Math.sin(Math.PI*Math.min(1,.2+t*.85)),.6);case"umbrella":return 1-.4*t;default:return Math.pow(1-t,e)}}function Qh(i,t,e){let n=new Ye,s=ln(t*2654435761+e.salt),r=i*e.tw,a=i*e.top*s.r(.95,1.03),o=i*e.base*s.r(.9,1.1);mn(n,s,[0,0,0],r,e.flare||4);let l=Ee(n,s,[0,0,0],Xt(s()*6.28,Math.PI/2-s.r(0,e.lean||.03)),a,r,i*.008,{seg:i*.06,wig:e.trunkWig||.02}),c=(g,v,m)=>{for(let p=v;p<=1.001;p+=i*e.step/g.L*s.r(.8,1.25)){if(s()>(e.padP||1))continue;let x=kt(g,p),_=i*e.pad*s.r(.8,1.2)*(.75+.25*p)*m,y=rt(x.p,[s.r(-.2,.2)*_,_*(e.lift??.25),s.r(-.2,.2)*_]);n.clump(re.NEEDLE,0,y,_,e.flat*s.r(.9,1.1)),e.stack&&s()<e.stack&&n.clump(re.NEEDLE,0,rt(y,[s.r(-.3,.3)*_,_*e.flat*.55,s.r(-.3,.3)*_]),_*s.r(.65,.85),e.flat*1.15),e.snow&&s()<e.snow&&n.clump(re.FLOWER,2,rt(y,[0,_*e.flat*.55,0]),_*s.r(.7,.95),.32)}},h=(g,v)=>{let m=e.cone;if(!m||v<(m.from||0)||s()>m.chance)return;let p=i*m.size;m.up?n.bark(rt(g,[0,p*.3,0]),rt(g,[0,p*2.6,0]),p*1.1,p*.7,2):n.bark(rt(g,[0,-p*.2,0]),rt(g,[s.r(-.2,.2)*p,-p*2.4,s.r(-.2,.2)*p]),p,p*.6,2)},u=e.whorls[0]+Math.floor(s()*(e.whorls[1]-e.whorls[0]+1)),f=s()*6.28;for(let g=0;g<u;g++){let v=(g+s.r(.25,.75))/u,m=o+(a*.96-o)*v,p=kt(l,m/a),x=gv(e,v),_=e.per[0]+Math.floor(s()*(e.per[1]-e.per[0]+1));for(let y=0;y<_;y++){let P=f+g*2.4+y/_*6.28+s.r(-.35,.35),S=i*e.reach*x*s.r(.8,1.12);if(S<i*.035){let M=i*e.pad*Math.max(.45,S/(i*.035))*.8;n.clump(re.NEEDLE,0,rt(p.p,[Math.cos(P)*M*.6,M*.2,Math.sin(P)*M*.6]),M,e.flat);continue}let E=e.el0+(e.el1-e.el0)*v+s.r(-.1,.1),A=Ee(n,s,p.p,Xt(P,E),S,Math.max(i*.005,r*.5*(.35+.65*x)),i*.004,{seg:Math.max(i*.05,S/4),wig:e.wig||.05,up0:0,up1:e.tip}),b=e.side+(s()<.5?1:0);for(let M=0;M<b;M++){let C=.3+.6*(M+s()*.5)/Math.max(1,b),I=kt(A,C),z=Ee(n,s,I.p,Xt(Math.atan2(I.d[2],I.d[0])+(M%2?1:-1)*s.r(.6,1.1),Math.asin(Math.max(-1,Math.min(1,I.d[1])))+s.r(-.1,.12)),S*e.sideL*(1.15-.5*C),I.w*.6,i*.003,{seg:i*.05,wig:.05,up1:e.tip});c(z,.2,.85)}c(A,e.padFrom,1),h(kt(A,s.r(.6,1)).p,v)}}let d=kt(l,1);if(e.cap){let g=rt(d.p,[0,i*.015,0]);n.clump(re.NEEDLE,0,g,i*e.cap,e.flat),n.clump(re.NEEDLE,0,rt(g,[i*.04,i*.02,-i*.03]),i*e.cap*.7,e.flat)}if(e.nod){let g=Ee(n,s,d.p,Xt(s()*6.28,.9),i*.09,i*.006,i*.003,{seg:i*.02,up1:-.5});c(g,0,.7)}return c({pts:[kt(l,Math.max(.5,(a-i*.12)/a)).p,d.p],dirs:[[0,1,0],[0,1,0]],ws:[i*.01,i*.005],L:i*.12},0,.75),n.out()}var $h={47:{salt:47,top:.98,base:.05,tw:.06,whorls:[14,18],per:[4,6],reach:.35,prof:"cone",pp:1,el0:-.25,el1:.25,tip:.1,pad:.039,flat:.55,step:.034,padFrom:.15,side:2,sideL:.35,cone:{chance:.18,size:.008,from:.4}},10:{salt:10,top:.98,base:.04,tw:.065,whorls:[13,16],per:[4,6],reach:.33,prof:"cone",pp:1.1,el0:-.08,el1:.15,tip:.02,pad:.046,flat:.52,step:.034,padFrom:.1,side:3,sideL:.3,snow:.6},48:{salt:48,top:.95,base:.05,tw:.065,whorls:[11,14],per:[4,6],reach:.42,prof:"cone",pp:.9,el0:-.35,el1:.05,tip:-.12,pad:.036,flat:.45,step:.028,padFrom:.15,side:3,sideL:.42,nod:!0,cone:{chance:.12,size:.006}},51:{salt:51,top:.96,base:.2,tw:.09,whorls:[8,10],per:[4,6],reach:.44,prof:"cone",pp:.65,el0:0,el1:.45,tip:.18,pad:.056,flat:.6,step:.045,padFrom:.35,side:3,sideL:.4,cone:{chance:.3,size:.014,up:!0,from:.6}},52:{salt:52,top:.97,base:.08,tw:.06,whorls:[10,12],per:[4,5],reach:.37,prof:"cone",pp:.95,el0:-.05,el1:.25,tip:-.08,pad:.041,flat:.72,step:.034,padFrom:.1,padP:1,side:3,sideL:.35,lift:0,cone:{chance:.15,size:.006,up:!0}},5:{salt:5,top:.98,base:.02,tw:.07,whorls:[15,18],per:[6,7],reach:.23,prof:"flame",el0:.75,el1:1.1,tip:.15,pad:.07,flat:1.15,step:.042,padFrom:.1,side:1,sideL:.4,lift:0},89:{salt:89,top:.86,base:.18,tw:.11,whorls:[4,5],per:[5,6],reach:.56,prof:"tiers",el0:-.04,el1:.12,tip:.03,pad:.066,flat:.42,step:.05,padFrom:.15,side:4,sideL:.5,lift:.12,stack:.5,cone:{chance:.2,size:.011,up:!0,from:.3}},90:{salt:90,top:.98,base:.35,tw:.14,flare:6,whorls:[12,15],per:[4,6],reach:.22,prof:"cone",pp:.7,el0:-.3,el1:.2,tip:.15,pad:.04,flat:.7,step:.035,padFrom:.2,side:2,sideL:.35},87:{salt:87,top:.97,base:.34,tw:.075,whorls:[8,10],per:[5,6],reach:.4,prof:"dome",el0:-.15,el1:.25,tip:.45,pad:.026,flat:1,step:.019,padFrom:.04,side:0,sideL:.4,lift:0},1:{salt:1,top:.95,base:.4,tw:.09,whorls:[6,8],per:[3,5],reach:.36,prof:"round",el0:-.05,el1:.55,tip:.22,wig:.12,pad:.06,flat:.5,step:.042,padFrom:.4,side:2,sideL:.5,cone:{chance:.2,size:.008}},88:{salt:88,top:.84,base:.58,tw:.11,whorls:[4,5],per:[4,5],reach:.48,prof:"umbrella",el0:.35,el1:.6,tip:-.2,wig:.08,pad:.074,flat:.42,step:.038,padFrom:.4,side:4,sideL:.5,lift:.1,stack:.2,cap:.1}};for(let i in $h)cn[i]=(t,e)=>Qh(t,e,$h[i]);function vv(i,t){let e=new Ye,n=ln(t*1597334677+93),s=i*.09,r=n()*6.28;mn(e,n,[0,0,0],s,5);let a=on(e,n,[0,0,0],Xt(r,Math.PI/2-n.r(.25,.5)),i*n.r(.75,.85),s,i*.015,{seg:i*.11,kink:.35,keep:.45,up:.06}),o=(c,h)=>{let u=5+Math.floor(n()*3);for(let f=0;f<u;f++){let d=f/u*6.28+n.r(-.3,.3),g=h*n.r(.25,.7);e.clump(re.NEEDLE,0,rt(c,[Math.cos(d)*g,n.r(-.2,.25)*h*.4,Math.sin(d)*g]),h*n.r(.45,.58),.56)}e.clump(re.NEEDLE,0,rt(c,[0,h*.18,0]),h*.55,.6)},l=5+Math.floor(n()*3);for(let c=0;c<l;c++){let h=.3+.65*(c+n()*.5)/l,u=kt(a,h),f=r+(c%2?1:-1)*n.r(.9,2.4)+n.r(-.3,.3),d=i*n.r(.25,.42)*(1.2-.5*h),g=on(e,n,u.p,Xt(f,n.r(-.25,.3)),d,u.w*.6,i*.008,{seg:i*.07,kink:.45,keep:.4,up:.03}),v=kt(g,1);if(o(rt(v.p,[0,i*.03,0]),i*n.r(.15,.2)),n()<.8){let m=kt(g,.55);o(rt(m.p,[0,i*.03,0]),i*n.r(.09,.12))}}return o(rt(kt(a,1).p,[0,i*.04,0]),i*n.r(.16,.2)),e.out()}function xv(i,t){let e=new Ye,n=ln(t*3266489917+91),s=i*.12,r=n()*6.28;mn(e,n,[0,0,0],s,6);let a=on(e,n,[0,0,0],Xt(r,Math.PI/2-n.r(.15,.4)),i*n.r(.38,.48),s,s*.6,{seg:i*.08,kink:.45,keep:.4}),o=(c,h)=>{for(let u=h;u<=1.001;u+=i*.026/c.L){let f=kt(c,u);e.clump(re.NEEDLE,0,rt(f.p,[n.r(-.01,.01)*i,i*.012,n.r(-.01,.01)*i]),i*n.r(.046,.058)*(.8+.25*u),.85)}},l=4+Math.floor(n()*2);for(let c=0;c<l;c++){let h=kt(a,c===0?1:n.r(.5,.95)),u=r+(c-1)*n.r(1.1,1.7),f=c>1&&n()<.25,d=on(e,n,h.p,Xt(u,n.r(.2,.9)),i*n.r(.35,.5),h.w*.6,i*.012,{seg:i*.07,kink:.6,keep:.35,up:.05});if(!f){for(let g=0;g<3+Math.floor(n()*2);g++){let v=kt(d,.3+.6*n()),m=on(e,n,v.p,Xt(Math.atan2(v.d[2],v.d[0])+(g%2?1:-1)*n.r(.5,1.2),n.r(.2,.9)),i*n.r(.15,.25),v.w*.7,i*.008,{seg:i*.05,kink:.5,keep:.35,up:.1});if(o(m,.15),n()<.4){let p=kt(m,n.r(.5,1));e.bark(rt(p.p,[0,i*.01,0]),rt(p.p,[0,i*.035,0]),i*.012,i*.008,2)}}o(d,.3)}}for(let c=0;c<.999;c+=.12){let h=kt(a,c),u=kt(a,Math.min(1,c+.12)),[f]=Pn(h.d);e.bark(rt(h.p,ce(f,h.w*.42)),rt(u.p,ce(f,u.w*.42)),h.w*.3,u.w*.3,2)}return e.out()}cn[93]=vv;cn[91]=xv;var we=i=>({tw:.035,lean:.05,stems:[4,7],stemLean:[.35,.8],leader:.32,nA:100,shell:.45,wig:.15,stiff:.4,trop:.04,D:.085,di:.38,dk:.1,leafN:5,leafP:.9,flat:[.75,.9],rise:[-.1,.3],flare:3,...i,clu:(i.clu||.07)*1.15}),Zh={11:we({salt:11,env:{type:"ell",cy:.46,rx:.62,ryT:.48,ryB:.44},stems:[3,5],leader:.2,nA:140,shell:.25,clu:.074,leafN:7,leafP:1,flat:[.85,1],rise:[-.2,.2]}),12:we({salt:12,env:{type:"ell",cy:.48,rx:.62,ryT:.5,ryB:.45},stems:[5,8],clu:.08,fl:{kind:"clump",ramps:[1,1,2],n:1,chance:.5,dy:[.2,.55],size:.085,flat:.85}}),13:we({salt:13,env:{type:"ell",cy:.3,rx:.62,ryT:.3,ryB:.28},leader:.3,stems:[6,9],stemLean:[.4,.8],leafKind:re.NEEDLE,clu:.07,flat:[.7,.85],fl:{kind:"spike",ramp:1,n:1,chance:.95,len:[.35,.55]}}),15:we({salt:15,env:{type:"ell",cy:.4,rx:.75,ryT:.45,ryB:.4},stems:[6,9],stemLean:[.6,1.1],leader:.35,clu:.08,fl:{kind:"umbel",ramp:1,n:2,chance:.4,dy:[-.1,.3],size:.03,bud:.25}}),16:we({salt:16,env:{type:"ell",cy:.45,rx:.7,ryT:.45,ryB:.4},stems:[5,8],stemLean:[.4,.8],clu:.07,fl:{kind:"umbel",ramp:1,n:2,chance:.8,dy:[.1,.5],size:.035,bud:.1,mass:.6}}),61:we({salt:61,env:{type:"ell",cy:.55,rx:.5,ryT:.45,ryB:.45},stems:[3,5],stemLean:[.15,.4],leader:.6,clu:.075,fl:{kind:"dot",ramp:1,n:2,chance:.45,dy:[0,.4],size:.065}}),62:we({salt:62,env:{type:"ell",cy:.5,rx:.68,ryT:.5,ryB:.45},trop:-.06,wig:.2,leafP:.35,fl:{kind:"umbel",ramp:1,n:3,chance:.85,dy:[-.1,.4],size:.026,bud:.2,mass:1}}),63:we({salt:63,env:{type:"ell",cy:.46,rx:.56,ryT:.44,ryB:.42},stems:[3,5],stemLean:[.25,.6],leader:.35,clu:.085,leafN:6,leafP:1,leafRamps:[0,1,2,2]}),64:we({salt:64,env:{type:"ell",cy:.55,rx:.5,ryT:.45,ryB:.5},stems:[5,8],stemLean:[.15,.4],leader:.6,trop:.1,stiff:.55,clu:.065,fl:{kind:"umbel",ramp:1,n:1,chance:.6,dy:[.2,.6],size:.026,bud:.2,mass:.6}}),65:we({salt:65,env:{type:"ell",cy:.5,rx:.6,ryT:.5,ryB:.45},wig:.22,trop:-.03,clu:.065,fl:{kind:"dot",ramp:1,n:3,chance:.8,dy:[-.2,.5],size:.034}}),67:we({salt:67,env:{type:"cone",y0:.03,y1:1,r0:.56,p:.6},stems:[1,2],stemLean:[.05,.15],leader:.85,nA:140,clu:.076,shell:.45,leafN:6,leafP:1,fl:{kind:"umbel",ramp:1,n:2,chance:.4,dy:[-.1,.3],size:.017,bud:.2}}),68:we({salt:68,env:{type:"ell",cy:.5,rx:.5,ryT:.48,ryB:.46},stems:[5,8],stemLean:[.1,.35],leader:.5,nA:130,clu:.07,leafN:5,leafP:1,shell:.45}),69:we({salt:69,env:{type:"ell",cy:.62,rx:.36,ryT:.38,ryB:.4},stems:[6,10],stemLean:[.05,.25],leader:.85,stiff:.8,trop:.2,clu:.07,flat:[.5,.65],fl:{kind:"hang",ramp:1,n:1,chance:.25,size:.016}}),72:we({salt:72,env:{type:"ell",cy:.5,rx:.68,ryT:.5,ryB:.45},stems:[7,10],stemLean:[.3,.7],leader:.6,nA:150,trop:-.12,wig:.1,leafP:.15,fl:{kind:"dot",ramp:1,n:4,chance:.95,dy:[-.3,.3],size:.03}}),73:we({salt:73,env:{type:"ell",cy:.5,rx:.55,ryT:.5,ryB:.45},trop:-.05,clu:.065,fl:{kind:"dot",ramp:1,n:2,chance:.5,dy:[0,.5],size:.058}}),74:we({salt:74,env:{type:"ell",cy:.55,rx:.45,ryT:.45,ryB:.5},stems:[2,4],stemLean:[.1,.3],leader:.7,nA:130,clu:.065,shell:.65,fl:{kind:"dot",ramp:1,n:2,chance:.5,dy:[.2,.6],size:.065}}),75:we({salt:75,env:{type:"ell",cy:.5,rx:.6,ryT:.45,ryB:.45},stems:[4,6],clu:.075,fl:{kind:"clump",ramp:1,n:2,chance:.45,dy:[.1,.5],size:.075,flat:.75}}),77:we({salt:77,env:{type:"ell",cy:.55,rx:.5,ryT:.45,ryB:.45},stems:[5,8],stemLean:[.15,.4],leader:.6,clu:.06,fl:{kind:"umbel",ramp:1,n:2,chance:.45,dy:[-.2,.2],size:.017,bud:.3}}),78:we({salt:78,env:{type:"ell",cy:.35,rx:.8,ryT:.4,ryB:.35},stems:[7,10],stemLean:[.8,1.2],leader:.25,leafKind:re.NEEDLE,clu:.08,flat:[.6,.75],fl:{kind:"dot",ramp:1,n:2,chance:.3,dy:[0,.4],size:.03}}),79:we({salt:79,env:{type:"ell",cy:.45,rx:.7,ryT:.45,ryB:.4},stems:[5,8],stemLean:[.5,.9],wig:.22,clu:.055,leafP:.8}),80:we({salt:80,env:{type:"ell",cy:.35,rx:.85,ryT:.4,ryB:.35},stems:[6,9],stemLean:[.9,1.25],leader:.2,clu:.075,flat:[.6,.75]}),82:we({salt:82,env:{type:"ell",cy:.4,rx:.65,ryT:.4,ryB:.38},leafKind:re.NEEDLE,clu:.07,fl:{kind:"spike",ramp:1,n:1,chance:.85,len:[.2,.32]}}),83:we({salt:83,env:{type:"ell",cy:.35,rx:.7,ryT:.4,ryB:.35},stems:[6,9],stemLean:[.5,1],leader:.3,clu:.085,flat:[.5,.65],fl:{kind:"dot",ramp:1,n:1,chance:.3,dy:[.4,.8],size:.05}}),84:we({salt:84,env:{type:"ell",cy:.5,rx:.62,ryT:.5,ryB:.45},stems:[5,8],stemLean:[.4,.8],leader:.6,trop:-.12,clu:.06,fl:{kind:"dot",ramp:1,n:2,chance:.6,dy:[0,.5],size:.046}}),85:we({salt:85,env:{type:"ell",cy:.45,rx:.65,ryT:.45,ryB:.4},clu:.07,shell:.65,fl:{kind:"umbel",ramp:1,n:2,chance:.7,dy:[.1,.5],size:.032,bud:.15,mass:.6}})},aa=!0;if(aa)for(let i in Zh)cn[i]=(t,e)=>ra(t,e,Zh[i]);aa&&(cn[76]=(i,t)=>Qh(i,t,{salt:76,top:.97,base:.03,tw:.045,whorls:[9,11],per:[5,6],reach:.38,prof:"cone",pp:.8,el0:.45,el1:.95,tip:.1,pad:.072,flat:.95,step:.05,padFrom:0,side:1,sideL:.4,lift:0}));function yv(i,t){let e=new Ye,n=ln(t*2246822519+81),s=7+Math.floor(n()*3),r=n()*6.28;for(let a=0;a<7;a++){let o=a/7*6.28+n(),l=i*n.r(.08,.3);e.clump(re.NEEDLE,0,[Math.cos(o)*l,i*(.2-l/i*.3),Math.sin(o)*l],i*n.r(.13,.16),.7)}for(let a=0;a<s;a++){let o=r+a/s*6.28+n.r(-.3,.3),l=Ee(e,n,[0,i*.02,0],Xt(o,n.r(.1,.35)),i*n.r(.55,.8),i*.045,i*.01,{seg:i*.08,wig:.15,up0:-.02,up1:.3,minY:i*.03});for(let c=0;c<2;c++){let h=kt(l,.45+.3*c+n()*.1),u=Ee(e,n,h.p,Xt(o+(c?1:-1)*n.r(.5,1),n.r(.2,.6)),i*n.r(.25,.4),h.w*.7,i*.008,{seg:i*.07,wig:.12,up1:.12});for(let f=.3;f<=1.001;f+=.18){let d=kt(u,f);e.clump(re.NEEDLE,0,rt(d.p,[0,i*.03,0]),i*n.r(.1,.125),.62)}}for(let c=.3;c<=1.001;c+=.12){let h=kt(l,c);e.clump(re.NEEDLE,0,rt(h.p,[0,i*.035,0]),i*n.r(.09,.12),.65)}}return e.out()}aa&&(cn[81]=yv);var Hl={37:{env:{type:"ell",cy:.56,rx:.17,ryT:.44,ryB:.42},tw:.075,lean:.02,leader:.97,nA:440,shell:.4,wig:.06,stiff:.6,trop:.25,D:.035,di:.2,dk:.05,clu:.043,leafN:5,leafP:1,flat:[1,1.25],salt:37},3:{env:{type:"ell",cy:.6,rx:.33,ryT:.38,ryB:.36},tw:.055,lean:.06,stems:[1,3],stemLean:[.06,.2],leader:.86,nA:360,shell:.4,wig:.14,stiff:.45,trop:-.06,clu:.043,leafN:5,leafP:.97,flat:[.8,1],twigW:.007,salt:3},53:{env:{type:"ell",cy:.66,rx:.27,ryT:.32,ryB:.33},tw:.058,lean:.03,leader:.94,nA:300,shell:.4,wig:.1,stiff:.5,trop:.06,clu:.046,leafN:5,leafP:.97,flat:[.8,1],twigW:.005,salt:53},49:{env:{type:"cone",y0:.18,y1:1,r0:.4,p:.38},tw:.065,lean:.02,leader:.93,nA:340,shell:.4,wig:.1,stiff:.55,trop:.02,clu:.048,leafN:5,leafP:.97,flat:[.7,.85],salt:49,fl:{kind:"hang",ramp:2,n:1,chance:.18,size:.007}},50:{env:{type:"ell",cy:.62,rx:.3,ryT:.37,ryB:.36},tw:.075,lean:.03,leader:.9,nA:320,shell:.45,wig:.08,stiff:.55,trop:.12,clu:.05,leafN:5,leafP:.97,flat:[.85,1.05],salt:50}};Hl[29]={env:{type:"ell",cy:.64,rx:.44,ryT:.32,ryB:.3},tw:.09,lean:.06,nA:280,shell:.5,wig:.12,stiff:.45,trop:.02,clu:.052,leafN:4,leafP:.65,flat:[.65,.8],salt:29,fl:{kind:"strand",ramp:1,n:3,chance:.9,len:[.15,.3],taper:.7,pod:.12}};for(let i in Hl)cn[i]=(t,e)=>ra(t,e,{rise:[-.1,.35],...Hl[i]});for(let i in Yh){let t=bs[i],e=Yh[i],n={...t,...e,rise:[-.1,.4],flat:e.flat||t.flat,fl:e.fl!==void 0?e.fl:t.fl?{...t.fl,n:t.fl.order>=3?1:3}:null};cn[i]=(s,r)=>ra(s,r,n)}var oa={0:{leafK:ee.LOBED},4:{leafK:ee.PALMATE},34:{leafK:ee.PALMATE,barkK:ne.FLAKING},35:{leafK:ee.DEFAULT},36:{leafK:ee.HEART},38:{leafK:ee.PALMATE,barkK:ne.SMOOTH},39:{leafK:ee.DEFAULT,barkK:ne.SMOOTH},9:{leafK:ee.DEFAULT},40:{leafK:ee.DEFAULT,barkK:ne.SMOOTH},43:{leafK:ee.COMPOUND},44:{leafK:ee.HEART},54:{leafK:ee.COMPOUND,barkK:ne.SMOOTH},55:{leafK:ee.DEFAULT,barkK:ne.CHERRY},96:{leafK:ee.PALMATE,barkK:ne.SMOOTH},45:{ramp:[[2578979,10473849],[12087432,16775930],[9190488,15769784],[1446416,5918278]],leafK:ee.BLOSSOM,barkK:ne.FURROWED},46:{leafK:ee.BLOSSOM,barkK:ne.SMOOTH},41:{leafK:ee.BLOSSOM,barkK:ne.CHERRY},42:{leafK:ee.BLOSSOM,barkK:ne.FLAKING},37:{ramp:[[2575388,10471780],[2575388,10471780],[3813414,9075300],[2894888,15131864]],barkK:ne.POPLAR},3:{ramp:[[4023331,13360767],[4023331,13360767],[2758674,8014908],[1841688,16184298]],barkK:ne.BIRCH},53:{ramp:[[8542733,15918211],[8542733,15918211],[3813414,9075300],[2500130,14738130]],barkK:ne.POPLAR},49:{ramp:[[1652766,7380823],[1652766,7380823],[2365458,6965812],[2959396,7957601]],barkK:ne.FURROWED},50:{barkK:ne.FURROWED},7:{leafK:ee.DEFAULT,barkK:ne.FURROWED},95:{leafK:ee.BLOSSOM,barkK:ne.CHERRY},92:{leafK:ee.COMPOUND,barkK:ne.SMOOTH},29:{ramp:[[2576670,10471778],[11569680,16775328],[2759184,6965802],[2957850,10127992]],leafK:ee.COMPOUND,barkK:ne.SMOOTH},47:{ramp:[[796706,4621143],[796706,4621143],[2759184,9067060],[2431507,6506035]],barkK:ne.FLAKING},10:{ramp:[[1454907,6593181],[1454907,6593181],[10135744,16580095],[2497815,8022618]],barkK:ne.SMOOTH},48:{ramp:[[1257768,6330474],[1257768,6330474],[3811866,10123860],[2957336,7951936]],barkK:ne.FURROWED},51:{ramp:[[1192229,6002788],[1192229,6002788],[3810320,10514490],[4531477,12215096]],barkK:ne.FLAKING},52:{ramp:[[7688461,15914099],[7688461,15914099],[4861976,10517066],[2956564,7949878]],barkK:ne.FLAKING},5:{barkK:ne.FURROWED},90:{barkK:ne.FURROWED},87:{barkK:ne.SMOOTH},89:{ramp:[[1323308,6592641],[1323308,6592641],[4866096,11575424],[2957850,7953222]],barkK:ne.FURROWED},1:{ramp:[[797218,6595692],[797218,6595692],[3810836,10121284],[3416090,13138506]],barkK:ne.FLAKING},88:{barkK:ne.FLAKING},93:{barkK:ne.FURROWED},91:{ramp:[[1125411,5607530],[1125411,5607530],[2759186,8015928],[6051920,16313816]],barkK:ne.FURROWED},12:{leafK:ee.BLOSSOM},16:{leafK:ee.BLOSSOM},62:{leafK:ee.BLOSSOM},64:{leafK:ee.BLOSSOM},85:{leafK:ee.BLOSSOM},67:{leafK:ee.LOBED,barkK:ne.SMOOTH},69:{leafK:ee.COMPOUND},73:{leafK:ee.COMPOUND},75:{leafK:ee.COMPOUND},84:{leafK:ee.COMPOUND},83:{leafK:ee.PALMATE},61:{leafK:ee.DEFAULT},74:{leafK:ee.DEFAULT,barkK:ne.SMOOTH},6:{ramp:[[8015366,16770688],[8015366,16770688],[8015366,16770688],[3090724,10260868]],leafK:ee.FAN,barkK:ne.FURROWED,brush:3},2:{ramp:[[8802410,16773620],[8802410,16773620],[10107994,15902396],[2167573,9069920]],leafK:ee.BLOSSOM,barkK:ne.CHERRY,brush:3}};if(!aa)for(let i of[12,16,62,64,85,67,69,73,75,84,83,61,74])delete oa[i];function tu(i,t,e){let n=cn[i];return n?n(e,t):null}var _v=[0,0,0],he={BARK:0,LEAF:1,FLOWER:2,NEEDLE:3,DOT:4,FROND:5,PADDLE:6,SPIKE:7,STRAND:8},Mv=[0,.23492,.43838,.63145,.81805,1],eu=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],la=i=>Math.max(0,Math.min(1,i));function wv(i,t,e){let n=t<4?t:0,s=eu(i.ramp[n][0]),r=eu(i.ramp[n][1]);t===4&&(s=[s[0]+.03,s[1]+.02,s[2]-.02],r=[r[0]+.07,r[1]+.05,r[2]-.05]),t===5&&(s=[s[0]-.02,s[1],s[2]+.03],r=[r[0]-.05,r[1]-.01,r[2]+.05]);let a=e*.2,o=(1-a)*(1-a),l=a*a,c=Mv[e],h=[0,1,2].map(u=>s[u]+(r[u]-s[u])*c);return[la(h[0]-.015*o+.045*l),la(h[1]+.03*l),la(h[2]+.05*o-.035*l)]}function bv(i){let t=i>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Sv(i,t,e=!1){let n=i.length/10,s=[];for(let C=0;C<n;C++)s.push(Array.from(i.subarray(C*10,C*10+10)));let r=t.height,a=[0,0,0],o=0,l=C=>C===he.LEAF||C===he.FLOWER||C===he.NEEDLE||C===he.DOT;for(let C of s)l(C[0])&&(a[0]+=C[2],a[1]+=C[3],a[2]+=C[4],o++);o?a=a.map(C=>C/o):a=[0,r*.6,0];let c=.05;for(let C of s)l(C[0])&&(c=Math.max(c,Math.hypot(C[2]-a[0],C[3]-a[1],C[4]-a[2])));c*=.85;let h=[],u=[],f=[],d=[],g=[],v=[],m=[],p=[],x=0;for(let C of s)l(C[0])&&x++;let _=e?[]:s.filter(C=>C[0]===he.LEAF||C[0]===he.FLOWER||C[0]===he.NEEDLE).map(C=>[C[2],C[3],C[4],C[8]*1.02,C[8]*C[9]*1.02]),y=C=>{let I=[0,0,0];for(let U of _){if(U===C)continue;let N=U[0]-C[0],q=U[1]-C[1],H=U[2]-C[2],Q=Math.hypot(N,q,H)||1,it=Q/(C[3]+U[3]);if(it>1.6)continue;let at=Math.min(1,(1.6-it)/.9)*Math.min(1.5,U[3]/C[3]);I[0]+=N/Q*at,I[1]+=q/Q*at,I[2]+=H/Q*at}let z=Math.hypot(...I),k=z>1.2?1.2/z:1;return I.map(U=>U*k)},P=-1,S=bv(t.sp*7919+13),E=(C,I,z,k,U,N,q=_v)=>{h.push(C[0],C[1],C[2]),u.push(I[0],I[1]),f.push(z[0],z[1]),d.push(k[0],k[1],k[2]),g.push(U[0],U[1],U[2],U[3]),v.push(N),m.push(q[0],q[1],q[2])},A=(C,I,z,k)=>{let U=h.length/3;E(...C),E(...I),E(...z),E(...k),p.push(U,U+1,U+2,U,U+2,U+3)},b=C=>Math.max(0,Math.min(1.3,C/r));for(let C of s){let[I,z,k,U,N,q,H,Q,it,at]=C,Pt=S();if(I===he.LEAF||I===he.FLOWER||I===he.NEEDLE||I===he.DOT){if(e&&x>10&&Pt>.5)continue;let Ct=[(k-a[0])/c,(U-a[1])/c,(N-a[2])/c],X=Math.hypot(Ct[0],Ct[1]+.3,Ct[2])||1,tt=[Ct[0]/X,(Ct[1]+.3)/X,Ct[2]/X],ct=Math.min(1,Math.hypot(...Ct)),K=la(-Ct[1]),mt=(I===he.DOT,it),vt=I===he.DOT?it:it*at,Ut=(I===he.DOT?1:1.18)*(e&&x>10?1.3:1),qt=(I===he.LEAF||I===he.NEEDLE)&&z===0?Pt<.125?4:Pt<.25?5:0:z,pt=[I,qt,Pt,Math.min(ct,.999)+Math.floor(K*99)*2],zt=[k,U,N],L=[mt*Ut,vt*Ut],jt=b(U);if(I!==he.DOT&&P++,!e&&I===he.DOT){let ft=null,Mt=1.08;for(let ht of _){let Nt=(k-ht[0])/ht[3],St=(U-ht[1])/ht[4],R=(N-ht[2])/ht[3],w=Math.hypot(Nt,St,R);w<Mt&&(Mt=w,ft=[ht,Nt,St,R,w])}if(ft){let[ht,Nt,St,R,w]=ft,V=1.06/Math.max(w,.05);zt[0]=ht[0]+Nt*V*ht[3],zt[1]=ht[1]+St*V*ht[4],zt[2]=ht[2]+R*V*ht[3]}}if(!e&&I!==he.DOT){let ft=y(_[P]),Mt=[I+30,pt[1],pt[2],pt[3]];A([zt,[-1,-1],L,tt,Mt,jt,ft],[zt,[1,-1],L,tt,Mt,jt,ft],[zt,[1,1],L,tt,Mt,jt,ft],[zt,[-1,1],L,tt,Mt,jt,ft]);continue}A([zt,[-1,-1],L,tt,pt,jt],[zt,[1,-1],L,tt,pt,jt],[zt,[1,1],L,tt,pt,jt],[zt,[-1,1],L,tt,pt,jt])}else if(I===he.BARK){if(e&&it<.03)continue;let Ct=[k,U,N],X=[q,H,Q],tt=[q-k,H-U,Q-N],ct=Math.hypot(...tt)||1e-4,K=tt.map(ft=>ft/ct),mt=Math.abs(K[1])<.9?[0,1,0]:[1,0,0],vt=[mt[1]*K[2]-mt[2]*K[1],mt[2]*K[0]-mt[0]*K[2],mt[0]*K[1]-mt[1]*K[0]],Ut=Math.hypot(...vt);vt=vt.map(ft=>ft/Ut);let qt=[K[1]*vt[2]-K[2]*vt[1],K[2]*vt[0]-K[0]*vt[2],K[0]*vt[1]-K[1]*vt[0]],pt=e?it>.1?5:3:it>.06?7:5,zt=Math.max(.004,it*.5),L=Math.max(.003,at*.5),jt=[I,z,Pt,0];for(let ft=0;ft<pt;ft++){let Mt=ft/pt*Math.PI*2,ht=(ft+1)/pt*Math.PI*2,Nt=[0,1,2].map(j=>vt[j]*Math.cos(Mt)+qt[j]*Math.sin(Mt)),St=[0,1,2].map(j=>vt[j]*Math.cos(ht)+qt[j]*Math.sin(ht)),R=[0,1,2].map(j=>Ct[j]+Nt[j]*zt),w=[0,1,2].map(j=>Ct[j]+St[j]*zt),V=[0,1,2].map(j=>X[j]+Nt[j]*L),J=[0,1,2].map(j=>X[j]+St[j]*L);A([R,[0,0],[0,0],Nt,jt,b(R[1])],[w,[0,0],[0,0],St,jt,b(w[1])],[J,[0,1],[0,0],St,jt,b(J[1])],[V,[0,1],[0,0],Nt,jt,b(V[1])])}}else if(I===he.FROND||I===he.PADDLE){let Ct=q,X=H,tt=Q,ct=[Math.cos(Ct),0,Math.sin(Ct)],K=[-Math.sin(Ct),0,Math.cos(Ct)],mt=Math.round(at),vt=I===he.FROND?.55:mt===2?.05:mt===1?.22:.38,Ut=(I===he.FROND?12:9)/(e?2:1),qt=zt=>[k+ct[0]*tt*zt*Math.cos(X),U+tt*zt*Math.sin(X)-vt*tt*zt*zt,N+ct[2]*tt*zt*Math.cos(X)],pt=[I,z,Pt,mt];for(let zt=0;zt<Ut;zt++){let L=zt/Ut,jt=(zt+1)/Ut,ft=qt(L),Mt=qt(jt),ht=[Mt[0]-ft[0],Mt[1]-ft[1],Mt[2]-ft[2]],Nt=[K[1]*ht[2]-K[2]*ht[1],K[2]*ht[0]-K[0]*ht[2],K[0]*ht[1]-K[1]*ht[0]],St=Math.hypot(...Nt)||1;if(Nt=Nt.map(R=>R/St),Nt[1]<0&&(Nt=Nt.map(R=>-R)),I===he.PADDLE){let R=Qt=>it*.5*Math.sin(Math.PI*Math.min(1,Qt*1.08))*(mt===2?.8:1),w=R(L),V=R(jt),J=[ft[0]-K[0]*w,ft[1],ft[2]-K[2]*w],j=[ft[0]+K[0]*w,ft[1],ft[2]+K[2]*w],Z=[Mt[0]-K[0]*V,Mt[1],Mt[2]-K[2]*V],Et=[Mt[0]+K[0]*V,Mt[1],Mt[2]+K[2]*V],ut=b(ft[1])+L*.4,xt=b(Mt[1])+jt*.4;A([J,[-1,L],[0,0],Nt,pt,ut],[j,[1,L],[0,0],Nt,pt,ut],[Et,[1,jt],[0,0],Nt,pt,xt],[Z,[-1,jt],[0,0],Nt,pt,xt])}else{let R=it*Math.sin(Math.PI*Math.min(1,L*1.15))*(1-.25*L),w=b(ft[1])+L*.5,V=.01;A([[ft[0]-K[0]*V,ft[1],ft[2]-K[2]*V],[0,L],[0,0],Nt,pt,w],[[ft[0]+K[0]*V,ft[1],ft[2]+K[2]*V],[0,L],[0,0],Nt,pt,w],[[Mt[0]+K[0]*V,Mt[1],Mt[2]+K[2]*V],[0,jt],[0,0],Nt,pt,w],[[Mt[0]-K[0]*V,Mt[1],Mt[2]-K[2]*V],[0,jt],[0,0],Nt,pt,w]);for(let J of[-1,1])for(let j of e?[.25]:[0,.5]){let Z=L+j/Ut,Et=qt(Z),ut=qt(Z+.6/Ut),xt=[Et[0]+K[0]*R*J+ct[0]*R*.3,Et[1]-R*.55,Et[2]+K[2]*R*J+ct[2]*R*.3],Qt=[ut[0]+K[0]*R*J*.9+ct[0]*R*.35,ut[1]-R*.6,ut[2]+K[2]*R*J*.9+ct[2]*R*.35],ot=b(xt[1])+Z*.5;A([Et,[.2*J,Z],[0,0],Nt,pt,w],[xt,[J,Z],[0,0],Nt,pt,ot],[Qt,[J,Z],[0,0],Nt,pt,ot],[ut,[.2*J,Z],[0,0],Nt,pt,w])}}}}else if(I===he.STRAND&&!e){let Ct=H,X=Math.max(.01,r*.008)*1.15,tt=Math.hypot(k,N)||1,ct=k/tt,K=N/tt,mt=Math.max(3,Math.min(14,Math.round(Ct/.1))),vt=[I+10,z,Pt,Ct],Ut=b(U);for(let qt=0;qt<2;qt++){let pt=null;for(let zt=0;zt<=mt;zt++){let L=zt/mt,jt=.1*Ct*Math.sin(Math.min(1,L*2.5)*Math.PI/2)+.02*Ct*Math.sin(L*7+Pt*20),ft=[k+ct*jt+K*.03*Ct*Math.sin(L*5+Pt*9),U-Ct*L,N+K*jt-ct*.03*Ct*Math.sin(L*5+Pt*9)],Mt=X*(at>0?1+.45*at-at*L:1),ht=Pt*6.2832+qt*Math.PI/2+L*2.4,Nt=Math.cos(ht)*Mt,St=Math.sin(ht)*Mt,R=[-Math.sin(ht),0,Math.cos(ht)],w={L:[ft[0]-Nt,ft[1],ft[2]-St],R:[ft[0]+Nt,ft[1],ft[2]+St],t:L,nn:R,sw:Ut};pt&&A([pt.L,[-1,pt.t],[Mt,-1],pt.nn,vt,pt.sw],[pt.R,[1,pt.t],[Mt,-1],pt.nn,vt,pt.sw],[w.R,[1,L],[Mt,-1],R,vt,w.sw],[w.L,[-1,L],[Mt,-1],R,vt,w.sw]),pt=w}}}else if(I===he.SPIKE||I===he.STRAND){if(e&&Pt>.5)continue;let Ct=H,X=I===he.SPIKE?Math.max(.018,r*.022):Math.max(.01,r*.008)*(e?1.8:1),tt=I===he.SPIKE?[k,U+Ct,N]:[k,U-Ct,N],ct=[k,U,N],K=[I,z,Pt,Ct],mt=b(U),vt=I===he.STRAND?mt:b(tt[1]),Ut=I===he.STRAND&&at>0?X*(1+.45*at):X,qt=I===he.STRAND&&at>0?X*(1-.55*at):X;A([ct,[-1,0],[Ut,-1],[0,1,0],K,mt],[ct,[1,0],[Ut,-1],[0,1,0],K,mt],[tt,[1,1],[qt,-1],[0,1,0],K,vt],[tt,[-1,1],[qt,-1],[0,1,0],K,vt])}}let M=new Ce;return M.setAttribute("position",new Ot(h,3)),M.setAttribute("aCorner",new Ot(u,2)),M.setAttribute("aSize",new Ot(f,2)),M.setAttribute("normal",new Ot(d,3)),M.setAttribute("aInfo",new Ot(g,4)),M.setAttribute("aSway",new Ot(v,1)),M.setAttribute("aLocal",new Ot(m,3)),M.setIndex(p),M}var nu=`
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
}`,iu=`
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
}`,Js=[["iPos",3],["iScale",1],["iRot",1],["iTint",3],["iFade",1]];function Gl(i,t){let e=new ze;for(let n of Object.keys(i.attributes))e.setAttribute(n,i.attributes[n]);i.index&&e.setIndex(i.index);for(let[n,s]of Js){let r=new Fe(t[n],s);r.setUsage(vi),e.setAttribute(n,r)}return e.instanceCount=0,e}var Wl=i=>({iPos:new Float32Array(i*3),iScale:new Float32Array(i),iRot:new Float32Array(i),iTint:new Float32Array(i*3),iFade:new Float32Array(i).fill(1)}),Hi=class i{static near=1;constructor(t,e,n,s=null){this.full=t,this.lodGeo=s,this.mat=e,this.cap=n,this.n=0,this.owner=[],this.alloc(n)}alloc(t){let e=this.A,n=this.n;if(this.cap=t,this.A=Wl(t),e)for(let[r,a]of Js)this.A[r].set(e[r].subarray(0,n*a));this.pos=this.A.iPos,this.scale=this.A.iScale,this.rot=this.A.iRot,this.tint=this.A.iTint,this.fade=this.A.iFade;let s=Gl(this.lodGeo||this.full,this.A);if(s.instanceCount=n,this.mesh?this.mesh.geometry=s:(this.mesh=new te(s,this.mat),this.mesh.frustumCulled=!1),this.geo=s,this.lodGeo){this.N=Wl(t),this.F=Wl(t);let r=Gl(this.full,this.N),a=Gl(this.lodGeo,this.F);this.meshN?(this.meshN.geometry=r,this.meshF.geometry=a):(this.meshN=new te(r,this.mat.near||this.mat),this.meshF=new te(a,this.mat),this.meshN.frustumCulled=this.meshF.frustumCulled=!1,this.mesh.visible=!1),this.geoN=r,this.geoF=a,this.splitV=-1}}grow(){this.alloc(this.cap*2)}version(){let t=0;for(let[e]of Js)t+=this.geo.attributes[e].version;return t+this.n*1e6}split(t,e,n,s,r){let a=this.version();if(!r&&a===this.splitV)return;this.splitV=a;let o=this.A,l=this.N,c=this.F,h=0,u=0;for(let f=0;f<this.n;f++){let d=o.iPos[f*3]-t,g=o.iPos[f*3+1]-e,v=o.iPos[f*3+2]-n,m=i.near*(20+4.5*s*o.iScale[f]),p=d*d+g*g+v*v<m*m?l:c,x=p===l?h++:u++;p.iPos[x*3]=o.iPos[f*3],p.iPos[x*3+1]=o.iPos[f*3+1],p.iPos[x*3+2]=o.iPos[f*3+2],p.iScale[x]=o.iScale[f],p.iRot[x]=o.iRot[f],p.iFade[x]=o.iFade[f],p.iTint[x*3]=o.iTint[f*3],p.iTint[x*3+1]=o.iTint[f*3+1],p.iTint[x*3+2]=o.iTint[f*3+2]}this.geoN.instanceCount=h,this.geoF.instanceCount=u,this.nn=h,this.nf=u,this.mesh.visible||(this.meshN.visible=h>0,this.meshF.visible=u>0);for(let[f]of Js)this.geoN.attributes[f].needsUpdate=!0,this.geoF.attributes[f].needsUpdate=!0}add(t,e,n,s,r,a){this.n>=this.cap&&this.grow();let o=this.n++;return this.pos.set([t,e,n],o*3),this.scale[o]=s,this.rot[o]=r,this.tint.set(a,o*3),this.fade[o]=1,this.geo.instanceCount=this.n,this.dirty(),o}removeAt(t){let e=this.n-1;if(t!==e){let n=this.owner[e];this.owner[t]=n,n&&(n.i=t),this.pos.copyWithin(t*3,e*3,e*3+3),this.scale[t]=this.scale[e],this.rot[t]=this.rot[e],this.tint.copyWithin(t*3,e*3,e*3+3),this.fade[t]=this.fade[e]}this.owner.length=this.n-1,this.n--,this.geo.instanceCount=this.n,this.dirty()}clear(){this.n=0,this.owner.length=0,this.geo.instanceCount=0,this.dirty()}dirty(){for(let[t]of Js)this.geo.attributes[t].needsUpdate=!0}},Ev=3,ca=class{constructor(t,e,n,s){this.core=t,this.U=e,this.scene=n,this.common=s,this.species=t.species();for(let r in oa)this.species[r]&&Object.assign(this.species[r],oa[r]);this.groups=new Map,this.mats=new Map}material(t){if(this.mats.has(t))return this.mats.get(t);let e=this.species[t],n=[];for(let a=0;a<6;a++)for(let o=0;o<6;o++)n.push(new D(...wv(e,a,o)));let s=Object.assign({},this.U,{uRamp:{value:n},uFloor:{value:e.floor},uGrain:{value:e.grain},uBrush:{value:e.brush},uH:{value:e.height},uLeafK:{value:e.leafK||0},uBarkK:{value:e.barkK||0}}),r=new se({uniforms:s,vertexShader:this.common+nu,fragmentShader:this.common+iu,side:Se});return r.near=new se({uniforms:s,vertexShader:this.common+nu,fragmentShader:this.common+iu,side:Se,defines:{IMPOSTOR:1}}),this.mats.set(t,r),r}geometry(t,e,n=!1){let s=t+":"+e+(n?":f":"");if(this.geos||(this.geos=new Map),!this.geos.has(s)){this.parts||(this.parts=new Map);let r=t+":"+e,a=1e3+e*7717+t*31;this.parts.has(r)||this.parts.set(r,tu(t,a,this.species[t].height)||this.core.plant(t,a)),this.geos.set(s,Sv(this.parts.get(r),this.species[t],n))}return this.geos.get(s)}group(t,e){let n=t+":"+e,s=this.groups.get(n);if(!s){let r=this.geometry(t,e);s=new Hi(r,this.material(t),64,this.geometry(t,e,!0)),s.sp=t,s.v=e,this.groups.set(n,s),this.scene.add(s.mesh,s.meshN,s.meshF)}return s}add(t,e,n,s,r,a,o,l=Math.floor(Math.random()*Ev)){let c=this.group(t,l),h={g:c,i:c.add(e,n,s,r,a,o)};return c.owner[h.i]=h,h}update(t){let e=!this.eye||this.eye.distanceToSquared(t)>16;e&&(this.eye=t.clone());for(let n of this.groups.values())n.lodGeo&&n.split(this.eye.x,this.eye.y,this.eye.z,this.species[n.sp].height,e)}light(t){for(let e of this.groups.values())if(e.lodGeo){let n=t==="near";e.mesh.visible=t===!0&&e.n>0,e.meshN.visible=(!t||n)&&e.nn>0,e.meshF.visible=!t&&e.nf>0}}tris(){let t=0,e=0;for(let n of this.groups.values())t+=n.full.index.count/3*n.n,e+=(n.lodGeo?n.lodGeo.index.count/3:0)*n.n;return{full:t,lite:e}}remove(t){t&&t.i>=0&&(t.g.removeAt(t.i),t.i=-1)}count(){let t=0;for(let e of this.groups.values())t+=e.n;return t}*all(){for(let t of this.groups.values())for(let e=0;e<t.n;e++)yield[t,e]}};var su=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],Tv=`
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
}`,Av=`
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
}`;function Rv(){let i=[],t=n=>{i.push(...n[0],...n[1],...n[2],...n[0],...n[2],...n[3])};t([[-1,0,0],[1,0,0],[1,1,0],[-1,1,0]]),t([[-1,0,1],[1,0,1],[1,1,1],[-1,1,1]]),t([[0,0,2],[.2,0,2],[1,1,2],[.6,1,2]]);let e=new Ce;return e.setAttribute("aPart",new Ot(i,3)),e.setAttribute("position",new Ot(new Array(i.length).fill(0),3)),e}var js=class{constructor(t,e,n,s,r=2e4){this.kinds=t.flowers();let a=Rv(),o=new ze;o.setAttribute("aPart",a.attributes.aPart),o.setAttribute("position",a.attributes.position),this.cap=r,this.n=0,this.pos=new Float32Array(r*3),this.a=new Float32Array(r*4),this.p=new Float32Array(r*3),this.c=new Float32Array(r*3),this.show=new Float32Array(r).fill(1);let l=(c,h)=>{let u=new Fe(c,h);return u.setUsage(vi),u};o.setAttribute("iPos",l(this.pos,3)),o.setAttribute("iA",l(this.a,4)),o.setAttribute("iP",l(this.p,3)),o.setAttribute("iC",l(this.c,3)),o.setAttribute("iShow",l(this.show,1)),o.instanceCount=0,this.geo=o,this.mesh=new te(o,new se({uniforms:e,vertexShader:s+Tv,fragmentShader:s+Av,side:Se})),this.mesh.frustumCulled=!1,n.add(this.mesh)}kindsFor(t){return this.kinds.filter(e=>e.biome===t).map(e=>e.f)}add(t,e,n,s,r=Math.random){if(this.n>=this.cap)return-1;let a=this.kinds[t],o=this.n++,l=a.petal2!==a.petal&&r()<.5,c=.92+r()*.16;return this.pos.set([e,n,s],o*3),this.a.set([a.height*(.85+.3*r()),a.size*(.9+.2*r()),a.head,r()],o*4),this.p.set(su(l?a.petal2:a.petal).map(h=>h*c),o*3),this.c.set(su(a.centre),o*3),this.show[o]=1,this.geo.instanceCount=this.n,this.dirty(),o}patch(t,e,n,s,r,a,o=Math.random){let l=o()*6.2832,c=[];for(let h=0;h<r;h++){let u=s*Math.sqrt((h+.5)/r)*(.9+.2*o()),f=l+h*2.39996,d=e+Math.cos(f)*u,g=n+Math.sin(f)*u;c.push(this.add(t,d,a(d,g)-.01,g,o))}return c}dirty(){for(let t of["iPos","iA","iP","iC","iShow"])this.geo.attributes[t].needsUpdate=!0}};var Cv=`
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
}`,Pv=`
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
}`,ha=class{constructor(t,e,n,s=11e3){let r=[],a=[];for(let l=0;l<5;l++){let c=l*5;r.push(-1,0,l,1,0,l,-1,.5,l,1,.5,l,0,1,l),a.push(c,c+1,c+3,c,c+3,c+2,c+2,c+3,c+4)}let o=new ze;o.setAttribute("aB",new Ot(r,3)),o.setIndex(a),o.setAttribute("position",new Ot(new Array(r.length).fill(0),3)),this.cap=s,this.pos=new Float32Array(s*4),this.r=new Float32Array(s*2),o.setAttribute("iPos",new Fe(this.pos,4)),o.setAttribute("iR",new Fe(this.r,2)),o.instanceCount=0,this.geo=o,this.U=Object.assign({},t,{uFocus:{value:new D(1e6,0,1e6)},uRad:{value:13}}),this.mesh=new te(o,new se({uniforms:this.U,vertexShader:n+Cv,fragmentShader:n+Pv,side:Se})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.at=null}follow(t,e,n,s){let r=Math.max(6,Math.min(16,n*.6));if(n>45){this.mesh.visible=!1;return}if(this.mesh.visible=!0,this.at&&Math.hypot(this.at[0]-t,this.at[1]-e)<r*.25&&Math.abs(this.at[2]-r)<2)return;this.at=[t,e,r],this.U.uFocus.value.set(t,0,e),this.U.uRad.value=r;let a=0,o=r*2/Math.sqrt(this.cap*1.25);for(let l=e-r;l<e+r&&a<this.cap;l+=o)for(let c=t-r;c<t+r&&a<this.cap;c+=o){let h=Math.round(c/o),u=Math.round(l/o),f=Xl(h,u,1),d=Xl(h,u,2),g=Xl(h,u,3),v=(h+f-.5)*o,m=(u+d-.5)*o;if(Math.hypot(v-t,m-e)>r)continue;let p=s.at(v,m);if(!p||p.templ<0||p.sw<.25||p.sp<.3||p.soil>.25||p.soil<-.2)continue;let x=s.groundY(v,m);if(x>14.3)continue;let _=.05+.09*g*(.6+.4*(p.patch??.5))+(p.sw<.6?.05:0);this.pos.set([v,x-.01,m,_],a*4),this.r.set([f*6.28,d],a*2),a++}this.geo.instanceCount=a,this.geo.attributes.iPos.needsUpdate=!0,this.geo.attributes.iR.needsUpdate=!0}};function Xl(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function Yl(i,t,e,n,s,r){i.pos.push(t.x,t.y,t.z),i.nor.push(e.x,e.y,e.z),i.part.push(n),i.piv.push(...s),i.piv2.push(...r)}function tn(i,t,e,n,s=6,r=n){let a=t.map((l,c)=>{let h=t[Math.max(0,c-1)],u=t[Math.min(t.length-1,c+1)],f=new D(u[0]-h[0],u[1]-h[1],u[2]-h[2]).normalize(),d=Math.abs(f.y)>.9?new D(1,0,0):new D(0,1,0),g=new D().crossVectors(f,d).normalize(),v=new D().crossVectors(g,f).normalize();Math.abs(f.y)>.9&&(g.set(1,0,0),v.crossVectors(g,f).normalize()),g.x<0&&(g.negate(),v.negate());let m=[];for(let p=0;p<s;p++){let x=p/s*Math.PI*2+Math.PI/s,_=Math.cos(x),y=Math.sin(x),P=new D(l[0],l[1],l[2]).addScaledVector(g,_*l[3]).addScaledVector(v,y*l[4]),S=new D().addScaledVector(g,_/Math.max(.001,l[3])).addScaledVector(v,y/Math.max(.001,l[4])).normalize(),E=Math.hypot(u[0]-h[0],u[1]-h[1],u[2]-h[2])||1,A=Math.abs(_),b=Math.abs(y),M=((u[3]-h[3])*A+(u[4]-h[4])*b)/(A+b)/E;S.addScaledVector(f,-M).normalize(),m.push([P,S])}return{pts:m,c:new D(l[0],l[1],l[2]),t:f}}),o=(l,c,h)=>{for(let[u,f]of[l,c,h])Yl(i,u,f,e,n,r)};for(let l=0;l<a.length-1;l++)for(let c=0;c<s;c++){let h=a[l].pts,u=a[l+1].pts,f=(c+1)%s;o(h[c],u[c],u[f]),o(h[c],u[f],h[f])}for(let[l,c]of[[a[0],-1],[a[a.length-1],1]]){let h=l.t.clone().multiplyScalar(c);for(let u=0;u<s;u++){let f=l.pts[u],d=l.pts[(u+1)%s];c>0?o([l.c,h],f,d):o([l.c,h],d,f)}}}function ru(i,t,e,n){let s=t.map(a=>new D(...a)),r=new D().crossVectors(s[1].clone().sub(s[0]),s[2].clone().sub(s[0])).normalize();for(let a=1;a<s.length-1;a++)for(let o of[s[0],s[a],s[a+1]])Yl(i,o,r,e,n,n)}function fa(i,t,e,n,s,r,a,o,l,c=5,h=4){let u=new D(...t),f=new D(...e).normalize(),d=new D(...n).normalize(),g=new D().crossVectors(d,f).normalize(),v=[];for(let p=0;p<=c;p++){let x=p/c,_=r*Math.pow(Math.sin(Math.PI*(.22+.78*x)),.75),y=[];for(let P=0;P<=h;P++){let S=P/h*2-1,E=u.clone().addScaledVector(f,s*x).addScaledVector(d,S*_).addScaledVector(g,a*S*S*(_/r)*r),A=g.clone().addScaledVector(d,-2*a*S).normalize();y.push([E,A])}v.push(y)}let m=(p,x,_)=>{for(let[y,P]of[p,x,_])Yl(i,y,P,o,l,l)};for(let p=0;p<c;p++)for(let x=0;x<h;x++)m(v[p][x],v[p+1][x],v[p+1][x+1]),m(v[p][x],v[p+1][x+1],v[p][x+1])}function Kl(i){let t=new ze;return t.setAttribute("position",new Ot(i.pos,3)),t.setAttribute("normal",new Ot(i.nor,3)),t.setAttribute("aPart",new Ot(i.part,1)),t.setAttribute("aPiv",new Ot(i.piv,3)),t.setAttribute("aPiv2",new Ot(i.piv2,3)),t}var $l=()=>({pos:[],nor:[],part:[],piv:[],piv2:[]});function Iv(i,t,e){let n={};for(let[s,r]of e){let a=new Float32Array(t*r),o=new Fe(a,r);o.setUsage(vi),i.setAttribute(s,o),n[s]=a}return i.instanceCount=0,n}var Zl=`
mat3 rx(float a){ float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
mat3 ry(float a){ float c = cos(a), s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
mat3 rz(float a){ float c = cos(a), s = sin(a); return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0); }
`,ua=i=>`vec3(${i.map(t=>t.toFixed(3)).join(", ")})`,ql=[0,.86,.42],Gi=[0,1.27,.64];function Lv(){let i=$l();tn(i,[[0,.95,-.63,.025,.03],[0,.94,-.6,.085,.1],[0,.925,-.54,.135,.165],[0,.91,-.45,.158,.2],[0,.9,-.34,.16,.208],[0,.885,-.2,.148,.2],[0,.875,-.05,.158,.21],[0,.885,.1,.168,.225],[0,.91,.24,.158,.225],[0,.95,.35,.135,.2],[0,.99,.43,.105,.16],[0,1.02,.48,.07,.1],[0,1.03,.5,.02,.03]],0,[0,.88,0],16),tn(i,[[0,.93,.36,.1,.14],[0,1.02,.45,.085,.115],[0,1.12,.52,.068,.088],[0,1.21,.58,.058,.07],[0,1.28,.62,.054,.062]],1,ql,12),tn(i,[[0,1.3,.575,.03,.03],[0,1.325,.6,.058,.062],[0,1.335,.645,.066,.07],[0,1.322,.695,.062,.064],[0,1.298,.755,.048,.052],[0,1.276,.815,.037,.043],[0,1.262,.87,.031,.037],[0,1.255,.905,.027,.03],[0,1.252,.925,.012,.016]],2,Gi,12);for(let t of[1,-1])fa(i,[.04*t,1.37,.615],[.75*t,.5,-.3],[.2*t,-.2,1],.16,.048,.022,3,[.04*t,1.37,.615]);for(let t of[1,-1]){let e=.082*t,n=4+(t>0?0:1),s=6+(t>0?0:1),r=[e,.9,.3],a=[e,.44,.33];tn(i,[[e,.9,.29,.045,.08],[e*1.05,.8,.31,.055,.085],[e*1.1,.7,.335,.05,.065],[e,.6,.34,.038,.045],[e,.5,.335,.029,.034],[e,.42,.33,.027,.03]],n,r,10),tn(i,[[e,.47,.332,.029,.032],[e,.4,.33,.021,.026],[e,.26,.334,.016,.02],[e,.12,.338,.016,.019],[e,.075,.345,.021,.024],[e,.035,.36,.021,.026],[e,0,.375,.023,.03],[e,-.005,.38,.01,.012]],n+6,r,8,a);let o=.085*t,l=[o,.92,-.4],c=[o,.46,-.5];tn(i,[[o,.92,-.38,.05,.12],[o*1.12,.8,-.385,.068,.15],[o*1.12,.7,-.39,.06,.12],[o,.63,-.42,.05,.08],[o,.54,-.465,.034,.05],[o,.45,-.5,.028,.034]],s,l,10),tn(i,[[o,.49,-.505,.028,.036],[o,.42,-.49,.02,.027],[o,.26,-.455,.016,.02],[o,.12,-.425,.016,.019],[o,.075,-.415,.021,.024],[o,.035,-.4,.021,.026],[o,0,-.385,.023,.03],[o,-.005,-.38,.01,.012]],s+6,l,8,c)}tn(i,[[0,.98,-.585,.04,.03],[0,.95,-.64,.045,.028],[0,.89,-.69,.035,.02],[0,.84,-.7,.015,.01]],8,[0,.97,-.58],8);for(let t of[1,-1])tn(i,[[.035*t,1.385,.62,.014,.014],[.08*t,1.47,.58,.012,.012],[.13*t,1.58,.56,.01,.01],[.16*t,1.68,.6,.008,.008],[.15*t,1.77,.66,.005,.005]],9,Gi,6),tn(i,[[.07*t,1.45,.59,.009,.009],[.08*t,1.5,.68,.007,.007],[.07*t,1.52,.74,.003,.003]],9,Gi,5),tn(i,[[.13*t,1.58,.56,.008,.008],[.15*t,1.65,.65,.005,.005],[.14*t,1.68,.7,.003,.003]],9,Gi,5),tn(i,[[.155*t,1.67,.6,.007,.007],[.22*t,1.75,.58,.004,.004],[.25*t,1.79,.58,.002,.002]],9,Gi,5);return Kl(i)}var Dv=`
attribute float aPart; attribute vec3 aPiv; attribute vec3 aPiv2;
attribute vec4 iPos;    // x, y, z, yaw
attribute vec4 iPose;   // neck down 0..1, leg phase, stride (0 still .. 1 walk), lying 0..1
attribute vec4 iPose2;  // body pitch, head nod, tail, running 0..1
attribute vec4 iMisc;   // head turn, ear flick, scale, kind (0 doe, 1 fawn, 2 stag)
varying vec3 vL; varying vec3 vN; varying vec3 vW; varying float vD; varying float vPart; varying float vKind; varying vec3 vLN;
${Zl}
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
  if (headish) { mat3 R = ry(iMisc.x) * rx(neck * -0.38 + iPose2.y); p = ${ua(Gi)} + R * (p - ${ua(Gi)}); n = R * n; }
  if (headish || (part > 0.5 && part < 1.5)) { mat3 R = rx(neck * 1.95 - lie * 0.25); p = ${ua(ql)} + R * (p - ${ua(ql)}); n = R * n; }
  p.y -= lie * 0.64;
  p.y += run * abs(sin(ph)) * 0.09;
  mat3 B = ry(iPos.w) * rx(iPose2.x);
  p = B * (p * iMisc.z) + iPos.xyz; n = B * n;
  vN = n; vW = p;
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,Nv=`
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
}`;function Uv(){let i=$l();tn(i,[[0,0,-.13,.01,.008],[0,.005,-.07,.035,.03],[0,.01,.03,.04,.038],[0,.015,.09,.025,.025],[0,.01,.12,.008,.008]],0,[0,0,0],5),ru(i,[[0,0,-.13],[.05,0,-.19],[-.05,0,-.19]],0,[0,0,0]);for(let t of[1,-1])ru(i,[[.02*t,.015,.05],[.02*t,.015,-.05],[.2*t,.015,-.06],[.27*t,.015,0],[.14*t,.015,.05]],t>0?1:2,[.02*t,.015,0]);return Kl(i)}var Fv=`
attribute float aPart; attribute vec3 aPiv;
attribute vec4 iPos;    // x, y, z, yaw
attribute vec4 iFly;    // wing angle, bank, scale, shade
varying vec3 vN; varying vec3 vW; varying float vD; varying float vS; varying float vPart;
${Zl}
void main(){
  float part = floor(aPart + 0.5); vec3 p = position, n = normal; vPart = part; vS = iFly.w;
  if (part > 0.5) { mat3 R = rz((part < 1.5 ? 1.0 : -1.0) * iFly.x); p = aPiv + R * (p - aPiv); n = R * n; }
  mat3 B = ry(iPos.w) * rz(iFly.y);
  p = B * (p * iFly.z) + iPos.xyz; n = B * n;
  vN = n; vW = p; vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,zv=`
varying vec3 vN; varying vec3 vW; varying float vD; varying float vS; varying float vPart;
void main(){
  if (vW.y < uClipY) discard;
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 c = mix(vec3(0.16, 0.15, 0.15), vec3(0.30, 0.24, 0.20), vS);
  if (vPart < 0.5 && n.y < -0.2) c *= 1.6;
  vec3 col = shade(c, n, 1.0, 1.0);
  gl_FragColor = vec4(fogit(col, vD), 1.0);
}`;function kv(){let i=$l();tn(i,[[0,0,-.25,.006,.008],[0,0,-.22,.016,.022],[0,.002,-.17,.03,.034],[0,.004,-.1,.052,.048],[0,.006,-.02,.068,.058],[0,.006,.05,.072,.06],[0,.004,.11,.066,.054],[0,0,.16,.053,.044],[0,-.004,.2,.036,.032],[0,-.006,.23,.018,.02],[0,-.007,.245,.004,.006]],0,[0,0,0],12);for(let t of[1,-1])fa(i,[0,0,-.235],[.42*t,0,-1],[1,0,.42*t],.15,.05,.004,1,[0,0,-.235],5,3);for(let t of[1,-1])fa(i,[.05*t,-.022,.1],[t,-.25,-.55],[0,0,1],.1,.034,.006,2,[.05*t,-.022,.1],4,2);return fa(i,[0,.05,.08],[0,.18,-1],[0,1,0],.2,.026,0,3,[0,.05,0],5,2),Kl(i)}var Ov=`
attribute float aPart; attribute vec3 aPiv;
attribute vec4 iPos;    // x, y, z, yaw
attribute vec4 iSwim;   // wave phase, wave strength, scale, pattern seed
varying vec3 vL; varying vec3 vN; varying vec3 vW; varying float vD; varying vec2 vK; varying float vPart; varying vec3 vLN;
${Zl}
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
}`,Bv=`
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
}`,Mi=Math.PI*2,Vv=i=>{for(;i>Math.PI;)i-=Mi;for(;i<-Math.PI;)i+=Mi;return i},$n=(i,t,e)=>i+(t-i)*e,pa=[10,20,35,55,80,120],Jl=!1;function Qs(i){if(!Jl)return 0;let t=0;for(let e of pa)i>=e&&t++;return t}var da=class{constructor(t,e,n){this.sc=t,this.U=e,this.score=0,this.rand=Math.random;let s=(r,a,o,l,c)=>{let h=Iv(r,l,c),u=new te(r,new se({uniforms:e,vertexShader:n+a,fragmentShader:n+o,side:Se}));return u.frustumCulled=!1,t.scene.add(u),{geo:r,at:h,m:u}};this.D=s(Lv(),Dv,Nv,16,[["iPos",4],["iPose",4],["iPose2",4],["iMisc",4]]),this.B=s(Uv(),Fv,zv,40,[["iPos",4],["iFly",4]]),this.K=s(kv(),Ov,Bv,80,[["iPos",4],["iSwim",4]]),this.K.m.renderOrder=3,this.K.m.material.transparent=!0,this.deer=[],this.flocks=[],this.koi=[],this.birdWait=8,this.obst=null,this.obstAt=-1}setHabitat(t){this.score=t;let e=Qs(t);for(;this.deer.length>e;)this.deer.pop();this.deer.length<e&&this.sc.land&&this.addDeer(e-this.deer.length)}reset(){this.deer=[],this.flocks=[],this.obst=null,this.findPonds(),this.setHabitat(this.score)}obstacles(){let t=performance.now();if(this.obst&&t-this.obstAt<2500)return this.obst;let e=new Map,n=(s,r,a)=>{let o=Math.floor(s)+","+Math.floor(r),l=e.get(o);l||e.set(o,l=[]),l.push(s,r,a)};for(let[s,r]of this.sc.plants.all()){let a=this.sc.species[s.sp],o=s.scale[r];n(s.pos[r*3],s.pos[r*3+2],a.shrub?.25+.35*o:.22+.12*o*Math.min(3,a.height))}for(let s of this.sc.rocks)for(let r=0;r<s.n;r++)s.scale[r]>.3&&n(s.pos[r*3],s.pos[r*3+2],s.scale[r]*.85);return this.obst=e,this.obstAt=t,e}blocked(t,e,n=.35){let s=this.obstacles(),r=Math.floor(t),a=Math.floor(e);for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++){let c=s.get(r+l+","+(a+o));if(c){for(let h=0;h<c.length;h+=3)if(Math.hypot(c[h]-t,c[h+1]-e)<c[h+2]+n)return!0}}return!1}walkable(t,e){let n=this.sc.at(t,e);return!!n&&n.templ>=0&&n.dOut===0&&n.sw>.08&&this.sc.slope(t,e)<.7}free(t,e,n){return this.walkable(t,e)&&!this.blocked(t,e,n)}openSpot(t,e,n,s,r=40){let a=this.rand;for(let o=0;o<r;o++){let l=a()*Mi,c=n+(s-n)*Math.sqrt(a()),h=t+Math.cos(l)*c,u=e+Math.sin(l)*c;if(this.free(h,u,.5)&&this.sc.slope(h,u)<.45)return[h,u]}return null}addDeer(t){let e=this.sc.land.tiles,n=this.rand;for(let s=0;s<t;s++){let r=null;if(this.deer.length){let l=this.deer[Math.floor(n()*this.deer.length)];r=this.openSpot(l.x,l.z,1.5,5)}for(let l=0;!r&&l<30;l++){let c=e[Math.floor(n()*e.length)];r=this.openSpot(c.gx*32+16,c.gz*32+16,0,15,20)}if(!r)return;let a=this.deer.length,o=a===1?2:a===2||a===5?1:0;this.deer.push({x:r[0],z:r[1],yaw:n()*Mi,kind:o,scale:o===1?.62:o===2?1.08:.95+n()*.08,state:"graze",t:2+n()*6,neck:1,lie:0,ph:n()*Mi,stride:0,speed:0,head:0,headGoal:0,ear:0,earT:n()*3,nod:0,tail:0,run:0,pitch:0,tx:0,tz:0,stuck:0})}}decide(t,e){let n=this.rand(),s=this.herdCentre(t);if(t.state==="lie"){t.state="look",t.t=2+this.rand()*3;return}if(n<(e?.3:.07)&&t.state!=="walk"){t.state="lie",t.t=25+this.rand()*50;return}if(n<.45){t.state="graze",t.t=5+this.rand()*10;return}if(n<.65){t.state="look",t.t=2+this.rand()*4,t.headGoal=(this.rand()-.5)*1.6;return}let r=s?t.x*.4+s[0]*.6:t.x,a=s?t.z*.4+s[1]*.6:t.z,o=this.openSpot(r,a,2,9);o&&!this.nearEye(o[0],o[1],8)?(t.state="walk",t.tx=o[0],t.tz=o[1],t.t=30):(t.state="graze",t.t=4+this.rand()*6)}herdCentre(t){let e=0,n=0,s=0;for(let r of this.deer)r!==t&&(e+=r.x,n+=r.z,s++);return s?[e/s,n/s]:null}nearEye(t,e,n){if(this.tame)return!1;let s=this.sc.camera.position;return Math.hypot(s.x-t,s.z-e)<n&&s.y-this.sc.groundY(s.x,s.z)<8}step(t,e,n){let s=Math.atan2(t.tx-t.x,t.tz-t.z),r=.5+n*.25,a=null;for(let f of[0,.4,-.4,.8,-.8,1.2,-1.2,1.7,-1.7]){let d=s+f,g=t.x+Math.sin(d)*r,v=t.z+Math.cos(d)*r;if(this.free(g,v,.3*t.scale)){a=d;break}}if(a==null)return t.stuck+=e,t.speed=$n(t.speed,0,e*4),t.stuck<1.5;t.stuck=0;let o=Vv(a-t.yaw),l=n>2?4:2.2;t.yaw+=Math.max(-l*e,Math.min(l*e,o));let c=n*Math.max(.15,Math.cos(Math.min(1.5,Math.abs(o))));t.speed=$n(t.speed,c,e*3);let h=t.x+Math.sin(t.yaw)*t.speed*e,u=t.z+Math.cos(t.yaw)*t.speed*e;return this.free(h,u,.25*t.scale)?(t.x=h,t.z=u):t.speed=0,!0}updateDeer(t,e){let n=this.U.uNight.value>.6;for(let r of this.deer){if(r.state!=="run"&&r.lie<.5&&this.nearEye(r.x,r.z,5.5)){let u=this.sc.camera.position,f=Math.atan2(r.x-u.x,r.z-u.z),d=null;for(let g of[0,.5,-.5,1,-1,1.5,-1.5]){let v=r.x+Math.sin(f+g)*14,m=r.z+Math.cos(f+g)*14;if(this.walkable(v,m)){d=[v,m];break}}d&&(r.state="run",r.tx=d[0],r.tz=d[1],r.t=8)}else r.state==="lie"&&r.lie>.5&&this.nearEye(r.x,r.z,4)&&(r.state="look",r.t=1);r.t-=t;let a=0,o=0,l=0;r.state==="graze"?(a=1,Math.sin(e*.7+r.ph)>.92&&(o=.12)):r.state==="look"?(a=0,r.headGoal=Math.sin(e*.5+r.ph)*.8):r.state==="lie"?(l=1,a=.15,r.headGoal=Math.sin(e*.13+r.ph)*.9):r.state==="walk"?(o=.7,a=.05,Math.hypot(r.tx-r.x,r.tz-r.z)<.5&&(r.t=0)):r.state==="run"&&(o=4.2,a=0,Math.hypot(r.tx-r.x,r.tz-r.z)<1&&(r.t=0)),o>.3?this.step(r,t,o)||(r.t=0):o>0?(r.tx=r.x+Math.sin(r.yaw)*2,r.tz=r.z+Math.cos(r.yaw)*2,this.step(r,t,o)||(r.yaw+=t*.6)):r.speed=$n(r.speed,0,t*5),r.lie>.05&&l<.5&&(r.speed=0),r.t<=0&&(r.state==="run"?(r.state="look",r.t=3+this.rand()*3,r.headGoal=0):this.decide(r,n)),r.neck=$n(r.neck,a,t*2.2),r.lie=$n(r.lie,l,t*1.1),r.head=$n(r.head,r.state==="look"||r.state==="lie"?r.headGoal:0,t*2.5),r.run=$n(r.run,r.state==="run"?1:0,t*5),r.stride=Math.min(1,r.speed/.7),r.ph+=t*(r.run>.5?r.speed*2.6:r.speed*7.5),r.earT-=t,r.earT<0&&(r.earT=1+this.rand()*5,r.ear=1),r.ear=$n(r.ear,0,t*6),r.tail=.3*Math.max(0,Math.sin(e*9+r.ph))*(r.state==="graze"?1:0)+r.run*.9,r.nod=r.state==="graze"?.12*Math.sin(e*2.3+r.ph):0;let c=this.sc.groundY(r.x+Math.sin(r.yaw)*.4,r.z+Math.cos(r.yaw)*.4),h=this.sc.groundY(r.x-Math.sin(r.yaw)*.4,r.z-Math.cos(r.yaw)*.4);r.pitch=Math.atan2(h-c,.8)*.8+r.neck*.08+r.run*.05*Math.sin(r.ph*1)}let s=this.D.at;this.deer.forEach((r,a)=>{s.iPos.set([r.x,this.sc.groundY(r.x,r.z)-.02,r.z,r.yaw],a*4),s.iPose.set([r.neck,r.ph,r.stride,r.lie],a*4),s.iPose2.set([r.pitch,r.nod,r.tail,r.run],a*4),s.iMisc.set([r.head,r.ear,r.scale,r.kind],a*4)}),this.D.geo.instanceCount=this.deer.length;for(let r of["iPos","iPose","iPose2","iMisc"])this.D.geo.attributes[r].needsUpdate=!0}updateBirds(t,e,n){let s=this.U.uNight.value>.4,r=this.rand;if(this.birdWait-=t,this.birdWait<=0&&!s&&this.score>=3){let l=n>=6&&n<9||n>=16&&n<19,c=n>=11&&n<14,h=(l?35:c?80:60)*(this.score>=30?.6:1);this.birdWait=Math.max(12,h*(.2+1.6*r())),this.startFlock()}let a=0,o=this.B.at;for(let l of this.flocks){l.t+=t;let c=l.t*l.v,h=l.x0+l.dx*c-l.dz*Math.sin(l.t*l.bend)*4,u=l.z0+l.dz*c+l.dx*Math.sin(l.t*l.bend)*4,f=Math.atan2(l.dx,l.dz)+Math.cos(l.t*l.bend)*l.bend*.6,d=l.t%6>4.2;for(let g of l.b){if(a>=40)break;let v=Math.sin(l.t*.7+g.ph)*g.lag,m=g.ox*Math.cos(f)+(g.oz-v)*Math.sin(f),p=-g.ox*Math.sin(f)+(g.oz-v)*Math.cos(f);g.ph+=t*g.rate*(d?.15:1);let x=d?.12:Math.sin(g.ph)*.95;o.iPos.set([h+m,l.y+g.oy+Math.sin(l.t*1.3+g.ph)*.15,u+p,f],a*4),o.iFly.set([x,-Math.sin(l.t*l.bend)*l.bend*.5,l.scale,g.shade],a*4),a++}}this.flocks=this.flocks.filter(l=>l.t*l.v<l.len),this.B.geo.instanceCount=a,this.B.geo.attributes.iPos.needsUpdate=!0,this.B.geo.attributes.iFly.needsUpdate=!0}startFlock(){let t=this.rand,e=this.sc.cam,n=[20,8,18,20,16,8,5,3,2],s=t()*100,r=1;for(let x=0,_=0;x<9;x++)if(_+=n[x],s<_){r=x+1;break}this.score<10&&(r=Math.min(r,2));let a=-Math.sin(e.yaw),o=-Math.cos(e.yaw),l=6+30*t()*t(),c=e.tx+a*(l-e.dist*.5),h=e.tz+o*(l-e.dist*.5),u=t()<.5?1:-1,f=Math.atan2(o,a)+u*Math.PI/2+(t()-.5)*.8,d=Math.cos(f),g=Math.sin(f),v=70+e.dist,m=Math.max(this.sc.groundY(c,h),this.sc.surfaceY(c,h))+5+t()*9+e.dist*.15,p=[];for(let x=0;x<r;x++){let _=Math.ceil(x/2),y=x%2?1:-1;p.push({ox:_*.55*y+(t()-.5)*.2,oz:-_*.6+(t()-.5)*.2,oy:(t()-.5)*.4,ph:t()*Mi,rate:15+t()*6,lag:t()<.2?.6:.1,shade:t()})}this.flocks.push({x0:c-d*v/2,z0:h-g*v/2,dx:d,dz:g,y:m,v:6+t()*3,t:0,len:v,bend:(t()-.5)*.25,scale:.9+t()*.3,b:p})}callBirds(){this.birdWait=0}findPonds(){let t=this.sc.land;if(this.koi=[],!t)return;let e=Math.ceil(t.NX*.5),n=Math.ceil(t.NZ*.5),s=new Uint8Array(e*n),r=this.rand,a=(o,l)=>{let c=this.sc.at(o,l);return!c||c.templ<0||c.sw>=-.05?!1:this.sc.surfaceY(o,l)-this.sc.groundY(o,l)>.32};for(let o=0;o<n;o++)for(let l=0;l<e;l++){if(s[o*e+l])continue;let c=t.x0+l+.5,h=t.z0+o+.5;if(s[o*e+l]=1,!a(c,h))continue;let u=[[l,o]],f=[[l,o]];for(;f.length&&u.length<4e3;){let[g,v]=f.pop();for(let[m,p]of[[1,0],[-1,0],[0,1],[0,-1]]){let x=g+m,_=v+p;x<0||_<0||x>=e||_>=n||s[_*e+x]||(s[_*e+x]=1,a(t.x0+x+.5,t.z0+_+.5)&&(u.push([x,_]),f.push([x,_])))}}if(u.length<8)continue;let d=Math.min(9,Math.max(2,Math.round(u.length/14)));for(let g=0;g<d&&this.koi.length<80;g++){let[v,m]=u[Math.floor(r()*u.length)];this.koi.push({x:t.x0+v+.5,z:t.z0+m+.5,yaw:r()*Mi,turn:0,v:.25,vGoal:.3,ph:r()*Mi,seed:r(),scale:.9+r()*.55,dep:.09+r()*.1,rest:0})}}this.deep=a}updateKoi(t){let e=this.rand,n=this.K.at,s=this.sc;this.koi.forEach((r,a)=>{r.turn+=(e()-.5)*t*2,r.turn*=Math.pow(.4,t),e()<t*.08&&(r.vGoal=e()<.25?.04:.2+e()*.35);let o=.45*r.scale+.3;if(!this.deep(r.x+Math.sin(r.yaw)*o,r.z+Math.cos(r.yaw)*o)){let u=this.deep(r.x+Math.sin(r.yaw+.9)*o,r.z+Math.cos(r.yaw+.9)*o);r.turn=(u?1:-1)*1.6,r.v*=.9}r.yaw+=r.turn*t,r.v=$n(r.v,r.vGoal,t*.8);let l=r.x+Math.sin(r.yaw)*r.v*t,c=r.z+Math.cos(r.yaw)*r.v*t;this.deep(l,c)?(r.x=l,r.z=c):r.yaw+=2.5*t,r.ph+=t*(3+r.v*14);let h=Math.max(s.surfaceY(r.x,r.z)-r.dep,s.groundY(r.x,r.z)+.06);n.iPos.set([r.x,h,r.z,r.yaw],a*4),n.iSwim.set([r.ph,.4+r.v*1.6+Math.abs(r.turn)*.3,r.scale,r.seed],a*4)}),this.K.geo.instanceCount=this.koi.length,this.K.geo.attributes.iPos.needsUpdate=!0,this.K.geo.attributes.iSwim.needsUpdate=!0}update(t,e,n){this.sc.land&&(this.updateDeer(t,e),this.updateBirds(t,e,n),this.updateKoi(t))}count(){return{deer:this.deer.length,birds:this.flocks.reduce((t,e)=>t+e.b.length,0),koi:this.koi.length}}};var Ss=.5;function Es(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function Hv(i,t,e){let n={};for(let[s,r]of e){let a=new Float32Array(t*r);i.setAttribute(s,new Fe(a,r)),n[s]=a}return i.instanceCount=0,n}function Gv(){let i=[],t=[],e=[0,.4,.7,.72,.9,.92,1];for(let s=0;s<7;s++){let r=i.length/3;for(let a of e)i.push(-1,a,s,1,a,s);for(let a=0;a<e.length-1;a++){let o=r+a*2;t.push(o,o+1,o+3,o,o+3,o+2)}}let n=new ze;return n.setAttribute("position",new Ot(i,3)),n.setIndex(t),n}var Wv=`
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
}`,Xv=`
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
}`;function qv(){let i=[0,0,0,0,0],t=16,e=[];for(let a=0;a<=t;a++){let o=.32+a/t*(Math.PI*2-.64);i.push(Math.cos(o),0,Math.sin(o),1,o)}for(let a=1;a<=t;a++)e.push(0,a+1,a);let n=new ze,s=[],r=[];for(let a=0;a<i.length;a+=5)s.push(i[a],i[a+1],i[a+2]),r.push(i[a+3],i[a+4]);return n.setAttribute("position",new Ot(s,3)),n.setAttribute("aR",new Ot(r,2)),n.setIndex(e),n}var Yv=`
attribute vec2 aR; attribute vec4 iPos; attribute vec4 iP;   // x, y, z, turn; radius, seed, flower, tint
varying vec2 vL; varying float vRim; varying vec3 vW; varying float vD; varying vec2 vS;
void main(){
  float c = cos(iPos.w), s = sin(iPos.w);
  vec2 q = position.xz * iP.x;
  float bob = sin(uTime * 0.9 + iP.y * 30.0) * 0.006;
  vec3 p = vec3(iPos.x + c * q.x - s * q.y, iPos.y + bob + position.y + aR.x * 0.004, iPos.z + s * q.x + c * q.y);
  vL = position.xz; vRim = aR.x; vS = iP.yw; vW = p;
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,Kv=`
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
}`;function $v(){let i=[],t=[],e=[],n=(a,o,l,c)=>(i.push(a,o,l),t.push(c),i.length/3-1);for(let a=0;a<16;a++){let o=a>=8,l=a%8/8*Math.PI*2+(o?.39:0),c=o?.07:.095,h=o?.075:.05,u=o?.022:.028,f=Math.cos(l),d=Math.sin(l),g=n(-d*u*.4,.005,f*u*.4,0),v=n(d*u*.4,.005,-f*u*.4,0),m=n(f*c*.6-d*u,h*.55,d*c*.6+f*u,.6),p=n(f*c*.6+d*u,h*.55,d*c*.6-f*u,.6),x=n(f*c,h,d*c,1);e.push(g,v,p,g,p,m,m,p,x)}let s=n(0,.03,0,2);for(let a=0;a<6;a++){let o=a/6*Math.PI*2,l=(a+1)/6*Math.PI*2;e.push(s,n(Math.cos(l)*.02,.025,Math.sin(l)*.02,2),n(Math.cos(o)*.02,.025,Math.sin(o)*.02,2))}let r=new ze;return r.setAttribute("position",new Ot(i,3)),r.setAttribute("aT",new Ot(t,1)),r.setIndex(e),r}var Zv=`
attribute float aT; attribute vec4 iPos; attribute vec4 iP;   // x, y, z, turn; size, seed, pink, -
varying float vT; varying float vPink; varying vec3 vW; varying float vD; varying vec3 vN;
void main(){
  float c = cos(iPos.w), s = sin(iPos.w);
  vec3 q = position * iP.x;
  float bob = sin(uTime * 0.9 + iP.y * 30.0) * 0.006;
  vec3 p = vec3(iPos.x + c * q.x - s * q.z, iPos.y + bob + q.y, iPos.z + s * q.x + c * q.z);
  vT = aT; vPink = iP.z; vW = p; vN = normalize(vec3(c * position.x - s * position.z, 0.6, s * position.x + c * position.z));
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,Jv=`
varying float vT; varying float vPink; varying vec3 vW; varying float vD; varying vec3 vN;
void main(){
  if (vW.y < uClipY || uDepthPass > 0.5) discard;
  vec3 tip = vPink > 0.5 ? vec3(0.96, 0.62, 0.74) : vec3(0.98, 0.97, 0.92), base = vPink > 0.5 ? vec3(0.92, 0.82, 0.86) : vec3(0.9, 0.92, 0.78);
  vec3 c = vT > 1.5 ? vec3(1.0, 0.82, 0.25) : mix(base, tip, vT);
  vec3 col = shade(c, normalize(vN), 1.0, shadowAt(vW, vec3(0.0, 1.0, 0.0))) + c * lampAt(vW, vec3(0.0, 1.0, 0.0), gl_FragCoord.xy);
  gl_FragColor = vec4(fogit(col, vD), 0.0);
}`;function jv(){let i=[],t=[];for(let n=0;n<4;n++){let s=i.length/3;for(let r=0;r<=5;r++)i.push(-1,r/5,n,1,r/5,n);for(let r=0;r<5;r++){let a=s+r*2;t.push(a,a+1,a+3,a,a+3,a+2)}}let e=new ze;return e.setAttribute("position",new Ot(i,3)),e.setIndex(t),e}var Qv=`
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
}`,tx=`
varying float vT; varying float vB; varying vec3 vW; varying float vD;
void main(){
  if (vW.y < uClipY || uDepthPass > 0.5) discard;
  vec3 c = mix(vec3(0.10, 0.24, 0.14), mix(vec3(0.24, 0.42, 0.18), vec3(0.36, 0.40, 0.16), vB), vT);
  vec3 col = shade(c, vec3(0.0, 1.0, 0.0), 0.6 + 0.4 * vT, 1.0);
  gl_FragColor = vec4(fogit(col, vD), 1.0);
}`,ma=class{constructor(t,e,n){this.sc=t;let s=(a,o,l,c,h,u={})=>{let f=Hv(a,c,h),d=new te(a,new se(Object.assign({uniforms:e,vertexShader:n+o,fragmentShader:n+l,side:Se},u)));return d.frustumCulled=!1,t.scene.add(d),{geo:a,at:f,m:d,cap:c}},r=[["iPos",4],["iP",4]];this.reeds=s(Gv(),Wv,Xv,9e3,r),this.pads=s(qv(),Yv,Kv,6e3,r),this.flow=s($v(),Zv,Jv,800,r),this.weed=s(jv(),Qv,tx,6e3,r)}bodies(){let t=this.sc.land,e=t.NX,n=t.NZ,s=new Uint8Array(e*n),r=[],a=o=>t.S[o*5+2];for(let o=0;o<e*n;o++){if(s[o]||a(o)>=-.02||t.templ[o]<0)continue;let l=[o],c=[];s[o]=1;let h=0;for(;l.length;){let u=l.pop();c.push(u),a(u)<-.6&&h++;for(let f of[1,-1,e,-e]){let d=u+f;d<0||d>=e*n||s[d]||a(d)>=-.02||(s[d]=1,l.push(d))}}h>=10&&r.push(c)}return r}build(){let t=this.sc.land,e=t.NX,n=this;for(let r of[this.reeds,this.pads,this.flow,this.weed])r.n=0;if(!t)return;let s=(r,a,o)=>{r.n>=r.cap||(r.at.iPos.set(a,r.n*4),r.at.iP.set(o,r.n*4),r.n++)};for(let r of this.bodies())for(let a of r){let o=a%e,l=(a-o)/e,c=t.S[a*5+2],h=t.x0+o*Ss,u=t.z0+l*Ss,f=Es(o,l,1),d=Es(o,l,2),g=Es(o,l,3),v=Es(o,l,4),m=t.surf[a],p=t.H[a],x=m-p,_=Math.abs(t.surf[Math.min(a+1,e*t.NZ-1)]-m)+Math.abs(t.surf[Math.min(a+e,e*t.NZ-1)]-m)<.02,y=Es(o>>4,l>>4,9),P=Es(o>>3,l>>3,7);if(c>-.6&&c<-.04&&f<.22+.55*y*y){let S=(d-.5)*Ss,E=(g-.5)*Ss;s(this.reeds,[h+S,this.sc.groundY(h+S,u+E)-.05,u+E,v*6.28],[Math.max(.6,x+.55)*(.8+.5*d),g,v<.35?1:0,0])}else if(_&&c<-.7&&P>.45&&f<.55*(P-.45)/.55+.08){let S=.12+.12*d,E=(g-.5)*.3,A=(v-.5)*.3;s(this.pads,[h+E,m+.012,u+A,f*40],[S,g,0,v]),d>.82&&s(this.flow,[h+E,m+.016,u+A,g*6.28],[.8+S*1.6,v,f>.5?1:0,0])}else c<-.45&&x>.35&&f>.94-.08*y&&s(this.weed,[h+(d-.5)*Ss,p-.03,u+(g-.5)*Ss,v*6.28],[Math.min(.85,x-.15)*(.6+.4*d),g,0,0])}for(let r of[this.reeds,this.pads,this.flow,this.weed])r.geo.instanceCount=r.n,r.geo.attributes.iPos.needsUpdate=!0,r.geo.attributes.iP.needsUpdate=!0}count(){return{reeds:this.reeds.n,pads:this.pads.n,flowers:this.flow.n,weed:this.weed.n}}meshes(){return[this.reeds.m,this.pads.m,this.flow.m,this.weed.m]}};var au=/cherry|plum|peach|sakura|almond|apple|magnolia|blossom|crab|pear|wisteria|redbud|dogwood|jacaranda/i,ou=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],ex=`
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
}`,nx=`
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
}`,ga=class{constructor(t,e,n,s=1200){this.sc=t,this.cap=s;let r=new ze;r.setAttribute("aC",new Ot([-1,-1,1,-1,1,1,-1,1],2)),r.setAttribute("position",new Ot(new Array(12).fill(0),3)),r.setIndex([0,1,2,0,2,3]),this.A=new Float32Array(s*4),this.B=new Float32Array(s*4),this.C=new Float32Array(s*3),r.setAttribute("iA",new Fe(this.A,4)),r.setAttribute("iB",new Fe(this.B,4)),r.setAttribute("iCol",new Fe(this.C,3)),r.instanceCount=0,this.geo=r,this.mesh=new te(r,new se({uniforms:e,vertexShader:n+ex,fragmentShader:n+nx,side:Se})),this.mesh.frustumCulled=!1,t.scene.add(this.mesh),this.at=null,this.night=-1}follow(t,e,n,s){let r=this.sc;if(!r.land)return;let a=Math.max(8,Math.min(30,n*.8)),o=s?1:0;if(this.at&&Math.hypot(this.at[0]-t,this.at[1]-e)<a*.3&&Math.abs(this.at[2]-a)<4&&this.night===o)return;this.at=[t,e,a],this.night=o;let l=Math.random,c=[];for(let[f,d]of r.plants.all()){let g=f.pos[d*3],v=f.pos[d*3+2];if(Math.hypot(g-t,v-e)>a)continue;let m=r.species[f.sp];m.shrub&&!au.test(m.name||"")||c.push([g,f.pos[d*3+1],v,m.height*f.scale[d],m])}let h=0,u=(f,d,g)=>{h>=this.cap||(this.A.set(f,h*4),this.B.set(d,h*4),this.C.set(g,h*3),h++)};for(let[f,d,g,v,m]of c){let p=au.test(m.name||""),x=p?Math.min(26,6+v*4):l()<.45?1+v*.5:0;for(let _=0;_<x;_++){let y=l()*6.28,P=Math.sqrt(l())*Math.max(.6,v*.35),S=d+v*(.45+.4*l()),E=p&&m.ramp[1]?ou(m.ramp[1][1]):ou(m.ramp[0][l()<.5?0:1]);!p&&l()<.3&&(E[0]=Math.min(1,E[0]+.35),E[1]=Math.min(1,E[1]+.1),E[2]*=.6),u([f+Math.cos(y)*P,S,g+Math.sin(y)*P,S-d+.1],[l(),p?7+l()*5:9+l()*7,p?1:0,p?.016+l()*.008:.024+l()*.012],E)}}for(let f=0;f<(s?90:70)&&h<this.cap;f++){let d=l()*6.28,g=Math.sqrt(l())*a,v=t+Math.cos(d)*g,m=e+Math.sin(d)*g,p=r.at(v,m);if(!p||p.templ<0||p.sw<-.3)continue;let x=r.groundY(v,m)+(s?.3+l()*1.2:.6+l()*2);u([v,x,m,0],[l(),1,s?3:2,s?.03:.008],s?[.75,1,.35]:[.95,.9,.7])}this.geo.instanceCount=h;for(let f of["iA","iB","iCol"])this.geo.attributes[f].needsUpdate=!0}};var Ql=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function lu(i){return tr(i)}function tr(i){let t=i>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function ix(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}var cu=new D(-.55,.62,-.45).normalize(),hn=`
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
`,In=2048,Ae=.5,Ts=16;function sx(i){let t=i.tiles(),e=1e9,n=1e9,s=-1e9,r=-1e9;for(let S of t)e=Math.min(e,S.gx),n=Math.min(n,S.gz),s=Math.max(s,S.gx),r=Math.max(r,S.gz);let a=e*32-Ts,o=n*32-Ts,l=Math.round(((s-e+1)*32+2*Ts)/Ae)+1,c=Math.round(((r-n+1)*32+2*Ts)/Ae)+1,h=i.sample(a,o,l,c,Ae),u=l*c,f=new Float32Array(u),d=new Float32Array(u),g=new Int8Array(u),v=new Float32Array(u),m=new Map(t.map(S=>[S.i,S.templ]));for(let S=0;S<c;S++)for(let E=0;E<l;E++){let A=S*l+E,b=i.tileAt(a+E*Ae,o+S*Ae);g[A]=b>=0?m.get(b):-1}let p=new Int32Array(u);for(let S=0;S<u;S++)v[S]=g[S]>=0?0:1e9,p[S]=S;let x=Ae,_=Ae*1.414,y=(S,E,A)=>{v[E]+A<v[S]&&(v[S]=v[E]+A,p[S]=p[E])};for(let S=0;S<c;S++)for(let E=0;E<l;E++){let A=S*l+E;E>0&&y(A,A-1,x),S>0&&(y(A,A-l,x),E>0&&y(A,A-l-1,_),E<l-1&&y(A,A-l+1,_))}for(let S=c-1;S>=0;S--)for(let E=l-1;E>=0;E--){let A=S*l+E;E<l-1&&y(A,A+1,x),S<c-1&&(y(A,A+l,x),E<l-1&&y(A,A+l+1,_),E>0&&y(A,A+l-1,_))}let P=1e9;for(let S=0;S<u;S++)g[S]>=0&&(P=Math.min(P,h[S*5]));for(let S=0;S<u;S++){let E=h[S*5],A=h[S*5+2];if(g[S]<0){let M=p[S],C=Ql(0,Ts*.8,v[S]),I=S%l,z=S/l|0,k=Math.sin(I*.9)*Math.sin(z*.7)+.5*Math.sin(I*2.3+z*1.7);E=Math.max(h[M*5],P)*(1-C)+(P-7)*C+k*.5*C*(1-C)*4,A=Math.max(1,h[M*5+2]),h[S*5]=E,h[S*5+2]=A,h[S*5+1]=h[M*5+1],h[S*5+3]=Math.max(1,h[M*5+3]),h[S*5+4]=Math.max(h[M*5+4],C*.8)}d[S]=E;let b=E;A<0?b-=Math.min(2.4,.12+.62*-A):A<.3&&(b-=.08*(1-A/.3)),f[S]=b}return{tiles:t,x0:a,z0:o,NX:l,NZ:c,S:h,H:f,surf:d,templ:g,dOut:v,minTileH:P}}function rx(i,t,e,n){let{NX:s,NZ:r}=i,a=t[n*s+Math.max(0,e-1)],o=t[n*s+Math.min(s-1,e+1)],l=t[Math.max(0,n-1)*s+e],c=t[Math.min(r-1,n+1)*s+e];return new D(a-o,4*Ae,l-c).normalize()}function ax(i,t){let{NX:e,NZ:n,x0:s,z0:r,S:a,H:o,templ:l,dOut:c}=i,h=e*n,u=new Float32Array(h*3),f=new Float32Array(h*3),d=new Float32Array(h*4),g=new Float32Array(h*3);for(let x=0;x<n;x++)for(let _=0;_<e;_++){let y=x*e+_;u.set([s+_*Ae,o[y],r+x*Ae],y*3);let P=rx(i,o,_,x);f.set([P.x,P.y,P.z],y*3),d.set([a[y*5+1],a[y*5+2],a[y*5+3],a[y*5+4]],y*4),g.set([l[y],c[y],a[y*5]],y*3)}let v=[];for(let x=0;x<n-1;x++)for(let _=0;_<e-1;_++){let y=x*e+_;Math.min(c[y],c[y+1],c[y+e],c[y+e+1])>Ts-.5||v.push(y,y+e,y+1,y+1,y+e,y+e+1)}let m=new Ce;m.setAttribute("position",new Me(u,3)),m.setAttribute("normal",new Me(f,3)),m.setAttribute("aGround",new Me(d,4)),m.setAttribute("aExt",new Me(g,3)),m.setIndex(v);let p=new se({uniforms:t,vertexShader:`
      attribute vec4 aGround; attribute vec3 aExt;
      varying vec4 vG; varying vec3 vE; varying vec3 vN; varying vec3 vW; varying float vD;
      void main(){ vG = aGround; vE = aExt; vN = normal; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
        vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:hn+`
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
      }`});return new te(m,p)}function ox(i,t){let{NX:e,NZ:n,x0:s,z0:r,S:a,H:o,surf:l}=i,c=e*n,h=new Float32Array(c*3),u=new Float32Array(c*4);for(let m=0;m<n;m++)for(let p=0;p<e;p++){let x=m*e+p,_=a[x*5+2],y=_<0?l[x]:l[x]-.06,P=z=>a[z*5+2]<.02?l[z]:l[x],S=P(m*e+Math.max(0,p-1)),E=P(m*e+Math.min(e-1,p+1)),A=P(Math.max(0,m-1)*e+p),b=P(Math.min(n-1,m+1)*e+p),M=S-E,C=A-b,I=Math.hypot(M,C);h.set([s+p*Ae,y,r+m*Ae],x*3),u.set([Math.max(0,l[x]-o[x]),_,I>.001?M/I*Math.min(1,I*3):0,I>.001?C/I*Math.min(1,I*3):0],x*4)}let f=[];for(let m=0;m<n-1;m++)for(let p=0;p<e-1;p++){let x=m*e+p;Math.min(a[x*5+2],a[(x+1)*5+2],a[(x+e)*5+2],a[(x+e+1)*5+2])>=0||f.push(x,x+e,x+1,x+1,x+e,x+e+1)}let d=new Ce;d.setAttribute("position",new Me(h,3)),d.setAttribute("aW",new Me(u,4)),d.setIndex(f);let g=new se({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 aW; uniform mat4 uReflMat;
      varying vec4 vA; varying vec3 vW; varying float vD; varying vec4 vR;
      void main(){ vA = aW; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vR = uReflMat * w;
        vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:hn+`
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
      }`}),v=new te(d,g);return v.renderOrder=2,v}function lx(i,t){let e=new ki(4e3,4e3,1,1);e.rotateX(-Math.PI/2);let n=new se({uniforms:t,transparent:!1,vertexShader:"varying vec3 vW; varying float vD; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }",fragmentShader:hn+`varying vec3 vW; varying float vD;
      void main(){
        if (vW.y < uClipY) discard;
        vec2 p = vW.xz * 0.04 + vec2(uTime * 0.01, uTime * 0.004);
        float c = vnoise(p) * 0.6 + vnoise(p * 2.7) * 0.3 + vnoise(p * 6.1) * 0.1;
        vec3 col = mix(uFogCol * 0.86, uFogCol * 1.06, smoothstep(0.35, 0.75, c));
        col = mix(col, uSunCol * 0.5 + uFogCol * 0.6, smoothstep(0.7, 0.9, c) * 0.4);
        gl_FragColor = vec4(fogit(col, vD * 0.6), 1.0);
      }`}),s=new te(e,n);return s.position.set(i.x0+i.NX*Ae/2,i.minTileH-1.4,i.z0+i.NZ*Ae/2),s.renderOrder=0,s}function cx(i){let t=new Ks(900,32,16),e=new se({uniforms:i,side:Xe,depthWrite:!1,vertexShader:"varying vec3 vP; void main(){ vP = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`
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
        gl_FragColor = vec4(c, 1.0); }`}),n=new te(t,e);return n.frustumCulled=!1,n.renderOrder=-1,n}var va=38*Math.PI/180,ya=new D(0,Math.sin(va),Math.cos(va)),hu=new D(0,.27,0).addScaledVector(ya,.05),As=hu.clone().addScaledVector(ya,.115);function hx(i){let t=new ci,e=new Vt(.13,.14,.15),n=new Vt(.46,.45,.42),s=new Vt(1,.86,.62),r=(v,m,p)=>new le().makeTranslation(v,m,p).multiply(new le().makeRotationX(Math.PI/2-va)),a=hu,o=As,c=[[new mi(.018,.012,.3,6),e,jl(0,.1,0),0],[new Ks(.035,8,6),n,jl(0,.255,0),0],[new mi(.068,.058,.22,16),e,r(a.x,a.y,a.z),0],[new mi(.074,.074,.025,16),n,r(o.x,o.y,o.z).multiply(jl(0,-.012,0)),0],[new mi(.058,.058,.006,16),s,r(o.x,o.y,o.z),1]].map(([v,m,p,x])=>{let _=v.toNonIndexed();_.applyMatrix4(p),_.computeVertexNormals();let y=_.attributes.position.count,P=new Float32Array(y*3),S=new Float32Array(y);for(let E=0;E<y;E++)P.set([m.r,m.g,m.b],E*3),S[E]=x;return _.setAttribute("color",new Me(P,3)),_.setAttribute("glow",new Me(S,1)),_}),h=ux(c),u=new te(h,new se({uniforms:i,vertexShader:`attribute vec3 color; attribute float glow; varying vec3 vC; varying vec3 vN; varying float vG; varying vec3 vW; varying float vD;
      void main(){ vC = color; vG = glow; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:hn+`uniform float uLampOn; varying vec3 vC; varying vec3 vN; varying float vG; varying vec3 vW; varying float vD;
      void main(){ if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
        vec3 N = normalize(vN), c = shade(vC, N, 1.0, 1.0);
        c += vC * 0.6 * uLampCol * max(N.z, 0.0) * 0.3;                    // the lamp's own spill on its pole
        if (vG > 0.5) c = mix(vC * 0.35, vec3(1.0, 0.95, 0.82), uLampOn);   // the glowing face
        gl_FragColor = vec4(fogit(c, vD), 1.0); }`}));t.add(u);let f=new te(new ki(1.6,1.6),new se({uniforms:i,transparent:!0,depthWrite:!1,blending:Ws,vertexShader:"varying vec2 vU; void main(){ vU = uv * 2.0 - 1.0; vec4 c = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); c.xy += position.xy; gl_Position = projectionMatrix * c; }",fragmentShader:`uniform vec3 uLampCol; uniform float uDepthPass; uniform float uSoft; varying vec2 vU;
      float bayer(vec2 p){ vec2 q = mod(floor(p), 4.0); int i = int(q.x) + int(q.y) * 4; int m[16] = int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5); return (float(m[i]) + 0.5) / 16.0; }
      void main(){ if (uDepthPass > 0.5) discard; float r = length(vU); float a = pow(max(0.0, 1.0 - r), 2.2) * 0.55;
        if (uSoft < 0.5) a = floor(a * 5.0 + bayer(gl_FragCoord.xy)) / 5.0;
        gl_FragColor = vec4(uLampCol * a * 0.6, 1.0); }`}));f.position.copy(As).addScaledVector(ya,.03),f.scale.setScalar(.45),f.renderOrder=5,t.add(f);let d=new mi(.55,.05,1.6,24,1,!0);d.translate(0,.8,0),d.applyMatrix4(new le().makeTranslation(As.x,As.y,As.z).multiply(new le().makeRotationX(Math.PI/2-va)));let g=new te(d,new se({uniforms:i,transparent:!0,depthWrite:!1,blending:Ws,side:Se,vertexShader:"varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vN = normalize(normalMatrix * normal); vec4 v = modelViewMatrix * vec4(position, 1.0); vV = normalize(-v.xyz); gl_Position = projectionMatrix * v; }",fragmentShader:`uniform vec3 uLampCol; uniform float uDepthPass; varying float vY; varying vec3 vN; varying vec3 vV;
      void main(){ if (uDepthPass > 0.5) discard; float rim = pow(abs(dot(normalize(vN), vV)), 2.0);
        float a = rim * pow(1.0 - vY, 1.3) * 0.11; gl_FragColor = vec4(uLampCol * a, 1.0); }`}));return g.renderOrder=4,t.add(g),t.visible=!1,t}function ux(i){let t=i.reduce((n,s)=>n+s.attributes.position.count,0),e=new Ce;for(let n of Object.keys(i[0].attributes)){let s=i[0].attributes[n].itemSize,r=new Float32Array(t*s),a=0;for(let o of i)r.set(o.attributes[n].array,a),a+=o.attributes[n].array.length;e.setAttribute(n,new Me(r,s))}return e}function fx(i,t,e,n,s,r){let a=i.index?i.toNonIndexed():i;s&&a.applyMatrix4(s),a.computeVertexNormals();let o=a.attributes.position.count,l=new Float32Array(o*3),c=new Float32Array(o);for(let h=0;h<o;h++){let u=r?r(a,h):t;l.set([u.r,u.g,u.b],h*3);let f=a.attributes.position.getY(h);c[h]=n==null?0:Math.max(0,(f-e)/(n-e))}return a.setAttribute("color",new Me(l,3)),a.setAttribute("sway",new Me(c,1)),a}var jl=(i,t,e,n=1,s=1,r=1)=>new le().compose(new D(i,t,e),new Cn,new D(n,s,r)),gy=new Vt(.36,.26,.19);function dx(i,t){let e=new Qr(1,2),n=tr(i),s=e.attributes.position,r=.85+n()*.5,a=.8+n()*.45,o=.5+n()*.3,l=.35+n()*.3,c=.2+n()*.35,h=[n()*9,n()*9,n()*9],u=new D,f=(x,_,y)=>Math.sin(x*2.1+h[0])*Math.sin(_*2.3+h[1])*Math.sin(y*1.9+h[2])*.6+Math.sin(x*4.7+h[1])*Math.sin(y*5.1+h[2])*.25;for(let x=0;x<s.count;x++){u.fromBufferAttribute(s,x);let _=1+.22*f(u.x,u.y,u.z),y=u.x*_*r,P=u.y*_*o,S=u.z*_*a;P>c*o+.2&&(P=c*o+.2+(P-c*o-.2)*l),P<-.1&&(P=-.1+(P+.1)*.25),s.setXYZ(x,y,P,S)}let d=.48+n()*.1,g=n()*.04,v=new Vt(.4,.52,.25),m=new Vt(.7,.69,.55);return fx(e,null,0,null,null,(x,_)=>{let y=x.attributes.position,P=Math.floor(_/3)*3,S=P/3,E=new D().fromBufferAttribute(y,P),A=new D().fromBufferAttribute(y,P+1),b=new D().fromBufferAttribute(y,P+2),M=A.clone().sub(E).cross(b.clone().sub(E)).normalize(),C=(E.y+A.y+b.y)/3,I=ix(S,i,3),z=d*(.93+I*.12)+.08*Math.max(0,M.y)-.06*Math.max(0,-C*4),k=new Vt(z+g,z+g*.6,z-.01);return t&&M.y>.5&&I<.75?k.lerp(v,.55+.35*M.y):M.y>.2&&I>.88&&k.lerp(m,.6),k})}var px=`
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
}`,mx=`
varying vec3 vC; varying vec3 vN; varying float vD; varying float vFade; varying float vAo; varying vec3 vW;
void main(){
  if (vW.y < uClipY) discard;
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  if (vFade < 0.999 && bayer(gl_FragCoord.xy) > vFade) discard;   // see-through by pixel dither
  vec3 N = normalize(vN);
  vec3 c = shade(vC, N, vAo, shadowAt(vW, N)) + vC * lampAt(vW, N, gl_FragCoord.xy);
  gl_FragColor = vec4(fogit(c, vD), 1.0);
}`,tc=class{constructor(t,e,n){let s=new ze;for(let a of["position","normal","color","sway"])s.setAttribute(a,t.attributes[a]);this.cap=n,this.pos=new Float32Array(n*3),this.scale=new Float32Array(n),this.rot=new Float32Array(n),this.tint=new Float32Array(n*3),this.fade=new Float32Array(n).fill(1);let r=(a,o)=>{let l=new Fe(a,o);return l.setUsage(vi),l};s.setAttribute("iPos",r(this.pos,3)),s.setAttribute("iScale",r(this.scale,1)),s.setAttribute("iRot",r(this.rot,1)),s.setAttribute("iTint",r(this.tint,3)),s.setAttribute("iFade",r(this.fade,1)),s.instanceCount=0,this.geo=s,this.n=0,this.mesh=new te(s,new se({uniforms:e,vertexShader:hn+px,fragmentShader:hn+mx})),this.mesh.frustumCulled=!1}add(t,e,n,s,r,a){if(this.n>=this.cap)return-1;let o=this.n++;return this.pos.set([t,e,n],o*3),this.scale[o]=s,this.rot[o]=r,this.tint.set(a,o*3),this.fade[o]=1,this.geo.instanceCount=this.n,this.dirty(),o}dirty(){for(let t of["iPos","iScale","iRot","iTint","iFade"])this.geo.attributes[t].needsUpdate=!0}},xa=class{constructor(t,e){this.canvas=t,this.core=e,this.renderer=new Jr({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=gi,this.scene=new pi,this.camera=new Be(42,1,.1,2e3),this.reflCam=new Be(42,1,.1,2e3),this.reflRT=new Oe(64,64,{minFilter:We,magFilter:We}),this.post=new sa,this.style={post:!1},this.U={uTime:{value:0},uSun:{value:cu.clone()},uSunCol:{value:new Vt(1,.95,.85).multiplyScalar(.72)},uAmb:{value:new Vt(.5,.56,.66)},uFogCol:{value:new Vt(.8,.88,.95)},uFog:{value:.0038},uWind:{value:new ie(.8,.6)},uClipY:{value:-1e9},uSoft:{value:0},uSkyTop:{value:new Vt(.27,.52,.88)},uSkyHor:{value:new Vt(.8,.88,.95)},uRefl:{value:this.reflRT.texture},uReflMat:{value:new le},uReflOn:{value:1},uShadow:{value:null},uShadowMat:{value:new le},uShadowOn:{value:1},uShadowTexel:{value:1/In},uDepthPass:{value:0},uLampPos:{value:new D},uPlant:{value:new D(1e6,1e6,.5)},uLampCol:{value:new Vt(0,0,0)},uLampOn:{value:0},uNight:{value:0},uShadowE:{value:22},uShadowRange:{value:499},uSunSize:{value:.014},uShadowN:{value:null},uShadowMatN:{value:new le},uShadowEN:{value:6},uLightQ:{value:0},uPix:{value:0},uCloud:{value:0},uFill:{value:0},uClean:{value:0},uSunDir:{value:cu.clone()},uMoonDir:{value:new D(.3,.5,.8).normalize()}};let n=new Kn(In,In);n.type=pn,n.minFilter=n.magFilter=Le,this.shadowRT=new Oe(In,In,{depthTexture:n,depthBuffer:!0}),this.U.uShadow.value=n;let s=new Kn(In,In);s.type=pn,s.minFilter=s.magFilter=Le,this.shadowRTN=new Oe(In,In,{depthTexture:s,depthBuffer:!0}),this.U.uShadowN.value=s,this.sunCamN=new _s(-6,6,6,-6,1,500),this.post.share(this.U),this.blank=new jr(new Uint8Array([255,255,255,255]),1,1),this.blank.needsUpdate=!0,this.sunCam=new _s(-50,50,50,-50,1,500),this.lamp=hx(this.U),this.lampK=0,this.lampWant=0,this.scene.add(cx(this.U)),this.scene.add(this.lamp),this.plants=new ca(e,this.U,this.scene,hn),this.species=this.plants.species,this.flowers=new js(e,this.U,this.scene,hn),this.grass=new ha(this.U,this.scene,hn),this.life=new da(this,this.U,hn),this.hours=12,this.wplants=new ma(this,this.U,hn),this.parts=new ga(this,this.U,hn),this.rocks=[0,1,2,3,4,5].map(r=>{let a=new tc(dx(r*7+3,r<3),this.U,1500);return this.scene.add(a.mesh),a}),this.cam={tx:0,tz:0,ty:0,yaw:.7,pitch:.5,dist:60},this.goal={...this.cam},this.occlude=!1,this.windA=Math.random()*6.28}setWorld(t=!1){if(this.land)for(let r of this.land.meshes)this.scene.remove(r),r.geometry.dispose();let e=performance.now(),n=sx(this.core);n.meshes=[ax(n,this.U),ox(n,this.U),lx(n,this.U)];for(let r of n.meshes)this.scene.add(r);this.land=n;for(let r of this.rocks)r.n=0,r.geo.instanceCount=0;this.scatterRocks(),this.flowers.n=0,this.scatterWildflowers(),this.life.reset(),this.wplants.build(),this.parts.at=null,this.buildMs=performance.now()-e;let s=n.tiles[0];s&&!t&&(Object.assign(this.goal,{tx:s.gx*32+16,tz:s.gz*32+16}),Object.assign(this.cam,{tx:s.gx*32+16,tz:s.gz*32+16}))}sampleGrid(t,e,n){let s=this.land;if(!s)return 0;let r=Math.min(s.NX-1.001,Math.max(0,(e-s.x0)/Ae)),a=Math.min(s.NZ-1.001,Math.max(0,(n-s.z0)/Ae)),o=Math.floor(r),l=Math.floor(a),c=r-o,h=a-l,u=s.NX,f=t[l*u+o],d=t[l*u+o+1],g=t[(l+1)*u+o],v=t[(l+1)*u+o+1];return(f+(d-f)*c)*(1-h)+(g+(v-g)*c)*h}groundY(t,e){return this.sampleGrid(this.land.H,t,e)}surfaceY(t,e){return this.sampleGrid(this.land.surf,t,e)}at(t,e){let n=this.land,s=Math.round((t-n.x0)/Ae),r=Math.round((e-n.z0)/Ae);if(s<0||r<0||s>=n.NX||r>=n.NZ)return null;let a=r*n.NX+s;return{patch:n.S[a*5+1],sw:n.S[a*5+2],sp:n.S[a*5+3],soil:n.S[a*5+4],templ:n.templ[a],dOut:n.dOut[a]}}slope(t,e){return Math.hypot(this.groundY(t+.6,e)-this.groundY(t-.6,e),this.groundY(t,e+.6)-this.groundY(t,e-.6))/(2*.6)}scatterRocks(){let t=this.land,e=tr(911),n=[1.4,1,.5,.5,1.4,.35,1.8,.25];for(let s of t.tiles){let r=n[s.templ]??1;for(let a=0;a<2600;a++){let o=s.gx*32+e()*32,l=s.gz*32+e()*32,c=this.at(o,l);if(!c||c.templ<0||c.sw<-.3||c.sp<.5)continue;let h=this.slope(o,l);if(h>.9)continue;let u=Math.max(0,c.soil)+Math.max(0,h-.35),f=(u>.25?.008+u*.03:.0012)*r,d=c.sw>-.3&&c.sw<.35;if(d&&(f+=.035*r),e()>f)continue;let g=u>.6&&e()<.2?1.2+e()*1:.25+e()*(u>.25?.8:.45),v=d?.12+e()*.22:g,m=v*(.2+e()*.2+h*.5),p=this.rocks[(s.biome===2?3:0)+Math.floor(e()*3)],x=.92+e()*.16;p.add(o,this.groundY(o,l)-m,l,v,e()*6.28,[x,x,x])}}}clearGarden(){if(this.garden)for(let t of this.garden.values())this.dropEntry(t);this.garden=new Map}dropEntry(t){if(t.h&&this.plants.remove(t.h),t.fl){for(let e of t.fl)e>=0&&(this.flowers.show[e]=0);this.flowers.geo.attributes.iShow.needsUpdate=!0}}syncGarden(t){this.garden||(this.garden=new Map);let e=new Set,n=s=>s*s*(3-2*s);for(let s of t){e.add(s.id);let r=this.garden.get(s.id),a=s.grow>=255?1:Math.min(1,s.grow/254);if(r&&(r.sp!==s.sp||r.flower!==!!(s.flags&1))&&(this.dropEntry(r),this.garden.delete(s.id),r=null),!r){let o=l=>{let c=s.seed*2654435761+l*40503+s.id*97>>>0;return c=Math.imul(c^c>>>15,2246822519)>>>0,((c^c>>>13)>>>0)/4294967296};if(r={sp:s.sp,flower:!!(s.flags&1),size:s.size,g:-1},r.flower){let l=this.core.patchSize(s.sp,s.minutes,s.seed),c=Math.round(l.n),h=Math.max(1,Math.floor(c/8)),u=lu(s.seed*31+7),f=(d,g)=>this.groundY(d,g);r.fl=this.flowers.patch(s.sp,s.x,s.z,l.r,c-2*h,f,u);for(let d=0;d<2;d++){let g=o(10+d)*6.2832,v=l.r*.35,m=this.core.flowerMix(s.sp,d+s.seed%3);r.fl.push(...this.flowers.patch(m,s.x+Math.cos(g)*v,s.z+Math.sin(g)*v,l.r*.7,h,f,u))}for(let d=r.fl.length-1;d>0;d--){let g=Math.floor(o(100+d)*(d+1));[r.fl[d],r.fl[g]]=[r.fl[g],r.fl[d]]}}else{let l=.93+o(2)*.14;r.h=this.plants.add(s.sp,s.x,this.groundY(s.x,s.z)-.03,s.z,.01,o(1)*6.2832,[l,l*(.97+o(3)*.06),l],s.seed%3)}this.garden.set(s.id,r)}if(r.growing=!!(s.flags&128),Math.abs(r.g-a)>1e-4&&(r.g=a,r.h&&(r.h.g.scale[r.h.i]=r.size*(.18+.82*n(a)),r.h.g.geo.attributes.iScale.needsUpdate=!0),r.fl)){let o=this.flowers,l=r.fl.length;r.fl.forEach((c,h)=>{c>=0&&(o.show[c]=Math.max(0,Math.min(1,a*l*1.15-h)))}),o.geo.attributes.iShow.needsUpdate=!0}}for(let[s,r]of this.garden)e.has(s)||(this.dropEntry(r),this.garden.delete(s))}gardenCount(){let t=0,e=0;if(this.garden)for(let n of this.garden.values())n.flower?e++:t++;return{trees:t,patches:e}}areaCentre(t,e){let n=this.land.tiles.find(s=>s.i===t);return n?{x:n.gx*32+(e%10+.5)*3.2,z:n.gz*32+(Math.floor(e/10)+.5)*3.2,t:n}:null}areaAt(t,e){let n=this.core.tileAt(t,e);if(n<0)return null;let s=this.land.tiles.find(o=>o.i===n),r=Math.max(0,Math.min(9,Math.floor((t-s.gx*32)/3.2))),a=Math.max(0,Math.min(9,Math.floor((e-s.gz*32)/3.2)));return{tile:n,area:a*10+r,t:s}}thumb(t,e,n=!1){if(!this.th){let _=new pi,y=new Oe(72,72),P=document.createElement("canvas");P.width=P.height=72,this.th={sc:_,rt:y,cv:P,cam:new Be(30,1,.02,100),px:72,flowers:null,cache:new Map}}let r=this.th,a=t+":"+e+(n?":s":"");if(r.cache.has(a))return r.cache.get(a);for(;r.sc.children.length;)r.sc.remove(r.sc.children[0]);let o;if(t==="flower")r.flowers||(r.flowers=new js(this.core,this.U,r.sc,hn,64)),r.flowers.n=0,r.sc.add(r.flowers.mesh),r.flowers.patch(e,0,0,.16,9,()=>0,lu(e+5)),o=Math.max(.25,this.flowers.kinds[e].height*1.25);else{let _=this.species[e],y=new Hi(this.plants.geometry(e,0),this.plants.material(e),1);y.add(0,0,0,1,.7,[1,1,1]),r.sc.add(y.mesh),o=_.height}let l=this.U,c={},h={uShadowOn:0,uFog:0,uClipY:-1e9,uNight:0};for(let _ in h)c[_]=l[_].value,l[_].value=h[_];let u=["uSun","uSunCol","uAmb","uLampCol"].map(_=>[_,l[_].value.clone()]);l.uSun.value.set(-.5,.75,.45).normalize(),l.uSunCol.value.setRGB(.72,.68,.61),l.uAmb.value.setRGB(.5,.56,.66),l.uLampCol.value.setRGB(0,0,0),r.cam.position.set(0,o*.62,o*2.5+.3),r.cam.lookAt(0,o*.5,0),r.cam.updateMatrixWorld();let f=this.renderer,d=new Vt;f.getClearColor(d);let g=f.getClearAlpha();f.setClearColor(0,0),f.setRenderTarget(r.rt),f.clear(),f.render(r.sc,r.cam);let v=new Uint8Array(r.px*r.px*4);f.readRenderTargetPixels(r.rt,0,0,r.px,r.px,v),f.setRenderTarget(null),f.setClearColor(d,g);for(let _ in c)l[_].value=c[_];for(let[_,y]of u)l[_].value.copy(y);let m=r.cv.getContext("2d"),p=m.createImageData(r.px,r.px);for(let _=0;_<r.px;_++)p.data.set(v.subarray((r.px-1-_)*r.px*4,(r.px-_)*r.px*4),_*r.px*4);if(n)for(let _=0;_<p.data.length;_+=4)p.data[_+3]&&(p.data[_]=p.data[_+1]=p.data[_+2]=255,p.data[_+3]=40);m.putImageData(p,0,0);let x=r.cv.toDataURL();return r.cache.set(a,x),x}kindsFor(t,e=null){return this.species.filter(n=>n.biomes>>t&1&&(e==null||n.shrub===e)).map(n=>n.sp)}scatterWildflowers(){let t=tr(4242),e=this.flowers;for(let n of this.land.tiles){let s=e.kindsFor(n.biome===2?2:n.biome);if(!s.length)continue;let r=[.6,1,.7,1.2,.5,1.4,.5,1.6][n.templ]??1,a=Math.round(14*r);for(let o=0;o<a;o++){let l=n.gx*32+2+t()*28,c=n.gz*32+2+t()*28,h=this.at(l,c);if(!h||h.sw<.4||h.sp<.4||h.soil>.15||this.slope(l,c)>.4)continue;let u=s[Math.floor(t()*s.length)],f=s[Math.floor(t()*s.length)],d=.6+t()*1.6,g=Math.round(d*d*(6+t()*10));for(let v=0;v<g;v++){let m=t()*6.2832,p=d*Math.pow(t(),.7),x=l+Math.cos(m)*p,_=c+Math.sin(m)*p,y=this.at(x,_);!y||y.sw<.3||y.sp<.35||y.soil>.2||e.add(t()<.8?u:f,x,this.groundY(x,_)-.01,_,t)}}for(let o=0;o<120*r;o++){let l=n.gx*32+t()*32,c=n.gz*32+t()*32,h=this.at(l,c);!h||h.sw<.4||h.sp<.4||h.soil>.15||this.slope(l,c)>.45||e.add(s[Math.floor(t()*s.length)],l,this.groundY(l,c)-.01,c,t)}}}plantDemo(t=.3){let e=tr(77);for(let n of this.land.tiles){let s=this.kindsFor(n.biome,!1),r=this.kindsFor(n.biome,!0);for(let a=0;a<100;a++)for(let o of this.core.slots(n.i,a)){if(e()>t)continue;let l=this.at(o.x,o.z);if(!l||l.sw<.2||l.sp<.3)continue;let c=e()<.3,h=c?r:s,u=h[Math.floor(e()*h.length)];this.addTree(u,o.x,o.z,.8*(.8+e()*.5),e)}}}addTree(t,e,n,s,r=Math.random){let a=.92+r()*.16;return this.plants.add(t,e,this.groundY(e,n)-.03,n,s,r()*6.28,[a,a*(.97+r()*.06),a],Math.floor(r()*3))}treeCount(){return this.plants.count()}clearing(t,e,n){n>0?this.U.uPlant.value.set(t,e,n):this.U.uPlant.value.set(1e6,1e6,.5)}resetPlants(){this.clearGarden();for(let t of this.plants.groups.values())t.clear()}setStyle(t){let e=this.post.U;this.styleId=t,this.style.post=t>0,this.U.uPix.value=t===0?0:t===3?2:1;let n=t>=4;if(this.U.uCloud.value=n?1:0,this.U.uFill.value=n?1:0,this.U.uClean.value=t===6?1:0,e.uGrade.value=n?1:0,e.uDof.value=t===5?1:0,e.uHi.value=0,n){this.U.uPix.value=t===6?1:0,e.uOut.value=0,e.uQuant.value=0,e.uSat.value=1.06;return}e.uOut.value=1,e.uQuant.value=t===1?1:2,e.uLevels.value=8,e.uDith.value=t===1?.35:.05,e.uSat.value=t===1?1.1:1}resize(t,e,n){let s=Math.max(32,Math.round(t/n)),r=Math.max(32,Math.round(e/n));this.renderer.setSize(s,r,!1),this.camera.aspect=s/r,this.camera.updateProjectionMatrix(),this.reflRT.setSize(Math.max(32,s>>1),Math.max(32,r>>1)),this.post.setSize(s,r),this.size=[s,r]}pan(t,e,n){let s=this.goal.dist*1.25/n,r=Math.cos(this.goal.yaw),a=Math.sin(this.goal.yaw);this.goal.tx+=(-r*t-a*e)*s,this.goal.tz+=(a*t-r*e)*s;let o=this.land;o&&(this.goal.tx=Math.max(o.x0+8,Math.min(o.x0+o.NX*Ae-8,this.goal.tx)),this.goal.tz=Math.max(o.z0+8,Math.min(o.z0+o.NZ*Ae-8,this.goal.tz)))}turn(t,e){this.goal.yaw-=t*.006,this.goal.pitch=Math.max(.06,Math.min(1.4,this.goal.pitch+e*.004))}zoom(t){this.goal.dist=Math.max(this.minDist||3,Math.min(160,this.goal.dist*t))}update(t,e){let n=this.measure&&(this._mf=(this._mf||0)+1)%20===0,s=n?performance.now():0;if(n){let v=this.renderer.getContext();v.readPixels(0,0,1,1,v.RGBA,v.UNSIGNED_BYTE,this._px1||(this._px1=new Uint8Array(4)))}this.U.uTime.value=e;let r=this.windA+.9*Math.sin(e/97)+.4*Math.sin(e/37+1.3),a=.55+.35*Math.sin(e/23+.7)+.15*Math.sin(e/7.3);this.U.uWind.value.set(Math.cos(r)*a,Math.sin(r)*a);let o=this.goal,l=this.cam,c=1-Math.exp(-t*9);for(let v of["tx","tz","yaw","pitch","dist"])l[v]+=(o[v]-l[v])*c;let h=Math.max(this.surfaceY(l.tx,l.tz),this.groundY(l.tx,l.tz))+(o.lift||0);l.ty+=(h-l.ty)*c;let u=Math.cos(l.pitch),f=l.tx+l.dist*u*Math.sin(l.yaw),d=l.tz+l.dist*u*Math.cos(l.yaw),g=l.ty+l.dist*Math.sin(l.pitch);if(g=Math.max(g,Math.max(this.groundY(f,d),this.surfaceY(f,d))+.8),this.camera.position.set(f,g,d),this.camera.lookAt(l.tx,l.ty,l.tz),this.camera.updateMatrixWorld(),this.lampK+=(this.lampWant-this.lampK)*(1-Math.exp(-t*2.5)),this.lamp.visible=this.lampK>.01,this.U.uLampOn.value=this.lampK,this.U.uLampCol.value.setRGB(1,.78,.5).multiplyScalar(1.5*this.lampK),this.land&&this.grass.follow(l.tx,l.tz,l.dist,this),this.land&&this.parts.follow(l.tx,l.tz,l.dist,this.U.uNight.value>.5),this.fadeNearRocks(),(this.occlude||this._wasOcc)&&this.updateOcclusion(),this.land&&this.life.update(t,e,this.hours),this.plants.update(this.camera.position),this._fr=(this._fr||0)+1,this.renderShadow(l,this._fr%2===0||!this._shadowDone),this._wasOcc=this.occlude,(this._fr%2===1||!this._reflDone)&&(this.renderReflection(l),this._reflDone=!0),this.style.post?(this.post.U.uFocusD.value=l.dist,this.post.U.uHaze.value.copy(this.U.uFogCol.value),this.post.render(this.renderer,this.scene,this.camera,this)):this.renderer.render(this.scene,this.camera),n){let v=this.renderer.getContext();v.readPixels(0,0,1,1,v.RGBA,v.UNSIGNED_BYTE,this._px1||(this._px1=new Uint8Array(4)));let m=performance.now()-s;this.gpuMs=this.gpuMs?this.gpuMs*.6+m*.4:m}}renderShadow(t,e=!0){let n=this.U;if(!n.uShadowOn.value||!this.land)return;this._shadowDone=!0;let s=d=>Math.pow(1.25,Math.ceil(Math.log(d)/Math.log(1.25))),r=s(Math.max(22,Math.min(130,t.dist*.95+12))),a=s(Math.max(3.5,Math.min(16,t.dist*.5+2))),o=new D(t.tx,t.ty,t.tz),l=n.uSun.value,c=new le().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),h=(d,g,v)=>{let m=2*g/In;d.right!==g&&(d.left=-g,d.right=g,d.top=g,d.bottom=-g,d.updateProjectionMatrix()),d.position.copy(o).addScaledVector(l,250),d.up.set(0,1,0),d.lookAt(o),d.updateMatrixWorld();let p=new D().setFromMatrixColumn(d.matrixWorld,0),x=new D().setFromMatrixColumn(d.matrixWorld,1),_=o.dot(p),y=o.dot(x),P=_-Math.round(_/m)*m,S=y-Math.round(y/m)*m;d.position.addScaledVector(p,-P).addScaledVector(x,-S),d.updateMatrixWorld(),d.matrixWorldInverse.copy(d.matrixWorld).invert(),v.copy(c).multiply(d.projectionMatrix).multiply(d.matrixWorldInverse)};e&&(h(this.sunCam,r,n.uShadowMat.value),n.uShadowE.value=r),h(this.sunCamN,a,n.uShadowMatN.value),n.uShadowEN.value=a,n.uShadowRange.value=this.sunCam.far-this.sunCam.near;let u=[this.land.meshes[1],this.land.meshes[2],this.lamp,this.grass.mesh,this.life.K.m,this.wplants.pads.m,this.wplants.flow.m,this.wplants.weed.m,this.parts.mesh];t.dist>12&&u.push(this.flowers.mesh);let f=u.map(d=>d.visible);u.forEach(d=>d.visible=!1),this.plants.light(!0),n.uDepthPass.value=1,n.uShadow.value=n.uShadowN.value=this.blank;for(let[d,g,v]of[[this.shadowRT,this.sunCam,!0],[this.shadowRTN,this.sunCamN,"near"]])v===!0&&!e||v==="near"&&this.lightQ>=3||(this.plants.light(v),this.renderer.setRenderTarget(d),this.renderer.clear(),this.renderer.render(this.scene,g));this.renderer.setRenderTarget(null),n.uDepthPass.value=0,n.uShadow.value=this.shadowRT.depthTexture,n.uShadowN.value=this.shadowRTN.depthTexture,u.forEach((d,g)=>d.visible=f[g]),this.plants.light(!1)}setSky(t){let e=this.U;e.uSun.value.set(...t.key).normalize(),e.uSunCol.value.setRGB(...t.keyCol),e.uSunDir.value.set(...t.sun).normalize(),e.uMoonDir.value.set(...t.moon).normalize(),e.uAmb.value.setRGB(...t.amb),e.uSkyTop.value.setRGB(...t.top),e.uSkyHor.value.setRGB(...t.hor),e.uFogCol.value.setRGB(...t.hor),e.uNight.value=t.night,this.night=t.night}setLightStyle(t){this.U.uSoft.value=t?1:0}setLightQ(t){this.lightQ=t,this.U.uLightQ.value=t,this.post.U.uVolN.value=t===0?28:t===1?14:t===2?10:0}showLamp(t,e){if(this.lampWant=t?1:0,t&&e){let n=this.cam.yaw+.9,s=e.x+Math.sin(n)*.85,r=e.z+Math.cos(n)*.85;this.lamp.position.set(s,this.groundY(s,r)-.02,r),this.lamp.rotation.y=Math.atan2(e.x-s,e.z-r),this.lamp.updateMatrixWorld(!0),this.U.uLampPos.value.copy(As).addScaledVector(ya,.06).applyMatrix4(this.lamp.matrixWorld)}}renderReflection(t){let e=this.land;if(!e||!this.U.uReflOn.value)return;let n=this.waterLevelNear(t.tx,t.tz);if(n==null)return;let s=this.camera,r=this.reflCam;r.projectionMatrix.copy(s.projectionMatrix),r.projectionMatrixInverse.copy(s.projectionMatrixInverse),r.position.set(s.position.x,2*n-s.position.y,s.position.z),r.up.set(0,-1,0),r.lookAt(t.tx,2*n-t.ty,t.tz),r.updateMatrixWorld();let a=new le().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);this.U.uReflMat.value.copy(a).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let o=[e.meshes[1],this.grass.mesh,this.flowers.mesh,this.life.K.m,this.wplants.pads.m,this.wplants.flow.m,this.wplants.weed.m,this.parts.mesh],l=o.map(c=>c.visible);o.forEach(c=>c.visible=!1),this.plants.light(!0),this.U.uClipY.value=n-.05,this.renderer.setRenderTarget(this.reflRT),this.renderer.render(this.scene,r),this.renderer.setRenderTarget(null),this.U.uClipY.value=-1e9,o.forEach((c,h)=>c.visible=l[h]),this.plants.light(!1)}waterLevelNear(t,e){if(this._wl&&Math.hypot(this._wl.x-t,this._wl.z-e)<4)return this._wl.y;let n=this.land,s=null,r=1e9,a=Math.round((t-n.x0)/Ae),o=Math.round((e-n.z0)/Ae);for(let l=0;l<120;l+=3)for(let c=o-l;c<=o+l;c+=3)for(let h=a-l;h<=a+l;h+=3){if(h<0||c<0||h>=n.NX||c>=n.NZ)continue;let u=c*n.NX+h;if(n.S[u*5+2]<-.3){let f=Math.hypot(h-a,c-o);f<r&&(r=f,s=n.surf[u])}if(s!=null&&l>r+6)break}return this._wl={x:t,z:e,y:s},s}bestYaw(t,e,n){let s=this.goal.yaw,r=1e9;for(let a=0;a<24;a++){let o=this.goal.yaw+a/24*Math.PI*2,l=t+Math.sin(o)*n,c=e+Math.cos(o)*n,h=Math.min(a,24-a)*.15,u=(f,d,g,v)=>{let m=((f-l)*(t-l)+(d-c)*(e-c))/(n*n);if(m<-.1||m>.92)return;let p=Math.abs((f-l)*(e-c)-(d-c)*(t-l))/n;p<g&&(h+=v*(1-p/g))};for(let[f,d]of this.plants.all())u(f.pos[d*3],f.pos[d*3+2],.5+.8*f.scale[d]*this.species[f.sp].height*.5,3);for(let f of this.rocks)for(let d=0;d<f.n;d++)u(f.pos[d*3],f.pos[d*3+2],f.scale[d]*1.2,2);for(let f=.2;f<.9;f+=.2){let d=l+(t-l)*f,g=c+(e-c)*f;this.groundY(d,g)>this.groundY(t,e)+.6+n*.4*(1-f)&&(h+=4)}h<r&&(r=h,s=o)}return s}fadeNearRocks(){let t=this.camera.position;for(let e of this.rocks){let n=!1;for(let s=0;s<e.n;s++){let r=Math.hypot(e.pos[s*3]-t.x,e.pos[s*3+1]-t.y,e.pos[s*3+2]-t.z),a=e.scale[s],o=r>a*2.5+1.2?1:Ql(a*1.2+.3,a*2.5+1.2,r);Math.abs(e.fade[s]-o)>.02&&(e.fade[s]=o,n=!0)}n&&(e.geo.attributes.iFade.needsUpdate=!0)}}updateOcclusion(){let t=this.camera.position,e=this.cam,n=t.x,s=t.z,r=e.tx,a=e.tz,o=Math.hypot(r-n,a-s)||1,l=new Set;if(this.occlude&&this.garden)for(let h of this.garden.values())h.growing&&h.h&&l.add(h.h);let c=(h,u)=>{for(let f of l)if(f.g===h&&f.i===u)return!0;return!1};for(let h of this.plants.groups.values()){let u=!1;for(let f=0;f<h.n;f++){let d=1;if(this.occlude&&!c(h,f)){let g=h.pos[f*3],v=h.pos[f*3+2],m=((g-n)*(r-n)+(v-s)*(a-s))/(o*o);if(m>0&&m<.97){let p=Math.abs((g-n)*(a-s)-(v-s)*(r-n))/o;d=Ql(.5,1.4*h.scale[f]+.4,p)}}Math.abs(h.fade[f]-d)>.01&&(h.fade[f]=d,u=!0)}u&&(h.geo.attributes.iFade.needsUpdate=!0)}}};async function uu(i){let t,e={environ_get:()=>0,environ_sizes_get:(l,c)=>{let h=new DataView(t.buffer);return h.setUint32(l,0,!0),h.setUint32(c,0,!0),0},fd_close:()=>0,fd_fdstat_get:()=>0,fd_seek:()=>0,fd_write:(l,c,h,u)=>{let f=new DataView(t.buffer),d="",g=0;for(let v=0;v<h;v++){let m=f.getUint32(c+v*8,!0),p=f.getUint32(c+v*8+4,!0);d+=new TextDecoder().decode(new Uint8Array(t.buffer,m,p)),g+=p}return f.setUint32(u,g,!0),d.trim()&&console.log("[core]",d.trimEnd()),0},proc_exit:l=>{throw new Error("core exit "+l)}},n=typeof i=="string"?await(await fetch(i)).arrayBuffer():i,{instance:s}=await WebAssembly.instantiate(n,{wasi_snapshot_preview1:e}),r=s.exports;t=r.memory,r._initialize();let a=l=>{let c=new Uint8Array(t.buffer,l),h=0;for(;c[h];)h++;return new TextDecoder().decode(c.subarray(0,h))},o=r.ffw_malloc(64);return{X:r,reset:()=>r.ffw_reset(),fits:(l,c,h)=>!!r.ffw_fits(l,c,h),add:(l,c,h,u)=>r.ffw_add(l,c,h,u),bake:()=>r.ffw_bake(),tiles(){let l=[];for(let c=0;c<r.ffw_ntiles();c++){r.ffw_tile(c,o);let h=new Int32Array(t.buffer,o,8);l.push({i:c,gx:h[0],gz:h[1],templ:h[2],level:h[3],biome:h[4],seed:h[5],lmx:h[6]/16,lmz:h[7]/16,name:a(r.ffw_templ_name(h[2]))})}return l},templName:l=>a(r.ffw_templ_name(l)),tileAt:(l,c)=>r.ffw_tile_at(l,c),sample(l,c,h,u,f){let d=r.ffw_malloc(h*u*20);r.ffw_sample(l,c,h,u,f,d);let g=new Float32Array(t.buffer,d,h*u*5).slice();return r.ffw_free(d),g},slots(l,c){let h=r.ffw_slots(l,c,o),u=new Float32Array(t.buffer,o,27),f=[];for(let d=0;d<h;d++)f.push({x:u[d*3],z:u[d*3+1],s:u[d*3+2]});return f},species(){let l=r.ffw_malloc(80),c=[];for(let h=0;h<r.ffw_nspecies();h++){r.ffw_species(h,l);let u=new Float32Array(t.buffer,l,17);c.push({sp:h,name:a(r.ffw_species_name(h)),cn:a(r.ffw_species_cn(h)),height:u[0],biomes:u[1],shrub:!!u[2],colour:!!u[3],rarity:u[4],wk:u[5],brush:u[6],floor:u[7],grain:u[8],ramp:[0,1,2,3].map(f=>[u[9+f*2]>>>0,u[10+f*2]>>>0])})}return r.ffw_free(l),c},plant(l,c){let u=r.ffw_malloc(28e3),f=r.ffw_plant(l,c|0,u,700),d=new Float32Array(t.buffer,u,f*10).slice();return r.ffw_free(u),d},flowers(){let l=r.ffw_malloc(48),c=[];for(let h=0;h<r.ffw_nflowers();h++){r.ffw_flower(h,l);let u=new Float32Array(t.buffer,l,9);c.push({f:h,name:a(r.ffw_flower_name(h)),cn:a(r.ffw_flower_cn(h)),biome:u[0],head:u[1],petal:u[2]>>>0,petal2:u[3]>>>0,centre:u[4]>>>0,height:u[5],size:u[6],vivid:!!u[7],rarity:u[8]})}return r.ffw_free(l),c},maxTiles:()=>r.ffw_max_tiles(),gardenRoom:(l,c,h,u)=>!!r.ffw_garden_room(l,c,h,u),roomCount(l,c){r.ffw_room_count(l,c,o);let h=new Int32Array(t.buffer,o,2);return{slots:h[0],spots:h[1]}},gardenStart:(l,c,h,u,f,d,g)=>!!r.ffw_garden_start(l,c,h,u,f,d|0,g),gardenUpdate:l=>r.ffw_garden_update(l),gardenSetMain:l=>!!r.ffw_garden_set_main(l),gardenFinish:l=>r.ffw_garden_finish(l|0),gardenAbandon:()=>r.ffw_garden_abandon(),gardenView(){r.ffw_garden_view(o);let l=new Float32Array(t.buffer,o,4);return{x:l[0],z:l[1],h:l[2],flower:l[3]>.5}},plants(){let c=r.ffw_malloc(208e4),h=r.ffw_plants(c,4e4),u=new Float32Array(t.buffer,c,h*13),f=[];for(let d=0;d<h;d++){let g=d*13;f.push({x:u[g],z:u[g+1],seed:u[g+2],sp:u[g+3],minutes:u[g+4],tile:u[g+5],area:u[g+6],pos:u[g+7],flags:u[g+8],grow:u[g+9],planted:u[g+10],size:u[g+11],id:u[g+12]})}return r.ffw_free(c),f},plantAdd:l=>r.ffw_plant_add(l.tile,l.area,l.pos,l.flags,l.sp,l.minutes,l.seed,l.planted|0),plantsClear:()=>r.ffw_plants_clear(),patchSize(l,c,h){r.ffw_patch_size(l,c,h,o);let u=new Float32Array(t.buffer,o,2);return{r:u[0],n:u[1]}},flowerMix:(l,c)=>r.ffw_flower_mix(l,c),areaCap:(l,c)=>r.ffw_area_cap(l,c)}}var er=35*Math.PI/180,Ma=Math.PI/180;function gx(i){let t=29.530588853,e=Date.UTC(2e3,0,6,18,14)/864e5;return((i.getTime()/864e5-e)%t+t)%t/t}function du(i){return Math.floor((i-new Date(i.getFullYear(),0,0))/864e5)}function fu(i,t){let e=-Math.cos(t)*Math.sin(i),n=Math.sin(t)*Math.cos(er)-Math.cos(t)*Math.cos(i)*Math.sin(er),s=Math.sin(t)*Math.sin(er)+Math.cos(t)*Math.cos(i)*Math.cos(er);return[e,s,-n]}var ec=(i,t,e)=>i+(t-i)*e,_a=(i,t,e)=>[ec(i[0],t[0],e),ec(i[1],t[1],e),ec(i[2],t[2],e)],nc=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},wi=[{e:-14,top:[.02,.035,.09],hor:[.07,.1,.19],amb:[.19,.23,.38],sun:[0,0,0]},{e:-6,top:[.08,.11,.28],hor:[.3,.28,.45],amb:[.27,.27,.42],sun:[0,0,0]},{e:-1.5,top:[.17,.24,.5],hor:[.93,.52,.36],amb:[.32,.29,.42],sun:[.4,.17,.08]},{e:4,top:[.27,.42,.76],hor:[.98,.76,.54],amb:[.44,.43,.52],sun:[.74,.5,.3]},{e:14,top:[.27,.5,.86],hor:[.82,.86,.9],amb:[.5,.55,.65],sun:[.72,.67,.58]},{e:40,top:[.25,.51,.9],hor:[.78,.87,.96],amb:[.5,.56,.66],sun:[.72,.68,.61]}];function vx(i){if(i<=wi[0].e)return wi[0];for(let t=1;t<wi.length;t++)if(i<=wi[t].e){let e=wi[t-1],n=wi[t],s=nc(e.e,n.e,i);return{top:_a(e.top,n.top,s),hor:_a(e.hor,n.hor,s),amb:_a(e.amb,n.amb,s),sun:_a(e.sun,n.sun,s)}}return wi[wi.length-1]}function pu(i,t=new Date){let e=du(t),n=23.44*Ma*Math.sin(2*Math.PI*(e-81)/365),s=(i-12)/24*2*Math.PI,r=fu(s,n),a=Math.asin(r[1])/Ma,o=gx(t),l=(1-Math.cos(2*Math.PI*o))/2,c=fu(s-o*2*Math.PI,-n*.8),h=Math.asin(c[1])/Ma,u=vx(a),f=nc(-2,-10,a),d=r,g=u.sun.slice();if(a<-3){d=c;let m=f*nc(-2,10,h)*(.45+.55*l);g=[.26*m,.33*m,.52*m]}if(d[1]<.12){let m=Math.hypot(d[0],d[2])||1,p=.12,x=Math.sqrt(1-p*p)/m;d=[d[0]*x,p,d[2]*x]}let v=u.amb.map((m,p)=>m*(1+f*.35*l*[.6,.8,1][p]));return{sun:r,sunE:a,moon:c,moonE:h,phase:o,illum:l,night:f,key:d,keyCol:g,amb:v,top:u.top,hor:u.hor}}function xx(i=new Date){let t=du(i),e=23.44*Ma*Math.sin(2*Math.PI*(t-81)/365),n=Math.acos(Math.max(-1,Math.min(1,-Math.tan(er)*Math.tan(e))))/Math.PI*12;return{rise:12-n,set:12+n}}function mu(i,t=new Date){let e=xx(t);return{dawn:e.rise+.45,day:13,dusk:e.set-.3,night:23.5}[i]}var st=i=>document.getElementById(i),Ke=st("stage"),bi=st("gl"),Rt={get(i,t){try{let e=localStorage.getItem("ff."+i);return e==null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem("ff."+i,JSON.stringify(t))}catch{}}},Y={page:"forest",orient:{forest:Rt.get("orient.forest","landscape"),focus:Rt.get("orient.focus","portrait")},side:Rt.get("side","auto"),lastSide:Rt.get("lastSide","left"),px:Rt.get("pxv",0)>=2?Rt.get("px",1):1,sleep:Rt.get("sleep","black"),showFps:Rt.get("fps",!1),focusMin:Rt.get("focusMin",25),totalMs:Rt.get("totalMs",0),light:Rt.get("light","pixel"),clock:Rt.get("clock","live")},Su=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,yx=/Android/i.test(navigator.userAgent),rc=2;if(Rt.get("v",0)<rc){for(let i of["world","planted","plants","totalMs","focus"])try{localStorage.removeItem("ff."+i)}catch{}Rt.set("v",rc)}Y.totalMs=Rt.get("totalMs",0);Y.sessions=Rt.get("sessions",[]);Y.showcase=!1;var et,Ht;function Eu(i){document.body.innerHTML='<p style="color:#fff;padding:40px;font:16px sans-serif">'+i+"</p>"}try{Ht=await uu("ffcore.wasm?v=1796444367")}catch(i){throw Eu("Could not load the world generator: "+i.message),i}var _x=[[7,7,2,4660+7*7+7*131]];function Mx(){let i=[[7,7,2],[8,7,3],[7,8,1],[6,7,0],[7,6,6],[8,8,7],[6,8,4],[8,6,5],[6,6,0]],t=[];Ht.reset();for(let[e,n,s]of i)for(let r=0;r<8;r++){let a=(s+r)%8;if(!(t.some(o=>o[2]===a)&&r<7&&t.length<8)&&Ht.fits(e,n,a)){let o=4660+e*7+n*131;Ht.add(e,n,a,o),t.push([e,n,a,o]);break}}return t}function Sa(i){Ht.reset();for(let[t,e,n,s]of i)Ht.fits(t,e,n)&&Ht.add(t,e,n,s);Ht.bake()}Y.world=Rt.get("world",null);Y.world||(Y.world=_x,Rt.set("world",Y.world));Y.plants=Rt.get("plants",[]);var wx=(i,t)=>Ht.tiles().findIndex(e=>e.gx===i&&e.gz===t);function uc(){Ht.plantsClear();let i=new Map(Ht.tiles().map(t=>[t.gx+","+t.gz,t.i]));for(let t of Y.plants){let e=i.get(t.g[0]+","+t.g[1]);e!=null&&Ht.plantAdd({tile:e,area:t.a,pos:t.p,flags:t.f,sp:t.sp,minutes:t.m,seed:t.s,planted:Math.floor((t.t||0)/1e3)})}}function bx(){let i=Ht.tiles(),t=new Map(Y.plants.map(e=>[e.g+":"+e.a+":"+e.p+":"+(e.f&2),e.t]));Y.plants=Ht.plants().filter(e=>e.grow>=255).map(e=>{let n=i[e.tile],s={g:[n.gx,n.gz],a:e.area,p:e.pos,f:e.flags&127,sp:e.sp,m:e.minutes,s:e.seed};return s.t=t.get(s.g+":"+s.a+":"+s.p+":"+(s.f&2))||Date.now(),s}),Rt.set("plants",Y.plants)}Sa(Y.world);try{et=new xa(bi,Ht),et.setStyle(Rt.get("style",6))}catch(i){throw Eu("WebGL is not available: "+i.message),i}et.setWorld();uc();et.syncGarden(Ht.plants());et.setLightStyle(Y.light==="soft");function Sx(){let i=new Date;return Y.clock==="live"?i.getHours()+i.getMinutes()/60+i.getSeconds()/3600:mu(Y.clock)}function fc(){let i=Sx();et.hours=i,et.setSky(pu(i))}fc();function Tu(i){if(Y.showcase=i,i){let t=Mx();Sa(t)}else Sa(Y.world);et.resetPlants(),rr.clear(),et.setWorld(),i?(Ht.plantsClear(),et.plantDemo()):(uc(),et.syncGarden(Ht.plants())),La()}function Ea(){let i=new Map,t=new Map;for(let e of Y.plants){let n=e.f&1?t:i;n.set(e.sp,(n.get(e.sp)||0)+1)}return{t:i,f:t}}function Cs(){return Y.showcase?200:Y.plants.reduce((i,t)=>i+(t.f&1?.5:1),0)}function La(){if(et.life.setHabitat(Cs()),Y.showcase){st("tileStats").textContent=`Showcase \xB7 ${et.treeCount()} plants (not your forest)`;return}let i=0,t=0,e=0;for(let s of Y.plants)s.f&1?e++:et.species[s.sp].shrub?t++:i++;let n=(s,r)=>`${s} ${r}${s===1?"":"s"}`;st("tileStats").textContent=[n(i,"tree"),t&&n(t,"shrub"),e&&n(e,"flower patch").replace("patchs","patches"),`${(Y.totalMs/36e5).toFixed(1)} h focused`].filter(Boolean).join(" \xB7 ")}La();var $e={w:0,h:0,angle:0},Ps=0,gu=0,Ta=!1,Au=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,dc=navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches;function Da(){let i=innerWidth,t=innerHeight;if(Au&&dc&&screen.width&&screen.height){let e=Math.min(screen.width,screen.height),n=Math.max(screen.width,screen.height);i<=t?(i=e,t=n):(i=n,t=e)}return[i,t]}function Ru(){let i=getComputedStyle(st("probe")),t={t:parseFloat(i.paddingTop)||0,r:parseFloat(i.paddingRight)||0,b:parseFloat(i.paddingBottom)||0,l:parseFloat(i.paddingLeft)||0},[e,n]=Da();return Au&&dc&&Math.max(e,n)>=812&&t.t+t.b+t.l+t.r===0&&(n>=e?(t.t=62,t.b=34):(t.l=62,t.r=62,t.b=21)),t}function Cu(){return!Ta||Math.abs(Ps)<4?null:(yx?-Ps:Ps)>0?"left":"right"}function Ex(){return Y.side!=="auto"?Y.side:Cu()||Y.lastSide}function Tx(i,t){let[e,n]=Da();if(!Su){let o=2.174129353233831,l=40,c,h;return i==="portrait"?(h=Math.min(n-l,(e-l)*o),c=h/o):(c=Math.min(e-l,(n-l)*o),h=c/o),{w:Math.round(c),h:Math.round(h),angle:0,desk:!0}}let s=n>=e;return s===(i==="portrait")?{w:e,h:n,angle:0}:{w:n,h:e,angle:s&&t==="left"?90:-90}}function Ax(i,t){let[e,n]=Da(),s=$e;Ke.classList.toggle("desk",!!i.desk),Ke.style.width=i.w+"px",Ke.style.height=i.h+"px",Ke.style.left=(e-i.w)/2+"px",Ke.style.top=(n-i.h)/2+"px",Ke.classList.toggle("port",i.h>=i.w),Ke.classList.toggle("land",i.w>i.h);let r=i.desk?{t:14,r:0,b:6,l:0}:Ru(),a=r;i.angle===90?a={t:r.r,r:r.b,b:r.l,l:r.t}:i.angle===-90&&(a={t:r.l,r:r.t,b:r.r,l:r.b});for(let c of["t","r","b","l"])Ke.style.setProperty("--sa-"+c,a[c]+"px");let o=`rotate(${i.angle}deg)`;if(t&&s.w&&(s.angle!==i.angle||s.w!==i.w)){let c=s.angle,h=Math.abs(c)===90,u=h?i.h:i.w,f=h?i.w:i.h,d=Math.min(e/u,n/f,1);Ke.classList.remove("anim"),Ke.style.transform=`rotate(${c}deg) scale(${d})`,Ke.getBoundingClientRect(),Ke.classList.add("anim"),Ke.style.transform=o}else Ke.classList.remove("anim"),Ke.style.transform=o;let l=st("dark");l.style.width=e+"px",l.style.height=n+"px",$e=i,et.resize(i.w,i.h,Y.px),et.minDist=Y.page==="focus"?1.5:2}function Tn(i){let t=Y.orient[Y.page],e=t==="landscape"?Ex():Y.lastSide;t==="landscape"&&(Y.lastSide=e,Rt.set("lastSide",e)),Ax(Tx(t,e),i)}addEventListener("resize",()=>Tn(!1));addEventListener("orientationchange",()=>setTimeout(()=>Tn(!1),300));window.visualViewport?.addEventListener("resize",()=>Tn(!1));for(let i of[250,800,2e3])setTimeout(()=>Tn(!1),i);document.querySelectorAll("[data-rot]").forEach(i=>{i.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M3 9a9 9 0 0 1 4-5M21 15a9 9 0 0 1-4 5"/><path d="M3 4v5h5M21 20v-5h-5" /></svg>',i.addEventListener("click",()=>{let t=i.dataset.rot;Y.orient[t]=Y.orient[t]==="portrait"?"landscape":"portrait",Rt.set("orient."+t,Y.orient[t]),Tn(!0)})});var Rs=0;function Rx(i){if(Y.side!=="auto"||Y.orient[Y.page]!=="landscape"||$e.angle===0){Rs=0;return}let t=Cu(),e=$e.angle===90?"left":"right";t&&t!==e?Rs?i-Rs>600&&(Rs=0,Tn(!0)):Rs=i:Rs=0}async function Pu(){try{return typeof DeviceMotionEvent<"u"&&typeof DeviceMotionEvent.requestPermission=="function"&&await DeviceMotionEvent.requestPermission()!=="granted"?!1:(addEventListener("devicemotion",i=>{let t=i.accelerationIncludingGravity;!t||t.x==null||(Ps=Ps*.7+t.x*.3,gu=gu*.7+t.y*.3,Ta=!0)}),!0)}catch{return!1}}var vu=!1;addEventListener("pointerup",()=>{!vu&&Su&&(vu=!0,Pu().then(gn))},{once:!1});var Ze=new Map,Pe=null;function ir(i,t){let e=$e.angle*Math.PI/180,n=Math.cos(e),s=Math.sin(e);return[i*n+t*s,-i*s+t*n]}function pc(){let i=0,t=0;for(let e of Ze.values())i+=e.x,t+=e.y;return[i/Ze.size,t/Ze.size]}function Iu(){let i=[...Ze.values()];return Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)}bi.addEventListener("pointerdown",i=>{bi.setPointerCapture(i.pointerId),Ze.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ze.size===1&&(Pe={start:performance.now(),moved:0,sx:i.clientX,sy:i.clientY}),Ze.size===2&&(Pe.moved=99,Pe.c=pc(),Pe.span=Iu())});bi.addEventListener("pointermove",i=>{let t=Ze.get(i.pointerId);if(!t)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,!!Pe){if(Pe.moved=Math.max(Pe.moved,Math.hypot(i.clientX-Pe.sx,i.clientY-Pe.sy)),Ze.size===1)if(i.pointerType==="mouse"&&(i.buttons&2||i.shiftKey)){let[s,r]=ir(e,n);et.turn(s,r)}else if(Y.page==="forest"){let[s,r]=ir(e,n);et.pan(s,r,$e.h),ac()}else{let[s,r]=ir(e,n);et.turn(s,r*.5)}else if(Ze.size===2){let s=pc(),r=Iu(),[a,o]=ir(s[0]-Pe.c[0],s[1]-Pe.c[1]);et.turn(a,o),r>10&&Pe.span>10&&et.zoom(Pe.span/r),Pe.c=s,Pe.span=r,ac()}}});function Lu(i){Ze.has(i.pointerId)&&(Ze.delete(i.pointerId),Ze.size===1&&Pe&&(Pe.c=pc()),Ze.size===0&&Pe&&(Pe.moved<8&&performance.now()-Pe.start<350&&Px(),Pe=null))}bi.addEventListener("pointerup",Lu);bi.addEventListener("pointercancel",Lu);bi.addEventListener("contextmenu",i=>i.preventDefault());bi.addEventListener("wheel",i=>{i.preventDefault(),et.zoom(Math.exp(i.deltaY*.0012))},{passive:!1});document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("dblclick",i=>i.preventDefault());var Cx=setTimeout(ac,8e3);function ac(){let i=st("hint");i&&(i.style.opacity=0),clearTimeout(Cx)}var oc=!1;st("bView").onclick=()=>{oc=!0,st("forest").classList.add("hide-ui"),Dn("Tap anywhere to show buttons",1600)};function Px(){oc&&(oc=!1,st("forest").classList.remove("hide-ui"))}document.querySelectorAll("[data-soon]").forEach(i=>i.onclick=()=>Dn(i.dataset.soon+" comes in a later version"));var xu;function Dn(i,t=1400){let e=st("toast");e.textContent=i,e.classList.add("on"),clearTimeout(xu),xu=setTimeout(()=>e.classList.remove("on"),t)}function Ds(i){Qn(),st(i).classList.add("on"),st("scrim").classList.add("on")}function Qn(){document.querySelectorAll(".sheet.on").forEach(i=>i.classList.remove("on")),st("scrim").classList.remove("on")}st("scrim").onclick=()=>{st("sDone").classList.contains("on")||Qn()};function Ln(i,t,e,n){i.innerHTML="";for(let[s,r]of t){let a=document.createElement("button");a.className="hit"+(s===e?" sel":""),a.textContent=r,a.onclick=()=>{n(s)},i.appendChild(a)}}function gn(){Ln(st("segSide"),[["auto","Auto"],["left","Left"],["right","Right"]],Y.side,h=>{Y.side=h,Rt.set("side",h),h!=="auto"&&(Y.lastSide=h),Tn(!0),gn()}),Ln(st("segPx"),[[1,"1"],[2,"2"],[3,"3"],[4,"4"]],Y.px,h=>{Y.px=h,Rt.set("px",h),Rt.set("pxv",2),et.resize($e.w,$e.h,Y.px),gn()}),Ln(st("segSleep"),[["black","Black"],["dim","Dim"]],Y.sleep,h=>{Y.sleep=h,Rt.set("sleep",h),gn()}),Ln(st("segLight"),[["pixel","Pixel"],["soft","Soft"]],Y.light,h=>{Y.light=h,Rt.set("light",h),et.setLightStyle(h==="soft"),gn()}),Ln(st("segClock"),[["live","Live"],["dawn","Dawn"],["day","Day"],["dusk","Dusk"],["night","Night"]],Y.clock,h=>{Y.clock=h,Rt.set("clock",h),fc(),gn()}),Ln(st("segWorld"),[[!1,"Mine"],[!0,"Showcase"]],Y.showcase,h=>{bt||(Tu(h),gn())});let i=Cs(),t=Qs(i),e=Math.floor(i*2)/2;st("lifeNote").textContent=Y.showcase?"The showcase has every kind of animal.":i<3?`Birds start to visit once 3 trees grow here (you have ${e}).`:Jl?t<pa.length?`${t?t+" deer live here":"Birds visit"}; the ${t?"next deer comes":"first deer comes"} at ${pa[t]} trees (you have ${e}; a flower patch counts half).`:`${t} deer live in your forest.`:"Birds visit your forest.";let n=ka,s=Rt.get("lastBackup",0);st("restoreAsk").style.display=n?"":"none",n&&(st("restoreText").textContent=`Replace your forest with this copy from ${String(n.saved||"").slice(0,10)}: ${n.plants.length} plants on ${n.world.length} tiles, ${((n.totalMs||0)/36e5).toFixed(1)} h focused?`),st("backupNote").textContent=s?`Last copy saved ${new Date(s).toLocaleDateString()}.`:"Your forest lives on this phone. Save a copy now and then (Files or iCloud Drive).",Ln(st("segFps"),[[!1,"Hide"],[!0,"Show"]],Y.showFps,h=>{Y.showFps=h,et.measure=h,Rt.set("fps",h),st("fps").style.display=h?"block":"none",gn()}),st("bTilt").textContent=Ta?"On":"Enable";let[r,a]=et.size||[0,0],o=Ru(),[l,c]=Da();st("menuInfo").textContent=`Test build \xB7 scene ${r}\xD7${a} px \xB7 pixel ${Y.px} pt \xB7 ${dc?"home screen":"browser"} \xB7 view ${l}\xD7${c} (inner ${innerWidth}\xD7${innerHeight}, screen ${screen.width}\xD7${screen.height}) \xB7 safe ${o.t}/${o.r}/${o.b}/${o.l}`+(Ta?` \xB7 tilt x ${Ps.toFixed(1)}`:"")}st("bTilt").onclick=()=>Pu().then(gn);st("bMenu").onclick=()=>{gn(),Ds("sMenu")};st("bMenuClose").onclick=Qn;st("fps").style.display=Y.showFps?"block":"none";et.measure=Y.showFps;var Ix=[1,5,10,15,20,25,30,40,50,60,90,120],ar=[["Tropical","Temperate","Boreal"],["Tropical","Temperate","Alpine"]],yu=["Common","Uncommon","Rare"];Y.grow=Rt.get("grow","tree");Y.clim=null;Y.choice=Rt.get("choice",{});var lc=()=>Y.grow==="flower"?1:0,Du=(i,t)=>i?et.flowers.kinds[t].name:et.species[t].name;function Nu(){let i=et.areaAt(et.goal.tx,et.goal.tz);return i?i.t.biome:1}var Na=()=>Y.clim??Nu();function Uu(){let i=Ea(),t=Na();if(Y.grow==="flower")return et.flowers.kinds.filter(n=>n.biome===t&&i.f.has(n.f)).map(n=>n.f);let e=Y.focusMin<20;return et.species.filter(n=>n.shrub===e&&n.biomes>>t&1&&i.t.has(n.sp)).map(n=>n.sp)}var Aa=()=>`${Y.grow}:${Na()}:${Y.grow==="tree"&&Y.focusMin<20?"s":"t"}`;function Fu(){let i=Y.choice[Aa()];return i!=null&&i>=0&&Uu().includes(i)?i:-1}function Lx(i,t){let e=et.areaAt(et.goal.tx,et.goal.tz);if(e&&Ht.gardenRoom(e.tile,e.area,i,t))return{...e,here:!0};let n=[];for(let s of et.land.tiles)for(let r=0;r<100;r++){let a=s.gx*32+(r%10+.5)*3.2,o=s.gz*32+(Math.floor(r/10)+.5)*3.2;n.push([Math.hypot(a-et.goal.tx,o-et.goal.tz),s,r])}n.sort((s,r)=>s[0]-r[0]);for(let[,s,r]of n)if(Ht.gardenRoom(s.i,r,i,t))return{tile:s.i,area:r,t:s,here:!1};return null}function Dx(i=Y.focusMin,t=Y.grow==="flower"){if(t){let n=Math.max(1,Math.ceil(i/30));return n>1?`${n} flower patches, one after another`:i<30?"A small flower patch":"A flower patch"}if(i<20)return"A shrub (20 min or more grows a tree)";let e=Math.floor(i/20)-1;return"A tree"+(e>0?` and ${e} shrub${e>1?"s":""} beside it`:"")+(i>=60?", grown big":"")}function _u(i,t,e,n,s,r){let a=document.createElement("button");if(a.className="kind hit"+(t===s?" sel":""),n){let l=new Image;l.src=n,a.appendChild(l)}else{let l=document.createElement("i");l.textContent="?",a.appendChild(l)}let o=document.createElement("span");o.textContent=e,a.appendChild(o),a.onclick=()=>r(t),i.appendChild(a)}function Wi(){let i=st("durs");i.innerHTML="";for(let a of Ix){let o=document.createElement("button");o.className="hit"+(a===Y.focusMin?" sel":""),o.textContent=a,o.onclick=()=>{Y.focusMin=a,Rt.set("focusMin",a),Wi()},i.appendChild(o)}Ln(st("segGrow"),[["tree","Trees"],["flower","Flowers"]],Y.grow,a=>{Y.grow=a,Rt.set("grow",a),Wi()}),Ln(st("segClim"),ar[lc()].map((a,o)=>[o,a]),Na(),a=>{Y.clim=a,Wi()});let t=Y.grow==="flower",e=Uu(),n=Fu(),s=st("kinds");s.innerHTML="",_u(s,-1,"Random",null,n,a=>{Y.choice[Aa()]=a,Rt.set("choice",Y.choice),Wi()});for(let a of e)_u(s,a,Du(t,a),et.thumb(t?"flower":"tree",a),n,o=>{Y.choice[Aa()]=o,Rt.set("choice",Y.choice),Wi()});st("kindNote").textContent=e.length?n<0?"Random can find new kinds; longer focus makes rare ones likelier.":"":"Random finds new kinds. Kinds you have found can be picked here.";let r=Lx(lc(),Y.focusMin);Y.spot=r,st("whatText").textContent=Dx(),st("whereText").textContent=r?r.here?`Here, in ${r.t.name}`:`The nearest free ground, in ${r.t.name}`:"No room left for this: add land on the Map",st("bStart").disabled=!r}st("bFocus").onclick=()=>{if(Y.showcase){Dn("This is the showcase: switch to Mine in the Menu to plant",2400);return}Y.clim=null,Wi(),Ds("sFocus")};var bt=null;function Is(i=performance.now()){return bt?bt.acc+(bt.runFrom!=null?i-bt.runFrom:0):0}var cc=null;async function zu(){try{cc=await navigator.wakeLock?.request("screen")}catch{}}st("bStart").onclick=()=>{let i=Y.spot;i&&(Qn(),ku({g:[i.t.gx,i.t.gz],a:i.area,kind:lc(),bio:Na(),min:Y.focusMin,seed:Math.random()*2147483647|0,main:Fu(),acc:0}))};function Ua(){bt&&!bt.done&&Rt.set("focus",{...bt.P,acc:Is()})}function ku(i){let t=wx(i.g[0],i.g[1]);if(t<0)return Rt.set("focus",null),!1;if(i.yaw==null){let e=et.areaCentre(t,i.a);i.yaw=et.bestYaw(e.x,e.z,i.kind?2.5:4)}return Ht.gardenStart(t,i.a,i.kind,i.bio,i.min,i.seed,i.yaw+Math.PI)?(i.main>=0&&Ht.gardenSetMain(i.main),bt={P:i,total:i.min*6e4,acc:i.acc||0,runFrom:performance.now(),done:!1,saved:{...et.goal},lastSync:-1},Ht.gardenUpdate(bt.acc/6e4),et.syncGarden(Ht.plants()),Ua(),Y.page="focus",st("forest").classList.remove("on"),st("focus").classList.add("on"),st("fOf").textContent=`of ${i.min} min`,st("fNote").textContent=Ou(),Bu(!0),et.occlude=!0,bt.lamp=et.night>.35,et.showLamp(bt.lamp,bt.view),Tn(!0),zu(),Fa(),!0):(Rt.set("focus",null),Dn("No room there any more"),!1)}function Mu(){return Ht.plants().find(i=>i.flags&128&&!(i.flags&4))}function Ou(){let i=bt.P.kind===1,t=i&&Vu()||Mu(),e=t?Du(i,t.sp):i?"Flowers":"A tree";return i?`${e} coming up here`:`${e} growing here`}function Bu(i){let t=Ht.gardenView();bt.view=t;let e=et.goal,n=Vu(t);if(t.flower){let s=n?Ht.patchSize(n.sp,n.minutes,n.seed).r:.8,r=n?et.flowers.kinds[n.sp].height:.4;Object.assign(e,{tx:t.x,tz:t.z,dist:2.4+2.2*s+2*r,pitch:.72,lift:.3*r})}else{let s=2.6+1.8*t.h;Object.assign(e,{tx:t.x,tz:t.z,dist:s,pitch:.5,lift:.4*t.h})}i&&(e.yaw=bt.P.yaw),et.clearing(t.x,t.z,t.flower?0:.25+.06*t.h)}function Vu(i=Ht.gardenView()){return Ht.plants().find(t=>t.flags&128&&Math.abs(t.x-i.x)<.02&&Math.abs(t.z-i.z)<.02)}var or=null;function Fa(){clearTimeout(or),!(!bt||bt.runFrom==null)&&(or=setTimeout(()=>{bt&&!bt.done&&Is()>=bt.total?Hu():Fa()},Math.max(50,bt.total-Is()+30)))}document.addEventListener("visibilitychange",()=>{if(!bt||bt.done)return;let i=performance.now();document.hidden?(bt.runFrom!=null&&(bt.acc+=i-bt.runFrom,bt.runFrom=null),clearTimeout(or),Ua()):(bt.runFrom=i,zu(),Fa())});addEventListener("pagehide",Ua);function Nx(i){let t=Is(i),e=Math.min(1,t/bt.total),n=Math.floor(Math.min(t,bt.total)/1e3);if(st("fElapsed").textContent=`${String(Math.floor(n/60)).padStart(2,"0")}:${String(n%60).padStart(2,"0")}`,st("fPct").textContent=Math.floor(e*100)+"%",st("fBar").style.width=(e*100).toFixed(1)+"%",i-bt.lastSync>200){bt.lastSync=i;let s=bt.view&&bt.view.x+","+bt.view.z;Ht.gardenUpdate(t/6e4),et.syncGarden(Ht.plants());let r=Ht.gardenView();r.x+","+r.z!==s&&(Bu(!1),st("fNote").textContent=Ou(),bt.lamp&&et.showLamp(!0,bt.view)),i-(bt.lastSave||0)>5e3&&(bt.lastSave=i,Ua())}!bt.done&&t>=bt.total&&Hu()}function Hu(){if(!bt||bt.done)return;bt.done=!0,clearTimeout(or),bt.runFrom!=null&&(bt.acc+=performance.now()-bt.runFrom,bt.runFrom=null),ef();let i=Ea(),t=Qs(Cs()),e=Cs()>=3;Ht.gardenUpdate(bt.P.min+1);let n=Ht.plants().filter(h=>h.flags&128),s=n.find(h=>!(h.flags&4));Ht.gardenFinish(Math.floor(Date.now()/1e3)),et.syncGarden(Ht.plants()),bx(),Rt.set("focus",null),Y.totalMs+=bt.total,Rt.set("totalMs",Y.totalMs),Y.sessions.push({t:Date.now(),m:bt.P.min,k:bt.P.kind,sp:s?s.sp:-1}),Rt.set("sessions",Y.sessions.slice(-2e3)),et.occlude=!1,et.clearing(0,0,0);let r=Ea(),a=[];for(let[h]of r.t)i.t.has(h)||a.push(et.species[h].name);for(let[h]of r.f)i.f.has(h)||a.push(et.flowers.kinds[h].name);Object.assign(et.goal,{dist:26,pitch:.85,lift:0}),Zx();let o=Ux(bt.P.kind===1,n),c=Qs(Cs())>t?t?" Another deer has joined the herd.":" A deer has come to live in your forest.":!e&&Cs()>=3?" Birds have started to visit.":"";setTimeout(()=>{st("doneTitle").textContent=a.length?"A new kind!":"Planted",st("doneText").textContent=`${o} \xB7 ${bt.P.min} min.`+(a.length?` ${a.join(", ")} ${a.length>1?"are":"is"} new in your album.`:" It now stands in your forest.")+c,Ds("sDone")},2600)}function Ux(i,t){if(i){let s=[...new Set(t.map(r=>et.flowers.kinds[r.sp].name))];return t.length>1?`${t.length} flower patches (${s.join(", ")})`:`A patch of ${s[0]}`}let e=t.find(s=>!(s.flags&4)),n=t.length-1;return(e?et.species[e.sp].name:"A tree")+(n>0?` with ${n} shrub${n>1?"s":""}`:"")}st("bDone").onclick=()=>{Qn(),Gu()};function Gu(){bt=null,cc?.release?.(),cc=null,Y.page="forest",et.occlude=!1,et.showLamp(!1),et.clearing(0,0,0),st("focus").classList.remove("on"),st("forest").classList.add("on"),et.goal.lift=0,et.goal.dist<30&&(et.goal.dist=40,et.goal.pitch=.6),La(),Tn(!0)}var Ra=null,Wu=0,lr=st("bGive");lr.addEventListener("pointerdown",i=>{lr.setPointerCapture(i.pointerId),Wu=performance.now(),Ra=requestAnimationFrame(Xu)});function Xu(){let i=(performance.now()-Wu)/2e3;if(st("giveFill").style.width=Math.min(100,i*100)+"%",i>=1){za(),Fx();return}Ra=requestAnimationFrame(Xu)}function za(){cancelAnimationFrame(Ra),Ra=null,st("giveFill").style.width="0"}lr.addEventListener("pointerup",za);lr.addEventListener("pointercancel",za);lr.addEventListener("pointerleave",za);function Fx(){bt&&(clearTimeout(or),Ht.gardenAbandon(),et.syncGarden(Ht.plants()),Rt.set("focus",null),Dn(bt.P.kind?"The flowers are gone":"The sapling is gone"),Gu())}var wu=["Lowland","Low hills","Upland","Highland"];Y.albumTab="tree";var sr=[],Ca=0,zx="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";function kx(i,t,e,n){sr.push([i,t,e,n]),Ca||(Ca=requestAnimationFrame(qu))}function qu(){Ca=0;let i=performance.now();for(;sr.length&&performance.now()-i<12;){let[t,e,n,s]=sr.shift();t.isConnected&&(t.src=et.thumb(e,n,s))}sr.length&&(Ca=requestAnimationFrame(qu))}function Ox(i){if(i==="flower")return et.flowers.kinds.map(e=>({id:e.f,fl:!0,name:e.name,cn:e.cn,clim:[e.biome],rar:e.rarity})).sort((e,n)=>e.clim[0]-n.clim[0]||e.rar-n.rar);let t=i==="shrub";return et.species.filter(e=>e.shrub===t).map(e=>({id:e.sp,fl:!1,shrub:t,name:e.name,cn:e.cn,clim:[0,1,2].filter(n=>e.biomes>>n&1),rar:e.rarity})).sort((e,n)=>e.clim[0]-n.clim[0]||e.rar-n.rar||e.id-n.id)}function Yu(){let i=Ea(),t=et.species.length,e=et.flowers.kinds.length;st("albumCount").textContent=`${i.t.size+i.f.size} of ${t+e} found`,Ln(st("segAlbum"),[["tree","Trees"],["shrub","Shrubs"],["flower","Flowers"]],Y.albumTab,r=>{Y.albumTab=r,Yu()});let n=st("albumGrid");n.innerHTML="",sr=[];let s=-1;for(let r of Ox(Y.albumTab)){if(r.clim[0]!==s){s=r.clim[0];let h=document.createElement("div");h.className="ghead",h.textContent=ar[r.fl?1:0][s],n.appendChild(h)}let a=(r.fl?i.f:i.t).get(r.id)||0,o=document.createElement("button");o.className="cell hit"+(a?"":" unk");let l=new Image;l.alt="",l.src=zx,o.appendChild(l),kx(l,r.fl?"flower":"tree",r.id,!a);let c=document.createElement("span");if(c.textContent=a?r.name:"?",o.appendChild(c),a){let h=document.createElement("b");h.textContent=a,o.appendChild(h)}o.onclick=()=>Bx(r,a),n.appendChild(o)}st("albumDetail").classList.remove("on")}function Bx(i,t){let e=st("albumDetail");st("kImg").src=et.thumb(i.fl?"flower":"tree",i.id,!t),st("kName").textContent=t?i.name:"Not found yet",st("kCn").textContent=t?i.cn:"";let n=i.clim.map(s=>ar[i.fl?1:0][s]).join(" \xB7 ");st("kInfo").textContent=t?`${yu[i.rar]||""} ${i.fl?"flower":i.shrub?"shrub":"tree"} \xB7 ${n}. You have grown ${t}${i.fl?t>1?" patches":" patch":""}.`:`${yu[i.rar]||""} \xB7 ${n}. Grow ${i.fl?"flowers":i.shrub?"shrubs (under 20 min)":"trees (20 min or more)"} with Random in this climate to find it${i.rar?"; longer focus makes it likelier":""}.`,st("kGrow").style.display=t&&!Y.showcase?"":"none",st("kGrow").onclick=()=>{Y.grow=i.fl?"flower":"tree";let s=Nu();Y.clim=i.clim.includes(s)?s:i.clim[0],!i.fl&&i.shrub&&Y.focusMin>=20&&(Y.focusMin=15),!i.fl&&!i.shrub&&Y.focusMin<20&&(Y.focusMin=25),Rt.set("focusMin",Y.focusMin),Rt.set("grow",Y.grow),Y.choice[Aa()]=i.id,Rt.set("choice",Y.choice),Wi(),Ds("sFocus")},e.classList.add("on")}st("kBack").onclick=()=>st("albumDetail").classList.remove("on");st("bAlbum").onclick=()=>{Yu(),Ds("sAlbum")};st("bAlbumClose").onclick=Qn;var bu=[[3,2],[2,1],[1,1],[0,1],[3,2],[0,1],[3,2],[0,1]],en=16,jn=null,vn=!1,Xi=-1,rr=new Map;function Vx(i){let t=i.gx+","+i.gz+":"+i.templ+":"+Y.plants.length;if(rr.has(t))return rr.get(t);let e=32,n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d"),r=s.createImageData(e,e),a=[[.36,.66,.24],[.4,.64,.28],[.31,.53,.36]][i.biome]||[.4,.64,.28];for(let o=0;o<e;o++)for(let l=0;l<e;l++){let c=i.gx*32+l+.5,h=i.gz*32+o+.5,u=et.groundY(c,h),f=et.surfaceY(c,h),d=et.at(c,h),g;if(f>u+.04){let m=Math.min(1,(f-u)/1.5);g=[.38-.2*m,.62-.22*m,.78-.12*m]}else{let m=Math.max(-1,Math.min(1,(et.groundY(c-1,h-1)-u)*.9)),p=d?Math.max(0,Math.min(1,(d.soil-.1)*2.5+(et.slope(c,h)-.7))):0;g=a.map((x,_)=>(x*(1-p)+[.55,.54,.5][_]*p)*(1+.05*(u-8)*.25)*(1-.28*m))}let v=(o*e+l)*4;r.data[v]=g[0]*255,r.data[v+1]=g[1]*255,r.data[v+2]=g[2]*255,r.data[v+3]=255}s.putImageData(r,0,0),s.fillStyle="rgba(20,52,24,.85)";for(let o of Ht.plants())o.tile===i.i&&!(o.flags&1)&&s.fillRect(Math.floor(o.x-i.gx*32),Math.floor(o.z-i.gz*32),1,1);s.fillStyle="rgba(236,140,190,.9)";for(let o of Ht.plants())o.tile===i.i&&o.flags&1&&s.fillRect(Math.floor(o.x-i.gx*32),Math.floor(o.z-i.gz*32),1,1);return rr.set(t,n),n}var Pa=(i,t)=>et.land.tiles.find(e=>e.gx===i&&e.gz===t);function Ku(i,t){return i<0||t<0||i>=en||t>=en||Pa(i,t)?!1:[[1,0],[-1,0],[0,1],[0,-1]].some(([e,n])=>Pa(i+e,t+n))}var Hx=(i,t)=>[0,1,2,3,4,5,6,7].filter(e=>Ht.fits(i,t,e));function Gx(){return Math.floor($e.w>$e.h?Math.min($e.h-100,$e.w-330,460):Math.min($e.w-68,460))}var Jn={x0:0,z0:0,n:en};function Wx(){let i=et.land.tiles;if(!i.length)return{x0:0,z0:0,n:en};let t=Math.min(...i.map(a=>a.gx))-2,e=Math.max(...i.map(a=>a.gx))+2,n=Math.min(...i.map(a=>a.gz))-2,s=Math.max(...i.map(a=>a.gz))+2,r=Math.min(en,Math.max(7,e-t+1,s-n+1));return t=Math.max(0,Math.min(en-r,Math.round((t+e+1-r)/2))),n=Math.max(0,Math.min(en-r,Math.round((n+s+1-r)/2))),{x0:t,z0:n,n:r}}function $u(){Jn=Wx();let i=st("mapCv"),t=Gx(),e=Math.min(3,devicePixelRatio||1),n=t/Jn.n;i.style.width=i.style.height=t+"px",i.nextElementSibling.style.height=$e.w>$e.h?t+"px":"",i.width=i.height=Math.round(t*e);let s=i.getContext("2d");s.setTransform(e,0,0,e,0,0),s.imageSmoothingEnabled=!1,s.fillStyle="#0d1412",s.fillRect(0,0,t,t),s.strokeStyle="rgba(255,255,255,.06)",s.lineWidth=1,s.translate(-Jn.x0*n,-Jn.z0*n);for(let o=1;o<en;o++)s.beginPath(),s.moveTo(o*n,0),s.lineTo(o*n,en*n),s.moveTo(0,o*n),s.lineTo(en*n,o*n),s.stroke();for(let o of et.land.tiles)s.drawImage(Vx(o),o.gx*n,o.gz*n,n,n);if(!Y.showcase&&!vn){s.setLineDash([3,3]),s.strokeStyle="rgba(200,240,190,.45)",s.fillStyle="rgba(200,240,190,.7)",s.font=`${Math.round(n*.6)}px -apple-system,sans-serif`,s.textAlign="center",s.textBaseline="middle";for(let o=0;o<en;o++)for(let l=0;l<en;l++)Ku(l,o)&&(s.strokeRect(l*n+2.5,o*n+2.5,n-5,n-5),s.fillText("+",l*n+n/2,o*n+n/2+1));s.setLineDash([])}let r=et.goal.tx/32*n,a=et.goal.tz/32*n;s.fillStyle="#fff",s.beginPath(),s.arc(r,a,Math.max(2.5,n*.12),0,7),s.fill(),jn&&(s.strokeStyle="#ffe27a",s.lineWidth=2,s.strokeRect(jn[0]*n+1,jn[1]*n+1,n-2,n-2)),Zu()}function Zu(){let i=st("mapPanel");i.innerHTML="";let t=(l,c,h)=>{let u=document.createElement(l);return c&&(u.className=c),h!=null&&(u.textContent=h),i.appendChild(u),u};if(vn&&t("div","small big","Choose the land for your forest. You can add more land next to it later, on the Map."),!jn){t("div","small big",Y.showcase?"The showcase world. Tap a tile to go there.":"Tap a tile to go there, or a + to add land next to yours.");return}let[e,n]=jn,s=Pa(e,n);if(s&&!vn){t("h4","",s.name);let[l]=bu[s.templ]||[0],c=Ht.plants().filter(f=>f.tile===s.i),h=c.filter(f=>!(f.flags&1)).length;t("div","small big",`${wu[l]} \xB7 ${ar[0][s.biome]} \xB7 ${h} trees and shrubs${c.length-h?`, ${c.length-h} flower patches`:""}`);let u=t("button","primary go hit","Go there");u.onclick=()=>{Qn(),Object.assign(et.goal,{tx:s.gx*32+16,tz:s.gz*32+16,dist:Math.max(et.goal.dist,34),lift:0})};return}let r=vn?[0,1,2,3,4,5,6,7]:Hx(e,n);if(!r.length){t("div","small big","No style of land fits here (the neighbours are too high or too low).");return}r.includes(Xi)||(Xi=r.includes(2)?2:r[0]),t("h4","",vn?"Your first land":"New land here");let a=t("div","styles");for(let l of r){let[c,h]=bu[l],u=document.createElement("button");u.className="hit"+(l===Xi?" sel":""),u.innerHTML="<b></b><span></span>",u.children[0].textContent=Ht.templName(l),u.children[1].textContent=`${wu[c]} \xB7 ${ar[0][h]}`,u.onclick=()=>{Xi=l,Zu()},a.appendChild(u)}let o=t("button","primary go hit",vn?"Start here":"Add this land");o.onclick=()=>Xx(e,n,Xi)}function Xx(i,t,e){let n=Math.random()*65535|0|1,s=vn;s?(Y.world=[[i,t,e,n]],vn=!1,Rt.set("firstDone",!0)):Y.world.push([i,t,e,n]),Rt.set("world",Y.world),Qn(),qx(!s),Object.assign(et.goal,{tx:i*32+16,tz:t*32+16,dist:44,pitch:.6,lift:0}),Dn(`${Ht.templName(e)} added`,1800)}function qx(i){et.resetPlants(),rr.clear(),Sa(Y.world),et.setWorld(i),uc(),et.syncGarden(Ht.plants()),La()}st("mapCv").addEventListener("pointerdown",i=>{let t=st("mapCv"),e=t.getBoundingClientRect(),n=t.offsetWidth,[s,r]=ir(i.clientX-(e.left+e.width/2),i.clientY-(e.top+e.height/2)),a=Jn.x0+Math.floor((s+n/2)/n*Jn.n),o=Jn.z0+Math.floor((r+n/2)/n*Jn.n);a<0||o<0||a>=en||o>=en||vn||(Pa(a,o)||!Y.showcase&&Ku(a,o)?(jn=[a,o],Xi=-1):jn=null,$u())});function Ju(i=!1){if(vn=i,i)jn=[Y.world[0][0],Y.world[0][1]];else{let t=et.areaAt(et.goal.tx,et.goal.tz);jn=t?[t.t.gx,t.t.gz]:null}Xi=i?Y.world[0][2]:-1,st("mapTitle").textContent=i?"Welcome to Focus Forest":"Map",Ds("sMap"),$u()}st("bMap").onclick=()=>Ju(!1);st("bMapClose").onclick=()=>{vn&&(vn=!1,Rt.set("firstDone",!0)),Qn()};function ju(){return{app:"Focus Forest",v:rc,saved:new Date().toISOString(),world:Y.world,plants:Y.plants,totalMs:Y.totalMs,sessions:Y.sessions,choice:Y.choice}}async function Yx(){let i=`focus-forest-${new Date().toISOString().slice(0,10)}.json`,t=new Blob([JSON.stringify(ju())],{type:"application/json"});try{let n=new File([t],i,{type:"application/json"});if(navigator.canShare?.({files:[n]})){await navigator.share({files:[n]}),Rt.set("lastBackup",Date.now()),Dn("Saved a copy");return}}catch(n){if(n.name==="AbortError")return}let e=document.createElement("a");e.href=URL.createObjectURL(t),e.download=i,document.body.appendChild(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3),Rt.set("lastBackup",Date.now()),Dn("Saved a copy")}var ka=null;async function Kx(i){let t=null;try{t=JSON.parse(await i.text())}catch{}if(!t||t.app!=="Focus Forest"||!Array.isArray(t.world)||!Array.isArray(t.plants)||!t.world.length){Dn("That is not a Focus Forest copy",2200);return}ka=t,gn()}function $x(){let i=ka;i&&(Rt.set("before-restore",ju()),Rt.set("world",i.world),Rt.set("plants",i.plants),Rt.set("totalMs",i.totalMs||0),Rt.set("sessions",i.sessions||[]),Rt.set("choice",i.choice||{}),Rt.set("focus",null),Rt.set("firstDone",!0),location.reload())}st("bBackup").onclick=Yx;st("bRestore").onclick=()=>st("fileIn").click();st("fileIn").onchange=i=>{let t=i.target.files[0];i.target.value="",t&&Kx(t)};st("bRestoreYes").onclick=$x;st("bRestoreNo").onclick=()=>{ka=null,gn()};navigator.storage?.persist?.().catch(()=>{});var Ls=!1,Qu=null;st("bDark").onclick=()=>{Ls=!0,st("dark").classList.add("on"),Y.sleep==="dim"&&tf()};function tf(){if(!Ls)return;let i=st("dimText");i.textContent=Math.floor(Is()/6e4)+" min",i.style.left=40+Math.random()*(innerWidth-140)+"px",i.style.top=innerHeight*.55+Math.random()*innerHeight*.3+"px",Qu=setTimeout(tf,6e4-Is()%6e4+50)}function ef(){Ls&&(Ls=!1,clearTimeout(Qu),st("dark").classList.remove("on"),st("dimText").textContent="",mc())}st("dark").addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),ef()});var Zn=null;addEventListener("pointerdown",()=>{if(Zn)Zn.state==="suspended"&&Zn.resume();else try{Zn=new(window.AudioContext||window.webkitAudioContext)}catch{}},{capture:!0});function Zx(){if(!Zn)return;let i=Zn.currentTime;[[784,0],[988,.18],[1319,.36]].forEach(([t,e])=>{let n=Zn.createOscillator(),s=Zn.createGain();n.type="sine",n.frequency.value=t,s.gain.setValueAtTime(0,i+e),s.gain.linearRampToValueAtTime(.18,i+e+.02),s.gain.exponentialRampToValueAtTime(.001,i+e+1.2),n.connect(s).connect(Zn.destination),n.start(i+e),n.stop(i+e+1.3)})}var cr=performance.now(),ic=0,sc=cr;var nr=0,wa=0,ba=0,Ia=performance.now()+6e3;et.setLightQ(0);var Jx=Rt.get("guard",!0);function jx(i,t){if(!Jx||i<Ia||t>.09){nr=0,wa=0;return}if(nr+=t,wa++,nr<2)return;let e=wa/nr;nr=0,wa=0,ba=e<54?ba+1:0,ba>=2&&et.lightQ<3&&(et.setLightQ(et.lightQ+1),ba=0,Ia=i+3e3)}window.addEventListener("resize",()=>{Ia=performance.now()+4e3});var hc=!1;function mc(){!hc&&!Ls&&!document.hidden&&(hc=!0,cr=performance.now(),Ia=cr+3e3,requestAnimationFrame(nf))}document.addEventListener("visibilitychange",mc);function nf(i){if(Ls||document.hidden){hc=!1;return}requestAnimationFrame(nf);let t=Math.min(.1,(i-cr)/1e3);if(cr=i,bt&&!bt.done&&(Nx(i),Ze.size===0&&(et.goal.yaw+=t*.035)),Rx(i),et.update(t,i/1e3),ic++,jx(i,t),i-sc>500){fc(),bt&&!bt.done&&!bt.lamp&&et.night>.35&&(bt.lamp=!0,et.showLamp(!0,bt.view));let e=Ht.tileAt(et.cam.tx,et.cam.tz),n=e>=0?et.land.tiles.find(r=>r.i===e):null,s=n?n.name:"";st("tileName").textContent!==s&&(st("tileName").textContent=s),Y.showFps&&(st("fps").textContent=`${Math.round(ic*1e3/(i-sc))} fps \xB7 frame ${(et.gpuMs||0).toFixed(1)} ms of 16.7 \xB7 light ${["full","-1","-2","-3"][et.lightQ]} \xB7 ${et.size[0]}\xD7${et.size[1]}`),ic=0,sc=i}}Tn(!1);mc();if("serviceWorker"in navigator&&(location.hostname.endsWith("github.io")||location.search.includes("sw"))){navigator.serviceWorker.register("sw.js").catch(()=>{});let i=!1,t=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{i=t}),document.addEventListener("visibilitychange",()=>{i&&!document.hidden&&!bt&&!document.querySelector(".sheet.on")&&location.reload()})}if(!Rt.get("firstDone",!1)&&!Y.plants.length)setTimeout(()=>Ju(!0),500);else{let i=Rt.get("focus",null);i&&ku(i)&&Dn("Your focus goes on",2200)}window.__ff={S:Y,scene:et,core:Ht,relayout:Tn,loadWorld:Tu,Group:Hi,get F(){return bt},MV:()=>Jn,skip(i){bt&&(bt.acc+=i,Fa())}};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
