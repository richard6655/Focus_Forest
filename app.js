var Ll="170";var df=0,Sc=1,pf=2;var bh=1,mf=2,Vn=3,fi=0,Ke=1,Ee=2,hi=0,ls=1,Hs=2,Ec=3,Tc=4,gf=5,Li=100,vf=101,xf=102,yf=103,_f=104,Mf=200,wf=201,bf=202,Sf=203,vo=204,xo=205,Ef=206,Tf=207,Af=208,Rf=209,Cf=210,Pf=211,If=212,Lf=213,Df=214,yo=0,_o=1,Mo=2,fs=3,wo=4,bo=5,So=6,Eo=7,Sh=0,Nf=1,Uf=2,ui=0,Ff=1,kf=2,zf=3,Of=4,Bf=5,Vf=6,Gf=7;var Eh=300,ds=301,ps=302,To=303,Ao=304,ia=306,Ro=1e3,Ui=1001,Co=1002,Fe=1003,Wf=1004;var pr=1005;var Ye=1006,Ba=1007;var Fi=1008;var qn=1009,Th=1010,Ah=1011,Xs=1012,Dl=1013,mn=1014,Wn=1015,Vi=1016,Nl=1017,Ul=1018,ms=1020,Rh=35902,Ch=1021,Ph=1022,bn=1023,Ih=1024,Lh=1025,cs=1026,gs=1027,Dh=1028,Fl=1029,Nh=1030,kl=1031;var zl=1033,Fr=33776,kr=33777,zr=33778,Or=33779,Po=35840,Io=35841,Lo=35842,Do=35843,No=36196,Uo=37492,Fo=37496,ko=37808,zo=37809,Oo=37810,Bo=37811,Vo=37812,Go=37813,Wo=37814,Ho=37815,Xo=37816,qo=37817,Yo=37818,Ko=37819,$o=37820,Zo=37821,Br=36492,Jo=36494,jo=36495,Uh=36283,Qo=36284,tl=36285,el=36286;var Vr=2300,nl=2301,Va=2302,Ac=2400,Rc=2401,Cc=2402;var Hf=3200,Xf=3201;var qf=0,Yf=1,li="",pn="srgb",gi="srgb-linear",sa="linear",ve="srgb";var Yi=7680;var Pc=519,Kf=512,$f=513,Zf=514,Fh=515,Jf=516,jf=517,Qf=518,t0=519,Ic=35044,vi=35048;var Lc="300 es",Hn=2e3,Gr=2001,di=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Xe=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ga=Math.PI/180,il=180/Math.PI;function $s(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Xe[i&255]+Xe[i>>8&255]+Xe[i>>16&255]+Xe[i>>24&255]+"-"+Xe[t&255]+Xe[t>>8&255]+"-"+Xe[t>>16&15|64]+Xe[t>>24&255]+"-"+Xe[e&63|128]+Xe[e>>8&255]+"-"+Xe[e>>16&255]+Xe[e>>24&255]+Xe[n&255]+Xe[n>>8&255]+Xe[n>>16&255]+Xe[n>>24&255]).toLowerCase()}function nn(i,t,e){return Math.max(t,Math.min(e,i))}function e0(i,t){return(i%t+t)%t}function Wa(i,t,e){return(1-e)*i+e*t}function Fs(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function en(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var re=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},jt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],d=n[5],g=n[8],v=s[0],m=s[3],p=s[6],x=s[1],_=s[4],y=s[7],P=s[2],S=s[5],E=s[8];return r[0]=a*v+o*x+l*P,r[3]=a*m+o*_+l*S,r[6]=a*p+o*y+l*E,r[1]=c*v+h*x+u*P,r[4]=c*m+h*_+u*S,r[7]=c*p+h*y+u*E,r[2]=f*v+d*x+g*P,r[5]=f*m+d*_+g*S,r[8]=f*p+d*y+g*E,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,d=c*r-a*l,g=e*u+n*f+s*d;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=d*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Ha.makeScale(t,e)),this}rotate(t){return this.premultiply(Ha.makeRotation(-t)),this}translate(t,e){return this.premultiply(Ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Ha=new jt;function kh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Wr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function n0(){let i=Wr("canvas");return i.style.display="block",i}var Dc={};function Vs(i){i in Dc||(Dc[i]=!0,console.warn(i))}function i0(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function s0(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function r0(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var le={enabled:!0,workingColorSpace:gi,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===ve&&(i.r=Xn(i.r),i.g=Xn(i.g),i.b=Xn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===ve&&(i.r=hs(i.r),i.g=hs(i.g),i.b=hs(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===li?sa:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Xn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function hs(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Nc=[.64,.33,.3,.6,.15,.06],Uc=[.2126,.7152,.0722],Fc=[.3127,.329],kc=new jt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),zc=new jt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);le.define({[gi]:{primaries:Nc,whitePoint:Fc,transfer:sa,toXYZ:kc,fromXYZ:zc,luminanceCoefficients:Uc,workingColorSpaceConfig:{unpackColorSpace:pn},outputColorSpaceConfig:{drawingBufferColorSpace:pn}},[pn]:{primaries:Nc,whitePoint:Fc,transfer:ve,toXYZ:kc,fromXYZ:zc,luminanceCoefficients:Uc,outputColorSpaceConfig:{drawingBufferColorSpace:pn}}});var Ki,sl=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ki===void 0&&(Ki=Wr("canvas")),Ki.width=t.width,Ki.height=t.height;let n=Ki.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ki}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Wr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Xn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Xn(e[n]/255)*255):e[n]=Xn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},a0=0,Hr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:a0++}),this.uuid=$s(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Xa(s[a].image)):r.push(Xa(s[a]))}else r=Xa(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Xa(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?sl.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var o0=0,cn=class i extends di{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=Ui,s=Ui,r=Ye,a=Fi,o=bn,l=qn,c=i.DEFAULT_ANISOTROPY,h=li){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:o0++}),this.uuid=$s(),this.name="",this.source=new Hr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new re(0,0),this.repeat=new re(1,1),this.center=new re(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new jt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==Eh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ro:t.x=t.x-Math.floor(t.x);break;case Ui:t.x=t.x<0?0:1;break;case Co:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ro:t.y=t.y-Math.floor(t.y);break;case Ui:t.y=t.y<0?0:1;break;case Co:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};cn.DEFAULT_IMAGE=null;cn.DEFAULT_MAPPING=Eh;cn.DEFAULT_ANISOTROPY=1;var Le=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],d=l[5],g=l[9],v=l[2],m=l[6],p=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+d+p-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,y=(d+1)/2,P=(p+1)/2,S=(h+f)/4,E=(u+v)/4,A=(g+m)/4;return _>y&&_>P?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=S/n,r=E/n):y>P?y<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(y),n=S/s,r=A/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=E/r,s=A/r),this.set(n,s,r,e),this}let x=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(x)<.001&&(x=1),this.x=(m-g)/x,this.y=(u-v)/x,this.z=(f-h)/x,this.w=Math.acos((c+d+p-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},rl=class extends di{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new Le(0,0,t,e),this.scissorTest=!1,this.viewport=new Le(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ye,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new cn(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Hr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Ge=class extends rl{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Xr=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var al=class extends cn{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Fe,this.minFilter=Fe,this.wrapR=Ui,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Cn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],d=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=d,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==d||h!==g){let m=1-o,p=l*f+c*d+h*g+u*v,x=p>=0?1:-1,_=1-p*p;if(_>Number.EPSILON){let P=Math.sqrt(_),S=Math.atan2(P,p*x);m=Math.sin(m*S)/P,o=Math.sin(o*S)/P}let y=o*x;if(l=l*m+f*y,c=c*m+d*y,h=h*m+g*y,u=u*m+v*y,m===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],d=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*d-c*f,t[e+1]=l*g+h*f+c*u-o*d,t[e+2]=c*g+h*d+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*d,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),d=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"YXZ":this._x=f*h*u+c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"ZXY":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u-f*d*g;break;case"ZYX":this._x=f*h*u-c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u+f*d*g;break;case"YZX":this._x=f*h*u+c*d*g,this._y=c*d*u+f*h*g,this._z=c*h*g-f*d*u,this._w=c*h*u-f*d*g;break;case"XZY":this._x=f*h*u-c*d*g,this._y=c*d*u-f*h*g,this._z=c*h*g+f*d*u,this._w=c*h*u+f*d*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let d=.5/Math.sqrt(f+1);this._w=.25/d,this._x=(h-l)*d,this._y=(r-c)*d,this._z=(a-s)*d}else if(n>o&&n>u){let d=2*Math.sqrt(1+n-o-u);this._w=(h-l)/d,this._x=.25*d,this._y=(s+a)/d,this._z=(r+c)/d}else if(o>u){let d=2*Math.sqrt(1+o-n-u);this._w=(r-c)/d,this._x=(s+a)/d,this._y=.25*d,this._z=(l+h)/d}else{let d=2*Math.sqrt(1+u-n-o);this._w=(a-s)/d,this._x=(r+c)/d,this._y=(l+h)/d,this._z=.25*d}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(nn(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let d=1-e;return this._w=d*a+e*this._w,this._x=d*n+e*this._x,this._y=d*s+e*this._y,this._z=d*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Oc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Oc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return qa.copy(this).projectOnVector(t),this.sub(qa)}reflect(t){return this.sub(qa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(nn(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},qa=new D,Oc=new Cn,ki=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(_n.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(_n.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=_n.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,_n):_n.fromBufferAttribute(r,a),_n.applyMatrix4(t.matrixWorld),this.expandByPoint(_n);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),mr.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),mr.copy(n.boundingBox)),mr.applyMatrix4(t.matrixWorld),this.union(mr)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,_n),_n.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(ks),gr.subVectors(this.max,ks),$i.subVectors(t.a,ks),Zi.subVectors(t.b,ks),Ji.subVectors(t.c,ks),ni.subVectors(Zi,$i),ii.subVectors(Ji,Zi),Ei.subVectors($i,Ji);let e=[0,-ni.z,ni.y,0,-ii.z,ii.y,0,-Ei.z,Ei.y,ni.z,0,-ni.x,ii.z,0,-ii.x,Ei.z,0,-Ei.x,-ni.y,ni.x,0,-ii.y,ii.x,0,-Ei.y,Ei.x,0];return!Ya(e,$i,Zi,Ji,gr)||(e=[1,0,0,0,1,0,0,0,1],!Ya(e,$i,Zi,Ji,gr))?!1:(vr.crossVectors(ni,ii),e=[vr.x,vr.y,vr.z],Ya(e,$i,Zi,Ji,gr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,_n).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(_n).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Fn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Fn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Fn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Fn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Fn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Fn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Fn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Fn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Fn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Fn=[new D,new D,new D,new D,new D,new D,new D,new D],_n=new D,mr=new ki,$i=new D,Zi=new D,Ji=new D,ni=new D,ii=new D,Ei=new D,ks=new D,gr=new D,vr=new D,Ti=new D;function Ya(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){Ti.fromArray(i,r);let o=s.x*Math.abs(Ti.x)+s.y*Math.abs(Ti.y)+s.z*Math.abs(Ti.z),l=t.dot(Ti),c=e.dot(Ti),h=n.dot(Ti);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var l0=new ki,zs=new D,Ka=new D,qs=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):l0.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;zs.subVectors(t,this.center);let e=zs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(zs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Ka.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(zs.copy(t.center).add(Ka)),this.expandByPoint(zs.copy(t.center).sub(Ka))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},kn=new D,$a=new D,xr=new D,si=new D,Za=new D,yr=new D,Ja=new D,ol=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,kn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=kn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(kn.copy(this.origin).addScaledVector(this.direction,e),kn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){$a.copy(t).add(e).multiplyScalar(.5),xr.copy(e).sub(t).normalize(),si.copy(this.origin).sub($a);let r=t.distanceTo(e)*.5,a=-this.direction.dot(xr),o=si.dot(this.direction),l=-si.dot(xr),c=si.lengthSq(),h=Math.abs(1-a*a),u,f,d,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,d=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),d=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),d=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),d=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy($a).addScaledVector(xr,f),d}intersectSphere(t,e){kn.subVectors(t.center,this.origin);let n=kn.dot(this.direction),s=kn.dot(kn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,kn)!==null}intersectTriangle(t,e,n,s,r){Za.subVectors(e,t),yr.subVectors(n,t),Ja.crossVectors(Za,yr);let a=this.direction.dot(Ja),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;si.subVectors(this.origin,t);let l=o*this.direction.dot(yr.crossVectors(si,yr));if(l<0)return null;let c=o*this.direction.dot(Za.cross(si));if(c<0||l+c>a)return null;let h=-o*si.dot(Ja);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ce=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,d,g,v,m){let p=this.elements;return p[0]=t,p[4]=e,p[8]=n,p[12]=s,p[1]=r,p[5]=a,p[9]=o,p[13]=l,p[2]=c,p[6]=h,p[10]=u,p[14]=f,p[3]=d,p[7]=g,p[11]=v,p[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/ji.setFromMatrixColumn(t,0).length(),r=1/ji.setFromMatrixColumn(t,1).length(),a=1/ji.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=d+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+d*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-d,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=d*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,d=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+d*o,e[1]=d+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,d=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-d,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=d*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+d,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=d*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,d=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=d*u-g,e[2]=g*u-d,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(c0,t,h0)}lookAt(t,e,n){let s=this.elements;return on.subVectors(t,e),on.lengthSq()===0&&(on.z=1),on.normalize(),ri.crossVectors(n,on),ri.lengthSq()===0&&(Math.abs(n.z)===1?on.x+=1e-4:on.z+=1e-4,on.normalize(),ri.crossVectors(n,on)),ri.normalize(),_r.crossVectors(on,ri),s[0]=ri.x,s[4]=_r.x,s[8]=on.x,s[1]=ri.y,s[5]=_r.y,s[9]=on.y,s[2]=ri.z,s[6]=_r.z,s[10]=on.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],d=n[13],g=n[2],v=n[6],m=n[10],p=n[14],x=n[3],_=n[7],y=n[11],P=n[15],S=s[0],E=s[4],A=s[8],b=s[12],M=s[1],C=s[5],I=s[9],k=s[13],z=s[2],U=s[6],N=s[10],q=s[14],G=s[3],Q=s[7],st=s[11],at=s[15];return r[0]=a*S+o*M+l*z+c*G,r[4]=a*E+o*C+l*U+c*Q,r[8]=a*A+o*I+l*N+c*st,r[12]=a*b+o*k+l*q+c*at,r[1]=h*S+u*M+f*z+d*G,r[5]=h*E+u*C+f*U+d*Q,r[9]=h*A+u*I+f*N+d*st,r[13]=h*b+u*k+f*q+d*at,r[2]=g*S+v*M+m*z+p*G,r[6]=g*E+v*C+m*U+p*Q,r[10]=g*A+v*I+m*N+p*st,r[14]=g*b+v*k+m*q+p*at,r[3]=x*S+_*M+y*z+P*G,r[7]=x*E+_*C+y*U+P*Q,r[11]=x*A+_*I+y*N+P*st,r[15]=x*b+_*k+y*q+P*at,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],d=t[14],g=t[3],v=t[7],m=t[11],p=t[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*d-n*l*d)+v*(+e*l*d-e*c*f+r*a*f-s*a*d+s*c*h-r*l*h)+m*(+e*c*u-e*o*d-r*a*u+n*a*d+r*o*h-n*c*h)+p*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],d=t[11],g=t[12],v=t[13],m=t[14],p=t[15],x=u*m*c-v*f*c+v*l*d-o*m*d-u*l*p+o*f*p,_=g*f*c-h*m*c-g*l*d+a*m*d+h*l*p-a*f*p,y=h*v*c-g*u*c+g*o*d-a*v*d-h*o*p+a*u*p,P=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,S=e*x+n*_+s*y+r*P;if(S===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let E=1/S;return t[0]=x*E,t[1]=(v*f*r-u*m*r-v*s*d+n*m*d+u*s*p-n*f*p)*E,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*p+n*l*p)*E,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*d-n*l*d)*E,t[4]=_*E,t[5]=(h*m*r-g*f*r+g*s*d-e*m*d-h*s*p+e*f*p)*E,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*p-e*l*p)*E,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*d+e*l*d)*E,t[8]=y*E,t[9]=(g*u*r-h*v*r-g*n*d+e*v*d+h*n*p-e*u*p)*E,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*p+e*o*p)*E,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*d-e*o*d)*E,t[12]=P*E,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*E,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*E,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*E,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,d=r*h,g=r*u,v=a*h,m=a*u,p=o*u,x=l*c,_=l*h,y=l*u,P=n.x,S=n.y,E=n.z;return s[0]=(1-(v+p))*P,s[1]=(d+y)*P,s[2]=(g-_)*P,s[3]=0,s[4]=(d-y)*S,s[5]=(1-(f+p))*S,s[6]=(m+x)*S,s[7]=0,s[8]=(g+_)*E,s[9]=(m-x)*E,s[10]=(1-(f+v))*E,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=ji.set(s[0],s[1],s[2]).length(),a=ji.set(s[4],s[5],s[6]).length(),o=ji.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],Mn.copy(this);let c=1/r,h=1/a,u=1/o;return Mn.elements[0]*=c,Mn.elements[1]*=c,Mn.elements[2]*=c,Mn.elements[4]*=h,Mn.elements[5]*=h,Mn.elements[6]*=h,Mn.elements[8]*=u,Mn.elements[9]*=u,Mn.elements[10]*=u,e.setFromRotationMatrix(Mn),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Hn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),d,g;if(o===Hn)d=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Gr)d=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=d,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Hn){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,d=(n+s)*h,g,v;if(o===Hn)g=(a+r)*u,v=-2*u;else if(o===Gr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-d,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},ji=new D,Mn=new ce,c0=new D(0,0,0),h0=new D(1,1,1),ri=new D,_r=new D,on=new D,Bc=new ce,Vc=new Cn,Yn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],d=s[10];switch(e){case"XYZ":this._y=Math.asin(nn(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,d),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-nn(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,d),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(nn(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,d),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-nn(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,d),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(nn(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,d));break;case"XZY":this._z=Math.asin(-nn(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,d),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Bc.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Bc,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Vc.setFromEuler(this),this.setFromQuaternion(Vc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Yn.DEFAULT_ORDER="XYZ";var qr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},u0=0,Gc=new D,Qi=new Cn,zn=new ce,Mr=new D,Os=new D,f0=new D,d0=new Cn,Wc=new D(1,0,0),Hc=new D(0,1,0),Xc=new D(0,0,1),qc={type:"added"},p0={type:"removed"},ts={type:"childadded",child:null},ja={type:"childremoved",child:null},Sn=class i extends di{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:u0++}),this.uuid=$s(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Yn,n=new Cn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ce},normalMatrix:{value:new jt}}),this.matrix=new ce,this.matrixWorld=new ce,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new qr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.multiply(Qi),this}rotateOnWorldAxis(t,e){return Qi.setFromAxisAngle(t,e),this.quaternion.premultiply(Qi),this}rotateX(t){return this.rotateOnAxis(Wc,t)}rotateY(t){return this.rotateOnAxis(Hc,t)}rotateZ(t){return this.rotateOnAxis(Xc,t)}translateOnAxis(t,e){return Gc.copy(t).applyQuaternion(this.quaternion),this.position.add(Gc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Wc,t)}translateY(t){return this.translateOnAxis(Hc,t)}translateZ(t){return this.translateOnAxis(Xc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(zn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Mr.copy(t):Mr.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Os.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?zn.lookAt(Os,Mr,this.up):zn.lookAt(Mr,Os,this.up),this.quaternion.setFromRotationMatrix(zn),s&&(zn.extractRotation(s.matrixWorld),Qi.setFromRotationMatrix(zn),this.quaternion.premultiply(Qi.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(qc),ts.child=t,this.dispatchEvent(ts),ts.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(p0),ja.child=t,this.dispatchEvent(ja),ja.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),zn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),zn.multiply(t.parent.matrixWorld)),t.applyMatrix4(zn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(qc),ts.child=t,this.dispatchEvent(ts),ts.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,t,f0),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Os,d0,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),d=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),d.length>0&&(n.animations=d),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};Sn.DEFAULT_UP=new D(0,1,0);Sn.DEFAULT_MATRIX_AUTO_UPDATE=!0;Sn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var wn=new D,On=new D,Qa=new D,Bn=new D,es=new D,ns=new D,Yc=new D,to=new D,eo=new D,no=new D,io=new Le,so=new Le,ro=new Le,Di=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),wn.subVectors(t,e),s.cross(wn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){wn.subVectors(s,e),On.subVectors(n,e),Qa.subVectors(t,e);let a=wn.dot(wn),o=wn.dot(On),l=wn.dot(Qa),c=On.dot(On),h=On.dot(Qa),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,d=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-d-g,g,d)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Bn)===null?!1:Bn.x>=0&&Bn.y>=0&&Bn.x+Bn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Bn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Bn.x),l.addScaledVector(a,Bn.y),l.addScaledVector(o,Bn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return io.setScalar(0),so.setScalar(0),ro.setScalar(0),io.fromBufferAttribute(t,e),so.fromBufferAttribute(t,n),ro.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(io,r.x),a.addScaledVector(so,r.y),a.addScaledVector(ro,r.z),a}static isFrontFacing(t,e,n,s){return wn.subVectors(n,e),On.subVectors(t,e),wn.cross(On).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return wn.subVectors(this.c,this.b),On.subVectors(this.a,this.b),wn.cross(On).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;es.subVectors(s,n),ns.subVectors(r,n),to.subVectors(t,n);let l=es.dot(to),c=ns.dot(to);if(l<=0&&c<=0)return e.copy(n);eo.subVectors(t,s);let h=es.dot(eo),u=ns.dot(eo);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(es,a);no.subVectors(t,r);let d=es.dot(no),g=ns.dot(no);if(g>=0&&d<=g)return e.copy(r);let v=d*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(ns,o);let m=h*g-d*u;if(m<=0&&u-h>=0&&d-g>=0)return Yc.subVectors(r,s),o=(u-h)/(u-h+(d-g)),e.copy(s).addScaledVector(Yc,o);let p=1/(m+v+f);return a=v*p,o=f*p,e.copy(n).addScaledVector(es,a).addScaledVector(ns,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},zh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},ai={h:0,s:0,l:0},wr={h:0,s:0,l:0};function ao(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Wt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=pn){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,le.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=le.workingColorSpace){return this.r=t,this.g=e,this.b=n,le.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=le.workingColorSpace){if(t=e0(t,1),e=nn(e,0,1),n=nn(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=ao(a,r,t+1/3),this.g=ao(a,r,t),this.b=ao(a,r,t-1/3)}return le.toWorkingColorSpace(this,s),this}setStyle(t,e=pn){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=pn){let n=zh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Xn(t.r),this.g=Xn(t.g),this.b=Xn(t.b),this}copyLinearToSRGB(t){return this.r=hs(t.r),this.g=hs(t.g),this.b=hs(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=pn){return le.fromWorkingColorSpace(qe.copy(this),t),Math.round(nn(qe.r*255,0,255))*65536+Math.round(nn(qe.g*255,0,255))*256+Math.round(nn(qe.b*255,0,255))}getHexString(t=pn){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=le.workingColorSpace){le.fromWorkingColorSpace(qe.copy(this),e);let n=qe.r,s=qe.g,r=qe.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=le.workingColorSpace){return le.fromWorkingColorSpace(qe.copy(this),e),t.r=qe.r,t.g=qe.g,t.b=qe.b,t}getStyle(t=pn){le.fromWorkingColorSpace(qe.copy(this),t);let e=qe.r,n=qe.g,s=qe.b;return t!==pn?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(ai),this.setHSL(ai.h+t,ai.s+e,ai.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(ai),t.getHSL(wr);let n=Wa(ai.h,wr.h,e),s=Wa(ai.s,wr.s,e),r=Wa(ai.l,wr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},qe=new Wt;Wt.NAMES=zh;var m0=0,vs=class extends di{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:m0++}),this.uuid=$s(),this.name="",this.blending=ls,this.side=fi,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=vo,this.blendDst=xo,this.blendEquation=Li,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Wt(0,0,0),this.blendAlpha=0,this.depthFunc=fs,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Pc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Yi,this.stencilZFail=Yi,this.stencilZPass=Yi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==ls&&(n.blending=this.blending),this.side!==fi&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==vo&&(n.blendSrc=this.blendSrc),this.blendDst!==xo&&(n.blendDst=this.blendDst),this.blendEquation!==Li&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==fs&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Pc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Yi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Yi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Yi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Yr=class extends vs{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Wt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Yn,this.combine=Sh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Ue=new D,br=new re,we=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Ic,this.updateRanges=[],this.gpuType=Wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)br.fromBufferAttribute(this,e),br.applyMatrix3(t),this.setXY(e,br.x,br.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix3(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyMatrix4(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.applyNormalMatrix(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Ue.fromBufferAttribute(this,e),Ue.transformDirection(t),this.setXYZ(e,Ue.x,Ue.y,Ue.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=Fs(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=en(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=Fs(e,this.array)),e}setX(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=Fs(e,this.array)),e}setY(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=Fs(e,this.array)),e}setZ(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=Fs(e,this.array)),e}setW(t,e){return this.normalized&&(e=en(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=en(e,this.array),n=en(n,this.array),s=en(s,this.array),r=en(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Ic&&(t.usage=this.usage),t}};var Kr=class extends we{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var $r=class extends we{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Bt=class extends we{constructor(t,e,n){super(new Float32Array(t),e,n)}},g0=0,dn=new ce,oo=new Sn,is=new D,ln=new ki,Bs=new ki,Ve=new D,De=class i extends di{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:g0++}),this.uuid=$s(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(kh(t)?$r:Kr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new jt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return dn.makeRotationFromQuaternion(t),this.applyMatrix4(dn),this}rotateX(t){return dn.makeRotationX(t),this.applyMatrix4(dn),this}rotateY(t){return dn.makeRotationY(t),this.applyMatrix4(dn),this}rotateZ(t){return dn.makeRotationZ(t),this.applyMatrix4(dn),this}translate(t,e,n){return dn.makeTranslation(t,e,n),this.applyMatrix4(dn),this}scale(t,e,n){return dn.makeScale(t,e,n),this.applyMatrix4(dn),this}lookAt(t){return oo.lookAt(t),oo.updateMatrix(),this.applyMatrix4(oo.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(is).negate(),this.translate(is.x,is.y,is.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Bt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new ki);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];ln.setFromBufferAttribute(r),this.morphTargetsRelative?(Ve.addVectors(this.boundingBox.min,ln.min),this.boundingBox.expandByPoint(Ve),Ve.addVectors(this.boundingBox.max,ln.max),this.boundingBox.expandByPoint(Ve)):(this.boundingBox.expandByPoint(ln.min),this.boundingBox.expandByPoint(ln.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new qs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(ln.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Bs.setFromBufferAttribute(o),this.morphTargetsRelative?(Ve.addVectors(ln.min,Bs.min),ln.expandByPoint(Ve),Ve.addVectors(ln.max,Bs.max),ln.expandByPoint(Ve)):(ln.expandByPoint(Bs.min),ln.expandByPoint(Bs.max))}ln.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ve.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ve));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ve.fromBufferAttribute(o,c),l&&(is.fromBufferAttribute(t,c),Ve.add(is)),s=Math.max(s,n.distanceToSquared(Ve))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new we(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let A=0;A<n.count;A++)o[A]=new D,l[A]=new D;let c=new D,h=new D,u=new D,f=new re,d=new re,g=new re,v=new D,m=new D;function p(A,b,M){c.fromBufferAttribute(n,A),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,M),f.fromBufferAttribute(r,A),d.fromBufferAttribute(r,b),g.fromBufferAttribute(r,M),h.sub(c),u.sub(c),d.sub(f),g.sub(f);let C=1/(d.x*g.y-g.x*d.y);isFinite(C)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-d.y).multiplyScalar(C),m.copy(u).multiplyScalar(d.x).addScaledVector(h,-g.x).multiplyScalar(C),o[A].add(v),o[b].add(v),o[M].add(v),l[A].add(m),l[b].add(m),l[M].add(m))}let x=this.groups;x.length===0&&(x=[{start:0,count:t.count}]);for(let A=0,b=x.length;A<b;++A){let M=x[A],C=M.start,I=M.count;for(let k=C,z=C+I;k<z;k+=3)p(t.getX(k+0),t.getX(k+1),t.getX(k+2))}let _=new D,y=new D,P=new D,S=new D;function E(A){P.fromBufferAttribute(s,A),S.copy(P);let b=o[A];_.copy(b),_.sub(P.multiplyScalar(P.dot(b))).normalize(),y.crossVectors(S,b);let C=y.dot(l[A])<0?-1:1;a.setXYZW(A,_.x,_.y,_.z,C)}for(let A=0,b=x.length;A<b;++A){let M=x[A],C=M.start,I=M.count;for(let k=C,z=C+I;k<z;k+=3)E(t.getX(k+0)),E(t.getX(k+1)),E(t.getX(k+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new we(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,d=n.count;f<d;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,d=t.count;f<d;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,d=e.count;f<d;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ve.fromBufferAttribute(t,e),Ve.normalize(),t.setXYZ(e,Ve.x,Ve.y,Ve.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),d=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?d=l[v]*o.data.stride+o.offset:d=l[v]*h;for(let p=0;p<h;p++)f[g++]=c[d++]}return new we(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],d=t(f,n);l.push(d)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let d=c[u];h.push(d.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,d=u.length;f<d;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Kc=new ce,Ai=new ol,Sr=new qs,$c=new D,Er=new D,Tr=new D,Ar=new D,lo=new D,Rr=new D,Zc=new D,Cr=new D,ie=class extends Sn{constructor(t=new De,e=new Yr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){Rr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&(lo.fromBufferAttribute(u,t),a?Rr.addScaledVector(lo,h):Rr.addScaledVector(lo.sub(e),h))}e.add(Rr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Sr.copy(n.boundingSphere),Sr.applyMatrix4(r),Ai.copy(t.ray).recast(t.near),!(Sr.containsPoint(Ai.origin)===!1&&(Ai.intersectSphere(Sr,$c)===null||Ai.origin.distanceToSquared($c)>(t.far-t.near)**2))&&(Kc.copy(r).invert(),Ai.copy(t.ray).applyMatrix4(Kc),!(n.boundingBox!==null&&Ai.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,Ai)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,d=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(o.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,P=_;y<P;y+=3){let S=o.getX(y),E=o.getX(y+1),A=o.getX(y+2);s=Pr(this,p,t,n,c,h,u,S,E,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(o.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=o.getX(m),_=o.getX(m+1),y=o.getX(m+2);s=Pr(this,a,t,n,c,h,u,x,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],p=a[m.materialIndex],x=Math.max(m.start,d.start),_=Math.min(l.count,Math.min(m.start+m.count,d.start+d.count));for(let y=x,P=_;y<P;y+=3){let S=y,E=y+1,A=y+2;s=Pr(this,p,t,n,c,h,u,S,E,A),s&&(s.faceIndex=Math.floor(y/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,d.start),v=Math.min(l.count,d.start+d.count);for(let m=g,p=v;m<p;m+=3){let x=m,_=m+1,y=m+2;s=Pr(this,a,t,n,c,h,u,x,_,y),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function v0(i,t,e,n,s,r,a,o){let l;if(t.side===Ke?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===fi,o),l===null)return null;Cr.copy(o),Cr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(Cr);return c<e.near||c>e.far?null:{distance:c,point:Cr.clone(),object:i}}function Pr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,Er),i.getVertexPosition(l,Tr),i.getVertexPosition(c,Ar);let h=v0(i,t,e,n,Er,Tr,Ar,Zc);if(h){let u=new D;Di.getBarycoord(Zc,Er,Tr,Ar,u),s&&(h.uv=Di.getInterpolatedAttribute(s,o,l,c,u,new re)),r&&(h.uv1=Di.getInterpolatedAttribute(r,o,l,c,u,new re)),a&&(h.normal=Di.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};Di.getNormal(Er,Tr,Ar,f.normal),h.face=f,h.barycoord=u}return h}var Ys=class i extends De{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,d=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Bt(c,3)),this.setAttribute("normal",new Bt(h,3)),this.setAttribute("uv",new Bt(u,2));function g(v,m,p,x,_,y,P,S,E,A,b){let M=y/E,C=P/A,I=y/2,k=P/2,z=S/2,U=E+1,N=A+1,q=0,G=0,Q=new D;for(let st=0;st<N;st++){let at=st*C-k;for(let It=0;It<U;It++){let Pt=It*M-I;Q[v]=Pt*x,Q[m]=at*_,Q[p]=z,c.push(Q.x,Q.y,Q.z),Q[v]=0,Q[m]=0,Q[p]=S>0?1:-1,h.push(Q.x,Q.y,Q.z),u.push(It/E),u.push(1-st/A),q+=1}}for(let st=0;st<A;st++)for(let at=0;at<E;at++){let It=f+at+U*st,Pt=f+at+U*(st+1),X=f+(at+1)+U*(st+1),et=f+(at+1)+U*st;l.push(It,Pt,et),l.push(Pt,X,et),G+=6}o.addGroup(d,G,b),d+=G,f+=q}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function xs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function $e(i){let t={};for(let e=0;e<i.length;e++){let n=xs(i[e]);for(let s in n)t[s]=n[s]}return t}function x0(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Oh(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:le.workingColorSpace}var y0={clone:xs,merge:$e},_0=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,M0=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,ae=class extends vs{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=_0,this.fragmentShader=M0,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=xs(t.uniforms),this.uniformsGroups=x0(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},ys=class extends Sn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ce,this.projectionMatrix=new ce,this.projectionMatrixInverse=new ce,this.coordinateSystem=Hn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},oi=new D,Jc=new re,jc=new re,We=class extends ys{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=il*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ga*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return il*2*Math.atan(Math.tan(Ga*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){oi.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(oi.x,oi.y).multiplyScalar(-t/oi.z),oi.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(oi.x,oi.y).multiplyScalar(-t/oi.z)}getViewSize(t,e){return this.getViewBounds(t,Jc,jc),e.subVectors(jc,Jc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ga*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},ss=-90,rs=1,ll=class extends Sn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new We(ss,rs,t,e);s.layers=this.layers,this.add(s);let r=new We(ss,rs,t,e);r.layers=this.layers,this.add(r);let a=new We(ss,rs,t,e);a.layers=this.layers,this.add(a);let o=new We(ss,rs,t,e);o.layers=this.layers,this.add(o);let l=new We(ss,rs,t,e);l.layers=this.layers,this.add(l);let c=new We(ss,rs,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Hn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Gr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),d=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,d),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Zr=class extends cn{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ds,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},cl=class extends Ge{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Zr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ye}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ys(5,5,5),r=new ae({name:"CubemapFromEquirect",uniforms:xs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ke,blending:hi});r.uniforms.tEquirect.value=e;let a=new ie(s,r),o=e.minFilter;return e.minFilter===Fi&&(e.minFilter=Ye),new ll(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},co=new D,w0=new D,b0=new jt,Gn=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=co.subVectors(n,e).cross(w0.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(co),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||b0.getNormalMatrix(t),s=this.coplanarPoint(co).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},Ri=new qs,Ir=new D,Jr=class{constructor(t=new Gn,e=new Gn,n=new Gn,s=new Gn,r=new Gn,a=new Gn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Hn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],d=s[8],g=s[9],v=s[10],m=s[11],p=s[12],x=s[13],_=s[14],y=s[15];if(n[0].setComponents(l-r,f-c,m-d,y-p).normalize(),n[1].setComponents(l+r,f+c,m+d,y+p).normalize(),n[2].setComponents(l+a,f+h,m+g,y+x).normalize(),n[3].setComponents(l-a,f-h,m-g,y-x).normalize(),n[4].setComponents(l-o,f-u,m-v,y-_).normalize(),e===Hn)n[5].setComponents(l+o,f+u,m+v,y+_).normalize();else if(e===Gr)n[5].setComponents(o,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),Ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),Ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(Ri)}intersectsSprite(t){return Ri.center.set(0,0,0),Ri.radius=.7071067811865476,Ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(Ri)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(Ir.x=s.normal.x>0?t.max.x:t.min.x,Ir.y=s.normal.y>0?t.max.y:t.min.y,Ir.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(Ir)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Bh(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function S0(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let d;if(c instanceof Float32Array)d=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?d=i.HALF_FLOAT:d=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)d=i.SHORT;else if(c instanceof Uint32Array)d=i.UNSIGNED_INT;else if(c instanceof Int32Array)d=i.INT;else if(c instanceof Int8Array)d=i.BYTE;else if(c instanceof Uint8Array)d=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)d=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:d,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((d,g)=>d.start-g.start);let f=0;for(let d=1;d<u.length;d++){let g=u[f],v=u[d];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let d=0,g=u.length;d<g;d++){let v=u[d];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var zi=class i extends De{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,d=[],g=[],v=[],m=[];for(let p=0;p<h;p++){let x=p*f-a;for(let _=0;_<c;_++){let y=_*u-r;g.push(y,-x,0),v.push(0,0,1),m.push(_/o),m.push(1-p/l)}}for(let p=0;p<l;p++)for(let x=0;x<o;x++){let _=x+c*p,y=x+c*(p+1),P=x+1+c*(p+1),S=x+1+c*p;d.push(_,y,S),d.push(y,P,S)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},E0=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,T0=`#ifdef USE_ALPHAHASH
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
#endif`,A0=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,R0=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,C0=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,P0=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,I0=`#ifdef USE_AOMAP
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
#endif`,L0=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,D0=`#ifdef USE_BATCHING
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
#endif`,N0=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,U0=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,F0=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,k0=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,z0=`#ifdef USE_IRIDESCENCE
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
#endif`,O0=`#ifdef USE_BUMPMAP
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
#endif`,B0=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,V0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,G0=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,W0=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,H0=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,X0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,q0=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Y0=`#if defined( USE_COLOR_ALPHA )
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
#endif`,K0=`#define PI 3.141592653589793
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
} // validated`,$0=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Z0=`vec3 transformedNormal = objectNormal;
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
#endif`,J0=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,j0=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Q0=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,td=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,ed="gl_FragColor = linearToOutputTexel( gl_FragColor );",nd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,id=`#ifdef USE_ENVMAP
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
#endif`,sd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,rd=`#ifdef USE_ENVMAP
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
#endif`,ad=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,od=`#ifdef USE_ENVMAP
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
#endif`,ld=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,cd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,hd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,ud=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,fd=`#ifdef USE_GRADIENTMAP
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
}`,dd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,pd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,gd=`uniform bool receiveShadow;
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
#endif`,vd=`#ifdef USE_ENVMAP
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
#endif`,xd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,_d=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Md=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,wd=`PhysicalMaterial material;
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
#endif`,bd=`struct PhysicalMaterial {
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
}`,Sd=`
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
#endif`,Ed=`#if defined( RE_IndirectDiffuse )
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
#endif`,Td=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,Ad=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,Rd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Cd=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Pd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Id=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,Ld=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Dd=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Nd=`#if defined( USE_POINTS_UV )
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
#endif`,Ud=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Fd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,kd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,zd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Od=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Bd=`#ifdef USE_MORPHTARGETS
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
#endif`,Vd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Gd=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Wd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Hd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Xd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,qd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Yd=`#ifdef USE_NORMALMAP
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
#endif`,Kd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,$d=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Zd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Jd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,jd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Qd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,tp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,ep=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,ip=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,sp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,rp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,ap=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,lp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,cp=`float getShadowMask() {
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
}`,hp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,up=`#ifdef USE_SKINNING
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
#endif`,fp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,dp=`#ifdef USE_SKINNING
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
#endif`,pp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,mp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,gp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,vp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,xp=`#ifdef USE_TRANSMISSION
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
#endif`,yp=`#ifdef USE_TRANSMISSION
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
#endif`,_p=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Mp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,wp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,bp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,Sp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,Ep=`uniform sampler2D t2D;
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Ap=`#ifdef ENVMAP_TYPE_CUBE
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
}`,Rp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Cp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Pp=`#include <common>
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
}`,Ip=`#if DEPTH_PACKING == 3200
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
}`,Lp=`#define DISTANCE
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
}`,Dp=`#define DISTANCE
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
}`,Np=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Up=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Fp=`uniform float scale;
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
}`,kp=`uniform vec3 diffuse;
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
}`,zp=`#include <common>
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
}`,Op=`uniform vec3 diffuse;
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
}`,Bp=`#define LAMBERT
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
}`,Vp=`#define LAMBERT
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
}`,Gp=`#define MATCAP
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
}`,Wp=`#define MATCAP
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
}`,Hp=`#define NORMAL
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
}`,Xp=`#define NORMAL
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
}`,qp=`#define PHONG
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
}`,Yp=`#define PHONG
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
}`,Kp=`#define STANDARD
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
}`,$p=`#define STANDARD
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
}`,Zp=`#define TOON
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
}`,Jp=`#define TOON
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
}`,jp=`uniform float size;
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
}`,Qp=`uniform vec3 diffuse;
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
}`,tm=`#include <common>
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
}`,em=`uniform vec3 color;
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
}`,nm=`uniform float rotation;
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
}`,im=`uniform vec3 diffuse;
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
}`,te={alphahash_fragment:E0,alphahash_pars_fragment:T0,alphamap_fragment:A0,alphamap_pars_fragment:R0,alphatest_fragment:C0,alphatest_pars_fragment:P0,aomap_fragment:I0,aomap_pars_fragment:L0,batching_pars_vertex:D0,batching_vertex:N0,begin_vertex:U0,beginnormal_vertex:F0,bsdfs:k0,iridescence_fragment:z0,bumpmap_pars_fragment:O0,clipping_planes_fragment:B0,clipping_planes_pars_fragment:V0,clipping_planes_pars_vertex:G0,clipping_planes_vertex:W0,color_fragment:H0,color_pars_fragment:X0,color_pars_vertex:q0,color_vertex:Y0,common:K0,cube_uv_reflection_fragment:$0,defaultnormal_vertex:Z0,displacementmap_pars_vertex:J0,displacementmap_vertex:j0,emissivemap_fragment:Q0,emissivemap_pars_fragment:td,colorspace_fragment:ed,colorspace_pars_fragment:nd,envmap_fragment:id,envmap_common_pars_fragment:sd,envmap_pars_fragment:rd,envmap_pars_vertex:ad,envmap_physical_pars_fragment:vd,envmap_vertex:od,fog_vertex:ld,fog_pars_vertex:cd,fog_fragment:hd,fog_pars_fragment:ud,gradientmap_pars_fragment:fd,lightmap_pars_fragment:dd,lights_lambert_fragment:pd,lights_lambert_pars_fragment:md,lights_pars_begin:gd,lights_toon_fragment:xd,lights_toon_pars_fragment:yd,lights_phong_fragment:_d,lights_phong_pars_fragment:Md,lights_physical_fragment:wd,lights_physical_pars_fragment:bd,lights_fragment_begin:Sd,lights_fragment_maps:Ed,lights_fragment_end:Td,logdepthbuf_fragment:Ad,logdepthbuf_pars_fragment:Rd,logdepthbuf_pars_vertex:Cd,logdepthbuf_vertex:Pd,map_fragment:Id,map_pars_fragment:Ld,map_particle_fragment:Dd,map_particle_pars_fragment:Nd,metalnessmap_fragment:Ud,metalnessmap_pars_fragment:Fd,morphinstance_vertex:kd,morphcolor_vertex:zd,morphnormal_vertex:Od,morphtarget_pars_vertex:Bd,morphtarget_vertex:Vd,normal_fragment_begin:Gd,normal_fragment_maps:Wd,normal_pars_fragment:Hd,normal_pars_vertex:Xd,normal_vertex:qd,normalmap_pars_fragment:Yd,clearcoat_normal_fragment_begin:Kd,clearcoat_normal_fragment_maps:$d,clearcoat_pars_fragment:Zd,iridescence_pars_fragment:Jd,opaque_fragment:jd,packing:Qd,premultiplied_alpha_fragment:tp,project_vertex:ep,dithering_fragment:np,dithering_pars_fragment:ip,roughnessmap_fragment:sp,roughnessmap_pars_fragment:rp,shadowmap_pars_fragment:ap,shadowmap_pars_vertex:op,shadowmap_vertex:lp,shadowmask_pars_fragment:cp,skinbase_vertex:hp,skinning_pars_vertex:up,skinning_vertex:fp,skinnormal_vertex:dp,specularmap_fragment:pp,specularmap_pars_fragment:mp,tonemapping_fragment:gp,tonemapping_pars_fragment:vp,transmission_fragment:xp,transmission_pars_fragment:yp,uv_pars_fragment:_p,uv_pars_vertex:Mp,uv_vertex:wp,worldpos_vertex:bp,background_vert:Sp,background_frag:Ep,backgroundCube_vert:Tp,backgroundCube_frag:Ap,cube_vert:Rp,cube_frag:Cp,depth_vert:Pp,depth_frag:Ip,distanceRGBA_vert:Lp,distanceRGBA_frag:Dp,equirect_vert:Np,equirect_frag:Up,linedashed_vert:Fp,linedashed_frag:kp,meshbasic_vert:zp,meshbasic_frag:Op,meshlambert_vert:Bp,meshlambert_frag:Vp,meshmatcap_vert:Gp,meshmatcap_frag:Wp,meshnormal_vert:Hp,meshnormal_frag:Xp,meshphong_vert:qp,meshphong_frag:Yp,meshphysical_vert:Kp,meshphysical_frag:$p,meshtoon_vert:Zp,meshtoon_frag:Jp,points_vert:jp,points_frag:Qp,shadow_vert:tm,shadow_frag:em,sprite_vert:nm,sprite_frag:im},dt={common:{diffuse:{value:new Wt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new jt}},envmap:{envMap:{value:null},envMapRotation:{value:new jt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new jt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new jt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new jt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new jt},normalScale:{value:new re(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new jt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new jt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new jt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new jt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Wt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Wt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0},uvTransform:{value:new jt}},sprite:{diffuse:{value:new Wt(16777215)},opacity:{value:1},center:{value:new re(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new jt},alphaMap:{value:null},alphaMapTransform:{value:new jt},alphaTest:{value:0}}},Rn={basic:{uniforms:$e([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.fog]),vertexShader:te.meshbasic_vert,fragmentShader:te.meshbasic_frag},lambert:{uniforms:$e([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:te.meshlambert_vert,fragmentShader:te.meshlambert_frag},phong:{uniforms:$e([dt.common,dt.specularmap,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,dt.lights,{emissive:{value:new Wt(0)},specular:{value:new Wt(1118481)},shininess:{value:30}}]),vertexShader:te.meshphong_vert,fragmentShader:te.meshphong_frag},standard:{uniforms:$e([dt.common,dt.envmap,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.roughnessmap,dt.metalnessmap,dt.fog,dt.lights,{emissive:{value:new Wt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag},toon:{uniforms:$e([dt.common,dt.aomap,dt.lightmap,dt.emissivemap,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.gradientmap,dt.fog,dt.lights,{emissive:{value:new Wt(0)}}]),vertexShader:te.meshtoon_vert,fragmentShader:te.meshtoon_frag},matcap:{uniforms:$e([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,dt.fog,{matcap:{value:null}}]),vertexShader:te.meshmatcap_vert,fragmentShader:te.meshmatcap_frag},points:{uniforms:$e([dt.points,dt.fog]),vertexShader:te.points_vert,fragmentShader:te.points_frag},dashed:{uniforms:$e([dt.common,dt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:te.linedashed_vert,fragmentShader:te.linedashed_frag},depth:{uniforms:$e([dt.common,dt.displacementmap]),vertexShader:te.depth_vert,fragmentShader:te.depth_frag},normal:{uniforms:$e([dt.common,dt.bumpmap,dt.normalmap,dt.displacementmap,{opacity:{value:1}}]),vertexShader:te.meshnormal_vert,fragmentShader:te.meshnormal_frag},sprite:{uniforms:$e([dt.sprite,dt.fog]),vertexShader:te.sprite_vert,fragmentShader:te.sprite_frag},background:{uniforms:{uvTransform:{value:new jt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:te.background_vert,fragmentShader:te.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new jt}},vertexShader:te.backgroundCube_vert,fragmentShader:te.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:te.cube_vert,fragmentShader:te.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:te.equirect_vert,fragmentShader:te.equirect_frag},distanceRGBA:{uniforms:$e([dt.common,dt.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:te.distanceRGBA_vert,fragmentShader:te.distanceRGBA_frag},shadow:{uniforms:$e([dt.lights,dt.fog,{color:{value:new Wt(0)},opacity:{value:1}}]),vertexShader:te.shadow_vert,fragmentShader:te.shadow_frag}};Rn.physical={uniforms:$e([Rn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new jt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new jt},clearcoatNormalScale:{value:new re(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new jt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new jt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new jt},sheen:{value:0},sheenColor:{value:new Wt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new jt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new jt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new jt},transmissionSamplerSize:{value:new re},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new jt},attenuationDistance:{value:0},attenuationColor:{value:new Wt(0)},specularColor:{value:new Wt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new jt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new jt},anisotropyVector:{value:new re},anisotropyMap:{value:null},anisotropyMapTransform:{value:new jt}}]),vertexShader:te.meshphysical_vert,fragmentShader:te.meshphysical_frag};var Lr={r:0,b:0,g:0},Ci=new Yn,sm=new ce;function rm(i,t,e,n,s,r,a){let o=new Wt(0),l=r===!0?0:1,c,h,u=null,f=0,d=null;function g(x){let _=x.isScene===!0?x.background:null;return _&&_.isTexture&&(_=(x.backgroundBlurriness>0?e:t).get(_)),_}function v(x){let _=!1,y=g(x);y===null?p(o,l):y&&y.isColor&&(p(y,1),_=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(x,_){let y=g(_);y&&(y.isCubeTexture||y.mapping===ia)?(h===void 0&&(h=new ie(new Ys(1,1,1),new ae({name:"BackgroundCubeMaterial",uniforms:xs(Rn.backgroundCube.uniforms),vertexShader:Rn.backgroundCube.vertexShader,fragmentShader:Rn.backgroundCube.fragmentShader,side:Ke,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,S,E){this.matrixWorld.copyPosition(E.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),Ci.copy(_.backgroundRotation),Ci.x*=-1,Ci.y*=-1,Ci.z*=-1,y.isCubeTexture&&y.isRenderTargetTexture===!1&&(Ci.y*=-1,Ci.z*=-1),h.material.uniforms.envMap.value=y,h.material.uniforms.flipEnvMap.value=y.isCubeTexture&&y.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(sm.makeRotationFromEuler(Ci)),h.material.toneMapped=le.getTransfer(y.colorSpace)!==ve,(u!==y||f!==y.version||d!==i.toneMapping)&&(h.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),h.layers.enableAll(),x.unshift(h,h.geometry,h.material,0,0,null)):y&&y.isTexture&&(c===void 0&&(c=new ie(new zi(2,2),new ae({name:"BackgroundMaterial",uniforms:xs(Rn.background.uniforms),vertexShader:Rn.background.vertexShader,fragmentShader:Rn.background.fragmentShader,side:fi,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=y,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=le.getTransfer(y.colorSpace)!==ve,y.matrixAutoUpdate===!0&&y.updateMatrix(),c.material.uniforms.uvTransform.value.copy(y.matrix),(u!==y||f!==y.version||d!==i.toneMapping)&&(c.material.needsUpdate=!0,u=y,f=y.version,d=i.toneMapping),c.layers.enableAll(),x.unshift(c,c.geometry,c.material,0,0,null))}function p(x,_){x.getRGB(Lr,Oh(i)),n.buffers.color.setClear(Lr.r,Lr.g,Lr.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(x,_=1){o.set(x),l=_,p(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(x){l=x,p(o,l)},render:v,addToRenderList:m}}function am(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(M,C,I,k,z){let U=!1,N=u(k,I,C);r!==N&&(r=N,c(r.object)),U=d(M,k,I,z),U&&g(M,k,I,z),z!==null&&t.update(z,i.ELEMENT_ARRAY_BUFFER),(U||a)&&(a=!1,y(M,C,I,k),z!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(z).buffer))}function l(){return i.createVertexArray()}function c(M){return i.bindVertexArray(M)}function h(M){return i.deleteVertexArray(M)}function u(M,C,I){let k=I.wireframe===!0,z=n[M.id];z===void 0&&(z={},n[M.id]=z);let U=z[C.id];U===void 0&&(U={},z[C.id]=U);let N=U[k];return N===void 0&&(N=f(l()),U[k]=N),N}function f(M){let C=[],I=[],k=[];for(let z=0;z<e;z++)C[z]=0,I[z]=0,k[z]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:C,enabledAttributes:I,attributeDivisors:k,object:M,attributes:{},index:null}}function d(M,C,I,k){let z=r.attributes,U=C.attributes,N=0,q=I.getAttributes();for(let G in q)if(q[G].location>=0){let st=z[G],at=U[G];if(at===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(at=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(at=M.instanceColor)),st===void 0||st.attribute!==at||at&&st.data!==at.data)return!0;N++}return r.attributesNum!==N||r.index!==k}function g(M,C,I,k){let z={},U=C.attributes,N=0,q=I.getAttributes();for(let G in q)if(q[G].location>=0){let st=U[G];st===void 0&&(G==="instanceMatrix"&&M.instanceMatrix&&(st=M.instanceMatrix),G==="instanceColor"&&M.instanceColor&&(st=M.instanceColor));let at={};at.attribute=st,st&&st.data&&(at.data=st.data),z[G]=at,N++}r.attributes=z,r.attributesNum=N,r.index=k}function v(){let M=r.newAttributes;for(let C=0,I=M.length;C<I;C++)M[C]=0}function m(M){p(M,0)}function p(M,C){let I=r.newAttributes,k=r.enabledAttributes,z=r.attributeDivisors;I[M]=1,k[M]===0&&(i.enableVertexAttribArray(M),k[M]=1),z[M]!==C&&(i.vertexAttribDivisor(M,C),z[M]=C)}function x(){let M=r.newAttributes,C=r.enabledAttributes;for(let I=0,k=C.length;I<k;I++)C[I]!==M[I]&&(i.disableVertexAttribArray(I),C[I]=0)}function _(M,C,I,k,z,U,N){N===!0?i.vertexAttribIPointer(M,C,I,z,U):i.vertexAttribPointer(M,C,I,k,z,U)}function y(M,C,I,k){v();let z=k.attributes,U=I.getAttributes(),N=C.defaultAttributeValues;for(let q in U){let G=U[q];if(G.location>=0){let Q=z[q];if(Q===void 0&&(q==="instanceMatrix"&&M.instanceMatrix&&(Q=M.instanceMatrix),q==="instanceColor"&&M.instanceColor&&(Q=M.instanceColor)),Q!==void 0){let st=Q.normalized,at=Q.itemSize,It=t.get(Q);if(It===void 0)continue;let Pt=It.buffer,X=It.type,et=It.bytesPerElement,ct=X===i.INT||X===i.UNSIGNED_INT||Q.gpuType===Dl;if(Q.isInterleavedBufferAttribute){let K=Q.data,mt=K.stride,vt=Q.offset;if(K.isInstancedInterleavedBuffer){for(let Ft=0;Ft<G.locationSize;Ft++)p(G.location+Ft,K.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=K.meshPerAttribute*K.count)}else for(let Ft=0;Ft<G.locationSize;Ft++)m(G.location+Ft);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let Ft=0;Ft<G.locationSize;Ft++)_(G.location+Ft,at/G.locationSize,X,st,mt*et,(vt+at/G.locationSize*Ft)*et,ct)}else{if(Q.isInstancedBufferAttribute){for(let K=0;K<G.locationSize;K++)p(G.location+K,Q.meshPerAttribute);M.isInstancedMesh!==!0&&k._maxInstanceCount===void 0&&(k._maxInstanceCount=Q.meshPerAttribute*Q.count)}else for(let K=0;K<G.locationSize;K++)m(G.location+K);i.bindBuffer(i.ARRAY_BUFFER,Pt);for(let K=0;K<G.locationSize;K++)_(G.location+K,at/G.locationSize,X,st,at*et,at/G.locationSize*K*et,ct)}}else if(N!==void 0){let st=N[q];if(st!==void 0)switch(st.length){case 2:i.vertexAttrib2fv(G.location,st);break;case 3:i.vertexAttrib3fv(G.location,st);break;case 4:i.vertexAttrib4fv(G.location,st);break;default:i.vertexAttrib1fv(G.location,st)}}}}x()}function P(){A();for(let M in n){let C=n[M];for(let I in C){let k=C[I];for(let z in k)h(k[z].object),delete k[z];delete C[I]}delete n[M]}}function S(M){if(n[M.id]===void 0)return;let C=n[M.id];for(let I in C){let k=C[I];for(let z in k)h(k[z].object),delete k[z];delete C[I]}delete n[M.id]}function E(M){for(let C in n){let I=n[C];if(I[M.id]===void 0)continue;let k=I[M.id];for(let z in k)h(k[z].object),delete k[z];delete I[M.id]}}function A(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:A,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:S,releaseStatesOfProgram:E,initAttributes:v,enableAttribute:m,disableUnusedAttributes:x}}function om(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let d=0;for(let g=0;g<u;g++)d+=h[g];e.update(d,n,1)}function l(c,h,u,f){if(u===0)return;let d=t.get("WEBGL_multi_draw");if(d===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{d.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function lm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let E=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(E.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(E){return!(E!==bn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(E){let A=E===Vi&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(E!==qn&&n.convert(E)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&E!==Wn&&!A)}function l(E){if(E==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";E="mediump"}return E==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),d=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),p=i.getParameter(i.MAX_VERTEX_ATTRIBS),x=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),y=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,S=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:d,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:p,maxVertexUniforms:x,maxVaryings:_,maxFragmentUniforms:y,vertexTextures:P,maxSamples:S}}function cm(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Gn,o=new jt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let d=u.length!==0||f||n!==0||s;return s=f,n=u.length,d},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,d){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,p=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let x=r?0:n,_=x*4,y=p.clippingState||null;l.value=y,y=h(g,f,_,d);for(let P=0;P!==_;++P)y[P]=e[P];p.clippingState=y,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=x}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,d,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let p=d+v*4,x=f.matrixWorldInverse;o.getNormalMatrix(x),(m===null||m.length<p)&&(m=new Float32Array(p));for(let _=0,y=d;_!==v;++_,y+=4)a.copy(u[_]).applyMatrix4(x,o),a.normal.toArray(m,y),m[y+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function hm(i){let t=new WeakMap;function e(a,o){return o===To?a.mapping=ds:o===Ao&&(a.mapping=ps),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===To||o===Ao)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new cl(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var _s=class extends ys{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},os=4,Qc=[.125,.215,.35,.446,.526,.582],Ni=20,ho=new _s,th=new Wt,uo=null,fo=0,po=0,mo=!1,Ii=(1+Math.sqrt(5))/2,as=1/Ii,eh=[new D(-Ii,as,0),new D(Ii,as,0),new D(-as,0,Ii),new D(as,0,Ii),new D(0,Ii,-as),new D(0,Ii,as),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],jr=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){uo=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=sh(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=ih(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(uo,fo,po),this._renderer.xr.enabled=mo,t.scissorTest=!1,Dr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ds||t.mapping===ps?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),uo=this._renderer.getRenderTarget(),fo=this._renderer.getActiveCubeFace(),po=this._renderer.getActiveMipmapLevel(),mo=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ye,minFilter:Ye,generateMipmaps:!1,type:Vi,format:bn,colorSpace:gi,depthBuffer:!1},s=nh(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=nh(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=um(r)),this._blurMaterial=fm(r,t,e)}return s}_compileMaterial(t){let e=new ie(this._lodPlanes[0],t);this._renderer.compile(e,ho)}_sceneToCubeUV(t,e,n,s){let o=new We(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(th),h.toneMapping=ui,h.autoClear=!1;let d=new Yr({name:"PMREM.Background",side:Ke,depthWrite:!1,depthTest:!1}),g=new ie(new Ys,d),v=!1,m=t.background;m?m.isColor&&(d.color.copy(m),t.background=null,v=!0):(d.color.copy(th),v=!0);for(let p=0;p<6;p++){let x=p%3;x===0?(o.up.set(0,l[p],0),o.lookAt(c[p],0,0)):x===1?(o.up.set(0,0,l[p]),o.lookAt(0,c[p],0)):(o.up.set(0,l[p],0),o.lookAt(0,0,c[p]));let _=this._cubeSize;Dr(s,x*_,p>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ds||t.mapping===ps;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=sh()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=ih());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new ie(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;Dr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,ho)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=eh[(s-r-1)%eh.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new ie(this._lodPlanes[s],c),f=c.uniforms,d=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*d):2*Math.PI/(2*Ni-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Ni;m>Ni&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Ni}`);let p=[],x=0;for(let E=0;E<Ni;++E){let A=E/v,b=Math.exp(-A*A/2);p.push(b),E===0?x+=b:E<m&&(x+=2*b)}for(let E=0;E<p.length;E++)p[E]=p[E]/x;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=p,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let y=this._sizeLods[s],P=3*y*(s>_-os?s-_+os:0),S=4*(this._cubeSize-y);Dr(e,P,S,3*y,2*y),l.setRenderTarget(e),l.render(u,ho)}};function um(i){let t=[],e=[],n=[],s=i,r=i-os+1+Qc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-os?l=Qc[a-i+os-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],d=6,g=6,v=3,m=2,p=1,x=new Float32Array(v*g*d),_=new Float32Array(m*g*d),y=new Float32Array(p*g*d);for(let S=0;S<d;S++){let E=S%3*2/3-1,A=S>2?0:-1,b=[E,A,0,E+2/3,A,0,E+2/3,A+1,0,E,A,0,E+2/3,A+1,0,E,A+1,0];x.set(b,v*g*S),_.set(f,m*g*S);let M=[S,S,S,S,S,S];y.set(M,p*g*S)}let P=new De;P.setAttribute("position",new we(x,v)),P.setAttribute("uv",new we(_,m)),P.setAttribute("faceIndex",new we(y,p)),t.push(P),s>os&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function nh(i,t,e){let n=new Ge(i,t,e);return n.texture.mapping=ia,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function Dr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function fm(i,t,e){let n=new Float32Array(Ni),s=new D(0,1,0);return new ae({name:"SphericalGaussianBlur",defines:{n:Ni,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function ih(){return new ae({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:Ol(),fragmentShader:`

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
		`,blending:hi,depthTest:!1,depthWrite:!1})}function sh(){return new ae({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:Ol(),fragmentShader:`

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
	`}function dm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===To||l===Ao,h=l===ds||l===ps;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new jr(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let d=o.image;return c&&d&&d.height>0||h&&d&&s(d)?(e===null&&(e=new jr(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function pm(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&Vs("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function mm(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,p=v.length;m<p;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];let d=r.get(f);d&&(t.remove(d),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let d=u.morphAttributes;for(let g in d){let v=d[g];for(let m=0,p=v.length;m<p;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){let f=[],d=u.index,g=u.attributes.position,v=0;if(d!==null){let x=d.array;v=d.version;for(let _=0,y=x.length;_<y;_+=3){let P=x[_+0],S=x[_+1],E=x[_+2];f.push(P,S,S,E,E,P)}}else if(g!==void 0){let x=g.array;v=g.version;for(let _=0,y=x.length/3-1;_<y;_+=3){let P=_+0,S=_+1,E=_+2;f.push(P,S,S,E,E,P)}}else return;let m=new(kh(f)?$r:Kr)(f,1);m.version=v;let p=r.get(u);p&&t.remove(p),r.set(u,m)}function h(u){let f=r.get(u);if(f){let d=u.index;d!==null&&f.version<d.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function gm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,d){i.drawElements(n,d,r,f*a),e.update(d,n,1)}function c(f,d,g){g!==0&&(i.drawElementsInstanced(n,d,r,f*a,g),e.update(d,n,g))}function h(f,d,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,d,0,r,f,0,g);let m=0;for(let p=0;p<g;p++)m+=d[p];e.update(m,n,1)}function u(f,d,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let p=0;p<f.length;p++)c(f[p]/a,d[p],v[p]);else{m.multiDrawElementsInstancedWEBGL(n,d,0,r,f,0,v,0,g);let p=0;for(let x=0;x<g;x++)p+=d[x]*v[x];e.update(p,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function vm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function xm(i,t,e){let n=new WeakMap,s=new Le;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let b=function(){E.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let d=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],p=o.morphAttributes.normal||[],x=o.morphAttributes.color||[],_=0;d===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let y=o.attributes.position.count*_,P=1;y>t.maxTextureSize&&(P=Math.ceil(y/t.maxTextureSize),y=t.maxTextureSize);let S=new Float32Array(y*P*4*u),E=new Xr(S,y,P,u);E.type=Wn,E.needsUpdate=!0;let A=_*4;for(let M=0;M<u;M++){let C=m[M],I=p[M],k=x[M],z=y*P*4*M;for(let U=0;U<C.count;U++){let N=U*A;d===!0&&(s.fromBufferAttribute(C,U),S[z+N+0]=s.x,S[z+N+1]=s.y,S[z+N+2]=s.z,S[z+N+3]=0),g===!0&&(s.fromBufferAttribute(I,U),S[z+N+4]=s.x,S[z+N+5]=s.y,S[z+N+6]=s.z,S[z+N+7]=0),v===!0&&(s.fromBufferAttribute(k,U),S[z+N+8]=s.x,S[z+N+9]=s.y,S[z+N+10]=s.z,S[z+N+11]=k.itemSize===4?s.w:1)}}f={count:u,texture:E,size:new re(y,P)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let d=0;for(let v=0;v<c.length;v++)d+=c[v];let g=o.morphTargetsRelative?1:1-d;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function ym(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Kn=class extends cn{constructor(t,e,n,s,r,a,o,l,c,h=cs){if(h!==cs&&h!==gs)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===cs&&(n=mn),n===void 0&&h===gs&&(n=ms),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Fe,this.minFilter=l!==void 0?l:Fe,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Vh=new cn,rh=new Kn(1,1),Gh=new Xr,Wh=new al,Hh=new Zr,ah=[],oh=[],lh=new Float32Array(16),ch=new Float32Array(9),hh=new Float32Array(4);function ws(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=ah[s];if(r===void 0&&(r=new Float32Array(s),ah[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function ke(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function ze(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function ra(i,t){let e=oh[t];e===void 0&&(e=new Int32Array(t),oh[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function _m(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2fv(this.addr,t),ze(e,t)}}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(ke(e,t))return;i.uniform3fv(this.addr,t),ze(e,t)}}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4fv(this.addr,t),ze(e,t)}}function Sm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;hh.set(n),i.uniformMatrix2fv(this.addr,!1,hh),ze(e,n)}}function Em(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;ch.set(n),i.uniformMatrix3fv(this.addr,!1,ch),ze(e,n)}}function Tm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(ke(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),ze(e,t)}else{if(ke(e,n))return;lh.set(n),i.uniformMatrix4fv(this.addr,!1,lh),ze(e,n)}}function Am(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function Rm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2iv(this.addr,t),ze(e,t)}}function Cm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3iv(this.addr,t),ze(e,t)}}function Pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4iv(this.addr,t),ze(e,t)}}function Im(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function Lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(ke(e,t))return;i.uniform2uiv(this.addr,t),ze(e,t)}}function Dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(ke(e,t))return;i.uniform3uiv(this.addr,t),ze(e,t)}}function Nm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(ke(e,t))return;i.uniform4uiv(this.addr,t),ze(e,t)}}function Um(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(rh.compareFunction=Fh,r=rh):r=Vh,e.setTexture2D(t||r,s)}function Fm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Wh,s)}function km(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Hh,s)}function zm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Gh,s)}function Om(i){switch(i){case 5126:return _m;case 35664:return Mm;case 35665:return wm;case 35666:return bm;case 35674:return Sm;case 35675:return Em;case 35676:return Tm;case 5124:case 35670:return Am;case 35667:case 35671:return Rm;case 35668:case 35672:return Cm;case 35669:case 35673:return Pm;case 5125:return Im;case 36294:return Lm;case 36295:return Dm;case 36296:return Nm;case 35678:case 36198:case 36298:case 36306:case 35682:return Um;case 35679:case 36299:case 36307:return Fm;case 35680:case 36300:case 36308:case 36293:return km;case 36289:case 36303:case 36311:case 36292:return zm}}function Bm(i,t){i.uniform1fv(this.addr,t)}function Vm(i,t){let e=ws(t,this.size,2);i.uniform2fv(this.addr,e)}function Gm(i,t){let e=ws(t,this.size,3);i.uniform3fv(this.addr,e)}function Wm(i,t){let e=ws(t,this.size,4);i.uniform4fv(this.addr,e)}function Hm(i,t){let e=ws(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Xm(i,t){let e=ws(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function qm(i,t){let e=ws(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Ym(i,t){i.uniform1iv(this.addr,t)}function Km(i,t){i.uniform2iv(this.addr,t)}function $m(i,t){i.uniform3iv(this.addr,t)}function Zm(i,t){i.uniform4iv(this.addr,t)}function Jm(i,t){i.uniform1uiv(this.addr,t)}function jm(i,t){i.uniform2uiv(this.addr,t)}function Qm(i,t){i.uniform3uiv(this.addr,t)}function tg(i,t){i.uniform4uiv(this.addr,t)}function eg(i,t,e){let n=this.cache,s=t.length,r=ra(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Vh,r[a])}function ng(i,t,e){let n=this.cache,s=t.length,r=ra(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Wh,r[a])}function ig(i,t,e){let n=this.cache,s=t.length,r=ra(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Hh,r[a])}function sg(i,t,e){let n=this.cache,s=t.length,r=ra(e,s);ke(n,r)||(i.uniform1iv(this.addr,r),ze(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Gh,r[a])}function rg(i){switch(i){case 5126:return Bm;case 35664:return Vm;case 35665:return Gm;case 35666:return Wm;case 35674:return Hm;case 35675:return Xm;case 35676:return qm;case 5124:case 35670:return Ym;case 35667:case 35671:return Km;case 35668:case 35672:return $m;case 35669:case 35673:return Zm;case 5125:return Jm;case 36294:return jm;case 36295:return Qm;case 36296:return tg;case 35678:case 36198:case 36298:case 36306:case 35682:return eg;case 35679:case 36299:case 36307:return ng;case 35680:case 36300:case 36308:case 36293:return ig;case 36289:case 36303:case 36311:case 36292:return sg}}var hl=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Om(e.type)}},ul=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=rg(e.type)}},fl=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},go=/(\w+)(\])?(\[|\.)?/g;function uh(i,t){i.seq.push(t),i.map[t.id]=t}function ag(i,t,e){let n=i.name,s=n.length;for(go.lastIndex=0;;){let r=go.exec(n),a=go.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){uh(e,c===void 0?new hl(o,i,t):new ul(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new fl(o),uh(e,u)),e=u}}}var us=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);ag(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function fh(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var og=37297,lg=0;function cg(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var dh=new jt;function hg(i){le._getMatrix(dh,le.workingColorSpace,i);let t=`mat3( ${dh.elements.map(e=>e.toFixed(4))} )`;switch(le.getTransfer(i)){case sa:return[t,"LinearTransferOETF"];case ve:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function ph(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+cg(i.getShaderSource(t),a)}else return s}function ug(i,t){let e=hg(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function fg(i,t){let e;switch(t){case Ff:e="Linear";break;case kf:e="Reinhard";break;case zf:e="Cineon";break;case Of:e="ACESFilmic";break;case Vf:e="AgX";break;case Gf:e="Neutral";break;case Bf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var Nr=new D;function dg(){le.getLuminanceCoefficients(Nr);let i=Nr.x.toFixed(4),t=Nr.y.toFixed(4),e=Nr.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function pg(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Gs).join(`
`)}function mg(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function gg(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Gs(i){return i!==""}function mh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function gh(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var vg=/^[ \t]*#include +<([\w\d./]+)>/gm;function dl(i){return i.replace(vg,yg)}var xg=new Map;function yg(i,t){let e=te[t];if(e===void 0){let n=xg.get(t);if(n!==void 0)e=te[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return dl(e)}var _g=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function vh(i){return i.replace(_g,Mg)}function Mg(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function xh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function wg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===bh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===mf?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Vn&&(t="SHADOWMAP_TYPE_VSM"),t}function bg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ds:case ps:t="ENVMAP_TYPE_CUBE";break;case ia:t="ENVMAP_TYPE_CUBE_UV";break}return t}function Sg(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case ps:t="ENVMAP_MODE_REFRACTION";break}return t}function Eg(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Sh:t="ENVMAP_BLENDING_MULTIPLY";break;case Nf:t="ENVMAP_BLENDING_MIX";break;case Uf:t="ENVMAP_BLENDING_ADD";break}return t}function Tg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function Ag(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=wg(e),c=bg(e),h=Sg(e),u=Eg(e),f=Tg(e),d=pg(e),g=mg(r),v=s.createProgram(),m,p,x=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gs).join(`
`),m.length>0&&(m+=`
`),p=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Gs).join(`
`),p.length>0&&(p+=`
`)):(m=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Gs).join(`
`),p=[xh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==ui?"#define TONE_MAPPING":"",e.toneMapping!==ui?te.tonemapping_pars_fragment:"",e.toneMapping!==ui?fg("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",te.colorspace_pars_fragment,ug("linearToOutputTexel",e.outputColorSpace),dg(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Gs).join(`
`)),a=dl(a),a=mh(a,e),a=gh(a,e),o=dl(o),o=mh(o,e),o=gh(o,e),a=vh(a),o=vh(o),e.isRawShaderMaterial!==!0&&(x=`#version 300 es
`,m=[d,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,p=["#define varying in",e.glslVersion===Lc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Lc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+p);let _=x+m+a,y=x+p+o,P=fh(s,s.VERTEX_SHADER,_),S=fh(s,s.FRAGMENT_SHADER,y);s.attachShader(v,P),s.attachShader(v,S),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function E(C){if(i.debug.checkShaderErrors){let I=s.getProgramInfoLog(v).trim(),k=s.getShaderInfoLog(P).trim(),z=s.getShaderInfoLog(S).trim(),U=!0,N=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(U=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,S);else{let q=ph(s,P,"vertex"),G=ph(s,S,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+C.name+`
Material Type: `+C.type+`

Program Info Log: `+I+`
`+q+`
`+G)}else I!==""?console.warn("THREE.WebGLProgram: Program Info Log:",I):(k===""||z==="")&&(N=!1);N&&(C.diagnostics={runnable:U,programLog:I,vertexShader:{log:k,prefix:m},fragmentShader:{log:z,prefix:p}})}s.deleteShader(P),s.deleteShader(S),A=new us(s,v),b=gg(s,v)}let A;this.getUniforms=function(){return A===void 0&&E(this),A};let b;this.getAttributes=function(){return b===void 0&&E(this),b};let M=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return M===!1&&(M=s.getProgramParameter(v,og)),M},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=lg++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=S,this}var Rg=0,pl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new ml(t),e.set(t,n)),n}},ml=class{constructor(t){this.id=Rg++,this.code=t,this.usedTimes=0}};function Cg(i,t,e,n,s,r,a){let o=new qr,l=new pl,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,d=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,M,C,I,k){let z=I.fog,U=k.geometry,N=b.isMeshStandardMaterial?I.environment:null,q=(b.isMeshStandardMaterial?e:t).get(b.envMap||N),G=q&&q.mapping===ia?q.image.height:null,Q=g[b.type];b.precision!==null&&(d=s.getMaxPrecision(b.precision),d!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",d,"instead."));let st=U.morphAttributes.position||U.morphAttributes.normal||U.morphAttributes.color,at=st!==void 0?st.length:0,It=0;U.morphAttributes.position!==void 0&&(It=1),U.morphAttributes.normal!==void 0&&(It=2),U.morphAttributes.color!==void 0&&(It=3);let Pt,X,et,ct;if(Q){let me=Rn[Q];Pt=me.vertexShader,X=me.fragmentShader}else Pt=b.vertexShader,X=b.fragmentShader,l.update(b),et=l.getVertexShaderID(b),ct=l.getFragmentShaderID(b);let K=i.getRenderTarget(),mt=i.state.buffers.depth.getReversed(),vt=k.isInstancedMesh===!0,Ft=k.isBatchedMesh===!0,Kt=!!b.map,pt=!!b.matcap,Ot=!!q,L=!!b.aoMap,ee=!!b.lightMap,ft=!!b.bumpMap,Mt=!!b.normalMap,ht=!!b.displacementMap,Ut=!!b.emissiveMap,St=!!b.metalnessMap,R=!!b.roughnessMap,w=b.anisotropy>0,V=b.clearcoat>0,J=b.dispersion>0,j=b.iridescence>0,Z=b.sheen>0,Et=b.transmission>0,ut=w&&!!b.anisotropyMap,xt=V&&!!b.clearcoatMap,ne=V&&!!b.clearcoatNormalMap,ot=V&&!!b.clearcoatRoughnessMap,Tt=j&&!!b.iridescenceMap,Gt=j&&!!b.iridescenceThicknessMap,Xt=Z&&!!b.sheenColorMap,At=Z&&!!b.sheenRoughnessMap,oe=!!b.specularMap,Qt=!!b.specularColorMap,xe=!!b.specularIntensityMap,F=Et&&!!b.transmissionMap,gt=Et&&!!b.thicknessMap,$=!!b.gradientMap,it=!!b.alphaMap,wt=b.alphaTest>0,yt=!!b.alphaHash,Zt=!!b.extensions,Re=ui;b.toneMapped&&(K===null||K.isXRRenderTarget===!0)&&(Re=i.toneMapping);let He={shaderID:Q,shaderType:b.type,shaderName:b.name,vertexShader:Pt,fragmentShader:X,defines:b.defines,customVertexShaderID:et,customFragmentShaderID:ct,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:d,batching:Ft,batchingColor:Ft&&k._colorsTexture!==null,instancing:vt,instancingColor:vt&&k.instanceColor!==null,instancingMorph:vt&&k.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:K===null?i.outputColorSpace:K.isXRRenderTarget===!0?K.texture.colorSpace:gi,alphaToCoverage:!!b.alphaToCoverage,map:Kt,matcap:pt,envMap:Ot,envMapMode:Ot&&q.mapping,envMapCubeUVHeight:G,aoMap:L,lightMap:ee,bumpMap:ft,normalMap:Mt,displacementMap:f&&ht,emissiveMap:Ut,normalMapObjectSpace:Mt&&b.normalMapType===Yf,normalMapTangentSpace:Mt&&b.normalMapType===qf,metalnessMap:St,roughnessMap:R,anisotropy:w,anisotropyMap:ut,clearcoat:V,clearcoatMap:xt,clearcoatNormalMap:ne,clearcoatRoughnessMap:ot,dispersion:J,iridescence:j,iridescenceMap:Tt,iridescenceThicknessMap:Gt,sheen:Z,sheenColorMap:Xt,sheenRoughnessMap:At,specularMap:oe,specularColorMap:Qt,specularIntensityMap:xe,transmission:Et,transmissionMap:F,thicknessMap:gt,gradientMap:$,opaque:b.transparent===!1&&b.blending===ls&&b.alphaToCoverage===!1,alphaMap:it,alphaTest:wt,alphaHash:yt,combine:b.combine,mapUv:Kt&&v(b.map.channel),aoMapUv:L&&v(b.aoMap.channel),lightMapUv:ee&&v(b.lightMap.channel),bumpMapUv:ft&&v(b.bumpMap.channel),normalMapUv:Mt&&v(b.normalMap.channel),displacementMapUv:ht&&v(b.displacementMap.channel),emissiveMapUv:Ut&&v(b.emissiveMap.channel),metalnessMapUv:St&&v(b.metalnessMap.channel),roughnessMapUv:R&&v(b.roughnessMap.channel),anisotropyMapUv:ut&&v(b.anisotropyMap.channel),clearcoatMapUv:xt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:ne&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:ot&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:Tt&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Gt&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Xt&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:At&&v(b.sheenRoughnessMap.channel),specularMapUv:oe&&v(b.specularMap.channel),specularColorMapUv:Qt&&v(b.specularColorMap.channel),specularIntensityMapUv:xe&&v(b.specularIntensityMap.channel),transmissionMapUv:F&&v(b.transmissionMap.channel),thicknessMapUv:gt&&v(b.thicknessMap.channel),alphaMapUv:it&&v(b.alphaMap.channel),vertexTangents:!!U.attributes.tangent&&(Mt||w),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!U.attributes.color&&U.attributes.color.itemSize===4,pointsUvs:k.isPoints===!0&&!!U.attributes.uv&&(Kt||it),fog:!!z,useFog:b.fog===!0,fogExp2:!!z&&z.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:mt,skinning:k.isSkinnedMesh===!0,morphTargets:U.morphAttributes.position!==void 0,morphNormals:U.morphAttributes.normal!==void 0,morphColors:U.morphAttributes.color!==void 0,morphTargetsCount:at,morphTextureStride:It,numDirLights:M.directional.length,numPointLights:M.point.length,numSpotLights:M.spot.length,numSpotLightMaps:M.spotLightMap.length,numRectAreaLights:M.rectArea.length,numHemiLights:M.hemi.length,numDirLightShadows:M.directionalShadowMap.length,numPointLightShadows:M.pointShadowMap.length,numSpotLightShadows:M.spotShadowMap.length,numSpotLightShadowsWithMaps:M.numSpotLightShadowsWithMaps,numLightProbes:M.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&C.length>0,shadowMapType:i.shadowMap.type,toneMapping:Re,decodeVideoTexture:Kt&&b.map.isVideoTexture===!0&&le.getTransfer(b.map.colorSpace)===ve,decodeVideoTextureEmissive:Ut&&b.emissiveMap.isVideoTexture===!0&&le.getTransfer(b.emissiveMap.colorSpace)===ve,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===Ee,flipSided:b.side===Ke,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Zt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Zt&&b.extensions.multiDraw===!0||Ft)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return He.vertexUv1s=c.has(1),He.vertexUv2s=c.has(2),He.vertexUv3s=c.has(3),c.clear(),He}function p(b){let M=[];if(b.shaderID?M.push(b.shaderID):(M.push(b.customVertexShaderID),M.push(b.customFragmentShaderID)),b.defines!==void 0)for(let C in b.defines)M.push(C),M.push(b.defines[C]);return b.isRawShaderMaterial===!1&&(x(M,b),_(M,b),M.push(i.outputColorSpace)),M.push(b.customProgramCacheKey),M.join()}function x(b,M){b.push(M.precision),b.push(M.outputColorSpace),b.push(M.envMapMode),b.push(M.envMapCubeUVHeight),b.push(M.mapUv),b.push(M.alphaMapUv),b.push(M.lightMapUv),b.push(M.aoMapUv),b.push(M.bumpMapUv),b.push(M.normalMapUv),b.push(M.displacementMapUv),b.push(M.emissiveMapUv),b.push(M.metalnessMapUv),b.push(M.roughnessMapUv),b.push(M.anisotropyMapUv),b.push(M.clearcoatMapUv),b.push(M.clearcoatNormalMapUv),b.push(M.clearcoatRoughnessMapUv),b.push(M.iridescenceMapUv),b.push(M.iridescenceThicknessMapUv),b.push(M.sheenColorMapUv),b.push(M.sheenRoughnessMapUv),b.push(M.specularMapUv),b.push(M.specularColorMapUv),b.push(M.specularIntensityMapUv),b.push(M.transmissionMapUv),b.push(M.thicknessMapUv),b.push(M.combine),b.push(M.fogExp2),b.push(M.sizeAttenuation),b.push(M.morphTargetsCount),b.push(M.morphAttributeCount),b.push(M.numDirLights),b.push(M.numPointLights),b.push(M.numSpotLights),b.push(M.numSpotLightMaps),b.push(M.numHemiLights),b.push(M.numRectAreaLights),b.push(M.numDirLightShadows),b.push(M.numPointLightShadows),b.push(M.numSpotLightShadows),b.push(M.numSpotLightShadowsWithMaps),b.push(M.numLightProbes),b.push(M.shadowMapType),b.push(M.toneMapping),b.push(M.numClippingPlanes),b.push(M.numClipIntersection),b.push(M.depthPacking)}function _(b,M){o.disableAll(),M.supportsVertexTextures&&o.enable(0),M.instancing&&o.enable(1),M.instancingColor&&o.enable(2),M.instancingMorph&&o.enable(3),M.matcap&&o.enable(4),M.envMap&&o.enable(5),M.normalMapObjectSpace&&o.enable(6),M.normalMapTangentSpace&&o.enable(7),M.clearcoat&&o.enable(8),M.iridescence&&o.enable(9),M.alphaTest&&o.enable(10),M.vertexColors&&o.enable(11),M.vertexAlphas&&o.enable(12),M.vertexUv1s&&o.enable(13),M.vertexUv2s&&o.enable(14),M.vertexUv3s&&o.enable(15),M.vertexTangents&&o.enable(16),M.anisotropy&&o.enable(17),M.alphaHash&&o.enable(18),M.batching&&o.enable(19),M.dispersion&&o.enable(20),M.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),M.fog&&o.enable(0),M.useFog&&o.enable(1),M.flatShading&&o.enable(2),M.logarithmicDepthBuffer&&o.enable(3),M.reverseDepthBuffer&&o.enable(4),M.skinning&&o.enable(5),M.morphTargets&&o.enable(6),M.morphNormals&&o.enable(7),M.morphColors&&o.enable(8),M.premultipliedAlpha&&o.enable(9),M.shadowMapEnabled&&o.enable(10),M.doubleSided&&o.enable(11),M.flipSided&&o.enable(12),M.useDepthPacking&&o.enable(13),M.dithering&&o.enable(14),M.transmission&&o.enable(15),M.sheen&&o.enable(16),M.opaque&&o.enable(17),M.pointsUvs&&o.enable(18),M.decodeVideoTexture&&o.enable(19),M.decodeVideoTextureEmissive&&o.enable(20),M.alphaToCoverage&&o.enable(21),b.push(o.mask)}function y(b){let M=g[b.type],C;if(M){let I=Rn[M];C=y0.clone(I.uniforms)}else C=b.uniforms;return C}function P(b,M){let C;for(let I=0,k=h.length;I<k;I++){let z=h[I];if(z.cacheKey===M){C=z,++C.usedTimes;break}}return C===void 0&&(C=new Ag(i,M,b,r),h.push(C)),C}function S(b){if(--b.usedTimes===0){let M=h.indexOf(b);h[M]=h[h.length-1],h.pop(),b.destroy()}}function E(b){l.remove(b)}function A(){l.dispose()}return{getParameters:m,getProgramCacheKey:p,getUniforms:y,acquireProgram:P,releaseProgram:S,releaseShaderCache:E,programs:h,dispose:A}}function Pg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function Ig(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function yh(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function _h(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,d,g,v,m){let p=i[t];return p===void 0?(p={id:u.id,object:u,geometry:f,material:d,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=p):(p.id=u.id,p.object=u,p.geometry=f,p.material=d,p.groupOrder=g,p.renderOrder=u.renderOrder,p.z=v,p.group=m),t++,p}function o(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?n.push(p):d.transparent===!0?s.push(p):e.push(p)}function l(u,f,d,g,v,m){let p=a(u,f,d,g,v,m);d.transmission>0?n.unshift(p):d.transparent===!0?s.unshift(p):e.unshift(p)}function c(u,f){e.length>1&&e.sort(u||Ig),n.length>1&&n.sort(f||yh),s.length>1&&s.sort(f||yh)}function h(){for(let u=t,f=i.length;u<f;u++){let d=i[u];if(d.id===null)break;d.id=null,d.object=null,d.geometry=null,d.material=null,d.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function Lg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new _h,i.set(n,[a])):s>=r.length?(a=new _h,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function Dg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Wt};break;case"SpotLight":e={position:new D,direction:new D,color:new Wt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Wt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Wt,groundColor:new Wt};break;case"RectAreaLight":e={color:new Wt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function Ng(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new re,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var Ug=0;function Fg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function kg(i){let t=new Dg,e=Ng(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new ce,a=new ce;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let d=0,g=0,v=0,m=0,p=0,x=0,_=0,y=0,P=0,S=0,E=0;c.sort(Fg);for(let b=0,M=c.length;b<M;b++){let C=c[b],I=C.color,k=C.intensity,z=C.distance,U=C.shadow&&C.shadow.map?C.shadow.map.texture:null;if(C.isAmbientLight)h+=I.r*k,u+=I.g*k,f+=I.b*k;else if(C.isLightProbe){for(let N=0;N<9;N++)n.probe[N].addScaledVector(C.sh.coefficients[N],k);E++}else if(C.isDirectionalLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),C.castShadow){let q=C.shadow,G=e.get(C);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.directionalShadow[d]=G,n.directionalShadowMap[d]=U,n.directionalShadowMatrix[d]=C.shadow.matrix,x++}n.directional[d]=N,d++}else if(C.isSpotLight){let N=t.get(C);N.position.setFromMatrixPosition(C.matrixWorld),N.color.copy(I).multiplyScalar(k),N.distance=z,N.coneCos=Math.cos(C.angle),N.penumbraCos=Math.cos(C.angle*(1-C.penumbra)),N.decay=C.decay,n.spot[v]=N;let q=C.shadow;if(C.map&&(n.spotLightMap[P]=C.map,P++,q.updateMatrices(C),C.castShadow&&S++),n.spotLightMatrix[v]=q.matrix,C.castShadow){let G=e.get(C);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,n.spotShadow[v]=G,n.spotShadowMap[v]=U,y++}v++}else if(C.isRectAreaLight){let N=t.get(C);N.color.copy(I).multiplyScalar(k),N.halfWidth.set(C.width*.5,0,0),N.halfHeight.set(0,C.height*.5,0),n.rectArea[m]=N,m++}else if(C.isPointLight){let N=t.get(C);if(N.color.copy(C.color).multiplyScalar(C.intensity),N.distance=C.distance,N.decay=C.decay,C.castShadow){let q=C.shadow,G=e.get(C);G.shadowIntensity=q.intensity,G.shadowBias=q.bias,G.shadowNormalBias=q.normalBias,G.shadowRadius=q.radius,G.shadowMapSize=q.mapSize,G.shadowCameraNear=q.camera.near,G.shadowCameraFar=q.camera.far,n.pointShadow[g]=G,n.pointShadowMap[g]=U,n.pointShadowMatrix[g]=C.shadow.matrix,_++}n.point[g]=N,g++}else if(C.isHemisphereLight){let N=t.get(C);N.skyColor.copy(C.color).multiplyScalar(k),N.groundColor.copy(C.groundColor).multiplyScalar(k),n.hemi[p]=N,p++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=dt.LTC_FLOAT_1,n.rectAreaLTC2=dt.LTC_FLOAT_2):(n.rectAreaLTC1=dt.LTC_HALF_1,n.rectAreaLTC2=dt.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let A=n.hash;(A.directionalLength!==d||A.pointLength!==g||A.spotLength!==v||A.rectAreaLength!==m||A.hemiLength!==p||A.numDirectionalShadows!==x||A.numPointShadows!==_||A.numSpotShadows!==y||A.numSpotMaps!==P||A.numLightProbes!==E)&&(n.directional.length=d,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=p,n.directionalShadow.length=x,n.directionalShadowMap.length=x,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=y,n.spotShadowMap.length=y,n.directionalShadowMatrix.length=x,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=y+P-S,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=S,n.numLightProbes=E,A.directionalLength=d,A.pointLength=g,A.spotLength=v,A.rectAreaLength=m,A.hemiLength=p,A.numDirectionalShadows=x,A.numPointShadows=_,A.numSpotShadows=y,A.numSpotMaps=P,A.numLightProbes=E,n.version=Ug++)}function l(c,h){let u=0,f=0,d=0,g=0,v=0,m=h.matrixWorldInverse;for(let p=0,x=c.length;p<x;p++){let _=c[p];if(_.isDirectionalLight){let y=n.directional[u];y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),u++}else if(_.isSpotLight){let y=n.spot[d];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),y.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),y.direction.sub(s),y.direction.transformDirection(m),d++}else if(_.isRectAreaLight){let y=n.rectArea[g];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),y.halfWidth.set(_.width*.5,0,0),y.halfHeight.set(0,_.height*.5,0),y.halfWidth.applyMatrix4(a),y.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let y=n.point[f];y.position.setFromMatrixPosition(_.matrixWorld),y.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let y=n.hemi[v];y.direction.setFromMatrixPosition(_.matrixWorld),y.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function Mh(i){let t=new kg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function zg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Mh(i),t.set(s,[o])):r>=a.length?(o=new Mh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var gl=class extends vs{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Hf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},vl=class extends vs{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},Og=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,Bg=`uniform sampler2D shadow_pass;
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
}`;function Vg(i,t,e){let n=new Jr,s=new re,r=new re,a=new Le,o=new gl({depthPacking:Xf}),l=new vl,c={},h=e.maxTextureSize,u={[fi]:Ke,[Ke]:fi,[Ee]:Ee},f=new ae({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new re},radius:{value:4}},vertexShader:Og,fragmentShader:Bg}),d=f.clone();d.defines.HORIZONTAL_PASS=1;let g=new De;g.setAttribute("position",new we(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new ie(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=bh;let p=this.type;this.render=function(S,E,A){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||S.length===0)return;let b=i.getRenderTarget(),M=i.getActiveCubeFace(),C=i.getActiveMipmapLevel(),I=i.state;I.setBlending(hi),I.buffers.color.setClear(1,1,1,1),I.buffers.depth.setTest(!0),I.setScissorTest(!1);let k=p!==Vn&&this.type===Vn,z=p===Vn&&this.type!==Vn;for(let U=0,N=S.length;U<N;U++){let q=S[U],G=q.shadow;if(G===void 0){console.warn("THREE.WebGLShadowMap:",q,"has no shadow.");continue}if(G.autoUpdate===!1&&G.needsUpdate===!1)continue;s.copy(G.mapSize);let Q=G.getFrameExtents();if(s.multiply(Q),r.copy(G.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/Q.x),s.x=r.x*Q.x,G.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/Q.y),s.y=r.y*Q.y,G.mapSize.y=r.y)),G.map===null||k===!0||z===!0){let at=this.type!==Vn?{minFilter:Fe,magFilter:Fe}:{};G.map!==null&&G.map.dispose(),G.map=new Ge(s.x,s.y,at),G.map.texture.name=q.name+".shadowMap",G.camera.updateProjectionMatrix()}i.setRenderTarget(G.map),i.clear();let st=G.getViewportCount();for(let at=0;at<st;at++){let It=G.getViewport(at);a.set(r.x*It.x,r.y*It.y,r.x*It.z,r.y*It.w),I.viewport(a),G.updateMatrices(q,at),n=G.getFrustum(),y(E,A,G.camera,q,this.type)}G.isPointLightShadow!==!0&&this.type===Vn&&x(G,A),G.needsUpdate=!1}p=this.type,m.needsUpdate=!1,i.setRenderTarget(b,M,C)};function x(S,E){let A=t.update(v);f.defines.VSM_SAMPLES!==S.blurSamples&&(f.defines.VSM_SAMPLES=S.blurSamples,d.defines.VSM_SAMPLES=S.blurSamples,f.needsUpdate=!0,d.needsUpdate=!0),S.mapPass===null&&(S.mapPass=new Ge(s.x,s.y)),f.uniforms.shadow_pass.value=S.map.texture,f.uniforms.resolution.value=S.mapSize,f.uniforms.radius.value=S.radius,i.setRenderTarget(S.mapPass),i.clear(),i.renderBufferDirect(E,null,A,f,v,null),d.uniforms.shadow_pass.value=S.mapPass.texture,d.uniforms.resolution.value=S.mapSize,d.uniforms.radius.value=S.radius,i.setRenderTarget(S.map),i.clear(),i.renderBufferDirect(E,null,A,d,v,null)}function _(S,E,A,b){let M=null,C=A.isPointLight===!0?S.customDistanceMaterial:S.customDepthMaterial;if(C!==void 0)M=C;else if(M=A.isPointLight===!0?l:o,i.localClippingEnabled&&E.clipShadows===!0&&Array.isArray(E.clippingPlanes)&&E.clippingPlanes.length!==0||E.displacementMap&&E.displacementScale!==0||E.alphaMap&&E.alphaTest>0||E.map&&E.alphaTest>0){let I=M.uuid,k=E.uuid,z=c[I];z===void 0&&(z={},c[I]=z);let U=z[k];U===void 0&&(U=M.clone(),z[k]=U,E.addEventListener("dispose",P)),M=U}if(M.visible=E.visible,M.wireframe=E.wireframe,b===Vn?M.side=E.shadowSide!==null?E.shadowSide:E.side:M.side=E.shadowSide!==null?E.shadowSide:u[E.side],M.alphaMap=E.alphaMap,M.alphaTest=E.alphaTest,M.map=E.map,M.clipShadows=E.clipShadows,M.clippingPlanes=E.clippingPlanes,M.clipIntersection=E.clipIntersection,M.displacementMap=E.displacementMap,M.displacementScale=E.displacementScale,M.displacementBias=E.displacementBias,M.wireframeLinewidth=E.wireframeLinewidth,M.linewidth=E.linewidth,A.isPointLight===!0&&M.isMeshDistanceMaterial===!0){let I=i.properties.get(M);I.light=A}return M}function y(S,E,A,b,M){if(S.visible===!1)return;if(S.layers.test(E.layers)&&(S.isMesh||S.isLine||S.isPoints)&&(S.castShadow||S.receiveShadow&&M===Vn)&&(!S.frustumCulled||n.intersectsObject(S))){S.modelViewMatrix.multiplyMatrices(A.matrixWorldInverse,S.matrixWorld);let k=t.update(S),z=S.material;if(Array.isArray(z)){let U=k.groups;for(let N=0,q=U.length;N<q;N++){let G=U[N],Q=z[G.materialIndex];if(Q&&Q.visible){let st=_(S,Q,b,M);S.onBeforeShadow(i,S,E,A,k,st,G),i.renderBufferDirect(A,null,k,st,S,G),S.onAfterShadow(i,S,E,A,k,st,G)}}}else if(z.visible){let U=_(S,z,b,M);S.onBeforeShadow(i,S,E,A,k,U,null),i.renderBufferDirect(A,null,k,U,S,null),S.onAfterShadow(i,S,E,A,k,U,null)}}let I=S.children;for(let k=0,z=I.length;k<z;k++)y(I[k],E,A,b,M)}function P(S){S.target.removeEventListener("dispose",P);for(let A in c){let b=c[A],M=S.target.uuid;M in b&&(b[M].dispose(),delete b[M])}}}var Gg={[yo]:_o,[Mo]:So,[wo]:Eo,[fs]:bo,[_o]:yo,[So]:Mo,[Eo]:wo,[bo]:fs};function Wg(i,t){function e(){let F=!1,gt=new Le,$=null,it=new Le(0,0,0,0);return{setMask:function(wt){$!==wt&&!F&&(i.colorMask(wt,wt,wt,wt),$=wt)},setLocked:function(wt){F=wt},setClear:function(wt,yt,Zt,Re,He){He===!0&&(wt*=Re,yt*=Re,Zt*=Re),gt.set(wt,yt,Zt,Re),it.equals(gt)===!1&&(i.clearColor(wt,yt,Zt,Re),it.copy(gt))},reset:function(){F=!1,$=null,it.set(-1,0,0,0)}}}function n(){let F=!1,gt=!1,$=null,it=null,wt=null;return{setReversed:function(yt){if(gt!==yt){let Zt=t.get("EXT_clip_control");gt?Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.ZERO_TO_ONE_EXT):Zt.clipControlEXT(Zt.LOWER_LEFT_EXT,Zt.NEGATIVE_ONE_TO_ONE_EXT);let Re=wt;wt=null,this.setClear(Re)}gt=yt},getReversed:function(){return gt},setTest:function(yt){yt?K(i.DEPTH_TEST):mt(i.DEPTH_TEST)},setMask:function(yt){$!==yt&&!F&&(i.depthMask(yt),$=yt)},setFunc:function(yt){if(gt&&(yt=Gg[yt]),it!==yt){switch(yt){case yo:i.depthFunc(i.NEVER);break;case _o:i.depthFunc(i.ALWAYS);break;case Mo:i.depthFunc(i.LESS);break;case fs:i.depthFunc(i.LEQUAL);break;case wo:i.depthFunc(i.EQUAL);break;case bo:i.depthFunc(i.GEQUAL);break;case So:i.depthFunc(i.GREATER);break;case Eo:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}it=yt}},setLocked:function(yt){F=yt},setClear:function(yt){wt!==yt&&(gt&&(yt=1-yt),i.clearDepth(yt),wt=yt)},reset:function(){F=!1,$=null,it=null,wt=null,gt=!1}}}function s(){let F=!1,gt=null,$=null,it=null,wt=null,yt=null,Zt=null,Re=null,He=null;return{setTest:function(me){F||(me?K(i.STENCIL_TEST):mt(i.STENCIL_TEST))},setMask:function(me){gt!==me&&!F&&(i.stencilMask(me),gt=me)},setFunc:function(me,xn,Nn){($!==me||it!==xn||wt!==Nn)&&(i.stencilFunc(me,xn,Nn),$=me,it=xn,wt=Nn)},setOp:function(me,xn,Nn){(yt!==me||Zt!==xn||Re!==Nn)&&(i.stencilOp(me,xn,Nn),yt=me,Zt=xn,Re=Nn)},setLocked:function(me){F=me},setClear:function(me){He!==me&&(i.clearStencil(me),He=me)},reset:function(){F=!1,gt=null,$=null,it=null,wt=null,yt=null,Zt=null,Re=null,He=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,P=null,S=null,E=new Wt(0,0,0),A=0,b=!1,M=null,C=null,I=null,k=null,z=null,U=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),N=!1,q=0,G=i.getParameter(i.VERSION);G.indexOf("WebGL")!==-1?(q=parseFloat(/^WebGL (\d)/.exec(G)[1]),N=q>=1):G.indexOf("OpenGL ES")!==-1&&(q=parseFloat(/^OpenGL ES (\d)/.exec(G)[1]),N=q>=2);let Q=null,st={},at=i.getParameter(i.SCISSOR_BOX),It=i.getParameter(i.VIEWPORT),Pt=new Le().fromArray(at),X=new Le().fromArray(It);function et(F,gt,$,it){let wt=new Uint8Array(4),yt=i.createTexture();i.bindTexture(F,yt),i.texParameteri(F,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(F,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Zt=0;Zt<$;Zt++)F===i.TEXTURE_3D||F===i.TEXTURE_2D_ARRAY?i.texImage3D(gt,0,i.RGBA,1,1,it,0,i.RGBA,i.UNSIGNED_BYTE,wt):i.texImage2D(gt+Zt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,wt);return yt}let ct={};ct[i.TEXTURE_2D]=et(i.TEXTURE_2D,i.TEXTURE_2D,1),ct[i.TEXTURE_CUBE_MAP]=et(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ct[i.TEXTURE_2D_ARRAY]=et(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ct[i.TEXTURE_3D]=et(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),K(i.DEPTH_TEST),a.setFunc(fs),ft(!1),Mt(Sc),K(i.CULL_FACE),L(hi);function K(F){h[F]!==!0&&(i.enable(F),h[F]=!0)}function mt(F){h[F]!==!1&&(i.disable(F),h[F]=!1)}function vt(F,gt){return u[F]!==gt?(i.bindFramebuffer(F,gt),u[F]=gt,F===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=gt),F===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=gt),!0):!1}function Ft(F,gt){let $=d,it=!1;if(F){$=f.get(gt),$===void 0&&($=[],f.set(gt,$));let wt=F.textures;if($.length!==wt.length||$[0]!==i.COLOR_ATTACHMENT0){for(let yt=0,Zt=wt.length;yt<Zt;yt++)$[yt]=i.COLOR_ATTACHMENT0+yt;$.length=wt.length,it=!0}}else $[0]!==i.BACK&&($[0]=i.BACK,it=!0);it&&i.drawBuffers($)}function Kt(F){return g!==F?(i.useProgram(F),g=F,!0):!1}let pt={[Li]:i.FUNC_ADD,[vf]:i.FUNC_SUBTRACT,[xf]:i.FUNC_REVERSE_SUBTRACT};pt[yf]=i.MIN,pt[_f]=i.MAX;let Ot={[Mf]:i.ZERO,[wf]:i.ONE,[bf]:i.SRC_COLOR,[vo]:i.SRC_ALPHA,[Cf]:i.SRC_ALPHA_SATURATE,[Af]:i.DST_COLOR,[Ef]:i.DST_ALPHA,[Sf]:i.ONE_MINUS_SRC_COLOR,[xo]:i.ONE_MINUS_SRC_ALPHA,[Rf]:i.ONE_MINUS_DST_COLOR,[Tf]:i.ONE_MINUS_DST_ALPHA,[Pf]:i.CONSTANT_COLOR,[If]:i.ONE_MINUS_CONSTANT_COLOR,[Lf]:i.CONSTANT_ALPHA,[Df]:i.ONE_MINUS_CONSTANT_ALPHA};function L(F,gt,$,it,wt,yt,Zt,Re,He,me){if(F===hi){v===!0&&(mt(i.BLEND),v=!1);return}if(v===!1&&(K(i.BLEND),v=!0),F!==gf){if(F!==m||me!==b){if((p!==Li||y!==Li)&&(i.blendEquation(i.FUNC_ADD),p=Li,y=Li),me)switch(F){case ls:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFunc(i.ONE,i.ONE);break;case Ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}else switch(F){case ls:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Hs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case Ec:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Tc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",F);break}x=null,_=null,P=null,S=null,E.set(0,0,0),A=0,m=F,b=me}return}wt=wt||gt,yt=yt||$,Zt=Zt||it,(gt!==p||wt!==y)&&(i.blendEquationSeparate(pt[gt],pt[wt]),p=gt,y=wt),($!==x||it!==_||yt!==P||Zt!==S)&&(i.blendFuncSeparate(Ot[$],Ot[it],Ot[yt],Ot[Zt]),x=$,_=it,P=yt,S=Zt),(Re.equals(E)===!1||He!==A)&&(i.blendColor(Re.r,Re.g,Re.b,He),E.copy(Re),A=He),m=F,b=!1}function ee(F,gt){F.side===Ee?mt(i.CULL_FACE):K(i.CULL_FACE);let $=F.side===Ke;gt&&($=!$),ft($),F.blending===ls&&F.transparent===!1?L(hi):L(F.blending,F.blendEquation,F.blendSrc,F.blendDst,F.blendEquationAlpha,F.blendSrcAlpha,F.blendDstAlpha,F.blendColor,F.blendAlpha,F.premultipliedAlpha),a.setFunc(F.depthFunc),a.setTest(F.depthTest),a.setMask(F.depthWrite),r.setMask(F.colorWrite);let it=F.stencilWrite;o.setTest(it),it&&(o.setMask(F.stencilWriteMask),o.setFunc(F.stencilFunc,F.stencilRef,F.stencilFuncMask),o.setOp(F.stencilFail,F.stencilZFail,F.stencilZPass)),Ut(F.polygonOffset,F.polygonOffsetFactor,F.polygonOffsetUnits),F.alphaToCoverage===!0?K(i.SAMPLE_ALPHA_TO_COVERAGE):mt(i.SAMPLE_ALPHA_TO_COVERAGE)}function ft(F){M!==F&&(F?i.frontFace(i.CW):i.frontFace(i.CCW),M=F)}function Mt(F){F!==df?(K(i.CULL_FACE),F!==C&&(F===Sc?i.cullFace(i.BACK):F===pf?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):mt(i.CULL_FACE),C=F}function ht(F){F!==I&&(N&&i.lineWidth(F),I=F)}function Ut(F,gt,$){F?(K(i.POLYGON_OFFSET_FILL),(k!==gt||z!==$)&&(i.polygonOffset(gt,$),k=gt,z=$)):mt(i.POLYGON_OFFSET_FILL)}function St(F){F?K(i.SCISSOR_TEST):mt(i.SCISSOR_TEST)}function R(F){F===void 0&&(F=i.TEXTURE0+U-1),Q!==F&&(i.activeTexture(F),Q=F)}function w(F,gt,$){$===void 0&&(Q===null?$=i.TEXTURE0+U-1:$=Q);let it=st[$];it===void 0&&(it={type:void 0,texture:void 0},st[$]=it),(it.type!==F||it.texture!==gt)&&(Q!==$&&(i.activeTexture($),Q=$),i.bindTexture(F,gt||ct[F]),it.type=F,it.texture=gt)}function V(){let F=st[Q];F!==void 0&&F.type!==void 0&&(i.bindTexture(F.type,null),F.type=void 0,F.texture=void 0)}function J(){try{i.compressedTexImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function j(){try{i.compressedTexImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Et(){try{i.texSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ut(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function xt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ne(){try{i.texStorage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function ot(){try{i.texStorage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Tt(){try{i.texImage2D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Gt(){try{i.texImage3D.apply(i,arguments)}catch(F){console.error("THREE.WebGLState:",F)}}function Xt(F){Pt.equals(F)===!1&&(i.scissor(F.x,F.y,F.z,F.w),Pt.copy(F))}function At(F){X.equals(F)===!1&&(i.viewport(F.x,F.y,F.z,F.w),X.copy(F))}function oe(F,gt){let $=c.get(gt);$===void 0&&($=new WeakMap,c.set(gt,$));let it=$.get(F);it===void 0&&(it=i.getUniformBlockIndex(gt,F.name),$.set(F,it))}function Qt(F,gt){let it=c.get(gt).get(F);l.get(gt)!==it&&(i.uniformBlockBinding(gt,it,F.__bindingPointIndex),l.set(gt,it))}function xe(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},Q=null,st={},u={},f=new WeakMap,d=[],g=null,v=!1,m=null,p=null,x=null,_=null,y=null,P=null,S=null,E=new Wt(0,0,0),A=0,b=!1,M=null,C=null,I=null,k=null,z=null,Pt.set(0,0,i.canvas.width,i.canvas.height),X.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:K,disable:mt,bindFramebuffer:vt,drawBuffers:Ft,useProgram:Kt,setBlending:L,setMaterial:ee,setFlipSided:ft,setCullFace:Mt,setLineWidth:ht,setPolygonOffset:Ut,setScissorTest:St,activeTexture:R,bindTexture:w,unbindTexture:V,compressedTexImage2D:J,compressedTexImage3D:j,texImage2D:Tt,texImage3D:Gt,updateUBOMapping:oe,uniformBlockBinding:Qt,texStorage2D:ne,texStorage3D:ot,texSubImage2D:Z,texSubImage3D:Et,compressedTexSubImage2D:ut,compressedTexSubImage3D:xt,scissor:Xt,viewport:At,reset:xe}}function wh(i,t,e,n){let s=Hg(n);switch(e){case Ch:return i*t;case Ih:return i*t;case Lh:return i*t*2;case Dh:return i*t/s.components*s.byteLength;case Fl:return i*t/s.components*s.byteLength;case Nh:return i*t*2/s.components*s.byteLength;case kl:return i*t*2/s.components*s.byteLength;case Ph:return i*t*3/s.components*s.byteLength;case bn:return i*t*4/s.components*s.byteLength;case zl:return i*t*4/s.components*s.byteLength;case Fr:case kr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case zr:case Or:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Io:case Do:return Math.max(i,16)*Math.max(t,8)/4;case Po:case Lo:return Math.max(i,8)*Math.max(t,8)/2;case No:case Uo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Fo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case ko:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case zo:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Oo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case Bo:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Vo:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Go:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Wo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Ho:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Xo:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case qo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Yo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case Ko:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case $o:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Zo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Br:case Jo:case jo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case Uh:case Qo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case tl:case el:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function Hg(i){switch(i){case qn:case Th:return{byteLength:1,components:1};case Xs:case Ah:case Vi:return{byteLength:2,components:1};case Nl:case Ul:return{byteLength:2,components:4};case mn:case Dl:case Wn:return{byteLength:4,components:1};case Rh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function Xg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new re,h=new WeakMap,u,f=new WeakMap,d=!1;try{d=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(R,w){return d?new OffscreenCanvas(R,w):Wr("canvas")}function v(R,w,V){let J=1,j=St(R);if((j.width>V||j.height>V)&&(J=V/Math.max(j.width,j.height)),J<1)if(typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&R instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&R instanceof ImageBitmap||typeof VideoFrame<"u"&&R instanceof VideoFrame){let Z=Math.floor(J*j.width),Et=Math.floor(J*j.height);u===void 0&&(u=g(Z,Et));let ut=w?g(Z,Et):u;return ut.width=Z,ut.height=Et,ut.getContext("2d").drawImage(R,0,0,Z,Et),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+j.width+"x"+j.height+") to ("+Z+"x"+Et+")."),ut}else return"data"in R&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+j.width+"x"+j.height+")."),R;return R}function m(R){return R.generateMipmaps}function p(R){i.generateMipmap(R)}function x(R){return R.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:R.isWebGL3DRenderTarget?i.TEXTURE_3D:R.isWebGLArrayRenderTarget||R.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(R,w,V,J,j=!1){if(R!==null){if(i[R]!==void 0)return i[R];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+R+"'")}let Z=w;if(w===i.RED&&(V===i.FLOAT&&(Z=i.R32F),V===i.HALF_FLOAT&&(Z=i.R16F),V===i.UNSIGNED_BYTE&&(Z=i.R8)),w===i.RED_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.R8UI),V===i.UNSIGNED_SHORT&&(Z=i.R16UI),V===i.UNSIGNED_INT&&(Z=i.R32UI),V===i.BYTE&&(Z=i.R8I),V===i.SHORT&&(Z=i.R16I),V===i.INT&&(Z=i.R32I)),w===i.RG&&(V===i.FLOAT&&(Z=i.RG32F),V===i.HALF_FLOAT&&(Z=i.RG16F),V===i.UNSIGNED_BYTE&&(Z=i.RG8)),w===i.RG_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RG8UI),V===i.UNSIGNED_SHORT&&(Z=i.RG16UI),V===i.UNSIGNED_INT&&(Z=i.RG32UI),V===i.BYTE&&(Z=i.RG8I),V===i.SHORT&&(Z=i.RG16I),V===i.INT&&(Z=i.RG32I)),w===i.RGB_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),V===i.UNSIGNED_INT&&(Z=i.RGB32UI),V===i.BYTE&&(Z=i.RGB8I),V===i.SHORT&&(Z=i.RGB16I),V===i.INT&&(Z=i.RGB32I)),w===i.RGBA_INTEGER&&(V===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),V===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),V===i.UNSIGNED_INT&&(Z=i.RGBA32UI),V===i.BYTE&&(Z=i.RGBA8I),V===i.SHORT&&(Z=i.RGBA16I),V===i.INT&&(Z=i.RGBA32I)),w===i.RGB&&V===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),w===i.RGBA){let Et=j?sa:le.getTransfer(J);V===i.FLOAT&&(Z=i.RGBA32F),V===i.HALF_FLOAT&&(Z=i.RGBA16F),V===i.UNSIGNED_BYTE&&(Z=Et===ve?i.SRGB8_ALPHA8:i.RGBA8),V===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),V===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function y(R,w){let V;return R?w===null||w===mn||w===ms?V=i.DEPTH24_STENCIL8:w===Wn?V=i.DEPTH32F_STENCIL8:w===Xs&&(V=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):w===null||w===mn||w===ms?V=i.DEPTH_COMPONENT24:w===Wn?V=i.DEPTH_COMPONENT32F:w===Xs&&(V=i.DEPTH_COMPONENT16),V}function P(R,w){return m(R)===!0||R.isFramebufferTexture&&R.minFilter!==Fe&&R.minFilter!==Ye?Math.log2(Math.max(w.width,w.height))+1:R.mipmaps!==void 0&&R.mipmaps.length>0?R.mipmaps.length:R.isCompressedTexture&&Array.isArray(R.image)?w.mipmaps.length:1}function S(R){let w=R.target;w.removeEventListener("dispose",S),A(w),w.isVideoTexture&&h.delete(w)}function E(R){let w=R.target;w.removeEventListener("dispose",E),M(w)}function A(R){let w=n.get(R);if(w.__webglInit===void 0)return;let V=R.source,J=f.get(V);if(J){let j=J[w.__cacheKey];j.usedTimes--,j.usedTimes===0&&b(R),Object.keys(J).length===0&&f.delete(V)}n.remove(R)}function b(R){let w=n.get(R);i.deleteTexture(w.__webglTexture);let V=R.source,J=f.get(V);delete J[w.__cacheKey],a.memory.textures--}function M(R){let w=n.get(R);if(R.depthTexture&&(R.depthTexture.dispose(),n.remove(R.depthTexture)),R.isWebGLCubeRenderTarget)for(let J=0;J<6;J++){if(Array.isArray(w.__webglFramebuffer[J]))for(let j=0;j<w.__webglFramebuffer[J].length;j++)i.deleteFramebuffer(w.__webglFramebuffer[J][j]);else i.deleteFramebuffer(w.__webglFramebuffer[J]);w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer[J])}else{if(Array.isArray(w.__webglFramebuffer))for(let J=0;J<w.__webglFramebuffer.length;J++)i.deleteFramebuffer(w.__webglFramebuffer[J]);else i.deleteFramebuffer(w.__webglFramebuffer);if(w.__webglDepthbuffer&&i.deleteRenderbuffer(w.__webglDepthbuffer),w.__webglMultisampledFramebuffer&&i.deleteFramebuffer(w.__webglMultisampledFramebuffer),w.__webglColorRenderbuffer)for(let J=0;J<w.__webglColorRenderbuffer.length;J++)w.__webglColorRenderbuffer[J]&&i.deleteRenderbuffer(w.__webglColorRenderbuffer[J]);w.__webglDepthRenderbuffer&&i.deleteRenderbuffer(w.__webglDepthRenderbuffer)}let V=R.textures;for(let J=0,j=V.length;J<j;J++){let Z=n.get(V[J]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(V[J])}n.remove(R)}let C=0;function I(){C=0}function k(){let R=C;return R>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+R+" texture units while this GPU supports only "+s.maxTextures),C+=1,R}function z(R){let w=[];return w.push(R.wrapS),w.push(R.wrapT),w.push(R.wrapR||0),w.push(R.magFilter),w.push(R.minFilter),w.push(R.anisotropy),w.push(R.internalFormat),w.push(R.format),w.push(R.type),w.push(R.generateMipmaps),w.push(R.premultiplyAlpha),w.push(R.flipY),w.push(R.unpackAlignment),w.push(R.colorSpace),w.join()}function U(R,w){let V=n.get(R);if(R.isVideoTexture&&ht(R),R.isRenderTargetTexture===!1&&R.version>0&&V.__version!==R.version){let J=R.image;if(J===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(J.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{X(V,R,w);return}}e.bindTexture(i.TEXTURE_2D,V.__webglTexture,i.TEXTURE0+w)}function N(R,w){let V=n.get(R);if(R.version>0&&V.__version!==R.version){X(V,R,w);return}e.bindTexture(i.TEXTURE_2D_ARRAY,V.__webglTexture,i.TEXTURE0+w)}function q(R,w){let V=n.get(R);if(R.version>0&&V.__version!==R.version){X(V,R,w);return}e.bindTexture(i.TEXTURE_3D,V.__webglTexture,i.TEXTURE0+w)}function G(R,w){let V=n.get(R);if(R.version>0&&V.__version!==R.version){et(V,R,w);return}e.bindTexture(i.TEXTURE_CUBE_MAP,V.__webglTexture,i.TEXTURE0+w)}let Q={[Ro]:i.REPEAT,[Ui]:i.CLAMP_TO_EDGE,[Co]:i.MIRRORED_REPEAT},st={[Fe]:i.NEAREST,[Wf]:i.NEAREST_MIPMAP_NEAREST,[pr]:i.NEAREST_MIPMAP_LINEAR,[Ye]:i.LINEAR,[Ba]:i.LINEAR_MIPMAP_NEAREST,[Fi]:i.LINEAR_MIPMAP_LINEAR},at={[Kf]:i.NEVER,[t0]:i.ALWAYS,[$f]:i.LESS,[Fh]:i.LEQUAL,[Zf]:i.EQUAL,[Qf]:i.GEQUAL,[Jf]:i.GREATER,[jf]:i.NOTEQUAL};function It(R,w){if(w.type===Wn&&t.has("OES_texture_float_linear")===!1&&(w.magFilter===Ye||w.magFilter===Ba||w.magFilter===pr||w.magFilter===Fi||w.minFilter===Ye||w.minFilter===Ba||w.minFilter===pr||w.minFilter===Fi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(R,i.TEXTURE_WRAP_S,Q[w.wrapS]),i.texParameteri(R,i.TEXTURE_WRAP_T,Q[w.wrapT]),(R===i.TEXTURE_3D||R===i.TEXTURE_2D_ARRAY)&&i.texParameteri(R,i.TEXTURE_WRAP_R,Q[w.wrapR]),i.texParameteri(R,i.TEXTURE_MAG_FILTER,st[w.magFilter]),i.texParameteri(R,i.TEXTURE_MIN_FILTER,st[w.minFilter]),w.compareFunction&&(i.texParameteri(R,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(R,i.TEXTURE_COMPARE_FUNC,at[w.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(w.magFilter===Fe||w.minFilter!==pr&&w.minFilter!==Fi||w.type===Wn&&t.has("OES_texture_float_linear")===!1)return;if(w.anisotropy>1||n.get(w).__currentAnisotropy){let V=t.get("EXT_texture_filter_anisotropic");i.texParameterf(R,V.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(w.anisotropy,s.getMaxAnisotropy())),n.get(w).__currentAnisotropy=w.anisotropy}}}function Pt(R,w){let V=!1;R.__webglInit===void 0&&(R.__webglInit=!0,w.addEventListener("dispose",S));let J=w.source,j=f.get(J);j===void 0&&(j={},f.set(J,j));let Z=z(w);if(Z!==R.__cacheKey){j[Z]===void 0&&(j[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,V=!0),j[Z].usedTimes++;let Et=j[R.__cacheKey];Et!==void 0&&(j[R.__cacheKey].usedTimes--,Et.usedTimes===0&&b(w)),R.__cacheKey=Z,R.__webglTexture=j[Z].texture}return V}function X(R,w,V){let J=i.TEXTURE_2D;(w.isDataArrayTexture||w.isCompressedArrayTexture)&&(J=i.TEXTURE_2D_ARRAY),w.isData3DTexture&&(J=i.TEXTURE_3D);let j=Pt(R,w),Z=w.source;e.bindTexture(J,R.__webglTexture,i.TEXTURE0+V);let Et=n.get(Z);if(Z.version!==Et.__version||j===!0){e.activeTexture(i.TEXTURE0+V);let ut=le.getPrimaries(le.workingColorSpace),xt=w.colorSpace===li?null:le.getPrimaries(w.colorSpace),ne=w.colorSpace===li||ut===xt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,ne);let ot=v(w.image,!1,s.maxTextureSize);ot=Ut(w,ot);let Tt=r.convert(w.format,w.colorSpace),Gt=r.convert(w.type),Xt=_(w.internalFormat,Tt,Gt,w.colorSpace,w.isVideoTexture);It(J,w);let At,oe=w.mipmaps,Qt=w.isVideoTexture!==!0,xe=Et.__version===void 0||j===!0,F=Z.dataReady,gt=P(w,ot);if(w.isDepthTexture)Xt=y(w.format===gs,w.type),xe&&(Qt?e.texStorage2D(i.TEXTURE_2D,1,Xt,ot.width,ot.height):e.texImage2D(i.TEXTURE_2D,0,Xt,ot.width,ot.height,0,Tt,Gt,null));else if(w.isDataTexture)if(oe.length>0){Qt&&xe&&e.texStorage2D(i.TEXTURE_2D,gt,Xt,oe[0].width,oe[0].height);for(let $=0,it=oe.length;$<it;$++)At=oe[$],Qt?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,At.width,At.height,Tt,Gt,At.data):e.texImage2D(i.TEXTURE_2D,$,Xt,At.width,At.height,0,Tt,Gt,At.data);w.generateMipmaps=!1}else Qt?(xe&&e.texStorage2D(i.TEXTURE_2D,gt,Xt,ot.width,ot.height),F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,ot.width,ot.height,Tt,Gt,ot.data)):e.texImage2D(i.TEXTURE_2D,0,Xt,ot.width,ot.height,0,Tt,Gt,ot.data);else if(w.isCompressedTexture)if(w.isCompressedArrayTexture){Qt&&xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Xt,oe[0].width,oe[0].height,ot.depth);for(let $=0,it=oe.length;$<it;$++)if(At=oe[$],w.format!==bn)if(Tt!==null)if(Qt){if(F)if(w.layerUpdates.size>0){let wt=wh(At.width,At.height,w.format,w.type);for(let yt of w.layerUpdates){let Zt=At.data.subarray(yt*wt/At.data.BYTES_PER_ELEMENT,(yt+1)*wt/At.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,yt,At.width,At.height,1,Tt,Zt)}w.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,At.width,At.height,ot.depth,Tt,At.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,$,Xt,At.width,At.height,ot.depth,0,At.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Qt?F&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,$,0,0,0,At.width,At.height,ot.depth,Tt,Gt,At.data):e.texImage3D(i.TEXTURE_2D_ARRAY,$,Xt,At.width,At.height,ot.depth,0,Tt,Gt,At.data)}else{Qt&&xe&&e.texStorage2D(i.TEXTURE_2D,gt,Xt,oe[0].width,oe[0].height);for(let $=0,it=oe.length;$<it;$++)At=oe[$],w.format!==bn?Tt!==null?Qt?F&&e.compressedTexSubImage2D(i.TEXTURE_2D,$,0,0,At.width,At.height,Tt,At.data):e.compressedTexImage2D(i.TEXTURE_2D,$,Xt,At.width,At.height,0,At.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Qt?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,At.width,At.height,Tt,Gt,At.data):e.texImage2D(i.TEXTURE_2D,$,Xt,At.width,At.height,0,Tt,Gt,At.data)}else if(w.isDataArrayTexture)if(Qt){if(xe&&e.texStorage3D(i.TEXTURE_2D_ARRAY,gt,Xt,ot.width,ot.height,ot.depth),F)if(w.layerUpdates.size>0){let $=wh(ot.width,ot.height,w.format,w.type);for(let it of w.layerUpdates){let wt=ot.data.subarray(it*$/ot.data.BYTES_PER_ELEMENT,(it+1)*$/ot.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,it,ot.width,ot.height,1,Tt,Gt,wt)}w.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,ot.width,ot.height,ot.depth,Tt,Gt,ot.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Xt,ot.width,ot.height,ot.depth,0,Tt,Gt,ot.data);else if(w.isData3DTexture)Qt?(xe&&e.texStorage3D(i.TEXTURE_3D,gt,Xt,ot.width,ot.height,ot.depth),F&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,ot.width,ot.height,ot.depth,Tt,Gt,ot.data)):e.texImage3D(i.TEXTURE_3D,0,Xt,ot.width,ot.height,ot.depth,0,Tt,Gt,ot.data);else if(w.isFramebufferTexture){if(xe)if(Qt)e.texStorage2D(i.TEXTURE_2D,gt,Xt,ot.width,ot.height);else{let $=ot.width,it=ot.height;for(let wt=0;wt<gt;wt++)e.texImage2D(i.TEXTURE_2D,wt,Xt,$,it,0,Tt,Gt,null),$>>=1,it>>=1}}else if(oe.length>0){if(Qt&&xe){let $=St(oe[0]);e.texStorage2D(i.TEXTURE_2D,gt,Xt,$.width,$.height)}for(let $=0,it=oe.length;$<it;$++)At=oe[$],Qt?F&&e.texSubImage2D(i.TEXTURE_2D,$,0,0,Tt,Gt,At):e.texImage2D(i.TEXTURE_2D,$,Xt,Tt,Gt,At);w.generateMipmaps=!1}else if(Qt){if(xe){let $=St(ot);e.texStorage2D(i.TEXTURE_2D,gt,Xt,$.width,$.height)}F&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,Tt,Gt,ot)}else e.texImage2D(i.TEXTURE_2D,0,Xt,Tt,Gt,ot);m(w)&&p(J),Et.__version=Z.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function et(R,w,V){if(w.image.length!==6)return;let J=Pt(R,w),j=w.source;e.bindTexture(i.TEXTURE_CUBE_MAP,R.__webglTexture,i.TEXTURE0+V);let Z=n.get(j);if(j.version!==Z.__version||J===!0){e.activeTexture(i.TEXTURE0+V);let Et=le.getPrimaries(le.workingColorSpace),ut=w.colorSpace===li?null:le.getPrimaries(w.colorSpace),xt=w.colorSpace===li||Et===ut?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,w.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,w.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,w.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,xt);let ne=w.isCompressedTexture||w.image[0].isCompressedTexture,ot=w.image[0]&&w.image[0].isDataTexture,Tt=[];for(let it=0;it<6;it++)!ne&&!ot?Tt[it]=v(w.image[it],!0,s.maxCubemapSize):Tt[it]=ot?w.image[it].image:w.image[it],Tt[it]=Ut(w,Tt[it]);let Gt=Tt[0],Xt=r.convert(w.format,w.colorSpace),At=r.convert(w.type),oe=_(w.internalFormat,Xt,At,w.colorSpace),Qt=w.isVideoTexture!==!0,xe=Z.__version===void 0||J===!0,F=j.dataReady,gt=P(w,Gt);It(i.TEXTURE_CUBE_MAP,w);let $;if(ne){Qt&&xe&&e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,oe,Gt.width,Gt.height);for(let it=0;it<6;it++){$=Tt[it].mipmaps;for(let wt=0;wt<$.length;wt++){let yt=$[wt];w.format!==bn?Xt!==null?Qt?F&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,0,0,yt.width,yt.height,Xt,yt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,oe,yt.width,yt.height,0,yt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,0,0,yt.width,yt.height,Xt,At,yt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt,oe,yt.width,yt.height,0,Xt,At,yt.data)}}}else{if($=w.mipmaps,Qt&&xe){$.length>0&&gt++;let it=St(Tt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,gt,oe,it.width,it.height)}for(let it=0;it<6;it++)if(ot){Qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Tt[it].width,Tt[it].height,Xt,At,Tt[it].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,oe,Tt[it].width,Tt[it].height,0,Xt,At,Tt[it].data);for(let wt=0;wt<$.length;wt++){let Zt=$[wt].image[it].image;Qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,0,0,Zt.width,Zt.height,Xt,At,Zt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,oe,Zt.width,Zt.height,0,Xt,At,Zt.data)}}else{Qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,0,0,Xt,At,Tt[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,0,oe,Xt,At,Tt[it]);for(let wt=0;wt<$.length;wt++){let yt=$[wt];Qt?F&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,0,0,Xt,At,yt.image[it]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+it,wt+1,oe,Xt,At,yt.image[it])}}}m(w)&&p(i.TEXTURE_CUBE_MAP),Z.__version=j.version,w.onUpdate&&w.onUpdate(w)}R.__version=w.version}function ct(R,w,V,J,j,Z){let Et=r.convert(V.format,V.colorSpace),ut=r.convert(V.type),xt=_(V.internalFormat,Et,ut,V.colorSpace),ne=n.get(w),ot=n.get(V);if(ot.__renderTarget=w,!ne.__hasExternalTextures){let Tt=Math.max(1,w.width>>Z),Gt=Math.max(1,w.height>>Z);j===i.TEXTURE_3D||j===i.TEXTURE_2D_ARRAY?e.texImage3D(j,Z,xt,Tt,Gt,w.depth,0,Et,ut,null):e.texImage2D(j,Z,xt,Tt,Gt,0,Et,ut,null)}e.bindFramebuffer(i.FRAMEBUFFER,R),Mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,J,j,ot.__webglTexture,0,ft(w)):(j===i.TEXTURE_2D||j>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&j<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,J,j,ot.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function K(R,w,V){if(i.bindRenderbuffer(i.RENDERBUFFER,R),w.depthBuffer){let J=w.depthTexture,j=J&&J.isDepthTexture?J.type:null,Z=y(w.stencilBuffer,j),Et=w.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ut=ft(w);Mt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ut,Z,w.width,w.height):V?i.renderbufferStorageMultisample(i.RENDERBUFFER,ut,Z,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,Z,w.width,w.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Et,i.RENDERBUFFER,R)}else{let J=w.textures;for(let j=0;j<J.length;j++){let Z=J[j],Et=r.convert(Z.format,Z.colorSpace),ut=r.convert(Z.type),xt=_(Z.internalFormat,Et,ut,Z.colorSpace),ne=ft(w);V&&Mt(w)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,ne,xt,w.width,w.height):Mt(w)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ne,xt,w.width,w.height):i.renderbufferStorage(i.RENDERBUFFER,xt,w.width,w.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function mt(R,w){if(w&&w.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,R),!(w.depthTexture&&w.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let J=n.get(w.depthTexture);J.__renderTarget=w,(!J.__webglTexture||w.depthTexture.image.width!==w.width||w.depthTexture.image.height!==w.height)&&(w.depthTexture.image.width=w.width,w.depthTexture.image.height=w.height,w.depthTexture.needsUpdate=!0),U(w.depthTexture,0);let j=J.__webglTexture,Z=ft(w);if(w.depthTexture.format===cs)Mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,j,0);else if(w.depthTexture.format===gs)Mt(w)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,j,0);else throw new Error("Unknown depthTexture format")}function vt(R){let w=n.get(R),V=R.isWebGLCubeRenderTarget===!0;if(w.__boundDepthTexture!==R.depthTexture){let J=R.depthTexture;if(w.__depthDisposeCallback&&w.__depthDisposeCallback(),J){let j=()=>{delete w.__boundDepthTexture,delete w.__depthDisposeCallback,J.removeEventListener("dispose",j)};J.addEventListener("dispose",j),w.__depthDisposeCallback=j}w.__boundDepthTexture=J}if(R.depthTexture&&!w.__autoAllocateDepthBuffer){if(V)throw new Error("target.depthTexture not supported in Cube render targets");mt(w.__webglFramebuffer,R)}else if(V){w.__webglDepthbuffer=[];for(let J=0;J<6;J++)if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer[J]),w.__webglDepthbuffer[J]===void 0)w.__webglDepthbuffer[J]=i.createRenderbuffer(),K(w.__webglDepthbuffer[J],R,!1);else{let j=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=w.__webglDepthbuffer[J];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,j,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,w.__webglFramebuffer),w.__webglDepthbuffer===void 0)w.__webglDepthbuffer=i.createRenderbuffer(),K(w.__webglDepthbuffer,R,!1);else{let J=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,j=w.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,j),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,j)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Ft(R,w,V){let J=n.get(R);w!==void 0&&ct(J.__webglFramebuffer,R,R.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),V!==void 0&&vt(R)}function Kt(R){let w=R.texture,V=n.get(R),J=n.get(w);R.addEventListener("dispose",E);let j=R.textures,Z=R.isWebGLCubeRenderTarget===!0,Et=j.length>1;if(Et||(J.__webglTexture===void 0&&(J.__webglTexture=i.createTexture()),J.__version=w.version,a.memory.textures++),Z){V.__webglFramebuffer=[];for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer[ut]=[];for(let xt=0;xt<w.mipmaps.length;xt++)V.__webglFramebuffer[ut][xt]=i.createFramebuffer()}else V.__webglFramebuffer[ut]=i.createFramebuffer()}else{if(w.mipmaps&&w.mipmaps.length>0){V.__webglFramebuffer=[];for(let ut=0;ut<w.mipmaps.length;ut++)V.__webglFramebuffer[ut]=i.createFramebuffer()}else V.__webglFramebuffer=i.createFramebuffer();if(Et)for(let ut=0,xt=j.length;ut<xt;ut++){let ne=n.get(j[ut]);ne.__webglTexture===void 0&&(ne.__webglTexture=i.createTexture(),a.memory.textures++)}if(R.samples>0&&Mt(R)===!1){V.__webglMultisampledFramebuffer=i.createFramebuffer(),V.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,V.__webglMultisampledFramebuffer);for(let ut=0;ut<j.length;ut++){let xt=j[ut];V.__webglColorRenderbuffer[ut]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,V.__webglColorRenderbuffer[ut]);let ne=r.convert(xt.format,xt.colorSpace),ot=r.convert(xt.type),Tt=_(xt.internalFormat,ne,ot,xt.colorSpace,R.isXRRenderTarget===!0),Gt=ft(R);i.renderbufferStorageMultisample(i.RENDERBUFFER,Gt,Tt,R.width,R.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ut,i.RENDERBUFFER,V.__webglColorRenderbuffer[ut])}i.bindRenderbuffer(i.RENDERBUFFER,null),R.depthBuffer&&(V.__webglDepthRenderbuffer=i.createRenderbuffer(),K(V.__webglDepthRenderbuffer,R,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,J.__webglTexture),It(i.TEXTURE_CUBE_MAP,w);for(let ut=0;ut<6;ut++)if(w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)ct(V.__webglFramebuffer[ut][xt],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,xt);else ct(V.__webglFramebuffer[ut],R,w,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ut,0);m(w)&&p(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Et){for(let ut=0,xt=j.length;ut<xt;ut++){let ne=j[ut],ot=n.get(ne);e.bindTexture(i.TEXTURE_2D,ot.__webglTexture),It(i.TEXTURE_2D,ne),ct(V.__webglFramebuffer,R,ne,i.COLOR_ATTACHMENT0+ut,i.TEXTURE_2D,0),m(ne)&&p(i.TEXTURE_2D)}e.unbindTexture()}else{let ut=i.TEXTURE_2D;if((R.isWebGL3DRenderTarget||R.isWebGLArrayRenderTarget)&&(ut=R.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ut,J.__webglTexture),It(ut,w),w.mipmaps&&w.mipmaps.length>0)for(let xt=0;xt<w.mipmaps.length;xt++)ct(V.__webglFramebuffer[xt],R,w,i.COLOR_ATTACHMENT0,ut,xt);else ct(V.__webglFramebuffer,R,w,i.COLOR_ATTACHMENT0,ut,0);m(w)&&p(ut),e.unbindTexture()}R.depthBuffer&&vt(R)}function pt(R){let w=R.textures;for(let V=0,J=w.length;V<J;V++){let j=w[V];if(m(j)){let Z=x(R),Et=n.get(j).__webglTexture;e.bindTexture(Z,Et),p(Z),e.unbindTexture()}}}let Ot=[],L=[];function ee(R){if(R.samples>0){if(Mt(R)===!1){let w=R.textures,V=R.width,J=R.height,j=i.COLOR_BUFFER_BIT,Z=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Et=n.get(R),ut=w.length>1;if(ut)for(let xt=0;xt<w.length;xt++)e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Et.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglFramebuffer);for(let xt=0;xt<w.length;xt++){if(R.resolveDepthBuffer&&(R.depthBuffer&&(j|=i.DEPTH_BUFFER_BIT),R.stencilBuffer&&R.resolveStencilBuffer&&(j|=i.STENCIL_BUFFER_BIT)),ut){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);let ne=n.get(w[xt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,ne,0)}i.blitFramebuffer(0,0,V,J,0,0,V,J,j,i.NEAREST),l===!0&&(Ot.length=0,L.length=0,Ot.push(i.COLOR_ATTACHMENT0+xt),R.depthBuffer&&R.resolveDepthBuffer===!1&&(Ot.push(Z),L.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,L)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ot))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ut)for(let xt=0;xt<w.length;xt++){e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.RENDERBUFFER,Et.__webglColorRenderbuffer[xt]);let ne=n.get(w[xt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Et.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+xt,i.TEXTURE_2D,ne,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Et.__webglMultisampledFramebuffer)}else if(R.depthBuffer&&R.resolveDepthBuffer===!1&&l){let w=R.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[w])}}}function ft(R){return Math.min(s.maxSamples,R.samples)}function Mt(R){let w=n.get(R);return R.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&w.__useRenderToTexture!==!1}function ht(R){let w=a.render.frame;h.get(R)!==w&&(h.set(R,w),R.update())}function Ut(R,w){let V=R.colorSpace,J=R.format,j=R.type;return R.isCompressedTexture===!0||R.isVideoTexture===!0||V!==gi&&V!==li&&(le.getTransfer(V)===ve?(J!==bn||j!==qn)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",V)),w}function St(R){return typeof HTMLImageElement<"u"&&R instanceof HTMLImageElement?(c.width=R.naturalWidth||R.width,c.height=R.naturalHeight||R.height):typeof VideoFrame<"u"&&R instanceof VideoFrame?(c.width=R.displayWidth,c.height=R.displayHeight):(c.width=R.width,c.height=R.height),c}this.allocateTextureUnit=k,this.resetTextureUnits=I,this.setTexture2D=U,this.setTexture2DArray=N,this.setTexture3D=q,this.setTextureCube=G,this.rebindTextures=Ft,this.setupRenderTarget=Kt,this.updateRenderTargetMipmap=pt,this.updateMultisampleRenderTarget=ee,this.setupDepthRenderbuffer=vt,this.setupFrameBufferTexture=ct,this.useMultisampledRTT=Mt}function qg(i,t){function e(n,s=li){let r,a=le.getTransfer(s);if(n===qn)return i.UNSIGNED_BYTE;if(n===Nl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ul)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Rh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Th)return i.BYTE;if(n===Ah)return i.SHORT;if(n===Xs)return i.UNSIGNED_SHORT;if(n===Dl)return i.INT;if(n===mn)return i.UNSIGNED_INT;if(n===Wn)return i.FLOAT;if(n===Vi)return i.HALF_FLOAT;if(n===Ch)return i.ALPHA;if(n===Ph)return i.RGB;if(n===bn)return i.RGBA;if(n===Ih)return i.LUMINANCE;if(n===Lh)return i.LUMINANCE_ALPHA;if(n===cs)return i.DEPTH_COMPONENT;if(n===gs)return i.DEPTH_STENCIL;if(n===Dh)return i.RED;if(n===Fl)return i.RED_INTEGER;if(n===Nh)return i.RG;if(n===kl)return i.RG_INTEGER;if(n===zl)return i.RGBA_INTEGER;if(n===Fr||n===kr||n===zr||n===Or)if(a===ve)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===Fr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===Fr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===kr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===zr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Or)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Po||n===Io||n===Lo||n===Do)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Po)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Io)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Lo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===Do)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===No||n===Uo||n===Fo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===No||n===Uo)return a===ve?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===Fo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===ko||n===zo||n===Oo||n===Bo||n===Vo||n===Go||n===Wo||n===Ho||n===Xo||n===qo||n===Yo||n===Ko||n===$o||n===Zo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===ko)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===zo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Oo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===Bo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Vo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Go)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Wo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Ho)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Xo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===qo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Yo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===Ko)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===$o)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Zo)return a===ve?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Br||n===Jo||n===jo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Br)return a===ve?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===Jo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===jo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===Uh||n===Qo||n===tl||n===el)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Br)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Qo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===tl)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===el)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ms?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var xl=class extends We{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},ci=class extends Sn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Yg={type:"move"},Ws=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new ci,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new ci,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new ci,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),p=this._getHandJoint(c,v);m!==null&&(p.matrix.fromArray(m.transform.matrix),p.matrix.decompose(p.position,p.rotation,p.scale),p.matrixWorldNeedsUpdate=!0,p.jointRadius=m.radius),p.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),d=.02,g=.005;c.inputState.pinching&&f>d+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=d-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Yg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new ci;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Kg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,$g=`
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

}`,yl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new cn,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new ae({vertexShader:Kg,fragmentShader:$g,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new ie(new zi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},_l=class extends di{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,d=null,g=null,v=new yl,m=e.getContextAttributes(),p=null,x=null,_=[],y=[],P=new re,S=null,E=new We;E.viewport=new Le;let A=new We;A.viewport=new Le;let b=[E,A],M=new xl,C=null,I=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(X){let et=_[X];return et===void 0&&(et=new Ws,_[X]=et),et.getTargetRaySpace()},this.getControllerGrip=function(X){let et=_[X];return et===void 0&&(et=new Ws,_[X]=et),et.getGripSpace()},this.getHand=function(X){let et=_[X];return et===void 0&&(et=new Ws,_[X]=et),et.getHandSpace()};function k(X){let et=y.indexOf(X.inputSource);if(et===-1)return;let ct=_[et];ct!==void 0&&(ct.update(X.inputSource,X.frame,c||a),ct.dispatchEvent({type:X.type,data:X.inputSource}))}function z(){s.removeEventListener("select",k),s.removeEventListener("selectstart",k),s.removeEventListener("selectend",k),s.removeEventListener("squeeze",k),s.removeEventListener("squeezestart",k),s.removeEventListener("squeezeend",k),s.removeEventListener("end",z),s.removeEventListener("inputsourceschange",U);for(let X=0;X<_.length;X++){let et=y[X];et!==null&&(y[X]=null,_[X].disconnect(et))}C=null,I=null,v.reset(),t.setRenderTarget(p),d=null,f=null,u=null,s=null,x=null,Pt.stop(),n.isPresenting=!1,t.setPixelRatio(S),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(X){r=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(X){o=X,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(X){c=X},this.getBaseLayer=function(){return f!==null?f:d},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(X){if(s=X,s!==null){if(p=t.getRenderTarget(),s.addEventListener("select",k),s.addEventListener("selectstart",k),s.addEventListener("selectend",k),s.addEventListener("squeeze",k),s.addEventListener("squeezestart",k),s.addEventListener("squeezeend",k),s.addEventListener("end",z),s.addEventListener("inputsourceschange",U),m.xrCompatible!==!0&&await e.makeXRCompatible(),S=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let et={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};d=new XRWebGLLayer(s,e,et),s.updateRenderState({baseLayer:d}),t.setPixelRatio(1),t.setSize(d.framebufferWidth,d.framebufferHeight,!1),x=new Ge(d.framebufferWidth,d.framebufferHeight,{format:bn,type:qn,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let et=null,ct=null,K=null;m.depth&&(K=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,et=m.stencil?gs:cs,ct=m.stencil?ms:mn);let mt={colorFormat:e.RGBA8,depthFormat:K,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(mt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),x=new Ge(f.textureWidth,f.textureHeight,{format:bn,type:qn,depthTexture:new Kn(f.textureWidth,f.textureHeight,ct,void 0,void 0,void 0,void 0,void 0,void 0,et),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}x.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Pt.setContext(s),Pt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function U(X){for(let et=0;et<X.removed.length;et++){let ct=X.removed[et],K=y.indexOf(ct);K>=0&&(y[K]=null,_[K].disconnect(ct))}for(let et=0;et<X.added.length;et++){let ct=X.added[et],K=y.indexOf(ct);if(K===-1){for(let vt=0;vt<_.length;vt++)if(vt>=y.length){y.push(ct),K=vt;break}else if(y[vt]===null){y[vt]=ct,K=vt;break}if(K===-1)break}let mt=_[K];mt&&mt.connect(ct)}}let N=new D,q=new D;function G(X,et,ct){N.setFromMatrixPosition(et.matrixWorld),q.setFromMatrixPosition(ct.matrixWorld);let K=N.distanceTo(q),mt=et.projectionMatrix.elements,vt=ct.projectionMatrix.elements,Ft=mt[14]/(mt[10]-1),Kt=mt[14]/(mt[10]+1),pt=(mt[9]+1)/mt[5],Ot=(mt[9]-1)/mt[5],L=(mt[8]-1)/mt[0],ee=(vt[8]+1)/vt[0],ft=Ft*L,Mt=Ft*ee,ht=K/(-L+ee),Ut=ht*-L;if(et.matrixWorld.decompose(X.position,X.quaternion,X.scale),X.translateX(Ut),X.translateZ(ht),X.matrixWorld.compose(X.position,X.quaternion,X.scale),X.matrixWorldInverse.copy(X.matrixWorld).invert(),mt[10]===-1)X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse);else{let St=Ft+ht,R=Kt+ht,w=ft-Ut,V=Mt+(K-Ut),J=pt*Kt/R*St,j=Ot*Kt/R*St;X.projectionMatrix.makePerspective(w,V,J,j,St,R),X.projectionMatrixInverse.copy(X.projectionMatrix).invert()}}function Q(X,et){et===null?X.matrixWorld.copy(X.matrix):X.matrixWorld.multiplyMatrices(et.matrixWorld,X.matrix),X.matrixWorldInverse.copy(X.matrixWorld).invert()}this.updateCamera=function(X){if(s===null)return;let et=X.near,ct=X.far;v.texture!==null&&(v.depthNear>0&&(et=v.depthNear),v.depthFar>0&&(ct=v.depthFar)),M.near=A.near=E.near=et,M.far=A.far=E.far=ct,(C!==M.near||I!==M.far)&&(s.updateRenderState({depthNear:M.near,depthFar:M.far}),C=M.near,I=M.far),E.layers.mask=X.layers.mask|2,A.layers.mask=X.layers.mask|4,M.layers.mask=E.layers.mask|A.layers.mask;let K=X.parent,mt=M.cameras;Q(M,K);for(let vt=0;vt<mt.length;vt++)Q(mt[vt],K);mt.length===2?G(M,E,A):M.projectionMatrix.copy(E.projectionMatrix),st(X,M,K)};function st(X,et,ct){ct===null?X.matrix.copy(et.matrixWorld):(X.matrix.copy(ct.matrixWorld),X.matrix.invert(),X.matrix.multiply(et.matrixWorld)),X.matrix.decompose(X.position,X.quaternion,X.scale),X.updateMatrixWorld(!0),X.projectionMatrix.copy(et.projectionMatrix),X.projectionMatrixInverse.copy(et.projectionMatrixInverse),X.isPerspectiveCamera&&(X.fov=il*2*Math.atan(1/X.projectionMatrix.elements[5]),X.zoom=1)}this.getCamera=function(){return M},this.getFoveation=function(){if(!(f===null&&d===null))return l},this.setFoveation=function(X){l=X,f!==null&&(f.fixedFoveation=X),d!==null&&d.fixedFoveation!==void 0&&(d.fixedFoveation=X)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(M)};let at=null;function It(X,et){if(h=et.getViewerPose(c||a),g=et,h!==null){let ct=h.views;d!==null&&(t.setRenderTargetFramebuffer(x,d.framebuffer),t.setRenderTarget(x));let K=!1;ct.length!==M.cameras.length&&(M.cameras.length=0,K=!0);for(let vt=0;vt<ct.length;vt++){let Ft=ct[vt],Kt=null;if(d!==null)Kt=d.getViewport(Ft);else{let Ot=u.getViewSubImage(f,Ft);Kt=Ot.viewport,vt===0&&(t.setRenderTargetTextures(x,Ot.colorTexture,f.ignoreDepthValues?void 0:Ot.depthStencilTexture),t.setRenderTarget(x))}let pt=b[vt];pt===void 0&&(pt=new We,pt.layers.enable(vt),pt.viewport=new Le,b[vt]=pt),pt.matrix.fromArray(Ft.transform.matrix),pt.matrix.decompose(pt.position,pt.quaternion,pt.scale),pt.projectionMatrix.fromArray(Ft.projectionMatrix),pt.projectionMatrixInverse.copy(pt.projectionMatrix).invert(),pt.viewport.set(Kt.x,Kt.y,Kt.width,Kt.height),vt===0&&(M.matrix.copy(pt.matrix),M.matrix.decompose(M.position,M.quaternion,M.scale)),K===!0&&M.cameras.push(pt)}let mt=s.enabledFeatures;if(mt&&mt.includes("depth-sensing")){let vt=u.getDepthInformation(ct[0]);vt&&vt.isValid&&vt.texture&&v.init(t,vt,s.renderState)}}for(let ct=0;ct<_.length;ct++){let K=y[ct],mt=_[ct];K!==null&&mt!==void 0&&mt.update(K,et,c||a)}at&&at(X,et),et.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:et}),g=null}let Pt=new Bh;Pt.setAnimationLoop(It),this.setAnimationLoop=function(X){at=X},this.dispose=function(){}}},Pi=new Yn,Zg=new ce;function Jg(i,t){function e(m,p){m.matrixAutoUpdate===!0&&m.updateMatrix(),p.value.copy(m.matrix)}function n(m,p){p.color.getRGB(m.fogColor.value,Oh(i)),p.isFog?(m.fogNear.value=p.near,m.fogFar.value=p.far):p.isFogExp2&&(m.fogDensity.value=p.density)}function s(m,p,x,_,y){p.isMeshBasicMaterial||p.isMeshLambertMaterial?r(m,p):p.isMeshToonMaterial?(r(m,p),u(m,p)):p.isMeshPhongMaterial?(r(m,p),h(m,p)):p.isMeshStandardMaterial?(r(m,p),f(m,p),p.isMeshPhysicalMaterial&&d(m,p,y)):p.isMeshMatcapMaterial?(r(m,p),g(m,p)):p.isMeshDepthMaterial?r(m,p):p.isMeshDistanceMaterial?(r(m,p),v(m,p)):p.isMeshNormalMaterial?r(m,p):p.isLineBasicMaterial?(a(m,p),p.isLineDashedMaterial&&o(m,p)):p.isPointsMaterial?l(m,p,x,_):p.isSpriteMaterial?c(m,p):p.isShadowMaterial?(m.color.value.copy(p.color),m.opacity.value=p.opacity):p.isShaderMaterial&&(p.uniformsNeedUpdate=!1)}function r(m,p){m.opacity.value=p.opacity,p.color&&m.diffuse.value.copy(p.color),p.emissive&&m.emissive.value.copy(p.emissive).multiplyScalar(p.emissiveIntensity),p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.bumpMap&&(m.bumpMap.value=p.bumpMap,e(p.bumpMap,m.bumpMapTransform),m.bumpScale.value=p.bumpScale,p.side===Ke&&(m.bumpScale.value*=-1)),p.normalMap&&(m.normalMap.value=p.normalMap,e(p.normalMap,m.normalMapTransform),m.normalScale.value.copy(p.normalScale),p.side===Ke&&m.normalScale.value.negate()),p.displacementMap&&(m.displacementMap.value=p.displacementMap,e(p.displacementMap,m.displacementMapTransform),m.displacementScale.value=p.displacementScale,m.displacementBias.value=p.displacementBias),p.emissiveMap&&(m.emissiveMap.value=p.emissiveMap,e(p.emissiveMap,m.emissiveMapTransform)),p.specularMap&&(m.specularMap.value=p.specularMap,e(p.specularMap,m.specularMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest);let x=t.get(p),_=x.envMap,y=x.envMapRotation;_&&(m.envMap.value=_,Pi.copy(y),Pi.x*=-1,Pi.y*=-1,Pi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(Pi.y*=-1,Pi.z*=-1),m.envMapRotation.value.setFromMatrix4(Zg.makeRotationFromEuler(Pi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=p.reflectivity,m.ior.value=p.ior,m.refractionRatio.value=p.refractionRatio),p.lightMap&&(m.lightMap.value=p.lightMap,m.lightMapIntensity.value=p.lightMapIntensity,e(p.lightMap,m.lightMapTransform)),p.aoMap&&(m.aoMap.value=p.aoMap,m.aoMapIntensity.value=p.aoMapIntensity,e(p.aoMap,m.aoMapTransform))}function a(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform))}function o(m,p){m.dashSize.value=p.dashSize,m.totalSize.value=p.dashSize+p.gapSize,m.scale.value=p.scale}function l(m,p,x,_){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.size.value=p.size*x,m.scale.value=_*.5,p.map&&(m.map.value=p.map,e(p.map,m.uvTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function c(m,p){m.diffuse.value.copy(p.color),m.opacity.value=p.opacity,m.rotation.value=p.rotation,p.map&&(m.map.value=p.map,e(p.map,m.mapTransform)),p.alphaMap&&(m.alphaMap.value=p.alphaMap,e(p.alphaMap,m.alphaMapTransform)),p.alphaTest>0&&(m.alphaTest.value=p.alphaTest)}function h(m,p){m.specular.value.copy(p.specular),m.shininess.value=Math.max(p.shininess,1e-4)}function u(m,p){p.gradientMap&&(m.gradientMap.value=p.gradientMap)}function f(m,p){m.metalness.value=p.metalness,p.metalnessMap&&(m.metalnessMap.value=p.metalnessMap,e(p.metalnessMap,m.metalnessMapTransform)),m.roughness.value=p.roughness,p.roughnessMap&&(m.roughnessMap.value=p.roughnessMap,e(p.roughnessMap,m.roughnessMapTransform)),p.envMap&&(m.envMapIntensity.value=p.envMapIntensity)}function d(m,p,x){m.ior.value=p.ior,p.sheen>0&&(m.sheenColor.value.copy(p.sheenColor).multiplyScalar(p.sheen),m.sheenRoughness.value=p.sheenRoughness,p.sheenColorMap&&(m.sheenColorMap.value=p.sheenColorMap,e(p.sheenColorMap,m.sheenColorMapTransform)),p.sheenRoughnessMap&&(m.sheenRoughnessMap.value=p.sheenRoughnessMap,e(p.sheenRoughnessMap,m.sheenRoughnessMapTransform))),p.clearcoat>0&&(m.clearcoat.value=p.clearcoat,m.clearcoatRoughness.value=p.clearcoatRoughness,p.clearcoatMap&&(m.clearcoatMap.value=p.clearcoatMap,e(p.clearcoatMap,m.clearcoatMapTransform)),p.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=p.clearcoatRoughnessMap,e(p.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),p.clearcoatNormalMap&&(m.clearcoatNormalMap.value=p.clearcoatNormalMap,e(p.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(p.clearcoatNormalScale),p.side===Ke&&m.clearcoatNormalScale.value.negate())),p.dispersion>0&&(m.dispersion.value=p.dispersion),p.iridescence>0&&(m.iridescence.value=p.iridescence,m.iridescenceIOR.value=p.iridescenceIOR,m.iridescenceThicknessMinimum.value=p.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=p.iridescenceThicknessRange[1],p.iridescenceMap&&(m.iridescenceMap.value=p.iridescenceMap,e(p.iridescenceMap,m.iridescenceMapTransform)),p.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=p.iridescenceThicknessMap,e(p.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),p.transmission>0&&(m.transmission.value=p.transmission,m.transmissionSamplerMap.value=x.texture,m.transmissionSamplerSize.value.set(x.width,x.height),p.transmissionMap&&(m.transmissionMap.value=p.transmissionMap,e(p.transmissionMap,m.transmissionMapTransform)),m.thickness.value=p.thickness,p.thicknessMap&&(m.thicknessMap.value=p.thicknessMap,e(p.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=p.attenuationDistance,m.attenuationColor.value.copy(p.attenuationColor)),p.anisotropy>0&&(m.anisotropyVector.value.set(p.anisotropy*Math.cos(p.anisotropyRotation),p.anisotropy*Math.sin(p.anisotropyRotation)),p.anisotropyMap&&(m.anisotropyMap.value=p.anisotropyMap,e(p.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=p.specularIntensity,m.specularColor.value.copy(p.specularColor),p.specularColorMap&&(m.specularColorMap.value=p.specularColorMap,e(p.specularColorMap,m.specularColorMapTransform)),p.specularIntensityMap&&(m.specularIntensityMap.value=p.specularIntensityMap,e(p.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,p){p.matcap&&(m.matcap.value=p.matcap)}function v(m,p){let x=t.get(p).light;m.referencePosition.value.setFromMatrixPosition(x.matrixWorld),m.nearDistance.value=x.shadow.camera.near,m.farDistance.value=x.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function jg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(x,_){let y=_.program;n.uniformBlockBinding(x,y)}function c(x,_){let y=s[x.id];y===void 0&&(g(x),y=h(x),s[x.id]=y,x.addEventListener("dispose",m));let P=_.program;n.updateUBOMapping(x,P);let S=t.render.frame;r[x.id]!==S&&(f(x),r[x.id]=S)}function h(x){let _=u();x.__bindingPointIndex=_;let y=i.createBuffer(),P=x.__size,S=x.usage;return i.bindBuffer(i.UNIFORM_BUFFER,y),i.bufferData(i.UNIFORM_BUFFER,P,S),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,y),y}function u(){for(let x=0;x<o;x++)if(a.indexOf(x)===-1)return a.push(x),x;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(x){let _=s[x.id],y=x.uniforms,P=x.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let S=0,E=y.length;S<E;S++){let A=Array.isArray(y[S])?y[S]:[y[S]];for(let b=0,M=A.length;b<M;b++){let C=A[b];if(d(C,S,b,P)===!0){let I=C.__offset,k=Array.isArray(C.value)?C.value:[C.value],z=0;for(let U=0;U<k.length;U++){let N=k[U],q=v(N);typeof N=="number"||typeof N=="boolean"?(C.__data[0]=N,i.bufferSubData(i.UNIFORM_BUFFER,I+z,C.__data)):N.isMatrix3?(C.__data[0]=N.elements[0],C.__data[1]=N.elements[1],C.__data[2]=N.elements[2],C.__data[3]=0,C.__data[4]=N.elements[3],C.__data[5]=N.elements[4],C.__data[6]=N.elements[5],C.__data[7]=0,C.__data[8]=N.elements[6],C.__data[9]=N.elements[7],C.__data[10]=N.elements[8],C.__data[11]=0):(N.toArray(C.__data,z),z+=q.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,I,C.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function d(x,_,y,P){let S=x.value,E=_+"_"+y;if(P[E]===void 0)return typeof S=="number"||typeof S=="boolean"?P[E]=S:P[E]=S.clone(),!0;{let A=P[E];if(typeof S=="number"||typeof S=="boolean"){if(A!==S)return P[E]=S,!0}else if(A.equals(S)===!1)return A.copy(S),!0}return!1}function g(x){let _=x.uniforms,y=0,P=16;for(let E=0,A=_.length;E<A;E++){let b=Array.isArray(_[E])?_[E]:[_[E]];for(let M=0,C=b.length;M<C;M++){let I=b[M],k=Array.isArray(I.value)?I.value:[I.value];for(let z=0,U=k.length;z<U;z++){let N=k[z],q=v(N),G=y%P,Q=G%q.boundary,st=G+Q;y+=Q,st!==0&&P-st<q.storage&&(y+=P-st),I.__data=new Float32Array(q.storage/Float32Array.BYTES_PER_ELEMENT),I.__offset=y,y+=q.storage}}}let S=y%P;return S>0&&(y+=P-S),x.__size=y,x.__cache={},this}function v(x){let _={boundary:0,storage:0};return typeof x=="number"||typeof x=="boolean"?(_.boundary=4,_.storage=4):x.isVector2?(_.boundary=8,_.storage=8):x.isVector3||x.isColor?(_.boundary=16,_.storage=12):x.isVector4?(_.boundary=16,_.storage=16):x.isMatrix3?(_.boundary=48,_.storage=48):x.isMatrix4?(_.boundary=64,_.storage=64):x.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",x),_}function m(x){let _=x.target;_.removeEventListener("dispose",m);let y=a.indexOf(_.__bindingPointIndex);a.splice(y,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function p(){for(let x in s)i.deleteBuffer(s[x]);a=[],s={},r={}}return{bind:l,update:c,dispose:p}}var Qr=class{constructor(t={}){let{canvas:e=n0(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let d;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");d=n.getContextAttributes().alpha}else d=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,p=null,x=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=pn,this.toneMapping=ui,this.toneMappingExposure=1;let y=this,P=!1,S=0,E=0,A=null,b=-1,M=null,C=new Le,I=new Le,k=null,z=new Wt(0),U=0,N=e.width,q=e.height,G=1,Q=null,st=null,at=new Le(0,0,N,q),It=new Le(0,0,N,q),Pt=!1,X=new Jr,et=!1,ct=!1,K=new ce,mt=new ce,vt=new D,Ft=new Le,Kt={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},pt=!1;function Ot(){return A===null?G:1}let L=n;function ee(T,O){return e.getContext(T,O)}try{let T={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${Ll}`),e.addEventListener("webglcontextlost",it,!1),e.addEventListener("webglcontextrestored",wt,!1),e.addEventListener("webglcontextcreationerror",yt,!1),L===null){let O="webgl2";if(L=ee(O,T),L===null)throw ee(O)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(T){throw console.error("THREE.WebGLRenderer: "+T.message),T}let ft,Mt,ht,Ut,St,R,w,V,J,j,Z,Et,ut,xt,ne,ot,Tt,Gt,Xt,At,oe,Qt,xe,F;function gt(){ft=new pm(L),ft.init(),Qt=new qg(L,ft),Mt=new lm(L,ft,t,Qt),ht=new Wg(L,ft),Mt.reverseDepthBuffer&&f&&ht.buffers.depth.setReversed(!0),Ut=new vm(L),St=new Pg,R=new Xg(L,ft,ht,St,Mt,Qt,Ut),w=new hm(y),V=new dm(y),J=new S0(L),xe=new am(L,J),j=new mm(L,J,Ut,xe),Z=new ym(L,j,J,Ut),Xt=new xm(L,Mt,R),ot=new cm(St),Et=new Cg(y,w,V,ft,Mt,xe,ot),ut=new Jg(y,St),xt=new Lg,ne=new zg(ft),Gt=new rm(y,w,V,ht,Z,d,l),Tt=new Vg(y,Z,Mt),F=new jg(L,Ut,Mt,ht),At=new om(L,ft,Ut),oe=new gm(L,ft,Ut),Ut.programs=Et.programs,y.capabilities=Mt,y.extensions=ft,y.properties=St,y.renderLists=xt,y.shadowMap=Tt,y.state=ht,y.info=Ut}gt();let $=new _l(y,L);this.xr=$,this.getContext=function(){return L},this.getContextAttributes=function(){return L.getContextAttributes()},this.forceContextLoss=function(){let T=ft.get("WEBGL_lose_context");T&&T.loseContext()},this.forceContextRestore=function(){let T=ft.get("WEBGL_lose_context");T&&T.restoreContext()},this.getPixelRatio=function(){return G},this.setPixelRatio=function(T){T!==void 0&&(G=T,this.setSize(N,q,!1))},this.getSize=function(T){return T.set(N,q)},this.setSize=function(T,O,W=!0){if($.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}N=T,q=O,e.width=Math.floor(T*G),e.height=Math.floor(O*G),W===!0&&(e.style.width=T+"px",e.style.height=O+"px"),this.setViewport(0,0,T,O)},this.getDrawingBufferSize=function(T){return T.set(N*G,q*G).floor()},this.setDrawingBufferSize=function(T,O,W){N=T,q=O,G=W,e.width=Math.floor(T*W),e.height=Math.floor(O*W),this.setViewport(0,0,T,O)},this.getCurrentViewport=function(T){return T.copy(C)},this.getViewport=function(T){return T.copy(at)},this.setViewport=function(T,O,W,H){T.isVector4?at.set(T.x,T.y,T.z,T.w):at.set(T,O,W,H),ht.viewport(C.copy(at).multiplyScalar(G).round())},this.getScissor=function(T){return T.copy(It)},this.setScissor=function(T,O,W,H){T.isVector4?It.set(T.x,T.y,T.z,T.w):It.set(T,O,W,H),ht.scissor(I.copy(It).multiplyScalar(G).round())},this.getScissorTest=function(){return Pt},this.setScissorTest=function(T){ht.setScissorTest(Pt=T)},this.setOpaqueSort=function(T){Q=T},this.setTransparentSort=function(T){st=T},this.getClearColor=function(T){return T.copy(Gt.getClearColor())},this.setClearColor=function(){Gt.setClearColor.apply(Gt,arguments)},this.getClearAlpha=function(){return Gt.getClearAlpha()},this.setClearAlpha=function(){Gt.setClearAlpha.apply(Gt,arguments)},this.clear=function(T=!0,O=!0,W=!0){let H=0;if(T){let B=!1;if(A!==null){let lt=A.texture.format;B=lt===zl||lt===kl||lt===Fl}if(B){let lt=A.texture.type,_t=lt===qn||lt===mn||lt===Xs||lt===ms||lt===Nl||lt===Ul,Lt=Gt.getClearColor(),Dt=Gt.getClearAlpha(),qt=Lt.r,Jt=Lt.g,Nt=Lt.b;_t?(g[0]=qt,g[1]=Jt,g[2]=Nt,g[3]=Dt,L.clearBufferuiv(L.COLOR,0,g)):(v[0]=qt,v[1]=Jt,v[2]=Nt,v[3]=Dt,L.clearBufferiv(L.COLOR,0,v))}else H|=L.COLOR_BUFFER_BIT}O&&(H|=L.DEPTH_BUFFER_BIT),W&&(H|=L.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),L.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",it,!1),e.removeEventListener("webglcontextrestored",wt,!1),e.removeEventListener("webglcontextcreationerror",yt,!1),xt.dispose(),ne.dispose(),St.dispose(),w.dispose(),V.dispose(),Z.dispose(),xe.dispose(),F.dispose(),Et.dispose(),$.dispose(),$.removeEventListener("sessionstart",gc),$.removeEventListener("sessionend",vc),Si.stop()};function it(T){T.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function wt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let T=Ut.autoReset,O=Tt.enabled,W=Tt.autoUpdate,H=Tt.needsUpdate,B=Tt.type;gt(),Ut.autoReset=T,Tt.enabled=O,Tt.autoUpdate=W,Tt.needsUpdate=H,Tt.type=B}function yt(T){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",T.statusMessage)}function Zt(T){let O=T.target;O.removeEventListener("dispose",Zt),Re(O)}function Re(T){He(T),St.remove(T)}function He(T){let O=St.get(T).programs;O!==void 0&&(O.forEach(function(W){Et.releaseProgram(W)}),T.isShaderMaterial&&Et.releaseShaderCache(T))}this.renderBufferDirect=function(T,O,W,H,B,lt){O===null&&(O=Kt);let _t=B.isMesh&&B.matrixWorld.determinant()<0,Lt=hf(T,O,W,H,B);ht.setMaterial(H,_t);let Dt=W.index,qt=1;if(H.wireframe===!0){if(Dt=j.getWireframeAttribute(W),Dt===void 0)return;qt=2}let Jt=W.drawRange,Nt=W.attributes.position,ue=Jt.start*qt,ye=(Jt.start+Jt.count)*qt;lt!==null&&(ue=Math.max(ue,lt.start*qt),ye=Math.min(ye,(lt.start+lt.count)*qt)),Dt!==null?(ue=Math.max(ue,0),ye=Math.min(ye,Dt.count)):Nt!=null&&(ue=Math.max(ue,0),ye=Math.min(ye,Nt.count));let _e=ye-ue;if(_e<0||_e===1/0)return;xe.setup(B,H,Lt,W,Dt);let tn,de=At;if(Dt!==null&&(tn=J.get(Dt),de=oe,de.setIndex(tn)),B.isMesh)H.wireframe===!0?(ht.setLineWidth(H.wireframeLinewidth*Ot()),de.setMode(L.LINES)):de.setMode(L.TRIANGLES);else if(B.isLine){let kt=H.linewidth;kt===void 0&&(kt=1),ht.setLineWidth(kt*Ot()),B.isLineSegments?de.setMode(L.LINES):B.isLineLoop?de.setMode(L.LINE_LOOP):de.setMode(L.LINE_STRIP)}else B.isPoints?de.setMode(L.POINTS):B.isSprite&&de.setMode(L.TRIANGLES);if(B.isBatchedMesh)if(B._multiDrawInstances!==null)de.renderMultiDrawInstances(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount,B._multiDrawInstances);else if(ft.get("WEBGL_multi_draw"))de.renderMultiDraw(B._multiDrawStarts,B._multiDrawCounts,B._multiDrawCount);else{let kt=B._multiDrawStarts,Un=B._multiDrawCounts,pe=B._multiDrawCount,yn=Dt?J.get(Dt).bytesPerElement:1,qi=St.get(H).currentProgram.getUniforms();for(let an=0;an<pe;an++)qi.setValue(L,"_gl_DrawID",an),de.render(kt[an]/yn,Un[an])}else if(B.isInstancedMesh)de.renderInstances(ue,_e,B.count);else if(W.isInstancedBufferGeometry){let kt=W._maxInstanceCount!==void 0?W._maxInstanceCount:1/0,Un=Math.min(W.instanceCount,kt);de.renderInstances(ue,_e,Un)}else de.render(ue,_e)};function me(T,O,W){T.transparent===!0&&T.side===Ee&&T.forceSinglePass===!1?(T.side=Ke,T.needsUpdate=!0,dr(T,O,W),T.side=fi,T.needsUpdate=!0,dr(T,O,W),T.side=Ee):dr(T,O,W)}this.compile=function(T,O,W=null){W===null&&(W=T),p=ne.get(W),p.init(O),_.push(p),W.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),T!==W&&T.traverseVisible(function(B){B.isLight&&B.layers.test(O.layers)&&(p.pushLight(B),B.castShadow&&p.pushShadow(B))}),p.setupLights();let H=new Set;return T.traverse(function(B){if(!(B.isMesh||B.isPoints||B.isLine||B.isSprite))return;let lt=B.material;if(lt)if(Array.isArray(lt))for(let _t=0;_t<lt.length;_t++){let Lt=lt[_t];me(Lt,W,B),H.add(Lt)}else me(lt,W,B),H.add(lt)}),_.pop(),p=null,H},this.compileAsync=function(T,O,W=null){let H=this.compile(T,O,W);return new Promise(B=>{function lt(){if(H.forEach(function(_t){St.get(_t).currentProgram.isReady()&&H.delete(_t)}),H.size===0){B(T);return}setTimeout(lt,10)}ft.get("KHR_parallel_shader_compile")!==null?lt():setTimeout(lt,10)})};let xn=null;function Nn(T){xn&&xn(T)}function gc(){Si.stop()}function vc(){Si.start()}let Si=new Bh;Si.setAnimationLoop(Nn),typeof self<"u"&&Si.setContext(self),this.setAnimationLoop=function(T){xn=T,$.setAnimationLoop(T),T===null?Si.stop():Si.start()},$.addEventListener("sessionstart",gc),$.addEventListener("sessionend",vc),this.render=function(T,O){if(O!==void 0&&O.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(T.matrixWorldAutoUpdate===!0&&T.updateMatrixWorld(),O.parent===null&&O.matrixWorldAutoUpdate===!0&&O.updateMatrixWorld(),$.enabled===!0&&$.isPresenting===!0&&($.cameraAutoUpdate===!0&&$.updateCamera(O),O=$.getCamera()),T.isScene===!0&&T.onBeforeRender(y,T,O,A),p=ne.get(T,_.length),p.init(O),_.push(p),mt.multiplyMatrices(O.projectionMatrix,O.matrixWorldInverse),X.setFromProjectionMatrix(mt),ct=this.localClippingEnabled,et=ot.init(this.clippingPlanes,ct),m=xt.get(T,x.length),m.init(),x.push(m),$.enabled===!0&&$.isPresenting===!0){let lt=y.xr.getDepthSensingMesh();lt!==null&&Oa(lt,O,-1/0,y.sortObjects)}Oa(T,O,0,y.sortObjects),m.finish(),y.sortObjects===!0&&m.sort(Q,st),pt=$.enabled===!1||$.isPresenting===!1||$.hasDepthSensing()===!1,pt&&Gt.addToRenderList(m,T),this.info.render.frame++,et===!0&&ot.beginShadows();let W=p.state.shadowsArray;Tt.render(W,T,O),et===!0&&ot.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,B=m.transmissive;if(p.setupLights(),O.isArrayCamera){let lt=O.cameras;if(B.length>0)for(let _t=0,Lt=lt.length;_t<Lt;_t++){let Dt=lt[_t];yc(H,B,T,Dt)}pt&&Gt.render(T);for(let _t=0,Lt=lt.length;_t<Lt;_t++){let Dt=lt[_t];xc(m,T,Dt,Dt.viewport)}}else B.length>0&&yc(H,B,T,O),pt&&Gt.render(T),xc(m,T,O);A!==null&&(R.updateMultisampleRenderTarget(A),R.updateRenderTargetMipmap(A)),T.isScene===!0&&T.onAfterRender(y,T,O),xe.resetDefaultState(),b=-1,M=null,_.pop(),_.length>0?(p=_[_.length-1],et===!0&&ot.setGlobalState(y.clippingPlanes,p.state.camera)):p=null,x.pop(),x.length>0?m=x[x.length-1]:m=null};function Oa(T,O,W,H){if(T.visible===!1)return;if(T.layers.test(O.layers)){if(T.isGroup)W=T.renderOrder;else if(T.isLOD)T.autoUpdate===!0&&T.update(O);else if(T.isLight)p.pushLight(T),T.castShadow&&p.pushShadow(T);else if(T.isSprite){if(!T.frustumCulled||X.intersectsSprite(T)){H&&Ft.setFromMatrixPosition(T.matrixWorld).applyMatrix4(mt);let _t=Z.update(T),Lt=T.material;Lt.visible&&m.push(T,_t,Lt,W,Ft.z,null)}}else if((T.isMesh||T.isLine||T.isPoints)&&(!T.frustumCulled||X.intersectsObject(T))){let _t=Z.update(T),Lt=T.material;if(H&&(T.boundingSphere!==void 0?(T.boundingSphere===null&&T.computeBoundingSphere(),Ft.copy(T.boundingSphere.center)):(_t.boundingSphere===null&&_t.computeBoundingSphere(),Ft.copy(_t.boundingSphere.center)),Ft.applyMatrix4(T.matrixWorld).applyMatrix4(mt)),Array.isArray(Lt)){let Dt=_t.groups;for(let qt=0,Jt=Dt.length;qt<Jt;qt++){let Nt=Dt[qt],ue=Lt[Nt.materialIndex];ue&&ue.visible&&m.push(T,_t,ue,W,Ft.z,Nt)}}else Lt.visible&&m.push(T,_t,Lt,W,Ft.z,null)}}let lt=T.children;for(let _t=0,Lt=lt.length;_t<Lt;_t++)Oa(lt[_t],O,W,H)}function xc(T,O,W,H){let B=T.opaque,lt=T.transmissive,_t=T.transparent;p.setupLightsView(W),et===!0&&ot.setGlobalState(y.clippingPlanes,W),H&&ht.viewport(C.copy(H)),B.length>0&&fr(B,O,W),lt.length>0&&fr(lt,O,W),_t.length>0&&fr(_t,O,W),ht.buffers.depth.setTest(!0),ht.buffers.depth.setMask(!0),ht.buffers.color.setMask(!0),ht.setPolygonOffset(!1)}function yc(T,O,W,H){if((W.isScene===!0?W.overrideMaterial:null)!==null)return;p.state.transmissionRenderTarget[H.id]===void 0&&(p.state.transmissionRenderTarget[H.id]=new Ge(1,1,{generateMipmaps:!0,type:ft.has("EXT_color_buffer_half_float")||ft.has("EXT_color_buffer_float")?Vi:qn,minFilter:Fi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:le.workingColorSpace}));let lt=p.state.transmissionRenderTarget[H.id],_t=H.viewport||C;lt.setSize(_t.z,_t.w);let Lt=y.getRenderTarget();y.setRenderTarget(lt),y.getClearColor(z),U=y.getClearAlpha(),U<1&&y.setClearColor(16777215,.5),y.clear(),pt&&Gt.render(W);let Dt=y.toneMapping;y.toneMapping=ui;let qt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),p.setupLightsView(H),et===!0&&ot.setGlobalState(y.clippingPlanes,H),fr(T,W,H),R.updateMultisampleRenderTarget(lt),R.updateRenderTargetMipmap(lt),ft.has("WEBGL_multisampled_render_to_texture")===!1){let Jt=!1;for(let Nt=0,ue=O.length;Nt<ue;Nt++){let ye=O[Nt],_e=ye.object,tn=ye.geometry,de=ye.material,kt=ye.group;if(de.side===Ee&&_e.layers.test(H.layers)){let Un=de.side;de.side=Ke,de.needsUpdate=!0,_c(_e,W,H,tn,de,kt),de.side=Un,de.needsUpdate=!0,Jt=!0}}Jt===!0&&(R.updateMultisampleRenderTarget(lt),R.updateRenderTargetMipmap(lt))}y.setRenderTarget(Lt),y.setClearColor(z,U),qt!==void 0&&(H.viewport=qt),y.toneMapping=Dt}function fr(T,O,W){let H=O.isScene===!0?O.overrideMaterial:null;for(let B=0,lt=T.length;B<lt;B++){let _t=T[B],Lt=_t.object,Dt=_t.geometry,qt=H===null?_t.material:H,Jt=_t.group;Lt.layers.test(W.layers)&&_c(Lt,O,W,Dt,qt,Jt)}}function _c(T,O,W,H,B,lt){T.onBeforeRender(y,O,W,H,B,lt),T.modelViewMatrix.multiplyMatrices(W.matrixWorldInverse,T.matrixWorld),T.normalMatrix.getNormalMatrix(T.modelViewMatrix),B.onBeforeRender(y,O,W,H,T,lt),B.transparent===!0&&B.side===Ee&&B.forceSinglePass===!1?(B.side=Ke,B.needsUpdate=!0,y.renderBufferDirect(W,O,H,B,T,lt),B.side=fi,B.needsUpdate=!0,y.renderBufferDirect(W,O,H,B,T,lt),B.side=Ee):y.renderBufferDirect(W,O,H,B,T,lt),T.onAfterRender(y,O,W,H,B,lt)}function dr(T,O,W){O.isScene!==!0&&(O=Kt);let H=St.get(T),B=p.state.lights,lt=p.state.shadowsArray,_t=B.state.version,Lt=Et.getParameters(T,B.state,lt,O,W),Dt=Et.getProgramCacheKey(Lt),qt=H.programs;H.environment=T.isMeshStandardMaterial?O.environment:null,H.fog=O.fog,H.envMap=(T.isMeshStandardMaterial?V:w).get(T.envMap||H.environment),H.envMapRotation=H.environment!==null&&T.envMap===null?O.environmentRotation:T.envMapRotation,qt===void 0&&(T.addEventListener("dispose",Zt),qt=new Map,H.programs=qt);let Jt=qt.get(Dt);if(Jt!==void 0){if(H.currentProgram===Jt&&H.lightsStateVersion===_t)return wc(T,Lt),Jt}else Lt.uniforms=Et.getUniforms(T),T.onBeforeCompile(Lt,y),Jt=Et.acquireProgram(Lt,Dt),qt.set(Dt,Jt),H.uniforms=Lt.uniforms;let Nt=H.uniforms;return(!T.isShaderMaterial&&!T.isRawShaderMaterial||T.clipping===!0)&&(Nt.clippingPlanes=ot.uniform),wc(T,Lt),H.needsLights=ff(T),H.lightsStateVersion=_t,H.needsLights&&(Nt.ambientLightColor.value=B.state.ambient,Nt.lightProbe.value=B.state.probe,Nt.directionalLights.value=B.state.directional,Nt.directionalLightShadows.value=B.state.directionalShadow,Nt.spotLights.value=B.state.spot,Nt.spotLightShadows.value=B.state.spotShadow,Nt.rectAreaLights.value=B.state.rectArea,Nt.ltc_1.value=B.state.rectAreaLTC1,Nt.ltc_2.value=B.state.rectAreaLTC2,Nt.pointLights.value=B.state.point,Nt.pointLightShadows.value=B.state.pointShadow,Nt.hemisphereLights.value=B.state.hemi,Nt.directionalShadowMap.value=B.state.directionalShadowMap,Nt.directionalShadowMatrix.value=B.state.directionalShadowMatrix,Nt.spotShadowMap.value=B.state.spotShadowMap,Nt.spotLightMatrix.value=B.state.spotLightMatrix,Nt.spotLightMap.value=B.state.spotLightMap,Nt.pointShadowMap.value=B.state.pointShadowMap,Nt.pointShadowMatrix.value=B.state.pointShadowMatrix),H.currentProgram=Jt,H.uniformsList=null,Jt}function Mc(T){if(T.uniformsList===null){let O=T.currentProgram.getUniforms();T.uniformsList=us.seqWithValue(O.seq,T.uniforms)}return T.uniformsList}function wc(T,O){let W=St.get(T);W.outputColorSpace=O.outputColorSpace,W.batching=O.batching,W.batchingColor=O.batchingColor,W.instancing=O.instancing,W.instancingColor=O.instancingColor,W.instancingMorph=O.instancingMorph,W.skinning=O.skinning,W.morphTargets=O.morphTargets,W.morphNormals=O.morphNormals,W.morphColors=O.morphColors,W.morphTargetsCount=O.morphTargetsCount,W.numClippingPlanes=O.numClippingPlanes,W.numIntersection=O.numClipIntersection,W.vertexAlphas=O.vertexAlphas,W.vertexTangents=O.vertexTangents,W.toneMapping=O.toneMapping}function hf(T,O,W,H,B){O.isScene!==!0&&(O=Kt),R.resetTextureUnits();let lt=O.fog,_t=H.isMeshStandardMaterial?O.environment:null,Lt=A===null?y.outputColorSpace:A.isXRRenderTarget===!0?A.texture.colorSpace:gi,Dt=(H.isMeshStandardMaterial?V:w).get(H.envMap||_t),qt=H.vertexColors===!0&&!!W.attributes.color&&W.attributes.color.itemSize===4,Jt=!!W.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Nt=!!W.morphAttributes.position,ue=!!W.morphAttributes.normal,ye=!!W.morphAttributes.color,_e=ui;H.toneMapped&&(A===null||A.isXRRenderTarget===!0)&&(_e=y.toneMapping);let tn=W.morphAttributes.position||W.morphAttributes.normal||W.morphAttributes.color,de=tn!==void 0?tn.length:0,kt=St.get(H),Un=p.state.lights;if(et===!0&&(ct===!0||T!==M)){let fn=T===M&&H.id===b;ot.setState(H,T,fn)}let pe=!1;H.version===kt.__version?(kt.needsLights&&kt.lightsStateVersion!==Un.state.version||kt.outputColorSpace!==Lt||B.isBatchedMesh&&kt.batching===!1||!B.isBatchedMesh&&kt.batching===!0||B.isBatchedMesh&&kt.batchingColor===!0&&B.colorTexture===null||B.isBatchedMesh&&kt.batchingColor===!1&&B.colorTexture!==null||B.isInstancedMesh&&kt.instancing===!1||!B.isInstancedMesh&&kt.instancing===!0||B.isSkinnedMesh&&kt.skinning===!1||!B.isSkinnedMesh&&kt.skinning===!0||B.isInstancedMesh&&kt.instancingColor===!0&&B.instanceColor===null||B.isInstancedMesh&&kt.instancingColor===!1&&B.instanceColor!==null||B.isInstancedMesh&&kt.instancingMorph===!0&&B.morphTexture===null||B.isInstancedMesh&&kt.instancingMorph===!1&&B.morphTexture!==null||kt.envMap!==Dt||H.fog===!0&&kt.fog!==lt||kt.numClippingPlanes!==void 0&&(kt.numClippingPlanes!==ot.numPlanes||kt.numIntersection!==ot.numIntersection)||kt.vertexAlphas!==qt||kt.vertexTangents!==Jt||kt.morphTargets!==Nt||kt.morphNormals!==ue||kt.morphColors!==ye||kt.toneMapping!==_e||kt.morphTargetsCount!==de)&&(pe=!0):(pe=!0,kt.__version=H.version);let yn=kt.currentProgram;pe===!0&&(yn=dr(H,O,B));let qi=!1,an=!1,Ns=!1,Me=yn.getUniforms(),An=kt.uniforms;if(ht.useProgram(yn.program)&&(qi=!0,an=!0,Ns=!0),H.id!==b&&(b=H.id,an=!0),qi||M!==T){ht.buffers.depth.getReversed()?(K.copy(T.projectionMatrix),s0(K),r0(K),Me.setValue(L,"projectionMatrix",K)):Me.setValue(L,"projectionMatrix",T.projectionMatrix),Me.setValue(L,"viewMatrix",T.matrixWorldInverse);let ti=Me.map.cameraPosition;ti!==void 0&&ti.setValue(L,vt.setFromMatrixPosition(T.matrixWorld)),Mt.logarithmicDepthBuffer&&Me.setValue(L,"logDepthBufFC",2/(Math.log(T.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&Me.setValue(L,"isOrthographic",T.isOrthographicCamera===!0),M!==T&&(M=T,an=!0,Ns=!0)}if(B.isSkinnedMesh){Me.setOptional(L,B,"bindMatrix"),Me.setOptional(L,B,"bindMatrixInverse");let fn=B.skeleton;fn&&(fn.boneTexture===null&&fn.computeBoneTexture(),Me.setValue(L,"boneTexture",fn.boneTexture,R))}B.isBatchedMesh&&(Me.setOptional(L,B,"batchingTexture"),Me.setValue(L,"batchingTexture",B._matricesTexture,R),Me.setOptional(L,B,"batchingIdTexture"),Me.setValue(L,"batchingIdTexture",B._indirectTexture,R),Me.setOptional(L,B,"batchingColorTexture"),B._colorsTexture!==null&&Me.setValue(L,"batchingColorTexture",B._colorsTexture,R));let Us=W.morphAttributes;if((Us.position!==void 0||Us.normal!==void 0||Us.color!==void 0)&&Xt.update(B,W,yn),(an||kt.receiveShadow!==B.receiveShadow)&&(kt.receiveShadow=B.receiveShadow,Me.setValue(L,"receiveShadow",B.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(An.envMap.value=Dt,An.flipEnvMap.value=Dt.isCubeTexture&&Dt.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&O.environment!==null&&(An.envMapIntensity.value=O.environmentIntensity),an&&(Me.setValue(L,"toneMappingExposure",y.toneMappingExposure),kt.needsLights&&uf(An,Ns),lt&&H.fog===!0&&ut.refreshFogUniforms(An,lt),ut.refreshMaterialUniforms(An,H,G,q,p.state.transmissionRenderTarget[T.id]),us.upload(L,Mc(kt),An,R)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(us.upload(L,Mc(kt),An,R),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&Me.setValue(L,"center",B.center),Me.setValue(L,"modelViewMatrix",B.modelViewMatrix),Me.setValue(L,"normalMatrix",B.normalMatrix),Me.setValue(L,"modelMatrix",B.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let fn=H.uniformsGroups;for(let ti=0,ei=fn.length;ti<ei;ti++){let bc=fn[ti];F.update(bc,yn),F.bind(bc,yn)}}return yn}function uf(T,O){T.ambientLightColor.needsUpdate=O,T.lightProbe.needsUpdate=O,T.directionalLights.needsUpdate=O,T.directionalLightShadows.needsUpdate=O,T.pointLights.needsUpdate=O,T.pointLightShadows.needsUpdate=O,T.spotLights.needsUpdate=O,T.spotLightShadows.needsUpdate=O,T.rectAreaLights.needsUpdate=O,T.hemisphereLights.needsUpdate=O}function ff(T){return T.isMeshLambertMaterial||T.isMeshToonMaterial||T.isMeshPhongMaterial||T.isMeshStandardMaterial||T.isShadowMaterial||T.isShaderMaterial&&T.lights===!0}this.getActiveCubeFace=function(){return S},this.getActiveMipmapLevel=function(){return E},this.getRenderTarget=function(){return A},this.setRenderTargetTextures=function(T,O,W){St.get(T.texture).__webglTexture=O,St.get(T.depthTexture).__webglTexture=W;let H=St.get(T);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=W===void 0,H.__autoAllocateDepthBuffer||ft.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(T,O){let W=St.get(T);W.__webglFramebuffer=O,W.__useDefaultFramebuffer=O===void 0},this.setRenderTarget=function(T,O=0,W=0){A=T,S=O,E=W;let H=!0,B=null,lt=!1,_t=!1;if(T){let Dt=St.get(T);if(Dt.__useDefaultFramebuffer!==void 0)ht.bindFramebuffer(L.FRAMEBUFFER,null),H=!1;else if(Dt.__webglFramebuffer===void 0)R.setupRenderTarget(T);else if(Dt.__hasExternalTextures)R.rebindTextures(T,St.get(T.texture).__webglTexture,St.get(T.depthTexture).__webglTexture);else if(T.depthBuffer){let Nt=T.depthTexture;if(Dt.__boundDepthTexture!==Nt){if(Nt!==null&&St.has(Nt)&&(T.width!==Nt.image.width||T.height!==Nt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");R.setupDepthRenderbuffer(T)}}let qt=T.texture;(qt.isData3DTexture||qt.isDataArrayTexture||qt.isCompressedArrayTexture)&&(_t=!0);let Jt=St.get(T).__webglFramebuffer;T.isWebGLCubeRenderTarget?(Array.isArray(Jt[O])?B=Jt[O][W]:B=Jt[O],lt=!0):T.samples>0&&R.useMultisampledRTT(T)===!1?B=St.get(T).__webglMultisampledFramebuffer:Array.isArray(Jt)?B=Jt[W]:B=Jt,C.copy(T.viewport),I.copy(T.scissor),k=T.scissorTest}else C.copy(at).multiplyScalar(G).floor(),I.copy(It).multiplyScalar(G).floor(),k=Pt;if(ht.bindFramebuffer(L.FRAMEBUFFER,B)&&H&&ht.drawBuffers(T,B),ht.viewport(C),ht.scissor(I),ht.setScissorTest(k),lt){let Dt=St.get(T.texture);L.framebufferTexture2D(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,L.TEXTURE_CUBE_MAP_POSITIVE_X+O,Dt.__webglTexture,W)}else if(_t){let Dt=St.get(T.texture),qt=O||0;L.framebufferTextureLayer(L.FRAMEBUFFER,L.COLOR_ATTACHMENT0,Dt.__webglTexture,W||0,qt)}b=-1},this.readRenderTargetPixels=function(T,O,W,H,B,lt,_t){if(!(T&&T.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Lt=St.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(Lt=Lt[_t]),Lt){ht.bindFramebuffer(L.FRAMEBUFFER,Lt);try{let Dt=T.texture,qt=Dt.format,Jt=Dt.type;if(!Mt.textureFormatReadable(qt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Mt.textureTypeReadable(Jt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}O>=0&&O<=T.width-H&&W>=0&&W<=T.height-B&&L.readPixels(O,W,H,B,Qt.convert(qt),Qt.convert(Jt),lt)}finally{let Dt=A!==null?St.get(A).__webglFramebuffer:null;ht.bindFramebuffer(L.FRAMEBUFFER,Dt)}}},this.readRenderTargetPixelsAsync=async function(T,O,W,H,B,lt,_t){if(!(T&&T.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Lt=St.get(T).__webglFramebuffer;if(T.isWebGLCubeRenderTarget&&_t!==void 0&&(Lt=Lt[_t]),Lt){let Dt=T.texture,qt=Dt.format,Jt=Dt.type;if(!Mt.textureFormatReadable(qt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Mt.textureTypeReadable(Jt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(O>=0&&O<=T.width-H&&W>=0&&W<=T.height-B){ht.bindFramebuffer(L.FRAMEBUFFER,Lt);let Nt=L.createBuffer();L.bindBuffer(L.PIXEL_PACK_BUFFER,Nt),L.bufferData(L.PIXEL_PACK_BUFFER,lt.byteLength,L.STREAM_READ),L.readPixels(O,W,H,B,Qt.convert(qt),Qt.convert(Jt),0);let ue=A!==null?St.get(A).__webglFramebuffer:null;ht.bindFramebuffer(L.FRAMEBUFFER,ue);let ye=L.fenceSync(L.SYNC_GPU_COMMANDS_COMPLETE,0);return L.flush(),await i0(L,ye,4),L.bindBuffer(L.PIXEL_PACK_BUFFER,Nt),L.getBufferSubData(L.PIXEL_PACK_BUFFER,0,lt),L.deleteBuffer(Nt),L.deleteSync(ye),lt}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(T,O=null,W=0){T.isTexture!==!0&&(Vs("WebGLRenderer: copyFramebufferToTexture function signature has changed."),O=arguments[0]||null,T=arguments[1]);let H=Math.pow(2,-W),B=Math.floor(T.image.width*H),lt=Math.floor(T.image.height*H),_t=O!==null?O.x:0,Lt=O!==null?O.y:0;R.setTexture2D(T,0),L.copyTexSubImage2D(L.TEXTURE_2D,W,0,0,_t,Lt,B,lt),ht.unbindTexture()},this.copyTextureToTexture=function(T,O,W=null,H=null,B=0){T.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,T=arguments[1],O=arguments[2],B=arguments[3]||0,W=null);let lt,_t,Lt,Dt,qt,Jt,Nt,ue,ye,_e=T.isCompressedTexture?T.mipmaps[B]:T.image;W!==null?(lt=W.max.x-W.min.x,_t=W.max.y-W.min.y,Lt=W.isBox3?W.max.z-W.min.z:1,Dt=W.min.x,qt=W.min.y,Jt=W.isBox3?W.min.z:0):(lt=_e.width,_t=_e.height,Lt=_e.depth||1,Dt=0,qt=0,Jt=0),H!==null?(Nt=H.x,ue=H.y,ye=H.z):(Nt=0,ue=0,ye=0);let tn=Qt.convert(O.format),de=Qt.convert(O.type),kt;O.isData3DTexture?(R.setTexture3D(O,0),kt=L.TEXTURE_3D):O.isDataArrayTexture||O.isCompressedArrayTexture?(R.setTexture2DArray(O,0),kt=L.TEXTURE_2D_ARRAY):(R.setTexture2D(O,0),kt=L.TEXTURE_2D),L.pixelStorei(L.UNPACK_FLIP_Y_WEBGL,O.flipY),L.pixelStorei(L.UNPACK_PREMULTIPLY_ALPHA_WEBGL,O.premultiplyAlpha),L.pixelStorei(L.UNPACK_ALIGNMENT,O.unpackAlignment);let Un=L.getParameter(L.UNPACK_ROW_LENGTH),pe=L.getParameter(L.UNPACK_IMAGE_HEIGHT),yn=L.getParameter(L.UNPACK_SKIP_PIXELS),qi=L.getParameter(L.UNPACK_SKIP_ROWS),an=L.getParameter(L.UNPACK_SKIP_IMAGES);L.pixelStorei(L.UNPACK_ROW_LENGTH,_e.width),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,_e.height),L.pixelStorei(L.UNPACK_SKIP_PIXELS,Dt),L.pixelStorei(L.UNPACK_SKIP_ROWS,qt),L.pixelStorei(L.UNPACK_SKIP_IMAGES,Jt);let Ns=T.isDataArrayTexture||T.isData3DTexture,Me=O.isDataArrayTexture||O.isData3DTexture;if(T.isRenderTargetTexture||T.isDepthTexture){let An=St.get(T),Us=St.get(O),fn=St.get(An.__renderTarget),ti=St.get(Us.__renderTarget);ht.bindFramebuffer(L.READ_FRAMEBUFFER,fn.__webglFramebuffer),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,ti.__webglFramebuffer);for(let ei=0;ei<Lt;ei++)Ns&&L.framebufferTextureLayer(L.READ_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(T).__webglTexture,B,Jt+ei),T.isDepthTexture?(Me&&L.framebufferTextureLayer(L.DRAW_FRAMEBUFFER,L.COLOR_ATTACHMENT0,St.get(O).__webglTexture,B,ye+ei),L.blitFramebuffer(Dt,qt,lt,_t,Nt,ue,lt,_t,L.DEPTH_BUFFER_BIT,L.NEAREST)):Me?L.copyTexSubImage3D(kt,B,Nt,ue,ye+ei,Dt,qt,lt,_t):L.copyTexSubImage2D(kt,B,Nt,ue,ye+ei,Dt,qt,lt,_t);ht.bindFramebuffer(L.READ_FRAMEBUFFER,null),ht.bindFramebuffer(L.DRAW_FRAMEBUFFER,null)}else Me?T.isDataTexture||T.isData3DTexture?L.texSubImage3D(kt,B,Nt,ue,ye,lt,_t,Lt,tn,de,_e.data):O.isCompressedArrayTexture?L.compressedTexSubImage3D(kt,B,Nt,ue,ye,lt,_t,Lt,tn,_e.data):L.texSubImage3D(kt,B,Nt,ue,ye,lt,_t,Lt,tn,de,_e):T.isDataTexture?L.texSubImage2D(L.TEXTURE_2D,B,Nt,ue,lt,_t,tn,de,_e.data):T.isCompressedTexture?L.compressedTexSubImage2D(L.TEXTURE_2D,B,Nt,ue,_e.width,_e.height,tn,_e.data):L.texSubImage2D(L.TEXTURE_2D,B,Nt,ue,lt,_t,tn,de,_e);L.pixelStorei(L.UNPACK_ROW_LENGTH,Un),L.pixelStorei(L.UNPACK_IMAGE_HEIGHT,pe),L.pixelStorei(L.UNPACK_SKIP_PIXELS,yn),L.pixelStorei(L.UNPACK_SKIP_ROWS,qi),L.pixelStorei(L.UNPACK_SKIP_IMAGES,an),B===0&&O.generateMipmaps&&L.generateMipmap(kt),ht.unbindTexture()},this.copyTextureToTexture3D=function(T,O,W=null,H=null,B=0){return T.isTexture!==!0&&(Vs("WebGLRenderer: copyTextureToTexture3D function signature has changed."),W=arguments[0]||null,H=arguments[1]||null,T=arguments[2],O=arguments[3],B=arguments[4]||0),Vs('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(T,O,W,H,B)},this.initRenderTarget=function(T){St.get(T).__webglFramebuffer===void 0&&R.setupRenderTarget(T)},this.initTexture=function(T){T.isCubeTexture?R.setTextureCube(T,0):T.isData3DTexture?R.setTexture3D(T,0):T.isDataArrayTexture||T.isCompressedArrayTexture?R.setTexture2DArray(T,0):R.setTexture2D(T,0),ht.unbindTexture()},this.resetState=function(){S=0,E=0,A=null,ht.reset(),xe.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Hn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=le._getDrawingBufferColorSpace(t),e.unpackColorSpace=le._getUnpackColorSpace()}};var pi=class extends Sn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Yn,this.environmentIntensity=1,this.environmentRotation=new Yn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var ta=class extends cn{constructor(t=null,e=1,n=1,s,r,a,o,l,c=Fe,h=Fe,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Oe=class extends we{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var mi=class i extends De{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],d=[],g=0,v=[],m=n/2,p=0;x(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Bt(u,3)),this.setAttribute("normal",new Bt(f,3)),this.setAttribute("uv",new Bt(d,2));function x(){let y=new D,P=new D,S=0,E=(e-t)/n;for(let A=0;A<=r;A++){let b=[],M=A/r,C=M*(e-t)+t;for(let I=0;I<=s;I++){let k=I/s,z=k*l+o,U=Math.sin(z),N=Math.cos(z);P.x=C*U,P.y=-M*n+m,P.z=C*N,u.push(P.x,P.y,P.z),y.set(U,E,N).normalize(),f.push(y.x,y.y,y.z),d.push(k,1-M),b.push(g++)}v.push(b)}for(let A=0;A<s;A++)for(let b=0;b<r;b++){let M=v[b][A],C=v[b+1][A],I=v[b+1][A+1],k=v[b][A+1];(t>0||b!==0)&&(h.push(M,C,k),S+=3),(e>0||b!==r-1)&&(h.push(C,I,k),S+=3)}c.addGroup(p,S,0),p+=S}function _(y){let P=g,S=new re,E=new D,A=0,b=y===!0?t:e,M=y===!0?1:-1;for(let I=1;I<=s;I++)u.push(0,m*M,0),f.push(0,M,0),d.push(.5,.5),g++;let C=g;for(let I=0;I<=s;I++){let z=I/s*l+o,U=Math.cos(z),N=Math.sin(z);E.x=b*N,E.y=m*M,E.z=b*U,u.push(E.x,E.y,E.z),f.push(0,M,0),S.x=U*.5+.5,S.y=N*.5*M+.5,d.push(S.x,S.y),g++}for(let I=0;I<s;I++){let k=P+I,z=C+I;y===!0?h.push(z,z+1,k):h.push(z+1,z,k),A+=3}c.addGroup(p,A,y===!0?1:2),p+=A}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ml=class i extends De{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Bt(r,3)),this.setAttribute("normal",new Bt(r.slice(),3)),this.setAttribute("uv",new Bt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(x){let _=new D,y=new D,P=new D;for(let S=0;S<e.length;S+=3)d(e[S+0],_),d(e[S+1],y),d(e[S+2],P),l(_,y,P,x)}function l(x,_,y,P){let S=P+1,E=[];for(let A=0;A<=S;A++){E[A]=[];let b=x.clone().lerp(y,A/S),M=_.clone().lerp(y,A/S),C=S-A;for(let I=0;I<=C;I++)I===0&&A===S?E[A][I]=b:E[A][I]=b.clone().lerp(M,I/C)}for(let A=0;A<S;A++)for(let b=0;b<2*(S-A)-1;b++){let M=Math.floor(b/2);b%2===0?(f(E[A][M+1]),f(E[A+1][M]),f(E[A][M])):(f(E[A][M+1]),f(E[A+1][M+1]),f(E[A+1][M]))}}function c(x){let _=new D;for(let y=0;y<r.length;y+=3)_.x=r[y+0],_.y=r[y+1],_.z=r[y+2],_.normalize().multiplyScalar(x),r[y+0]=_.x,r[y+1]=_.y,r[y+2]=_.z}function h(){let x=new D;for(let _=0;_<r.length;_+=3){x.x=r[_+0],x.y=r[_+1],x.z=r[_+2];let y=m(x)/2/Math.PI+.5,P=p(x)/Math.PI+.5;a.push(y,1-P)}g(),u()}function u(){for(let x=0;x<a.length;x+=6){let _=a[x+0],y=a[x+2],P=a[x+4],S=Math.max(_,y,P),E=Math.min(_,y,P);S>.9&&E<.1&&(_<.2&&(a[x+0]+=1),y<.2&&(a[x+2]+=1),P<.2&&(a[x+4]+=1))}}function f(x){r.push(x.x,x.y,x.z)}function d(x,_){let y=x*3;_.x=t[y+0],_.y=t[y+1],_.z=t[y+2]}function g(){let x=new D,_=new D,y=new D,P=new D,S=new re,E=new re,A=new re;for(let b=0,M=0;b<r.length;b+=9,M+=6){x.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),y.set(r[b+6],r[b+7],r[b+8]),S.set(a[M+0],a[M+1]),E.set(a[M+2],a[M+3]),A.set(a[M+4],a[M+5]),P.copy(x).add(_).add(y).divideScalar(3);let C=m(P);v(S,M+0,x,C),v(E,M+2,_,C),v(A,M+4,y,C)}}function v(x,_,y,P){P<0&&x.x===1&&(a[_]=x.x-1),y.x===0&&y.z===0&&(a[_]=P/2/Math.PI+.5)}function m(x){return Math.atan2(x.z,-x.x)}function p(x){return Math.atan2(-x.y,Math.sqrt(x.x*x.x+x.z*x.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var ea=class i extends Ml{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ks=class i extends De{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,f=new D,d=[],g=[],v=[],m=[];for(let p=0;p<=n;p++){let x=[],_=p/n,y=0;p===0&&a===0?y=.5/e:p===n&&l===Math.PI&&(y=-.5/e);for(let P=0;P<=e;P++){let S=P/e;u.x=-t*Math.cos(s+S*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+S*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(S+y,1-_),x.push(c++)}h.push(x)}for(let p=0;p<n;p++)for(let x=0;x<e;x++){let _=h[p][x+1],y=h[p][x],P=h[p+1][x],S=h[p+1][x+1];(p!==0||a>0)&&d.push(_,y,S),(p!==n-1||l<Math.PI)&&d.push(y,P,S)}this.setIndex(d),this.setAttribute("position",new Bt(g,3)),this.setAttribute("normal",new Bt(v,3)),this.setAttribute("uv",new Bt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Ur(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Qg(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var Ms=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},wl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:Ac,endingEnd:Ac}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Rc:r=t,o=2*e-n;break;case Cc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Rc:a=t,l=2*n-e;break;case Cc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,d=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,p=-f*m+2*f*v-f*g,x=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,_=(-1-d)*m+(1.5+d)*v+.5*g,y=d*m-d*v;for(let P=0;P!==o;++P)r[P]=p*a[h+P]+x*a[c+P]+_*a[l+P]+y*a[u+P];return r}},bl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},Sl=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},En=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Ur(e,this.TimeBufferType),this.values=Ur(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Ur(t.times,Array),values:Ur(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Sl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new bl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new wl(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Vr:e=this.InterpolantFactoryMethodDiscrete;break;case nl:e=this.InterpolantFactoryMethodLinear;break;case Va:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Vr;case this.InterpolantFactoryMethodLinear:return nl;case this.InterpolantFactoryMethodSmooth:return Va}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Qg(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Va,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,d=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[d+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let d=0;d!==n;++d)e[f+d]=e[u+d]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};En.prototype.TimeBufferType=Float32Array;En.prototype.ValueBufferType=Float32Array;En.prototype.DefaultInterpolation=nl;var Oi=class extends En{constructor(t,e,n){super(t,e,n)}};Oi.prototype.ValueTypeName="bool";Oi.prototype.ValueBufferType=Array;Oi.prototype.DefaultInterpolation=Vr;Oi.prototype.InterpolantFactoryMethodLinear=void 0;Oi.prototype.InterpolantFactoryMethodSmooth=void 0;var El=class extends En{};El.prototype.ValueTypeName="color";var Tl=class extends En{};Tl.prototype.ValueTypeName="number";var Al=class extends Ms{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)Cn.slerpFlat(r,0,a,c-o,a,c,l);return r}},na=class extends En{InterpolantFactoryMethodLinear(t){return new Al(this.times,this.values,this.getValueSize(),t)}};na.prototype.ValueTypeName="quaternion";na.prototype.InterpolantFactoryMethodSmooth=void 0;var Bi=class extends En{constructor(t,e,n){super(t,e,n)}};Bi.prototype.ValueTypeName="string";Bi.prototype.ValueBufferType=Array;Bi.prototype.DefaultInterpolation=Vr;Bi.prototype.InterpolantFactoryMethodLinear=void 0;Bi.prototype.InterpolantFactoryMethodSmooth=void 0;var Rl=class extends En{};Rl.prototype.ValueTypeName="vector";var Cl=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let d=c[u],g=c[u+1];if(d.global&&(d.lastIndex=0),d.test(h))return g}return null}}},tv=new Cl,Pl=class{constructor(t){this.manager=t!==void 0?t:tv,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Pl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Be=class extends De{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Bl="\\[\\]\\.:\\/",ev=new RegExp("["+Bl+"]","g"),Vl="[^"+Bl+"]",nv="[^"+Bl.replace("\\.","")+"]",iv=/((?:WC+[\/:])*)/.source.replace("WC",Vl),sv=/(WCOD+)?/.source.replace("WCOD",nv),rv=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Vl),av=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Vl),ov=new RegExp("^"+iv+sv+rv+av+"$"),lv=["material","materials","bones","map"],Il=class{constructor(t,e,n){let s=n||Se.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},Se=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(ev,"")}static parseTrackName(t){let e=ov.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);lv.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};Se.Composite=Il;Se.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};Se.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};Se.prototype.GetterByBindingType=[Se.prototype._getValue_direct,Se.prototype._getValue_array,Se.prototype._getValue_arrayElement,Se.prototype._getValue_toArray];Se.prototype.SetterByBindingTypeAndVersioning=[[Se.prototype._setValue_direct,Se.prototype._setValue_direct_setNeedsUpdate,Se.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_array,Se.prototype._setValue_array_setNeedsUpdate,Se.prototype._setValue_array_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_arrayElement,Se.prototype._setValue_arrayElement_setNeedsUpdate,Se.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[Se.prototype._setValue_fromArray,Se.prototype._setValue_fromArray_setNeedsUpdate,Se.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var f1=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:Ll}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=Ll);var Zs=72,cv=[396047,659986,1315089,989973,1120042,1448735,1317422,1252905,1253915,1451549,1712432,1714717,3743256,2042684,2241824,3291174,2376237,5582112,4079165,3819046,3034929,4214060,5327172,3692860,5133613,7620399,4416054,5528413,6512949,4812092,4812400,9461562,5733183,7107424,6061944,5999428,7441996,11106633,7897517,7638402,6790986,8364116,9804185,9090395,7972584,11775138,15644546,13096161,13650474,15632940,15779904,15245504,10119888,5926624,16052970,10512440,13142096,6957594,11062512,16763008,12099808,12606090,15780056,7360688,7383264,5937824,10275008,15251656,14192816,16047332,13146808],Xh=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,hv=`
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
}`,uv=`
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
}`,yi=4,aa=class{constructor(){let t=new Kn(64,64);t.type=mn,t.minFilter=t.magFilter=Fe,this.rt=new Ge(64,64,{depthTexture:t,depthBuffer:!0,minFilter:Fe,magFilter:Fe}),this.U={tCol:{value:this.rt.texture},tDep:{value:t},uRes:{value:new re(64,64)},uNear:{value:.1},uFar:{value:2e3},uOut:{value:1},uQuant:{value:0},uLevels:{value:7},uPal:{value:Array.from({length:Zs},()=>new D)},uPalN:{value:0},uSat:{value:1.08},uDith:{value:.08},uVol:{value:1},uProjInv:{value:new ce},uCamWorld:{value:new ce},uCamPos:{value:new D},uGroundY:{value:0},uVolDen:{value:.022},uVolI:{value:1},uVolN:{value:28},uGrade:{value:0},uDof:{value:0},uFocusD:{value:10},uBloom:{value:.14},uVig:{value:.35},uHi:{value:0},uHaze:{value:new Wt(.7,.8,.92)}},this.mat=new ae({uniforms:this.U,vertexShader:Xh,fragmentShader:hv,depthTest:!1,depthWrite:!1});let e={minFilter:Ye,magFilter:Ye,type:Vi,depthBuffer:!1};this.down=Array.from({length:yi},()=>new Ge(16,16,e)),this.up=Array.from({length:yi-1},()=>new Ge(16,16,e)),this.BU={tSrc:{value:null},tAdd:{value:null},uTexel:{value:new re},uMode:{value:0},uThr:{value:.8}},this.bmat=new ae({uniforms:this.BU,vertexShader:Xh,fragmentShader:uv,depthTest:!1,depthWrite:!1}),this.U.tBloom={value:this.up[0].texture};let n=new De;n.setAttribute("position",new Bt([-1,-1,0,3,-1,0,-1,3,0],3)),n.setAttribute("uv",new Bt([0,0,2,0,0,2],2)),this.quad=new ie(n,this.mat),this.quad.frustumCulled=!1,this.sc=new pi,this.sc.add(this.quad),this.cam=new ys,this.bquad=new ie(n,this.bmat),this.bquad.frustumCulled=!1,this.bsc=new pi,this.bsc.add(this.bquad),this.setPalette(cv)}setSize(t,e){this.rt.setSize(t,e),this.U.uRes.value.set(t,e);for(let n=0;n<yi;n++){let s=2<<n;this.down[n].setSize(Math.max(4,Math.round(t/s)),Math.max(4,Math.round(e/s))),n<yi-1&&this.up[n].setSize(Math.max(4,Math.round(t/s)),Math.max(4,Math.round(e/s)))}}bloom(t){let e=this.BU,n=(s,r,a,o)=>{e.tSrc.value=s.texture||s,e.tAdd.value=r?r.texture:null,e.uMode.value=o;let l=(s.texture||s).image;e.uTexel.value.set(1/(l.width||64),1/(l.height||64)),t.setRenderTarget(a),t.render(this.bsc,this.cam)};n(this.rt,null,this.down[0],0);for(let s=1;s<yi;s++)n(this.down[s-1],null,this.down[s],1);for(let s=yi-2;s>=0;s--)n(s===yi-2?this.down[yi-1]:this.up[s+1],this.down[s],this.up[s],2)}setPalette(t){t.slice(0,Zs).forEach((e,n)=>this.U.uPal.value[n].set((e>>16&255)/255,(e>>8&255)/255,(e&255)/255)),this.U.uPalN.value=Math.min(Zs,t.length)}share(t){for(let e of["uShadow","uShadowN","uShadowMat","uShadowMatN","uShadowOn","uSun","uSunCol","uAmb","uTime","uWind","uCloud","uNight"])this.U[e]=t[e]}render(t,e,n,s){this.U.uNear.value=n.near,this.U.uFar.value=n.far,this.U.uProjInv.value.copy(n.projectionMatrixInverse),this.U.uCamWorld.value.copy(n.matrixWorld),this.U.uCamPos.value.copy(n.position),s&&(this.U.uGroundY.value=s.cam.ty),t.setRenderTarget(this.rt),t.render(e,n),this.U.uGrade.value>.5&&this.bloom(t),t.setRenderTarget(null),t.render(this.sc,this.cam)}};var $t={BARK:0,LEAF:1,FLOWER:2,NEEDLE:3,DOT:4,FROND:5,PADDLE:6,SPIKE:7,STRAND:8},Yt={DEFAULT:0,FAN:1,BLOSSOM:2,LOBED:3,PALMATE:4,HEART:5,COMPOUND:6},Vt={DEFAULT:0,CHERRY:1,FURROWED:2,SMOOTH:3,FLAKING:4,BIRCH:5,POPLAR:6};function Pe(i){let t=i>>>0||1,e=()=>(t=t*1664525+1013904223>>>0,t/4294967296);return e.r=(n,s)=>n+(s-n)*e(),e}var tt=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],se=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],fv=i=>Math.hypot(i[0],i[1],i[2]),Ce=i=>{let t=fv(i)||1;return[i[0]/t,i[1]/t,i[2]/t]},qh=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],zt=(i,t)=>[Math.cos(i)*Math.cos(t),Math.sin(t),Math.sin(i)*Math.cos(t)];function Pn(i){let t=Math.abs(i[1])<.9?[0,1,0]:[1,0,0],e=Ce(qh(t,i));return[e,qh(i,e)]}var Te=class{constructor(){this.p=[]}bark(t,e,n,s,r=3){this.p.push($t.BARK,r,t[0],t[1],t[2],e[0],e[1],e[2],n,s)}clump(t,e,n,s,r){this.p.push(t,e,n[0],n[1],n[2],n[0],n[1],n[2],s,r)}dot(t,e,n){this.p.push($t.DOT,t,e[0],e[1],e[2],e[0],e[1],e[2],n,0)}spike(t,e,n){this.p.push($t.SPIKE,t,e[0],e[1],e[2],0,n,0,0,0)}strand(t,e,n,s=0){this.p.push($t.STRAND,t,e[0],e[1],e[2],0,n,0,0,s)}frond(t,e,n,s,r,a){this.p.push($t.FROND,t,e[0],e[1],e[2],n,s,r,a,0)}paddle(t,e,n,s,r,a,o=0){this.p.push($t.PADDLE,t,e[0],e[1],e[2],n,s,r,a,o)}out(){return new Float32Array(this.p)}};function fe(i,t,e,n,s,r,a,o={}){let l=Math.max(2,Math.round(s/(o.seg||.06))),c=s/l,h=[e],u=[n],f=[r],d=Ce(n),g=e,v=t()*6.28;for(let m=1;m<=l;m++){let p=m/l,x=(o.up0||0)+((o.up1||0)-(o.up0||0))*p;v+=t.r(-1,1)*1.4;let[_,y]=Pn(d),P=(o.wig||0)*t.r(.4,1);if(d=Ce(tt(tt(d,[0,x*c*6,0]),tt(se(_,Math.cos(v)*P),se(y,Math.sin(v)*P)))),o.out){let A=Ce([d[0],0,d[2]]);d=Ce(tt(d,se(A,o.out*c*6)))}o.minY!=null&&g[1]+d[1]*c<o.minY&&(d=Ce([d[0],Math.max(d[1],.25),d[2]]));let S=tt(g,se(d,c)),E=r+(a-r)*p;i.bark(g,S,f[f.length-1],E,o.ramp),h.push(S),u.push(d),f.push(E),g=S}return{pts:h,dirs:u,ws:f,L:s}}function Rt(i,t){let e=Math.min(i.pts.length-1.001,Math.max(0,t*(i.pts.length-1))),n=Math.floor(e),s=e-n,r=i.pts[n],a=i.pts[n+1];return{p:[r[0]+(a[0]-r[0])*s,r[1]+(a[1]-r[1])*s,r[2]+(a[2]-r[2])*s],d:i.dirs[n+1],w:i.ws[n]+(i.ws[n+1]-i.ws[n])*s}}function hn(i,t,e,n,s=4){for(let r=0;r<s;r++){let a=r/s*6.28+t.r(-.4,.4),o=zt(a,0);i.bark(tt(e,[o[0]*n*.15,n*.9,o[2]*n*.15]),tt(e,[o[0]*n*.95,-n*.15,o[2]*n*.95]),n*.55,n*.25)}}function dv(i,t){let e=new Te,n=Pe(t*2654435761+6),s=zt(n()*6.28,Math.PI/2-n.r(0,.06)),r=i*.07;hn(e,n,[0,0,0],r);let a=fe(e,n,[0,0,0],s,i*.97,r,i*.012,{seg:i*.05,wig:.03,up0:.15,up1:.2}),o=i*.032,l=(u,f,d,g=1)=>{for(let v=f;v<=1.001;v+=d/u.L*n.r(.8,1.25)){let m=Rt(u,v),[p,x]=Pn(m.d);for(let _=n()<.55?2:1,y=n()<.5?1:-1;_>0;_--,y=-y){let P=tt(tt(se(p,y*n.r(.4,.9)*o),se(x,n.r(-.6,.6)*o)),[0,o*n.r(.1,.6),0]);e.clump($t.LEAF,0,tt(m.p,P),o*g*n.r(.75,1.2)*(.8+.3*v),n.r(.6,.8))}}},c=10+Math.floor(n()*4),h=n()*6.28;for(let u=0;u<c;u++){let f=.2+.68*(u+n.r(-.3,.3))/c,d=Rt(a,f);h+=2.4+n.r(-.5,.5);let g=n.r(.55,.85)+f*.2,v=i*(.52-.38*f)*n.r(.8,1.15),m=fe(e,n,d.p,zt(h,g),v,d.w*.5,i*.008,{seg:i*.05,wig:.02,up0:.02,up1:-.04}),p=2+Math.floor(n()*3);for(let x=0;x<p;x++){let _=.3+.6*(x+n()*.5)/p,y=Rt(m,_),P=x%2?1:-1,S=Math.atan2(y.d[2],y.d[0])+P*n.r(.6,1),E=fe(e,n,y.p,zt(S,n.r(.2,.5)),v*n.r(.28,.42),y.w*.6,i*.005,{seg:i*.045,wig:.03,up0:0,up1:-.05});if(n()<.7){let A=Rt(E,n.r(.35,.7)),b=Math.atan2(A.d[2],A.d[0])-P*n.r(.5,.9);l(fe(e,n,A.p,zt(b,n.r(.2,.6)),v*n.r(.12,.2),A.w*.7,i*.004,{seg:i*.04,wig:.04}),.2,i*.04,.9)}l(E,.15,i*.04,.95)}l(m,.25,i*.042)}return l({...a,pts:a.pts.slice(-6),dirs:a.dirs.slice(-6),ws:a.ws.slice(-6),L:i*.2},0,i*.04,.9),e.out()}function pv(i,t){let e=new Te,n=Pe(t*2246822519+2),s=i*.12,r=n()*6.28;hn(e,n,[0,0,0],s,5);let a=fe(e,n,[0,0,0],zt(r,Math.PI/2-n.r(.1,.22)),i*n.r(.4,.46),s,s*.45,{seg:i*.05,wig:.07}),o=(c,h,u,f)=>{for(let d=h;d<=1.001;d+=u/c.L*n.r(.75,1.3)){let g=Rt(c,d),[v,m]=Pn(g.d),p=i*.046*f*n.r(.8,1.2),x=tt(tt(se(v,n.r(-.5,.5)*p),se(m,n.r(-.5,.5)*p)),[0,p*n.r(.2,.55),0]);e.clump($t.FLOWER,1,tt(g.p,x),p,n.r(.55,.72))}},l=4+Math.floor(n()*3);for(let c=0;c<=l;c++){let h=c===l,u=h?1:.5+.45*(c+n()*.6)/l,f=Rt(a,u),d=r+c/l*6.28+n.r(-.35,.35),g=h?n.r(1.1,1.3):n.r(.55,.85)-.15*(1-u),v=i*(h?n.r(.45,.55):n.r(.62,.82)*(1.1-.25*u)),m=fe(e,n,f.p,zt(d,g),v,f.w*(h?.95:.7),i*.016,{seg:i*.05,wig:.09,up0:h?0:.04,up1:-.09,out:h?0:.02}),p=4+Math.floor(n()*3);for(let x=0;x<p;x++){let _=.25+.7*(x+n()*.6)/p,y=Rt(m,_),P=x%2?1:-1,S=(h||x%3===0)&&Math.hypot(y.p[0],y.p[2])>i*.08,E=S?Math.atan2(-y.p[2],-y.p[0])+n.r(-.5,.5):Math.atan2(y.d[2],y.d[0])+P*n.r(.5,1.1),A=i*n.r(.24,.38)*(1.15-.4*_)*(S?.8:1),b=fe(e,n,y.p,zt(E,S?n.r(.45,.8):n.r(.05,.45)),A,y.w*.6,i*.006,{seg:i*.045,wig:.1,up0:.02,up1:-.06}),M=3+Math.floor(n()*2);for(let C=0;C<M;C++){let I=Rt(b,.35+.55*(C+n()*.5)/M),k=Math.atan2(I.d[2],I.d[0])+(C%2?1:-1)*n.r(.5,1),z=fe(e,n,I.p,zt(k,n.r(-.1,.5)),A*n.r(.35,.55),I.w*.7,i*.004,{seg:i*.04,wig:.12,up1:-.03});if(o(z,.15,i*.034,.85),n()<.6){let U=Rt(z,n.r(.5,1));e.clump($t.FLOWER,1,tt(U.p,[0,i*n.r(.05,.09),0]),i*.042*n.r(.8,1.2),n.r(.6,.75))}}o(b,.3,i*.038,1)}o(m,h?.3:.45,i*.04,1.1);for(let x=0;x<3;x++){let _=Rt(m,n.r(.15,.6));e.dot(1,tt(_.p,[0,_.w*.6,0]),i*.012)}}return e.out()}function Ze(i,t,e,n,s,r,a,o={}){let l=Math.max(1,Math.round(s/(o.seg||.08))),c=[e],h=[Ce(n)],u=[r],f=Ce(n),d=f,g=e,v=t()<.5?1:-1,m=0,[p,x]=Pn(f);for(let _=1;_<=l;_++){if(_>1){v=-v;let E=v*t.r(.45,1)*(o.kink||.5),A=t.r(-.6,.6);d=Ce(tt(d,tt(se(p,Math.cos(A)*E),se(x,Math.sin(A)*E)))),f=Ce(tt(f,[0,o.up||0,0])),d=Ce(tt(d,se(f,o.keep||.4)))}o.minY!=null&&g[1]<o.minY+.05&&d[1]<.2&&(d=Ce([d[0],.2,d[2]]));let y=_===l?s-m:Math.min(s-m,s/l*t.r(.7,1.3));m+=y;let P=tt(g,se(d,y)),S=r+(a-r)*m/s;i.bark(g,P,u[u.length-1],S,o.ramp),c.push(P),h.push(d),u.push(S),g=P}return{pts:c,dirs:h,ws:u,L:s}}function tu(i,t,e,n,s,r){let a=tt(t,se(Ce(e),n));return i.bark(t,a,s,r),{pts:[t,a],dirs:[Ce(e),Ce(e)],ws:[s,r],L:n}}function _i(i,t,e,n,s,r,a={}){for(let o=n;o<=1.001;o+=s/e.L*t.r(.7,1.3)){if(t()>(a.chance??.9))continue;let l=Rt(e,o),[c,h]=Pn(l.d),u=t()<(a.pair??.35)?2:1;for(let f=0;f<u;f++){let d=t()*6.28,g=l.w*.6+r*.5,v=tt(l.p,tt(se(c,Math.cos(d)*g),se(h,Math.sin(d)*g))),m=o>.85&&t()<(a.bud??.5);i.dot(m?2:1,tt(v,[0,r*.3,0]),r*(m?.55:t.r(.85,1.15)))}}}function mv(i,t){let e=new Te,n=Pe(t*1597334677+45),s=i*.085,r=n()*6.28;hn(e,n,[0,0,0],s,4);let a=Ze(e,n,[0,0,0],zt(r,Math.PI/2-n.r(.25,.5)),i*n.r(.26,.34),s,s*.62,{seg:i*.08,kink:.32,keep:.5}),o=i*.017,l=(h,u,f,d)=>{for(let g=0;g<f;g++){let v=Rt(h,u+(1-u)*(g+n()*.7)/f),m=Math.atan2(v.d[2],v.d[0])+n.r(-.9,.9),p=tu(e,tt(v.p,[0,v.w*.4,0]),zt(m,n.r(.7,1.35)),i*n.r(.08,.18)*d,i*.0055,i*.0028);_i(e,n,p,.15,i*.03,o,{bud:.6,pair:.2})}},c=3+Math.floor(n()*2);for(let h=0;h<c;h++){let u=h===0?1:n.r(.5,.95),f=Rt(a,u),d=r+(h/c-.4)*4.4+n.r(-.35,.35),g=h===0?n.r(.6,.95):n.r(.02,.45),v=i*(h===0?n.r(.42,.55):n.r(.5,.68)),m=Ze(e,n,f.p,zt(d,g),v,f.w*(h===0?.9:.68),i*.01,{seg:i*.075,kink:.75,keep:.35,up:.015,minY:i*.1}),p=4+Math.floor(n()*3);for(let x=0;x<p;x++){let _=.15+.8*(x+n()*.6)/p,y=Rt(m,_),P=x%2?1:-1,S=Math.atan2(y.d[2],y.d[0])+P*n.r(.6,1.4),E=Ze(e,n,y.p,zt(S,n.r(.1,.8)),i*n.r(.14,.26)*(1.15-.5*_),y.w*.62,i*.005,{seg:i*.05,kink:.7,keep:.3,up:.06});l(E,.25,1+Math.floor(n()*3),1),_i(e,n,E,.25,i*.034,o,{chance:.75});for(let A=0,b=1+Math.floor(n()*2);A<b;A++){let M=Rt(E,n.r(.35,.9)),C=Ze(e,n,M.p,zt(Math.atan2(M.d[2],M.d[0])+(A%2?1:-1)*n.r(.5,1.2),n.r(-.1,.6)),i*n.r(.06,.12),M.w*.7,i*.003,{seg:i*.035,kink:.6,keep:.3});_i(e,n,C,.2,i*.03,o,{chance:.8,pair:.2})}}l(m,.35,1+Math.floor(n()*2),1.2),_i(e,n,m,.3,i*.045,o,{chance:.6,pair:.2})}return _i(e,n,a,.6,i*.06,o,{chance:.5,pair:0,bud:0}),e.out()}function gv(i,t){let e=new Te,n=Pe(t*3266489917+46),s=2+Math.floor(n()*2),r=n()*6.28,a=i*.0125,o=(l,c,h,u,f)=>{for(let d=c;d<=1.001;d+=h/l.L*n.r(.7,1.3)){if(n()>f)continue;let g=Rt(l,d),[v,m]=Pn(g.d),p=2+Math.floor(n()*3),x=n()*6.28,_=tt(g.p,tt(se(v,Math.cos(x)*(g.w*.7+a)),se(m,Math.sin(x)*(g.w*.7+a))));for(let y=0;y<p;y++)e.dot(y===0&&n()<.4?2:1,tt(_,[n.r(-1,1)*a*1.2*u,n.r(-.6,1)*a*1.2*u,n.r(-1,1)*a*1.2*u]),a*n.r(.8,1.15)*u)}};for(let l=0;l<s;l++){let c=r+l/s*6.28+n.r(-.4,.4),h=i*n.r(.04,.055);hn(e,n,[0,0,0],h*1.3,3);let u=Ze(e,n,[Math.cos(c)*h*.5,0,Math.sin(c)*h*.5],zt(c,Math.PI/2-n.r(.28,.5)),i*n.r(.26,.34),h,h*.6,{seg:i*.09,kink:.25,keep:.5});o(u,.3,i*.05,1,.45);let f=3+Math.floor(n()*2);for(let d=0;d<f;d++){let g=d===0,v=Rt(u,g?1:n.r(.55,.95)),m=g?c+Math.PI+n.r(-.6,.6):c+(d-f/2)*.9+n.r(-.3,.3),p=Ze(e,n,v.p,zt(m,g?n.r(.85,1.15):n.r(.25,.7)),i*(g?n.r(.32,.4):n.r(.42,.56)),v.w*.72,i*.008,{seg:i*.07,kink:.5,keep:.4,up:-.03,minY:i*.2});o(p,.15,i*.045,1,.5);let x=3+Math.floor(n()*3);for(let _=0;_<x;_++){let y=.25+.7*(_+n()*.6)/x,P=Rt(p,y),S=_%2?1:-1,E=Ze(e,n,P.p,zt(Math.atan2(P.d[2],P.d[0])+S*n.r(.5,1.1),n.r(.1,.8)),i*n.r(.12,.22)*(1.2-.5*y),P.w*.65,i*.004,{seg:i*.04,kink:.6,keep:.3,up:.02});o(E,.1,i*.027,.95,.9);for(let A=0;A<2;A++){let b=Rt(E,.3+.5*A+n()*.2),M=Ze(e,n,b.p,zt(Math.atan2(b.d[2],b.d[0])+(A?1:-1)*n.r(.5,1),n.r(.2,.9)),i*n.r(.06,.11),b.w*.7,i*.003,{seg:i*.03,kink:.6,keep:.3});o(M,.15,i*.025,.9,.95)}}}}return e.out()}function vv(i,t){let e=new Te,n=Pe(t*2654435761+41),s=i*.085,r=n()*6.28;hn(e,n,[0,0,0],s,4);let a=fe(e,n,[0,0,0],zt(r,Math.PI/2-n.r(.03,.12)),i*n.r(.15,.2),s,s*.8,{seg:i*.06,wig:.05}),o=i*.0175,l=(u,f,d,g,v)=>{for(let m=0;m<d;m++){let p=Rt(u,f+(1-f)*(m+n()*.6)/d),x=v&&m%2?Math.atan2(-p.p[2],-p.p[0])+n.r(-.4,.4):Math.atan2(p.d[2],p.d[0])+n.r(-1.2,1.2),_=tu(e,tt(p.p,[0,p.w*.4,0]),zt(x,n.r(.9,1.35)),i*n.r(.09,.17)*g,i*.006,i*.003);if(_i(e,n,_,.1,i*.019,o,{pair:.5,bud:.4}),n()<.75){let y=Rt(_,n.r(.3,.8));e.clump($t.FLOWER,1,tt(y.p,[0,o*.6,0]),i*n.r(.024,.032),n.r(.8,1))}if(n()<.45){let y=Rt(_,1);e.clump($t.LEAF,0,tt(y.p,[0,o*.5,0]),i*n.r(.012,.017),n.r(.9,1.2))}}},c=3+Math.floor(n()*2),h=n()*6.28;for(let u=0;u<c;u++){let f=Rt(a,.7+.3*(u+n()*.5)/c),d=h+u/c*6.28+n.r(-.3,.3),g=fe(e,n,f.p,zt(d,n.r(.6,.85)),i*n.r(.44,.54),f.w*.72,i*.012,{seg:i*.06,wig:.08,up0:-.01,up1:.05});l(g,.2,4+Math.floor(n()*2),1.1,!0);let v=3+Math.floor(n()*2);for(let m=0;m<v;m++){let p=.25+.6*(m+n()*.5)/v,x=Rt(g,p),_=m%2?1:-1,y=fe(e,n,x.p,zt(Math.atan2(x.d[2],x.d[0])+_*n.r(.6,1.2),n.r(.4,.8)),i*n.r(.2,.3)*(1.1-.4*p),x.w*.65,i*.006,{seg:i*.05,wig:.1,up1:.04});l(y,.15,3+Math.floor(n()*2),1,!1),_i(e,n,y,.4,i*.03,o,{chance:.7})}_i(e,n,g,.5,i*.04,o,{chance:.5})}return e.out()}function eu(i,t){return i.type==="cone"?e=>{let n=e[1]/t,s=Math.hypot(e[0],e[2])/t;return n<i.y0-.05?!0:n>i.y1?!1:s<=i.r0*Math.pow(Math.min(1,(i.y1-n)/(i.y1-i.y0)),i.p||1)}:i.type==="vase"?e=>{let n=e[1]/t,s=Math.hypot(e[0],e[2])/t;if(n<i.y0-.05)return!0;if(n<=i.y1)return s<=i.r0+(i.r1-i.r0)*Math.max(0,(n-i.y0)/(i.y1-i.y0));let r=(n-i.y1)/i.capH;return r<1&&s<=i.r1*Math.sqrt(1-r*r)}:e=>{let n=e[1]/t-i.cy,s=Math.hypot(e[0],e[2])/t,r=n>0?i.ryT:i.ryB;return e[1]/t<i.cy-i.ryB-.05?!0:s*s/(i.rx*i.rx)+n*n/(r*r)<=1}}function xv(i,t,e,n){let s=i(t);for(let r=1;r<=14;r++){let a=n*r/14,o=tt(t,se(e,a)),l=i(o);if(s&&!l)return Math.max(n*.25,a-n/14);s=s||l}return n}function yv(i,t,e){let n=new Te,s=Pe(t*374761393+(e.salt||1)),r=eu(e.env,i),a=i*e.tw,o=s()*6.28;hn(n,s,[0,0,0],a,e.flare||4);let l=i*e.trunk*s.r(.92,1.08),c=e.leader?i*e.leader:l,h=fe(n,s,[0,0,0],zt(o,Math.PI/2-s.r(0,e.lean||.05)),c,a,e.leader?i*.012:a*.7,{seg:i*.05,wig:e.wig*.5,up0:.1,up1:.1}),u=i*e.clu*1.45,f=(_,y)=>{r(se(_,.96))&&n.clump($t.LEAF,0,_,u*y*s.r(.8,1.2),s.r(e.flat[0],e.flat[1]))},d=(_,y,P,S)=>{for(let E=y;E<=1.001;E+=P/_.L*s.r(.75,1.3)){let A=Rt(_,E),[b,M]=Pn(A.d);for(let C=s()<Math.min(.9,e.pair+.15)?2:1,I=s()<.5?1:-1;C>0;C--,I=-I)f(tt(tt(A.p,tt(se(b,I*s.r(.3,.8)*u),se(M,s.r(-.5,.5)*u))),[0,u*s.r(e.rise[0],e.rise[1]),0]),S*(.8+.3*E))}},g=[],v=(_,y,P,S,E)=>{P=xv(r,_,y,P);let A=e.br[E-1],b=fe(n,s,_,y,P,S,Math.max(i*.004,S*A.taper),{seg:i*(E===1?.05:.04),wig:e.wig*(E===1?1:1.3),up0:A.up0,up1:A.up1,out:E===1&&e.out||0,minY:i*.2});if(E<3){let M=A.kids+(s()<.5?1:0);for(let C=0;C<M;C++){let I=A.from+(1-A.from)*(C+s()*.7)/M,k=Rt(b,I),z=C%2?1:-1,U=Math.atan2(k.d[2],k.d[0])+z*s.r(A.spread*.6,A.spread*1.2);s()<(e.inward||.2)&&Math.hypot(k.p[0],k.p[2])>i*.06&&(U=Math.atan2(-k.p[2],-k.p[0])+s.r(-.6,.6));let N=s.r(A.el[0],A.el[1]);v(k.p,zt(U,N),P*s.r(A.len[0],A.len[1])*(1.1-.3*I),k.w*.6,E+1)}}return E>=e.leafFrom?d(b,E===3?.1:.35,u*e.step*.85,E===3?.9:1):E===1&&d(b,.6,u*e.step*1.6,.9),g.push([b,E]),b},m=e.limbs[0]+Math.floor(s()*(e.limbs[1]-e.limbs[0]+1)),p=s()*6.28;for(let _=0;_<m;_++){let y=e.leader?e.lfrom+(e.lto-e.lfrom)*(_+s()*.6)/m:.75+.25*(_+s())/m,P=Rt(h,y);p+=e.leader?2.4+s.r(-.4,.4):6.28/m+s.r(-.4,.4);let S=s.r(e.el[0],e.el[1])+(e.leader?-.25*(1-y):0),E=i*s.r(e.len[0],e.len[1])*(e.leader?1.25-.9*y:1);v(P.p,zt(p,S),E,P.w*(e.leader?.45:.7),1)}e.leader?d({...h,pts:h.pts.slice(-5),dirs:h.dirs.slice(-5),ws:h.ws.slice(-5),L:i*.18},0,u*e.step,.9):v(h.pts[h.pts.length-1],zt(p+1,s.r(1.2,1.45)),i*e.len[1]*.8,a*.6,1);let x=e.fl;if(x){for(let[_,y]of g)if(!(y<x.order))for(let P=x.from;P<=1.001;P+=x.step*i/_.L*s.r(.7,1.4)){if(s()>x.chance)continue;let S=Rt(_,P);if(x.kind==="dot")n.dot(x.ramp,tt(S.p,[s.r(-1,1)*u*.6,s.r(x.dy[0],x.dy[1])*u,s.r(-1,1)*u*.6]),i*x.size*s.r(.8,1.2));else if(x.kind==="hang")for(let E=0;E<4;E++)n.dot(x.ramp,tt(S.p,[s.r(-.3,.3)*u,-u*(.4+E*.45),s.r(-.3,.3)*u]),i*x.size*(1-E*.15));else if(x.kind==="panicle"){let E=tt(S.p,[0,u*s.r(x.dy[0],x.dy[1]),0]),A=i*x.size*s.r(.8,1.2);for(let b=0;b<3;b++)n.clump($t.FLOWER,x.ramp,tt(E,[0,A*b*1.1,0]),A*(1-b*.28),1)}else n.clump($t.FLOWER,x.ramp,tt(S.p,[0,u*s.r(x.dy[0],x.dy[1]),0]),i*x.size*s.r(.8,1.2),x.flat||.7)}}return n.out()}function Js(i,t,e){let n=new Te,s=Pe(t*374761393+(e.salt||1)),r=eu(e.env,i),a=e.env,o=a.type==="vase"?[a.r1*1.05,a.y0,a.y1+a.capH]:a.type==="cone"?[a.r0*1.05,a.y0,a.y1]:[a.rx,a.cy-a.ryB,a.cy+a.ryT],l=[],c=e.nA||320;for(let N=0;l.length<c&&N<c*40;N++){let q=[s.r(-o[0],o[0])*i,s.r(o[1],o[2])*i,s.r(-o[0],o[0])*i];if(q[1]<o[1]*i||!r(q)||e.bands&&(q[1]/i-o[1])/e.bands[0]%1>e.bands[1])continue;let G=se(q,.82);G[1]=q[1]*.82+(a.type==="vase"?0:(a.type==="cone"?a.y0+(a.y1-a.y0)*.35:a.cy)*i*.18),!(r(G)&&s()<(e.shell||.55))&&l.push(q)}let h=s()*6.28,u=s.r(0,e.lean||.05),f=(a.type==="vase"||a.type==="cone"?a.y0:a.cy-a.ryB)*i*(e.trunkK||1),d=[{p:[0,0,0],par:-1,d:[0,1,0],kids:0,n:0}],g=i*(e.D||.045),v=i*(e.di||.32),m=i*(e.dk||.07),p=0,x=zt(h,Math.PI/2-u),_;if(e.leader||e.stems){let N=e.stems?e.stems[0]+Math.floor(s()*(e.stems[1]-e.stems[0]+1)):1,q=s()*6.28;for(let G=0;G<N;G++){let Q=0,st=N>1?zt(q+G/N*6.28+s.r(-.5,.5),Math.PI/2-s.r(e.stemLean[0],e.stemLean[1])):x,at=(e.leader||f/i)*i*(G?s.r(.8,.95):1);for(;d[Q].p[1]<at;)st=Ce(tt(st,[s.r(-1,1)*.03,N>1?.03:0,s.r(-1,1)*.03])),d.push({p:tt(d[Q].p,se(st,g)),par:Q,d:st,kids:0,n:0}),d[Q].kids++,Q=d.length-1}_=0}else{for(;d[p].p[1]<f;)x=Ce(tt(x,[s.r(-1,1)*.05,0,s.r(-1,1)*.05])),d.push({p:tt(d[p].p,se(x,g)),par:p,d:x,kids:0,n:0}),d[p].kids++,p=d.length-1;_=p}let y=[0,e.trop||0,0],P=new Map,S=N=>Math.floor(N/v),E=(N,q,G)=>(N+512)*1048576+(q+512)*1024+(G+512),A=N=>{let q=d[N].p,G=E(S(q[0]),S(q[1]),S(q[2])),Q=P.get(G);Q?Q.push(N):P.set(G,[N])};if(e.leader||e.stems)for(let N=1;N<d.length;N++)d[N].p[1]>=f*.85&&A(N);else for(let N=_;N<d.length;N++)A(N);for(let N=0;N<90&&l.length;N++){let q=new Map;for(let G=l.length-1;G>=0;G--){let Q=l[G],st=-1,at=v,It=S(Q[0]),Pt=S(Q[1]),X=S(Q[2]);for(let K=It-1;K<=It+1;K++)for(let mt=Pt-1;mt<=Pt+1;mt++)for(let vt=X-1;vt<=X+1;vt++){let Ft=P.get(E(K,mt,vt));if(Ft)for(let Kt of Ft){let pt=d[Kt].p,Ot=Math.hypot(Q[0]-pt[0],Q[1]-pt[1],Q[2]-pt[2]);Ot<at&&(at=Ot,st=Kt)}}if(st<0)continue;if(at<m){l.splice(G,1);continue}let et=Ce([Q[0]-d[st].p[0],Q[1]-d[st].p[1],Q[2]-d[st].p[2]]),ct=q.get(st);ct?(ct[0]+=et[0],ct[1]+=et[1],ct[2]+=et[2]):q.set(st,et.slice())}if(!q.size)break;for(let[G,Q]of q){let st=d[G],at=Ce(tt(tt(se(Ce(Q),1),se(st.d,e.stiff||.5)),tt(y,[s.r(-1,1)*(e.wig||.1),s.r(-1,1)*(e.wig||.1)*.5,s.r(-1,1)*(e.wig||.1)])));if(st.kids>=3)continue;let It=tt(st.p,se(at,g));It[1]<i*.12||(d.push({p:It,par:G,d:at,kids:0,n:0}),st.kids++,A(d.length-1))}}for(let N=d.length-1;N>0;N--){let q=d[N];q.n||(q.n=1),d[q.par].n+=q.n}d[0].n=Math.max(d[0].n,1);let b=i*(e.tipW||.005),M=d[0].n,C=i*e.tw,I=N=>Math.max(b,C*Math.pow(d[N].n/M,1/2.3)),k=i*(e.twigW||0);for(let N=1;N<d.length;N++){let q=d[N],G=d[q.par],Q=I(N);n.bark(G.p,q.p,I(q.par),Q,Q<k?2:e.barkPal||3)}hn(n,s,[0,0,0],C,e.flare||4);let z=i*e.clu;for(let N=_+1;N<d.length;N++){let q=d[N];if(q.n>(e.leafN||3)||s()>(e.leafP??.85))continue;let[G,Q]=Pn(q.d),st=tt(tt(q.p,tt(se(G,s.r(-.5,.5)*z),se(Q,s.r(-.5,.5)*z))),[0,z*s.r(e.rise[0],e.rise[1]),0]),at=e.leafRamps?e.leafRamps[Math.floor(s()*e.leafRamps.length)]:0;n.clump(e.leafKind||$t.LEAF,at,st,z*s.r(.8,1.2)*(q.n===1?1:.9),s.r(e.flat[0],e.flat[1]))}let U=e.fl;if(U)for(let N=_+1;N<d.length;N++){let q=d[N];if(q.n>U.n||s()>U.chance)continue;let G=q.p;if(U.kind==="dot")n.dot(U.ramp,tt(G,[s.r(-1,1)*z*.6,s.r(U.dy[0],U.dy[1])*z,s.r(-1,1)*z*.6]),i*U.size*s.r(.8,1.2));else if(U.kind==="hang")for(let Q=0;Q<4;Q++)n.dot(U.ramp,tt(G,[s.r(-.3,.3)*z,-z*(.4+Q*.45),s.r(-.3,.3)*z]),i*U.size*(1-Q*.15));else if(U.kind==="panicle"){let Q=tt(G,[0,z*s.r(U.dy[0],U.dy[1]),0]),st=i*U.size*s.r(.8,1.2);for(let at=0;at<3;at++)n.clump($t.FLOWER,U.ramp,tt(Q,[0,st*at*1.1,0]),st*(1-at*.28),1)}else if(U.kind==="strand"){if(n.strand(U.ramp,tt(G,[s.r(-.4,.4)*z,-z*.2,s.r(-.4,.4)*z]),i*s.r(U.len[0],U.len[1]),U.taper||0),U.pod&&s()<U.pod){let Q=tt(G,[s.r(-.3,.3)*z,-z*.1,s.r(-.3,.3)*z]);n.bark(Q,tt(Q,[s.r(-.01,.01)*i,-i*s.r(.09,.15),s.r(-.01,.01)*i]),i*.007,i*.006,2)}}else if(U.kind==="umbel"){let Q=tt(G,[s.r(-.3,.3)*z,z*s.r(U.dy[0],U.dy[1]),s.r(-.3,.3)*z]),st=3+Math.floor(s()*3),at=i*U.size;for(let It=0;It<st;It++){let Pt=It/st*6.28+s.r(-.4,.4),X=s.r(-1,.6),et=at*s.r(1.2,2),ct=s()<(U.bud||.3);n.dot(ct?2:U.ramp,tt(Q,[Math.cos(Pt)*Math.cos(X)*et,Math.sin(X)*et,Math.sin(Pt)*Math.cos(X)*et]),at*(ct?.6:s.r(.85,1.15)))}s()<(U.mass||0)&&n.clump($t.FLOWER,U.ramp,tt(Q,[0,at*.5,0]),at*s.r(2.2,2.9),s.r(.75,.95))}else U.kind==="spike"?n.spike(U.ramp,tt(G,[s.r(-.3,.3)*z,z*.2,s.r(-.3,.3)*z]),i*s.r(U.len[0],U.len[1])):n.clump($t.FLOWER,U.ramps?U.ramps[Math.floor(s()*U.ramps.length)]:U.ramp,tt(G,[0,z*s.r(U.dy[0],U.dy[1]),0]),i*U.size*s.r(.8,1.2),U.flat||.7)}return n.out()}var ge=(i,t,e,n,s,r,a,o,l,c=.35)=>({kids:i,from:t,spread:e,el:[n,s],len:[r,a],up0:o,up1:l,taper:c}),bs={0:{trunk:.3,tw:.1,lean:.04,limbs:[5,6],el:[.45,.9],len:[.6,.72],wig:.12,out:.02,env:{type:"ell",cy:.62,rx:.58,ryT:.38,ryB:.4},clu:.05,step:1.3,pair:.6,rise:[.1,.5],flat:[.7,.85],leafFrom:2,br:[ge(4,.3,.9,.1,.5,.45,.6,.02,-.06),ge(3,.3,.9,0,.5,.35,.55,.02,-.03)]},4:{trunk:.3,tw:.08,limbs:[4,5],el:[.6,.95],len:[.45,.6],wig:.08,env:{type:"ell",cy:.6,rx:.42,ryT:.4,ryB:.3},clu:.048,step:1.25,pair:.6,rise:[.1,.5],flat:[.75,.9],leafFrom:2,br:[ge(4,.3,.8,.2,.7,.45,.6,.03,-.04),ge(3,.3,.8,.1,.6,.35,.55,.02,-.02)]},34:{trunk:.38,tw:.08,limbs:[4,5],el:[.5,.9],len:[.5,.62],wig:.1,env:{type:"ell",cy:.64,rx:.5,ryT:.36,ryB:.28},clu:.055,step:1.4,pair:.5,rise:[.1,.5],flat:[.7,.85],leafFrom:2,br:[ge(4,.3,.9,.1,.6,.45,.6,.02,-.05),ge(3,.3,.9,0,.5,.35,.5,0,-.04)],fl:{kind:"dot",ramp:2,order:3,from:.4,step:.12,chance:.4,dy:[-1,-.6],size:.014}},35:{trunk:.28,tw:.075,limbs:[5,6],el:[.95,1.22],len:[.62,.75],wig:.06,out:.03,env:{type:"vase",y0:.3,r0:.1,y1:.78,r1:.5,capH:.2},clu:.04,step:1.3,pair:.6,rise:[-.2,.3],flat:[.7,.85],leafFrom:2,inward:.1,br:[ge(4,.35,.6,.3,.8,.4,.55,-.01,-.07),ge(3,.3,.8,-.2,.3,.35,.5,-.02,-.06)]},36:{trunk:.22,tw:.075,leader:.9,lfrom:.25,lto:.92,limbs:[10,12],el:[.55,.85],len:[.42,.5],wig:.05,env:{type:"ell",cy:.55,rx:.38,ryT:.45,ryB:.33},clu:.046,step:1.2,pair:.65,rise:[.1,.5],flat:[.75,.9],leafFrom:1,br:[ge(3,.3,.9,0,.5,.4,.55,.02,-.04),ge(2,.3,.8,0,.5,.35,.5,0,-.03)]},38:{trunk:.48,tw:.065,leader:.75,lfrom:.62,lto:.95,limbs:[5,6],el:[.6,.95],len:[.36,.44],wig:.04,env:{type:"ell",cy:.74,rx:.36,ryT:.26,ryB:.2},clu:.06,step:1.5,pair:.4,rise:[.2,.6],flat:[.7,.85],leafFrom:2,br:[ge(3,.4,.8,.2,.6,.4,.55,.03,-.02),ge(2,.4,.8,.1,.5,.35,.5,.02,0)]},39:{trunk:.24,tw:.08,limbs:[5,6],el:[.7,1.05],len:[.55,.68],wig:.06,env:{type:"ell",cy:.58,rx:.46,ryT:.42,ryB:.34},clu:.042,step:1.2,pair:.7,rise:[0,.4],flat:[.6,.75],leafFrom:2,br:[ge(4,.25,.9,.1,.6,.45,.6,.02,-.05),ge(3,.3,.9,-.1,.4,.35,.5,0,-.04)]},9:{trunk:.26,tw:.09,lean:.1,limbs:[4,5],el:[.45,.85],len:[.5,.62],wig:.12,env:{type:"ell",cy:.58,rx:.5,ryT:.36,ryB:.26},clu:.05,step:1.3,pair:.6,rise:[.1,.5],flat:[.75,.9],leafFrom:2,br:[ge(4,.3,.9,.1,.6,.45,.6,.02,-.06),ge(3,.3,.9,0,.5,.35,.5,0,-.05)],fl:{kind:"dot",ramp:1,order:2,from:.3,step:.07,chance:.6,dy:[-.6,.2],size:.022}},40:{trunk:.16,tw:.07,lean:.15,limbs:[4,5],el:[.7,1.1],len:[.6,.72],wig:.08,env:{type:"ell",cy:.58,rx:.44,ryT:.42,ryB:.36},clu:.045,step:1.5,pair:.4,rise:[.1,.5],flat:[.75,.9],leafFrom:2,br:[ge(3,.3,.8,.3,.8,.45,.6,.03,-.02),ge(3,.3,.8,.2,.7,.35,.5,.03,0)],fl:{kind:"clump",ramp:1,order:2,from:.4,step:.06,chance:.8,dy:[.3,.8],size:.026,flat:1.15}},43:{trunk:.3,tw:.075,limbs:[4,5],el:[.5,.9],len:[.5,.62],wig:.08,env:{type:"ell",cy:.6,rx:.48,ryT:.36,ryB:.28},clu:.045,step:1.3,pair:.6,rise:[.1,.5],flat:[.65,.8],leafFrom:2,br:[ge(4,.3,.9,.1,.6,.45,.6,.02,-.04),ge(3,.3,.9,0,.5,.35,.5,0,-.03)],fl:{kind:"panicle",ramp:1,order:3,from:.7,step:.12,chance:.85,dy:[.5,.9],size:.022}},44:{trunk:.32,tw:.09,limbs:[3,4],el:[.5,.9],len:[.5,.62],wig:.06,env:{type:"ell",cy:.62,rx:.48,ryT:.34,ryB:.26},clu:.065,step:1.6,pair:.4,rise:[.2,.6],flat:[.75,.9],leafFrom:2,br:[ge(3,.35,.9,.2,.6,.45,.6,.02,-.02),ge(2,.35,.8,.1,.6,.4,.55,.02,0)],fl:{kind:"panicle",ramp:1,order:3,from:.75,step:.12,chance:.9,dy:[.5,.9],size:.026}},54:{trunk:.3,tw:.065,limbs:[4,5],el:[.8,1.1],len:[.5,.62],wig:.06,env:{type:"ell",cy:.62,rx:.34,ryT:.38,ryB:.28},clu:.042,step:1.25,pair:.6,rise:[0,.4],flat:[.65,.8],leafFrom:2,br:[ge(3,.3,.8,.3,.8,.45,.6,.03,-.02),ge(3,.3,.8,.1,.6,.35,.5,0,-.03)],fl:{kind:"dot",ramp:1,order:3,from:.7,step:.1,chance:.7,dy:[.2,.7],size:.02}},55:{trunk:.28,tw:.065,limbs:[4,5],el:[.7,1],len:[.5,.62],wig:.08,env:{type:"ell",cy:.6,rx:.4,ryT:.4,ryB:.3},clu:.045,step:1.3,pair:.6,rise:[.1,.5],flat:[.7,.85],leafFrom:2,br:[ge(4,.3,.8,.2,.7,.45,.6,.02,-.05),ge(3,.3,.8,0,.5,.35,.5,0,-.05)],fl:{kind:"hang",ramp:1,order:3,from:.5,step:.09,chance:.6,size:.016}},96:{trunk:.2,tw:.075,lean:.2,limbs:[4,5],el:[.45,.8],len:[.6,.75],wig:.12,out:.02,env:{type:"ell",cy:.58,rx:.62,ryT:.38,ryB:.32},clu:.05,step:1.25,pair:.6,rise:[0,.25],flat:[.42,.55],leafFrom:2,br:[ge(4,.25,.9,-.05,.25,.45,.6,0,-.04),ge(3,.3,.9,-.1,.2,.35,.5,0,-.03)]}};for(let i in bs)bs[i].br.push(ge(0,0,0,0,0,0,0,0,0)),bs[i].salt=+i;var Ae={6:dv,2:pv,45:mv,46:gv,41:vv};for(let i in bs)Ae[i]=(t,e)=>yv(t,e,bs[i]);var Yh={0:{nA:380,shell:.5,wig:.2,stiff:.35,trop:-.02,clu:.068},4:{nA:340,shell:.55,wig:.1,stiff:.5,trop:.04,clu:.062},34:{nA:330,shell:.6,wig:.14,stiff:.45,trop:0,clu:.07},35:{nA:320,shell:.85,wig:.08,stiff:.7,trop:.1,clu:.055,trunkK:.85,env:{type:"vase",y0:.28,r0:.06,y1:.8,r1:.56,capH:.16}},36:{nA:360,shell:.45,wig:.06,stiff:.6,trop:.05,clu:.06},38:{nA:160,shell:.6,wig:.05,stiff:.7,trop:.06,clu:.08},39:{nA:380,shell:.5,wig:.08,stiff:.5,trop:.02,clu:.058,trunkK:.8},9:{nA:240,shell:.5,wig:.18,stiff:.4,trop:-.02,clu:.065},40:{nA:150,shell:.6,wig:.1,stiff:.6,trop:.06,clu:.058,trunkK:.6,leafP:0,fl:{kind:"clump",ramp:1,n:1,chance:.85,dy:[.25,.55],size:.026,flat:1.35}},43:{nA:280,shell:.6,wig:.1,stiff:.5,trop:0,clu:.06},44:{nA:200,shell:.6,wig:.08,stiff:.55,trop:.02,clu:.085},54:{nA:240,shell:.55,wig:.08,stiff:.55,trop:.05,clu:.056},55:{nA:280,shell:.55,wig:.1,stiff:.5,trop:0,clu:.06},96:{nA:300,shell:.4,wig:.14,stiff:.45,trop:-.03,clu:.062,trunkK:.7,bands:[.16,.5],flat:[.4,.52]}};Ae[42]=(i,t)=>Js(i,t,{env:{type:"ell",cy:.6,rx:.48,ryT:.34,ryB:.3},tw:.085,lean:.06,nA:340,shell:.5,wig:.17,stiff:.4,trop:.02,trunkK:.85,clu:.034,leafP:.3,leafN:2,rise:[-.1,.4],flat:[.75,.9],salt:42,fl:{kind:"umbel",ramp:1,n:2,chance:.7,dy:[-.4,.3],size:.014,bud:.3,mass:.75}});function _v(i,t,e){let n=new Te,s=Pe(t*2246822519+e.salt),r=i*e.tw,a=s()*6.28;hn(n,s,[0,0,0],r,5);let o=fe(n,s,[0,0,0],zt(a,Math.PI/2-s.r(e.lean[0],e.lean[1])),i*s.r(e.trunk[0],e.trunk[1]),r,r*.55,{seg:i*.06,wig:.08}),l=(h,u,f)=>{for(let d=u;d<=1.001;d+=f/h.L*s.r(.6,1.4)){let g=Rt(h,d),[v,m]=Pn(g.d),p=s()*6.28,x=tt(se(v,Math.cos(p)*g.w),se(m,Math.sin(p)*g.w)),_=tt(g.p,x),y=_[1]-i*e.floor*s.r(.5,1.6),P=Math.min(y,i*s.r(e.sLen[0],e.sLen[1]));P>i*.05&&n.strand(e.sRamp,_,P,e.taper||0);let S=e.top;if(S&&s()<S.chance){let E=i*S.size*s.r(.8,1.2);n.clump(S.kind,S.ramp,tt(_,[s.r(-.5,.5)*E,E*s.r(.1,.5),s.r(-.5,.5)*E]),E,S.flat)}e.dots&&s()<e.dots&&n.dot(e.sRamp,tt(_,[0,i*.008,0]),i*.014)}},c=e.limbs[0]+Math.floor(s()*(e.limbs[1]-e.limbs[0]+1));for(let h=0;h<=c;h++){let u=h===c,f=Rt(o,u?1:.55+.45*(h+s()*.6)/c),d=a+h/c*6.28+s.r(-.35,.35),g=u?s.r(1.25,1.45):s.r(e.el[0],e.el[1]),v=i*s.r(e.len[0],e.len[1])*(u?.75:1),m=fe(n,s,f.p,zt(d,g),v,f.w*(u?.85:.7),i*.01,{seg:i*.05,wig:e.wig||.08,up0:e.up0,up1:e.up1,out:u?0:.02}),p=e.sec[0]+Math.floor(s()*(e.sec[1]-e.sec[0]+1));for(let x=0;x<p;x++){let _=.25+.7*(x+s()*.6)/p,y=Rt(m,_),P=x%2?1:-1,S=u?s()*6.28:Math.atan2(y.d[2],y.d[0])+P*s.r(.5,1.2),E=fe(n,s,y.p,zt(S,s.r(.35,.9)),i*s.r(e.sl[0],e.sl[1])*(1.1-.3*_),y.w*.65,i*.005,{seg:i*.04,wig:(e.wig||.08)*1.2,up0:.02,up1:e.up1*1.2});l(E,.25,i*e.step)}l(m,.45,i*e.step*1.4)}return n.out()}var Kh={7:{salt:7,trunk:[.28,.36],tw:.11,lean:[.06,.25],limbs:[4,6],el:[.8,1.15],len:[.45,.6],up0:.04,up1:-.11,sec:[3,5],sl:[.2,.3],sLen:[.4,.75],floor:.04,step:.022,sRamp:0,top:{kind:$t.LEAF,ramp:0,chance:.3,size:.028,flat:.7},wig:.1},95:{salt:95,trunk:[.42,.5],tw:.09,lean:[0,.08],limbs:[5,6],el:[.6,.95],len:[.42,.55],up0:.07,up1:-.2,sec:[3,4],sl:[.18,.28],sLen:[.15,.8],floor:.06,step:.026,sRamp:1,top:{kind:$t.FLOWER,ramp:1,chance:.5,size:.034,flat:.75},dots:.3}};for(let i in Kh)Ae[i]=(t,e)=>_v(t,e,Kh[i]);function Mv(i,t){let e=new Te,n=Pe(t*3266489917+92),s=2+Math.floor(n()*2),r=i*n.r(.46,.56),a=n()*6.28,o=n.r(.9,1.4),l=[n.r(-.03,.03)*i,r,n.r(-.03,.03)*i];for(let u=0;u<s;u++){let f=null,d=9,g=i*n.r(.04,.05);for(let v=0;v<=d;v++){let m=v/d,p=a+u/s*6.28+m*o*6.28,x=i*.03*(1-.5*m),_=[Math.cos(p)*x+l[0]*m,m*r,Math.sin(p)*x+l[2]*m];f&&e.bark(f,_,g*(1-.35*(m-1/d)),g*(1-.35*m)),f=_}}hn(e,n,[0,0,0],i*.07,4);let c=(u,f,d)=>{for(let g=f;g<=1.001;g+=d/u.L*n.r(.6,1.4)){let v=Rt(u,g),m=tt(v.p,[n.r(-1,1)*i*.01,-v.w*.5,n.r(-1,1)*i*.01]),p=Math.min(m[1]-i*.06,i*n.r(.1,.2));if(p>i*.04&&e.strand(1,m,p,1),n()<.55){let x=i*n.r(.03,.042);e.clump($t.LEAF,0,tt(v.p,[n.r(-.5,.5)*x,x*n.r(.3,.7),n.r(-.5,.5)*x]),x,.6)}}},h=5+Math.floor(n()*3);for(let u=0;u<h;u++){let f=a+u/h*6.28+n.r(-.3,.3),d=fe(e,n,l,zt(f,n.r(.05,.4)),i*n.r(.32,.44),i*.035,i*.008,{seg:i*.045,wig:.2,up0:.01,up1:-.04});for(let g=0;g<3;g++){let v=Rt(d,.25+.25*g+n()*.15),m=fe(e,n,v.p,zt(Math.atan2(v.d[2],v.d[0])+(g%2?1:-1)*n.r(.5,1.1),n.r(0,.4)),i*n.r(.12,.2),v.w*.7,i*.005,{seg:i*.04,wig:.2,up1:-.04});c(m,.2,i*.024)}c(d,.3,i*.03)}for(let u=0;u<5;u++){let f=i*.04;e.clump($t.LEAF,0,tt(l,[n.r(-1,1)*i*.12,i*n.r(.02,.07),n.r(-1,1)*i*.12]),f,.6)}return e.out()}Ae[92]=Mv;function wv(i,t){let e=i.pp||1;switch(i.prof){case"flame":return Math.pow(1-t,.85)*Math.min(1,.8+t*1.6);case"dome":return Math.pow(Math.max(0,1-Math.pow(t,2.5)),.5);case"tiers":return 1-.55*Math.pow(t,1.4);case"round":return Math.pow(Math.sin(Math.PI*Math.min(1,.2+t*.85)),.6);case"umbrella":return 1-.4*t;default:return Math.pow(1-t,e)}}function nu(i,t,e){let n=new Te,s=Pe(t*2654435761+e.salt),r=i*e.tw,a=i*e.top*s.r(.95,1.03),o=i*e.base*s.r(.9,1.1);hn(n,s,[0,0,0],r,e.flare||4);let l=fe(n,s,[0,0,0],zt(s()*6.28,Math.PI/2-s.r(0,e.lean||.03)),a,r,i*.008,{seg:i*.06,wig:e.trunkWig||.02}),c=(g,v,m)=>{for(let p=v;p<=1.001;p+=i*e.step/g.L*s.r(.8,1.25)){if(s()>(e.padP||1))continue;let x=Rt(g,p),_=i*e.pad*s.r(.8,1.2)*(.75+.25*p)*m,y=tt(x.p,[s.r(-.2,.2)*_,_*(e.lift??.25),s.r(-.2,.2)*_]);n.clump($t.NEEDLE,0,y,_,e.flat*s.r(.9,1.1)),e.stack&&s()<e.stack&&n.clump($t.NEEDLE,0,tt(y,[s.r(-.3,.3)*_,_*e.flat*.55,s.r(-.3,.3)*_]),_*s.r(.65,.85),e.flat*1.15),e.snow&&s()<e.snow&&n.clump($t.FLOWER,2,tt(y,[0,_*e.flat*.55,0]),_*s.r(.7,.95),.32)}},h=(g,v)=>{let m=e.cone;if(!m||v<(m.from||0)||s()>m.chance)return;let p=i*m.size;m.up?n.bark(tt(g,[0,p*.3,0]),tt(g,[0,p*2.6,0]),p*1.1,p*.7,2):n.bark(tt(g,[0,-p*.2,0]),tt(g,[s.r(-.2,.2)*p,-p*2.4,s.r(-.2,.2)*p]),p,p*.6,2)},u=e.whorls[0]+Math.floor(s()*(e.whorls[1]-e.whorls[0]+1)),f=s()*6.28;for(let g=0;g<u;g++){let v=(g+s.r(.25,.75))/u,m=o+(a*.96-o)*v,p=Rt(l,m/a),x=wv(e,v),_=e.per[0]+Math.floor(s()*(e.per[1]-e.per[0]+1));for(let y=0;y<_;y++){let P=f+g*2.4+y/_*6.28+s.r(-.35,.35),S=i*e.reach*x*s.r(.8,1.12);if(S<i*.035){let M=i*e.pad*Math.max(.45,S/(i*.035))*.8;n.clump($t.NEEDLE,0,tt(p.p,[Math.cos(P)*M*.6,M*.2,Math.sin(P)*M*.6]),M,e.flat);continue}let E=e.el0+(e.el1-e.el0)*v+s.r(-.1,.1),A=fe(n,s,p.p,zt(P,E),S,Math.max(i*.005,r*.5*(.35+.65*x)),i*.004,{seg:Math.max(i*.05,S/4),wig:e.wig||.05,up0:0,up1:e.tip}),b=e.side+(s()<.5?1:0);for(let M=0;M<b;M++){let C=.3+.6*(M+s()*.5)/Math.max(1,b),I=Rt(A,C),k=fe(n,s,I.p,zt(Math.atan2(I.d[2],I.d[0])+(M%2?1:-1)*s.r(.6,1.1),Math.asin(Math.max(-1,Math.min(1,I.d[1])))+s.r(-.1,.12)),S*e.sideL*(1.15-.5*C),I.w*.6,i*.003,{seg:i*.05,wig:.05,up1:e.tip});c(k,.2,.85)}c(A,e.padFrom,1),h(Rt(A,s.r(.6,1)).p,v)}}let d=Rt(l,1);if(e.cap){let g=tt(d.p,[0,i*.015,0]);n.clump($t.NEEDLE,0,g,i*e.cap,e.flat),n.clump($t.NEEDLE,0,tt(g,[i*.04,i*.02,-i*.03]),i*e.cap*.7,e.flat)}if(e.nod){let g=fe(n,s,d.p,zt(s()*6.28,.9),i*.09,i*.006,i*.003,{seg:i*.02,up1:-.5});c(g,0,.7)}return c({pts:[Rt(l,Math.max(.5,(a-i*.12)/a)).p,d.p],dirs:[[0,1,0],[0,1,0]],ws:[i*.01,i*.005],L:i*.12},0,.75),n.out()}var $h={47:{salt:47,top:.98,base:.05,tw:.06,whorls:[14,18],per:[4,6],reach:.35,prof:"cone",pp:1,el0:-.25,el1:.25,tip:.1,pad:.039,flat:.55,step:.034,padFrom:.15,side:2,sideL:.35,cone:{chance:.18,size:.008,from:.4}},10:{salt:10,top:.98,base:.04,tw:.065,whorls:[13,16],per:[4,6],reach:.33,prof:"cone",pp:1.1,el0:-.08,el1:.15,tip:.02,pad:.046,flat:.52,step:.034,padFrom:.1,side:3,sideL:.3,snow:.6},48:{salt:48,top:.95,base:.05,tw:.065,whorls:[11,14],per:[4,6],reach:.42,prof:"cone",pp:.9,el0:-.35,el1:.05,tip:-.12,pad:.036,flat:.45,step:.028,padFrom:.15,side:3,sideL:.42,nod:!0,cone:{chance:.12,size:.006}},51:{salt:51,top:.96,base:.2,tw:.09,whorls:[8,10],per:[4,6],reach:.44,prof:"cone",pp:.65,el0:0,el1:.45,tip:.18,pad:.056,flat:.6,step:.045,padFrom:.35,side:3,sideL:.4,cone:{chance:.3,size:.014,up:!0,from:.6}},52:{salt:52,top:.97,base:.08,tw:.06,whorls:[10,12],per:[4,5],reach:.37,prof:"cone",pp:.95,el0:-.05,el1:.25,tip:-.08,pad:.041,flat:.72,step:.034,padFrom:.1,padP:1,side:3,sideL:.35,lift:0,cone:{chance:.15,size:.006,up:!0}},5:{salt:5,top:.98,base:.02,tw:.07,whorls:[15,18],per:[6,7],reach:.23,prof:"flame",el0:.75,el1:1.1,tip:.15,pad:.07,flat:1.15,step:.042,padFrom:.1,side:1,sideL:.4,lift:0},89:{salt:89,top:.86,base:.18,tw:.11,whorls:[4,5],per:[5,6],reach:.56,prof:"tiers",el0:-.04,el1:.12,tip:.03,pad:.066,flat:.42,step:.05,padFrom:.15,side:4,sideL:.5,lift:.12,stack:.5,cone:{chance:.2,size:.011,up:!0,from:.3}},90:{salt:90,top:.98,base:.35,tw:.14,flare:6,whorls:[12,15],per:[4,6],reach:.22,prof:"cone",pp:.7,el0:-.3,el1:.2,tip:.15,pad:.04,flat:.7,step:.035,padFrom:.2,side:2,sideL:.35},87:{salt:87,top:.97,base:.34,tw:.075,whorls:[8,10],per:[5,6],reach:.4,prof:"dome",el0:-.15,el1:.25,tip:.45,pad:.026,flat:1,step:.019,padFrom:.04,side:0,sideL:.4,lift:0},1:{salt:1,top:.95,base:.4,tw:.09,whorls:[6,8],per:[3,5],reach:.36,prof:"round",el0:-.05,el1:.55,tip:.22,wig:.12,pad:.06,flat:.5,step:.042,padFrom:.4,side:2,sideL:.5,cone:{chance:.2,size:.008}},88:{salt:88,top:.84,base:.58,tw:.11,whorls:[4,5],per:[4,5],reach:.48,prof:"umbrella",el0:.35,el1:.6,tip:-.2,wig:.08,pad:.074,flat:.42,step:.038,padFrom:.4,side:4,sideL:.5,lift:.1,stack:.2,cap:.1}};for(let i in $h)Ae[i]=(t,e)=>nu(t,e,$h[i]);function bv(i,t){let e=new Te,n=Pe(t*1597334677+93),s=i*.09,r=n()*6.28;hn(e,n,[0,0,0],s,5);let a=Ze(e,n,[0,0,0],zt(r,Math.PI/2-n.r(.25,.5)),i*n.r(.75,.85),s,i*.015,{seg:i*.11,kink:.35,keep:.45,up:.06}),o=(c,h)=>{let u=5+Math.floor(n()*3);for(let f=0;f<u;f++){let d=f/u*6.28+n.r(-.3,.3),g=h*n.r(.25,.7);e.clump($t.NEEDLE,0,tt(c,[Math.cos(d)*g,n.r(-.2,.25)*h*.4,Math.sin(d)*g]),h*n.r(.45,.58),.56)}e.clump($t.NEEDLE,0,tt(c,[0,h*.18,0]),h*.55,.6)},l=5+Math.floor(n()*3);for(let c=0;c<l;c++){let h=.3+.65*(c+n()*.5)/l,u=Rt(a,h),f=r+(c%2?1:-1)*n.r(.9,2.4)+n.r(-.3,.3),d=i*n.r(.25,.42)*(1.2-.5*h),g=Ze(e,n,u.p,zt(f,n.r(-.25,.3)),d,u.w*.6,i*.008,{seg:i*.07,kink:.45,keep:.4,up:.03}),v=Rt(g,1);if(o(tt(v.p,[0,i*.03,0]),i*n.r(.15,.2)),n()<.8){let m=Rt(g,.55);o(tt(m.p,[0,i*.03,0]),i*n.r(.09,.12))}}return o(tt(Rt(a,1).p,[0,i*.04,0]),i*n.r(.16,.2)),e.out()}function Sv(i,t){let e=new Te,n=Pe(t*3266489917+91),s=i*.12,r=n()*6.28;hn(e,n,[0,0,0],s,6);let a=Ze(e,n,[0,0,0],zt(r,Math.PI/2-n.r(.15,.4)),i*n.r(.38,.48),s,s*.6,{seg:i*.08,kink:.45,keep:.4}),o=(c,h)=>{for(let u=h;u<=1.001;u+=i*.026/c.L){let f=Rt(c,u);e.clump($t.NEEDLE,0,tt(f.p,[n.r(-.01,.01)*i,i*.012,n.r(-.01,.01)*i]),i*n.r(.046,.058)*(.8+.25*u),.85)}},l=4+Math.floor(n()*2);for(let c=0;c<l;c++){let h=Rt(a,c===0?1:n.r(.5,.95)),u=r+(c-1)*n.r(1.1,1.7),f=c>1&&n()<.25,d=Ze(e,n,h.p,zt(u,n.r(.2,.9)),i*n.r(.35,.5),h.w*.6,i*.012,{seg:i*.07,kink:.6,keep:.35,up:.05});if(!f){for(let g=0;g<3+Math.floor(n()*2);g++){let v=Rt(d,.3+.6*n()),m=Ze(e,n,v.p,zt(Math.atan2(v.d[2],v.d[0])+(g%2?1:-1)*n.r(.5,1.2),n.r(.2,.9)),i*n.r(.15,.25),v.w*.7,i*.008,{seg:i*.05,kink:.5,keep:.35,up:.1});if(o(m,.15),n()<.4){let p=Rt(m,n.r(.5,1));e.bark(tt(p.p,[0,i*.01,0]),tt(p.p,[0,i*.035,0]),i*.012,i*.008,2)}}o(d,.3)}}for(let c=0;c<.999;c+=.12){let h=Rt(a,c),u=Rt(a,Math.min(1,c+.12)),[f]=Pn(h.d);e.bark(tt(h.p,se(f,h.w*.42)),tt(u.p,se(f,u.w*.42)),h.w*.3,u.w*.3,2)}return e.out()}Ae[93]=bv;Ae[91]=Sv;var be=i=>({tw:.035,lean:.05,stems:[4,7],stemLean:[.35,.8],leader:.32,nA:100,shell:.45,wig:.15,stiff:.4,trop:.04,D:.085,di:.38,dk:.1,leafN:5,leafP:.9,flat:[.75,.9],rise:[-.1,.3],flare:3,...i,clu:(i.clu||.07)*1.15}),Zh={11:be({salt:11,env:{type:"ell",cy:.46,rx:.62,ryT:.48,ryB:.44},stems:[3,5],leader:.2,nA:140,shell:.25,clu:.074,leafN:7,leafP:1,flat:[.85,1],rise:[-.2,.2]}),12:be({salt:12,env:{type:"ell",cy:.48,rx:.62,ryT:.5,ryB:.45},stems:[5,8],clu:.08,fl:{kind:"clump",ramps:[1,1,2],n:1,chance:.5,dy:[.2,.55],size:.085,flat:.85}}),13:be({salt:13,env:{type:"ell",cy:.3,rx:.62,ryT:.3,ryB:.28},leader:.3,stems:[6,9],stemLean:[.4,.8],leafKind:$t.NEEDLE,clu:.07,flat:[.7,.85],fl:{kind:"spike",ramp:1,n:1,chance:.95,len:[.35,.55]}}),15:be({salt:15,env:{type:"ell",cy:.4,rx:.75,ryT:.45,ryB:.4},stems:[6,9],stemLean:[.6,1.1],leader:.35,clu:.08,fl:{kind:"umbel",ramp:1,n:2,chance:.4,dy:[-.1,.3],size:.03,bud:.25}}),16:be({salt:16,env:{type:"ell",cy:.45,rx:.7,ryT:.45,ryB:.4},stems:[5,8],stemLean:[.4,.8],clu:.07,fl:{kind:"umbel",ramp:1,n:2,chance:.8,dy:[.1,.5],size:.035,bud:.1,mass:.6}}),61:be({salt:61,env:{type:"ell",cy:.55,rx:.5,ryT:.45,ryB:.45},stems:[3,5],stemLean:[.15,.4],leader:.6,clu:.075,fl:{kind:"dot",ramp:1,n:2,chance:.45,dy:[0,.4],size:.065}}),62:be({salt:62,env:{type:"ell",cy:.5,rx:.68,ryT:.5,ryB:.45},trop:-.06,wig:.2,leafP:.35,fl:{kind:"umbel",ramp:1,n:3,chance:.85,dy:[-.1,.4],size:.026,bud:.2,mass:1}}),63:be({salt:63,env:{type:"ell",cy:.46,rx:.56,ryT:.44,ryB:.42},stems:[3,5],stemLean:[.25,.6],leader:.35,clu:.085,leafN:6,leafP:1,leafRamps:[0,1,2,2]}),64:be({salt:64,env:{type:"ell",cy:.55,rx:.5,ryT:.45,ryB:.5},stems:[5,8],stemLean:[.15,.4],leader:.6,trop:.1,stiff:.55,clu:.065,fl:{kind:"umbel",ramp:1,n:1,chance:.6,dy:[.2,.6],size:.026,bud:.2,mass:.6}}),65:be({salt:65,env:{type:"ell",cy:.5,rx:.6,ryT:.5,ryB:.45},wig:.22,trop:-.03,clu:.065,fl:{kind:"dot",ramp:1,n:3,chance:.8,dy:[-.2,.5],size:.034}}),67:be({salt:67,env:{type:"cone",y0:.03,y1:1,r0:.56,p:.6},stems:[1,2],stemLean:[.05,.15],leader:.85,nA:140,clu:.076,shell:.45,leafN:6,leafP:1,fl:{kind:"umbel",ramp:1,n:2,chance:.4,dy:[-.1,.3],size:.017,bud:.2}}),68:be({salt:68,env:{type:"ell",cy:.5,rx:.5,ryT:.48,ryB:.46},stems:[5,8],stemLean:[.1,.35],leader:.5,nA:130,clu:.07,leafN:5,leafP:1,shell:.45}),69:be({salt:69,env:{type:"ell",cy:.62,rx:.36,ryT:.38,ryB:.4},stems:[6,10],stemLean:[.05,.25],leader:.85,stiff:.8,trop:.2,clu:.07,flat:[.5,.65],fl:{kind:"hang",ramp:1,n:1,chance:.25,size:.016}}),72:be({salt:72,env:{type:"ell",cy:.5,rx:.68,ryT:.5,ryB:.45},stems:[7,10],stemLean:[.3,.7],leader:.6,nA:150,trop:-.12,wig:.1,leafP:.15,fl:{kind:"dot",ramp:1,n:4,chance:.95,dy:[-.3,.3],size:.03}}),73:be({salt:73,env:{type:"ell",cy:.5,rx:.55,ryT:.5,ryB:.45},trop:-.05,clu:.065,fl:{kind:"dot",ramp:1,n:2,chance:.5,dy:[0,.5],size:.058}}),74:be({salt:74,env:{type:"ell",cy:.55,rx:.45,ryT:.45,ryB:.5},stems:[2,4],stemLean:[.1,.3],leader:.7,nA:130,clu:.065,shell:.65,fl:{kind:"dot",ramp:1,n:2,chance:.5,dy:[.2,.6],size:.065}}),75:be({salt:75,env:{type:"ell",cy:.5,rx:.6,ryT:.45,ryB:.45},stems:[4,6],clu:.075,fl:{kind:"clump",ramp:1,n:2,chance:.45,dy:[.1,.5],size:.075,flat:.75}}),77:be({salt:77,env:{type:"ell",cy:.55,rx:.5,ryT:.45,ryB:.45},stems:[5,8],stemLean:[.15,.4],leader:.6,clu:.06,fl:{kind:"umbel",ramp:1,n:2,chance:.45,dy:[-.2,.2],size:.017,bud:.3}}),78:be({salt:78,env:{type:"ell",cy:.35,rx:.8,ryT:.4,ryB:.35},stems:[7,10],stemLean:[.8,1.2],leader:.25,leafKind:$t.NEEDLE,clu:.08,flat:[.6,.75],fl:{kind:"dot",ramp:1,n:2,chance:.3,dy:[0,.4],size:.03}}),79:be({salt:79,env:{type:"ell",cy:.45,rx:.7,ryT:.45,ryB:.4},stems:[5,8],stemLean:[.5,.9],wig:.22,clu:.055,leafP:.8}),80:be({salt:80,env:{type:"ell",cy:.35,rx:.85,ryT:.4,ryB:.35},stems:[6,9],stemLean:[.9,1.25],leader:.2,clu:.075,flat:[.6,.75]}),82:be({salt:82,env:{type:"ell",cy:.4,rx:.65,ryT:.4,ryB:.38},leafKind:$t.NEEDLE,clu:.07,fl:{kind:"spike",ramp:1,n:1,chance:.85,len:[.2,.32]}}),83:be({salt:83,env:{type:"ell",cy:.35,rx:.7,ryT:.4,ryB:.35},stems:[6,9],stemLean:[.5,1],leader:.3,clu:.085,flat:[.5,.65],fl:{kind:"dot",ramp:1,n:1,chance:.3,dy:[.4,.8],size:.05}}),84:be({salt:84,env:{type:"ell",cy:.5,rx:.62,ryT:.5,ryB:.45},stems:[5,8],stemLean:[.4,.8],leader:.6,trop:-.12,clu:.06,fl:{kind:"dot",ramp:1,n:2,chance:.6,dy:[0,.5],size:.046}}),85:be({salt:85,env:{type:"ell",cy:.45,rx:.65,ryT:.45,ryB:.4},clu:.07,shell:.65,fl:{kind:"umbel",ramp:1,n:2,chance:.7,dy:[.1,.5],size:.032,bud:.15,mass:.6}})},oa=!0;if(oa)for(let i in Zh)Ae[i]=(t,e)=>Js(t,e,Zh[i]);oa&&(Ae[76]=(i,t)=>nu(i,t,{salt:76,top:.97,base:.03,tw:.045,whorls:[9,11],per:[5,6],reach:.38,prof:"cone",pp:.8,el0:.45,el1:.95,tip:.1,pad:.072,flat:.95,step:.05,padFrom:0,side:1,sideL:.4,lift:0}));function Ev(i,t){let e=new Te,n=Pe(t*2246822519+81),s=7+Math.floor(n()*3),r=n()*6.28;for(let a=0;a<7;a++){let o=a/7*6.28+n(),l=i*n.r(.08,.3);e.clump($t.NEEDLE,0,[Math.cos(o)*l,i*(.2-l/i*.3),Math.sin(o)*l],i*n.r(.13,.16),.7)}for(let a=0;a<s;a++){let o=r+a/s*6.28+n.r(-.3,.3),l=fe(e,n,[0,i*.02,0],zt(o,n.r(.1,.35)),i*n.r(.55,.8),i*.045,i*.01,{seg:i*.08,wig:.15,up0:-.02,up1:.3,minY:i*.03});for(let c=0;c<2;c++){let h=Rt(l,.45+.3*c+n()*.1),u=fe(e,n,h.p,zt(o+(c?1:-1)*n.r(.5,1),n.r(.2,.6)),i*n.r(.25,.4),h.w*.7,i*.008,{seg:i*.07,wig:.12,up1:.12});for(let f=.3;f<=1.001;f+=.18){let d=Rt(u,f);e.clump($t.NEEDLE,0,tt(d.p,[0,i*.03,0]),i*n.r(.1,.125),.62)}}for(let c=.3;c<=1.001;c+=.12){let h=Rt(l,c);e.clump($t.NEEDLE,0,tt(h.p,[0,i*.035,0]),i*n.r(.09,.12),.65)}}return e.out()}oa&&(Ae[81]=Ev);var Gl={37:{env:{type:"ell",cy:.56,rx:.17,ryT:.44,ryB:.42},tw:.075,lean:.02,leader:.97,nA:440,shell:.4,wig:.06,stiff:.6,trop:.25,D:.035,di:.2,dk:.05,clu:.043,leafN:5,leafP:1,flat:[1,1.25],salt:37},3:{env:{type:"ell",cy:.6,rx:.33,ryT:.38,ryB:.36},tw:.055,lean:.06,stems:[1,3],stemLean:[.06,.2],leader:.86,nA:360,shell:.4,wig:.14,stiff:.45,trop:-.06,clu:.043,leafN:5,leafP:.97,flat:[.8,1],twigW:.007,salt:3},53:{env:{type:"ell",cy:.66,rx:.27,ryT:.32,ryB:.33},tw:.058,lean:.03,leader:.94,nA:300,shell:.4,wig:.1,stiff:.5,trop:.06,clu:.046,leafN:5,leafP:.97,flat:[.8,1],twigW:.005,salt:53},49:{env:{type:"cone",y0:.18,y1:1,r0:.4,p:.38},tw:.065,lean:.02,leader:.93,nA:340,shell:.4,wig:.1,stiff:.55,trop:.02,clu:.048,leafN:5,leafP:.97,flat:[.7,.85],salt:49,fl:{kind:"hang",ramp:2,n:1,chance:.18,size:.007}},50:{env:{type:"ell",cy:.62,rx:.3,ryT:.37,ryB:.36},tw:.075,lean:.03,leader:.9,nA:320,shell:.45,wig:.08,stiff:.55,trop:.12,clu:.05,leafN:5,leafP:.97,flat:[.85,1.05],salt:50}};Gl[29]={env:{type:"ell",cy:.64,rx:.44,ryT:.32,ryB:.3},tw:.09,lean:.06,nA:280,shell:.5,wig:.12,stiff:.45,trop:.02,clu:.052,leafN:4,leafP:.65,flat:[.65,.8],salt:29,fl:{kind:"strand",ramp:1,n:3,chance:.9,len:[.15,.3],taper:.7,pod:.12}};for(let i in Gl)Ae[i]=(t,e)=>Js(t,e,{rise:[-.1,.35],...Gl[i]});for(let i in Yh){let t=bs[i],e=Yh[i],n={...t,...e,rise:[-.1,.4],flat:e.flat||t.flat,fl:e.fl!==void 0?e.fl:t.fl?{...t.fl,n:t.fl.order>=3?1:3}:null};Ae[i]=(s,r)=>Js(s,r,n)}var iu=(i,t)=>{let e=new Float32Array(i.length+t.length);return e.set(i),e.set(t,i.length),e};function su(i,t,e,n,s,r,a=4,o=3){let l=t;for(let c=1;c<=a;c++){let h=c/a,u=[t[0]+(e[0]-t[0])*h,t[1]+(e[1]-t[1])*h+n*4*h*(1-h),t[2]+(e[2]-t[2])*h];i.bark(l,u,s+(r-s)*(h-1/a),s+(r-s)*h,o),l=u}}var Jh={8:{env:{type:"ell",cy:.62,rx:.56,ryT:.3,ryB:.28},tw:.08,lean:.1,nA:320,shell:.5,wig:.13,stiff:.45,trop:.02,clu:.05,leafP:.5,flat:[.6,.8],salt:8,fl:{kind:"clump",ramp:1,n:2,chance:.85,dy:[.1,.5],size:.05,flat:.75}},21:{env:{type:"ell",cy:.58,rx:.5,ryT:.38,ryB:.32},tw:.1,lean:.04,nA:360,shell:.5,wig:.1,stiff:.5,trop:.03,clu:.062,leafP:.97,flat:[.75,.95],salt:21},22:{env:{type:"ell",cy:.66,rx:.78,ryT:.24,ryB:.2},tw:.11,lean:.04,trunkK:.7,nA:400,shell:.45,wig:.12,stiff:.4,trop:0,clu:.058,leafP:.95,flat:[.55,.7],salt:22,fl:{kind:"dot",ramp:1,n:2,chance:.35,dy:[.2,.6],size:.03}},23:{env:{type:"ell",cy:.52,rx:.55,ryT:.42,ryB:.36},tw:.09,lean:.04,nA:360,shell:.5,wig:.1,stiff:.5,trop:.03,clu:.062,leafP:.97,flat:[.8,1],salt:23,fl:{kind:"panicle",ramp:1,n:1,chance:.28,dy:[.2,.5],size:.018}},27:{env:{type:"ell",cy:.64,rx:.74,ryT:.2,ryB:.18},tw:.1,lean:.05,trunkK:.8,nA:380,shell:.45,wig:.12,stiff:.4,trop:0,clu:.055,leafP:.6,flat:[.5,.65],salt:27,fl:{kind:"clump",ramp:1,n:2,chance:.9,dy:[.15,.55],size:.05,flat:.6}},28:{env:{type:"ell",cy:.66,rx:.42,ryT:.32,ryB:.32},tw:.085,lean:.02,leader:.95,flare:6,nA:320,shell:.5,wig:.08,stiff:.6,trop:-.06,bands:[.14,.55],clu:.048,leafP:.45,flat:[.6,.75],salt:28,fl:{kind:"clump",ramp:1,n:2,chance:.75,dy:[.2,.6],size:.03,flat:1.1}},31:{env:{type:"ell",cy:.58,rx:.52,ryT:.36,ryB:.3},tw:.075,lean:.06,nA:320,shell:.5,wig:.12,stiff:.4,trop:-.04,clu:.055,leafP:.8,flat:[.7,.9],salt:31,fl:{kind:"umbel",ramp:1,n:2,chance:.42,dy:[0,.4],size:.024,bud:.2,mass:.7}},32:{env:{type:"ell",cy:.66,rx:.42,ryT:.3,ryB:.28},tw:.07,lean:.05,nA:300,shell:.5,wig:.12,stiff:.5,trop:.05,clu:.045,leafP:.3,flat:[.6,.8],salt:32,fl:{kind:"clump",ramp:1,n:2,chance:.92,dy:[.1,.5],size:.05,flat:.85}},33:{env:{type:"ell",cy:.74,rx:.3,ryT:.24,ryB:.3},tw:.075,lean:.03,leader:.97,barkPal:7,nA:320,shell:.45,wig:.1,stiff:.5,trop:-.02,clu:.05,leafN:5,leafP:.95,flat:[.7,.9],salt:33},20:{env:{type:"ell",cy:.6,rx:.8,ryT:.32,ryB:.26},tw:.13,lean:.03,trunkK:.85,flare:6,nA:420,shell:.45,wig:.1,stiff:.45,trop:0,clu:.065,leafP:.97,flat:[.7,.85],salt:20,roots:"hang"},94:{env:{type:"ell",cy:.6,rx:.5,ryT:.36,ryB:.3},tw:.08,lean:.03,trunkK:.85,nA:320,shell:.5,wig:.12,stiff:.45,trop:.02,clu:.06,leafP:.97,flat:[.75,.9],salt:94,roots:"stilt"}};for(let i in Jh){let t={rise:[-.1,.35],...Jh[i]};Ae[i]=(e,n)=>{let s=Js(e,n,t);if(!t.roots)return s;let r=new Te,a=Pe(n*2246822519+t.salt*7);if(t.roots==="stilt")for(let o=0;o<10;o++){let l=o*.628+a.r(-.2,.2),c=a.r(.1,.28)*e,h=a.r(.24,.4)*e;su(r,[Math.cos(l)*e*.02,c,Math.sin(l)*e*.02],[Math.cos(l)*h,0,Math.sin(l)*h],e*.07,e*.026,e*.018)}else{let o=[];for(let l=0;l<s.length;l+=10)s[l]===0&&s[l+6]>e*.4&&s[l+6]<e*.62&&Math.hypot(s[l+5],s[l+7])>e*.18&&o.push(l);for(let l=0;l<22&&o.length;l++){let c=o.splice(Math.floor(a()*o.length),1)[0],h=[s[c+5],s[c+6],s[c+7]],u=l<5;r.bark(h,[h[0],u?0:h[1]*a.r(.3,.75),h[2]],u?e*.018:e*.004,u?e*.028:e*.003)}}return iu(s,r.out())}}function Tv(i,t){let e=new Te,n=Pe(t*3266489917+24),s=n.r(-.03,.03)*i,r=[[0,.4],[.1,.47],[.22,.5],[.34,.46],[.46,.38],[.56,.3],[.62,.25]];for(let l=0;l+1<r.length;l++)e.bark([s*r[l][0],r[l][0]*i,0],[s*r[l+1][0],r[l+1][0]*i,0],r[l][1]*i,r[l+1][1]*i,8);let a=[s*.62,.6*i,0],o=7+Math.floor(n()*3);for(let l=0;l<o;l++){let c=l/o*6.28+n.r(-.3,.3),h=tt(a,[Math.cos(c)*.07*i,n.r(-.02,.03)*i,Math.sin(c)*.07*i]),u=Ze(e,n,h,zt(c,n.r(.3,.8)),i*n.r(.2,.28),i*.06,i*.02,{seg:i*.07,kink:.4,keep:.4,up:.04});for(let d=0;d<3;d++){let g=Rt(u,.45+.27*d),v=Ze(e,n,g.p,zt(c+n.r(-.9,.9),n.r(.3,.9)),i*n.r(.1,.16),g.w*.6,i*.008,{seg:i*.05,kink:.5,keep:.4});for(let m=.34;m<=1.001;m+=.33){let p=Rt(v,m);e.clump($t.LEAF,0,tt(p.p,[0,i*.025,0]),i*n.r(.06,.075),.7)}if(n()<.3){let m=Rt(v,.8),p=tt(m.p,[0,-i*.07,0]);e.bark(m.p,p,i*.004,i*.004),e.dot(1,p,i*.025)}}let f=Rt(u,1);e.clump($t.LEAF,0,tt(f.p,[0,i*.03,0]),i*.07,.7)}return e.out()}function Av(i,t){let e=new Te,n=Pe(t*2654435761+86),s=fe(e,n,[0,0,0],zt(n()*6.28,Math.PI/2-n.r(0,.05)),i*.38,i*.1,i*.075,{seg:i*.1,wig:.03});hn(e,n,[0,0,0],i*.1,5);let r=[],a=(c,h,u,f,d)=>{let g=fe(e,n,c,h,u,f,f*.78,{seg:u/2,wig:.04}),v=Rt(g,1);if(d===0){r.push(v.p);return}let m=n()<.3?3:2,p=Math.atan2(h[2],h[0])+n()*6.28;for(let x=0;x<m;x++){let _=p+x/m*6.28,y=Math.asin(Math.max(-1,Math.min(1,h[1])))-n.r(.15,.35);a(v.p,Ce(tt(se(zt(_,y),.8),se(h,.45))),u*.85,f*.72,d-1)}},o=Rt(s,1),l=3+Math.floor(n()*2);for(let c=0;c<l;c++)a(o.p,zt(c/l*6.28+n.r(-.3,.3),n.r(.75,.95)),i*.17,i*.05,3);for(let c of r)e.clump($t.NEEDLE,0,tt(c,[0,i*.035,0]),i*n.r(.075,.09),.5),e.clump($t.NEEDLE,0,tt(c,[n.r(-1,1)*i*.04,i*.06,n.r(-1,1)*i*.04]),i*n.r(.05,.065),.55);return e.out()}function Rv(i,t){let e=new Te,n=Pe(t*1597334677+30),s=fe(e,n,[0,0,0],zt(n()*6.28,Math.PI/2-n.r(.03,.12)),i*.32,i*.075,i*.06,{seg:i*.08,wig:.05}),r=(l,c,h,u,f)=>{let d=fe(e,n,l,c,h,u,u*.85,{seg:h/3,wig:.06,up0:.06,up1:.12}),g=Rt(d,1);if(f===0){let m=6+Math.floor(n()*3);for(let p=0;p<m;p++)e.paddle(0,g.p,p/m*6.28+n.r(-.3,.3),n.r(.3,.85),i*n.r(.18,.23),i*.075,0);if(n()<.85)for(let p=0;p<7;p++)e.dot(1,tt(g.p,[n.r(-1,1)*i*.045,i*n.r(.06,.11),n.r(-1,1)*i*.045]),i*n.r(.024,.03));return}let v=n()*6.28;for(let m=0;m<2;m++)r(g.p,Ce(tt(zt(v+m*3.14+n.r(-.4,.4),n.r(.35,.7)),se(c,.3))),h*.8,u*.8,f-1)},a=Rt(s,1),o=3;for(let l=0;l<o;l++)r(a.p,zt(l/o*6.28+n.r(-.3,.3),n.r(.45,.8)),i*.17,i*.05,2+(n()<.4?1:0));return e.out()}function Cv(i,t,e){let n=new Te,s=Pe(t*2654435761+e.salt),r=e.stems?e.stems[0]+Math.floor(s()*(e.stems[1]-e.stems[0]+1)):1;for(let a=0;a<r;a++){let o=r>1?[s.r(-1,1)*e.spread*i,0,s.r(-1,1)*e.spread*i]:[0,0,0],l=r>1?Math.atan2(o[2],o[0])+s.r(-.5,.5):s()*6.28,c=e.h*i*(a?s.r(.55,.95):1)*s.r(.92,1.06),h=fe(n,s,o,zt(l,Math.PI/2-s.r(e.lean[0],e.lean[1])),c,e.tw*i,e.tw*i*(e.taper||.8),{seg:i*.07,wig:e.wig||.02,up0:e.curve||0,up1:e.curve||0,ramp:e.ring===!1?3:5}),u=Rt(h,1).p,f=e.fronds[0]+Math.floor(s()*(e.fronds[1]-e.fronds[0]+1)),d=a?.8:1;for(let g=0;g<f;g++){let v=g/f,m=e.el0-(e.el0-e.el1)*v+s.r(-.12,.12),p=e.len*i*d*s.r(.85,1.05)*(.8+.25*v);e.paddle!=null?n.paddle(0,u,g*2.39996+s.r(-.2,.2),m,p,e.lw*i*d,e.paddle):n.frond(0,u,g*2.39996+s.r(-.2,.2),m,p,e.lw*i*d)}for(let g=0;g<(e.dry||0);g++)n.frond(2,tt(u,[0,-i*.02,0]),s()*6.28,s.r(-1.35,-1),e.len*i*.6,e.lw*i*.6);if(e.nuts&&!a)for(let g=0;g<e.nuts;g++){let v=s()*6.28;n.dot(2,tt(u,[Math.cos(v)*i*.03,-i*s.r(.02,.05),Math.sin(v)*i*.03]),i*.024)}if(e.cone&&!a&&n.bark(tt(u,[0,-i*.01,0]),tt(u,[0,i*e.cone,0]),i*e.cone*.7,i*e.cone*.35,2),e.curl&&!a)for(let g=0;g<e.curl;g++){let v=s()*6.28;n.dot(2,tt(u,[Math.cos(v)*i*.02,i*.04,Math.sin(v)*i*.02]),i*.018)}}return n.out()}var jh={17:{salt:17,h:.78,tw:.045,taper:.75,lean:[.15,.3],curve:.05,fronds:[18,22],el0:.8,el1:-.4,len:.55,lw:.16,dry:2,nuts:6},56:{salt:56,stems:[6,9],spread:.1,h:.62,tw:.022,taper:.8,lean:[.08,.35],curve:.03,fronds:[6,8],el0:1.05,el1:.15,len:.42,lw:.09},26:{salt:26,h:.5,tw:.065,taper:.85,lean:[0,.1],ring:!1,fronds:[16,20],el0:.75,el1:-.25,len:.56,lw:.11,dry:4,curl:3},60:{salt:60,h:.16,tw:.11,taper:.9,lean:[0,.08],fronds:[20,24],el0:.85,el1:.05,len:.7,lw:.085,cone:.07},18:{salt:18,stems:[2,3],spread:.08,h:.5,tw:.075,taper:.75,lean:[0,.12],ring:!1,fronds:[8,10],el0:1.3,el1:0,len:.62,lw:.24,paddle:1}};for(let i in jh)Ae[i]=(t,e)=>Cv(t,e,jh[i]);var Pv=Ae[18];Ae[18]=(i,t)=>{let e=new Te,n=Pe(t*7+18),s=[i*.06,i*.48,0];e.bark(s,tt(s,[i*.05,-i*.12,0]),i*.012,i*.01);for(let r=0;r<8;r++)e.dot(2,tt(s,[i*(.02+.006*r)+n.r(-.01,.01)*i,-i*.015*r,n.r(-1,1)*i*.025]),i*.022);return e.dot(1,tt(s,[i*.06,-i*.15,0]),i*.03),iu(Pv(i,t),e.out())};function Iv(i,t){let e=new Te,n=Pe(t*1597334677+25),s=n()*6.28,r=fe(e,n,[0,0,0],zt(s,Math.PI/2-n.r(0,.05)),i*.42,i*.06,i*.05,{seg:i*.08,wig:.02,ramp:5}),a=Rt(r,1).p,o=18+Math.floor(n()*4);for(let l=0;l<o;l++){let c=l%2?0:Math.PI,h=(l>>1)/(o>>1),u=1.5-h*1.15+n.r(-.05,.05),f=tt(a,[Math.cos(s+c)*i*.01*h,-i*.02*h,Math.sin(s+c)*i*.01*h]),d=zt(s+c+n.r(-.08,.08),u),g=tt(f,se(d,i*.16));e.bark(f,g,i*.014,i*.01),e.paddle(0,g,s+c+n.r(-.08,.08),u-.15,i*n.r(.32,.4),i*.16,1)}return e.out()}function ru(i,t,e){let n=new Te,s=Pe(t*2246822519+e.salt),r=e.culms[0]+Math.floor(s()*(e.culms[1]-e.culms[0]+1));for(let a=0;a<r;a++){let o=s()*6.28,l=Math.sqrt(s())*e.spread*i,c=[Math.cos(o)*l,0,Math.sin(o)*l],h=i*s.r(e.h[0],e.h[1]),u=fe(n,s,c,zt(o+s.r(-.4,.4),Math.PI/2-s.r(.04,e.lean)-l/i*.6),h,i*e.w,i*e.w*.6,{seg:i*.08,wig:.015,up0:0,up1:-.06,ramp:9});for(let f=e.from+s()*.06;f<=1.001;f+=e.step*s.r(.8,1.2)){let d=Rt(u,f),g=s()*6.28,v=i*e.clu*s.r(.8,1.15)*(.75+.35*f),m=tt(d.p,[Math.cos(g)*v*.9,0,Math.sin(g)*v*.9]);n.clump($t.LEAF,0,tt(m,[0,-v*.1,0]),v*.7,e.flat);for(let p=0;p<e.sprays;p++){let x=g+s.r(-1.2,1.2);n.strand(0,tt(d.p,[Math.cos(x)*v*s.r(.6,1.4),v*.2,Math.sin(x)*v*s.r(.6,1.4)]),i*s.r(.08,.14),.6)}}}return n.out()}Ae[19]=(i,t)=>ru(i,t,{salt:19,culms:[13,17],spread:.12,h:[.75,1],lean:.2,w:.022,from:.38,step:.075,clu:.05,flat:.55,sprays:3});Ae[71]=(i,t)=>ru(i,t,{salt:71,culms:[16,22],spread:.28,h:[.55,1],lean:.35,w:.02,from:.3,step:.1,clu:.075,flat:.6,sprays:3});Ae[25]=Iv;Ae[24]=Tv;Ae[86]=Av;Ae[30]=Rv;function Lv(i,t,e){let n=new Te,s=Pe(t*374761393+e.salt),r=e.n[0]+Math.floor(s()*(e.n[1]-e.n[0]+1));for(let a=0;a<r;a++){let o=a/r,l=a*2.39996+s.r(-.3,.3),c=s.r(e.reach[0],e.reach[1])*i,h=s.r(e.hgt[0],e.hgt[1])*i*(1-.3*o),u=[Math.cos(l)*c*.25,0,Math.sin(l)*c*.25],f=[Math.cos(l)*c,h,Math.sin(l)*c];e.stalk!==!1&&h>.02*i&&su(n,u,f,h*.1,i*e.sw,i*e.sw*.7,3);let d=e.el[0]+(e.el[1]-e.el[0])*o+s.r(-.12,.12);if(e.lobes)for(let g=0;g<e.lobes;g++)n.paddle(0,f,l+(g-(e.lobes-1)/2)*e.fan,d,i*e.len*s.r(.85,1.1)*(g%2?.85:1),i*e.lw,e.mode);else n.paddle(0,e.stalk===!1?u:f,l,d,i*e.len*s.r(.85,1.1)*(e.grow?.7+.3*(1-o):1),i*e.lw,e.mode)}if(e.fern)for(let a=0;a<e.fern;a++)n.frond(0,[0,i*.03,0],a*2.39996+s.r(-.2,.2),1.15-.95*a/e.fern+s.r(-.1,.1),i*e.len*s.r(.8,1.05),i*e.lw);if(e.plumes)for(let a=0;a<e.plumes;a++)n.spike(1,[s.r(-.1,.1)*i,0,s.r(-.1,.1)*i],i*s.r(.9,1.15));if(e.birds)for(let a=0;a<e.birds;a++){let o=s()*6.28,l=[Math.cos(o)*i*.08,i*s.r(.5,.65),Math.sin(o)*i*.08];n.bark([l[0]*.3,0,l[2]*.3],l,i*.014,i*.012),n.bark(l,tt(l,[Math.cos(o)*i*.09,i*.01,Math.sin(o)*i*.09]),i*.022,i*.008,2);for(let c=0;c<3;c++)n.dot(1,tt(l,[Math.cos(o+.3*c)*i*.03,i*(.03+.012*c),Math.sin(o+.3*c)*i*.03]),i*.028);n.dot(2,tt(l,[Math.cos(o)*i*.05,i*.025,Math.sin(o)*i*.05]),i*.02)}return n.out()}var Qh={14:{salt:14,n:[0,0],reach:[0,0],hgt:[0,0],el:[0,0],fern:22,len:.85,lw:.12},57:{salt:57,n:[15,18],reach:[.12,.42],hgt:[.35,.95],el:[.35,-.05],sw:.016,lobes:8,fan:.78,len:.26,lw:.09,mode:2},58:{salt:58,n:[9,12],reach:[.12,.36],hgt:[.4,.85],el:[.55,-.1],sw:.026,len:.44,lw:.38,mode:3},59:{salt:59,n:[7,9],reach:[.1,.3],hgt:[.45,.85],el:[.8,.3],sw:.026,len:.5,lw:.4,mode:0},66:{salt:66,n:[13,16],reach:[.04,.18],hgt:[.3,.6],el:[1.25,.65],sw:.014,len:.4,lw:.15,mode:1,birds:4},70:{salt:70,n:[11,14],reach:[.12,.42],hgt:[.3,.8],el:[.35,-.05],sw:.018,lobes:7,fan:.42,len:.27,lw:.11,mode:2},97:{salt:97,n:[24,30],reach:[0,.04],hgt:[0,0],el:[1.35,.12],stalk:!1,len:.56,lw:.12,mode:2,grow:!0},98:{salt:98,n:[60,70],reach:[0,.12],hgt:[0,0],el:[1.45,.7],stalk:!1,len:.75,lw:.04,mode:0,plumes:12}};for(let i in Qh)Ae[i]=(t,e)=>Lv(t,e,Qh[i]);var js={0:{leafK:Yt.LOBED},4:{leafK:Yt.PALMATE},34:{leafK:Yt.PALMATE,barkK:Vt.FLAKING},35:{leafK:Yt.DEFAULT},36:{leafK:Yt.HEART},38:{leafK:Yt.PALMATE,barkK:Vt.SMOOTH},39:{leafK:Yt.DEFAULT,barkK:Vt.SMOOTH},9:{leafK:Yt.DEFAULT},40:{leafK:Yt.DEFAULT,barkK:Vt.SMOOTH},43:{leafK:Yt.COMPOUND},44:{leafK:Yt.HEART},54:{leafK:Yt.COMPOUND,barkK:Vt.SMOOTH},55:{leafK:Yt.DEFAULT,barkK:Vt.CHERRY},96:{leafK:Yt.PALMATE,barkK:Vt.SMOOTH},45:{ramp:[[2578979,10473849],[12087432,16775930],[9190488,15769784],[1446416,5918278]],leafK:Yt.BLOSSOM,barkK:Vt.FURROWED},46:{leafK:Yt.BLOSSOM,barkK:Vt.SMOOTH},41:{leafK:Yt.BLOSSOM,barkK:Vt.CHERRY},42:{leafK:Yt.BLOSSOM,barkK:Vt.FLAKING},37:{ramp:[[2575388,10471780],[2575388,10471780],[3813414,9075300],[2894888,15131864]],barkK:Vt.POPLAR},3:{ramp:[[4023331,13360767],[4023331,13360767],[2758674,8014908],[1841688,16184298]],barkK:Vt.BIRCH},53:{ramp:[[8542733,15918211],[8542733,15918211],[3813414,9075300],[2500130,14738130]],barkK:Vt.POPLAR},49:{ramp:[[1652766,7380823],[1652766,7380823],[2365458,6965812],[2959396,7957601]],barkK:Vt.FURROWED},50:{barkK:Vt.FURROWED},7:{leafK:Yt.DEFAULT,barkK:Vt.FURROWED},95:{leafK:Yt.BLOSSOM,barkK:Vt.CHERRY},92:{leafK:Yt.COMPOUND,barkK:Vt.SMOOTH},29:{ramp:[[2576670,10471778],[11569680,16775328],[2759184,6965802],[2957850,10127992]],leafK:Yt.COMPOUND,barkK:Vt.SMOOTH},47:{ramp:[[796706,4621143],[796706,4621143],[2759184,9067060],[2431507,6506035]],barkK:Vt.FLAKING},10:{ramp:[[1454907,6593181],[1454907,6593181],[10135744,16580095],[2497815,8022618]],barkK:Vt.SMOOTH},48:{ramp:[[1257768,6330474],[1257768,6330474],[3811866,10123860],[2957336,7951936]],barkK:Vt.FURROWED},51:{ramp:[[1192229,6002788],[1192229,6002788],[3810320,10514490],[4531477,12215096]],barkK:Vt.FLAKING},52:{ramp:[[7688461,15914099],[7688461,15914099],[4861976,10517066],[2956564,7949878]],barkK:Vt.FLAKING},5:{barkK:Vt.FURROWED},90:{barkK:Vt.FURROWED},87:{barkK:Vt.SMOOTH},89:{ramp:[[1323308,6592641],[1323308,6592641],[4866096,11575424],[2957850,7953222]],barkK:Vt.FURROWED},1:{ramp:[[797218,6595692],[797218,6595692],[3810836,10121284],[3416090,13138506]],barkK:Vt.FLAKING},88:{barkK:Vt.FLAKING},93:{barkK:Vt.FURROWED},91:{ramp:[[1125411,5607530],[1125411,5607530],[2759186,8015928],[6051920,16313816]],barkK:Vt.FURROWED},12:{leafK:Yt.BLOSSOM},16:{leafK:Yt.BLOSSOM},62:{leafK:Yt.BLOSSOM},64:{leafK:Yt.BLOSSOM},85:{leafK:Yt.BLOSSOM},67:{leafK:Yt.LOBED,barkK:Vt.SMOOTH},69:{leafK:Yt.COMPOUND},73:{leafK:Yt.COMPOUND},75:{leafK:Yt.COMPOUND},84:{leafK:Yt.COMPOUND},83:{leafK:Yt.PALMATE},61:{leafK:Yt.DEFAULT},74:{leafK:Yt.DEFAULT,barkK:Vt.SMOOTH},6:{ramp:[[8015366,16770688],[8015366,16770688],[8015366,16770688],[3090724,10260868]],leafK:Yt.FAN,barkK:Vt.FURROWED,brush:3},2:{ramp:[[8802410,16773620],[8802410,16773620],[10107994,15902396],[2167573,9069920]],leafK:Yt.BLOSSOM,barkK:Vt.CHERRY,brush:3}};Object.assign(js,{8:{set:{0:[2773542,10275946],1:[4864666,13154559],2:[3811962,10128096]},leafK:Yt.BLOSSOM,barkK:Vt.FURROWED},21:{barkK:Vt.FURROWED},23:{barkK:Vt.FURROWED},22:{set:{1:[10107482,16756936]},leafK:Yt.COMPOUND,barkK:Vt.FURROWED},27:{set:{0:[2050588,9224282],1:[9050644,16742970],2:[6951952,13647904]},leafK:Yt.BLOSSOM,barkK:Vt.SMOOTH},28:{set:{1:[9050640,16738874],2:[6957584,14712896]},leafK:Yt.BLOSSOM,barkK:Vt.SMOOTH},31:{set:{0:[2379818,10275946],1:[8006250,16298204],2:[5904976,14186680]},leafK:Yt.HEART,barkK:Vt.SMOOTH},32:{set:{1:[10111594,16765152],2:[9058906,15769792]},leafK:Yt.BLOSSOM,barkK:Vt.FURROWED},33:{set:{1:[9062932,15769680],2:[3811946,9075408]}},20:{barkK:Vt.SMOOTH},24:{leafK:Yt.PALMATE,barkK:Vt.SMOOTH},86:{barkK:Vt.SMOOTH},30:{set:{1:[13150312,16775920],2:[13668368,16764992]},barkK:Vt.SMOOTH},18:{set:{1:[4856378,10504826],2:[4876826,11587664]}},17:{set:{2:[4864540,10521162]}},26:{set:{2:[3811864,9071168]}},60:{set:{2:[6965786,13672528]}},66:{set:{1:[10504720,16752704],2:[1714810,6982399]}},19:{set:{0:[2379806,10274912]}},71:{set:{0:[2379806,10274912]}}});if(!oa)for(let i of[12,16,62,64,85,67,69,73,75,84,83,61,74])delete js[i];function au(i,t,e){let n=Ae[i];return n?n(e,t):null}var Dv=[0,0,0],he={BARK:0,LEAF:1,FLOWER:2,NEEDLE:3,DOT:4,FROND:5,PADDLE:6,SPIKE:7,STRAND:8},Nv=[0,.23492,.43838,.63145,.81805,1],ou=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],la=i=>Math.max(0,Math.min(1,i));function Uv(i,t,e){let n=t<4?t:0,s=ou(i.ramp[n][0]),r=ou(i.ramp[n][1]);t===4&&(s=[s[0]+.03,s[1]+.02,s[2]-.02],r=[r[0]+.07,r[1]+.05,r[2]-.05]),t===5&&(s=[s[0]-.02,s[1],s[2]+.03],r=[r[0]-.05,r[1]-.01,r[2]+.05]);let a=e*.2,o=(1-a)*(1-a),l=a*a,c=Nv[e],h=[0,1,2].map(u=>s[u]+(r[u]-s[u])*c);return[la(h[0]-.015*o+.045*l),la(h[1]+.03*l),la(h[2]+.05*o-.035*l)]}function Fv(i){let t=i>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function kv(i,t,e=!1){let n=i.length/10,s=[];for(let C=0;C<n;C++)s.push(Array.from(i.subarray(C*10,C*10+10)));let r=t.height,a=[0,0,0],o=0,l=C=>C===he.LEAF||C===he.FLOWER||C===he.NEEDLE||C===he.DOT;for(let C of s)l(C[0])&&(a[0]+=C[2],a[1]+=C[3],a[2]+=C[4],o++);o?a=a.map(C=>C/o):a=[0,r*.6,0];let c=.05;for(let C of s)l(C[0])&&(c=Math.max(c,Math.hypot(C[2]-a[0],C[3]-a[1],C[4]-a[2])));c*=.85;let h=[],u=[],f=[],d=[],g=[],v=[],m=[],p=[],x=0;for(let C of s)l(C[0])&&x++;let _=e?[]:s.filter(C=>C[0]===he.LEAF||C[0]===he.FLOWER||C[0]===he.NEEDLE).map(C=>[C[2],C[3],C[4],C[8]*1.02,C[8]*C[9]*1.02]),y=C=>{let I=[0,0,0];for(let U of _){if(U===C)continue;let N=U[0]-C[0],q=U[1]-C[1],G=U[2]-C[2],Q=Math.hypot(N,q,G)||1,st=Q/(C[3]+U[3]);if(st>1.6)continue;let at=Math.min(1,(1.6-st)/.9)*Math.min(1.5,U[3]/C[3]);I[0]+=N/Q*at,I[1]+=q/Q*at,I[2]+=G/Q*at}let k=Math.hypot(...I),z=k>1.2?1.2/k:1;return I.map(U=>U*z)},P=-1,S=Fv(t.sp*7919+13),E=(C,I,k,z,U,N,q=Dv)=>{h.push(C[0],C[1],C[2]),u.push(I[0],I[1]),f.push(k[0],k[1]),d.push(z[0],z[1],z[2]),g.push(U[0],U[1],U[2],U[3]),v.push(N),m.push(q[0],q[1],q[2])},A=(C,I,k,z)=>{let U=h.length/3;E(...C),E(...I),E(...k),E(...z),p.push(U,U+1,U+2,U,U+2,U+3)},b=C=>Math.max(0,Math.min(1.3,C/r));for(let C of s){let[I,k,z,U,N,q,G,Q,st,at]=C,It=S();if(I===he.LEAF||I===he.FLOWER||I===he.NEEDLE||I===he.DOT){if(e&&x>10&&It>.5)continue;let Pt=[(z-a[0])/c,(U-a[1])/c,(N-a[2])/c],X=Math.hypot(Pt[0],Pt[1]+.3,Pt[2])||1,et=[Pt[0]/X,(Pt[1]+.3)/X,Pt[2]/X],ct=Math.min(1,Math.hypot(...Pt)),K=la(-Pt[1]),mt=(I===he.DOT,st),vt=I===he.DOT?st:st*at,Ft=(I===he.DOT?1:1.18)*(e&&x>10?1.3:1),Kt=(I===he.LEAF||I===he.NEEDLE)&&k===0?It<.125?4:It<.25?5:0:k,pt=[I,Kt,It,Math.min(ct,.999)+Math.floor(K*99)*2],Ot=[z,U,N],L=[mt*Ft,vt*Ft],ee=b(U);if(I!==he.DOT&&P++,!e&&I===he.DOT){let ft=null,Mt=1.08;for(let ht of _){let Ut=(z-ht[0])/ht[3],St=(U-ht[1])/ht[4],R=(N-ht[2])/ht[3],w=Math.hypot(Ut,St,R);w<Mt&&(Mt=w,ft=[ht,Ut,St,R,w])}if(ft){let[ht,Ut,St,R,w]=ft,V=1.06/Math.max(w,.05);Ot[0]=ht[0]+Ut*V*ht[3],Ot[1]=ht[1]+St*V*ht[4],Ot[2]=ht[2]+R*V*ht[3]}}if(!e&&I!==he.DOT){let ft=y(_[P]),Mt=[I+30,pt[1],pt[2],pt[3]];A([Ot,[-1,-1],L,et,Mt,ee,ft],[Ot,[1,-1],L,et,Mt,ee,ft],[Ot,[1,1],L,et,Mt,ee,ft],[Ot,[-1,1],L,et,Mt,ee,ft]);continue}A([Ot,[-1,-1],L,et,pt,ee],[Ot,[1,-1],L,et,pt,ee],[Ot,[1,1],L,et,pt,ee],[Ot,[-1,1],L,et,pt,ee])}else if(I===he.BARK){if(e&&st<.03)continue;let Pt=[z,U,N],X=[q,G,Q],et=[q-z,G-U,Q-N],ct=Math.hypot(...et)||1e-4,K=et.map(ft=>ft/ct),mt=Math.abs(K[1])<.9?[0,1,0]:[1,0,0],vt=[mt[1]*K[2]-mt[2]*K[1],mt[2]*K[0]-mt[0]*K[2],mt[0]*K[1]-mt[1]*K[0]],Ft=Math.hypot(...vt);vt=vt.map(ft=>ft/Ft);let Kt=[K[1]*vt[2]-K[2]*vt[1],K[2]*vt[0]-K[0]*vt[2],K[0]*vt[1]-K[1]*vt[0]],pt=e?st>.1?5:3:st>.06?7:5,Ot=Math.max(.004,st*.5),L=Math.max(.003,at*.5),ee=[I,k,It,0];for(let ft=0;ft<pt;ft++){let Mt=ft/pt*Math.PI*2,ht=(ft+1)/pt*Math.PI*2,Ut=[0,1,2].map(j=>vt[j]*Math.cos(Mt)+Kt[j]*Math.sin(Mt)),St=[0,1,2].map(j=>vt[j]*Math.cos(ht)+Kt[j]*Math.sin(ht)),R=[0,1,2].map(j=>Pt[j]+Ut[j]*Ot),w=[0,1,2].map(j=>Pt[j]+St[j]*Ot),V=[0,1,2].map(j=>X[j]+Ut[j]*L),J=[0,1,2].map(j=>X[j]+St[j]*L);A([R,[0,0],[0,0],Ut,ee,b(R[1])],[w,[0,0],[0,0],St,ee,b(w[1])],[J,[0,1],[0,0],St,ee,b(J[1])],[V,[0,1],[0,0],Ut,ee,b(V[1])])}}else if(I===he.FROND||I===he.PADDLE){let Pt=q,X=G,et=Q,ct=[Math.cos(Pt),0,Math.sin(Pt)],K=[-Math.sin(Pt),0,Math.cos(Pt)],mt=Math.round(at),vt=I===he.FROND?.55:mt===2?.05:mt===1?.22:.38,Ft=(I===he.FROND?12:9)/(e?2:1),Kt=Ot=>[z+ct[0]*et*Ot*Math.cos(X),U+et*Ot*Math.sin(X)-vt*et*Ot*Ot,N+ct[2]*et*Ot*Math.cos(X)],pt=[I,k,It,mt];for(let Ot=0;Ot<Ft;Ot++){let L=Ot/Ft,ee=(Ot+1)/Ft,ft=Kt(L),Mt=Kt(ee),ht=[Mt[0]-ft[0],Mt[1]-ft[1],Mt[2]-ft[2]],Ut=[K[1]*ht[2]-K[2]*ht[1],K[2]*ht[0]-K[0]*ht[2],K[0]*ht[1]-K[1]*ht[0]],St=Math.hypot(...Ut)||1;if(Ut=Ut.map(R=>R/St),Ut[1]<0&&(Ut=Ut.map(R=>-R)),I===he.PADDLE){let R=ne=>st*.5*Math.sin(Math.PI*Math.min(1,ne*1.08))*(mt===2?.8:1),w=R(L),V=R(ee),J=[ft[0]-K[0]*w,ft[1],ft[2]-K[2]*w],j=[ft[0]+K[0]*w,ft[1],ft[2]+K[2]*w],Z=[Mt[0]-K[0]*V,Mt[1],Mt[2]-K[2]*V],Et=[Mt[0]+K[0]*V,Mt[1],Mt[2]+K[2]*V],ut=b(ft[1])+L*.4,xt=b(Mt[1])+ee*.4;A([J,[-1,L],[0,0],Ut,pt,ut],[j,[1,L],[0,0],Ut,pt,ut],[Et,[1,ee],[0,0],Ut,pt,xt],[Z,[-1,ee],[0,0],Ut,pt,xt])}else{let R=st*Math.sin(Math.PI*Math.min(1,L*1.15))*(1-.25*L),w=b(ft[1])+L*.5,V=.01;A([[ft[0]-K[0]*V,ft[1],ft[2]-K[2]*V],[0,L],[0,0],Ut,pt,w],[[ft[0]+K[0]*V,ft[1],ft[2]+K[2]*V],[0,L],[0,0],Ut,pt,w],[[Mt[0]+K[0]*V,Mt[1],Mt[2]+K[2]*V],[0,ee],[0,0],Ut,pt,w],[[Mt[0]-K[0]*V,Mt[1],Mt[2]-K[2]*V],[0,ee],[0,0],Ut,pt,w]);for(let J of[-1,1])for(let j of e?[.25]:[0,.5]){let Z=L+j/Ft,Et=Kt(Z),ut=Kt(Z+.6/Ft),xt=[Et[0]+K[0]*R*J+ct[0]*R*.3,Et[1]-R*.55,Et[2]+K[2]*R*J+ct[2]*R*.3],ne=[ut[0]+K[0]*R*J*.9+ct[0]*R*.35,ut[1]-R*.6,ut[2]+K[2]*R*J*.9+ct[2]*R*.35],ot=b(xt[1])+Z*.5;A([Et,[.2*J,Z],[0,0],Ut,pt,w],[xt,[J,Z],[0,0],Ut,pt,ot],[ne,[J,Z],[0,0],Ut,pt,ot],[ut,[.2*J,Z],[0,0],Ut,pt,w])}}}}else if(I===he.STRAND&&!e){let Pt=G,X=Math.max(.01,r*.008)*1.15,et=Math.hypot(z,N)||1,ct=z/et,K=N/et,mt=Math.max(3,Math.min(14,Math.round(Pt/.1))),vt=[I+10,k,It,Pt],Ft=b(U);for(let Kt=0;Kt<2;Kt++){let pt=null;for(let Ot=0;Ot<=mt;Ot++){let L=Ot/mt,ee=.1*Pt*Math.sin(Math.min(1,L*2.5)*Math.PI/2)+.02*Pt*Math.sin(L*7+It*20),ft=[z+ct*ee+K*.03*Pt*Math.sin(L*5+It*9),U-Pt*L,N+K*ee-ct*.03*Pt*Math.sin(L*5+It*9)],Mt=X*(at>0?1+.45*at-at*L:1),ht=It*6.2832+Kt*Math.PI/2+L*2.4,Ut=Math.cos(ht)*Mt,St=Math.sin(ht)*Mt,R=[-Math.sin(ht),0,Math.cos(ht)],w={L:[ft[0]-Ut,ft[1],ft[2]-St],R:[ft[0]+Ut,ft[1],ft[2]+St],t:L,nn:R,sw:Ft};pt&&A([pt.L,[-1,pt.t],[Mt,-1],pt.nn,vt,pt.sw],[pt.R,[1,pt.t],[Mt,-1],pt.nn,vt,pt.sw],[w.R,[1,L],[Mt,-1],R,vt,w.sw],[w.L,[-1,L],[Mt,-1],R,vt,w.sw]),pt=w}}}else if(I===he.SPIKE||I===he.STRAND){if(e&&It>.5)continue;let Pt=G,X=I===he.SPIKE?Math.max(.018,r*.022):Math.max(.01,r*.008)*(e?1.8:1),et=I===he.SPIKE?[z,U+Pt,N]:[z,U-Pt,N],ct=[z,U,N],K=[I,k,It,Pt],mt=b(U),vt=I===he.STRAND?mt:b(et[1]),Ft=I===he.STRAND&&at>0?X*(1+.45*at):X,Kt=I===he.STRAND&&at>0?X*(1-.55*at):X;A([ct,[-1,0],[Ft,-1],[0,1,0],K,mt],[ct,[1,0],[Ft,-1],[0,1,0],K,mt],[et,[1,1],[Kt,-1],[0,1,0],K,vt],[et,[-1,1],[Kt,-1],[0,1,0],K,vt])}}let M=new De;return M.setAttribute("position",new Bt(h,3)),M.setAttribute("aCorner",new Bt(u,2)),M.setAttribute("aSize",new Bt(f,2)),M.setAttribute("normal",new Bt(d,3)),M.setAttribute("aInfo",new Bt(g,4)),M.setAttribute("aSway",new Bt(v,1)),M.setAttribute("aLocal",new Bt(m,3)),M.setIndex(p),M}var lu=`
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
}`,cu=`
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
}`,Qs=[["iPos",3],["iScale",1],["iRot",1],["iTint",3],["iFade",1]];function Wl(i,t){let e=new Be;for(let n of Object.keys(i.attributes))e.setAttribute(n,i.attributes[n]);i.index&&e.setIndex(i.index);for(let[n,s]of Qs){let r=new Oe(t[n],s);r.setUsage(vi),e.setAttribute(n,r)}return e.instanceCount=0,e}var Hl=i=>({iPos:new Float32Array(i*3),iScale:new Float32Array(i),iRot:new Float32Array(i),iTint:new Float32Array(i*3),iFade:new Float32Array(i).fill(1)}),Gi=class i{static near=1;constructor(t,e,n,s=null){this.full=t,this.lodGeo=s,this.mat=e,this.cap=n,this.n=0,this.owner=[],this.alloc(n)}alloc(t){let e=this.A,n=this.n;if(this.cap=t,this.A=Hl(t),e)for(let[r,a]of Qs)this.A[r].set(e[r].subarray(0,n*a));this.pos=this.A.iPos,this.scale=this.A.iScale,this.rot=this.A.iRot,this.tint=this.A.iTint,this.fade=this.A.iFade;let s=Wl(this.lodGeo||this.full,this.A);if(s.instanceCount=n,this.mesh?this.mesh.geometry=s:(this.mesh=new ie(s,this.mat),this.mesh.frustumCulled=!1),this.geo=s,this.lodGeo){this.N=Hl(t),this.F=Hl(t);let r=Wl(this.full,this.N),a=Wl(this.lodGeo,this.F);this.meshN?(this.meshN.geometry=r,this.meshF.geometry=a):(this.meshN=new ie(r,this.mat.near||this.mat),this.meshF=new ie(a,this.mat),this.meshN.frustumCulled=this.meshF.frustumCulled=!1,this.mesh.visible=!1),this.geoN=r,this.geoF=a,this.splitV=-1}}grow(){this.alloc(this.cap*2)}version(){let t=0;for(let[e]of Qs)t+=this.geo.attributes[e].version;return t+this.n*1e6}split(t,e,n,s,r){let a=this.version();if(!r&&a===this.splitV)return;this.splitV=a;let o=this.A,l=this.N,c=this.F,h=0,u=0;for(let f=0;f<this.n;f++){let d=o.iPos[f*3]-t,g=o.iPos[f*3+1]-e,v=o.iPos[f*3+2]-n,m=i.near*(20+4.5*s*o.iScale[f]),p=d*d+g*g+v*v<m*m?l:c,x=p===l?h++:u++;p.iPos[x*3]=o.iPos[f*3],p.iPos[x*3+1]=o.iPos[f*3+1],p.iPos[x*3+2]=o.iPos[f*3+2],p.iScale[x]=o.iScale[f],p.iRot[x]=o.iRot[f],p.iFade[x]=o.iFade[f],p.iTint[x*3]=o.iTint[f*3],p.iTint[x*3+1]=o.iTint[f*3+1],p.iTint[x*3+2]=o.iTint[f*3+2]}this.geoN.instanceCount=h,this.geoF.instanceCount=u,this.nn=h,this.nf=u,this.mesh.visible||(this.meshN.visible=h>0,this.meshF.visible=u>0);for(let[f]of Qs)this.geoN.attributes[f].needsUpdate=!0,this.geoF.attributes[f].needsUpdate=!0}add(t,e,n,s,r,a){this.n>=this.cap&&this.grow();let o=this.n++;return this.pos.set([t,e,n],o*3),this.scale[o]=s,this.rot[o]=r,this.tint.set(a,o*3),this.fade[o]=1,this.geo.instanceCount=this.n,this.dirty(),o}removeAt(t){let e=this.n-1;if(t!==e){let n=this.owner[e];this.owner[t]=n,n&&(n.i=t),this.pos.copyWithin(t*3,e*3,e*3+3),this.scale[t]=this.scale[e],this.rot[t]=this.rot[e],this.tint.copyWithin(t*3,e*3,e*3+3),this.fade[t]=this.fade[e]}this.owner.length=this.n-1,this.n--,this.geo.instanceCount=this.n,this.dirty()}clear(){this.n=0,this.owner.length=0,this.geo.instanceCount=0,this.dirty()}dirty(){for(let[t]of Qs)this.geo.attributes[t].needsUpdate=!0}},zv=3,ca=class{constructor(t,e,n,s){this.core=t,this.U=e,this.scene=n,this.common=s,this.species=t.species();for(let r in js)if(this.species[r]){let a=this.species[r],{set:o,...l}=js[r];if(Object.assign(a,l),o){a.ramp=a.ramp.slice();for(let c in o)a.ramp[c]=o[c]}}this.groups=new Map,this.mats=new Map}material(t){if(this.mats.has(t))return this.mats.get(t);let e=this.species[t],n=[];for(let a=0;a<6;a++)for(let o=0;o<6;o++)n.push(new D(...Uv(e,a,o)));let s=Object.assign({},this.U,{uRamp:{value:n},uFloor:{value:e.floor},uGrain:{value:e.grain},uBrush:{value:e.brush},uH:{value:e.height},uLeafK:{value:e.leafK||0},uBarkK:{value:e.barkK||0}}),r=new ae({uniforms:s,vertexShader:this.common+lu,fragmentShader:this.common+cu,side:Ee});return r.near=new ae({uniforms:s,vertexShader:this.common+lu,fragmentShader:this.common+cu,side:Ee,defines:{IMPOSTOR:1}}),this.mats.set(t,r),r}geometry(t,e,n=!1){let s=t+":"+e+(n?":f":"");if(this.geos||(this.geos=new Map),!this.geos.has(s)){this.parts||(this.parts=new Map);let r=t+":"+e,a=1e3+e*7717+t*31;this.parts.has(r)||this.parts.set(r,au(t,a,this.species[t].height)||this.core.plant(t,a)),this.geos.set(s,kv(this.parts.get(r),this.species[t],n))}return this.geos.get(s)}group(t,e){let n=t+":"+e,s=this.groups.get(n);if(!s){let r=this.geometry(t,e);s=new Gi(r,this.material(t),64,this.geometry(t,e,!0)),s.sp=t,s.v=e,this.groups.set(n,s),this.scene.add(s.mesh,s.meshN,s.meshF)}return s}add(t,e,n,s,r,a,o,l=Math.floor(Math.random()*zv)){let c=this.group(t,l),h={g:c,i:c.add(e,n,s,r,a,o)};return c.owner[h.i]=h,h}update(t){let e=!this.eye||this.eye.distanceToSquared(t)>16;e&&(this.eye=t.clone());for(let n of this.groups.values())n.lodGeo&&n.split(this.eye.x,this.eye.y,this.eye.z,this.species[n.sp].height,e)}light(t){for(let e of this.groups.values())if(e.lodGeo){let n=t==="near";e.mesh.visible=t===!0&&e.n>0,e.meshN.visible=(!t||n)&&e.nn>0,e.meshF.visible=!t&&e.nf>0}}tris(){let t=0,e=0;for(let n of this.groups.values())t+=n.full.index.count/3*n.n,e+=(n.lodGeo?n.lodGeo.index.count/3:0)*n.n;return{full:t,lite:e}}remove(t){t&&t.i>=0&&(t.g.removeAt(t.i),t.i=-1)}count(){let t=0;for(let e of this.groups.values())t+=e.n;return t}*all(){for(let t of this.groups.values())for(let e=0;e<t.n;e++)yield[t,e]}};var hu=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],Ov=`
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
}`,Bv=`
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
}`;function Vv(){let i=[],t=n=>{i.push(...n[0],...n[1],...n[2],...n[0],...n[2],...n[3])};t([[-1,0,0],[1,0,0],[1,1,0],[-1,1,0]]),t([[-1,0,1],[1,0,1],[1,1,1],[-1,1,1]]),t([[0,0,2],[.2,0,2],[1,1,2],[.6,1,2]]);let e=new De;return e.setAttribute("aPart",new Bt(i,3)),e.setAttribute("position",new Bt(new Array(i.length).fill(0),3)),e}var tr=class{constructor(t,e,n,s,r=2e4){this.kinds=t.flowers();let a=Vv(),o=new Be;o.setAttribute("aPart",a.attributes.aPart),o.setAttribute("position",a.attributes.position),this.cap=r,this.n=0,this.pos=new Float32Array(r*3),this.a=new Float32Array(r*4),this.p=new Float32Array(r*3),this.c=new Float32Array(r*3),this.show=new Float32Array(r).fill(1);let l=(c,h)=>{let u=new Oe(c,h);return u.setUsage(vi),u};o.setAttribute("iPos",l(this.pos,3)),o.setAttribute("iA",l(this.a,4)),o.setAttribute("iP",l(this.p,3)),o.setAttribute("iC",l(this.c,3)),o.setAttribute("iShow",l(this.show,1)),o.instanceCount=0,this.geo=o,this.mesh=new ie(o,new ae({uniforms:e,vertexShader:s+Ov,fragmentShader:s+Bv,side:Ee})),this.mesh.frustumCulled=!1,n.add(this.mesh)}kindsFor(t){return this.kinds.filter(e=>e.biome===t).map(e=>e.f)}add(t,e,n,s,r=Math.random){if(this.n>=this.cap)return-1;let a=this.kinds[t],o=this.n++,l=a.petal2!==a.petal&&r()<.5,c=.92+r()*.16;return this.pos.set([e,n,s],o*3),this.a.set([a.height*(.85+.3*r()),a.size*(.9+.2*r()),a.head,r()],o*4),this.p.set(hu(l?a.petal2:a.petal).map(h=>h*c),o*3),this.c.set(hu(a.centre),o*3),this.show[o]=1,this.geo.instanceCount=this.n,this.dirty(),o}patch(t,e,n,s,r,a,o=Math.random){let l=o()*6.2832,c=[];for(let h=0;h<r;h++){let u=s*Math.sqrt((h+.5)/r)*(.9+.2*o()),f=l+h*2.39996,d=e+Math.cos(f)*u,g=n+Math.sin(f)*u;c.push(this.add(t,d,a(d,g)-.01,g,o))}return c}dirty(){for(let t of["iPos","iA","iP","iC","iShow"])this.geo.attributes[t].needsUpdate=!0}};var Gv=`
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
}`,Wv=`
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
}`,ha=class{constructor(t,e,n,s=11e3){let r=[],a=[];for(let l=0;l<5;l++){let c=l*5;r.push(-1,0,l,1,0,l,-1,.5,l,1,.5,l,0,1,l),a.push(c,c+1,c+3,c,c+3,c+2,c+2,c+3,c+4)}let o=new Be;o.setAttribute("aB",new Bt(r,3)),o.setIndex(a),o.setAttribute("position",new Bt(new Array(r.length).fill(0),3)),this.cap=s,this.pos=new Float32Array(s*4),this.r=new Float32Array(s*2),o.setAttribute("iPos",new Oe(this.pos,4)),o.setAttribute("iR",new Oe(this.r,2)),o.instanceCount=0,this.geo=o,this.U=Object.assign({},t,{uFocus:{value:new D(1e6,0,1e6)},uRad:{value:13}}),this.mesh=new ie(o,new ae({uniforms:this.U,vertexShader:n+Gv,fragmentShader:n+Wv,side:Ee})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.at=null}follow(t,e,n,s){let r=Math.max(6,Math.min(16,n*.6));if(n>45){this.mesh.visible=!1;return}if(this.mesh.visible=!0,this.at&&Math.hypot(this.at[0]-t,this.at[1]-e)<r*.25&&Math.abs(this.at[2]-r)<2)return;this.at=[t,e,r],this.U.uFocus.value.set(t,0,e),this.U.uRad.value=r;let a=0,o=r*2/Math.sqrt(this.cap*1.25);for(let l=e-r;l<e+r&&a<this.cap;l+=o)for(let c=t-r;c<t+r&&a<this.cap;c+=o){let h=Math.round(c/o),u=Math.round(l/o),f=Xl(h,u,1),d=Xl(h,u,2),g=Xl(h,u,3),v=(h+f-.5)*o,m=(u+d-.5)*o;if(Math.hypot(v-t,m-e)>r)continue;let p=s.at(v,m);if(!p||p.templ<0||p.sw<.25||p.sp<.3||p.soil>.25||p.soil<-.2)continue;let x=s.groundY(v,m);if(x>14.3)continue;let _=.05+.09*g*(.6+.4*(p.patch??.5))+(p.sw<.6?.05:0);this.pos.set([v,x-.01,m,_],a*4),this.r.set([f*6.28,d],a*2),a++}this.geo.instanceCount=a,this.geo.attributes.iPos.needsUpdate=!0,this.geo.attributes.iR.needsUpdate=!0}};function Xl(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function Yl(i,t,e,n,s,r){i.pos.push(t.x,t.y,t.z),i.nor.push(e.x,e.y,e.z),i.part.push(n),i.piv.push(...s),i.piv2.push(...r)}function sn(i,t,e,n,s=6,r=n){let a=t.map((l,c)=>{let h=t[Math.max(0,c-1)],u=t[Math.min(t.length-1,c+1)],f=new D(u[0]-h[0],u[1]-h[1],u[2]-h[2]).normalize(),d=Math.abs(f.y)>.9?new D(1,0,0):new D(0,1,0),g=new D().crossVectors(f,d).normalize(),v=new D().crossVectors(g,f).normalize();Math.abs(f.y)>.9&&(g.set(1,0,0),v.crossVectors(g,f).normalize()),g.x<0&&(g.negate(),v.negate());let m=[];for(let p=0;p<s;p++){let x=p/s*Math.PI*2+Math.PI/s,_=Math.cos(x),y=Math.sin(x),P=new D(l[0],l[1],l[2]).addScaledVector(g,_*l[3]).addScaledVector(v,y*l[4]),S=new D().addScaledVector(g,_/Math.max(.001,l[3])).addScaledVector(v,y/Math.max(.001,l[4])).normalize(),E=Math.hypot(u[0]-h[0],u[1]-h[1],u[2]-h[2])||1,A=Math.abs(_),b=Math.abs(y),M=((u[3]-h[3])*A+(u[4]-h[4])*b)/(A+b)/E;S.addScaledVector(f,-M).normalize(),m.push([P,S])}return{pts:m,c:new D(l[0],l[1],l[2]),t:f}}),o=(l,c,h)=>{for(let[u,f]of[l,c,h])Yl(i,u,f,e,n,r)};for(let l=0;l<a.length-1;l++)for(let c=0;c<s;c++){let h=a[l].pts,u=a[l+1].pts,f=(c+1)%s;o(h[c],u[c],u[f]),o(h[c],u[f],h[f])}for(let[l,c]of[[a[0],-1],[a[a.length-1],1]]){let h=l.t.clone().multiplyScalar(c);for(let u=0;u<s;u++){let f=l.pts[u],d=l.pts[(u+1)%s];c>0?o([l.c,h],f,d):o([l.c,h],d,f)}}}function uu(i,t,e,n){let s=t.map(a=>new D(...a)),r=new D().crossVectors(s[1].clone().sub(s[0]),s[2].clone().sub(s[0])).normalize();for(let a=1;a<s.length-1;a++)for(let o of[s[0],s[a],s[a+1]])Yl(i,o,r,e,n,n)}function fa(i,t,e,n,s,r,a,o,l,c=5,h=4){let u=new D(...t),f=new D(...e).normalize(),d=new D(...n).normalize(),g=new D().crossVectors(d,f).normalize(),v=[];for(let p=0;p<=c;p++){let x=p/c,_=r*Math.pow(Math.sin(Math.PI*(.22+.78*x)),.75),y=[];for(let P=0;P<=h;P++){let S=P/h*2-1,E=u.clone().addScaledVector(f,s*x).addScaledVector(d,S*_).addScaledVector(g,a*S*S*(_/r)*r),A=g.clone().addScaledVector(d,-2*a*S).normalize();y.push([E,A])}v.push(y)}let m=(p,x,_)=>{for(let[y,P]of[p,x,_])Yl(i,y,P,o,l,l)};for(let p=0;p<c;p++)for(let x=0;x<h;x++)m(v[p][x],v[p+1][x],v[p+1][x+1]),m(v[p][x],v[p+1][x+1],v[p][x+1])}function Kl(i){let t=new Be;return t.setAttribute("position",new Bt(i.pos,3)),t.setAttribute("normal",new Bt(i.nor,3)),t.setAttribute("aPart",new Bt(i.part,1)),t.setAttribute("aPiv",new Bt(i.piv,3)),t.setAttribute("aPiv2",new Bt(i.piv2,3)),t}var $l=()=>({pos:[],nor:[],part:[],piv:[],piv2:[]});function Hv(i,t,e){let n={};for(let[s,r]of e){let a=new Float32Array(t*r),o=new Oe(a,r);o.setUsage(vi),i.setAttribute(s,o),n[s]=a}return i.instanceCount=0,n}var Zl=`
mat3 rx(float a){ float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
mat3 ry(float a){ float c = cos(a), s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
mat3 rz(float a){ float c = cos(a), s = sin(a); return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0); }
`,ua=i=>`vec3(${i.map(t=>t.toFixed(3)).join(", ")})`,ql=[0,.86,.42],Wi=[0,1.27,.64];function Xv(){let i=$l();sn(i,[[0,.95,-.63,.025,.03],[0,.94,-.6,.085,.1],[0,.925,-.54,.135,.165],[0,.91,-.45,.158,.2],[0,.9,-.34,.16,.208],[0,.885,-.2,.148,.2],[0,.875,-.05,.158,.21],[0,.885,.1,.168,.225],[0,.91,.24,.158,.225],[0,.95,.35,.135,.2],[0,.99,.43,.105,.16],[0,1.02,.48,.07,.1],[0,1.03,.5,.02,.03]],0,[0,.88,0],16),sn(i,[[0,.93,.36,.1,.14],[0,1.02,.45,.085,.115],[0,1.12,.52,.068,.088],[0,1.21,.58,.058,.07],[0,1.28,.62,.054,.062]],1,ql,12),sn(i,[[0,1.3,.575,.03,.03],[0,1.325,.6,.058,.062],[0,1.335,.645,.066,.07],[0,1.322,.695,.062,.064],[0,1.298,.755,.048,.052],[0,1.276,.815,.037,.043],[0,1.262,.87,.031,.037],[0,1.255,.905,.027,.03],[0,1.252,.925,.012,.016]],2,Wi,12);for(let t of[1,-1])fa(i,[.04*t,1.37,.615],[.75*t,.5,-.3],[.2*t,-.2,1],.16,.048,.022,3,[.04*t,1.37,.615]);for(let t of[1,-1]){let e=.082*t,n=4+(t>0?0:1),s=6+(t>0?0:1),r=[e,.9,.3],a=[e,.44,.33];sn(i,[[e,.9,.29,.045,.08],[e*1.05,.8,.31,.055,.085],[e*1.1,.7,.335,.05,.065],[e,.6,.34,.038,.045],[e,.5,.335,.029,.034],[e,.42,.33,.027,.03]],n,r,10),sn(i,[[e,.47,.332,.029,.032],[e,.4,.33,.021,.026],[e,.26,.334,.016,.02],[e,.12,.338,.016,.019],[e,.075,.345,.021,.024],[e,.035,.36,.021,.026],[e,0,.375,.023,.03],[e,-.005,.38,.01,.012]],n+6,r,8,a);let o=.085*t,l=[o,.92,-.4],c=[o,.46,-.5];sn(i,[[o,.92,-.38,.05,.12],[o*1.12,.8,-.385,.068,.15],[o*1.12,.7,-.39,.06,.12],[o,.63,-.42,.05,.08],[o,.54,-.465,.034,.05],[o,.45,-.5,.028,.034]],s,l,10),sn(i,[[o,.49,-.505,.028,.036],[o,.42,-.49,.02,.027],[o,.26,-.455,.016,.02],[o,.12,-.425,.016,.019],[o,.075,-.415,.021,.024],[o,.035,-.4,.021,.026],[o,0,-.385,.023,.03],[o,-.005,-.38,.01,.012]],s+6,l,8,c)}sn(i,[[0,.98,-.585,.04,.03],[0,.95,-.64,.045,.028],[0,.89,-.69,.035,.02],[0,.84,-.7,.015,.01]],8,[0,.97,-.58],8);for(let t of[1,-1])sn(i,[[.035*t,1.385,.62,.014,.014],[.08*t,1.47,.58,.012,.012],[.13*t,1.58,.56,.01,.01],[.16*t,1.68,.6,.008,.008],[.15*t,1.77,.66,.005,.005]],9,Wi,6),sn(i,[[.07*t,1.45,.59,.009,.009],[.08*t,1.5,.68,.007,.007],[.07*t,1.52,.74,.003,.003]],9,Wi,5),sn(i,[[.13*t,1.58,.56,.008,.008],[.15*t,1.65,.65,.005,.005],[.14*t,1.68,.7,.003,.003]],9,Wi,5),sn(i,[[.155*t,1.67,.6,.007,.007],[.22*t,1.75,.58,.004,.004],[.25*t,1.79,.58,.002,.002]],9,Wi,5);return Kl(i)}var qv=`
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
  if (headish) { mat3 R = ry(iMisc.x) * rx(neck * -0.38 + iPose2.y); p = ${ua(Wi)} + R * (p - ${ua(Wi)}); n = R * n; }
  if (headish || (part > 0.5 && part < 1.5)) { mat3 R = rx(neck * 1.95 - lie * 0.25); p = ${ua(ql)} + R * (p - ${ua(ql)}); n = R * n; }
  p.y -= lie * 0.64;
  p.y += run * abs(sin(ph)) * 0.09;
  mat3 B = ry(iPos.w) * rx(iPose2.x);
  p = B * (p * iMisc.z) + iPos.xyz; n = B * n;
  vN = n; vW = p;
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,Yv=`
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
}`;function Kv(){let i=$l();sn(i,[[0,0,-.13,.01,.008],[0,.005,-.07,.035,.03],[0,.01,.03,.04,.038],[0,.015,.09,.025,.025],[0,.01,.12,.008,.008]],0,[0,0,0],5),uu(i,[[0,0,-.13],[.05,0,-.19],[-.05,0,-.19]],0,[0,0,0]);for(let t of[1,-1])uu(i,[[.02*t,.015,.05],[.02*t,.015,-.05],[.2*t,.015,-.06],[.27*t,.015,0],[.14*t,.015,.05]],t>0?1:2,[.02*t,.015,0]);return Kl(i)}var $v=`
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
}`,Zv=`
varying vec3 vN; varying vec3 vW; varying float vD; varying float vS; varying float vPart;
void main(){
  if (vW.y < uClipY) discard;
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 c = mix(vec3(0.16, 0.15, 0.15), vec3(0.30, 0.24, 0.20), vS);
  if (vPart < 0.5 && n.y < -0.2) c *= 1.6;
  vec3 col = shade(c, n, 1.0, 1.0);
  gl_FragColor = vec4(fogit(col, vD), 1.0);
}`;function Jv(){let i=$l();sn(i,[[0,0,-.25,.006,.008],[0,0,-.22,.016,.022],[0,.002,-.17,.03,.034],[0,.004,-.1,.052,.048],[0,.006,-.02,.068,.058],[0,.006,.05,.072,.06],[0,.004,.11,.066,.054],[0,0,.16,.053,.044],[0,-.004,.2,.036,.032],[0,-.006,.23,.018,.02],[0,-.007,.245,.004,.006]],0,[0,0,0],12);for(let t of[1,-1])fa(i,[0,0,-.235],[.42*t,0,-1],[1,0,.42*t],.15,.05,.004,1,[0,0,-.235],5,3);for(let t of[1,-1])fa(i,[.05*t,-.022,.1],[t,-.25,-.55],[0,0,1],.1,.034,.006,2,[.05*t,-.022,.1],4,2);return fa(i,[0,.05,.08],[0,.18,-1],[0,1,0],.2,.026,0,3,[0,.05,0],5,2),Kl(i)}var jv=`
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
}`,Qv=`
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
}`,Mi=Math.PI*2,tx=i=>{for(;i>Math.PI;)i-=Mi;for(;i<-Math.PI;)i+=Mi;return i},$n=(i,t,e)=>i+(t-i)*e,pa=[10,20,35,55,80,120],Jl=!1;function er(i){if(!Jl)return 0;let t=0;for(let e of pa)i>=e&&t++;return t}var da=class{constructor(t,e,n){this.sc=t,this.U=e,this.score=0,this.rand=Math.random;let s=(r,a,o,l,c)=>{let h=Hv(r,l,c),u=new ie(r,new ae({uniforms:e,vertexShader:n+a,fragmentShader:n+o,side:Ee}));return u.frustumCulled=!1,t.scene.add(u),{geo:r,at:h,m:u}};this.D=s(Xv(),qv,Yv,16,[["iPos",4],["iPose",4],["iPose2",4],["iMisc",4]]),this.B=s(Kv(),$v,Zv,40,[["iPos",4],["iFly",4]]),this.K=s(Jv(),jv,Qv,80,[["iPos",4],["iSwim",4]]),this.K.m.renderOrder=3,this.K.m.material.transparent=!0,this.deer=[],this.flocks=[],this.koi=[],this.birdWait=8,this.obst=null,this.obstAt=-1}setHabitat(t){this.score=t;let e=er(t);for(;this.deer.length>e;)this.deer.pop();this.deer.length<e&&this.sc.land&&this.addDeer(e-this.deer.length)}reset(){this.deer=[],this.flocks=[],this.obst=null,this.findPonds(),this.setHabitat(this.score)}obstacles(){let t=performance.now();if(this.obst&&t-this.obstAt<2500)return this.obst;let e=new Map,n=(s,r,a)=>{let o=Math.floor(s)+","+Math.floor(r),l=e.get(o);l||e.set(o,l=[]),l.push(s,r,a)};for(let[s,r]of this.sc.plants.all()){let a=this.sc.species[s.sp],o=s.scale[r];n(s.pos[r*3],s.pos[r*3+2],a.shrub?.25+.35*o:.22+.12*o*Math.min(3,a.height))}for(let s of this.sc.rocks)for(let r=0;r<s.n;r++)s.scale[r]>.3&&n(s.pos[r*3],s.pos[r*3+2],s.scale[r]*.85);return this.obst=e,this.obstAt=t,e}blocked(t,e,n=.35){let s=this.obstacles(),r=Math.floor(t),a=Math.floor(e);for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++){let c=s.get(r+l+","+(a+o));if(c){for(let h=0;h<c.length;h+=3)if(Math.hypot(c[h]-t,c[h+1]-e)<c[h+2]+n)return!0}}return!1}walkable(t,e){let n=this.sc.at(t,e);return!!n&&n.templ>=0&&n.dOut===0&&n.sw>.08&&this.sc.slope(t,e)<.7}free(t,e,n){return this.walkable(t,e)&&!this.blocked(t,e,n)}openSpot(t,e,n,s,r=40){let a=this.rand;for(let o=0;o<r;o++){let l=a()*Mi,c=n+(s-n)*Math.sqrt(a()),h=t+Math.cos(l)*c,u=e+Math.sin(l)*c;if(this.free(h,u,.5)&&this.sc.slope(h,u)<.45)return[h,u]}return null}addDeer(t){let e=this.sc.land.tiles,n=this.rand;for(let s=0;s<t;s++){let r=null;if(this.deer.length){let l=this.deer[Math.floor(n()*this.deer.length)];r=this.openSpot(l.x,l.z,1.5,5)}for(let l=0;!r&&l<30;l++){let c=e[Math.floor(n()*e.length)];r=this.openSpot(c.gx*32+16,c.gz*32+16,0,15,20)}if(!r)return;let a=this.deer.length,o=a===1?2:a===2||a===5?1:0;this.deer.push({x:r[0],z:r[1],yaw:n()*Mi,kind:o,scale:o===1?.62:o===2?1.08:.95+n()*.08,state:"graze",t:2+n()*6,neck:1,lie:0,ph:n()*Mi,stride:0,speed:0,head:0,headGoal:0,ear:0,earT:n()*3,nod:0,tail:0,run:0,pitch:0,tx:0,tz:0,stuck:0})}}decide(t,e){let n=this.rand(),s=this.herdCentre(t);if(t.state==="lie"){t.state="look",t.t=2+this.rand()*3;return}if(n<(e?.3:.07)&&t.state!=="walk"){t.state="lie",t.t=25+this.rand()*50;return}if(n<.45){t.state="graze",t.t=5+this.rand()*10;return}if(n<.65){t.state="look",t.t=2+this.rand()*4,t.headGoal=(this.rand()-.5)*1.6;return}let r=s?t.x*.4+s[0]*.6:t.x,a=s?t.z*.4+s[1]*.6:t.z,o=this.openSpot(r,a,2,9);o&&!this.nearEye(o[0],o[1],8)?(t.state="walk",t.tx=o[0],t.tz=o[1],t.t=30):(t.state="graze",t.t=4+this.rand()*6)}herdCentre(t){let e=0,n=0,s=0;for(let r of this.deer)r!==t&&(e+=r.x,n+=r.z,s++);return s?[e/s,n/s]:null}nearEye(t,e,n){if(this.tame)return!1;let s=this.sc.camera.position;return Math.hypot(s.x-t,s.z-e)<n&&s.y-this.sc.groundY(s.x,s.z)<8}step(t,e,n){let s=Math.atan2(t.tx-t.x,t.tz-t.z),r=.5+n*.25,a=null;for(let f of[0,.4,-.4,.8,-.8,1.2,-1.2,1.7,-1.7]){let d=s+f,g=t.x+Math.sin(d)*r,v=t.z+Math.cos(d)*r;if(this.free(g,v,.3*t.scale)){a=d;break}}if(a==null)return t.stuck+=e,t.speed=$n(t.speed,0,e*4),t.stuck<1.5;t.stuck=0;let o=tx(a-t.yaw),l=n>2?4:2.2;t.yaw+=Math.max(-l*e,Math.min(l*e,o));let c=n*Math.max(.15,Math.cos(Math.min(1.5,Math.abs(o))));t.speed=$n(t.speed,c,e*3);let h=t.x+Math.sin(t.yaw)*t.speed*e,u=t.z+Math.cos(t.yaw)*t.speed*e;return this.free(h,u,.25*t.scale)?(t.x=h,t.z=u):t.speed=0,!0}updateDeer(t,e){let n=this.U.uNight.value>.6;for(let r of this.deer){if(r.state!=="run"&&r.lie<.5&&this.nearEye(r.x,r.z,5.5)){let u=this.sc.camera.position,f=Math.atan2(r.x-u.x,r.z-u.z),d=null;for(let g of[0,.5,-.5,1,-1,1.5,-1.5]){let v=r.x+Math.sin(f+g)*14,m=r.z+Math.cos(f+g)*14;if(this.walkable(v,m)){d=[v,m];break}}d&&(r.state="run",r.tx=d[0],r.tz=d[1],r.t=8)}else r.state==="lie"&&r.lie>.5&&this.nearEye(r.x,r.z,4)&&(r.state="look",r.t=1);r.t-=t;let a=0,o=0,l=0;r.state==="graze"?(a=1,Math.sin(e*.7+r.ph)>.92&&(o=.12)):r.state==="look"?(a=0,r.headGoal=Math.sin(e*.5+r.ph)*.8):r.state==="lie"?(l=1,a=.15,r.headGoal=Math.sin(e*.13+r.ph)*.9):r.state==="walk"?(o=.7,a=.05,Math.hypot(r.tx-r.x,r.tz-r.z)<.5&&(r.t=0)):r.state==="run"&&(o=4.2,a=0,Math.hypot(r.tx-r.x,r.tz-r.z)<1&&(r.t=0)),o>.3?this.step(r,t,o)||(r.t=0):o>0?(r.tx=r.x+Math.sin(r.yaw)*2,r.tz=r.z+Math.cos(r.yaw)*2,this.step(r,t,o)||(r.yaw+=t*.6)):r.speed=$n(r.speed,0,t*5),r.lie>.05&&l<.5&&(r.speed=0),r.t<=0&&(r.state==="run"?(r.state="look",r.t=3+this.rand()*3,r.headGoal=0):this.decide(r,n)),r.neck=$n(r.neck,a,t*2.2),r.lie=$n(r.lie,l,t*1.1),r.head=$n(r.head,r.state==="look"||r.state==="lie"?r.headGoal:0,t*2.5),r.run=$n(r.run,r.state==="run"?1:0,t*5),r.stride=Math.min(1,r.speed/.7),r.ph+=t*(r.run>.5?r.speed*2.6:r.speed*7.5),r.earT-=t,r.earT<0&&(r.earT=1+this.rand()*5,r.ear=1),r.ear=$n(r.ear,0,t*6),r.tail=.3*Math.max(0,Math.sin(e*9+r.ph))*(r.state==="graze"?1:0)+r.run*.9,r.nod=r.state==="graze"?.12*Math.sin(e*2.3+r.ph):0;let c=this.sc.groundY(r.x+Math.sin(r.yaw)*.4,r.z+Math.cos(r.yaw)*.4),h=this.sc.groundY(r.x-Math.sin(r.yaw)*.4,r.z-Math.cos(r.yaw)*.4);r.pitch=Math.atan2(h-c,.8)*.8+r.neck*.08+r.run*.05*Math.sin(r.ph*1)}let s=this.D.at;this.deer.forEach((r,a)=>{s.iPos.set([r.x,this.sc.groundY(r.x,r.z)-.02,r.z,r.yaw],a*4),s.iPose.set([r.neck,r.ph,r.stride,r.lie],a*4),s.iPose2.set([r.pitch,r.nod,r.tail,r.run],a*4),s.iMisc.set([r.head,r.ear,r.scale,r.kind],a*4)}),this.D.geo.instanceCount=this.deer.length;for(let r of["iPos","iPose","iPose2","iMisc"])this.D.geo.attributes[r].needsUpdate=!0}updateBirds(t,e,n){let s=this.U.uNight.value>.4,r=this.rand;if(this.birdWait-=t,this.birdWait<=0&&!s&&this.score>=3){let l=n>=6&&n<9||n>=16&&n<19,c=n>=11&&n<14,h=(l?35:c?80:60)*(this.score>=30?.6:1);this.birdWait=Math.max(12,h*(.2+1.6*r())),this.startFlock()}let a=0,o=this.B.at;for(let l of this.flocks){l.t+=t;let c=l.t*l.v,h=l.x0+l.dx*c-l.dz*Math.sin(l.t*l.bend)*4,u=l.z0+l.dz*c+l.dx*Math.sin(l.t*l.bend)*4,f=Math.atan2(l.dx,l.dz)+Math.cos(l.t*l.bend)*l.bend*.6,d=l.t%6>4.2;for(let g of l.b){if(a>=40)break;let v=Math.sin(l.t*.7+g.ph)*g.lag,m=g.ox*Math.cos(f)+(g.oz-v)*Math.sin(f),p=-g.ox*Math.sin(f)+(g.oz-v)*Math.cos(f);g.ph+=t*g.rate*(d?.15:1);let x=d?.12:Math.sin(g.ph)*.95;o.iPos.set([h+m,l.y+g.oy+Math.sin(l.t*1.3+g.ph)*.15,u+p,f],a*4),o.iFly.set([x,-Math.sin(l.t*l.bend)*l.bend*.5,l.scale,g.shade],a*4),a++}}this.flocks=this.flocks.filter(l=>l.t*l.v<l.len),this.B.geo.instanceCount=a,this.B.geo.attributes.iPos.needsUpdate=!0,this.B.geo.attributes.iFly.needsUpdate=!0}startFlock(){let t=this.rand,e=this.sc.cam,n=[20,8,18,20,16,8,5,3,2],s=t()*100,r=1;for(let x=0,_=0;x<9;x++)if(_+=n[x],s<_){r=x+1;break}this.score<10&&(r=Math.min(r,2));let a=-Math.sin(e.yaw),o=-Math.cos(e.yaw),l=6+30*t()*t(),c=e.tx+a*(l-e.dist*.5),h=e.tz+o*(l-e.dist*.5),u=t()<.5?1:-1,f=Math.atan2(o,a)+u*Math.PI/2+(t()-.5)*.8,d=Math.cos(f),g=Math.sin(f),v=70+e.dist,m=Math.max(this.sc.groundY(c,h),this.sc.surfaceY(c,h))+5+t()*9+e.dist*.15,p=[];for(let x=0;x<r;x++){let _=Math.ceil(x/2),y=x%2?1:-1;p.push({ox:_*.55*y+(t()-.5)*.2,oz:-_*.6+(t()-.5)*.2,oy:(t()-.5)*.4,ph:t()*Mi,rate:15+t()*6,lag:t()<.2?.6:.1,shade:t()})}this.flocks.push({x0:c-d*v/2,z0:h-g*v/2,dx:d,dz:g,y:m,v:6+t()*3,t:0,len:v,bend:(t()-.5)*.25,scale:.9+t()*.3,b:p})}callBirds(){this.birdWait=0}findPonds(){let t=this.sc.land;if(this.koi=[],!t)return;let e=Math.ceil(t.NX*.5),n=Math.ceil(t.NZ*.5),s=new Uint8Array(e*n),r=this.rand,a=(o,l)=>{let c=this.sc.at(o,l);return!c||c.templ<0||c.sw>=-.05?!1:this.sc.surfaceY(o,l)-this.sc.groundY(o,l)>.32};for(let o=0;o<n;o++)for(let l=0;l<e;l++){if(s[o*e+l])continue;let c=t.x0+l+.5,h=t.z0+o+.5;if(s[o*e+l]=1,!a(c,h))continue;let u=[[l,o]],f=[[l,o]];for(;f.length&&u.length<4e3;){let[g,v]=f.pop();for(let[m,p]of[[1,0],[-1,0],[0,1],[0,-1]]){let x=g+m,_=v+p;x<0||_<0||x>=e||_>=n||s[_*e+x]||(s[_*e+x]=1,a(t.x0+x+.5,t.z0+_+.5)&&(u.push([x,_]),f.push([x,_])))}}if(u.length<8)continue;let d=Math.min(9,Math.max(2,Math.round(u.length/14)));for(let g=0;g<d&&this.koi.length<80;g++){let[v,m]=u[Math.floor(r()*u.length)];this.koi.push({x:t.x0+v+.5,z:t.z0+m+.5,yaw:r()*Mi,turn:0,v:.25,vGoal:.3,ph:r()*Mi,seed:r(),scale:.9+r()*.55,dep:.09+r()*.1,rest:0})}}this.deep=a}updateKoi(t){let e=this.rand,n=this.K.at,s=this.sc;this.koi.forEach((r,a)=>{r.turn+=(e()-.5)*t*2,r.turn*=Math.pow(.4,t),e()<t*.08&&(r.vGoal=e()<.25?.04:.2+e()*.35);let o=.45*r.scale+.3;if(!this.deep(r.x+Math.sin(r.yaw)*o,r.z+Math.cos(r.yaw)*o)){let u=this.deep(r.x+Math.sin(r.yaw+.9)*o,r.z+Math.cos(r.yaw+.9)*o);r.turn=(u?1:-1)*1.6,r.v*=.9}r.yaw+=r.turn*t,r.v=$n(r.v,r.vGoal,t*.8);let l=r.x+Math.sin(r.yaw)*r.v*t,c=r.z+Math.cos(r.yaw)*r.v*t;this.deep(l,c)?(r.x=l,r.z=c):r.yaw+=2.5*t,r.ph+=t*(3+r.v*14);let h=Math.max(s.surfaceY(r.x,r.z)-r.dep,s.groundY(r.x,r.z)+.06);n.iPos.set([r.x,h,r.z,r.yaw],a*4),n.iSwim.set([r.ph,.4+r.v*1.6+Math.abs(r.turn)*.3,r.scale,r.seed],a*4)}),this.K.geo.instanceCount=this.koi.length,this.K.geo.attributes.iPos.needsUpdate=!0,this.K.geo.attributes.iSwim.needsUpdate=!0}update(t,e,n){this.sc.land&&(this.updateDeer(t,e),this.updateBirds(t,e,n),this.updateKoi(t))}count(){return{deer:this.deer.length,birds:this.flocks.reduce((t,e)=>t+e.b.length,0),koi:this.koi.length}}};var Ss=.5;function Es(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function ex(i,t,e){let n={};for(let[s,r]of e){let a=new Float32Array(t*r);i.setAttribute(s,new Oe(a,r)),n[s]=a}return i.instanceCount=0,n}function nx(){let i=[],t=[],e=[0,.4,.7,.72,.9,.92,1];for(let s=0;s<7;s++){let r=i.length/3;for(let a of e)i.push(-1,a,s,1,a,s);for(let a=0;a<e.length-1;a++){let o=r+a*2;t.push(o,o+1,o+3,o,o+3,o+2)}}let n=new Be;return n.setAttribute("position",new Bt(i,3)),n.setIndex(t),n}var ix=`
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
}`,sx=`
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
}`;function rx(){let i=[0,0,0,0,0],t=16,e=[];for(let a=0;a<=t;a++){let o=.32+a/t*(Math.PI*2-.64);i.push(Math.cos(o),0,Math.sin(o),1,o)}for(let a=1;a<=t;a++)e.push(0,a+1,a);let n=new Be,s=[],r=[];for(let a=0;a<i.length;a+=5)s.push(i[a],i[a+1],i[a+2]),r.push(i[a+3],i[a+4]);return n.setAttribute("position",new Bt(s,3)),n.setAttribute("aR",new Bt(r,2)),n.setIndex(e),n}var ax=`
attribute vec2 aR; attribute vec4 iPos; attribute vec4 iP;   // x, y, z, turn; radius, seed, flower, tint
varying vec2 vL; varying float vRim; varying vec3 vW; varying float vD; varying vec2 vS;
void main(){
  float c = cos(iPos.w), s = sin(iPos.w);
  vec2 q = position.xz * iP.x;
  float bob = sin(uTime * 0.9 + iP.y * 30.0) * 0.006;
  vec3 p = vec3(iPos.x + c * q.x - s * q.y, iPos.y + bob + position.y + aR.x * 0.004, iPos.z + s * q.x + c * q.y);
  vL = position.xz; vRim = aR.x; vS = iP.yw; vW = p;
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,ox=`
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
}`;function lx(){let i=[],t=[],e=[],n=(a,o,l,c)=>(i.push(a,o,l),t.push(c),i.length/3-1);for(let a=0;a<16;a++){let o=a>=8,l=a%8/8*Math.PI*2+(o?.39:0),c=o?.07:.095,h=o?.075:.05,u=o?.022:.028,f=Math.cos(l),d=Math.sin(l),g=n(-d*u*.4,.005,f*u*.4,0),v=n(d*u*.4,.005,-f*u*.4,0),m=n(f*c*.6-d*u,h*.55,d*c*.6+f*u,.6),p=n(f*c*.6+d*u,h*.55,d*c*.6-f*u,.6),x=n(f*c,h,d*c,1);e.push(g,v,p,g,p,m,m,p,x)}let s=n(0,.03,0,2);for(let a=0;a<6;a++){let o=a/6*Math.PI*2,l=(a+1)/6*Math.PI*2;e.push(s,n(Math.cos(l)*.02,.025,Math.sin(l)*.02,2),n(Math.cos(o)*.02,.025,Math.sin(o)*.02,2))}let r=new Be;return r.setAttribute("position",new Bt(i,3)),r.setAttribute("aT",new Bt(t,1)),r.setIndex(e),r}var cx=`
attribute float aT; attribute vec4 iPos; attribute vec4 iP;   // x, y, z, turn; size, seed, pink, -
varying float vT; varying float vPink; varying vec3 vW; varying float vD; varying vec3 vN;
void main(){
  float c = cos(iPos.w), s = sin(iPos.w);
  vec3 q = position * iP.x;
  float bob = sin(uTime * 0.9 + iP.y * 30.0) * 0.006;
  vec3 p = vec3(iPos.x + c * q.x - s * q.z, iPos.y + bob + q.y, iPos.z + s * q.x + c * q.z);
  vT = aT; vPink = iP.z; vW = p; vN = normalize(vec3(c * position.x - s * position.z, 0.6, s * position.x + c * position.z));
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,hx=`
varying float vT; varying float vPink; varying vec3 vW; varying float vD; varying vec3 vN;
void main(){
  if (vW.y < uClipY || uDepthPass > 0.5) discard;
  vec3 tip = vPink > 0.5 ? vec3(0.96, 0.62, 0.74) : vec3(0.98, 0.97, 0.92), base = vPink > 0.5 ? vec3(0.92, 0.82, 0.86) : vec3(0.9, 0.92, 0.78);
  vec3 c = vT > 1.5 ? vec3(1.0, 0.82, 0.25) : mix(base, tip, vT);
  vec3 col = shade(c, normalize(vN), 1.0, shadowAt(vW, vec3(0.0, 1.0, 0.0))) + c * lampAt(vW, vec3(0.0, 1.0, 0.0), gl_FragCoord.xy);
  gl_FragColor = vec4(fogit(col, vD), 0.0);
}`;function ux(){let i=[],t=[];for(let n=0;n<4;n++){let s=i.length/3;for(let r=0;r<=5;r++)i.push(-1,r/5,n,1,r/5,n);for(let r=0;r<5;r++){let a=s+r*2;t.push(a,a+1,a+3,a,a+3,a+2)}}let e=new Be;return e.setAttribute("position",new Bt(i,3)),e.setIndex(t),e}var fx=`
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
}`,dx=`
varying float vT; varying float vB; varying vec3 vW; varying float vD;
void main(){
  if (vW.y < uClipY || uDepthPass > 0.5) discard;
  vec3 c = mix(vec3(0.10, 0.24, 0.14), mix(vec3(0.24, 0.42, 0.18), vec3(0.36, 0.40, 0.16), vB), vT);
  vec3 col = shade(c, vec3(0.0, 1.0, 0.0), 0.6 + 0.4 * vT, 1.0);
  gl_FragColor = vec4(fogit(col, vD), 1.0);
}`,ma=class{constructor(t,e,n){this.sc=t;let s=(a,o,l,c,h,u={})=>{let f=ex(a,c,h),d=new ie(a,new ae(Object.assign({uniforms:e,vertexShader:n+o,fragmentShader:n+l,side:Ee},u)));return d.frustumCulled=!1,t.scene.add(d),{geo:a,at:f,m:d,cap:c}},r=[["iPos",4],["iP",4]];this.reeds=s(nx(),ix,sx,9e3,r),this.pads=s(rx(),ax,ox,6e3,r),this.flow=s(lx(),cx,hx,800,r),this.weed=s(ux(),fx,dx,6e3,r)}bodies(){let t=this.sc.land,e=t.NX,n=t.NZ,s=new Uint8Array(e*n),r=[],a=o=>t.S[o*5+2];for(let o=0;o<e*n;o++){if(s[o]||a(o)>=-.02||t.templ[o]<0)continue;let l=[o],c=[];s[o]=1;let h=0;for(;l.length;){let u=l.pop();c.push(u),a(u)<-.6&&h++;for(let f of[1,-1,e,-e]){let d=u+f;d<0||d>=e*n||s[d]||a(d)>=-.02||(s[d]=1,l.push(d))}}h>=10&&r.push(c)}return r}build(){let t=this.sc.land,e=t.NX,n=this;for(let r of[this.reeds,this.pads,this.flow,this.weed])r.n=0;if(!t)return;let s=(r,a,o)=>{r.n>=r.cap||(r.at.iPos.set(a,r.n*4),r.at.iP.set(o,r.n*4),r.n++)};for(let r of this.bodies())for(let a of r){let o=a%e,l=(a-o)/e,c=t.S[a*5+2],h=t.x0+o*Ss,u=t.z0+l*Ss,f=Es(o,l,1),d=Es(o,l,2),g=Es(o,l,3),v=Es(o,l,4),m=t.surf[a],p=t.H[a],x=m-p,_=Math.abs(t.surf[Math.min(a+1,e*t.NZ-1)]-m)+Math.abs(t.surf[Math.min(a+e,e*t.NZ-1)]-m)<.02,y=Es(o>>4,l>>4,9),P=Es(o>>3,l>>3,7);if(c>-.6&&c<-.04&&f<.22+.55*y*y){let S=(d-.5)*Ss,E=(g-.5)*Ss;s(this.reeds,[h+S,this.sc.groundY(h+S,u+E)-.05,u+E,v*6.28],[Math.max(.6,x+.55)*(.8+.5*d),g,v<.35?1:0,0])}else if(_&&c<-.7&&P>.45&&f<.55*(P-.45)/.55+.08){let S=.12+.12*d,E=(g-.5)*.3,A=(v-.5)*.3;s(this.pads,[h+E,m+.012,u+A,f*40],[S,g,0,v]),d>.82&&s(this.flow,[h+E,m+.016,u+A,g*6.28],[.8+S*1.6,v,f>.5?1:0,0])}else c<-.45&&x>.35&&f>.94-.08*y&&s(this.weed,[h+(d-.5)*Ss,p-.03,u+(g-.5)*Ss,v*6.28],[Math.min(.85,x-.15)*(.6+.4*d),g,0,0])}for(let r of[this.reeds,this.pads,this.flow,this.weed])r.geo.instanceCount=r.n,r.geo.attributes.iPos.needsUpdate=!0,r.geo.attributes.iP.needsUpdate=!0}count(){return{reeds:this.reeds.n,pads:this.pads.n,flowers:this.flow.n,weed:this.weed.n}}meshes(){return[this.reeds.m,this.pads.m,this.flow.m,this.weed.m]}};var fu=/cherry|plum|peach|sakura|almond|apple|magnolia|blossom|crab|pear|wisteria|redbud|dogwood|jacaranda/i,du=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],px=`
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
}`,mx=`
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
}`,ga=class{constructor(t,e,n,s=1200){this.sc=t,this.cap=s;let r=new Be;r.setAttribute("aC",new Bt([-1,-1,1,-1,1,1,-1,1],2)),r.setAttribute("position",new Bt(new Array(12).fill(0),3)),r.setIndex([0,1,2,0,2,3]),this.A=new Float32Array(s*4),this.B=new Float32Array(s*4),this.C=new Float32Array(s*3),r.setAttribute("iA",new Oe(this.A,4)),r.setAttribute("iB",new Oe(this.B,4)),r.setAttribute("iCol",new Oe(this.C,3)),r.instanceCount=0,this.geo=r,this.mesh=new ie(r,new ae({uniforms:e,vertexShader:n+px,fragmentShader:n+mx,side:Ee})),this.mesh.frustumCulled=!1,t.scene.add(this.mesh),this.at=null,this.night=-1}follow(t,e,n,s){let r=this.sc;if(!r.land)return;let a=Math.max(8,Math.min(30,n*.8)),o=s?1:0;if(this.at&&Math.hypot(this.at[0]-t,this.at[1]-e)<a*.3&&Math.abs(this.at[2]-a)<4&&this.night===o)return;this.at=[t,e,a],this.night=o;let l=Math.random,c=[];for(let[f,d]of r.plants.all()){let g=f.pos[d*3],v=f.pos[d*3+2];if(Math.hypot(g-t,v-e)>a)continue;let m=r.species[f.sp];m.shrub&&!fu.test(m.name||"")||c.push([g,f.pos[d*3+1],v,m.height*f.scale[d],m])}let h=0,u=(f,d,g)=>{h>=this.cap||(this.A.set(f,h*4),this.B.set(d,h*4),this.C.set(g,h*3),h++)};for(let[f,d,g,v,m]of c){let p=fu.test(m.name||""),x=p?Math.min(26,6+v*4):l()<.45?1+v*.5:0;for(let _=0;_<x;_++){let y=l()*6.28,P=Math.sqrt(l())*Math.max(.6,v*.35),S=d+v*(.45+.4*l()),E=p&&m.ramp[1]?du(m.ramp[1][1]):du(m.ramp[0][l()<.5?0:1]);!p&&l()<.3&&(E[0]=Math.min(1,E[0]+.35),E[1]=Math.min(1,E[1]+.1),E[2]*=.6),u([f+Math.cos(y)*P,S,g+Math.sin(y)*P,S-d+.1],[l(),p?7+l()*5:9+l()*7,p?1:0,p?.016+l()*.008:.024+l()*.012],E)}}for(let f=0;f<(s?90:70)&&h<this.cap;f++){let d=l()*6.28,g=Math.sqrt(l())*a,v=t+Math.cos(d)*g,m=e+Math.sin(d)*g,p=r.at(v,m);if(!p||p.templ<0||p.sw<-.3)continue;let x=r.groundY(v,m)+(s?.3+l()*1.2:.6+l()*2);u([v,x,m,0],[l(),1,s?3:2,s?.03:.008],s?[.75,1,.35]:[.95,.9,.7])}this.geo.instanceCount=h;for(let f of["iA","iB","iCol"])this.geo.attributes[f].needsUpdate=!0}};var Ql=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function pu(i){return nr(i)}function nr(i){let t=i>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function gx(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}var mu=new D(-.55,.62,-.45).normalize(),un=`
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
`,In=2048,Ie=.5,Ts=16;function vx(i){let t=i.tiles(),e=1e9,n=1e9,s=-1e9,r=-1e9;for(let S of t)e=Math.min(e,S.gx),n=Math.min(n,S.gz),s=Math.max(s,S.gx),r=Math.max(r,S.gz);let a=e*32-Ts,o=n*32-Ts,l=Math.round(((s-e+1)*32+2*Ts)/Ie)+1,c=Math.round(((r-n+1)*32+2*Ts)/Ie)+1,h=i.sample(a,o,l,c,Ie),u=l*c,f=new Float32Array(u),d=new Float32Array(u),g=new Int8Array(u),v=new Float32Array(u),m=new Map(t.map(S=>[S.i,S.templ]));for(let S=0;S<c;S++)for(let E=0;E<l;E++){let A=S*l+E,b=i.tileAt(a+E*Ie,o+S*Ie);g[A]=b>=0?m.get(b):-1}let p=new Int32Array(u);for(let S=0;S<u;S++)v[S]=g[S]>=0?0:1e9,p[S]=S;let x=Ie,_=Ie*1.414,y=(S,E,A)=>{v[E]+A<v[S]&&(v[S]=v[E]+A,p[S]=p[E])};for(let S=0;S<c;S++)for(let E=0;E<l;E++){let A=S*l+E;E>0&&y(A,A-1,x),S>0&&(y(A,A-l,x),E>0&&y(A,A-l-1,_),E<l-1&&y(A,A-l+1,_))}for(let S=c-1;S>=0;S--)for(let E=l-1;E>=0;E--){let A=S*l+E;E<l-1&&y(A,A+1,x),S<c-1&&(y(A,A+l,x),E<l-1&&y(A,A+l+1,_),E>0&&y(A,A+l-1,_))}let P=1e9;for(let S=0;S<u;S++)g[S]>=0&&(P=Math.min(P,h[S*5]));for(let S=0;S<u;S++){let E=h[S*5],A=h[S*5+2];if(g[S]<0){let M=p[S],C=Ql(0,Ts*.8,v[S]),I=S%l,k=S/l|0,z=Math.sin(I*.9)*Math.sin(k*.7)+.5*Math.sin(I*2.3+k*1.7);E=Math.max(h[M*5],P)*(1-C)+(P-7)*C+z*.5*C*(1-C)*4,A=Math.max(1,h[M*5+2]),h[S*5]=E,h[S*5+2]=A,h[S*5+1]=h[M*5+1],h[S*5+3]=Math.max(1,h[M*5+3]),h[S*5+4]=Math.max(h[M*5+4],C*.8)}d[S]=E;let b=E;A<0?b-=Math.min(2.4,.12+.62*-A):A<.3&&(b-=.08*(1-A/.3)),f[S]=b}return{tiles:t,x0:a,z0:o,NX:l,NZ:c,S:h,H:f,surf:d,templ:g,dOut:v,minTileH:P}}function xx(i,t,e,n){let{NX:s,NZ:r}=i,a=t[n*s+Math.max(0,e-1)],o=t[n*s+Math.min(s-1,e+1)],l=t[Math.max(0,n-1)*s+e],c=t[Math.min(r-1,n+1)*s+e];return new D(a-o,4*Ie,l-c).normalize()}function yx(i,t){let{NX:e,NZ:n,x0:s,z0:r,S:a,H:o,templ:l,dOut:c}=i,h=e*n,u=new Float32Array(h*3),f=new Float32Array(h*3),d=new Float32Array(h*4),g=new Float32Array(h*3);for(let x=0;x<n;x++)for(let _=0;_<e;_++){let y=x*e+_;u.set([s+_*Ie,o[y],r+x*Ie],y*3);let P=xx(i,o,_,x);f.set([P.x,P.y,P.z],y*3),d.set([a[y*5+1],a[y*5+2],a[y*5+3],a[y*5+4]],y*4),g.set([l[y],c[y],a[y*5]],y*3)}let v=[];for(let x=0;x<n-1;x++)for(let _=0;_<e-1;_++){let y=x*e+_;Math.min(c[y],c[y+1],c[y+e],c[y+e+1])>Ts-.5||v.push(y,y+e,y+1,y+1,y+e,y+e+1)}let m=new De;m.setAttribute("position",new we(u,3)),m.setAttribute("normal",new we(f,3)),m.setAttribute("aGround",new we(d,4)),m.setAttribute("aExt",new we(g,3)),m.setIndex(v);let p=new ae({uniforms:t,vertexShader:`
      attribute vec4 aGround; attribute vec3 aExt;
      varying vec4 vG; varying vec3 vE; varying vec3 vN; varying vec3 vW; varying float vD;
      void main(){ vG = aGround; vE = aExt; vN = normal; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
        vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:un+`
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
      }`});return new ie(m,p)}function _x(i,t){let{NX:e,NZ:n,x0:s,z0:r,S:a,H:o,surf:l}=i,c=e*n,h=new Float32Array(c*3),u=new Float32Array(c*4);for(let m=0;m<n;m++)for(let p=0;p<e;p++){let x=m*e+p,_=a[x*5+2],y=_<0?l[x]:l[x]-.06,P=k=>a[k*5+2]<.02?l[k]:l[x],S=P(m*e+Math.max(0,p-1)),E=P(m*e+Math.min(e-1,p+1)),A=P(Math.max(0,m-1)*e+p),b=P(Math.min(n-1,m+1)*e+p),M=S-E,C=A-b,I=Math.hypot(M,C);h.set([s+p*Ie,y,r+m*Ie],x*3),u.set([Math.max(0,l[x]-o[x]),_,I>.001?M/I*Math.min(1,I*3):0,I>.001?C/I*Math.min(1,I*3):0],x*4)}let f=[];for(let m=0;m<n-1;m++)for(let p=0;p<e-1;p++){let x=m*e+p;Math.min(a[x*5+2],a[(x+1)*5+2],a[(x+e)*5+2],a[(x+e+1)*5+2])>=0||f.push(x,x+e,x+1,x+1,x+e,x+e+1)}let d=new De;d.setAttribute("position",new we(h,3)),d.setAttribute("aW",new we(u,4)),d.setIndex(f);let g=new ae({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 aW; uniform mat4 uReflMat;
      varying vec4 vA; varying vec3 vW; varying float vD; varying vec4 vR;
      void main(){ vA = aW; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vR = uReflMat * w;
        vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:un+`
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
      }`}),v=new ie(d,g);return v.renderOrder=2,v}function Mx(i,t){let e=new zi(4e3,4e3,1,1);e.rotateX(-Math.PI/2);let n=new ae({uniforms:t,transparent:!1,vertexShader:"varying vec3 vW; varying float vD; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }",fragmentShader:un+`varying vec3 vW; varying float vD;
      void main(){
        if (vW.y < uClipY) discard;
        vec2 p = vW.xz * 0.04 + vec2(uTime * 0.01, uTime * 0.004);
        float c = vnoise(p) * 0.6 + vnoise(p * 2.7) * 0.3 + vnoise(p * 6.1) * 0.1;
        vec3 col = mix(uFogCol * 0.86, uFogCol * 1.06, smoothstep(0.35, 0.75, c));
        col = mix(col, uSunCol * 0.5 + uFogCol * 0.6, smoothstep(0.7, 0.9, c) * 0.4);
        gl_FragColor = vec4(fogit(col, vD * 0.6), 1.0);
      }`}),s=new ie(e,n);return s.position.set(i.x0+i.NX*Ie/2,i.minTileH-1.4,i.z0+i.NZ*Ie/2),s.renderOrder=0,s}function wx(i){let t=new Ks(900,32,16),e=new ae({uniforms:i,side:Ke,depthWrite:!1,vertexShader:"varying vec3 vP; void main(){ vP = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`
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
        gl_FragColor = vec4(c, 1.0); }`}),n=new ie(t,e);return n.frustumCulled=!1,n.renderOrder=-1,n}var va=38*Math.PI/180,ya=new D(0,Math.sin(va),Math.cos(va)),gu=new D(0,.27,0).addScaledVector(ya,.05),As=gu.clone().addScaledVector(ya,.115);function bx(i){let t=new ci,e=new Wt(.13,.14,.15),n=new Wt(.46,.45,.42),s=new Wt(1,.86,.62),r=(v,m,p)=>new ce().makeTranslation(v,m,p).multiply(new ce().makeRotationX(Math.PI/2-va)),a=gu,o=As,c=[[new mi(.018,.012,.3,6),e,jl(0,.1,0),0],[new Ks(.035,8,6),n,jl(0,.255,0),0],[new mi(.068,.058,.22,16),e,r(a.x,a.y,a.z),0],[new mi(.074,.074,.025,16),n,r(o.x,o.y,o.z).multiply(jl(0,-.012,0)),0],[new mi(.058,.058,.006,16),s,r(o.x,o.y,o.z),1]].map(([v,m,p,x])=>{let _=v.toNonIndexed();_.applyMatrix4(p),_.computeVertexNormals();let y=_.attributes.position.count,P=new Float32Array(y*3),S=new Float32Array(y);for(let E=0;E<y;E++)P.set([m.r,m.g,m.b],E*3),S[E]=x;return _.setAttribute("color",new we(P,3)),_.setAttribute("glow",new we(S,1)),_}),h=Sx(c),u=new ie(h,new ae({uniforms:i,vertexShader:`attribute vec3 color; attribute float glow; varying vec3 vC; varying vec3 vN; varying float vG; varying vec3 vW; varying float vD;
      void main(){ vC = color; vG = glow; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:un+`uniform float uLampOn; varying vec3 vC; varying vec3 vN; varying float vG; varying vec3 vW; varying float vD;
      void main(){ if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
        vec3 N = normalize(vN), c = shade(vC, N, 1.0, 1.0);
        c += vC * 0.6 * uLampCol * max(N.z, 0.0) * 0.3;                    // the lamp's own spill on its pole
        if (vG > 0.5) c = mix(vC * 0.35, vec3(1.0, 0.95, 0.82), uLampOn);   // the glowing face
        gl_FragColor = vec4(fogit(c, vD), 1.0); }`}));t.add(u);let f=new ie(new zi(1.6,1.6),new ae({uniforms:i,transparent:!0,depthWrite:!1,blending:Hs,vertexShader:"varying vec2 vU; void main(){ vU = uv * 2.0 - 1.0; vec4 c = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); c.xy += position.xy; gl_Position = projectionMatrix * c; }",fragmentShader:`uniform vec3 uLampCol; uniform float uDepthPass; uniform float uSoft; varying vec2 vU;
      float bayer(vec2 p){ vec2 q = mod(floor(p), 4.0); int i = int(q.x) + int(q.y) * 4; int m[16] = int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5); return (float(m[i]) + 0.5) / 16.0; }
      void main(){ if (uDepthPass > 0.5) discard; float r = length(vU); float a = pow(max(0.0, 1.0 - r), 2.2) * 0.55;
        if (uSoft < 0.5) a = floor(a * 5.0 + bayer(gl_FragCoord.xy)) / 5.0;
        gl_FragColor = vec4(uLampCol * a * 0.6, 1.0); }`}));f.position.copy(As).addScaledVector(ya,.03),f.scale.setScalar(.45),f.renderOrder=5,t.add(f);let d=new mi(.55,.05,1.6,24,1,!0);d.translate(0,.8,0),d.applyMatrix4(new ce().makeTranslation(As.x,As.y,As.z).multiply(new ce().makeRotationX(Math.PI/2-va)));let g=new ie(d,new ae({uniforms:i,transparent:!0,depthWrite:!1,blending:Hs,side:Ee,vertexShader:"varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vN = normalize(normalMatrix * normal); vec4 v = modelViewMatrix * vec4(position, 1.0); vV = normalize(-v.xyz); gl_Position = projectionMatrix * v; }",fragmentShader:`uniform vec3 uLampCol; uniform float uDepthPass; varying float vY; varying vec3 vN; varying vec3 vV;
      void main(){ if (uDepthPass > 0.5) discard; float rim = pow(abs(dot(normalize(vN), vV)), 2.0);
        float a = rim * pow(1.0 - vY, 1.3) * 0.11; gl_FragColor = vec4(uLampCol * a, 1.0); }`}));return g.renderOrder=4,t.add(g),t.visible=!1,t}function Sx(i){let t=i.reduce((n,s)=>n+s.attributes.position.count,0),e=new De;for(let n of Object.keys(i[0].attributes)){let s=i[0].attributes[n].itemSize,r=new Float32Array(t*s),a=0;for(let o of i)r.set(o.attributes[n].array,a),a+=o.attributes[n].array.length;e.setAttribute(n,new we(r,s))}return e}function Ex(i,t,e,n,s,r){let a=i.index?i.toNonIndexed():i;s&&a.applyMatrix4(s),a.computeVertexNormals();let o=a.attributes.position.count,l=new Float32Array(o*3),c=new Float32Array(o);for(let h=0;h<o;h++){let u=r?r(a,h):t;l.set([u.r,u.g,u.b],h*3);let f=a.attributes.position.getY(h);c[h]=n==null?0:Math.max(0,(f-e)/(n-e))}return a.setAttribute("color",new we(l,3)),a.setAttribute("sway",new we(c,1)),a}var jl=(i,t,e,n=1,s=1,r=1)=>new ce().compose(new D(i,t,e),new Cn,new D(n,s,r)),C1=new Wt(.36,.26,.19);function Tx(i,t){let e=new ea(1,2),n=nr(i),s=e.attributes.position,r=.85+n()*.5,a=.8+n()*.45,o=.5+n()*.3,l=.35+n()*.3,c=.2+n()*.35,h=[n()*9,n()*9,n()*9],u=new D,f=(x,_,y)=>Math.sin(x*2.1+h[0])*Math.sin(_*2.3+h[1])*Math.sin(y*1.9+h[2])*.6+Math.sin(x*4.7+h[1])*Math.sin(y*5.1+h[2])*.25;for(let x=0;x<s.count;x++){u.fromBufferAttribute(s,x);let _=1+.22*f(u.x,u.y,u.z),y=u.x*_*r,P=u.y*_*o,S=u.z*_*a;P>c*o+.2&&(P=c*o+.2+(P-c*o-.2)*l),P<-.1&&(P=-.1+(P+.1)*.25),s.setXYZ(x,y,P,S)}let d=.48+n()*.1,g=n()*.04,v=new Wt(.4,.52,.25),m=new Wt(.7,.69,.55);return Ex(e,null,0,null,null,(x,_)=>{let y=x.attributes.position,P=Math.floor(_/3)*3,S=P/3,E=new D().fromBufferAttribute(y,P),A=new D().fromBufferAttribute(y,P+1),b=new D().fromBufferAttribute(y,P+2),M=A.clone().sub(E).cross(b.clone().sub(E)).normalize(),C=(E.y+A.y+b.y)/3,I=gx(S,i,3),k=d*(.93+I*.12)+.08*Math.max(0,M.y)-.06*Math.max(0,-C*4),z=new Wt(k+g,k+g*.6,k-.01);return t&&M.y>.5&&I<.75?z.lerp(v,.55+.35*M.y):M.y>.2&&I>.88&&z.lerp(m,.6),z})}var Ax=`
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
}`,Rx=`
varying vec3 vC; varying vec3 vN; varying float vD; varying float vFade; varying float vAo; varying vec3 vW;
void main(){
  if (vW.y < uClipY) discard;
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  if (vFade < 0.999 && bayer(gl_FragCoord.xy) > vFade) discard;   // see-through by pixel dither
  vec3 N = normalize(vN);
  vec3 c = shade(vC, N, vAo, shadowAt(vW, N)) + vC * lampAt(vW, N, gl_FragCoord.xy);
  gl_FragColor = vec4(fogit(c, vD), 1.0);
}`,tc=class{constructor(t,e,n){let s=new Be;for(let a of["position","normal","color","sway"])s.setAttribute(a,t.attributes[a]);this.cap=n,this.pos=new Float32Array(n*3),this.scale=new Float32Array(n),this.rot=new Float32Array(n),this.tint=new Float32Array(n*3),this.fade=new Float32Array(n).fill(1);let r=(a,o)=>{let l=new Oe(a,o);return l.setUsage(vi),l};s.setAttribute("iPos",r(this.pos,3)),s.setAttribute("iScale",r(this.scale,1)),s.setAttribute("iRot",r(this.rot,1)),s.setAttribute("iTint",r(this.tint,3)),s.setAttribute("iFade",r(this.fade,1)),s.instanceCount=0,this.geo=s,this.n=0,this.mesh=new ie(s,new ae({uniforms:e,vertexShader:un+Ax,fragmentShader:un+Rx})),this.mesh.frustumCulled=!1}add(t,e,n,s,r,a){if(this.n>=this.cap)return-1;let o=this.n++;return this.pos.set([t,e,n],o*3),this.scale[o]=s,this.rot[o]=r,this.tint.set(a,o*3),this.fade[o]=1,this.geo.instanceCount=this.n,this.dirty(),o}dirty(){for(let t of["iPos","iScale","iRot","iTint","iFade"])this.geo.attributes[t].needsUpdate=!0}},xa=class{constructor(t,e){this.canvas=t,this.core=e,this.renderer=new Qr({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=gi,this.scene=new pi,this.camera=new We(42,1,.1,2e3),this.reflCam=new We(42,1,.1,2e3),this.reflRT=new Ge(64,64,{minFilter:Ye,magFilter:Ye}),this.post=new aa,this.style={post:!1},this.U={uTime:{value:0},uSun:{value:mu.clone()},uSunCol:{value:new Wt(1,.95,.85).multiplyScalar(.72)},uAmb:{value:new Wt(.5,.56,.66)},uFogCol:{value:new Wt(.8,.88,.95)},uFog:{value:.0038},uWind:{value:new re(.8,.6)},uClipY:{value:-1e9},uSoft:{value:0},uSkyTop:{value:new Wt(.27,.52,.88)},uSkyHor:{value:new Wt(.8,.88,.95)},uRefl:{value:this.reflRT.texture},uReflMat:{value:new ce},uReflOn:{value:1},uShadow:{value:null},uShadowMat:{value:new ce},uShadowOn:{value:1},uShadowTexel:{value:1/In},uDepthPass:{value:0},uLampPos:{value:new D},uPlant:{value:new D(1e6,1e6,.5)},uLampCol:{value:new Wt(0,0,0)},uLampOn:{value:0},uNight:{value:0},uShadowE:{value:22},uShadowRange:{value:499},uSunSize:{value:.014},uShadowN:{value:null},uShadowMatN:{value:new ce},uShadowEN:{value:6},uLightQ:{value:0},uPix:{value:0},uCloud:{value:0},uFill:{value:0},uClean:{value:0},uSunDir:{value:mu.clone()},uMoonDir:{value:new D(.3,.5,.8).normalize()}};let n=new Kn(In,In);n.type=mn,n.minFilter=n.magFilter=Fe,this.shadowRT=new Ge(In,In,{depthTexture:n,depthBuffer:!0}),this.U.uShadow.value=n;let s=new Kn(In,In);s.type=mn,s.minFilter=s.magFilter=Fe,this.shadowRTN=new Ge(In,In,{depthTexture:s,depthBuffer:!0}),this.U.uShadowN.value=s,this.sunCamN=new _s(-6,6,6,-6,1,500),this.post.share(this.U),this.blank=new ta(new Uint8Array([255,255,255,255]),1,1),this.blank.needsUpdate=!0,this.sunCam=new _s(-50,50,50,-50,1,500),this.lamp=bx(this.U),this.lampK=0,this.lampWant=0,this.scene.add(wx(this.U)),this.scene.add(this.lamp),this.plants=new ca(e,this.U,this.scene,un),this.species=this.plants.species,this.flowers=new tr(e,this.U,this.scene,un),this.grass=new ha(this.U,this.scene,un),this.life=new da(this,this.U,un),this.hours=12,this.wplants=new ma(this,this.U,un),this.parts=new ga(this,this.U,un),this.rocks=[0,1,2,3,4,5].map(r=>{let a=new tc(Tx(r*7+3,r<3),this.U,1500);return this.scene.add(a.mesh),a}),this.cam={tx:0,tz:0,ty:0,yaw:.7,pitch:.5,dist:60},this.goal={...this.cam},this.occlude=!1,this.windA=Math.random()*6.28}setWorld(t=!1){if(this.land)for(let r of this.land.meshes)this.scene.remove(r),r.geometry.dispose();let e=performance.now(),n=vx(this.core);n.meshes=[yx(n,this.U),_x(n,this.U),Mx(n,this.U)];for(let r of n.meshes)this.scene.add(r);this.land=n;for(let r of this.rocks)r.n=0,r.geo.instanceCount=0;this.scatterRocks(),this.flowers.n=0,this.scatterWildflowers(),this.life.reset(),this.wplants.build(),this.parts.at=null,this.buildMs=performance.now()-e;let s=n.tiles[0];s&&!t&&(Object.assign(this.goal,{tx:s.gx*32+16,tz:s.gz*32+16}),Object.assign(this.cam,{tx:s.gx*32+16,tz:s.gz*32+16}))}sampleGrid(t,e,n){let s=this.land;if(!s)return 0;let r=Math.min(s.NX-1.001,Math.max(0,(e-s.x0)/Ie)),a=Math.min(s.NZ-1.001,Math.max(0,(n-s.z0)/Ie)),o=Math.floor(r),l=Math.floor(a),c=r-o,h=a-l,u=s.NX,f=t[l*u+o],d=t[l*u+o+1],g=t[(l+1)*u+o],v=t[(l+1)*u+o+1];return(f+(d-f)*c)*(1-h)+(g+(v-g)*c)*h}groundY(t,e){return this.sampleGrid(this.land.H,t,e)}surfaceY(t,e){return this.sampleGrid(this.land.surf,t,e)}at(t,e){let n=this.land,s=Math.round((t-n.x0)/Ie),r=Math.round((e-n.z0)/Ie);if(s<0||r<0||s>=n.NX||r>=n.NZ)return null;let a=r*n.NX+s;return{patch:n.S[a*5+1],sw:n.S[a*5+2],sp:n.S[a*5+3],soil:n.S[a*5+4],templ:n.templ[a],dOut:n.dOut[a]}}slope(t,e){return Math.hypot(this.groundY(t+.6,e)-this.groundY(t-.6,e),this.groundY(t,e+.6)-this.groundY(t,e-.6))/(2*.6)}scatterRocks(){let t=this.land,e=nr(911),n=[1.4,1,.5,.5,1.4,.35,1.8,.25];for(let s of t.tiles){let r=n[s.templ]??1;for(let a=0;a<2600;a++){let o=s.gx*32+e()*32,l=s.gz*32+e()*32,c=this.at(o,l);if(!c||c.templ<0||c.sw<-.3||c.sp<.5)continue;let h=this.slope(o,l);if(h>.9)continue;let u=Math.max(0,c.soil)+Math.max(0,h-.35),f=(u>.25?.008+u*.03:.0012)*r,d=c.sw>-.3&&c.sw<.35;if(d&&(f+=.035*r),e()>f)continue;let g=u>.6&&e()<.2?1.2+e()*1:.25+e()*(u>.25?.8:.45),v=d?.12+e()*.22:g,m=v*(.2+e()*.2+h*.5),p=this.rocks[(s.biome===2?3:0)+Math.floor(e()*3)],x=.92+e()*.16;p.add(o,this.groundY(o,l)-m,l,v,e()*6.28,[x,x,x])}}}clearGarden(){if(this.garden)for(let t of this.garden.values())this.dropEntry(t);this.garden=new Map}dropEntry(t){if(t.h&&this.plants.remove(t.h),t.fl){for(let e of t.fl)e>=0&&(this.flowers.show[e]=0);this.flowers.geo.attributes.iShow.needsUpdate=!0}}syncGarden(t){this.garden||(this.garden=new Map);let e=new Set,n=s=>s*s*(3-2*s);for(let s of t){e.add(s.id);let r=this.garden.get(s.id),a=s.grow>=255?1:Math.min(1,s.grow/254);if(r&&(r.sp!==s.sp||r.flower!==!!(s.flags&1))&&(this.dropEntry(r),this.garden.delete(s.id),r=null),!r){let o=l=>{let c=s.seed*2654435761+l*40503+s.id*97>>>0;return c=Math.imul(c^c>>>15,2246822519)>>>0,((c^c>>>13)>>>0)/4294967296};if(r={sp:s.sp,flower:!!(s.flags&1),size:s.size,g:-1},r.flower){let l=this.core.patchSize(s.sp,s.minutes,s.seed),c=Math.round(l.n),h=Math.max(1,Math.floor(c/8)),u=pu(s.seed*31+7),f=(d,g)=>this.groundY(d,g);r.fl=this.flowers.patch(s.sp,s.x,s.z,l.r,c-2*h,f,u);for(let d=0;d<2;d++){let g=o(10+d)*6.2832,v=l.r*.35,m=this.core.flowerMix(s.sp,d+s.seed%3);r.fl.push(...this.flowers.patch(m,s.x+Math.cos(g)*v,s.z+Math.sin(g)*v,l.r*.7,h,f,u))}for(let d=r.fl.length-1;d>0;d--){let g=Math.floor(o(100+d)*(d+1));[r.fl[d],r.fl[g]]=[r.fl[g],r.fl[d]]}}else{let l=.93+o(2)*.14;r.h=this.plants.add(s.sp,s.x,this.groundY(s.x,s.z)-.03,s.z,.01,o(1)*6.2832,[l,l*(.97+o(3)*.06),l],s.seed%3)}this.garden.set(s.id,r)}if(r.growing=!!(s.flags&128),Math.abs(r.g-a)>1e-4&&(r.g=a,r.h&&(r.h.g.scale[r.h.i]=r.size*(.18+.82*n(a)),r.h.g.geo.attributes.iScale.needsUpdate=!0),r.fl)){let o=this.flowers,l=r.fl.length;r.fl.forEach((c,h)=>{c>=0&&(o.show[c]=Math.max(0,Math.min(1,a*l*1.15-h)))}),o.geo.attributes.iShow.needsUpdate=!0}}for(let[s,r]of this.garden)e.has(s)||(this.dropEntry(r),this.garden.delete(s))}gardenCount(){let t=0,e=0;if(this.garden)for(let n of this.garden.values())n.flower?e++:t++;return{trees:t,patches:e}}areaCentre(t,e){let n=this.land.tiles.find(s=>s.i===t);return n?{x:n.gx*32+(e%10+.5)*3.2,z:n.gz*32+(Math.floor(e/10)+.5)*3.2,t:n}:null}areaAt(t,e){let n=this.core.tileAt(t,e);if(n<0)return null;let s=this.land.tiles.find(o=>o.i===n),r=Math.max(0,Math.min(9,Math.floor((t-s.gx*32)/3.2))),a=Math.max(0,Math.min(9,Math.floor((e-s.gz*32)/3.2)));return{tile:n,area:a*10+r,t:s}}thumb(t,e,n=!1){if(!this.th){let _=new pi,y=new Ge(72,72),P=document.createElement("canvas");P.width=P.height=72,this.th={sc:_,rt:y,cv:P,cam:new We(30,1,.02,100),px:72,flowers:null,cache:new Map}}let r=this.th,a=t+":"+e+(n?":s":"");if(r.cache.has(a))return r.cache.get(a);for(;r.sc.children.length;)r.sc.remove(r.sc.children[0]);let o;if(t==="flower")r.flowers||(r.flowers=new tr(this.core,this.U,r.sc,un,64)),r.flowers.n=0,r.sc.add(r.flowers.mesh),r.flowers.patch(e,0,0,.16,9,()=>0,pu(e+5)),o=Math.max(.25,this.flowers.kinds[e].height*1.25);else{let _=this.species[e],y=new Gi(this.plants.geometry(e,0),this.plants.material(e),1);y.add(0,0,0,1,.7,[1,1,1]),r.sc.add(y.mesh),o=_.height}let l=this.U,c={},h={uShadowOn:0,uFog:0,uClipY:-1e9,uNight:0};for(let _ in h)c[_]=l[_].value,l[_].value=h[_];let u=["uSun","uSunCol","uAmb","uLampCol"].map(_=>[_,l[_].value.clone()]);l.uSun.value.set(-.5,.75,.45).normalize(),l.uSunCol.value.setRGB(.72,.68,.61),l.uAmb.value.setRGB(.5,.56,.66),l.uLampCol.value.setRGB(0,0,0),r.cam.position.set(0,o*.62,o*2.5+.3),r.cam.lookAt(0,o*.5,0),r.cam.updateMatrixWorld();let f=this.renderer,d=new Wt;f.getClearColor(d);let g=f.getClearAlpha();f.setClearColor(0,0),f.setRenderTarget(r.rt),f.clear(),f.render(r.sc,r.cam);let v=new Uint8Array(r.px*r.px*4);f.readRenderTargetPixels(r.rt,0,0,r.px,r.px,v),f.setRenderTarget(null),f.setClearColor(d,g);for(let _ in c)l[_].value=c[_];for(let[_,y]of u)l[_].value.copy(y);let m=r.cv.getContext("2d"),p=m.createImageData(r.px,r.px);for(let _=0;_<r.px;_++)p.data.set(v.subarray((r.px-1-_)*r.px*4,(r.px-_)*r.px*4),_*r.px*4);if(n)for(let _=0;_<p.data.length;_+=4)p.data[_+3]&&(p.data[_]=p.data[_+1]=p.data[_+2]=255,p.data[_+3]=40);m.putImageData(p,0,0);let x=r.cv.toDataURL();return r.cache.set(a,x),x}kindsFor(t,e=null){return this.species.filter(n=>n.biomes>>t&1&&(e==null||n.shrub===e)).map(n=>n.sp)}scatterWildflowers(){let t=nr(4242),e=this.flowers;for(let n of this.land.tiles){let s=e.kindsFor(n.biome===2?2:n.biome);if(!s.length)continue;let r=[.6,1,.7,1.2,.5,1.4,.5,1.6][n.templ]??1,a=Math.round(14*r);for(let o=0;o<a;o++){let l=n.gx*32+2+t()*28,c=n.gz*32+2+t()*28,h=this.at(l,c);if(!h||h.sw<.4||h.sp<.4||h.soil>.15||this.slope(l,c)>.4)continue;let u=s[Math.floor(t()*s.length)],f=s[Math.floor(t()*s.length)],d=.6+t()*1.6,g=Math.round(d*d*(6+t()*10));for(let v=0;v<g;v++){let m=t()*6.2832,p=d*Math.pow(t(),.7),x=l+Math.cos(m)*p,_=c+Math.sin(m)*p,y=this.at(x,_);!y||y.sw<.3||y.sp<.35||y.soil>.2||e.add(t()<.8?u:f,x,this.groundY(x,_)-.01,_,t)}}for(let o=0;o<120*r;o++){let l=n.gx*32+t()*32,c=n.gz*32+t()*32,h=this.at(l,c);!h||h.sw<.4||h.sp<.4||h.soil>.15||this.slope(l,c)>.45||e.add(s[Math.floor(t()*s.length)],l,this.groundY(l,c)-.01,c,t)}}}plantDemo(t=.3){let e=nr(77);for(let n of this.land.tiles){let s=this.kindsFor(n.biome,!1),r=this.kindsFor(n.biome,!0);for(let a=0;a<100;a++)for(let o of this.core.slots(n.i,a)){if(e()>t)continue;let l=this.at(o.x,o.z);if(!l||l.sw<.2||l.sp<.3)continue;let c=e()<.3,h=c?r:s,u=h[Math.floor(e()*h.length)];this.addTree(u,o.x,o.z,.8*(.8+e()*.5),e)}}}addTree(t,e,n,s,r=Math.random){let a=.92+r()*.16;return this.plants.add(t,e,this.groundY(e,n)-.03,n,s,r()*6.28,[a,a*(.97+r()*.06),a],Math.floor(r()*3))}treeCount(){return this.plants.count()}clearing(t,e,n){n>0?this.U.uPlant.value.set(t,e,n):this.U.uPlant.value.set(1e6,1e6,.5)}resetPlants(){this.clearGarden();for(let t of this.plants.groups.values())t.clear()}setStyle(t){let e=this.post.U;this.styleId=t,this.style.post=t>0,this.U.uPix.value=t===0?0:t===3?2:1;let n=t>=4;if(this.U.uCloud.value=n?1:0,this.U.uFill.value=n?1:0,this.U.uClean.value=t===6?1:0,e.uGrade.value=n?1:0,e.uDof.value=t===5?1:0,e.uHi.value=0,n){this.U.uPix.value=t===6?1:0,e.uOut.value=0,e.uQuant.value=0,e.uSat.value=1.06;return}e.uOut.value=1,e.uQuant.value=t===1?1:2,e.uLevels.value=8,e.uDith.value=t===1?.35:.05,e.uSat.value=t===1?1.1:1}resize(t,e,n){let s=Math.max(32,Math.round(t/n)),r=Math.max(32,Math.round(e/n));this.renderer.setSize(s,r,!1),this.camera.aspect=s/r,this.camera.updateProjectionMatrix(),this.reflRT.setSize(Math.max(32,s>>1),Math.max(32,r>>1)),this.post.setSize(s,r),this.size=[s,r]}pan(t,e,n){let s=this.goal.dist*1.25/n,r=Math.cos(this.goal.yaw),a=Math.sin(this.goal.yaw);this.goal.tx+=(-r*t-a*e)*s,this.goal.tz+=(a*t-r*e)*s;let o=this.land;o&&(this.goal.tx=Math.max(o.x0+8,Math.min(o.x0+o.NX*Ie-8,this.goal.tx)),this.goal.tz=Math.max(o.z0+8,Math.min(o.z0+o.NZ*Ie-8,this.goal.tz)))}turn(t,e){this.goal.yaw-=t*.006,this.goal.pitch=Math.max(.06,Math.min(1.4,this.goal.pitch+e*.004))}zoom(t){this.goal.dist=Math.max(this.minDist||3,Math.min(160,this.goal.dist*t))}update(t,e){let n=this.measure&&(this._mf=(this._mf||0)+1)%20===0,s=n?performance.now():0;if(n){let v=this.renderer.getContext();v.readPixels(0,0,1,1,v.RGBA,v.UNSIGNED_BYTE,this._px1||(this._px1=new Uint8Array(4)))}this.U.uTime.value=e;let r=this.windA+.9*Math.sin(e/97)+.4*Math.sin(e/37+1.3),a=.55+.35*Math.sin(e/23+.7)+.15*Math.sin(e/7.3);this.U.uWind.value.set(Math.cos(r)*a,Math.sin(r)*a);let o=this.goal,l=this.cam,c=1-Math.exp(-t*9);for(let v of["tx","tz","yaw","pitch","dist"])l[v]+=(o[v]-l[v])*c;let h=Math.max(this.surfaceY(l.tx,l.tz),this.groundY(l.tx,l.tz))+(o.lift||0);l.ty+=(h-l.ty)*c;let u=Math.cos(l.pitch),f=l.tx+l.dist*u*Math.sin(l.yaw),d=l.tz+l.dist*u*Math.cos(l.yaw),g=l.ty+l.dist*Math.sin(l.pitch);if(g=Math.max(g,Math.max(this.groundY(f,d),this.surfaceY(f,d))+.8),this.camera.position.set(f,g,d),this.camera.lookAt(l.tx,l.ty,l.tz),this.camera.updateMatrixWorld(),this.lampK+=(this.lampWant-this.lampK)*(1-Math.exp(-t*2.5)),this.lamp.visible=this.lampK>.01,this.U.uLampOn.value=this.lampK,this.U.uLampCol.value.setRGB(1,.78,.5).multiplyScalar(1.5*this.lampK),this.land&&this.grass.follow(l.tx,l.tz,l.dist,this),this.land&&this.parts.follow(l.tx,l.tz,l.dist,this.U.uNight.value>.5),this.fadeNearRocks(),(this.occlude||this._wasOcc)&&this.updateOcclusion(),this.land&&this.life.update(t,e,this.hours),this.plants.update(this.camera.position),this._fr=(this._fr||0)+1,this.renderShadow(l,this._fr%2===0||!this._shadowDone),this._wasOcc=this.occlude,(this._fr%2===1||!this._reflDone)&&(this.renderReflection(l),this._reflDone=!0),this.style.post?(this.post.U.uFocusD.value=l.dist,this.post.U.uHaze.value.copy(this.U.uFogCol.value),this.post.render(this.renderer,this.scene,this.camera,this)):this.renderer.render(this.scene,this.camera),n){let v=this.renderer.getContext();v.readPixels(0,0,1,1,v.RGBA,v.UNSIGNED_BYTE,this._px1||(this._px1=new Uint8Array(4)));let m=performance.now()-s;this.gpuMs=this.gpuMs?this.gpuMs*.6+m*.4:m}}renderShadow(t,e=!0){let n=this.U;if(!n.uShadowOn.value||!this.land)return;this._shadowDone=!0;let s=d=>Math.pow(1.25,Math.ceil(Math.log(d)/Math.log(1.25))),r=s(Math.max(22,Math.min(130,t.dist*.95+12))),a=s(Math.max(3.5,Math.min(16,t.dist*.5+2))),o=new D(t.tx,t.ty,t.tz),l=n.uSun.value,c=new ce().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),h=(d,g,v)=>{let m=2*g/In;d.right!==g&&(d.left=-g,d.right=g,d.top=g,d.bottom=-g,d.updateProjectionMatrix()),d.position.copy(o).addScaledVector(l,250),d.up.set(0,1,0),d.lookAt(o),d.updateMatrixWorld();let p=new D().setFromMatrixColumn(d.matrixWorld,0),x=new D().setFromMatrixColumn(d.matrixWorld,1),_=o.dot(p),y=o.dot(x),P=_-Math.round(_/m)*m,S=y-Math.round(y/m)*m;d.position.addScaledVector(p,-P).addScaledVector(x,-S),d.updateMatrixWorld(),d.matrixWorldInverse.copy(d.matrixWorld).invert(),v.copy(c).multiply(d.projectionMatrix).multiply(d.matrixWorldInverse)};e&&(h(this.sunCam,r,n.uShadowMat.value),n.uShadowE.value=r),h(this.sunCamN,a,n.uShadowMatN.value),n.uShadowEN.value=a,n.uShadowRange.value=this.sunCam.far-this.sunCam.near;let u=[this.land.meshes[1],this.land.meshes[2],this.lamp,this.grass.mesh,this.life.K.m,this.wplants.pads.m,this.wplants.flow.m,this.wplants.weed.m,this.parts.mesh];t.dist>12&&u.push(this.flowers.mesh);let f=u.map(d=>d.visible);u.forEach(d=>d.visible=!1),this.plants.light(!0),n.uDepthPass.value=1,n.uShadow.value=n.uShadowN.value=this.blank;for(let[d,g,v]of[[this.shadowRT,this.sunCam,!0],[this.shadowRTN,this.sunCamN,"near"]])v===!0&&!e||v==="near"&&this.lightQ>=3||(this.plants.light(v),this.renderer.setRenderTarget(d),this.renderer.clear(),this.renderer.render(this.scene,g));this.renderer.setRenderTarget(null),n.uDepthPass.value=0,n.uShadow.value=this.shadowRT.depthTexture,n.uShadowN.value=this.shadowRTN.depthTexture,u.forEach((d,g)=>d.visible=f[g]),this.plants.light(!1)}setSky(t){let e=this.U;e.uSun.value.set(...t.key).normalize(),e.uSunCol.value.setRGB(...t.keyCol),e.uSunDir.value.set(...t.sun).normalize(),e.uMoonDir.value.set(...t.moon).normalize(),e.uAmb.value.setRGB(...t.amb),e.uSkyTop.value.setRGB(...t.top),e.uSkyHor.value.setRGB(...t.hor),e.uFogCol.value.setRGB(...t.hor),e.uNight.value=t.night,this.night=t.night}setLightStyle(t){this.U.uSoft.value=t?1:0}setLightQ(t){this.lightQ=t,this.U.uLightQ.value=t,this.post.U.uVolN.value=t===0?28:t===1?14:t===2?10:0}showLamp(t,e){if(this.lampWant=t?1:0,t&&e){let n=this.cam.yaw+.9,s=e.x+Math.sin(n)*.85,r=e.z+Math.cos(n)*.85;this.lamp.position.set(s,this.groundY(s,r)-.02,r),this.lamp.rotation.y=Math.atan2(e.x-s,e.z-r),this.lamp.updateMatrixWorld(!0),this.U.uLampPos.value.copy(As).addScaledVector(ya,.06).applyMatrix4(this.lamp.matrixWorld)}}renderReflection(t){let e=this.land;if(!e||!this.U.uReflOn.value)return;let n=this.waterLevelNear(t.tx,t.tz);if(n==null)return;let s=this.camera,r=this.reflCam;r.projectionMatrix.copy(s.projectionMatrix),r.projectionMatrixInverse.copy(s.projectionMatrixInverse),r.position.set(s.position.x,2*n-s.position.y,s.position.z),r.up.set(0,-1,0),r.lookAt(t.tx,2*n-t.ty,t.tz),r.updateMatrixWorld();let a=new ce().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);this.U.uReflMat.value.copy(a).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let o=[e.meshes[1],this.grass.mesh,this.flowers.mesh,this.life.K.m,this.wplants.pads.m,this.wplants.flow.m,this.wplants.weed.m,this.parts.mesh],l=o.map(c=>c.visible);o.forEach(c=>c.visible=!1),this.plants.light(!0),this.U.uClipY.value=n-.05,this.renderer.setRenderTarget(this.reflRT),this.renderer.render(this.scene,r),this.renderer.setRenderTarget(null),this.U.uClipY.value=-1e9,o.forEach((c,h)=>c.visible=l[h]),this.plants.light(!1)}waterLevelNear(t,e){if(this._wl&&Math.hypot(this._wl.x-t,this._wl.z-e)<4)return this._wl.y;let n=this.land,s=null,r=1e9,a=Math.round((t-n.x0)/Ie),o=Math.round((e-n.z0)/Ie);for(let l=0;l<120;l+=3)for(let c=o-l;c<=o+l;c+=3)for(let h=a-l;h<=a+l;h+=3){if(h<0||c<0||h>=n.NX||c>=n.NZ)continue;let u=c*n.NX+h;if(n.S[u*5+2]<-.3){let f=Math.hypot(h-a,c-o);f<r&&(r=f,s=n.surf[u])}if(s!=null&&l>r+6)break}return this._wl={x:t,z:e,y:s},s}bestYaw(t,e,n){let s=this.goal.yaw,r=1e9;for(let a=0;a<24;a++){let o=this.goal.yaw+a/24*Math.PI*2,l=t+Math.sin(o)*n,c=e+Math.cos(o)*n,h=Math.min(a,24-a)*.15,u=(f,d,g,v)=>{let m=((f-l)*(t-l)+(d-c)*(e-c))/(n*n);if(m<-.1||m>.92)return;let p=Math.abs((f-l)*(e-c)-(d-c)*(t-l))/n;p<g&&(h+=v*(1-p/g))};for(let[f,d]of this.plants.all())u(f.pos[d*3],f.pos[d*3+2],.5+.8*f.scale[d]*this.species[f.sp].height*.5,3);for(let f of this.rocks)for(let d=0;d<f.n;d++)u(f.pos[d*3],f.pos[d*3+2],f.scale[d]*1.2,2);for(let f=.2;f<.9;f+=.2){let d=l+(t-l)*f,g=c+(e-c)*f;this.groundY(d,g)>this.groundY(t,e)+.6+n*.4*(1-f)&&(h+=4)}h<r&&(r=h,s=o)}return s}fadeNearRocks(){let t=this.camera.position;for(let e of this.rocks){let n=!1;for(let s=0;s<e.n;s++){let r=Math.hypot(e.pos[s*3]-t.x,e.pos[s*3+1]-t.y,e.pos[s*3+2]-t.z),a=e.scale[s],o=r>a*2.5+1.2?1:Ql(a*1.2+.3,a*2.5+1.2,r);Math.abs(e.fade[s]-o)>.02&&(e.fade[s]=o,n=!0)}n&&(e.geo.attributes.iFade.needsUpdate=!0)}}updateOcclusion(){let t=this.camera.position,e=this.cam,n=t.x,s=t.z,r=e.tx,a=e.tz,o=Math.hypot(r-n,a-s)||1,l=new Set;if(this.occlude&&this.garden)for(let h of this.garden.values())h.growing&&h.h&&l.add(h.h);let c=(h,u)=>{for(let f of l)if(f.g===h&&f.i===u)return!0;return!1};for(let h of this.plants.groups.values()){let u=!1;for(let f=0;f<h.n;f++){let d=1;if(this.occlude&&!c(h,f)){let g=h.pos[f*3],v=h.pos[f*3+2],m=((g-n)*(r-n)+(v-s)*(a-s))/(o*o);if(m>0&&m<.97){let p=Math.abs((g-n)*(a-s)-(v-s)*(r-n))/o;d=Ql(.5,1.4*h.scale[f]+.4,p)}}Math.abs(h.fade[f]-d)>.01&&(h.fade[f]=d,u=!0)}u&&(h.geo.attributes.iFade.needsUpdate=!0)}}};async function vu(i){let t,e={environ_get:()=>0,environ_sizes_get:(l,c)=>{let h=new DataView(t.buffer);return h.setUint32(l,0,!0),h.setUint32(c,0,!0),0},fd_close:()=>0,fd_fdstat_get:()=>0,fd_seek:()=>0,fd_write:(l,c,h,u)=>{let f=new DataView(t.buffer),d="",g=0;for(let v=0;v<h;v++){let m=f.getUint32(c+v*8,!0),p=f.getUint32(c+v*8+4,!0);d+=new TextDecoder().decode(new Uint8Array(t.buffer,m,p)),g+=p}return f.setUint32(u,g,!0),d.trim()&&console.log("[core]",d.trimEnd()),0},proc_exit:l=>{throw new Error("core exit "+l)}},n=typeof i=="string"?await(await fetch(i)).arrayBuffer():i,{instance:s}=await WebAssembly.instantiate(n,{wasi_snapshot_preview1:e}),r=s.exports;t=r.memory,r._initialize();let a=l=>{let c=new Uint8Array(t.buffer,l),h=0;for(;c[h];)h++;return new TextDecoder().decode(c.subarray(0,h))},o=r.ffw_malloc(64);return{X:r,reset:()=>r.ffw_reset(),fits:(l,c,h)=>!!r.ffw_fits(l,c,h),add:(l,c,h,u)=>r.ffw_add(l,c,h,u),bake:()=>r.ffw_bake(),tiles(){let l=[];for(let c=0;c<r.ffw_ntiles();c++){r.ffw_tile(c,o);let h=new Int32Array(t.buffer,o,8);l.push({i:c,gx:h[0],gz:h[1],templ:h[2],level:h[3],biome:h[4],seed:h[5],lmx:h[6]/16,lmz:h[7]/16,name:a(r.ffw_templ_name(h[2]))})}return l},templName:l=>a(r.ffw_templ_name(l)),tileAt:(l,c)=>r.ffw_tile_at(l,c),sample(l,c,h,u,f){let d=r.ffw_malloc(h*u*20);r.ffw_sample(l,c,h,u,f,d);let g=new Float32Array(t.buffer,d,h*u*5).slice();return r.ffw_free(d),g},slots(l,c){let h=r.ffw_slots(l,c,o),u=new Float32Array(t.buffer,o,27),f=[];for(let d=0;d<h;d++)f.push({x:u[d*3],z:u[d*3+1],s:u[d*3+2]});return f},species(){let l=r.ffw_malloc(80),c=[];for(let h=0;h<r.ffw_nspecies();h++){r.ffw_species(h,l);let u=new Float32Array(t.buffer,l,17);c.push({sp:h,name:a(r.ffw_species_name(h)),cn:a(r.ffw_species_cn(h)),height:u[0],biomes:u[1],shrub:!!u[2],colour:!!u[3],rarity:u[4],wk:u[5],brush:u[6],floor:u[7],grain:u[8],ramp:[0,1,2,3].map(f=>[u[9+f*2]>>>0,u[10+f*2]>>>0])})}return r.ffw_free(l),c},plant(l,c){let u=r.ffw_malloc(28e3),f=r.ffw_plant(l,c|0,u,700),d=new Float32Array(t.buffer,u,f*10).slice();return r.ffw_free(u),d},flowers(){let l=r.ffw_malloc(48),c=[];for(let h=0;h<r.ffw_nflowers();h++){r.ffw_flower(h,l);let u=new Float32Array(t.buffer,l,9);c.push({f:h,name:a(r.ffw_flower_name(h)),cn:a(r.ffw_flower_cn(h)),biome:u[0],head:u[1],petal:u[2]>>>0,petal2:u[3]>>>0,centre:u[4]>>>0,height:u[5],size:u[6],vivid:!!u[7],rarity:u[8]})}return r.ffw_free(l),c},maxTiles:()=>r.ffw_max_tiles(),gardenRoom:(l,c,h,u)=>!!r.ffw_garden_room(l,c,h,u),roomCount(l,c){r.ffw_room_count(l,c,o);let h=new Int32Array(t.buffer,o,2);return{slots:h[0],spots:h[1]}},gardenStart:(l,c,h,u,f,d,g)=>!!r.ffw_garden_start(l,c,h,u,f,d|0,g),gardenUpdate:l=>r.ffw_garden_update(l),gardenSetMain:l=>!!r.ffw_garden_set_main(l),gardenFinish:l=>r.ffw_garden_finish(l|0),gardenAbandon:()=>r.ffw_garden_abandon(),gardenView(){r.ffw_garden_view(o);let l=new Float32Array(t.buffer,o,4);return{x:l[0],z:l[1],h:l[2],flower:l[3]>.5}},plants(){let c=r.ffw_malloc(208e4),h=r.ffw_plants(c,4e4),u=new Float32Array(t.buffer,c,h*13),f=[];for(let d=0;d<h;d++){let g=d*13;f.push({x:u[g],z:u[g+1],seed:u[g+2],sp:u[g+3],minutes:u[g+4],tile:u[g+5],area:u[g+6],pos:u[g+7],flags:u[g+8],grow:u[g+9],planted:u[g+10],size:u[g+11],id:u[g+12]})}return r.ffw_free(c),f},plantAdd:l=>r.ffw_plant_add(l.tile,l.area,l.pos,l.flags,l.sp,l.minutes,l.seed,l.planted|0),plantsClear:()=>r.ffw_plants_clear(),patchSize(l,c,h){r.ffw_patch_size(l,c,h,o);let u=new Float32Array(t.buffer,o,2);return{r:u[0],n:u[1]}},flowerMix:(l,c)=>r.ffw_flower_mix(l,c),areaCap:(l,c)=>r.ffw_area_cap(l,c)}}var ir=35*Math.PI/180,Ma=Math.PI/180;function Cx(i){let t=29.530588853,e=Date.UTC(2e3,0,6,18,14)/864e5;return((i.getTime()/864e5-e)%t+t)%t/t}function yu(i){return Math.floor((i-new Date(i.getFullYear(),0,0))/864e5)}function xu(i,t){let e=-Math.cos(t)*Math.sin(i),n=Math.sin(t)*Math.cos(ir)-Math.cos(t)*Math.cos(i)*Math.sin(ir),s=Math.sin(t)*Math.sin(ir)+Math.cos(t)*Math.cos(i)*Math.cos(ir);return[e,s,-n]}var ec=(i,t,e)=>i+(t-i)*e,_a=(i,t,e)=>[ec(i[0],t[0],e),ec(i[1],t[1],e),ec(i[2],t[2],e)],nc=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},wi=[{e:-14,top:[.02,.035,.09],hor:[.07,.1,.19],amb:[.19,.23,.38],sun:[0,0,0]},{e:-6,top:[.08,.11,.28],hor:[.3,.28,.45],amb:[.27,.27,.42],sun:[0,0,0]},{e:-1.5,top:[.17,.24,.5],hor:[.93,.52,.36],amb:[.32,.29,.42],sun:[.4,.17,.08]},{e:4,top:[.27,.42,.76],hor:[.98,.76,.54],amb:[.44,.43,.52],sun:[.74,.5,.3]},{e:14,top:[.27,.5,.86],hor:[.82,.86,.9],amb:[.5,.55,.65],sun:[.72,.67,.58]},{e:40,top:[.25,.51,.9],hor:[.78,.87,.96],amb:[.5,.56,.66],sun:[.72,.68,.61]}];function Px(i){if(i<=wi[0].e)return wi[0];for(let t=1;t<wi.length;t++)if(i<=wi[t].e){let e=wi[t-1],n=wi[t],s=nc(e.e,n.e,i);return{top:_a(e.top,n.top,s),hor:_a(e.hor,n.hor,s),amb:_a(e.amb,n.amb,s),sun:_a(e.sun,n.sun,s)}}return wi[wi.length-1]}function _u(i,t=new Date){let e=yu(t),n=23.44*Ma*Math.sin(2*Math.PI*(e-81)/365),s=(i-12)/24*2*Math.PI,r=xu(s,n),a=Math.asin(r[1])/Ma,o=Cx(t),l=(1-Math.cos(2*Math.PI*o))/2,c=xu(s-o*2*Math.PI,-n*.8),h=Math.asin(c[1])/Ma,u=Px(a),f=nc(-2,-10,a),d=r,g=u.sun.slice();if(a<-3){d=c;let m=f*nc(-2,10,h)*(.45+.55*l);g=[.26*m,.33*m,.52*m]}if(d[1]<.12){let m=Math.hypot(d[0],d[2])||1,p=.12,x=Math.sqrt(1-p*p)/m;d=[d[0]*x,p,d[2]*x]}let v=u.amb.map((m,p)=>m*(1+f*.35*l*[.6,.8,1][p]));return{sun:r,sunE:a,moon:c,moonE:h,phase:o,illum:l,night:f,key:d,keyCol:g,amb:v,top:u.top,hor:u.hor}}function Ix(i=new Date){let t=yu(i),e=23.44*Ma*Math.sin(2*Math.PI*(t-81)/365),n=Math.acos(Math.max(-1,Math.min(1,-Math.tan(ir)*Math.tan(e))))/Math.PI*12;return{rise:12-n,set:12+n}}function Mu(i,t=new Date){let e=Ix(t);return{dawn:e.rise+.45,day:13,dusk:e.set-.3,night:23.5}[i]}var rt=i=>document.getElementById(i),Je=rt("stage"),bi=rt("gl"),Ct={get(i,t){try{let e=localStorage.getItem("ff."+i);return e==null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem("ff."+i,JSON.stringify(t))}catch{}}},Y={page:"forest",orient:{forest:Ct.get("orient.forest","landscape"),focus:Ct.get("orient.focus","portrait")},side:Ct.get("side","auto"),lastSide:Ct.get("lastSide","left"),px:Ct.get("pxv",0)>=2?Ct.get("px",1):1,sleep:Ct.get("sleep","black"),showFps:Ct.get("fps",!1),focusMin:Ct.get("focusMin",25),totalMs:Ct.get("totalMs",0),light:Ct.get("light","pixel"),clock:Ct.get("clock","live")},Pu=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,Lx=/Android/i.test(navigator.userAgent),rc=2;if(Ct.get("v",0)<rc){for(let i of["world","planted","plants","totalMs","focus"])try{localStorage.removeItem("ff."+i)}catch{}Ct.set("v",rc)}Y.totalMs=Ct.get("totalMs",0);Y.sessions=Ct.get("sessions",[]);Y.showcase=!1;var nt,Ht;function Iu(i){document.body.innerHTML='<p style="color:#fff;padding:40px;font:16px sans-serif">'+i+"</p>"}try{Ht=await vu("ffcore.wasm?v=1796459269")}catch(i){throw Iu("Could not load the world generator: "+i.message),i}var Dx=[[7,7,2,4660+7*7+7*131]];function Nx(){let i=[[7,7,2],[8,7,3],[7,8,1],[6,7,0],[7,6,6],[8,8,7],[6,8,4],[8,6,5],[6,6,0]],t=[];Ht.reset();for(let[e,n,s]of i)for(let r=0;r<8;r++){let a=(s+r)%8;if(!(t.some(o=>o[2]===a)&&r<7&&t.length<8)&&Ht.fits(e,n,a)){let o=4660+e*7+n*131;Ht.add(e,n,a,o),t.push([e,n,a,o]);break}}return t}function Sa(i){Ht.reset();for(let[t,e,n,s]of i)Ht.fits(t,e,n)&&Ht.add(t,e,n,s);Ht.bake()}Y.world=Ct.get("world",null);Y.world||(Y.world=Dx,Ct.set("world",Y.world));Y.plants=Ct.get("plants",[]);var Ux=(i,t)=>Ht.tiles().findIndex(e=>e.gx===i&&e.gz===t);function uc(){Ht.plantsClear();let i=new Map(Ht.tiles().map(t=>[t.gx+","+t.gz,t.i]));for(let t of Y.plants){let e=i.get(t.g[0]+","+t.g[1]);e!=null&&Ht.plantAdd({tile:e,area:t.a,pos:t.p,flags:t.f,sp:t.sp,minutes:t.m,seed:t.s,planted:Math.floor((t.t||0)/1e3)})}}function Fx(){let i=Ht.tiles(),t=new Map(Y.plants.map(e=>[e.g+":"+e.a+":"+e.p+":"+(e.f&2),e.t]));Y.plants=Ht.plants().filter(e=>e.grow>=255).map(e=>{let n=i[e.tile],s={g:[n.gx,n.gz],a:e.area,p:e.pos,f:e.flags&127,sp:e.sp,m:e.minutes,s:e.seed};return s.t=t.get(s.g+":"+s.a+":"+s.p+":"+(s.f&2))||Date.now(),s}),Ct.set("plants",Y.plants)}Sa(Y.world);try{nt=new xa(bi,Ht),nt.setStyle(Ct.get("style",6))}catch(i){throw Iu("WebGL is not available: "+i.message),i}nt.setWorld();uc();nt.syncGarden(Ht.plants());nt.setLightStyle(Y.light==="soft");function kx(){let i=new Date;return Y.clock==="live"?i.getHours()+i.getMinutes()/60+i.getSeconds()/3600:Mu(Y.clock)}function fc(){let i=kx();nt.hours=i,nt.setSky(_u(i))}fc();function Lu(i){if(Y.showcase=i,i){let t=Nx();Sa(t)}else Sa(Y.world);nt.resetPlants(),or.clear(),nt.setWorld(),i?(Ht.plantsClear(),nt.plantDemo()):(uc(),nt.syncGarden(Ht.plants())),La()}function Ea(){let i=new Map,t=new Map;for(let e of Y.plants){let n=e.f&1?t:i;n.set(e.sp,(n.get(e.sp)||0)+1)}return{t:i,f:t}}function Cs(){return Y.showcase?200:Y.plants.reduce((i,t)=>i+(t.f&1?.5:1),0)}function La(){if(nt.life.setHabitat(Cs()),Y.showcase){rt("tileStats").textContent=`Showcase \xB7 ${nt.treeCount()} plants (not your forest)`;return}let i=0,t=0,e=0;for(let s of Y.plants)s.f&1?e++:nt.species[s.sp].shrub?t++:i++;let n=(s,r)=>`${s} ${r}${s===1?"":"s"}`;rt("tileStats").textContent=[n(i,"tree"),t&&n(t,"shrub"),e&&n(e,"flower patch").replace("patchs","patches"),`${(Y.totalMs/36e5).toFixed(1)} h focused`].filter(Boolean).join(" \xB7 ")}La();var je={w:0,h:0,angle:0},Ps=0,wu=0,Ta=!1,Du=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,dc=navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches;function Da(){let i=innerWidth,t=innerHeight;if(Du&&dc&&screen.width&&screen.height){let e=Math.min(screen.width,screen.height),n=Math.max(screen.width,screen.height);i<=t?(i=e,t=n):(i=n,t=e)}return[i,t]}function Nu(){let i=getComputedStyle(rt("probe")),t={t:parseFloat(i.paddingTop)||0,r:parseFloat(i.paddingRight)||0,b:parseFloat(i.paddingBottom)||0,l:parseFloat(i.paddingLeft)||0},[e,n]=Da();return Du&&dc&&Math.max(e,n)>=812&&t.t+t.b+t.l+t.r===0&&(n>=e?(t.t=62,t.b=34):(t.l=62,t.r=62,t.b=21)),t}function Uu(){return!Ta||Math.abs(Ps)<4?null:(Lx?-Ps:Ps)>0?"left":"right"}function zx(){return Y.side!=="auto"?Y.side:Uu()||Y.lastSide}function Ox(i,t){let[e,n]=Da();if(!Pu){let o=2.174129353233831,l=40,c,h;return i==="portrait"?(h=Math.min(n-l,(e-l)*o),c=h/o):(c=Math.min(e-l,(n-l)*o),h=c/o),{w:Math.round(c),h:Math.round(h),angle:0,desk:!0}}let s=n>=e;return s===(i==="portrait")?{w:e,h:n,angle:0}:{w:n,h:e,angle:s&&t==="left"?90:-90}}function Bx(i,t){let[e,n]=Da(),s=je;Je.classList.toggle("desk",!!i.desk),Je.style.width=i.w+"px",Je.style.height=i.h+"px",Je.style.left=(e-i.w)/2+"px",Je.style.top=(n-i.h)/2+"px",Je.classList.toggle("port",i.h>=i.w),Je.classList.toggle("land",i.w>i.h);let r=i.desk?{t:14,r:0,b:6,l:0}:Nu(),a=r;i.angle===90?a={t:r.r,r:r.b,b:r.l,l:r.t}:i.angle===-90&&(a={t:r.l,r:r.t,b:r.r,l:r.b});for(let c of["t","r","b","l"])Je.style.setProperty("--sa-"+c,a[c]+"px");let o=`rotate(${i.angle}deg)`;if(t&&s.w&&(s.angle!==i.angle||s.w!==i.w)){let c=s.angle,h=Math.abs(c)===90,u=h?i.h:i.w,f=h?i.w:i.h,d=Math.min(e/u,n/f,1);Je.classList.remove("anim"),Je.style.transform=`rotate(${c}deg) scale(${d})`,Je.getBoundingClientRect(),Je.classList.add("anim"),Je.style.transform=o}else Je.classList.remove("anim"),Je.style.transform=o;let l=rt("dark");l.style.width=e+"px",l.style.height=n+"px",je=i,nt.resize(i.w,i.h,Y.px),nt.minDist=Y.page==="focus"?1.5:2}function Tn(i){let t=Y.orient[Y.page],e=t==="landscape"?zx():Y.lastSide;t==="landscape"&&(Y.lastSide=e,Ct.set("lastSide",e)),Bx(Ox(t,e),i)}addEventListener("resize",()=>Tn(!1));addEventListener("orientationchange",()=>setTimeout(()=>Tn(!1),300));window.visualViewport?.addEventListener("resize",()=>Tn(!1));for(let i of[250,800,2e3])setTimeout(()=>Tn(!1),i);document.querySelectorAll("[data-rot]").forEach(i=>{i.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M3 9a9 9 0 0 1 4-5M21 15a9 9 0 0 1-4 5"/><path d="M3 4v5h5M21 20v-5h-5" /></svg>',i.addEventListener("click",()=>{let t=i.dataset.rot;Y.orient[t]=Y.orient[t]==="portrait"?"landscape":"portrait",Ct.set("orient."+t,Y.orient[t]),Tn(!0)})});var Rs=0;function Vx(i){if(Y.side!=="auto"||Y.orient[Y.page]!=="landscape"||je.angle===0){Rs=0;return}let t=Uu(),e=je.angle===90?"left":"right";t&&t!==e?Rs?i-Rs>600&&(Rs=0,Tn(!0)):Rs=i:Rs=0}async function Fu(){try{return typeof DeviceMotionEvent<"u"&&typeof DeviceMotionEvent.requestPermission=="function"&&await DeviceMotionEvent.requestPermission()!=="granted"?!1:(addEventListener("devicemotion",i=>{let t=i.accelerationIncludingGravity;!t||t.x==null||(Ps=Ps*.7+t.x*.3,wu=wu*.7+t.y*.3,Ta=!0)}),!0)}catch{return!1}}var bu=!1;addEventListener("pointerup",()=>{!bu&&Pu&&(bu=!0,Fu().then(gn))},{once:!1});var Qe=new Map,Ne=null;function rr(i,t){let e=je.angle*Math.PI/180,n=Math.cos(e),s=Math.sin(e);return[i*n+t*s,-i*s+t*n]}function pc(){let i=0,t=0;for(let e of Qe.values())i+=e.x,t+=e.y;return[i/Qe.size,t/Qe.size]}function ku(){let i=[...Qe.values()];return Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)}bi.addEventListener("pointerdown",i=>{bi.setPointerCapture(i.pointerId),Qe.set(i.pointerId,{x:i.clientX,y:i.clientY}),Qe.size===1&&(Ne={start:performance.now(),moved:0,sx:i.clientX,sy:i.clientY}),Qe.size===2&&(Ne.moved=99,Ne.c=pc(),Ne.span=ku())});bi.addEventListener("pointermove",i=>{let t=Qe.get(i.pointerId);if(!t)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,!!Ne){if(Ne.moved=Math.max(Ne.moved,Math.hypot(i.clientX-Ne.sx,i.clientY-Ne.sy)),Qe.size===1)if(i.pointerType==="mouse"&&(i.buttons&2||i.shiftKey)){let[s,r]=rr(e,n);nt.turn(s,r)}else if(Y.page==="forest"){let[s,r]=rr(e,n);nt.pan(s,r,je.h),ac()}else{let[s,r]=rr(e,n);nt.turn(s,r*.5)}else if(Qe.size===2){let s=pc(),r=ku(),[a,o]=rr(s[0]-Ne.c[0],s[1]-Ne.c[1]);nt.turn(a,o),r>10&&Ne.span>10&&nt.zoom(Ne.span/r),Ne.c=s,Ne.span=r,ac()}}});function zu(i){Qe.has(i.pointerId)&&(Qe.delete(i.pointerId),Qe.size===1&&Ne&&(Ne.c=pc()),Qe.size===0&&Ne&&(Ne.moved<8&&performance.now()-Ne.start<350&&Wx(),Ne=null))}bi.addEventListener("pointerup",zu);bi.addEventListener("pointercancel",zu);bi.addEventListener("contextmenu",i=>i.preventDefault());bi.addEventListener("wheel",i=>{i.preventDefault(),nt.zoom(Math.exp(i.deltaY*.0012))},{passive:!1});document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("dblclick",i=>i.preventDefault());var Gx=setTimeout(ac,8e3);function ac(){let i=rt("hint");i&&(i.style.opacity=0),clearTimeout(Gx)}var oc=!1;rt("bView").onclick=()=>{oc=!0,rt("forest").classList.add("hide-ui"),Dn("Tap anywhere to show buttons",1600)};function Wx(){oc&&(oc=!1,rt("forest").classList.remove("hide-ui"))}document.querySelectorAll("[data-soon]").forEach(i=>i.onclick=()=>Dn(i.dataset.soon+" comes in a later version"));var Su;function Dn(i,t=1400){let e=rt("toast");e.textContent=i,e.classList.add("on"),clearTimeout(Su),Su=setTimeout(()=>e.classList.remove("on"),t)}function Ds(i){Qn(),rt(i).classList.add("on"),rt("scrim").classList.add("on")}function Qn(){document.querySelectorAll(".sheet.on").forEach(i=>i.classList.remove("on")),rt("scrim").classList.remove("on")}rt("scrim").onclick=()=>{rt("sDone").classList.contains("on")||Qn()};function Ln(i,t,e,n){i.innerHTML="";for(let[s,r]of t){let a=document.createElement("button");a.className="hit"+(s===e?" sel":""),a.textContent=r,a.onclick=()=>{n(s)},i.appendChild(a)}}function gn(){Ln(rt("segSide"),[["auto","Auto"],["left","Left"],["right","Right"]],Y.side,h=>{Y.side=h,Ct.set("side",h),h!=="auto"&&(Y.lastSide=h),Tn(!0),gn()}),Ln(rt("segPx"),[[1,"1"],[2,"2"],[3,"3"],[4,"4"]],Y.px,h=>{Y.px=h,Ct.set("px",h),Ct.set("pxv",2),nt.resize(je.w,je.h,Y.px),gn()}),Ln(rt("segSleep"),[["black","Black"],["dim","Dim"]],Y.sleep,h=>{Y.sleep=h,Ct.set("sleep",h),gn()}),Ln(rt("segLight"),[["pixel","Pixel"],["soft","Soft"]],Y.light,h=>{Y.light=h,Ct.set("light",h),nt.setLightStyle(h==="soft"),gn()}),Ln(rt("segClock"),[["live","Live"],["dawn","Dawn"],["day","Day"],["dusk","Dusk"],["night","Night"]],Y.clock,h=>{Y.clock=h,Ct.set("clock",h),fc(),gn()}),Ln(rt("segWorld"),[[!1,"Mine"],[!0,"Showcase"]],Y.showcase,h=>{bt||(Lu(h),gn())});let i=Cs(),t=er(i),e=Math.floor(i*2)/2;rt("lifeNote").textContent=Y.showcase?"The showcase has every kind of animal.":i<3?`Birds start to visit once 3 trees grow here (you have ${e}).`:Jl?t<pa.length?`${t?t+" deer live here":"Birds visit"}; the ${t?"next deer comes":"first deer comes"} at ${pa[t]} trees (you have ${e}; a flower patch counts half).`:`${t} deer live in your forest.`:"Birds visit your forest.";let n=za,s=Ct.get("lastBackup",0);rt("restoreAsk").style.display=n?"":"none",n&&(rt("restoreText").textContent=`Replace your forest with this copy from ${String(n.saved||"").slice(0,10)}: ${n.plants.length} plants on ${n.world.length} tiles, ${((n.totalMs||0)/36e5).toFixed(1)} h focused?`),rt("backupNote").textContent=s?`Last copy saved ${new Date(s).toLocaleDateString()}.`:"Your forest lives on this phone. Save a copy now and then (Files or iCloud Drive).",Ln(rt("segFps"),[[!1,"Hide"],[!0,"Show"]],Y.showFps,h=>{Y.showFps=h,nt.measure=h,Ct.set("fps",h),rt("fps").style.display=h?"block":"none",gn()}),rt("bTilt").textContent=Ta?"On":"Enable";let[r,a]=nt.size||[0,0],o=Nu(),[l,c]=Da();rt("menuInfo").textContent=`Test build \xB7 scene ${r}\xD7${a} px \xB7 pixel ${Y.px} pt \xB7 ${dc?"home screen":"browser"} \xB7 view ${l}\xD7${c} (inner ${innerWidth}\xD7${innerHeight}, screen ${screen.width}\xD7${screen.height}) \xB7 safe ${o.t}/${o.r}/${o.b}/${o.l}`+(Ta?` \xB7 tilt x ${Ps.toFixed(1)}`:"")}rt("bTilt").onclick=()=>Fu().then(gn);rt("bMenu").onclick=()=>{gn(),Ds("sMenu")};rt("bMenuClose").onclick=Qn;rt("fps").style.display=Y.showFps?"block":"none";nt.measure=Y.showFps;var Hx=[1,5,10,15,20,25,30,40,50,60,90,120],lr=[["Tropical","Temperate","Boreal"],["Tropical","Temperate","Alpine"]],Eu=["Common","Uncommon","Rare"];Y.grow=Ct.get("grow","tree");Y.clim=null;Y.choice=Ct.get("choice",{});var lc=()=>Y.grow==="flower"?1:0,Ou=(i,t)=>i?nt.flowers.kinds[t].name:nt.species[t].name;function Bu(){let i=nt.areaAt(nt.goal.tx,nt.goal.tz);return i?i.t.biome:1}var Na=()=>Y.clim??Bu();function Vu(){let i=Ea(),t=Na();if(Y.grow==="flower")return nt.flowers.kinds.filter(n=>n.biome===t&&i.f.has(n.f)).map(n=>n.f);let e=Y.focusMin<20;return nt.species.filter(n=>n.shrub===e&&n.biomes>>t&1&&i.t.has(n.sp)).map(n=>n.sp)}var Aa=()=>`${Y.grow}:${Na()}:${Y.grow==="tree"&&Y.focusMin<20?"s":"t"}`;function Gu(){let i=Y.choice[Aa()];return i!=null&&i>=0&&Vu().includes(i)?i:-1}function Xx(i,t){let e=nt.areaAt(nt.goal.tx,nt.goal.tz);if(e&&Ht.gardenRoom(e.tile,e.area,i,t))return{...e,here:!0};let n=[];for(let s of nt.land.tiles)for(let r=0;r<100;r++){let a=s.gx*32+(r%10+.5)*3.2,o=s.gz*32+(Math.floor(r/10)+.5)*3.2;n.push([Math.hypot(a-nt.goal.tx,o-nt.goal.tz),s,r])}n.sort((s,r)=>s[0]-r[0]);for(let[,s,r]of n)if(Ht.gardenRoom(s.i,r,i,t))return{tile:s.i,area:r,t:s,here:!1};return null}function qx(i=Y.focusMin,t=Y.grow==="flower"){if(t){let n=Math.max(1,Math.ceil(i/30));return n>1?`${n} flower patches, one after another`:i<30?"A small flower patch":"A flower patch"}if(i<20)return"A shrub (20 min or more grows a tree)";let e=Math.floor(i/20)-1;return"A tree"+(e>0?` and ${e} shrub${e>1?"s":""} beside it`:"")+(i>=60?", grown big":"")}function Tu(i,t,e,n,s,r){let a=document.createElement("button");if(a.className="kind hit"+(t===s?" sel":""),n){let l=new Image;l.src=n,a.appendChild(l)}else{let l=document.createElement("i");l.textContent="?",a.appendChild(l)}let o=document.createElement("span");o.textContent=e,a.appendChild(o),a.onclick=()=>r(t),i.appendChild(a)}function Hi(){let i=rt("durs");i.innerHTML="";for(let a of Hx){let o=document.createElement("button");o.className="hit"+(a===Y.focusMin?" sel":""),o.textContent=a,o.onclick=()=>{Y.focusMin=a,Ct.set("focusMin",a),Hi()},i.appendChild(o)}Ln(rt("segGrow"),[["tree","Trees"],["flower","Flowers"]],Y.grow,a=>{Y.grow=a,Ct.set("grow",a),Hi()}),Ln(rt("segClim"),lr[lc()].map((a,o)=>[o,a]),Na(),a=>{Y.clim=a,Hi()});let t=Y.grow==="flower",e=Vu(),n=Gu(),s=rt("kinds");s.innerHTML="",Tu(s,-1,"Random",null,n,a=>{Y.choice[Aa()]=a,Ct.set("choice",Y.choice),Hi()});for(let a of e)Tu(s,a,Ou(t,a),nt.thumb(t?"flower":"tree",a),n,o=>{Y.choice[Aa()]=o,Ct.set("choice",Y.choice),Hi()});rt("kindNote").textContent=e.length?n<0?"Random can find new kinds; longer focus makes rare ones likelier.":"":"Random finds new kinds. Kinds you have found can be picked here.";let r=Xx(lc(),Y.focusMin);Y.spot=r,rt("whatText").textContent=qx(),rt("whereText").textContent=r?r.here?`Here, in ${r.t.name}`:`The nearest free ground, in ${r.t.name}`:"No room left for this: add land on the Map",rt("bStart").disabled=!r}rt("bFocus").onclick=()=>{if(Y.showcase){Dn("This is the showcase: switch to Mine in the Menu to plant",2400);return}Y.clim=null,Hi(),Ds("sFocus")};var bt=null;function Is(i=performance.now()){return bt?bt.acc+(bt.runFrom!=null?i-bt.runFrom:0):0}var cc=null;async function Wu(){try{cc=await navigator.wakeLock?.request("screen")}catch{}}rt("bStart").onclick=()=>{let i=Y.spot;i&&(Qn(),Hu({g:[i.t.gx,i.t.gz],a:i.area,kind:lc(),bio:Na(),min:Y.focusMin,seed:Math.random()*2147483647|0,main:Gu(),acc:0}))};function Ua(){bt&&!bt.done&&Ct.set("focus",{...bt.P,acc:Is()})}function Hu(i){let t=Ux(i.g[0],i.g[1]);if(t<0)return Ct.set("focus",null),!1;if(i.yaw==null){let e=nt.areaCentre(t,i.a);i.yaw=nt.bestYaw(e.x,e.z,i.kind?2.5:4)}return Ht.gardenStart(t,i.a,i.kind,i.bio,i.min,i.seed,i.yaw+Math.PI)?(i.main>=0&&Ht.gardenSetMain(i.main),bt={P:i,total:i.min*6e4,acc:i.acc||0,runFrom:performance.now(),done:!1,saved:{...nt.goal},lastSync:-1},Ht.gardenUpdate(bt.acc/6e4),nt.syncGarden(Ht.plants()),Ua(),Y.page="focus",rt("forest").classList.remove("on"),rt("focus").classList.add("on"),rt("fOf").textContent=`of ${i.min} min`,rt("fNote").textContent=Xu(),qu(!0),nt.occlude=!0,bt.lamp=nt.night>.35,nt.showLamp(bt.lamp,bt.view),Tn(!0),Wu(),Fa(),!0):(Ct.set("focus",null),Dn("No room there any more"),!1)}function Au(){return Ht.plants().find(i=>i.flags&128&&!(i.flags&4))}function Xu(){let i=bt.P.kind===1,t=i&&Yu()||Au(),e=t?Ou(i,t.sp):i?"Flowers":"A tree";return i?`${e} coming up here`:`${e} growing here`}function qu(i){let t=Ht.gardenView();bt.view=t;let e=nt.goal,n=Yu(t);if(t.flower){let s=n?Ht.patchSize(n.sp,n.minutes,n.seed).r:.8,r=n?nt.flowers.kinds[n.sp].height:.4;Object.assign(e,{tx:t.x,tz:t.z,dist:2.4+2.2*s+2*r,pitch:.72,lift:.3*r})}else{let s=2.6+1.8*t.h;Object.assign(e,{tx:t.x,tz:t.z,dist:s,pitch:.5,lift:.4*t.h})}i&&(e.yaw=bt.P.yaw),nt.clearing(t.x,t.z,t.flower?0:.25+.06*t.h)}function Yu(i=Ht.gardenView()){return Ht.plants().find(t=>t.flags&128&&Math.abs(t.x-i.x)<.02&&Math.abs(t.z-i.z)<.02)}var cr=null;function Fa(){clearTimeout(cr),!(!bt||bt.runFrom==null)&&(cr=setTimeout(()=>{bt&&!bt.done&&Is()>=bt.total?Ku():Fa()},Math.max(50,bt.total-Is()+30)))}document.addEventListener("visibilitychange",()=>{if(!bt||bt.done)return;let i=performance.now();document.hidden?(bt.runFrom!=null&&(bt.acc+=i-bt.runFrom,bt.runFrom=null),clearTimeout(cr),Ua()):(bt.runFrom=i,Wu(),Fa())});addEventListener("pagehide",Ua);function Yx(i){let t=Is(i),e=Math.min(1,t/bt.total),n=Math.floor(Math.min(t,bt.total)/1e3);if(rt("fElapsed").textContent=`${String(Math.floor(n/60)).padStart(2,"0")}:${String(n%60).padStart(2,"0")}`,rt("fPct").textContent=Math.floor(e*100)+"%",rt("fBar").style.width=(e*100).toFixed(1)+"%",i-bt.lastSync>200){bt.lastSync=i;let s=bt.view&&bt.view.x+","+bt.view.z;Ht.gardenUpdate(t/6e4),nt.syncGarden(Ht.plants());let r=Ht.gardenView();r.x+","+r.z!==s&&(qu(!1),rt("fNote").textContent=Xu(),bt.lamp&&nt.showLamp(!0,bt.view)),i-(bt.lastSave||0)>5e3&&(bt.lastSave=i,Ua())}!bt.done&&t>=bt.total&&Ku()}function Ku(){if(!bt||bt.done)return;bt.done=!0,clearTimeout(cr),bt.runFrom!=null&&(bt.acc+=performance.now()-bt.runFrom,bt.runFrom=null),lf();let i=Ea(),t=er(Cs()),e=Cs()>=3;Ht.gardenUpdate(bt.P.min+1);let n=Ht.plants().filter(h=>h.flags&128),s=n.find(h=>!(h.flags&4));Ht.gardenFinish(Math.floor(Date.now()/1e3)),nt.syncGarden(Ht.plants()),Fx(),Ct.set("focus",null),Y.totalMs+=bt.total,Ct.set("totalMs",Y.totalMs),Y.sessions.push({t:Date.now(),m:bt.P.min,k:bt.P.kind,sp:s?s.sp:-1}),Ct.set("sessions",Y.sessions.slice(-2e3)),nt.occlude=!1,nt.clearing(0,0,0);let r=Ea(),a=[];for(let[h]of r.t)i.t.has(h)||a.push(nt.species[h].name);for(let[h]of r.f)i.f.has(h)||a.push(nt.flowers.kinds[h].name);Object.assign(nt.goal,{dist:26,pitch:.85,lift:0}),c1();let o=Kx(bt.P.kind===1,n),c=er(Cs())>t?t?" Another deer has joined the herd.":" A deer has come to live in your forest.":!e&&Cs()>=3?" Birds have started to visit.":"";setTimeout(()=>{rt("doneTitle").textContent=a.length?"A new kind!":"Planted",rt("doneText").textContent=`${o} \xB7 ${bt.P.min} min.`+(a.length?` ${a.join(", ")} ${a.length>1?"are":"is"} new in your album.`:" It now stands in your forest.")+c,Ds("sDone")},2600)}function Kx(i,t){if(i){let s=[...new Set(t.map(r=>nt.flowers.kinds[r.sp].name))];return t.length>1?`${t.length} flower patches (${s.join(", ")})`:`A patch of ${s[0]}`}let e=t.find(s=>!(s.flags&4)),n=t.length-1;return(e?nt.species[e.sp].name:"A tree")+(n>0?` with ${n} shrub${n>1?"s":""}`:"")}rt("bDone").onclick=()=>{Qn(),$u()};function $u(){bt=null,cc?.release?.(),cc=null,Y.page="forest",nt.occlude=!1,nt.showLamp(!1),nt.clearing(0,0,0),rt("focus").classList.remove("on"),rt("forest").classList.add("on"),nt.goal.lift=0,nt.goal.dist<30&&(nt.goal.dist=40,nt.goal.pitch=.6),La(),Tn(!0)}var Ra=null,Zu=0,hr=rt("bGive");hr.addEventListener("pointerdown",i=>{hr.setPointerCapture(i.pointerId),Zu=performance.now(),Ra=requestAnimationFrame(Ju)});function Ju(){let i=(performance.now()-Zu)/2e3;if(rt("giveFill").style.width=Math.min(100,i*100)+"%",i>=1){ka(),$x();return}Ra=requestAnimationFrame(Ju)}function ka(){cancelAnimationFrame(Ra),Ra=null,rt("giveFill").style.width="0"}hr.addEventListener("pointerup",ka);hr.addEventListener("pointercancel",ka);hr.addEventListener("pointerleave",ka);function $x(){bt&&(clearTimeout(cr),Ht.gardenAbandon(),nt.syncGarden(Ht.plants()),Ct.set("focus",null),Dn(bt.P.kind?"The flowers are gone":"The sapling is gone"),$u())}var Ru=["Lowland","Low hills","Upland","Highland"];Y.albumTab="tree";var ar=[],Ca=0,Zx="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";function Jx(i,t,e,n){ar.push([i,t,e,n]),Ca||(Ca=requestAnimationFrame(ju))}function ju(){Ca=0;let i=performance.now();for(;ar.length&&performance.now()-i<12;){let[t,e,n,s]=ar.shift();t.isConnected&&(t.src=nt.thumb(e,n,s))}ar.length&&(Ca=requestAnimationFrame(ju))}function jx(i){if(i==="flower")return nt.flowers.kinds.map(e=>({id:e.f,fl:!0,name:e.name,cn:e.cn,clim:[e.biome],rar:e.rarity})).sort((e,n)=>e.clim[0]-n.clim[0]||e.rar-n.rar);let t=i==="shrub";return nt.species.filter(e=>e.shrub===t).map(e=>({id:e.sp,fl:!1,shrub:t,name:e.name,cn:e.cn,clim:[0,1,2].filter(n=>e.biomes>>n&1),rar:e.rarity})).sort((e,n)=>e.clim[0]-n.clim[0]||e.rar-n.rar||e.id-n.id)}function Qu(){let i=Ea(),t=nt.species.length,e=nt.flowers.kinds.length;rt("albumCount").textContent=`${i.t.size+i.f.size} of ${t+e} found`,Ln(rt("segAlbum"),[["tree","Trees"],["shrub","Shrubs"],["flower","Flowers"]],Y.albumTab,r=>{Y.albumTab=r,Qu()});let n=rt("albumGrid");n.innerHTML="",ar=[];let s=-1;for(let r of jx(Y.albumTab)){if(r.clim[0]!==s){s=r.clim[0];let h=document.createElement("div");h.className="ghead",h.textContent=lr[r.fl?1:0][s],n.appendChild(h)}let a=(r.fl?i.f:i.t).get(r.id)||0,o=document.createElement("button");o.className="cell hit"+(a?"":" unk");let l=new Image;l.alt="",l.src=Zx,o.appendChild(l),Jx(l,r.fl?"flower":"tree",r.id,!a);let c=document.createElement("span");if(c.textContent=a?r.name:"?",o.appendChild(c),a){let h=document.createElement("b");h.textContent=a,o.appendChild(h)}o.onclick=()=>Qx(r,a),n.appendChild(o)}rt("albumDetail").classList.remove("on")}function Qx(i,t){let e=rt("albumDetail");rt("kImg").src=nt.thumb(i.fl?"flower":"tree",i.id,!t),rt("kName").textContent=t?i.name:"Not found yet",rt("kCn").textContent=t?i.cn:"";let n=i.clim.map(s=>lr[i.fl?1:0][s]).join(" \xB7 ");rt("kInfo").textContent=t?`${Eu[i.rar]||""} ${i.fl?"flower":i.shrub?"shrub":"tree"} \xB7 ${n}. You have grown ${t}${i.fl?t>1?" patches":" patch":""}.`:`${Eu[i.rar]||""} \xB7 ${n}. Grow ${i.fl?"flowers":i.shrub?"shrubs (under 20 min)":"trees (20 min or more)"} with Random in this climate to find it${i.rar?"; longer focus makes it likelier":""}.`,rt("kGrow").style.display=t&&!Y.showcase?"":"none",rt("kGrow").onclick=()=>{Y.grow=i.fl?"flower":"tree";let s=Bu();Y.clim=i.clim.includes(s)?s:i.clim[0],!i.fl&&i.shrub&&Y.focusMin>=20&&(Y.focusMin=15),!i.fl&&!i.shrub&&Y.focusMin<20&&(Y.focusMin=25),Ct.set("focusMin",Y.focusMin),Ct.set("grow",Y.grow),Y.choice[Aa()]=i.id,Ct.set("choice",Y.choice),Hi(),Ds("sFocus")},e.classList.add("on")}rt("kBack").onclick=()=>rt("albumDetail").classList.remove("on");rt("bAlbum").onclick=()=>{Qu(),Ds("sAlbum")};rt("bAlbumClose").onclick=Qn;var Cu=[[3,2],[2,1],[1,1],[0,1],[3,2],[0,1],[3,2],[0,1]],rn=16,jn=null,vn=!1,Xi=-1,or=new Map;function t1(i){let t=i.gx+","+i.gz+":"+i.templ+":"+Y.plants.length;if(or.has(t))return or.get(t);let e=32,n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d"),r=s.createImageData(e,e),a=[[.36,.66,.24],[.4,.64,.28],[.31,.53,.36]][i.biome]||[.4,.64,.28];for(let o=0;o<e;o++)for(let l=0;l<e;l++){let c=i.gx*32+l+.5,h=i.gz*32+o+.5,u=nt.groundY(c,h),f=nt.surfaceY(c,h),d=nt.at(c,h),g;if(f>u+.04){let m=Math.min(1,(f-u)/1.5);g=[.38-.2*m,.62-.22*m,.78-.12*m]}else{let m=Math.max(-1,Math.min(1,(nt.groundY(c-1,h-1)-u)*.9)),p=d?Math.max(0,Math.min(1,(d.soil-.1)*2.5+(nt.slope(c,h)-.7))):0;g=a.map((x,_)=>(x*(1-p)+[.55,.54,.5][_]*p)*(1+.05*(u-8)*.25)*(1-.28*m))}let v=(o*e+l)*4;r.data[v]=g[0]*255,r.data[v+1]=g[1]*255,r.data[v+2]=g[2]*255,r.data[v+3]=255}s.putImageData(r,0,0),s.fillStyle="rgba(20,52,24,.85)";for(let o of Ht.plants())o.tile===i.i&&!(o.flags&1)&&s.fillRect(Math.floor(o.x-i.gx*32),Math.floor(o.z-i.gz*32),1,1);s.fillStyle="rgba(236,140,190,.9)";for(let o of Ht.plants())o.tile===i.i&&o.flags&1&&s.fillRect(Math.floor(o.x-i.gx*32),Math.floor(o.z-i.gz*32),1,1);return or.set(t,n),n}var Pa=(i,t)=>nt.land.tiles.find(e=>e.gx===i&&e.gz===t);function tf(i,t){return i<0||t<0||i>=rn||t>=rn||Pa(i,t)?!1:[[1,0],[-1,0],[0,1],[0,-1]].some(([e,n])=>Pa(i+e,t+n))}var e1=(i,t)=>[0,1,2,3,4,5,6,7].filter(e=>Ht.fits(i,t,e));function n1(){return Math.floor(je.w>je.h?Math.min(je.h-100,je.w-330,460):Math.min(je.w-68,460))}var Jn={x0:0,z0:0,n:rn};function i1(){let i=nt.land.tiles;if(!i.length)return{x0:0,z0:0,n:rn};let t=Math.min(...i.map(a=>a.gx))-2,e=Math.max(...i.map(a=>a.gx))+2,n=Math.min(...i.map(a=>a.gz))-2,s=Math.max(...i.map(a=>a.gz))+2,r=Math.min(rn,Math.max(7,e-t+1,s-n+1));return t=Math.max(0,Math.min(rn-r,Math.round((t+e+1-r)/2))),n=Math.max(0,Math.min(rn-r,Math.round((n+s+1-r)/2))),{x0:t,z0:n,n:r}}function ef(){Jn=i1();let i=rt("mapCv"),t=n1(),e=Math.min(3,devicePixelRatio||1),n=t/Jn.n;i.style.width=i.style.height=t+"px",i.nextElementSibling.style.height=je.w>je.h?t+"px":"",i.width=i.height=Math.round(t*e);let s=i.getContext("2d");s.setTransform(e,0,0,e,0,0),s.imageSmoothingEnabled=!1,s.fillStyle="#0d1412",s.fillRect(0,0,t,t),s.strokeStyle="rgba(255,255,255,.06)",s.lineWidth=1,s.translate(-Jn.x0*n,-Jn.z0*n);for(let o=1;o<rn;o++)s.beginPath(),s.moveTo(o*n,0),s.lineTo(o*n,rn*n),s.moveTo(0,o*n),s.lineTo(rn*n,o*n),s.stroke();for(let o of nt.land.tiles)s.drawImage(t1(o),o.gx*n,o.gz*n,n,n);if(!Y.showcase&&!vn){s.setLineDash([3,3]),s.strokeStyle="rgba(200,240,190,.45)",s.fillStyle="rgba(200,240,190,.7)",s.font=`${Math.round(n*.6)}px -apple-system,sans-serif`,s.textAlign="center",s.textBaseline="middle";for(let o=0;o<rn;o++)for(let l=0;l<rn;l++)tf(l,o)&&(s.strokeRect(l*n+2.5,o*n+2.5,n-5,n-5),s.fillText("+",l*n+n/2,o*n+n/2+1));s.setLineDash([])}let r=nt.goal.tx/32*n,a=nt.goal.tz/32*n;s.fillStyle="#fff",s.beginPath(),s.arc(r,a,Math.max(2.5,n*.12),0,7),s.fill(),jn&&(s.strokeStyle="#ffe27a",s.lineWidth=2,s.strokeRect(jn[0]*n+1,jn[1]*n+1,n-2,n-2)),nf()}function nf(){let i=rt("mapPanel");i.innerHTML="";let t=(l,c,h)=>{let u=document.createElement(l);return c&&(u.className=c),h!=null&&(u.textContent=h),i.appendChild(u),u};if(vn&&t("div","small big","Choose the land for your forest. You can add more land next to it later, on the Map."),!jn){t("div","small big",Y.showcase?"The showcase world. Tap a tile to go there.":"Tap a tile to go there, or a + to add land next to yours.");return}let[e,n]=jn,s=Pa(e,n);if(s&&!vn){t("h4","",s.name);let[l]=Cu[s.templ]||[0],c=Ht.plants().filter(f=>f.tile===s.i),h=c.filter(f=>!(f.flags&1)).length;t("div","small big",`${Ru[l]} \xB7 ${lr[0][s.biome]} \xB7 ${h} trees and shrubs${c.length-h?`, ${c.length-h} flower patches`:""}`);let u=t("button","primary go hit","Go there");u.onclick=()=>{Qn(),Object.assign(nt.goal,{tx:s.gx*32+16,tz:s.gz*32+16,dist:Math.max(nt.goal.dist,34),lift:0})};return}let r=vn?[0,1,2,3,4,5,6,7]:e1(e,n);if(!r.length){t("div","small big","No style of land fits here (the neighbours are too high or too low).");return}r.includes(Xi)||(Xi=r.includes(2)?2:r[0]),t("h4","",vn?"Your first land":"New land here");let a=t("div","styles");for(let l of r){let[c,h]=Cu[l],u=document.createElement("button");u.className="hit"+(l===Xi?" sel":""),u.innerHTML="<b></b><span></span>",u.children[0].textContent=Ht.templName(l),u.children[1].textContent=`${Ru[c]} \xB7 ${lr[0][h]}`,u.onclick=()=>{Xi=l,nf()},a.appendChild(u)}let o=t("button","primary go hit",vn?"Start here":"Add this land");o.onclick=()=>s1(e,n,Xi)}function s1(i,t,e){let n=Math.random()*65535|0|1,s=vn;s?(Y.world=[[i,t,e,n]],vn=!1,Ct.set("firstDone",!0)):Y.world.push([i,t,e,n]),Ct.set("world",Y.world),Qn(),r1(!s),Object.assign(nt.goal,{tx:i*32+16,tz:t*32+16,dist:44,pitch:.6,lift:0}),Dn(`${Ht.templName(e)} added`,1800)}function r1(i){nt.resetPlants(),or.clear(),Sa(Y.world),nt.setWorld(i),uc(),nt.syncGarden(Ht.plants()),La()}rt("mapCv").addEventListener("pointerdown",i=>{let t=rt("mapCv"),e=t.getBoundingClientRect(),n=t.offsetWidth,[s,r]=rr(i.clientX-(e.left+e.width/2),i.clientY-(e.top+e.height/2)),a=Jn.x0+Math.floor((s+n/2)/n*Jn.n),o=Jn.z0+Math.floor((r+n/2)/n*Jn.n);a<0||o<0||a>=rn||o>=rn||vn||(Pa(a,o)||!Y.showcase&&tf(a,o)?(jn=[a,o],Xi=-1):jn=null,ef())});function sf(i=!1){if(vn=i,i)jn=[Y.world[0][0],Y.world[0][1]];else{let t=nt.areaAt(nt.goal.tx,nt.goal.tz);jn=t?[t.t.gx,t.t.gz]:null}Xi=i?Y.world[0][2]:-1,rt("mapTitle").textContent=i?"Welcome to Focus Forest":"Map",Ds("sMap"),ef()}rt("bMap").onclick=()=>sf(!1);rt("bMapClose").onclick=()=>{vn&&(vn=!1,Ct.set("firstDone",!0)),Qn()};function rf(){return{app:"Focus Forest",v:rc,saved:new Date().toISOString(),world:Y.world,plants:Y.plants,totalMs:Y.totalMs,sessions:Y.sessions,choice:Y.choice}}async function a1(){let i=`focus-forest-${new Date().toISOString().slice(0,10)}.json`,t=new Blob([JSON.stringify(rf())],{type:"application/json"});try{let n=new File([t],i,{type:"application/json"});if(navigator.canShare?.({files:[n]})){await navigator.share({files:[n]}),Ct.set("lastBackup",Date.now()),Dn("Saved a copy");return}}catch(n){if(n.name==="AbortError")return}let e=document.createElement("a");e.href=URL.createObjectURL(t),e.download=i,document.body.appendChild(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3),Ct.set("lastBackup",Date.now()),Dn("Saved a copy")}var za=null;async function o1(i){let t=null;try{t=JSON.parse(await i.text())}catch{}if(!t||t.app!=="Focus Forest"||!Array.isArray(t.world)||!Array.isArray(t.plants)||!t.world.length){Dn("That is not a Focus Forest copy",2200);return}za=t,gn()}function l1(){let i=za;i&&(Ct.set("before-restore",rf()),Ct.set("world",i.world),Ct.set("plants",i.plants),Ct.set("totalMs",i.totalMs||0),Ct.set("sessions",i.sessions||[]),Ct.set("choice",i.choice||{}),Ct.set("focus",null),Ct.set("firstDone",!0),location.reload())}rt("bBackup").onclick=a1;rt("bRestore").onclick=()=>rt("fileIn").click();rt("fileIn").onchange=i=>{let t=i.target.files[0];i.target.value="",t&&o1(t)};rt("bRestoreYes").onclick=l1;rt("bRestoreNo").onclick=()=>{za=null,gn()};navigator.storage?.persist?.().catch(()=>{});var Ls=!1,af=null;rt("bDark").onclick=()=>{Ls=!0,rt("dark").classList.add("on"),Y.sleep==="dim"&&of()};function of(){if(!Ls)return;let i=rt("dimText");i.textContent=Math.floor(Is()/6e4)+" min",i.style.left=40+Math.random()*(innerWidth-140)+"px",i.style.top=innerHeight*.55+Math.random()*innerHeight*.3+"px",af=setTimeout(of,6e4-Is()%6e4+50)}function lf(){Ls&&(Ls=!1,clearTimeout(af),rt("dark").classList.remove("on"),rt("dimText").textContent="",mc())}rt("dark").addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),lf()});var Zn=null;addEventListener("pointerdown",()=>{if(Zn)Zn.state==="suspended"&&Zn.resume();else try{Zn=new(window.AudioContext||window.webkitAudioContext)}catch{}},{capture:!0});function c1(){if(!Zn)return;let i=Zn.currentTime;[[784,0],[988,.18],[1319,.36]].forEach(([t,e])=>{let n=Zn.createOscillator(),s=Zn.createGain();n.type="sine",n.frequency.value=t,s.gain.setValueAtTime(0,i+e),s.gain.linearRampToValueAtTime(.18,i+e+.02),s.gain.exponentialRampToValueAtTime(.001,i+e+1.2),n.connect(s).connect(Zn.destination),n.start(i+e),n.stop(i+e+1.3)})}var ur=performance.now(),ic=0,sc=ur;var sr=0,wa=0,ba=0,Ia=performance.now()+6e3;nt.setLightQ(0);var h1=Ct.get("guard",!0);function u1(i,t){if(!h1||i<Ia||t>.09){sr=0,wa=0;return}if(sr+=t,wa++,sr<2)return;let e=wa/sr;sr=0,wa=0,ba=e<54?ba+1:0,ba>=2&&nt.lightQ<3&&(nt.setLightQ(nt.lightQ+1),ba=0,Ia=i+3e3)}window.addEventListener("resize",()=>{Ia=performance.now()+4e3});var hc=!1;function mc(){!hc&&!Ls&&!document.hidden&&(hc=!0,ur=performance.now(),Ia=ur+3e3,requestAnimationFrame(cf))}document.addEventListener("visibilitychange",mc);function cf(i){if(Ls||document.hidden){hc=!1;return}requestAnimationFrame(cf);let t=Math.min(.1,(i-ur)/1e3);if(ur=i,bt&&!bt.done&&(Yx(i),Qe.size===0&&(nt.goal.yaw+=t*.035)),Vx(i),nt.update(t,i/1e3),ic++,u1(i,t),i-sc>500){fc(),bt&&!bt.done&&!bt.lamp&&nt.night>.35&&(bt.lamp=!0,nt.showLamp(!0,bt.view));let e=Ht.tileAt(nt.cam.tx,nt.cam.tz),n=e>=0?nt.land.tiles.find(r=>r.i===e):null,s=n?n.name:"";rt("tileName").textContent!==s&&(rt("tileName").textContent=s),Y.showFps&&(rt("fps").textContent=`${Math.round(ic*1e3/(i-sc))} fps \xB7 frame ${(nt.gpuMs||0).toFixed(1)} ms of 16.7 \xB7 light ${["full","-1","-2","-3"][nt.lightQ]} \xB7 ${nt.size[0]}\xD7${nt.size[1]}`),ic=0,sc=i}}Tn(!1);mc();if("serviceWorker"in navigator&&(location.hostname.endsWith("github.io")||location.search.includes("sw"))){navigator.serviceWorker.register("sw.js").catch(()=>{});let i=!1,t=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{i=t}),document.addEventListener("visibilitychange",()=>{i&&!document.hidden&&!bt&&!document.querySelector(".sheet.on")&&location.reload()})}if(!Ct.get("firstDone",!1)&&!Y.plants.length)setTimeout(()=>sf(!0),500);else{let i=Ct.get("focus",null);i&&Hu(i)&&Dn("Your focus goes on",2200)}window.__ff={S:Y,scene:nt,core:Ht,relayout:Tn,loadWorld:Lu,Group:Gi,get F(){return bt},MV:()=>Jn,skip(i){bt&&(bt.acc+=i,Fa())}};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
