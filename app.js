var jo="170";var su=0,Ol=1,ru=2;var Fc=1,au=2,bn=3,$n=0,Ce=1,ye=2,qn=0,Fi=1,gs=2,zl=3,Bl=4,ou=5,ci=100,lu=101,cu=102,hu=103,uu=104,fu=200,du=201,pu=202,mu=203,Fa=204,Oa=205,gu=206,vu=207,xu=208,_u=209,yu=210,Mu=211,bu=212,Su=213,wu=214,za=0,Ba=1,ka=2,ki=3,Ha=4,Va=5,Ga=6,Wa=7,Oc=0,Eu=1,Tu=2,Yn=0,Au=1,Ru=2,Cu=3,Pu=4,Iu=5,Lu=6,Du=7;var zc=300,Hi=301,Vi=302,Xa=303,qa=304,Pr=306,Ya=1e3,fi=1001,$a=1002,Ie=1003,Uu=1004;var ks=1005;var Ge=1006,aa=1007;var di=1008;var An=1009,Bc=1010,kc=1011,vs=1012,Qo=1013,Rn=1014,wn=1015,Ss=1016,tl=1017,el=1018,Gi=1020,Hc=35902,Vc=1021,Gc=1022,sn=1023,Wc=1024,Xc=1025,Oi=1026,Wi=1027,qc=1028,nl=1029,Yc=1030,il=1031;var sl=1033,lr=33776,cr=33777,hr=33778,ur=33779,Za=35840,Ja=35841,Ka=35842,ja=35843,Qa=36196,to=37492,eo=37496,no=37808,io=37809,so=37810,ro=37811,ao=37812,oo=37813,lo=37814,co=37815,ho=37816,uo=37817,fo=37818,po=37819,mo=37820,go=37821,fr=36492,vo=36494,xo=36495,$c=36283,_o=36284,yo=36285,Mo=36286;var dr=2300,bo=2301,oa=2302,kl=2400,Hl=2401,Vl=2402;var Nu=3200,Fu=3201;var Ou=0,zu=1,Wn="",$e="srgb",Kn="srgb-linear",Ir="linear",se="srgb";var Mi=7680;var Gl=519,Bu=512,ku=513,Hu=514,Zc=515,Vu=516,Gu=517,Wu=518,Xu=519,Wl=35044,Pn=35048;var Xl="300 es",En=2e3,pr=2001,Zn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ae=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var la=Math.PI/180,So=180/Math.PI;function ws(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ae[i&255]+Ae[i>>8&255]+Ae[i>>16&255]+Ae[i>>24&255]+"-"+Ae[t&255]+Ae[t>>8&255]+"-"+Ae[t>>16&15|64]+Ae[t>>24&255]+"-"+Ae[e&63|128]+Ae[e>>8&255]+"-"+Ae[e>>16&255]+Ae[e>>24&255]+Ae[n&255]+Ae[n>>8&255]+Ae[n>>16&255]+Ae[n>>24&255]).toLowerCase()}function Oe(i,t,e){return Math.max(t,Math.min(e,i))}function qu(i,t){return(i%t+t)%t}function ca(i,t,e){return(1-e)*i+e*t}function ls(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function Fe(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var Kt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Ht=class i{constructor(t,e,n,s,r,a,o,l,h){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h)}set(t,e,n,s,r,a,o,l,h){let c=this.elements;return c[0]=t,c[1]=s,c[2]=o,c[3]=e,c[4]=r,c[5]=l,c[6]=n,c[7]=a,c[8]=h,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],h=n[1],c=n[4],u=n[7],f=n[2],p=n[5],g=n[8],x=s[0],m=s[3],d=s[6],y=s[1],_=s[4],v=s[7],C=s[2],E=s[5],A=s[8];return r[0]=a*x+o*y+l*C,r[3]=a*m+o*_+l*E,r[6]=a*d+o*v+l*A,r[1]=h*x+c*y+u*C,r[4]=h*m+c*_+u*E,r[7]=h*d+c*v+u*A,r[2]=f*x+p*y+g*C,r[5]=f*m+p*_+g*E,r[8]=f*d+p*v+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8];return e*a*c-e*o*h-n*r*c+n*o*l+s*r*h-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=c*a-o*h,f=o*l-c*r,p=h*r-a*l,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let x=1/g;return t[0]=u*x,t[1]=(s*h-c*n)*x,t[2]=(o*n-s*a)*x,t[3]=f*x,t[4]=(c*e-s*l)*x,t[5]=(s*r-o*e)*x,t[6]=p*x,t[7]=(n*l-h*e)*x,t[8]=(a*e-n*r)*x,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),h=Math.sin(r);return this.set(n*l,n*h,-n*(l*a+h*o)+a+t,-s*h,s*l,-s*(-h*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(ha.makeScale(t,e)),this}rotate(t){return this.premultiply(ha.makeRotation(-t)),this}translate(t,e){return this.premultiply(ha.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},ha=new Ht;function Jc(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function mr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Yu(){let i=mr("canvas");return i.style.display="block",i}var ql={};function ds(i){i in ql||(ql[i]=!0,console.warn(i))}function $u(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Zu(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function Ju(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var Jt={enabled:!0,workingColorSpace:Kn,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===se&&(i.r=Tn(i.r),i.g=Tn(i.g),i.b=Tn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===se&&(i.r=zi(i.r),i.g=zi(i.g),i.b=zi(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===Wn?Ir:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Tn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function zi(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Yl=[.64,.33,.3,.6,.15,.06],$l=[.2126,.7152,.0722],Zl=[.3127,.329],Jl=new Ht().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Kl=new Ht().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);Jt.define({[Kn]:{primaries:Yl,whitePoint:Zl,transfer:Ir,toXYZ:Jl,fromXYZ:Kl,luminanceCoefficients:$l,workingColorSpaceConfig:{unpackColorSpace:$e},outputColorSpaceConfig:{drawingBufferColorSpace:$e}},[$e]:{primaries:Yl,whitePoint:Zl,transfer:se,toXYZ:Jl,fromXYZ:Kl,luminanceCoefficients:$l,outputColorSpaceConfig:{drawingBufferColorSpace:$e}}});var bi,wo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{bi===void 0&&(bi=mr("canvas")),bi.width=t.width,bi.height=t.height;let n=bi.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=bi}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=mr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Tn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Tn(e[n]/255)*255):e[n]=Tn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Ku=0,gr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Ku++}),this.uuid=ws(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(ua(s[a].image)):r.push(ua(s[a]))}else r=ua(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function ua(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var ju=0,We=class i extends Zn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=fi,s=fi,r=Ge,a=di,o=sn,l=An,h=i.DEFAULT_ANISOTROPY,c=Wn){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:ju++}),this.uuid=ws(),this.name="",this.source=new gr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=h,this.format=o,this.internalFormat=null,this.type=l,this.offset=new Kt(0,0),this.repeat=new Kt(1,1),this.center=new Kt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Ht,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=c,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==zc)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case Ya:t.x=t.x-Math.floor(t.x);break;case fi:t.x=t.x<0?0:1;break;case $a:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case Ya:t.y=t.y-Math.floor(t.y);break;case fi:t.y=t.y<0?0:1;break;case $a:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};We.DEFAULT_IMAGE=null;We.DEFAULT_MAPPING=zc;We.DEFAULT_ANISOTROPY=1;var ve=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,h=l[0],c=l[4],u=l[8],f=l[1],p=l[5],g=l[9],x=l[2],m=l[6],d=l[10];if(Math.abs(c-f)<.01&&Math.abs(u-x)<.01&&Math.abs(g-m)<.01){if(Math.abs(c+f)<.1&&Math.abs(u+x)<.1&&Math.abs(g+m)<.1&&Math.abs(h+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(h+1)/2,v=(p+1)/2,C=(d+1)/2,E=(c+f)/4,A=(u+x)/4,R=(g+m)/4;return _>v&&_>C?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=A/n):v>C?v<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(v),n=E/s,r=R/s):C<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(C),n=A/r,s=R/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-x)*(u-x)+(f-c)*(f-c));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-x)/y,this.z=(f-c)/y,this.w=Math.acos((h+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Eo=class extends Zn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new ve(0,0,t,e),this.scissorTest=!1,this.viewport=new ve(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:Ge,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new We(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new gr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Xe=class extends Eo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},vr=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var To=class extends We{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=Ie,this.minFilter=Ie,this.wrapR=fi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var un=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],h=n[s+1],c=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],x=r[a+3];if(o===0){t[e+0]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=x;return}if(u!==x||l!==f||h!==p||c!==g){let m=1-o,d=l*f+h*p+c*g+u*x,y=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let C=Math.sqrt(_),E=Math.atan2(C,d*y);m=Math.sin(m*E)/C,o=Math.sin(o*E)/C}let v=o*y;if(l=l*m+f*v,h=h*m+p*v,c=c*m+g*v,u=u*m+x*v,m===1-o){let C=1/Math.sqrt(l*l+h*h+c*c+u*u);l*=C,h*=C,c*=C,u*=C}}t[e]=l,t[e+1]=h,t[e+2]=c,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],h=n[s+2],c=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+c*u+l*p-h*f,t[e+1]=l*g+c*f+h*u-o*p,t[e+2]=h*g+c*p+o*f-l*u,t[e+3]=c*g-o*u-l*f-h*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,h=o(n/2),c=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*c*u+h*p*g,this._y=h*p*u-f*c*g,this._z=h*c*g+f*p*u,this._w=h*c*u-f*p*g;break;case"YXZ":this._x=f*c*u+h*p*g,this._y=h*p*u-f*c*g,this._z=h*c*g-f*p*u,this._w=h*c*u+f*p*g;break;case"ZXY":this._x=f*c*u-h*p*g,this._y=h*p*u+f*c*g,this._z=h*c*g+f*p*u,this._w=h*c*u-f*p*g;break;case"ZYX":this._x=f*c*u-h*p*g,this._y=h*p*u+f*c*g,this._z=h*c*g-f*p*u,this._w=h*c*u+f*p*g;break;case"YZX":this._x=f*c*u+h*p*g,this._y=h*p*u+f*c*g,this._z=h*c*g-f*p*u,this._w=h*c*u-f*p*g;break;case"XZY":this._x=f*c*u-h*p*g,this._y=h*p*u-f*c*g,this._z=h*c*g+f*p*u,this._w=h*c*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],h=e[2],c=e[6],u=e[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(c-l)*p,this._y=(r-h)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(c-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+h)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-h)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+c)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+h)/p,this._y=(l+c)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Oe(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,h=e._z,c=e._w;return this._x=n*c+a*o+s*h-r*l,this._y=s*c+a*l+r*o-n*h,this._z=r*c+a*h+n*l-s*o,this._w=a*c-n*o-s*l-r*h,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let h=Math.sqrt(l),c=Math.atan2(h,o),u=Math.sin((1-e)*c)/h,f=Math.sin(e*c)/h;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},L=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(jl.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(jl.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,h=2*(a*s-o*n),c=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*h+a*u-o*c,this.y=n+l*c+o*h-r*u,this.z=s+l*u+r*c-a*h,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return fa.copy(this).projectOnVector(t),this.sub(fa)}reflect(t){return this.sub(fa.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Oe(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},fa=new L,jl=new un,pi=class{constructor(t=new L(1/0,1/0,1/0),e=new L(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(tn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(tn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=tn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,tn):tn.fromBufferAttribute(r,a),tn.applyMatrix4(t.matrixWorld),this.expandByPoint(tn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),Hs.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),Hs.copy(n.boundingBox)),Hs.applyMatrix4(t.matrixWorld),this.union(Hs)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,tn),tn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(cs),Vs.subVectors(this.max,cs),Si.subVectors(t.a,cs),wi.subVectors(t.b,cs),Ei.subVectors(t.c,cs),zn.subVectors(wi,Si),Bn.subVectors(Ei,wi),ni.subVectors(Si,Ei);let e=[0,-zn.z,zn.y,0,-Bn.z,Bn.y,0,-ni.z,ni.y,zn.z,0,-zn.x,Bn.z,0,-Bn.x,ni.z,0,-ni.x,-zn.y,zn.x,0,-Bn.y,Bn.x,0,-ni.y,ni.x,0];return!da(e,Si,wi,Ei,Vs)||(e=[1,0,0,0,1,0,0,0,1],!da(e,Si,wi,Ei,Vs))?!1:(Gs.crossVectors(zn,Bn),e=[Gs.x,Gs.y,Gs.z],da(e,Si,wi,Ei,Vs))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,tn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(tn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(vn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),vn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),vn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),vn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),vn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),vn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),vn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),vn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(vn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},vn=[new L,new L,new L,new L,new L,new L,new L,new L],tn=new L,Hs=new pi,Si=new L,wi=new L,Ei=new L,zn=new L,Bn=new L,ni=new L,cs=new L,Vs=new L,Gs=new L,ii=new L;function da(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){ii.fromArray(i,r);let o=s.x*Math.abs(ii.x)+s.y*Math.abs(ii.y)+s.z*Math.abs(ii.z),l=t.dot(ii),h=e.dot(ii),c=n.dot(ii);if(Math.max(-Math.max(l,h,c),Math.min(l,h,c))>o)return!1}return!0}var Qu=new pi,hs=new L,pa=new L,xs=class{constructor(t=new L,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):Qu.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;hs.subVectors(t,this.center);let e=hs.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(hs,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(pa.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(hs.copy(t.center).add(pa)),this.expandByPoint(hs.copy(t.center).sub(pa))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},xn=new L,ma=new L,Ws=new L,kn=new L,ga=new L,Xs=new L,va=new L,Ao=class{constructor(t=new L,e=new L(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,xn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=xn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(xn.copy(this.origin).addScaledVector(this.direction,e),xn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){ma.copy(t).add(e).multiplyScalar(.5),Ws.copy(e).sub(t).normalize(),kn.copy(this.origin).sub(ma);let r=t.distanceTo(e)*.5,a=-this.direction.dot(Ws),o=kn.dot(this.direction),l=-kn.dot(Ws),h=kn.lengthSq(),c=Math.abs(1-a*a),u,f,p,g;if(c>0)if(u=a*l-o,f=a*o-l,g=r*c,u>=0)if(f>=-g)if(f<=g){let x=1/c;u*=x,f*=x,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+h}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+h;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+h;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+h):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+h):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+h);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+h;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(ma).addScaledVector(Ws,f),p}intersectSphere(t,e){xn.subVectors(t.center,this.origin);let n=xn.dot(this.direction),s=xn.dot(xn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,h=1/this.direction.x,c=1/this.direction.y,u=1/this.direction.z,f=this.origin;return h>=0?(n=(t.min.x-f.x)*h,s=(t.max.x-f.x)*h):(n=(t.max.x-f.x)*h,s=(t.min.x-f.x)*h),c>=0?(r=(t.min.y-f.y)*c,a=(t.max.y-f.y)*c):(r=(t.max.y-f.y)*c,a=(t.min.y-f.y)*c),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,xn)!==null}intersectTriangle(t,e,n,s,r){ga.subVectors(e,t),Xs.subVectors(n,t),va.crossVectors(ga,Xs);let a=this.direction.dot(va),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;kn.subVectors(this.origin,t);let l=o*this.direction.dot(Xs.crossVectors(kn,Xs));if(l<0)return null;let h=o*this.direction.dot(ga.cross(kn));if(h<0||l+h>a)return null;let c=-o*kn.dot(va);return c<0?null:this.at(c/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class i{constructor(t,e,n,s,r,a,o,l,h,c,u,f,p,g,x,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,h,c,u,f,p,g,x,m)}set(t,e,n,s,r,a,o,l,h,c,u,f,p,g,x,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=h,d[6]=c,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=x,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Ti.setFromMatrixColumn(t,0).length(),r=1/Ti.setFromMatrixColumn(t,1).length(),a=1/Ti.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),h=Math.sin(s),c=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*c,p=a*u,g=o*c,x=o*u;e[0]=l*c,e[4]=-l*u,e[8]=h,e[1]=p+g*h,e[5]=f-x*h,e[9]=-o*l,e[2]=x-f*h,e[6]=g+p*h,e[10]=a*l}else if(t.order==="YXZ"){let f=l*c,p=l*u,g=h*c,x=h*u;e[0]=f+x*o,e[4]=g*o-p,e[8]=a*h,e[1]=a*u,e[5]=a*c,e[9]=-o,e[2]=p*o-g,e[6]=x+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*c,p=l*u,g=h*c,x=h*u;e[0]=f-x*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*c,e[9]=x-f*o,e[2]=-a*h,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*c,p=a*u,g=o*c,x=o*u;e[0]=l*c,e[4]=g*h-p,e[8]=f*h+x,e[1]=l*u,e[5]=x*h+f,e[9]=p*h-g,e[2]=-h,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*h,g=o*l,x=o*h;e[0]=l*c,e[4]=x-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*c,e[9]=-o*c,e[2]=-h*c,e[6]=p*u+g,e[10]=f-x*u}else if(t.order==="XZY"){let f=a*l,p=a*h,g=o*l,x=o*h;e[0]=l*c,e[4]=-u,e[8]=h*c,e[1]=f*u+x,e[5]=a*c,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*c,e[10]=x*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(tf,t,ef)}lookAt(t,e,n){let s=this.elements;return He.subVectors(t,e),He.lengthSq()===0&&(He.z=1),He.normalize(),Hn.crossVectors(n,He),Hn.lengthSq()===0&&(Math.abs(n.z)===1?He.x+=1e-4:He.z+=1e-4,He.normalize(),Hn.crossVectors(n,He)),Hn.normalize(),qs.crossVectors(He,Hn),s[0]=Hn.x,s[4]=qs.x,s[8]=He.x,s[1]=Hn.y,s[5]=qs.y,s[9]=He.y,s[2]=Hn.z,s[6]=qs.z,s[10]=He.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],h=n[12],c=n[1],u=n[5],f=n[9],p=n[13],g=n[2],x=n[6],m=n[10],d=n[14],y=n[3],_=n[7],v=n[11],C=n[15],E=s[0],A=s[4],R=s[8],S=s[12],b=s[1],P=s[5],z=s[9],F=s[13],G=s[2],J=s[6],k=s[10],tt=s[14],H=s[3],rt=s[7],Y=s[11],ht=s[15];return r[0]=a*E+o*b+l*G+h*H,r[4]=a*A+o*P+l*J+h*rt,r[8]=a*R+o*z+l*k+h*Y,r[12]=a*S+o*F+l*tt+h*ht,r[1]=c*E+u*b+f*G+p*H,r[5]=c*A+u*P+f*J+p*rt,r[9]=c*R+u*z+f*k+p*Y,r[13]=c*S+u*F+f*tt+p*ht,r[2]=g*E+x*b+m*G+d*H,r[6]=g*A+x*P+m*J+d*rt,r[10]=g*R+x*z+m*k+d*Y,r[14]=g*S+x*F+m*tt+d*ht,r[3]=y*E+_*b+v*G+C*H,r[7]=y*A+_*P+v*J+C*rt,r[11]=y*R+_*z+v*k+C*Y,r[15]=y*S+_*F+v*tt+C*ht,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],h=t[13],c=t[2],u=t[6],f=t[10],p=t[14],g=t[3],x=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*h*u-r*o*f+n*h*f+s*o*p-n*l*p)+x*(+e*l*p-e*h*f+r*a*f-s*a*p+s*h*c-r*l*c)+m*(+e*h*u-e*o*p-r*a*u+n*a*p+r*o*c-n*h*c)+d*(-s*o*c-e*l*u+e*o*f+s*a*u-n*a*f+n*l*c)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],h=t[7],c=t[8],u=t[9],f=t[10],p=t[11],g=t[12],x=t[13],m=t[14],d=t[15],y=u*m*h-x*f*h+x*l*p-o*m*p-u*l*d+o*f*d,_=g*f*h-c*m*h-g*l*p+a*m*p+c*l*d-a*f*d,v=c*x*h-g*u*h+g*o*p-a*x*p-c*o*d+a*u*d,C=g*u*l-c*x*l-g*o*f+a*x*f+c*o*m-a*u*m,E=e*y+n*_+s*v+r*C;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=y*A,t[1]=(x*f*r-u*m*r-x*s*p+n*m*p+u*s*d-n*f*d)*A,t[2]=(o*m*r-x*l*r+x*s*h-n*m*h-o*s*d+n*l*d)*A,t[3]=(u*l*r-o*f*r-u*s*h+n*f*h+o*s*p-n*l*p)*A,t[4]=_*A,t[5]=(c*m*r-g*f*r+g*s*p-e*m*p-c*s*d+e*f*d)*A,t[6]=(g*l*r-a*m*r-g*s*h+e*m*h+a*s*d-e*l*d)*A,t[7]=(a*f*r-c*l*r+c*s*h-e*f*h-a*s*p+e*l*p)*A,t[8]=v*A,t[9]=(g*u*r-c*x*r-g*n*p+e*x*p+c*n*d-e*u*d)*A,t[10]=(a*x*r-g*o*r+g*n*h-e*x*h-a*n*d+e*o*d)*A,t[11]=(c*o*r-a*u*r-c*n*h+e*u*h+a*n*p-e*o*p)*A,t[12]=C*A,t[13]=(c*x*s-g*u*s+g*n*f-e*x*f-c*n*m+e*u*m)*A,t[14]=(g*o*s-a*x*s-g*n*l+e*x*l+a*n*m-e*o*m)*A,t[15]=(a*u*s-c*o*s+c*n*l-e*u*l-a*n*f+e*o*f)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,h=r*a,c=r*o;return this.set(h*a+n,h*o-s*l,h*l+s*o,0,h*o+s*l,c*o+n,c*l-s*a,0,h*l-s*o,c*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,h=r+r,c=a+a,u=o+o,f=r*h,p=r*c,g=r*u,x=a*c,m=a*u,d=o*u,y=l*h,_=l*c,v=l*u,C=n.x,E=n.y,A=n.z;return s[0]=(1-(x+d))*C,s[1]=(p+v)*C,s[2]=(g-_)*C,s[3]=0,s[4]=(p-v)*E,s[5]=(1-(f+d))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+_)*A,s[9]=(m-y)*A,s[10]=(1-(f+x))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Ti.set(s[0],s[1],s[2]).length(),a=Ti.set(s[4],s[5],s[6]).length(),o=Ti.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],en.copy(this);let h=1/r,c=1/a,u=1/o;return en.elements[0]*=h,en.elements[1]*=h,en.elements[2]*=h,en.elements[4]*=c,en.elements[5]*=c,en.elements[6]*=c,en.elements[8]*=u,en.elements[9]*=u,en.elements[10]*=u,e.setFromRotationMatrix(en),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=En){let l=this.elements,h=2*r/(e-t),c=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,g;if(o===En)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===pr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=h,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=c,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=En){let l=this.elements,h=1/(e-t),c=1/(n-s),u=1/(a-r),f=(e+t)*h,p=(n+s)*c,g,x;if(o===En)g=(a+r)*u,x=-2*u;else if(o===pr)g=r*u,x=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*h,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*c,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=x,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Ti=new L,en=new ne,tf=new L(0,0,0),ef=new L(1,1,1),Hn=new L,qs=new L,He=new L,Ql=new ne,tc=new un,Cn=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],h=s[5],c=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Oe(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-c,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,h),this._z=0);break;case"YXZ":this._x=Math.asin(-Oe(c,-1,1)),Math.abs(c)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,h)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Oe(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,h)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Oe(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,h));break;case"YZX":this._z=Math.asin(Oe(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-c,h),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Oe(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,h),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-c,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ql.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ql,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return tc.setFromEuler(this),this.setFromQuaternion(tc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Cn.DEFAULT_ORDER="XYZ";var xr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},nf=0,ec=new L,Ai=new un,_n=new ne,Ys=new L,us=new L,sf=new L,rf=new un,nc=new L(1,0,0),ic=new L(0,1,0),sc=new L(0,0,1),rc={type:"added"},af={type:"removed"},Ri={type:"childadded",child:null},xa={type:"childremoved",child:null},rn=class i extends Zn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:nf++}),this.uuid=ws(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new L,e=new Cn,n=new un,s=new L(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Ht}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new xr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.multiply(Ai),this}rotateOnWorldAxis(t,e){return Ai.setFromAxisAngle(t,e),this.quaternion.premultiply(Ai),this}rotateX(t){return this.rotateOnAxis(nc,t)}rotateY(t){return this.rotateOnAxis(ic,t)}rotateZ(t){return this.rotateOnAxis(sc,t)}translateOnAxis(t,e){return ec.copy(t).applyQuaternion(this.quaternion),this.position.add(ec.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(nc,t)}translateY(t){return this.translateOnAxis(ic,t)}translateZ(t){return this.translateOnAxis(sc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(_n.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?Ys.copy(t):Ys.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),us.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?_n.lookAt(us,Ys,this.up):_n.lookAt(Ys,us,this.up),this.quaternion.setFromRotationMatrix(_n),s&&(_n.extractRotation(s.matrixWorld),Ai.setFromRotationMatrix(_n),this.quaternion.premultiply(Ai.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(rc),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(af),xa.child=t,this.dispatchEvent(xa),xa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),_n.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),_n.multiply(t.parent.matrixWorld)),t.applyMatrix4(_n),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(rc),Ri.child=t,this.dispatchEvent(Ri),Ri.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,t,sf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(us,rf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let h=0,c=l.length;h<c;h++){let u=l[h];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,h=this.material.length;l<h;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),h=a(t.textures),c=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),h.length>0&&(n.textures=h),c.length>0&&(n.images=c),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let h in o){let c=o[h];delete c.metadata,l.push(c)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};rn.DEFAULT_UP=new L(0,1,0);rn.DEFAULT_MATRIX_AUTO_UPDATE=!0;rn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var nn=new L,yn=new L,_a=new L,Mn=new L,Ci=new L,Pi=new L,ac=new L,ya=new L,Ma=new L,ba=new L,Sa=new ve,wa=new ve,Ea=new ve,hi=class i{constructor(t=new L,e=new L,n=new L){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),nn.subVectors(t,e),s.cross(nn);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){nn.subVectors(s,e),yn.subVectors(n,e),_a.subVectors(t,e);let a=nn.dot(nn),o=nn.dot(yn),l=nn.dot(_a),h=yn.dot(yn),c=yn.dot(_a),u=a*h-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(h*l-o*c)*f,g=(a*c-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,Mn)===null?!1:Mn.x>=0&&Mn.y>=0&&Mn.x+Mn.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,Mn)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,Mn.x),l.addScaledVector(a,Mn.y),l.addScaledVector(o,Mn.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Sa.setScalar(0),wa.setScalar(0),Ea.setScalar(0),Sa.fromBufferAttribute(t,e),wa.fromBufferAttribute(t,n),Ea.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Sa,r.x),a.addScaledVector(wa,r.y),a.addScaledVector(Ea,r.z),a}static isFrontFacing(t,e,n,s){return nn.subVectors(n,e),yn.subVectors(t,e),nn.cross(yn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return nn.subVectors(this.c,this.b),yn.subVectors(this.a,this.b),nn.cross(yn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Ci.subVectors(s,n),Pi.subVectors(r,n),ya.subVectors(t,n);let l=Ci.dot(ya),h=Pi.dot(ya);if(l<=0&&h<=0)return e.copy(n);Ma.subVectors(t,s);let c=Ci.dot(Ma),u=Pi.dot(Ma);if(c>=0&&u<=c)return e.copy(s);let f=l*u-c*h;if(f<=0&&l>=0&&c<=0)return a=l/(l-c),e.copy(n).addScaledVector(Ci,a);ba.subVectors(t,r);let p=Ci.dot(ba),g=Pi.dot(ba);if(g>=0&&p<=g)return e.copy(r);let x=p*h-l*g;if(x<=0&&h>=0&&g<=0)return o=h/(h-g),e.copy(n).addScaledVector(Pi,o);let m=c*g-p*u;if(m<=0&&u-c>=0&&p-g>=0)return ac.subVectors(r,s),o=(u-c)/(u-c+(p-g)),e.copy(s).addScaledVector(ac,o);let d=1/(m+x+f);return a=x*d,o=f*d,e.copy(n).addScaledVector(Ci,a).addScaledVector(Pi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Kc={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},Vn={h:0,s:0,l:0},$s={h:0,s:0,l:0};function Ta(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Ot=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=$e){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,Jt.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=Jt.workingColorSpace){return this.r=t,this.g=e,this.b=n,Jt.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=Jt.workingColorSpace){if(t=qu(t,1),e=Oe(e,0,1),n=Oe(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=Ta(a,r,t+1/3),this.g=Ta(a,r,t),this.b=Ta(a,r,t-1/3)}return Jt.toWorkingColorSpace(this,s),this}setStyle(t,e=$e){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=$e){let n=Kc[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Tn(t.r),this.g=Tn(t.g),this.b=Tn(t.b),this}copyLinearToSRGB(t){return this.r=zi(t.r),this.g=zi(t.g),this.b=zi(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=$e){return Jt.fromWorkingColorSpace(Re.copy(this),t),Math.round(Oe(Re.r*255,0,255))*65536+Math.round(Oe(Re.g*255,0,255))*256+Math.round(Oe(Re.b*255,0,255))}getHexString(t=$e){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=Jt.workingColorSpace){Jt.fromWorkingColorSpace(Re.copy(this),e);let n=Re.r,s=Re.g,r=Re.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,h,c=(o+a)/2;if(o===a)l=0,h=0;else{let u=a-o;switch(h=c<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=h,t.l=c,t}getRGB(t,e=Jt.workingColorSpace){return Jt.fromWorkingColorSpace(Re.copy(this),e),t.r=Re.r,t.g=Re.g,t.b=Re.b,t}getStyle(t=$e){Jt.fromWorkingColorSpace(Re.copy(this),t);let e=Re.r,n=Re.g,s=Re.b;return t!==$e?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(Vn),this.setHSL(Vn.h+t,Vn.s+e,Vn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(Vn),t.getHSL($s);let n=ca(Vn.h,$s.h,e),s=ca(Vn.s,$s.s,e),r=ca(Vn.l,$s.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Re=new Ot;Ot.NAMES=Kc;var of=0,Xi=class extends Zn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:of++}),this.uuid=ws(),this.name="",this.blending=Fi,this.side=$n,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=Fa,this.blendDst=Oa,this.blendEquation=ci,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Ot(0,0,0),this.blendAlpha=0,this.depthFunc=ki,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=Gl,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Mi,this.stencilZFail=Mi,this.stencilZPass=Mi,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Fi&&(n.blending=this.blending),this.side!==$n&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==Fa&&(n.blendSrc=this.blendSrc),this.blendDst!==Oa&&(n.blendDst=this.blendDst),this.blendEquation!==ci&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==ki&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==Gl&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Mi&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Mi&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Mi&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},_r=class extends Xi{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Ot(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Cn,this.combine=Oc,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var _e=new L,Zs=new Kt,fe=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=Wl,this.updateRanges=[],this.gpuType=wn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)Zs.fromBufferAttribute(this,e),Zs.applyMatrix3(t),this.setXY(e,Zs.x,Zs.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix3(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyMatrix4(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.applyNormalMatrix(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)_e.fromBufferAttribute(this,e),_e.transformDirection(t),this.setXYZ(e,_e.x,_e.y,_e.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ls(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=Fe(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ls(e,this.array)),e}setX(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ls(e,this.array)),e}setY(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ls(e,this.array)),e}setZ(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ls(e,this.array)),e}setW(t,e){return this.normalized&&(e=Fe(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=Fe(e,this.array),n=Fe(n,this.array),s=Fe(s,this.array),r=Fe(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==Wl&&(t.usage=this.usage),t}};var yr=class extends fe{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Mr=class extends fe{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Xt=class extends fe{constructor(t,e,n){super(new Float32Array(t),e,n)}},lf=0,Ye=new ne,Aa=new rn,Ii=new L,Ve=new pi,fs=new pi,we=new L,Me=class i extends Zn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:lf++}),this.uuid=ws(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Jc(t)?Mr:yr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Ht().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Ye.makeRotationFromQuaternion(t),this.applyMatrix4(Ye),this}rotateX(t){return Ye.makeRotationX(t),this.applyMatrix4(Ye),this}rotateY(t){return Ye.makeRotationY(t),this.applyMatrix4(Ye),this}rotateZ(t){return Ye.makeRotationZ(t),this.applyMatrix4(Ye),this}translate(t,e,n){return Ye.makeTranslation(t,e,n),this.applyMatrix4(Ye),this}scale(t,e,n){return Ye.makeScale(t,e,n),this.applyMatrix4(Ye),this}lookAt(t){return Aa.lookAt(t),Aa.updateMatrix(),this.applyMatrix4(Aa.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Ii).negate(),this.translate(Ii.x,Ii.y,Ii.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Xt(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new pi);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new L(-1/0,-1/0,-1/0),new L(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ve.setFromBufferAttribute(r),this.morphTargetsRelative?(we.addVectors(this.boundingBox.min,Ve.min),this.boundingBox.expandByPoint(we),we.addVectors(this.boundingBox.max,Ve.max),this.boundingBox.expandByPoint(we)):(this.boundingBox.expandByPoint(Ve.min),this.boundingBox.expandByPoint(Ve.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new xs);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new L,1/0);return}if(t){let n=this.boundingSphere.center;if(Ve.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];fs.setFromBufferAttribute(o),this.morphTargetsRelative?(we.addVectors(Ve.min,fs.min),Ve.expandByPoint(we),we.addVectors(Ve.max,fs.max),Ve.expandByPoint(we)):(Ve.expandByPoint(fs.min),Ve.expandByPoint(fs.max))}Ve.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)we.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(we));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let h=0,c=o.count;h<c;h++)we.fromBufferAttribute(o,h),l&&(Ii.fromBufferAttribute(t,h),we.add(Ii)),s=Math.max(s,n.distanceToSquared(we))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new fe(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let R=0;R<n.count;R++)o[R]=new L,l[R]=new L;let h=new L,c=new L,u=new L,f=new Kt,p=new Kt,g=new Kt,x=new L,m=new L;function d(R,S,b){h.fromBufferAttribute(n,R),c.fromBufferAttribute(n,S),u.fromBufferAttribute(n,b),f.fromBufferAttribute(r,R),p.fromBufferAttribute(r,S),g.fromBufferAttribute(r,b),c.sub(h),u.sub(h),p.sub(f),g.sub(f);let P=1/(p.x*g.y-g.x*p.y);isFinite(P)&&(x.copy(c).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(P),m.copy(u).multiplyScalar(p.x).addScaledVector(c,-g.x).multiplyScalar(P),o[R].add(x),o[S].add(x),o[b].add(x),l[R].add(m),l[S].add(m),l[b].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let R=0,S=y.length;R<S;++R){let b=y[R],P=b.start,z=b.count;for(let F=P,G=P+z;F<G;F+=3)d(t.getX(F+0),t.getX(F+1),t.getX(F+2))}let _=new L,v=new L,C=new L,E=new L;function A(R){C.fromBufferAttribute(s,R),E.copy(C);let S=o[R];_.copy(S),_.sub(C.multiplyScalar(C.dot(S))).normalize(),v.crossVectors(E,S);let P=v.dot(l[R])<0?-1:1;a.setXYZW(R,_.x,_.y,_.z,P)}for(let R=0,S=y.length;R<S;++R){let b=y[R],P=b.start,z=b.count;for(let F=P,G=P+z;F<G;F+=3)A(t.getX(F+0)),A(t.getX(F+1)),A(t.getX(F+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new fe(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new L,r=new L,a=new L,o=new L,l=new L,h=new L,c=new L,u=new L;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),x=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,x),a.fromBufferAttribute(e,m),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,x),h.fromBufferAttribute(n,m),o.add(c),l.add(c),h.add(c),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(x,l.x,l.y,l.z),n.setXYZ(m,h.x,h.y,h.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),c.subVectors(a,r),u.subVectors(s,r),c.cross(u),n.setXYZ(f+0,c.x,c.y,c.z),n.setXYZ(f+1,c.x,c.y,c.z),n.setXYZ(f+2,c.x,c.y,c.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)we.fromBufferAttribute(t,e),we.normalize(),t.setXYZ(e,we.x,we.y,we.z)}toNonIndexed(){function t(o,l){let h=o.array,c=o.itemSize,u=o.normalized,f=new h.constructor(l.length*c),p=0,g=0;for(let x=0,m=l.length;x<m;x++){o.isInterleavedBufferAttribute?p=l[x]*o.data.stride+o.offset:p=l[x]*c;for(let d=0;d<c;d++)f[g++]=h[p++]}return new fe(f,c,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],h=t(l,n);e.setAttribute(o,h)}let r=this.morphAttributes;for(let o in r){let l=[],h=r[o];for(let c=0,u=h.length;c<u;c++){let f=h[c],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let h=a[o];e.addGroup(h.start,h.count,h.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let h in l)l[h]!==void 0&&(t[h]=l[h]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let h=n[l];t.data.attributes[l]=h.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let h=this.morphAttributes[l],c=[];for(let u=0,f=h.length;u<f;u++){let p=h[u];c.push(p.toJSON(t.data))}c.length>0&&(s[l]=c,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let h in s){let c=s[h];this.setAttribute(h,c.clone(e))}let r=t.morphAttributes;for(let h in r){let c=[],u=r[h];for(let f=0,p=u.length;f<p;f++)c.push(u[f].clone(e));this.morphAttributes[h]=c}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let h=0,c=a.length;h<c;h++){let u=a[h];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},oc=new ne,si=new Ao,Js=new xs,lc=new L,Ks=new L,js=new L,Qs=new L,Ra=new L,tr=new L,cc=new L,er=new L,re=class extends rn{constructor(t=new Me,e=new _r){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){tr.set(0,0,0);for(let l=0,h=r.length;l<h;l++){let c=o[l],u=r[l];c!==0&&(Ra.fromBufferAttribute(u,t),a?tr.addScaledVector(Ra,c):tr.addScaledVector(Ra.sub(e),c))}e.add(tr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),Js.copy(n.boundingSphere),Js.applyMatrix4(r),si.copy(t.ray).recast(t.near),!(Js.containsPoint(si.origin)===!1&&(si.intersectSphere(Js,lc)===null||si.origin.distanceToSquared(lc)>(t.far-t.near)**2))&&(oc.copy(r).invert(),si.copy(t.ray).applyMatrix4(oc),!(n.boundingBox!==null&&si.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,si)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,h=r.attributes.uv,c=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,C=_;v<C;v+=3){let E=o.getX(v),A=o.getX(v+1),R=o.getX(v+2);s=nr(this,d,t,n,h,c,u,E,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(o.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=o.getX(m),_=o.getX(m+1),v=o.getX(m+2);s=nr(this,a,t,n,h,c,u,y,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,x=f.length;g<x;g++){let m=f[g],d=a[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let v=y,C=_;v<C;v+=3){let E=v,A=v+1,R=v+2;s=nr(this,d,t,n,h,c,u,E,A,R),s&&(s.faceIndex=Math.floor(v/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),x=Math.min(l.count,p.start+p.count);for(let m=g,d=x;m<d;m+=3){let y=m,_=m+1,v=m+2;s=nr(this,a,t,n,h,c,u,y,_,v),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function cf(i,t,e,n,s,r,a,o){let l;if(t.side===Ce?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===$n,o),l===null)return null;er.copy(o),er.applyMatrix4(i.matrixWorld);let h=e.ray.origin.distanceTo(er);return h<e.near||h>e.far?null:{distance:h,point:er.clone(),object:i}}function nr(i,t,e,n,s,r,a,o,l,h){i.getVertexPosition(o,Ks),i.getVertexPosition(l,js),i.getVertexPosition(h,Qs);let c=cf(i,t,e,n,Ks,js,Qs,cc);if(c){let u=new L;hi.getBarycoord(cc,Ks,js,Qs,u),s&&(c.uv=hi.getInterpolatedAttribute(s,o,l,h,u,new Kt)),r&&(c.uv1=hi.getInterpolatedAttribute(r,o,l,h,u,new Kt)),a&&(c.normal=hi.getInterpolatedAttribute(a,o,l,h,u,new L),c.normal.dot(n.direction)>0&&c.normal.multiplyScalar(-1));let f={a:o,b:l,c:h,normal:new L,materialIndex:0};hi.getNormal(Ks,js,Qs,f.normal),c.face=f,c.barycoord=u}return c}var _s=class i extends Me{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],h=[],c=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Xt(h,3)),this.setAttribute("normal",new Xt(c,3)),this.setAttribute("uv",new Xt(u,2));function g(x,m,d,y,_,v,C,E,A,R,S){let b=v/A,P=C/R,z=v/2,F=C/2,G=E/2,J=A+1,k=R+1,tt=0,H=0,rt=new L;for(let Y=0;Y<k;Y++){let ht=Y*P-F;for(let Ct=0;Ct<J;Ct++){let Wt=Ct*b-z;rt[x]=Wt*y,rt[m]=ht*_,rt[d]=G,h.push(rt.x,rt.y,rt.z),rt[x]=0,rt[m]=0,rt[d]=E>0?1:-1,c.push(rt.x,rt.y,rt.z),u.push(Ct/A),u.push(1-Y/R),tt+=1}}for(let Y=0;Y<R;Y++)for(let ht=0;ht<A;ht++){let Ct=f+ht+J*Y,Wt=f+ht+J*(Y+1),q=f+(ht+1)+J*(Y+1),j=f+(ht+1)+J*Y;l.push(Ct,Wt,j),l.push(Wt,q,j),H+=6}o.addGroup(p,H,S),p+=H,f+=tt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function qi(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Pe(i){let t={};for(let e=0;e<i.length;e++){let n=qi(i[e]);for(let s in n)t[s]=n[s]}return t}function hf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function jc(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:Jt.workingColorSpace}var uf={clone:qi,merge:Pe},ff=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,df=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,oe=class extends Xi{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=ff,this.fragmentShader=df,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=qi(t.uniforms),this.uniformsGroups=hf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},br=class extends rn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=En}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Gn=new L,hc=new Kt,uc=new Kt,Ee=class extends br{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=So*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(la*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return So*2*Math.atan(Math.tan(la*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Gn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z),Gn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Gn.x,Gn.y).multiplyScalar(-t/Gn.z)}getViewSize(t,e){return this.getViewBounds(t,hc,uc),e.subVectors(uc,hc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(la*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,h=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/h,s*=a.width/l,n*=a.height/h}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Li=-90,Di=1,Ro=class extends rn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ee(Li,Di,t,e);s.layers=this.layers,this.add(s);let r=new Ee(Li,Di,t,e);r.layers=this.layers,this.add(r);let a=new Ee(Li,Di,t,e);a.layers=this.layers,this.add(a);let o=new Ee(Li,Di,t,e);o.layers=this.layers,this.add(o);let l=new Ee(Li,Di,t,e);l.layers=this.layers,this.add(l);let h=new Ee(Li,Di,t,e);h.layers=this.layers,this.add(h)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let h of e)this.remove(h);if(t===En)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===pr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let h of e)this.add(h),h.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,h,c]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let x=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,h),n.texture.generateMipmaps=x,t.setRenderTarget(n,5,s),t.render(e,c),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Sr=class extends We{constructor(t,e,n,s,r,a,o,l,h,c){t=t!==void 0?t:[],e=e!==void 0?e:Hi,super(t,e,n,s,r,a,o,l,h,c),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Co=class extends Xe{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Sr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:Ge}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new _s(5,5,5),r=new oe({name:"CubemapFromEquirect",uniforms:qi(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ce,blending:qn});r.uniforms.tEquirect.value=e;let a=new re(s,r),o=e.minFilter;return e.minFilter===di&&(e.minFilter=Ge),new Ro(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Ca=new L,pf=new L,mf=new Ht,Sn=class{constructor(t=new L(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Ca.subVectors(n,e).cross(pf.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Ca),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||mf.getNormalMatrix(t),s=this.coplanarPoint(Ca).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},ri=new xs,ir=new L,wr=class{constructor(t=new Sn,e=new Sn,n=new Sn,s=new Sn,r=new Sn,a=new Sn){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=En){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],h=s[4],c=s[5],u=s[6],f=s[7],p=s[8],g=s[9],x=s[10],m=s[11],d=s[12],y=s[13],_=s[14],v=s[15];if(n[0].setComponents(l-r,f-h,m-p,v-d).normalize(),n[1].setComponents(l+r,f+h,m+p,v+d).normalize(),n[2].setComponents(l+a,f+c,m+g,v+y).normalize(),n[3].setComponents(l-a,f-c,m-g,v-y).normalize(),n[4].setComponents(l-o,f-u,m-x,v-_).normalize(),e===En)n[5].setComponents(l+o,f+u,m+x,v+_).normalize();else if(e===pr)n[5].setComponents(o,u,x,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),ri.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),ri.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(ri)}intersectsSprite(t){return ri.center.set(0,0,0),ri.radius=.7071067811865476,ri.applyMatrix4(t.matrixWorld),this.intersectsSphere(ri)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(ir.x=s.normal.x>0?t.max.x:t.min.x,ir.y=s.normal.y>0?t.max.y:t.min.y,ir.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(ir)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Qc(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function gf(i){let t=new WeakMap;function e(o,l){let h=o.array,c=o.usage,u=h.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,h,c),o.onUploadCallback();let p;if(h instanceof Float32Array)p=i.FLOAT;else if(h instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(h instanceof Int16Array)p=i.SHORT;else if(h instanceof Uint32Array)p=i.UNSIGNED_INT;else if(h instanceof Int32Array)p=i.INT;else if(h instanceof Int8Array)p=i.BYTE;else if(h instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(h instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+h);return{buffer:f,type:p,bytesPerElement:h.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,h){let c=l.array,u=l.updateRanges;if(i.bindBuffer(h,o),u.length===0)i.bufferSubData(h,0,c);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],x=u[p];x.start<=g.start+g.count+1?g.count=Math.max(g.count,x.start+x.count-g.start):(++f,u[f]=x)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let x=u[p];i.bufferSubData(h,x.start*c.BYTES_PER_ELEMENT,c,x.start,x.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let c=t.get(o);(!c||c.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let h=t.get(o);if(h===void 0)t.set(o,e(o,l));else if(h.version<o.version){if(h.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(h.buffer,o,l),h.version=o.version}}return{get:s,remove:r,update:a}}var mi=class i extends Me{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),h=o+1,c=l+1,u=t/o,f=e/l,p=[],g=[],x=[],m=[];for(let d=0;d<c;d++){let y=d*f-a;for(let _=0;_<h;_++){let v=_*u-r;g.push(v,-y,0),x.push(0,0,1),m.push(_/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){let _=y+h*d,v=y+h*(d+1),C=y+1+h*(d+1),E=y+1+h*d;p.push(_,v,E),p.push(v,C,E)}this.setIndex(p),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},vf=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,xf=`#ifdef USE_ALPHAHASH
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
#endif`,_f=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,yf=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,Mf=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,bf=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,Sf=`#ifdef USE_AOMAP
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
#endif`,wf=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,Ef=`#ifdef USE_BATCHING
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
#endif`,Tf=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,Af=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,Rf=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,Cf=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,Pf=`#ifdef USE_IRIDESCENCE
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
#endif`,If=`#ifdef USE_BUMPMAP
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
#endif`,Lf=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,Df=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,Uf=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Nf=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,Ff=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,Of=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,zf=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Bf=`#if defined( USE_COLOR_ALPHA )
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
#endif`,kf=`#define PI 3.141592653589793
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
} // validated`,Hf=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Vf=`vec3 transformedNormal = objectNormal;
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
#endif`,Gf=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Wf=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Xf=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,qf=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Yf="gl_FragColor = linearToOutputTexel( gl_FragColor );",$f=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Zf=`#ifdef USE_ENVMAP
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
#endif`,Jf=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,Kf=`#ifdef USE_ENVMAP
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
#endif`,jf=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Qf=`#ifdef USE_ENVMAP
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
#endif`,td=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,ed=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,nd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,id=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,sd=`#ifdef USE_GRADIENTMAP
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
}`,rd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,ad=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,od=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,ld=`uniform bool receiveShadow;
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
#endif`,cd=`#ifdef USE_ENVMAP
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
#endif`,hd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,ud=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,fd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,dd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,pd=`PhysicalMaterial material;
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
#endif`,md=`struct PhysicalMaterial {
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
}`,gd=`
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
#endif`,vd=`#if defined( RE_IndirectDiffuse )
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
#endif`,xd=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,_d=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,yd=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,Md=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,bd=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,Sd=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,wd=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,Ed=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,Td=`#if defined( USE_POINTS_UV )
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
#endif`,Ad=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,Rd=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,Cd=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,Pd=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,Id=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ld=`#ifdef USE_MORPHTARGETS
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
#endif`,Dd=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,Ud=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Nd=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,Fd=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Od=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,zd=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Bd=`#ifdef USE_NORMALMAP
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
#endif`,kd=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Hd=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Vd=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Gd=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Wd=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Xd=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,qd=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Yd=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,$d=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Zd=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Jd=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,Kd=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,jd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Qd=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,tp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,ep=`float getShadowMask() {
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
}`,np=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,ip=`#ifdef USE_SKINNING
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
#endif`,sp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,rp=`#ifdef USE_SKINNING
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
#endif`,ap=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,op=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,lp=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,cp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,hp=`#ifdef USE_TRANSMISSION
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
#endif`,up=`#ifdef USE_TRANSMISSION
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
#endif`,fp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,dp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,pp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,mp=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,gp=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,vp=`uniform sampler2D t2D;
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
}`,xp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,_p=`#ifdef ENVMAP_TYPE_CUBE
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
}`,yp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,Mp=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,bp=`#include <common>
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
}`,Sp=`#if DEPTH_PACKING == 3200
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
}`,wp=`#define DISTANCE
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
}`,Ep=`#define DISTANCE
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
}`,Tp=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,Ap=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,Rp=`uniform float scale;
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
}`,Cp=`uniform vec3 diffuse;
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
}`,Pp=`#include <common>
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
}`,Ip=`uniform vec3 diffuse;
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
}`,Lp=`#define LAMBERT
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
}`,Dp=`#define LAMBERT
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
}`,Up=`#define MATCAP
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
}`,Np=`#define MATCAP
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
}`,Fp=`#define NORMAL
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
}`,zp=`#define PHONG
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
}`,Bp=`#define PHONG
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
}`,kp=`#define STANDARD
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
}`,Hp=`#define STANDARD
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
}`,Vp=`#define TOON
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
}`,Gp=`#define TOON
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
}`,Wp=`uniform float size;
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
}`,Xp=`uniform vec3 diffuse;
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
}`,qp=`#include <common>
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
}`,Yp=`uniform vec3 color;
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
}`,$p=`uniform float rotation;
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
}`,Zp=`uniform vec3 diffuse;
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
}`,Gt={alphahash_fragment:vf,alphahash_pars_fragment:xf,alphamap_fragment:_f,alphamap_pars_fragment:yf,alphatest_fragment:Mf,alphatest_pars_fragment:bf,aomap_fragment:Sf,aomap_pars_fragment:wf,batching_pars_vertex:Ef,batching_vertex:Tf,begin_vertex:Af,beginnormal_vertex:Rf,bsdfs:Cf,iridescence_fragment:Pf,bumpmap_pars_fragment:If,clipping_planes_fragment:Lf,clipping_planes_pars_fragment:Df,clipping_planes_pars_vertex:Uf,clipping_planes_vertex:Nf,color_fragment:Ff,color_pars_fragment:Of,color_pars_vertex:zf,color_vertex:Bf,common:kf,cube_uv_reflection_fragment:Hf,defaultnormal_vertex:Vf,displacementmap_pars_vertex:Gf,displacementmap_vertex:Wf,emissivemap_fragment:Xf,emissivemap_pars_fragment:qf,colorspace_fragment:Yf,colorspace_pars_fragment:$f,envmap_fragment:Zf,envmap_common_pars_fragment:Jf,envmap_pars_fragment:Kf,envmap_pars_vertex:jf,envmap_physical_pars_fragment:cd,envmap_vertex:Qf,fog_vertex:td,fog_pars_vertex:ed,fog_fragment:nd,fog_pars_fragment:id,gradientmap_pars_fragment:sd,lightmap_pars_fragment:rd,lights_lambert_fragment:ad,lights_lambert_pars_fragment:od,lights_pars_begin:ld,lights_toon_fragment:hd,lights_toon_pars_fragment:ud,lights_phong_fragment:fd,lights_phong_pars_fragment:dd,lights_physical_fragment:pd,lights_physical_pars_fragment:md,lights_fragment_begin:gd,lights_fragment_maps:vd,lights_fragment_end:xd,logdepthbuf_fragment:_d,logdepthbuf_pars_fragment:yd,logdepthbuf_pars_vertex:Md,logdepthbuf_vertex:bd,map_fragment:Sd,map_pars_fragment:wd,map_particle_fragment:Ed,map_particle_pars_fragment:Td,metalnessmap_fragment:Ad,metalnessmap_pars_fragment:Rd,morphinstance_vertex:Cd,morphcolor_vertex:Pd,morphnormal_vertex:Id,morphtarget_pars_vertex:Ld,morphtarget_vertex:Dd,normal_fragment_begin:Ud,normal_fragment_maps:Nd,normal_pars_fragment:Fd,normal_pars_vertex:Od,normal_vertex:zd,normalmap_pars_fragment:Bd,clearcoat_normal_fragment_begin:kd,clearcoat_normal_fragment_maps:Hd,clearcoat_pars_fragment:Vd,iridescence_pars_fragment:Gd,opaque_fragment:Wd,packing:Xd,premultiplied_alpha_fragment:qd,project_vertex:Yd,dithering_fragment:$d,dithering_pars_fragment:Zd,roughnessmap_fragment:Jd,roughnessmap_pars_fragment:Kd,shadowmap_pars_fragment:jd,shadowmap_pars_vertex:Qd,shadowmap_vertex:tp,shadowmask_pars_fragment:ep,skinbase_vertex:np,skinning_pars_vertex:ip,skinning_vertex:sp,skinnormal_vertex:rp,specularmap_fragment:ap,specularmap_pars_fragment:op,tonemapping_fragment:lp,tonemapping_pars_fragment:cp,transmission_fragment:hp,transmission_pars_fragment:up,uv_pars_fragment:fp,uv_pars_vertex:dp,uv_vertex:pp,worldpos_vertex:mp,background_vert:gp,background_frag:vp,backgroundCube_vert:xp,backgroundCube_frag:_p,cube_vert:yp,cube_frag:Mp,depth_vert:bp,depth_frag:Sp,distanceRGBA_vert:wp,distanceRGBA_frag:Ep,equirect_vert:Tp,equirect_frag:Ap,linedashed_vert:Rp,linedashed_frag:Cp,meshbasic_vert:Pp,meshbasic_frag:Ip,meshlambert_vert:Lp,meshlambert_frag:Dp,meshmatcap_vert:Up,meshmatcap_frag:Np,meshnormal_vert:Fp,meshnormal_frag:Op,meshphong_vert:zp,meshphong_frag:Bp,meshphysical_vert:kp,meshphysical_frag:Hp,meshtoon_vert:Vp,meshtoon_frag:Gp,points_vert:Wp,points_frag:Xp,shadow_vert:qp,shadow_frag:Yp,sprite_vert:$p,sprite_frag:Zp},lt={common:{diffuse:{value:new Ot(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Ht}},envmap:{envMap:{value:null},envMapRotation:{value:new Ht},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Ht}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Ht}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Ht},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Ht},normalScale:{value:new Kt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Ht},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Ht}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Ht}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Ht}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Ot(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Ot(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0},uvTransform:{value:new Ht}},sprite:{diffuse:{value:new Ot(16777215)},opacity:{value:1},center:{value:new Kt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Ht},alphaMap:{value:null},alphaMapTransform:{value:new Ht},alphaTest:{value:0}}},hn={basic:{uniforms:Pe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.fog]),vertexShader:Gt.meshbasic_vert,fragmentShader:Gt.meshbasic_frag},lambert:{uniforms:Pe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Gt.meshlambert_vert,fragmentShader:Gt.meshlambert_frag},phong:{uniforms:Pe([lt.common,lt.specularmap,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,lt.lights,{emissive:{value:new Ot(0)},specular:{value:new Ot(1118481)},shininess:{value:30}}]),vertexShader:Gt.meshphong_vert,fragmentShader:Gt.meshphong_frag},standard:{uniforms:Pe([lt.common,lt.envmap,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.roughnessmap,lt.metalnessmap,lt.fog,lt.lights,{emissive:{value:new Ot(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag},toon:{uniforms:Pe([lt.common,lt.aomap,lt.lightmap,lt.emissivemap,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.gradientmap,lt.fog,lt.lights,{emissive:{value:new Ot(0)}}]),vertexShader:Gt.meshtoon_vert,fragmentShader:Gt.meshtoon_frag},matcap:{uniforms:Pe([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,lt.fog,{matcap:{value:null}}]),vertexShader:Gt.meshmatcap_vert,fragmentShader:Gt.meshmatcap_frag},points:{uniforms:Pe([lt.points,lt.fog]),vertexShader:Gt.points_vert,fragmentShader:Gt.points_frag},dashed:{uniforms:Pe([lt.common,lt.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Gt.linedashed_vert,fragmentShader:Gt.linedashed_frag},depth:{uniforms:Pe([lt.common,lt.displacementmap]),vertexShader:Gt.depth_vert,fragmentShader:Gt.depth_frag},normal:{uniforms:Pe([lt.common,lt.bumpmap,lt.normalmap,lt.displacementmap,{opacity:{value:1}}]),vertexShader:Gt.meshnormal_vert,fragmentShader:Gt.meshnormal_frag},sprite:{uniforms:Pe([lt.sprite,lt.fog]),vertexShader:Gt.sprite_vert,fragmentShader:Gt.sprite_frag},background:{uniforms:{uvTransform:{value:new Ht},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Gt.background_vert,fragmentShader:Gt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Ht}},vertexShader:Gt.backgroundCube_vert,fragmentShader:Gt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Gt.cube_vert,fragmentShader:Gt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Gt.equirect_vert,fragmentShader:Gt.equirect_frag},distanceRGBA:{uniforms:Pe([lt.common,lt.displacementmap,{referencePosition:{value:new L},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Gt.distanceRGBA_vert,fragmentShader:Gt.distanceRGBA_frag},shadow:{uniforms:Pe([lt.lights,lt.fog,{color:{value:new Ot(0)},opacity:{value:1}}]),vertexShader:Gt.shadow_vert,fragmentShader:Gt.shadow_frag}};hn.physical={uniforms:Pe([hn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Ht},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Ht},clearcoatNormalScale:{value:new Kt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Ht},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Ht},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Ht},sheen:{value:0},sheenColor:{value:new Ot(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Ht},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Ht},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Ht},transmissionSamplerSize:{value:new Kt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Ht},attenuationDistance:{value:0},attenuationColor:{value:new Ot(0)},specularColor:{value:new Ot(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Ht},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Ht},anisotropyVector:{value:new Kt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Ht}}]),vertexShader:Gt.meshphysical_vert,fragmentShader:Gt.meshphysical_frag};var sr={r:0,b:0,g:0},ai=new Cn,Jp=new ne;function Kp(i,t,e,n,s,r,a){let o=new Ot(0),l=r===!0?0:1,h,c,u=null,f=0,p=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function x(y){let _=!1,v=g(y);v===null?d(o,l):v&&v.isColor&&(d(v,1),_=!0);let C=i.xr.getEnvironmentBlendMode();C==="additive"?n.buffers.color.setClear(0,0,0,1,a):C==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let v=g(_);v&&(v.isCubeTexture||v.mapping===Pr)?(c===void 0&&(c=new re(new _s(1,1,1),new oe({name:"BackgroundCubeMaterial",uniforms:qi(hn.backgroundCube.uniforms),vertexShader:hn.backgroundCube.vertexShader,fragmentShader:hn.backgroundCube.fragmentShader,side:Ce,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),c.geometry.deleteAttribute("uv"),c.onBeforeRender=function(C,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(c.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(c)),ai.copy(_.backgroundRotation),ai.x*=-1,ai.y*=-1,ai.z*=-1,v.isCubeTexture&&v.isRenderTargetTexture===!1&&(ai.y*=-1,ai.z*=-1),c.material.uniforms.envMap.value=v,c.material.uniforms.flipEnvMap.value=v.isCubeTexture&&v.isRenderTargetTexture===!1?-1:1,c.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.uniforms.backgroundRotation.value.setFromMatrix4(Jp.makeRotationFromEuler(ai)),c.material.toneMapped=Jt.getTransfer(v.colorSpace)!==se,(u!==v||f!==v.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null)):v&&v.isTexture&&(h===void 0&&(h=new re(new mi(2,2),new oe({name:"BackgroundMaterial",uniforms:qi(hn.background.uniforms),vertexShader:hn.background.vertexShader,fragmentShader:hn.background.fragmentShader,side:$n,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),Object.defineProperty(h.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(h)),h.material.uniforms.t2D.value=v,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.toneMapped=Jt.getTransfer(v.colorSpace)!==se,v.matrixAutoUpdate===!0&&v.updateMatrix(),h.material.uniforms.uvTransform.value.copy(v.matrix),(u!==v||f!==v.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=v,f=v.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null))}function d(y,_){y.getRGB(sr,jc(i)),n.buffers.color.setClear(sr.r,sr.g,sr.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(o,l)},render:x,addToRenderList:m}}function jp(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(b,P,z,F,G){let J=!1,k=u(F,z,P);r!==k&&(r=k,h(r.object)),J=p(b,F,z,G),J&&g(b,F,z,G),G!==null&&t.update(G,i.ELEMENT_ARRAY_BUFFER),(J||a)&&(a=!1,v(b,P,z,F),G!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(G).buffer))}function l(){return i.createVertexArray()}function h(b){return i.bindVertexArray(b)}function c(b){return i.deleteVertexArray(b)}function u(b,P,z){let F=z.wireframe===!0,G=n[b.id];G===void 0&&(G={},n[b.id]=G);let J=G[P.id];J===void 0&&(J={},G[P.id]=J);let k=J[F];return k===void 0&&(k=f(l()),J[F]=k),k}function f(b){let P=[],z=[],F=[];for(let G=0;G<e;G++)P[G]=0,z[G]=0,F[G]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:P,enabledAttributes:z,attributeDivisors:F,object:b,attributes:{},index:null}}function p(b,P,z,F){let G=r.attributes,J=P.attributes,k=0,tt=z.getAttributes();for(let H in tt)if(tt[H].location>=0){let Y=G[H],ht=J[H];if(ht===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(ht=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(ht=b.instanceColor)),Y===void 0||Y.attribute!==ht||ht&&Y.data!==ht.data)return!0;k++}return r.attributesNum!==k||r.index!==F}function g(b,P,z,F){let G={},J=P.attributes,k=0,tt=z.getAttributes();for(let H in tt)if(tt[H].location>=0){let Y=J[H];Y===void 0&&(H==="instanceMatrix"&&b.instanceMatrix&&(Y=b.instanceMatrix),H==="instanceColor"&&b.instanceColor&&(Y=b.instanceColor));let ht={};ht.attribute=Y,Y&&Y.data&&(ht.data=Y.data),G[H]=ht,k++}r.attributes=G,r.attributesNum=k,r.index=F}function x(){let b=r.newAttributes;for(let P=0,z=b.length;P<z;P++)b[P]=0}function m(b){d(b,0)}function d(b,P){let z=r.newAttributes,F=r.enabledAttributes,G=r.attributeDivisors;z[b]=1,F[b]===0&&(i.enableVertexAttribArray(b),F[b]=1),G[b]!==P&&(i.vertexAttribDivisor(b,P),G[b]=P)}function y(){let b=r.newAttributes,P=r.enabledAttributes;for(let z=0,F=P.length;z<F;z++)P[z]!==b[z]&&(i.disableVertexAttribArray(z),P[z]=0)}function _(b,P,z,F,G,J,k){k===!0?i.vertexAttribIPointer(b,P,z,G,J):i.vertexAttribPointer(b,P,z,F,G,J)}function v(b,P,z,F){x();let G=F.attributes,J=z.getAttributes(),k=P.defaultAttributeValues;for(let tt in J){let H=J[tt];if(H.location>=0){let rt=G[tt];if(rt===void 0&&(tt==="instanceMatrix"&&b.instanceMatrix&&(rt=b.instanceMatrix),tt==="instanceColor"&&b.instanceColor&&(rt=b.instanceColor)),rt!==void 0){let Y=rt.normalized,ht=rt.itemSize,Ct=t.get(rt);if(Ct===void 0)continue;let Wt=Ct.buffer,q=Ct.type,j=Ct.bytesPerElement,ot=q===i.INT||q===i.UNSIGNED_INT||rt.gpuType===Qo;if(rt.isInterleavedBufferAttribute){let it=rt.data,xt=it.stride,mt=rt.offset;if(it.isInstancedInterleavedBuffer){for(let Tt=0;Tt<H.locationSize;Tt++)d(H.location+Tt,it.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=it.meshPerAttribute*it.count)}else for(let Tt=0;Tt<H.locationSize;Tt++)m(H.location+Tt);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let Tt=0;Tt<H.locationSize;Tt++)_(H.location+Tt,ht/H.locationSize,q,Y,xt*j,(mt+ht/H.locationSize*Tt)*j,ot)}else{if(rt.isInstancedBufferAttribute){for(let it=0;it<H.locationSize;it++)d(H.location+it,rt.meshPerAttribute);b.isInstancedMesh!==!0&&F._maxInstanceCount===void 0&&(F._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let it=0;it<H.locationSize;it++)m(H.location+it);i.bindBuffer(i.ARRAY_BUFFER,Wt);for(let it=0;it<H.locationSize;it++)_(H.location+it,ht/H.locationSize,q,Y,ht*j,ht/H.locationSize*it*j,ot)}}else if(k!==void 0){let Y=k[tt];if(Y!==void 0)switch(Y.length){case 2:i.vertexAttrib2fv(H.location,Y);break;case 3:i.vertexAttrib3fv(H.location,Y);break;case 4:i.vertexAttrib4fv(H.location,Y);break;default:i.vertexAttrib1fv(H.location,Y)}}}}y()}function C(){R();for(let b in n){let P=n[b];for(let z in P){let F=P[z];for(let G in F)c(F[G].object),delete F[G];delete P[z]}delete n[b]}}function E(b){if(n[b.id]===void 0)return;let P=n[b.id];for(let z in P){let F=P[z];for(let G in F)c(F[G].object),delete F[G];delete P[z]}delete n[b.id]}function A(b){for(let P in n){let z=n[P];if(z[b.id]===void 0)continue;let F=z[b.id];for(let G in F)c(F[G].object),delete F[G];delete z[b.id]}}function R(){S(),a=!0,r!==s&&(r=s,h(r.object))}function S(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:R,resetDefaultState:S,dispose:C,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:x,enableAttribute:m,disableUnusedAttributes:y}}function Qp(i,t,e){let n;function s(h){n=h}function r(h,c){i.drawArrays(n,h,c),e.update(c,n,1)}function a(h,c,u){u!==0&&(i.drawArraysInstanced(n,h,c,u),e.update(c,n,u))}function o(h,c,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,h,0,c,0,u);let p=0;for(let g=0;g<u;g++)p+=c[g];e.update(p,n,1)}function l(h,c,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<h.length;g++)a(h[g],c[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,h,0,c,0,f,0,u);let g=0;for(let x=0;x<u;x++)g+=c[x]*f[x];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function tm(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==sn&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let R=A===Ss&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==An&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==wn&&!R)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let h=e.precision!==void 0?e.precision:"highp",c=l(h);c!==h&&(console.warn("THREE.WebGLRenderer:",h,"not supported, using",c,"instead."),h=c);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),x=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),v=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),C=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:h,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:x,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:v,vertexTextures:C,maxSamples:E}}function em(i){let t=this,e=null,n=0,s=!1,r=!1,a=new Sn,o=new Ht,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,c(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=c(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,x=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?c(null):h();else{let y=r?0:n,_=y*4,v=d.clippingState||null;l.value=v,v=c(g,f,_,p);for(let C=0;C!==_;++C)v[C]=e[C];d.clippingState=v,this.numIntersection=x?this.numPlanes:0,this.numPlanes+=y}};function h(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function c(u,f,p,g){let x=u!==null?u.length:0,m=null;if(x!==0){if(m=l.value,g!==!0||m===null){let d=p+x*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,v=p;_!==x;++_,v+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(m,v),m[v+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=x,t.numIntersection=0,m}}function nm(i){let t=new WeakMap;function e(a,o){return o===Xa?a.mapping=Hi:o===qa&&(a.mapping=Vi),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===Xa||o===qa)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let h=new Co(l.height);return h.fromEquirectangularTexture(i,a),t.set(a,h),a.addEventListener("dispose",s),e(h.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var ys=class extends br{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let h=(this.right-this.left)/this.view.fullWidth/this.zoom,c=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=h*this.view.offsetX,a=r+h*this.view.width,o-=c*this.view.offsetY,l=o-c*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},Ni=4,fc=[.125,.215,.35,.446,.526,.582],ui=20,Pa=new ys,dc=new Ot,Ia=null,La=0,Da=0,Ua=!1,li=(1+Math.sqrt(5))/2,Ui=1/li,pc=[new L(-li,Ui,0),new L(li,Ui,0),new L(-Ui,0,li),new L(Ui,0,li),new L(0,li,-Ui),new L(0,li,Ui),new L(-1,1,-1),new L(1,1,-1),new L(-1,1,1),new L(1,1,1)],Er=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ia=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=vc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=gc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ia,La,Da),this._renderer.xr.enabled=Ua,t.scissorTest=!1,rr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===Hi||t.mapping===Vi?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ia=this._renderer.getRenderTarget(),La=this._renderer.getActiveCubeFace(),Da=this._renderer.getActiveMipmapLevel(),Ua=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:Ge,minFilter:Ge,generateMipmaps:!1,type:Ss,format:sn,colorSpace:Kn,depthBuffer:!1},s=mc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=mc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=im(r)),this._blurMaterial=sm(r,t,e)}return s}_compileMaterial(t){let e=new re(this._lodPlanes[0],t);this._renderer.compile(e,Pa)}_sceneToCubeUV(t,e,n,s){let o=new Ee(90,1,e,n),l=[1,-1,1,1,1,1],h=[1,1,1,-1,-1,-1],c=this._renderer,u=c.autoClear,f=c.toneMapping;c.getClearColor(dc),c.toneMapping=Yn,c.autoClear=!1;let p=new _r({name:"PMREM.Background",side:Ce,depthWrite:!1,depthTest:!1}),g=new re(new _s,p),x=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,x=!0):(p.color.copy(dc),x=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(o.up.set(0,l[d],0),o.lookAt(h[d],0,0)):y===1?(o.up.set(0,0,l[d]),o.lookAt(0,h[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,h[d]));let _=this._cubeSize;rr(s,y*_,d>2?_:0,_,_),c.setRenderTarget(s),x&&c.render(g,o),c.render(t,o)}g.geometry.dispose(),g.material.dispose(),c.toneMapping=f,c.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===Hi||t.mapping===Vi;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=vc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=gc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new re(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;rr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Pa)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=pc[(s-r-1)%pc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,h=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let c=3,u=new re(this._lodPlanes[s],h),f=h.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*ui-1),x=r/g,m=isFinite(r)?1+Math.floor(c*x):ui;m>ui&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${ui}`);let d=[],y=0;for(let A=0;A<ui;++A){let R=A/x,S=Math.exp(-R*R/2);d.push(S),A===0?y+=S:A<m&&(y+=2*S)}for(let A=0;A<d.length;A++)d[A]=d[A]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let v=this._sizeLods[s],C=3*v*(s>_-Ni?s-_+Ni:0),E=4*(this._cubeSize-v);rr(e,C,E,3*v,2*v),l.setRenderTarget(e),l.render(u,Pa)}};function im(i){let t=[],e=[],n=[],s=i,r=i-Ni+1+fc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-Ni?l=fc[a-i+Ni-1]:a===0&&(l=0),n.push(l);let h=1/(o-2),c=-h,u=1+h,f=[c,c,u,c,u,u,c,c,u,u,c,u],p=6,g=6,x=3,m=2,d=1,y=new Float32Array(x*g*p),_=new Float32Array(m*g*p),v=new Float32Array(d*g*p);for(let E=0;E<p;E++){let A=E%3*2/3-1,R=E>2?0:-1,S=[A,R,0,A+2/3,R,0,A+2/3,R+1,0,A,R,0,A+2/3,R+1,0,A,R+1,0];y.set(S,x*g*E),_.set(f,m*g*E);let b=[E,E,E,E,E,E];v.set(b,d*g*E)}let C=new Me;C.setAttribute("position",new fe(y,x)),C.setAttribute("uv",new fe(_,m)),C.setAttribute("faceIndex",new fe(v,d)),t.push(C),s>Ni&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function mc(i,t,e){let n=new Xe(i,t,e);return n.texture.mapping=Pr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function rr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function sm(i,t,e){let n=new Float32Array(ui),s=new L(0,1,0);return new oe({name:"SphericalGaussianBlur",defines:{n:ui,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:rl(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function gc(){return new oe({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:rl(),fragmentShader:`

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
		`,blending:qn,depthTest:!1,depthWrite:!1})}function vc(){return new oe({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:rl(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:qn,depthTest:!1,depthWrite:!1})}function rl(){return`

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
	`}function rm(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,h=l===Xa||l===qa,c=l===Hi||l===Vi;if(h||c){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Er(i)),u=h?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return h&&p&&p.height>0||c&&p&&s(p)?(e===null&&(e=new Er(i)),u=h?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,h=6;for(let c=0;c<h;c++)o[c]!==void 0&&l++;return l===h}function r(o){let l=o.target;l.removeEventListener("dispose",r);let h=t.get(l);h!==void 0&&(t.delete(l),h.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function am(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&ds("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function om(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let x=f.morphAttributes[g];for(let m=0,d=x.length;m<d;m++)t.remove(x[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let x=p[g];for(let m=0,d=x.length;m<d;m++)t.update(x[m],i.ARRAY_BUFFER)}}function h(u){let f=[],p=u.index,g=u.attributes.position,x=0;if(p!==null){let y=p.array;x=p.version;for(let _=0,v=y.length;_<v;_+=3){let C=y[_+0],E=y[_+1],A=y[_+2];f.push(C,E,E,A,A,C)}}else if(g!==void 0){let y=g.array;x=g.version;for(let _=0,v=y.length/3-1;_<v;_+=3){let C=_+0,E=_+1,A=_+2;f.push(C,E,E,A,A,C)}}else return;let m=new(Jc(f)?Mr:yr)(f,1);m.version=x;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function c(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&h(u)}else h(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:c}}function lm(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function h(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),e.update(p,n,g))}function c(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,x){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)h(f[d]/a,p[d],x[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,x,0,g);let d=0;for(let y=0;y<g;y++)d+=p[y]*x[y];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=h,this.renderMultiDraw=c,this.renderMultiDrawInstances=u}function cm(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function hm(i,t,e){let n=new WeakMap,s=new ve;function r(a,o,l){let h=a.morphTargetInfluences,c=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=c!==void 0?c.length:0,f=n.get(o);if(f===void 0||f.count!==u){let S=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",S)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,x=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),x===!0&&(_=3);let v=o.attributes.position.count*_,C=1;v>t.maxTextureSize&&(C=Math.ceil(v/t.maxTextureSize),v=t.maxTextureSize);let E=new Float32Array(v*C*4*u),A=new vr(E,v,C,u);A.type=wn,A.needsUpdate=!0;let R=_*4;for(let b=0;b<u;b++){let P=m[b],z=d[b],F=y[b],G=v*C*4*b;for(let J=0;J<P.count;J++){let k=J*R;p===!0&&(s.fromBufferAttribute(P,J),E[G+k+0]=s.x,E[G+k+1]=s.y,E[G+k+2]=s.z,E[G+k+3]=0),g===!0&&(s.fromBufferAttribute(z,J),E[G+k+4]=s.x,E[G+k+5]=s.y,E[G+k+6]=s.z,E[G+k+7]=0),x===!0&&(s.fromBufferAttribute(F,J),E[G+k+8]=s.x,E[G+k+9]=s.y,E[G+k+10]=s.z,E[G+k+11]=F.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new Kt(v,C)},n.set(o,f),o.addEventListener("dispose",S)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let x=0;x<h.length;x++)p+=h[x];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",h)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function um(i,t,e,n){let s=new WeakMap;function r(l){let h=n.render.frame,c=l.geometry,u=t.get(l,c);if(s.get(u)!==h&&(t.update(u),s.set(u,h)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==h&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,h))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==h&&(f.update(),s.set(f,h))}return u}function a(){s=new WeakMap}function o(l){let h=l.target;h.removeEventListener("dispose",o),e.remove(h.instanceMatrix),h.instanceColor!==null&&e.remove(h.instanceColor)}return{update:r,dispose:a}}var Yi=class extends We{constructor(t,e,n,s,r,a,o,l,h,c=Oi){if(c!==Oi&&c!==Wi)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&c===Oi&&(n=Rn),n===void 0&&c===Wi&&(n=Gi),super(null,s,r,a,o,l,c,n,h),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:Ie,this.minFilter=l!==void 0?l:Ie,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},th=new We,xc=new Yi(1,1),eh=new vr,nh=new To,ih=new Sr,_c=[],yc=[],Mc=new Float32Array(16),bc=new Float32Array(9),Sc=new Float32Array(4);function Zi(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=_c[s];if(r===void 0&&(r=new Float32Array(s),_c[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Lr(i,t){let e=yc[t];e===void 0&&(e=new Int32Array(t),yc[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function fm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function dm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function pm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function gm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;Sc.set(n),i.uniformMatrix2fv(this.addr,!1,Sc),Se(e,n)}}function vm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;bc.set(n),i.uniformMatrix3fv(this.addr,!1,bc),Se(e,n)}}function xm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;Mc.set(n),i.uniformMatrix4fv(this.addr,!1,Mc),Se(e,n)}}function _m(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function ym(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function Mm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function bm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function Sm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function wm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function Em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function Tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function Am(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(xc.compareFunction=Zc,r=xc):r=th,e.setTexture2D(t||r,s)}function Rm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||nh,s)}function Cm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||ih,s)}function Pm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||eh,s)}function Im(i){switch(i){case 5126:return fm;case 35664:return dm;case 35665:return pm;case 35666:return mm;case 35674:return gm;case 35675:return vm;case 35676:return xm;case 5124:case 35670:return _m;case 35667:case 35671:return ym;case 35668:case 35672:return Mm;case 35669:case 35673:return bm;case 5125:return Sm;case 36294:return wm;case 36295:return Em;case 36296:return Tm;case 35678:case 36198:case 36298:case 36306:case 35682:return Am;case 35679:case 36299:case 36307:return Rm;case 35680:case 36300:case 36308:case 36293:return Cm;case 36289:case 36303:case 36311:case 36292:return Pm}}function Lm(i,t){i.uniform1fv(this.addr,t)}function Dm(i,t){let e=Zi(t,this.size,2);i.uniform2fv(this.addr,e)}function Um(i,t){let e=Zi(t,this.size,3);i.uniform3fv(this.addr,e)}function Nm(i,t){let e=Zi(t,this.size,4);i.uniform4fv(this.addr,e)}function Fm(i,t){let e=Zi(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function Om(i,t){let e=Zi(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function zm(i,t){let e=Zi(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Bm(i,t){i.uniform1iv(this.addr,t)}function km(i,t){i.uniform2iv(this.addr,t)}function Hm(i,t){i.uniform3iv(this.addr,t)}function Vm(i,t){i.uniform4iv(this.addr,t)}function Gm(i,t){i.uniform1uiv(this.addr,t)}function Wm(i,t){i.uniform2uiv(this.addr,t)}function Xm(i,t){i.uniform3uiv(this.addr,t)}function qm(i,t){i.uniform4uiv(this.addr,t)}function Ym(i,t,e){let n=this.cache,s=t.length,r=Lr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||th,r[a])}function $m(i,t,e){let n=this.cache,s=t.length,r=Lr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||nh,r[a])}function Zm(i,t,e){let n=this.cache,s=t.length,r=Lr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||ih,r[a])}function Jm(i,t,e){let n=this.cache,s=t.length,r=Lr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||eh,r[a])}function Km(i){switch(i){case 5126:return Lm;case 35664:return Dm;case 35665:return Um;case 35666:return Nm;case 35674:return Fm;case 35675:return Om;case 35676:return zm;case 5124:case 35670:return Bm;case 35667:case 35671:return km;case 35668:case 35672:return Hm;case 35669:case 35673:return Vm;case 5125:return Gm;case 36294:return Wm;case 36295:return Xm;case 36296:return qm;case 35678:case 36198:case 36298:case 36306:case 35682:return Ym;case 35679:case 36299:case 36307:return $m;case 35680:case 36300:case 36308:case 36293:return Zm;case 36289:case 36303:case 36311:case 36292:return Jm}}var Po=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=Im(e.type)}},Io=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=Km(e.type)}},Lo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},Na=/(\w+)(\])?(\[|\.)?/g;function wc(i,t){i.seq.push(t),i.map[t.id]=t}function jm(i,t,e){let n=i.name,s=n.length;for(Na.lastIndex=0;;){let r=Na.exec(n),a=Na.lastIndex,o=r[1],l=r[2]==="]",h=r[3];if(l&&(o=o|0),h===void 0||h==="["&&a+2===s){wc(e,h===void 0?new Po(o,i,t):new Io(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new Lo(o),wc(e,u)),e=u}}}var Bi=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);jm(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Ec(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Qm=37297,t0=0;function e0(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var Tc=new Ht;function n0(i){Jt._getMatrix(Tc,Jt.workingColorSpace,i);let t=`mat3( ${Tc.elements.map(e=>e.toFixed(4))} )`;switch(Jt.getTransfer(i)){case Ir:return[t,"LinearTransferOETF"];case se:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function Ac(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+e0(i.getShaderSource(t),a)}else return s}function i0(i,t){let e=n0(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function s0(i,t){let e;switch(t){case Au:e="Linear";break;case Ru:e="Reinhard";break;case Cu:e="Cineon";break;case Pu:e="ACESFilmic";break;case Lu:e="AgX";break;case Du:e="Neutral";break;case Iu:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var ar=new L;function r0(){Jt.getLuminanceCoefficients(ar);let i=ar.x.toFixed(4),t=ar.y.toFixed(4),e=ar.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function a0(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(ps).join(`
`)}function o0(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function l0(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function ps(i){return i!==""}function Rc(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function Cc(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var c0=/^[ \t]*#include +<([\w\d./]+)>/gm;function Do(i){return i.replace(c0,u0)}var h0=new Map;function u0(i,t){let e=Gt[t];if(e===void 0){let n=h0.get(t);if(n!==void 0)e=Gt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Do(e)}var f0=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function Pc(i){return i.replace(f0,d0)}function d0(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function Ic(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function p0(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===Fc?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===au?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===bn&&(t="SHADOWMAP_TYPE_VSM"),t}function m0(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case Hi:case Vi:t="ENVMAP_TYPE_CUBE";break;case Pr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function g0(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case Vi:t="ENVMAP_MODE_REFRACTION";break}return t}function v0(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case Oc:t="ENVMAP_BLENDING_MULTIPLY";break;case Eu:t="ENVMAP_BLENDING_MIX";break;case Tu:t="ENVMAP_BLENDING_ADD";break}return t}function x0(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function _0(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=p0(e),h=m0(e),c=g0(e),u=v0(e),f=x0(e),p=a0(e),g=o0(r),x=s.createProgram(),m,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ps).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(ps).join(`
`),d.length>0&&(d+=`
`)):(m=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(ps).join(`
`),d=[Ic(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.envMap?"#define "+c:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Yn?"#define TONE_MAPPING":"",e.toneMapping!==Yn?Gt.tonemapping_pars_fragment:"",e.toneMapping!==Yn?s0("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Gt.colorspace_pars_fragment,i0("linearToOutputTexel",e.outputColorSpace),r0(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(ps).join(`
`)),a=Do(a),a=Rc(a,e),a=Cc(a,e),o=Do(o),o=Rc(o,e),o=Cc(o,e),a=Pc(a),o=Pc(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===Xl?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===Xl?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=y+m+a,v=y+d+o,C=Ec(s,s.VERTEX_SHADER,_),E=Ec(s,s.FRAGMENT_SHADER,v);s.attachShader(x,C),s.attachShader(x,E),e.index0AttributeName!==void 0?s.bindAttribLocation(x,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(x,0,"position"),s.linkProgram(x);function A(P){if(i.debug.checkShaderErrors){let z=s.getProgramInfoLog(x).trim(),F=s.getShaderInfoLog(C).trim(),G=s.getShaderInfoLog(E).trim(),J=!0,k=!0;if(s.getProgramParameter(x,s.LINK_STATUS)===!1)if(J=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,x,C,E);else{let tt=Ac(s,C,"vertex"),H=Ac(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(x,s.VALIDATE_STATUS)+`

Material Name: `+P.name+`
Material Type: `+P.type+`

Program Info Log: `+z+`
`+tt+`
`+H)}else z!==""?console.warn("THREE.WebGLProgram: Program Info Log:",z):(F===""||G==="")&&(k=!1);k&&(P.diagnostics={runnable:J,programLog:z,vertexShader:{log:F,prefix:m},fragmentShader:{log:G,prefix:d}})}s.deleteShader(C),s.deleteShader(E),R=new Bi(s,x),S=l0(s,x)}let R;this.getUniforms=function(){return R===void 0&&A(this),R};let S;this.getAttributes=function(){return S===void 0&&A(this),S};let b=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return b===!1&&(b=s.getProgramParameter(x,Qm)),b},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(x),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=t0++,this.cacheKey=t,this.usedTimes=1,this.program=x,this.vertexShader=C,this.fragmentShader=E,this}var y0=0,Uo=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new No(t),e.set(t,n)),n}},No=class{constructor(t){this.id=y0++,this.code=t,this.usedTimes=0}};function M0(i,t,e,n,s,r,a){let o=new xr,l=new Uo,h=new Set,c=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function x(S){return h.add(S),S===0?"uv":`uv${S}`}function m(S,b,P,z,F){let G=z.fog,J=F.geometry,k=S.isMeshStandardMaterial?z.environment:null,tt=(S.isMeshStandardMaterial?e:t).get(S.envMap||k),H=tt&&tt.mapping===Pr?tt.image.height:null,rt=g[S.type];S.precision!==null&&(p=s.getMaxPrecision(S.precision),p!==S.precision&&console.warn("THREE.WebGLProgram.getParameters:",S.precision,"not supported, using",p,"instead."));let Y=J.morphAttributes.position||J.morphAttributes.normal||J.morphAttributes.color,ht=Y!==void 0?Y.length:0,Ct=0;J.morphAttributes.position!==void 0&&(Ct=1),J.morphAttributes.normal!==void 0&&(Ct=2),J.morphAttributes.color!==void 0&&(Ct=3);let Wt,q,j,ot;if(rt){let ee=hn[rt];Wt=ee.vertexShader,q=ee.fragmentShader}else Wt=S.vertexShader,q=S.fragmentShader,l.update(S),j=l.getVertexShaderID(S),ot=l.getFragmentShaderID(S);let it=i.getRenderTarget(),xt=i.state.buffers.depth.getReversed(),mt=F.isInstancedMesh===!0,Tt=F.isBatchedMesh===!0,$t=!!S.map,At=!!S.matcap,ie=!!tt,I=!!S.aoMap,ae=!!S.lightMap,Lt=!!S.bumpMap,Dt=!!S.normalMap,ut=!!S.displacementMap,qt=!!S.emissiveMap,Rt=!!S.metalnessMap,T=!!S.roughnessMap,M=S.anisotropy>0,O=S.clearcoat>0,Z=S.dispersion>0,et=S.iridescence>0,$=S.sheen>0,Pt=S.transmission>0,ft=M&&!!S.anisotropyMap,_t=O&&!!S.clearcoatMap,Zt=O&&!!S.clearcoatNormalMap,st=O&&!!S.clearcoatRoughnessMap,yt=et&&!!S.iridescenceMap,Ut=et&&!!S.iridescenceThicknessMap,Ft=$&&!!S.sheenColorMap,Mt=$&&!!S.sheenRoughnessMap,Yt=!!S.specularMap,Vt=!!S.specularColorMap,le=!!S.specularIntensityMap,D=Pt&&!!S.transmissionMap,ct=Pt&&!!S.thicknessMap,X=!!S.gradientMap,K=!!S.alphaMap,gt=S.alphaTest>0,dt=!!S.alphaHash,Bt=!!S.extensions,me=Yn;S.toneMapped&&(it===null||it.isXRRenderTarget===!0)&&(me=i.toneMapping);let Te={shaderID:rt,shaderType:S.type,shaderName:S.name,vertexShader:Wt,fragmentShader:q,defines:S.defines,customVertexShaderID:j,customFragmentShaderID:ot,isRawShaderMaterial:S.isRawShaderMaterial===!0,glslVersion:S.glslVersion,precision:p,batching:Tt,batchingColor:Tt&&F._colorsTexture!==null,instancing:mt,instancingColor:mt&&F.instanceColor!==null,instancingMorph:mt&&F.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:it===null?i.outputColorSpace:it.isXRRenderTarget===!0?it.texture.colorSpace:Kn,alphaToCoverage:!!S.alphaToCoverage,map:$t,matcap:At,envMap:ie,envMapMode:ie&&tt.mapping,envMapCubeUVHeight:H,aoMap:I,lightMap:ae,bumpMap:Lt,normalMap:Dt,displacementMap:f&&ut,emissiveMap:qt,normalMapObjectSpace:Dt&&S.normalMapType===zu,normalMapTangentSpace:Dt&&S.normalMapType===Ou,metalnessMap:Rt,roughnessMap:T,anisotropy:M,anisotropyMap:ft,clearcoat:O,clearcoatMap:_t,clearcoatNormalMap:Zt,clearcoatRoughnessMap:st,dispersion:Z,iridescence:et,iridescenceMap:yt,iridescenceThicknessMap:Ut,sheen:$,sheenColorMap:Ft,sheenRoughnessMap:Mt,specularMap:Yt,specularColorMap:Vt,specularIntensityMap:le,transmission:Pt,transmissionMap:D,thicknessMap:ct,gradientMap:X,opaque:S.transparent===!1&&S.blending===Fi&&S.alphaToCoverage===!1,alphaMap:K,alphaTest:gt,alphaHash:dt,combine:S.combine,mapUv:$t&&x(S.map.channel),aoMapUv:I&&x(S.aoMap.channel),lightMapUv:ae&&x(S.lightMap.channel),bumpMapUv:Lt&&x(S.bumpMap.channel),normalMapUv:Dt&&x(S.normalMap.channel),displacementMapUv:ut&&x(S.displacementMap.channel),emissiveMapUv:qt&&x(S.emissiveMap.channel),metalnessMapUv:Rt&&x(S.metalnessMap.channel),roughnessMapUv:T&&x(S.roughnessMap.channel),anisotropyMapUv:ft&&x(S.anisotropyMap.channel),clearcoatMapUv:_t&&x(S.clearcoatMap.channel),clearcoatNormalMapUv:Zt&&x(S.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:st&&x(S.clearcoatRoughnessMap.channel),iridescenceMapUv:yt&&x(S.iridescenceMap.channel),iridescenceThicknessMapUv:Ut&&x(S.iridescenceThicknessMap.channel),sheenColorMapUv:Ft&&x(S.sheenColorMap.channel),sheenRoughnessMapUv:Mt&&x(S.sheenRoughnessMap.channel),specularMapUv:Yt&&x(S.specularMap.channel),specularColorMapUv:Vt&&x(S.specularColorMap.channel),specularIntensityMapUv:le&&x(S.specularIntensityMap.channel),transmissionMapUv:D&&x(S.transmissionMap.channel),thicknessMapUv:ct&&x(S.thicknessMap.channel),alphaMapUv:K&&x(S.alphaMap.channel),vertexTangents:!!J.attributes.tangent&&(Dt||M),vertexColors:S.vertexColors,vertexAlphas:S.vertexColors===!0&&!!J.attributes.color&&J.attributes.color.itemSize===4,pointsUvs:F.isPoints===!0&&!!J.attributes.uv&&($t||K),fog:!!G,useFog:S.fog===!0,fogExp2:!!G&&G.isFogExp2,flatShading:S.flatShading===!0,sizeAttenuation:S.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:xt,skinning:F.isSkinnedMesh===!0,morphTargets:J.morphAttributes.position!==void 0,morphNormals:J.morphAttributes.normal!==void 0,morphColors:J.morphAttributes.color!==void 0,morphTargetsCount:ht,morphTextureStride:Ct,numDirLights:b.directional.length,numPointLights:b.point.length,numSpotLights:b.spot.length,numSpotLightMaps:b.spotLightMap.length,numRectAreaLights:b.rectArea.length,numHemiLights:b.hemi.length,numDirLightShadows:b.directionalShadowMap.length,numPointLightShadows:b.pointShadowMap.length,numSpotLightShadows:b.spotShadowMap.length,numSpotLightShadowsWithMaps:b.numSpotLightShadowsWithMaps,numLightProbes:b.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:S.dithering,shadowMapEnabled:i.shadowMap.enabled&&P.length>0,shadowMapType:i.shadowMap.type,toneMapping:me,decodeVideoTexture:$t&&S.map.isVideoTexture===!0&&Jt.getTransfer(S.map.colorSpace)===se,decodeVideoTextureEmissive:qt&&S.emissiveMap.isVideoTexture===!0&&Jt.getTransfer(S.emissiveMap.colorSpace)===se,premultipliedAlpha:S.premultipliedAlpha,doubleSided:S.side===ye,flipSided:S.side===Ce,useDepthPacking:S.depthPacking>=0,depthPacking:S.depthPacking||0,index0AttributeName:S.index0AttributeName,extensionClipCullDistance:Bt&&S.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Bt&&S.extensions.multiDraw===!0||Tt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:S.customProgramCacheKey()};return Te.vertexUv1s=h.has(1),Te.vertexUv2s=h.has(2),Te.vertexUv3s=h.has(3),h.clear(),Te}function d(S){let b=[];if(S.shaderID?b.push(S.shaderID):(b.push(S.customVertexShaderID),b.push(S.customFragmentShaderID)),S.defines!==void 0)for(let P in S.defines)b.push(P),b.push(S.defines[P]);return S.isRawShaderMaterial===!1&&(y(b,S),_(b,S),b.push(i.outputColorSpace)),b.push(S.customProgramCacheKey),b.join()}function y(S,b){S.push(b.precision),S.push(b.outputColorSpace),S.push(b.envMapMode),S.push(b.envMapCubeUVHeight),S.push(b.mapUv),S.push(b.alphaMapUv),S.push(b.lightMapUv),S.push(b.aoMapUv),S.push(b.bumpMapUv),S.push(b.normalMapUv),S.push(b.displacementMapUv),S.push(b.emissiveMapUv),S.push(b.metalnessMapUv),S.push(b.roughnessMapUv),S.push(b.anisotropyMapUv),S.push(b.clearcoatMapUv),S.push(b.clearcoatNormalMapUv),S.push(b.clearcoatRoughnessMapUv),S.push(b.iridescenceMapUv),S.push(b.iridescenceThicknessMapUv),S.push(b.sheenColorMapUv),S.push(b.sheenRoughnessMapUv),S.push(b.specularMapUv),S.push(b.specularColorMapUv),S.push(b.specularIntensityMapUv),S.push(b.transmissionMapUv),S.push(b.thicknessMapUv),S.push(b.combine),S.push(b.fogExp2),S.push(b.sizeAttenuation),S.push(b.morphTargetsCount),S.push(b.morphAttributeCount),S.push(b.numDirLights),S.push(b.numPointLights),S.push(b.numSpotLights),S.push(b.numSpotLightMaps),S.push(b.numHemiLights),S.push(b.numRectAreaLights),S.push(b.numDirLightShadows),S.push(b.numPointLightShadows),S.push(b.numSpotLightShadows),S.push(b.numSpotLightShadowsWithMaps),S.push(b.numLightProbes),S.push(b.shadowMapType),S.push(b.toneMapping),S.push(b.numClippingPlanes),S.push(b.numClipIntersection),S.push(b.depthPacking)}function _(S,b){o.disableAll(),b.supportsVertexTextures&&o.enable(0),b.instancing&&o.enable(1),b.instancingColor&&o.enable(2),b.instancingMorph&&o.enable(3),b.matcap&&o.enable(4),b.envMap&&o.enable(5),b.normalMapObjectSpace&&o.enable(6),b.normalMapTangentSpace&&o.enable(7),b.clearcoat&&o.enable(8),b.iridescence&&o.enable(9),b.alphaTest&&o.enable(10),b.vertexColors&&o.enable(11),b.vertexAlphas&&o.enable(12),b.vertexUv1s&&o.enable(13),b.vertexUv2s&&o.enable(14),b.vertexUv3s&&o.enable(15),b.vertexTangents&&o.enable(16),b.anisotropy&&o.enable(17),b.alphaHash&&o.enable(18),b.batching&&o.enable(19),b.dispersion&&o.enable(20),b.batchingColor&&o.enable(21),S.push(o.mask),o.disableAll(),b.fog&&o.enable(0),b.useFog&&o.enable(1),b.flatShading&&o.enable(2),b.logarithmicDepthBuffer&&o.enable(3),b.reverseDepthBuffer&&o.enable(4),b.skinning&&o.enable(5),b.morphTargets&&o.enable(6),b.morphNormals&&o.enable(7),b.morphColors&&o.enable(8),b.premultipliedAlpha&&o.enable(9),b.shadowMapEnabled&&o.enable(10),b.doubleSided&&o.enable(11),b.flipSided&&o.enable(12),b.useDepthPacking&&o.enable(13),b.dithering&&o.enable(14),b.transmission&&o.enable(15),b.sheen&&o.enable(16),b.opaque&&o.enable(17),b.pointsUvs&&o.enable(18),b.decodeVideoTexture&&o.enable(19),b.decodeVideoTextureEmissive&&o.enable(20),b.alphaToCoverage&&o.enable(21),S.push(o.mask)}function v(S){let b=g[S.type],P;if(b){let z=hn[b];P=uf.clone(z.uniforms)}else P=S.uniforms;return P}function C(S,b){let P;for(let z=0,F=c.length;z<F;z++){let G=c[z];if(G.cacheKey===b){P=G,++P.usedTimes;break}}return P===void 0&&(P=new _0(i,b,S,r),c.push(P)),P}function E(S){if(--S.usedTimes===0){let b=c.indexOf(S);c[b]=c[c.length-1],c.pop(),S.destroy()}}function A(S){l.remove(S)}function R(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:v,acquireProgram:C,releaseProgram:E,releaseShaderCache:A,programs:c,dispose:R}}function b0(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function S0(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function Lc(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function Dc(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,p,g,x,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:x,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=x,d.group=m),t++,d}function o(u,f,p,g,x,m){let d=a(u,f,p,g,x,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,g,x,m){let d=a(u,f,p,g,x,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function h(u,f){e.length>1&&e.sort(u||S0),n.length>1&&n.sort(f||Lc),s.length>1&&s.sort(f||Lc)}function c(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:c,sort:h}}function w0(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new Dc,i.set(n,[a])):s>=r.length?(a=new Dc,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function E0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new L,color:new Ot};break;case"SpotLight":e={position:new L,direction:new L,color:new Ot,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new L,color:new Ot,distance:0,decay:0};break;case"HemisphereLight":e={direction:new L,skyColor:new Ot,groundColor:new Ot};break;case"RectAreaLight":e={color:new Ot,position:new L,halfWidth:new L,halfHeight:new L};break}return i[t.id]=e,e}}}function T0(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new Kt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var A0=0;function R0(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function C0(i){let t=new E0,e=T0(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let h=0;h<9;h++)n.probe.push(new L);let s=new L,r=new ne,a=new ne;function o(h){let c=0,u=0,f=0;for(let S=0;S<9;S++)n.probe[S].set(0,0,0);let p=0,g=0,x=0,m=0,d=0,y=0,_=0,v=0,C=0,E=0,A=0;h.sort(R0);for(let S=0,b=h.length;S<b;S++){let P=h[S],z=P.color,F=P.intensity,G=P.distance,J=P.shadow&&P.shadow.map?P.shadow.map.texture:null;if(P.isAmbientLight)c+=z.r*F,u+=z.g*F,f+=z.b*F;else if(P.isLightProbe){for(let k=0;k<9;k++)n.probe[k].addScaledVector(P.sh.coefficients[k],F);A++}else if(P.isDirectionalLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),P.castShadow){let tt=P.shadow,H=e.get(P);H.shadowIntensity=tt.intensity,H.shadowBias=tt.bias,H.shadowNormalBias=tt.normalBias,H.shadowRadius=tt.radius,H.shadowMapSize=tt.mapSize,n.directionalShadow[p]=H,n.directionalShadowMap[p]=J,n.directionalShadowMatrix[p]=P.shadow.matrix,y++}n.directional[p]=k,p++}else if(P.isSpotLight){let k=t.get(P);k.position.setFromMatrixPosition(P.matrixWorld),k.color.copy(z).multiplyScalar(F),k.distance=G,k.coneCos=Math.cos(P.angle),k.penumbraCos=Math.cos(P.angle*(1-P.penumbra)),k.decay=P.decay,n.spot[x]=k;let tt=P.shadow;if(P.map&&(n.spotLightMap[C]=P.map,C++,tt.updateMatrices(P),P.castShadow&&E++),n.spotLightMatrix[x]=tt.matrix,P.castShadow){let H=e.get(P);H.shadowIntensity=tt.intensity,H.shadowBias=tt.bias,H.shadowNormalBias=tt.normalBias,H.shadowRadius=tt.radius,H.shadowMapSize=tt.mapSize,n.spotShadow[x]=H,n.spotShadowMap[x]=J,v++}x++}else if(P.isRectAreaLight){let k=t.get(P);k.color.copy(z).multiplyScalar(F),k.halfWidth.set(P.width*.5,0,0),k.halfHeight.set(0,P.height*.5,0),n.rectArea[m]=k,m++}else if(P.isPointLight){let k=t.get(P);if(k.color.copy(P.color).multiplyScalar(P.intensity),k.distance=P.distance,k.decay=P.decay,P.castShadow){let tt=P.shadow,H=e.get(P);H.shadowIntensity=tt.intensity,H.shadowBias=tt.bias,H.shadowNormalBias=tt.normalBias,H.shadowRadius=tt.radius,H.shadowMapSize=tt.mapSize,H.shadowCameraNear=tt.camera.near,H.shadowCameraFar=tt.camera.far,n.pointShadow[g]=H,n.pointShadowMap[g]=J,n.pointShadowMatrix[g]=P.shadow.matrix,_++}n.point[g]=k,g++}else if(P.isHemisphereLight){let k=t.get(P);k.skyColor.copy(P.color).multiplyScalar(F),k.groundColor.copy(P.groundColor).multiplyScalar(F),n.hemi[d]=k,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=lt.LTC_FLOAT_1,n.rectAreaLTC2=lt.LTC_FLOAT_2):(n.rectAreaLTC1=lt.LTC_HALF_1,n.rectAreaLTC2=lt.LTC_HALF_2)),n.ambient[0]=c,n.ambient[1]=u,n.ambient[2]=f;let R=n.hash;(R.directionalLength!==p||R.pointLength!==g||R.spotLength!==x||R.rectAreaLength!==m||R.hemiLength!==d||R.numDirectionalShadows!==y||R.numPointShadows!==_||R.numSpotShadows!==v||R.numSpotMaps!==C||R.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=x,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=v,n.spotShadowMap.length=v,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=v+C-E,n.spotLightMap.length=C,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,R.directionalLength=p,R.pointLength=g,R.spotLength=x,R.rectAreaLength=m,R.hemiLength=d,R.numDirectionalShadows=y,R.numPointShadows=_,R.numSpotShadows=v,R.numSpotMaps=C,R.numLightProbes=A,n.version=A0++)}function l(h,c){let u=0,f=0,p=0,g=0,x=0,m=c.matrixWorldInverse;for(let d=0,y=h.length;d<y;d++){let _=h[d];if(_.isDirectionalLight){let v=n.directional[u];v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),u++}else if(_.isSpotLight){let v=n.spot[p];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),v.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),v.direction.sub(s),v.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let v=n.rectArea[g];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),v.halfWidth.set(_.width*.5,0,0),v.halfHeight.set(0,_.height*.5,0),v.halfWidth.applyMatrix4(a),v.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let v=n.point[f];v.position.setFromMatrixPosition(_.matrixWorld),v.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let v=n.hemi[x];v.direction.setFromMatrixPosition(_.matrixWorld),v.direction.transformDirection(m),x++}}}return{setup:o,setupView:l,state:n}}function Uc(i){let t=new C0(i),e=[],n=[];function s(c){h.camera=c,e.length=0,n.length=0}function r(c){e.push(c)}function a(c){n.push(c)}function o(){t.setup(e)}function l(c){t.setupView(e,c)}let h={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:h,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function P0(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new Uc(i),t.set(s,[o])):r>=a.length?(o=new Uc(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var Fo=class extends Xi{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=Nu,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},Oo=class extends Xi{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},I0=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,L0=`uniform sampler2D shadow_pass;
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
}`;function D0(i,t,e){let n=new wr,s=new Kt,r=new Kt,a=new ve,o=new Fo({depthPacking:Fu}),l=new Oo,h={},c=e.maxTextureSize,u={[$n]:Ce,[Ce]:$n,[ye]:ye},f=new oe({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new Kt},radius:{value:4}},vertexShader:I0,fragmentShader:L0}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new Me;g.setAttribute("position",new fe(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let x=new re(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=Fc;let d=this.type;this.render=function(E,A,R){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let S=i.getRenderTarget(),b=i.getActiveCubeFace(),P=i.getActiveMipmapLevel(),z=i.state;z.setBlending(qn),z.buffers.color.setClear(1,1,1,1),z.buffers.depth.setTest(!0),z.setScissorTest(!1);let F=d!==bn&&this.type===bn,G=d===bn&&this.type!==bn;for(let J=0,k=E.length;J<k;J++){let tt=E[J],H=tt.shadow;if(H===void 0){console.warn("THREE.WebGLShadowMap:",tt,"has no shadow.");continue}if(H.autoUpdate===!1&&H.needsUpdate===!1)continue;s.copy(H.mapSize);let rt=H.getFrameExtents();if(s.multiply(rt),r.copy(H.mapSize),(s.x>c||s.y>c)&&(s.x>c&&(r.x=Math.floor(c/rt.x),s.x=r.x*rt.x,H.mapSize.x=r.x),s.y>c&&(r.y=Math.floor(c/rt.y),s.y=r.y*rt.y,H.mapSize.y=r.y)),H.map===null||F===!0||G===!0){let ht=this.type!==bn?{minFilter:Ie,magFilter:Ie}:{};H.map!==null&&H.map.dispose(),H.map=new Xe(s.x,s.y,ht),H.map.texture.name=tt.name+".shadowMap",H.camera.updateProjectionMatrix()}i.setRenderTarget(H.map),i.clear();let Y=H.getViewportCount();for(let ht=0;ht<Y;ht++){let Ct=H.getViewport(ht);a.set(r.x*Ct.x,r.y*Ct.y,r.x*Ct.z,r.y*Ct.w),z.viewport(a),H.updateMatrices(tt,ht),n=H.getFrustum(),v(A,R,H.camera,tt,this.type)}H.isPointLightShadow!==!0&&this.type===bn&&y(H,R),H.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(S,b,P)};function y(E,A){let R=t.update(x);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Xe(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,R,f,x,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,R,p,x,null)}function _(E,A,R,S){let b=null,P=R.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(P!==void 0)b=P;else if(b=R.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let z=b.uuid,F=A.uuid,G=h[z];G===void 0&&(G={},h[z]=G);let J=G[F];J===void 0&&(J=b.clone(),G[F]=J,A.addEventListener("dispose",C)),b=J}if(b.visible=A.visible,b.wireframe=A.wireframe,S===bn?b.side=A.shadowSide!==null?A.shadowSide:A.side:b.side=A.shadowSide!==null?A.shadowSide:u[A.side],b.alphaMap=A.alphaMap,b.alphaTest=A.alphaTest,b.map=A.map,b.clipShadows=A.clipShadows,b.clippingPlanes=A.clippingPlanes,b.clipIntersection=A.clipIntersection,b.displacementMap=A.displacementMap,b.displacementScale=A.displacementScale,b.displacementBias=A.displacementBias,b.wireframeLinewidth=A.wireframeLinewidth,b.linewidth=A.linewidth,R.isPointLight===!0&&b.isMeshDistanceMaterial===!0){let z=i.properties.get(b);z.light=R}return b}function v(E,A,R,S,b){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&b===bn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(R.matrixWorldInverse,E.matrixWorld);let F=t.update(E),G=E.material;if(Array.isArray(G)){let J=F.groups;for(let k=0,tt=J.length;k<tt;k++){let H=J[k],rt=G[H.materialIndex];if(rt&&rt.visible){let Y=_(E,rt,S,b);E.onBeforeShadow(i,E,A,R,F,Y,H),i.renderBufferDirect(R,null,F,Y,E,H),E.onAfterShadow(i,E,A,R,F,Y,H)}}}else if(G.visible){let J=_(E,G,S,b);E.onBeforeShadow(i,E,A,R,F,J,null),i.renderBufferDirect(R,null,F,J,E,null),E.onAfterShadow(i,E,A,R,F,J,null)}}let z=E.children;for(let F=0,G=z.length;F<G;F++)v(z[F],A,R,S,b)}function C(E){E.target.removeEventListener("dispose",C);for(let R in h){let S=h[R],b=E.target.uuid;b in S&&(S[b].dispose(),delete S[b])}}}var U0={[za]:Ba,[ka]:Ga,[Ha]:Wa,[ki]:Va,[Ba]:za,[Ga]:ka,[Wa]:Ha,[Va]:ki};function N0(i,t){function e(){let D=!1,ct=new ve,X=null,K=new ve(0,0,0,0);return{setMask:function(gt){X!==gt&&!D&&(i.colorMask(gt,gt,gt,gt),X=gt)},setLocked:function(gt){D=gt},setClear:function(gt,dt,Bt,me,Te){Te===!0&&(gt*=me,dt*=me,Bt*=me),ct.set(gt,dt,Bt,me),K.equals(ct)===!1&&(i.clearColor(gt,dt,Bt,me),K.copy(ct))},reset:function(){D=!1,X=null,K.set(-1,0,0,0)}}}function n(){let D=!1,ct=!1,X=null,K=null,gt=null;return{setReversed:function(dt){if(ct!==dt){let Bt=t.get("EXT_clip_control");ct?Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.ZERO_TO_ONE_EXT):Bt.clipControlEXT(Bt.LOWER_LEFT_EXT,Bt.NEGATIVE_ONE_TO_ONE_EXT);let me=gt;gt=null,this.setClear(me)}ct=dt},getReversed:function(){return ct},setTest:function(dt){dt?it(i.DEPTH_TEST):xt(i.DEPTH_TEST)},setMask:function(dt){X!==dt&&!D&&(i.depthMask(dt),X=dt)},setFunc:function(dt){if(ct&&(dt=U0[dt]),K!==dt){switch(dt){case za:i.depthFunc(i.NEVER);break;case Ba:i.depthFunc(i.ALWAYS);break;case ka:i.depthFunc(i.LESS);break;case ki:i.depthFunc(i.LEQUAL);break;case Ha:i.depthFunc(i.EQUAL);break;case Va:i.depthFunc(i.GEQUAL);break;case Ga:i.depthFunc(i.GREATER);break;case Wa:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}K=dt}},setLocked:function(dt){D=dt},setClear:function(dt){gt!==dt&&(ct&&(dt=1-dt),i.clearDepth(dt),gt=dt)},reset:function(){D=!1,X=null,K=null,gt=null,ct=!1}}}function s(){let D=!1,ct=null,X=null,K=null,gt=null,dt=null,Bt=null,me=null,Te=null;return{setTest:function(ee){D||(ee?it(i.STENCIL_TEST):xt(i.STENCIL_TEST))},setMask:function(ee){ct!==ee&&!D&&(i.stencilMask(ee),ct=ee)},setFunc:function(ee,je,mn){(X!==ee||K!==je||gt!==mn)&&(i.stencilFunc(ee,je,mn),X=ee,K=je,gt=mn)},setOp:function(ee,je,mn){(dt!==ee||Bt!==je||me!==mn)&&(i.stencilOp(ee,je,mn),dt=ee,Bt=je,me=mn)},setLocked:function(ee){D=ee},setClear:function(ee){Te!==ee&&(i.clearStencil(ee),Te=ee)},reset:function(){D=!1,ct=null,X=null,K=null,gt=null,dt=null,Bt=null,me=null,Te=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,h=new WeakMap,c={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,y=null,_=null,v=null,C=null,E=null,A=new Ot(0,0,0),R=0,S=!1,b=null,P=null,z=null,F=null,G=null,J=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),k=!1,tt=0,H=i.getParameter(i.VERSION);H.indexOf("WebGL")!==-1?(tt=parseFloat(/^WebGL (\d)/.exec(H)[1]),k=tt>=1):H.indexOf("OpenGL ES")!==-1&&(tt=parseFloat(/^OpenGL ES (\d)/.exec(H)[1]),k=tt>=2);let rt=null,Y={},ht=i.getParameter(i.SCISSOR_BOX),Ct=i.getParameter(i.VIEWPORT),Wt=new ve().fromArray(ht),q=new ve().fromArray(Ct);function j(D,ct,X,K){let gt=new Uint8Array(4),dt=i.createTexture();i.bindTexture(D,dt),i.texParameteri(D,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(D,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Bt=0;Bt<X;Bt++)D===i.TEXTURE_3D||D===i.TEXTURE_2D_ARRAY?i.texImage3D(ct,0,i.RGBA,1,1,K,0,i.RGBA,i.UNSIGNED_BYTE,gt):i.texImage2D(ct+Bt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,gt);return dt}let ot={};ot[i.TEXTURE_2D]=j(i.TEXTURE_2D,i.TEXTURE_2D,1),ot[i.TEXTURE_CUBE_MAP]=j(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ot[i.TEXTURE_2D_ARRAY]=j(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ot[i.TEXTURE_3D]=j(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),it(i.DEPTH_TEST),a.setFunc(ki),Lt(!1),Dt(Ol),it(i.CULL_FACE),I(qn);function it(D){c[D]!==!0&&(i.enable(D),c[D]=!0)}function xt(D){c[D]!==!1&&(i.disable(D),c[D]=!1)}function mt(D,ct){return u[D]!==ct?(i.bindFramebuffer(D,ct),u[D]=ct,D===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ct),D===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ct),!0):!1}function Tt(D,ct){let X=p,K=!1;if(D){X=f.get(ct),X===void 0&&(X=[],f.set(ct,X));let gt=D.textures;if(X.length!==gt.length||X[0]!==i.COLOR_ATTACHMENT0){for(let dt=0,Bt=gt.length;dt<Bt;dt++)X[dt]=i.COLOR_ATTACHMENT0+dt;X.length=gt.length,K=!0}}else X[0]!==i.BACK&&(X[0]=i.BACK,K=!0);K&&i.drawBuffers(X)}function $t(D){return g!==D?(i.useProgram(D),g=D,!0):!1}let At={[ci]:i.FUNC_ADD,[lu]:i.FUNC_SUBTRACT,[cu]:i.FUNC_REVERSE_SUBTRACT};At[hu]=i.MIN,At[uu]=i.MAX;let ie={[fu]:i.ZERO,[du]:i.ONE,[pu]:i.SRC_COLOR,[Fa]:i.SRC_ALPHA,[yu]:i.SRC_ALPHA_SATURATE,[xu]:i.DST_COLOR,[gu]:i.DST_ALPHA,[mu]:i.ONE_MINUS_SRC_COLOR,[Oa]:i.ONE_MINUS_SRC_ALPHA,[_u]:i.ONE_MINUS_DST_COLOR,[vu]:i.ONE_MINUS_DST_ALPHA,[Mu]:i.CONSTANT_COLOR,[bu]:i.ONE_MINUS_CONSTANT_COLOR,[Su]:i.CONSTANT_ALPHA,[wu]:i.ONE_MINUS_CONSTANT_ALPHA};function I(D,ct,X,K,gt,dt,Bt,me,Te,ee){if(D===qn){x===!0&&(xt(i.BLEND),x=!1);return}if(x===!1&&(it(i.BLEND),x=!0),D!==ou){if(D!==m||ee!==S){if((d!==ci||v!==ci)&&(i.blendEquation(i.FUNC_ADD),d=ci,v=ci),ee)switch(D){case Fi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gs:i.blendFunc(i.ONE,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}else switch(D){case Fi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case gs:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case zl:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case Bl:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",D);break}y=null,_=null,C=null,E=null,A.set(0,0,0),R=0,m=D,S=ee}return}gt=gt||ct,dt=dt||X,Bt=Bt||K,(ct!==d||gt!==v)&&(i.blendEquationSeparate(At[ct],At[gt]),d=ct,v=gt),(X!==y||K!==_||dt!==C||Bt!==E)&&(i.blendFuncSeparate(ie[X],ie[K],ie[dt],ie[Bt]),y=X,_=K,C=dt,E=Bt),(me.equals(A)===!1||Te!==R)&&(i.blendColor(me.r,me.g,me.b,Te),A.copy(me),R=Te),m=D,S=!1}function ae(D,ct){D.side===ye?xt(i.CULL_FACE):it(i.CULL_FACE);let X=D.side===Ce;ct&&(X=!X),Lt(X),D.blending===Fi&&D.transparent===!1?I(qn):I(D.blending,D.blendEquation,D.blendSrc,D.blendDst,D.blendEquationAlpha,D.blendSrcAlpha,D.blendDstAlpha,D.blendColor,D.blendAlpha,D.premultipliedAlpha),a.setFunc(D.depthFunc),a.setTest(D.depthTest),a.setMask(D.depthWrite),r.setMask(D.colorWrite);let K=D.stencilWrite;o.setTest(K),K&&(o.setMask(D.stencilWriteMask),o.setFunc(D.stencilFunc,D.stencilRef,D.stencilFuncMask),o.setOp(D.stencilFail,D.stencilZFail,D.stencilZPass)),qt(D.polygonOffset,D.polygonOffsetFactor,D.polygonOffsetUnits),D.alphaToCoverage===!0?it(i.SAMPLE_ALPHA_TO_COVERAGE):xt(i.SAMPLE_ALPHA_TO_COVERAGE)}function Lt(D){b!==D&&(D?i.frontFace(i.CW):i.frontFace(i.CCW),b=D)}function Dt(D){D!==su?(it(i.CULL_FACE),D!==P&&(D===Ol?i.cullFace(i.BACK):D===ru?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):xt(i.CULL_FACE),P=D}function ut(D){D!==z&&(k&&i.lineWidth(D),z=D)}function qt(D,ct,X){D?(it(i.POLYGON_OFFSET_FILL),(F!==ct||G!==X)&&(i.polygonOffset(ct,X),F=ct,G=X)):xt(i.POLYGON_OFFSET_FILL)}function Rt(D){D?it(i.SCISSOR_TEST):xt(i.SCISSOR_TEST)}function T(D){D===void 0&&(D=i.TEXTURE0+J-1),rt!==D&&(i.activeTexture(D),rt=D)}function M(D,ct,X){X===void 0&&(rt===null?X=i.TEXTURE0+J-1:X=rt);let K=Y[X];K===void 0&&(K={type:void 0,texture:void 0},Y[X]=K),(K.type!==D||K.texture!==ct)&&(rt!==X&&(i.activeTexture(X),rt=X),i.bindTexture(D,ct||ot[D]),K.type=D,K.texture=ct)}function O(){let D=Y[rt];D!==void 0&&D.type!==void 0&&(i.bindTexture(D.type,null),D.type=void 0,D.texture=void 0)}function Z(){try{i.compressedTexImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function et(){try{i.compressedTexImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function $(){try{i.texSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Pt(){try{i.texSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function ft(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function _t(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Zt(){try{i.texStorage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function st(){try{i.texStorage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function yt(){try{i.texImage2D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ut(){try{i.texImage3D.apply(i,arguments)}catch(D){console.error("THREE.WebGLState:",D)}}function Ft(D){Wt.equals(D)===!1&&(i.scissor(D.x,D.y,D.z,D.w),Wt.copy(D))}function Mt(D){q.equals(D)===!1&&(i.viewport(D.x,D.y,D.z,D.w),q.copy(D))}function Yt(D,ct){let X=h.get(ct);X===void 0&&(X=new WeakMap,h.set(ct,X));let K=X.get(D);K===void 0&&(K=i.getUniformBlockIndex(ct,D.name),X.set(D,K))}function Vt(D,ct){let K=h.get(ct).get(D);l.get(ct)!==K&&(i.uniformBlockBinding(ct,K,D.__bindingPointIndex),l.set(ct,K))}function le(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),c={},rt=null,Y={},u={},f=new WeakMap,p=[],g=null,x=!1,m=null,d=null,y=null,_=null,v=null,C=null,E=null,A=new Ot(0,0,0),R=0,S=!1,b=null,P=null,z=null,F=null,G=null,Wt.set(0,0,i.canvas.width,i.canvas.height),q.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:it,disable:xt,bindFramebuffer:mt,drawBuffers:Tt,useProgram:$t,setBlending:I,setMaterial:ae,setFlipSided:Lt,setCullFace:Dt,setLineWidth:ut,setPolygonOffset:qt,setScissorTest:Rt,activeTexture:T,bindTexture:M,unbindTexture:O,compressedTexImage2D:Z,compressedTexImage3D:et,texImage2D:yt,texImage3D:Ut,updateUBOMapping:Yt,uniformBlockBinding:Vt,texStorage2D:Zt,texStorage3D:st,texSubImage2D:$,texSubImage3D:Pt,compressedTexSubImage2D:ft,compressedTexSubImage3D:_t,scissor:Ft,viewport:Mt,reset:le}}function Nc(i,t,e,n){let s=F0(n);switch(e){case Vc:return i*t;case Wc:return i*t;case Xc:return i*t*2;case qc:return i*t/s.components*s.byteLength;case nl:return i*t/s.components*s.byteLength;case Yc:return i*t*2/s.components*s.byteLength;case il:return i*t*2/s.components*s.byteLength;case Gc:return i*t*3/s.components*s.byteLength;case sn:return i*t*4/s.components*s.byteLength;case sl:return i*t*4/s.components*s.byteLength;case lr:case cr:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case hr:case ur:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case Ja:case ja:return Math.max(i,16)*Math.max(t,8)/4;case Za:case Ka:return Math.max(i,8)*Math.max(t,8)/2;case Qa:case to:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case eo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case no:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case io:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case so:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case ro:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case ao:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case oo:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case lo:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case co:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case ho:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case uo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case fo:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case po:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case mo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case go:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case fr:case vo:case xo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case $c:case _o:return Math.ceil(i/4)*Math.ceil(t/4)*8;case yo:case Mo:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function F0(i){switch(i){case An:case Bc:return{byteLength:1,components:1};case vs:case kc:case Ss:return{byteLength:2,components:1};case tl:case el:return{byteLength:2,components:4};case Rn:case Qo:case wn:return{byteLength:4,components:1};case Hc:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function O0(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),h=new Kt,c=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,M){return p?new OffscreenCanvas(T,M):mr("canvas")}function x(T,M,O){let Z=1,et=Rt(T);if((et.width>O||et.height>O)&&(Z=O/Math.max(et.width,et.height)),Z<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let $=Math.floor(Z*et.width),Pt=Math.floor(Z*et.height);u===void 0&&(u=g($,Pt));let ft=M?g($,Pt):u;return ft.width=$,ft.height=Pt,ft.getContext("2d").drawImage(T,0,0,$,Pt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+et.width+"x"+et.height+") to ("+$+"x"+Pt+")."),ft}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+et.width+"x"+et.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){i.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(T,M,O,Z,et=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let $=M;if(M===i.RED&&(O===i.FLOAT&&($=i.R32F),O===i.HALF_FLOAT&&($=i.R16F),O===i.UNSIGNED_BYTE&&($=i.R8)),M===i.RED_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.R8UI),O===i.UNSIGNED_SHORT&&($=i.R16UI),O===i.UNSIGNED_INT&&($=i.R32UI),O===i.BYTE&&($=i.R8I),O===i.SHORT&&($=i.R16I),O===i.INT&&($=i.R32I)),M===i.RG&&(O===i.FLOAT&&($=i.RG32F),O===i.HALF_FLOAT&&($=i.RG16F),O===i.UNSIGNED_BYTE&&($=i.RG8)),M===i.RG_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RG8UI),O===i.UNSIGNED_SHORT&&($=i.RG16UI),O===i.UNSIGNED_INT&&($=i.RG32UI),O===i.BYTE&&($=i.RG8I),O===i.SHORT&&($=i.RG16I),O===i.INT&&($=i.RG32I)),M===i.RGB_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGB8UI),O===i.UNSIGNED_SHORT&&($=i.RGB16UI),O===i.UNSIGNED_INT&&($=i.RGB32UI),O===i.BYTE&&($=i.RGB8I),O===i.SHORT&&($=i.RGB16I),O===i.INT&&($=i.RGB32I)),M===i.RGBA_INTEGER&&(O===i.UNSIGNED_BYTE&&($=i.RGBA8UI),O===i.UNSIGNED_SHORT&&($=i.RGBA16UI),O===i.UNSIGNED_INT&&($=i.RGBA32UI),O===i.BYTE&&($=i.RGBA8I),O===i.SHORT&&($=i.RGBA16I),O===i.INT&&($=i.RGBA32I)),M===i.RGB&&O===i.UNSIGNED_INT_5_9_9_9_REV&&($=i.RGB9_E5),M===i.RGBA){let Pt=et?Ir:Jt.getTransfer(Z);O===i.FLOAT&&($=i.RGBA32F),O===i.HALF_FLOAT&&($=i.RGBA16F),O===i.UNSIGNED_BYTE&&($=Pt===se?i.SRGB8_ALPHA8:i.RGBA8),O===i.UNSIGNED_SHORT_4_4_4_4&&($=i.RGBA4),O===i.UNSIGNED_SHORT_5_5_5_1&&($=i.RGB5_A1)}return($===i.R16F||$===i.R32F||$===i.RG16F||$===i.RG32F||$===i.RGBA16F||$===i.RGBA32F)&&t.get("EXT_color_buffer_float"),$}function v(T,M){let O;return T?M===null||M===Rn||M===Gi?O=i.DEPTH24_STENCIL8:M===wn?O=i.DEPTH32F_STENCIL8:M===vs&&(O=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Rn||M===Gi?O=i.DEPTH_COMPONENT24:M===wn?O=i.DEPTH_COMPONENT32F:M===vs&&(O=i.DEPTH_COMPONENT16),O}function C(T,M){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==Ie&&T.minFilter!==Ge?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function E(T){let M=T.target;M.removeEventListener("dispose",E),R(M),M.isVideoTexture&&c.delete(M)}function A(T){let M=T.target;M.removeEventListener("dispose",A),b(M)}function R(T){let M=n.get(T);if(M.__webglInit===void 0)return;let O=T.source,Z=f.get(O);if(Z){let et=Z[M.__cacheKey];et.usedTimes--,et.usedTimes===0&&S(T),Object.keys(Z).length===0&&f.delete(O)}n.remove(T)}function S(T){let M=n.get(T);i.deleteTexture(M.__webglTexture);let O=T.source,Z=f.get(O);delete Z[M.__cacheKey],a.memory.textures--}function b(T){let M=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let Z=0;Z<6;Z++){if(Array.isArray(M.__webglFramebuffer[Z]))for(let et=0;et<M.__webglFramebuffer[Z].length;et++)i.deleteFramebuffer(M.__webglFramebuffer[Z][et]);else i.deleteFramebuffer(M.__webglFramebuffer[Z]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[Z])}else{if(Array.isArray(M.__webglFramebuffer))for(let Z=0;Z<M.__webglFramebuffer.length;Z++)i.deleteFramebuffer(M.__webglFramebuffer[Z]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let Z=0;Z<M.__webglColorRenderbuffer.length;Z++)M.__webglColorRenderbuffer[Z]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[Z]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let O=T.textures;for(let Z=0,et=O.length;Z<et;Z++){let $=n.get(O[Z]);$.__webglTexture&&(i.deleteTexture($.__webglTexture),a.memory.textures--),n.remove(O[Z])}n.remove(T)}let P=0;function z(){P=0}function F(){let T=P;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),P+=1,T}function G(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function J(T,M){let O=n.get(T);if(T.isVideoTexture&&ut(T),T.isRenderTargetTexture===!1&&T.version>0&&O.__version!==T.version){let Z=T.image;if(Z===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(Z.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{q(O,T,M);return}}e.bindTexture(i.TEXTURE_2D,O.__webglTexture,i.TEXTURE0+M)}function k(T,M){let O=n.get(T);if(T.version>0&&O.__version!==T.version){q(O,T,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,O.__webglTexture,i.TEXTURE0+M)}function tt(T,M){let O=n.get(T);if(T.version>0&&O.__version!==T.version){q(O,T,M);return}e.bindTexture(i.TEXTURE_3D,O.__webglTexture,i.TEXTURE0+M)}function H(T,M){let O=n.get(T);if(T.version>0&&O.__version!==T.version){j(O,T,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,O.__webglTexture,i.TEXTURE0+M)}let rt={[Ya]:i.REPEAT,[fi]:i.CLAMP_TO_EDGE,[$a]:i.MIRRORED_REPEAT},Y={[Ie]:i.NEAREST,[Uu]:i.NEAREST_MIPMAP_NEAREST,[ks]:i.NEAREST_MIPMAP_LINEAR,[Ge]:i.LINEAR,[aa]:i.LINEAR_MIPMAP_NEAREST,[di]:i.LINEAR_MIPMAP_LINEAR},ht={[Bu]:i.NEVER,[Xu]:i.ALWAYS,[ku]:i.LESS,[Zc]:i.LEQUAL,[Hu]:i.EQUAL,[Wu]:i.GEQUAL,[Vu]:i.GREATER,[Gu]:i.NOTEQUAL};function Ct(T,M){if(M.type===wn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===Ge||M.magFilter===aa||M.magFilter===ks||M.magFilter===di||M.minFilter===Ge||M.minFilter===aa||M.minFilter===ks||M.minFilter===di)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,rt[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,rt[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,rt[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,Y[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,Y[M.minFilter]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,ht[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===Ie||M.minFilter!==ks&&M.minFilter!==di||M.type===wn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let O=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,O.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Wt(T,M){let O=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",E));let Z=M.source,et=f.get(Z);et===void 0&&(et={},f.set(Z,et));let $=G(M);if($!==T.__cacheKey){et[$]===void 0&&(et[$]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,O=!0),et[$].usedTimes++;let Pt=et[T.__cacheKey];Pt!==void 0&&(et[T.__cacheKey].usedTimes--,Pt.usedTimes===0&&S(M)),T.__cacheKey=$,T.__webglTexture=et[$].texture}return O}function q(T,M,O){let Z=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(Z=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(Z=i.TEXTURE_3D);let et=Wt(T,M),$=M.source;e.bindTexture(Z,T.__webglTexture,i.TEXTURE0+O);let Pt=n.get($);if($.version!==Pt.__version||et===!0){e.activeTexture(i.TEXTURE0+O);let ft=Jt.getPrimaries(Jt.workingColorSpace),_t=M.colorSpace===Wn?null:Jt.getPrimaries(M.colorSpace),Zt=M.colorSpace===Wn||ft===_t?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Zt);let st=x(M.image,!1,s.maxTextureSize);st=qt(M,st);let yt=r.convert(M.format,M.colorSpace),Ut=r.convert(M.type),Ft=_(M.internalFormat,yt,Ut,M.colorSpace,M.isVideoTexture);Ct(Z,M);let Mt,Yt=M.mipmaps,Vt=M.isVideoTexture!==!0,le=Pt.__version===void 0||et===!0,D=$.dataReady,ct=C(M,st);if(M.isDepthTexture)Ft=v(M.format===Wi,M.type),le&&(Vt?e.texStorage2D(i.TEXTURE_2D,1,Ft,st.width,st.height):e.texImage2D(i.TEXTURE_2D,0,Ft,st.width,st.height,0,yt,Ut,null));else if(M.isDataTexture)if(Yt.length>0){Vt&&le&&e.texStorage2D(i.TEXTURE_2D,ct,Ft,Yt[0].width,Yt[0].height);for(let X=0,K=Yt.length;X<K;X++)Mt=Yt[X],Vt?D&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Mt.width,Mt.height,yt,Ut,Mt.data):e.texImage2D(i.TEXTURE_2D,X,Ft,Mt.width,Mt.height,0,yt,Ut,Mt.data);M.generateMipmaps=!1}else Vt?(le&&e.texStorage2D(i.TEXTURE_2D,ct,Ft,st.width,st.height),D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,st.width,st.height,yt,Ut,st.data)):e.texImage2D(i.TEXTURE_2D,0,Ft,st.width,st.height,0,yt,Ut,st.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){Vt&&le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Ft,Yt[0].width,Yt[0].height,st.depth);for(let X=0,K=Yt.length;X<K;X++)if(Mt=Yt[X],M.format!==sn)if(yt!==null)if(Vt){if(D)if(M.layerUpdates.size>0){let gt=Nc(Mt.width,Mt.height,M.format,M.type);for(let dt of M.layerUpdates){let Bt=Mt.data.subarray(dt*gt/Mt.data.BYTES_PER_ELEMENT,(dt+1)*gt/Mt.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,dt,Mt.width,Mt.height,1,yt,Bt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Mt.width,Mt.height,st.depth,yt,Mt.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,X,Ft,Mt.width,Mt.height,st.depth,0,Mt.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else Vt?D&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,X,0,0,0,Mt.width,Mt.height,st.depth,yt,Ut,Mt.data):e.texImage3D(i.TEXTURE_2D_ARRAY,X,Ft,Mt.width,Mt.height,st.depth,0,yt,Ut,Mt.data)}else{Vt&&le&&e.texStorage2D(i.TEXTURE_2D,ct,Ft,Yt[0].width,Yt[0].height);for(let X=0,K=Yt.length;X<K;X++)Mt=Yt[X],M.format!==sn?yt!==null?Vt?D&&e.compressedTexSubImage2D(i.TEXTURE_2D,X,0,0,Mt.width,Mt.height,yt,Mt.data):e.compressedTexImage2D(i.TEXTURE_2D,X,Ft,Mt.width,Mt.height,0,Mt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):Vt?D&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,Mt.width,Mt.height,yt,Ut,Mt.data):e.texImage2D(i.TEXTURE_2D,X,Ft,Mt.width,Mt.height,0,yt,Ut,Mt.data)}else if(M.isDataArrayTexture)if(Vt){if(le&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ct,Ft,st.width,st.height,st.depth),D)if(M.layerUpdates.size>0){let X=Nc(st.width,st.height,M.format,M.type);for(let K of M.layerUpdates){let gt=st.data.subarray(K*X/st.data.BYTES_PER_ELEMENT,(K+1)*X/st.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,K,st.width,st.height,1,yt,Ut,gt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,st.width,st.height,st.depth,yt,Ut,st.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ft,st.width,st.height,st.depth,0,yt,Ut,st.data);else if(M.isData3DTexture)Vt?(le&&e.texStorage3D(i.TEXTURE_3D,ct,Ft,st.width,st.height,st.depth),D&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,st.width,st.height,st.depth,yt,Ut,st.data)):e.texImage3D(i.TEXTURE_3D,0,Ft,st.width,st.height,st.depth,0,yt,Ut,st.data);else if(M.isFramebufferTexture){if(le)if(Vt)e.texStorage2D(i.TEXTURE_2D,ct,Ft,st.width,st.height);else{let X=st.width,K=st.height;for(let gt=0;gt<ct;gt++)e.texImage2D(i.TEXTURE_2D,gt,Ft,X,K,0,yt,Ut,null),X>>=1,K>>=1}}else if(Yt.length>0){if(Vt&&le){let X=Rt(Yt[0]);e.texStorage2D(i.TEXTURE_2D,ct,Ft,X.width,X.height)}for(let X=0,K=Yt.length;X<K;X++)Mt=Yt[X],Vt?D&&e.texSubImage2D(i.TEXTURE_2D,X,0,0,yt,Ut,Mt):e.texImage2D(i.TEXTURE_2D,X,Ft,yt,Ut,Mt);M.generateMipmaps=!1}else if(Vt){if(le){let X=Rt(st);e.texStorage2D(i.TEXTURE_2D,ct,Ft,X.width,X.height)}D&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,yt,Ut,st)}else e.texImage2D(i.TEXTURE_2D,0,Ft,yt,Ut,st);m(M)&&d(Z),Pt.__version=$.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function j(T,M,O){if(M.image.length!==6)return;let Z=Wt(T,M),et=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+O);let $=n.get(et);if(et.version!==$.__version||Z===!0){e.activeTexture(i.TEXTURE0+O);let Pt=Jt.getPrimaries(Jt.workingColorSpace),ft=M.colorSpace===Wn?null:Jt.getPrimaries(M.colorSpace),_t=M.colorSpace===Wn||Pt===ft?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,_t);let Zt=M.isCompressedTexture||M.image[0].isCompressedTexture,st=M.image[0]&&M.image[0].isDataTexture,yt=[];for(let K=0;K<6;K++)!Zt&&!st?yt[K]=x(M.image[K],!0,s.maxCubemapSize):yt[K]=st?M.image[K].image:M.image[K],yt[K]=qt(M,yt[K]);let Ut=yt[0],Ft=r.convert(M.format,M.colorSpace),Mt=r.convert(M.type),Yt=_(M.internalFormat,Ft,Mt,M.colorSpace),Vt=M.isVideoTexture!==!0,le=$.__version===void 0||Z===!0,D=et.dataReady,ct=C(M,Ut);Ct(i.TEXTURE_CUBE_MAP,M);let X;if(Zt){Vt&&le&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Yt,Ut.width,Ut.height);for(let K=0;K<6;K++){X=yt[K].mipmaps;for(let gt=0;gt<X.length;gt++){let dt=X[gt];M.format!==sn?Ft!==null?Vt?D&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt,0,0,dt.width,dt.height,Ft,dt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt,Yt,dt.width,dt.height,0,dt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):Vt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt,0,0,dt.width,dt.height,Ft,Mt,dt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt,Yt,dt.width,dt.height,0,Ft,Mt,dt.data)}}}else{if(X=M.mipmaps,Vt&&le){X.length>0&&ct++;let K=Rt(yt[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ct,Yt,K.width,K.height)}for(let K=0;K<6;K++)if(st){Vt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,yt[K].width,yt[K].height,Ft,Mt,yt[K].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Yt,yt[K].width,yt[K].height,0,Ft,Mt,yt[K].data);for(let gt=0;gt<X.length;gt++){let Bt=X[gt].image[K].image;Vt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt+1,0,0,Bt.width,Bt.height,Ft,Mt,Bt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt+1,Yt,Bt.width,Bt.height,0,Ft,Mt,Bt.data)}}else{Vt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,0,0,Ft,Mt,yt[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,0,Yt,Ft,Mt,yt[K]);for(let gt=0;gt<X.length;gt++){let dt=X[gt];Vt?D&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt+1,0,0,Ft,Mt,dt.image[K]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+K,gt+1,Yt,Ft,Mt,dt.image[K])}}}m(M)&&d(i.TEXTURE_CUBE_MAP),$.__version=et.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function ot(T,M,O,Z,et,$){let Pt=r.convert(O.format,O.colorSpace),ft=r.convert(O.type),_t=_(O.internalFormat,Pt,ft,O.colorSpace),Zt=n.get(M),st=n.get(O);if(st.__renderTarget=M,!Zt.__hasExternalTextures){let yt=Math.max(1,M.width>>$),Ut=Math.max(1,M.height>>$);et===i.TEXTURE_3D||et===i.TEXTURE_2D_ARRAY?e.texImage3D(et,$,_t,yt,Ut,M.depth,0,Pt,ft,null):e.texImage2D(et,$,_t,yt,Ut,0,Pt,ft,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),Dt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,Z,et,st.__webglTexture,0,Lt(M)):(et===i.TEXTURE_2D||et>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&et<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,Z,et,st.__webglTexture,$),e.bindFramebuffer(i.FRAMEBUFFER,null)}function it(T,M,O){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){let Z=M.depthTexture,et=Z&&Z.isDepthTexture?Z.type:null,$=v(M.stencilBuffer,et),Pt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,ft=Lt(M);Dt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,ft,$,M.width,M.height):O?i.renderbufferStorageMultisample(i.RENDERBUFFER,ft,$,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,$,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,Pt,i.RENDERBUFFER,T)}else{let Z=M.textures;for(let et=0;et<Z.length;et++){let $=Z[et],Pt=r.convert($.format,$.colorSpace),ft=r.convert($.type),_t=_($.internalFormat,Pt,ft,$.colorSpace),Zt=Lt(M);O&&Dt(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Zt,_t,M.width,M.height):Dt(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Zt,_t,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,_t,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function xt(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let Z=n.get(M.depthTexture);Z.__renderTarget=M,(!Z.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),J(M.depthTexture,0);let et=Z.__webglTexture,$=Lt(M);if(M.depthTexture.format===Oi)Dt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,et,0);else if(M.depthTexture.format===Wi)Dt(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0,$):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,et,0);else throw new Error("Unknown depthTexture format")}function mt(T){let M=n.get(T),O=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let Z=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),Z){let et=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,Z.removeEventListener("dispose",et)};Z.addEventListener("dispose",et),M.__depthDisposeCallback=et}M.__boundDepthTexture=Z}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(O)throw new Error("target.depthTexture not supported in Cube render targets");xt(M.__webglFramebuffer,T)}else if(O){M.__webglDepthbuffer=[];for(let Z=0;Z<6;Z++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[Z]),M.__webglDepthbuffer[Z]===void 0)M.__webglDepthbuffer[Z]=i.createRenderbuffer(),it(M.__webglDepthbuffer[Z],T,!1);else{let et=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,$=M.__webglDepthbuffer[Z];i.bindRenderbuffer(i.RENDERBUFFER,$),i.framebufferRenderbuffer(i.FRAMEBUFFER,et,i.RENDERBUFFER,$)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),it(M.__webglDepthbuffer,T,!1);else{let Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,et=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,et),i.framebufferRenderbuffer(i.FRAMEBUFFER,Z,i.RENDERBUFFER,et)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function Tt(T,M,O){let Z=n.get(T);M!==void 0&&ot(Z.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),O!==void 0&&mt(T)}function $t(T){let M=T.texture,O=n.get(T),Z=n.get(M);T.addEventListener("dispose",A);let et=T.textures,$=T.isWebGLCubeRenderTarget===!0,Pt=et.length>1;if(Pt||(Z.__webglTexture===void 0&&(Z.__webglTexture=i.createTexture()),Z.__version=M.version,a.memory.textures++),$){O.__webglFramebuffer=[];for(let ft=0;ft<6;ft++)if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer[ft]=[];for(let _t=0;_t<M.mipmaps.length;_t++)O.__webglFramebuffer[ft][_t]=i.createFramebuffer()}else O.__webglFramebuffer[ft]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){O.__webglFramebuffer=[];for(let ft=0;ft<M.mipmaps.length;ft++)O.__webglFramebuffer[ft]=i.createFramebuffer()}else O.__webglFramebuffer=i.createFramebuffer();if(Pt)for(let ft=0,_t=et.length;ft<_t;ft++){let Zt=n.get(et[ft]);Zt.__webglTexture===void 0&&(Zt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&Dt(T)===!1){O.__webglMultisampledFramebuffer=i.createFramebuffer(),O.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,O.__webglMultisampledFramebuffer);for(let ft=0;ft<et.length;ft++){let _t=et[ft];O.__webglColorRenderbuffer[ft]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,O.__webglColorRenderbuffer[ft]);let Zt=r.convert(_t.format,_t.colorSpace),st=r.convert(_t.type),yt=_(_t.internalFormat,Zt,st,_t.colorSpace,T.isXRRenderTarget===!0),Ut=Lt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ut,yt,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+ft,i.RENDERBUFFER,O.__webglColorRenderbuffer[ft])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(O.__webglDepthRenderbuffer=i.createRenderbuffer(),it(O.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if($){e.bindTexture(i.TEXTURE_CUBE_MAP,Z.__webglTexture),Ct(i.TEXTURE_CUBE_MAP,M);for(let ft=0;ft<6;ft++)if(M.mipmaps&&M.mipmaps.length>0)for(let _t=0;_t<M.mipmaps.length;_t++)ot(O.__webglFramebuffer[ft][_t],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,_t);else ot(O.__webglFramebuffer[ft],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+ft,0);m(M)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(Pt){for(let ft=0,_t=et.length;ft<_t;ft++){let Zt=et[ft],st=n.get(Zt);e.bindTexture(i.TEXTURE_2D,st.__webglTexture),Ct(i.TEXTURE_2D,Zt),ot(O.__webglFramebuffer,T,Zt,i.COLOR_ATTACHMENT0+ft,i.TEXTURE_2D,0),m(Zt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let ft=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(ft=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(ft,Z.__webglTexture),Ct(ft,M),M.mipmaps&&M.mipmaps.length>0)for(let _t=0;_t<M.mipmaps.length;_t++)ot(O.__webglFramebuffer[_t],T,M,i.COLOR_ATTACHMENT0,ft,_t);else ot(O.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,ft,0);m(M)&&d(ft),e.unbindTexture()}T.depthBuffer&&mt(T)}function At(T){let M=T.textures;for(let O=0,Z=M.length;O<Z;O++){let et=M[O];if(m(et)){let $=y(T),Pt=n.get(et).__webglTexture;e.bindTexture($,Pt),d($),e.unbindTexture()}}}let ie=[],I=[];function ae(T){if(T.samples>0){if(Dt(T)===!1){let M=T.textures,O=T.width,Z=T.height,et=i.COLOR_BUFFER_BIT,$=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Pt=n.get(T),ft=M.length>1;if(ft)for(let _t=0;_t<M.length;_t++)e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglFramebuffer);for(let _t=0;_t<M.length;_t++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(et|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(et|=i.STENCIL_BUFFER_BIT)),ft){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[_t]);let Zt=n.get(M[_t]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Zt,0)}i.blitFramebuffer(0,0,O,Z,0,0,O,Z,et,i.NEAREST),l===!0&&(ie.length=0,I.length=0,ie.push(i.COLOR_ATTACHMENT0+_t),T.depthBuffer&&T.resolveDepthBuffer===!1&&(ie.push($),I.push($),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,ie))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),ft)for(let _t=0;_t<M.length;_t++){e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.RENDERBUFFER,Pt.__webglColorRenderbuffer[_t]);let Zt=n.get(M[_t]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,Pt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+_t,i.TEXTURE_2D,Zt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,Pt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function Lt(T){return Math.min(s.maxSamples,T.samples)}function Dt(T){let M=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ut(T){let M=a.render.frame;c.get(T)!==M&&(c.set(T,M),T.update())}function qt(T,M){let O=T.colorSpace,Z=T.format,et=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||O!==Kn&&O!==Wn&&(Jt.getTransfer(O)===se?(Z!==sn||et!==An)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",O)),M}function Rt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(h.width=T.naturalWidth||T.width,h.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(h.width=T.displayWidth,h.height=T.displayHeight):(h.width=T.width,h.height=T.height),h}this.allocateTextureUnit=F,this.resetTextureUnits=z,this.setTexture2D=J,this.setTexture2DArray=k,this.setTexture3D=tt,this.setTextureCube=H,this.rebindTextures=Tt,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=At,this.updateMultisampleRenderTarget=ae,this.setupDepthRenderbuffer=mt,this.setupFrameBufferTexture=ot,this.useMultisampledRTT=Dt}function z0(i,t){function e(n,s=Wn){let r,a=Jt.getTransfer(s);if(n===An)return i.UNSIGNED_BYTE;if(n===tl)return i.UNSIGNED_SHORT_4_4_4_4;if(n===el)return i.UNSIGNED_SHORT_5_5_5_1;if(n===Hc)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===Bc)return i.BYTE;if(n===kc)return i.SHORT;if(n===vs)return i.UNSIGNED_SHORT;if(n===Qo)return i.INT;if(n===Rn)return i.UNSIGNED_INT;if(n===wn)return i.FLOAT;if(n===Ss)return i.HALF_FLOAT;if(n===Vc)return i.ALPHA;if(n===Gc)return i.RGB;if(n===sn)return i.RGBA;if(n===Wc)return i.LUMINANCE;if(n===Xc)return i.LUMINANCE_ALPHA;if(n===Oi)return i.DEPTH_COMPONENT;if(n===Wi)return i.DEPTH_STENCIL;if(n===qc)return i.RED;if(n===nl)return i.RED_INTEGER;if(n===Yc)return i.RG;if(n===il)return i.RG_INTEGER;if(n===sl)return i.RGBA_INTEGER;if(n===lr||n===cr||n===hr||n===ur)if(a===se)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===lr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===lr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===cr)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===hr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===ur)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===Za||n===Ja||n===Ka||n===ja)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===Za)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===Ja)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===Ka)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===ja)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===Qa||n===to||n===eo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===Qa||n===to)return a===se?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===eo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===no||n===io||n===so||n===ro||n===ao||n===oo||n===lo||n===co||n===ho||n===uo||n===fo||n===po||n===mo||n===go)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===no)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===io)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===so)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===ro)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===ao)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===oo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===lo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===co)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===ho)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===uo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===fo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===po)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===mo)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===go)return a===se?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===fr||n===vo||n===xo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===fr)return a===se?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===vo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===xo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===$c||n===_o||n===yo||n===Mo)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===fr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===_o)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===yo)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Mo)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===Gi?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var zo=class extends Ee{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Xn=class extends rn{constructor(){super(),this.isGroup=!0,this.type="Group"}},B0={type:"move"},ms=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Xn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Xn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new L,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new L),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Xn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new L,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new L),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,h=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(h&&t.hand){a=!0;for(let x of t.hand.values()){let m=e.getJointPose(x,n),d=this._getHandJoint(h,x);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let c=h.joints["index-finger-tip"],u=h.joints["thumb-tip"],f=c.position.distanceTo(u.position),p=.02,g=.005;h.inputState.pinching&&f>p+g?(h.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!h.inputState.pinching&&f<=p-g&&(h.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(B0)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),h!==null&&(h.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Xn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},k0=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,H0=`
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

}`,Bo=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new We,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new oe({vertexShader:k0,fragmentShader:H0,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new re(new mi(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},ko=class extends Zn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,h=null,c=null,u=null,f=null,p=null,g=null,x=new Bo,m=e.getContextAttributes(),d=null,y=null,_=[],v=[],C=new Kt,E=null,A=new Ee;A.viewport=new ve;let R=new Ee;R.viewport=new ve;let S=[A,R],b=new zo,P=null,z=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(q){let j=_[q];return j===void 0&&(j=new ms,_[q]=j),j.getTargetRaySpace()},this.getControllerGrip=function(q){let j=_[q];return j===void 0&&(j=new ms,_[q]=j),j.getGripSpace()},this.getHand=function(q){let j=_[q];return j===void 0&&(j=new ms,_[q]=j),j.getHandSpace()};function F(q){let j=v.indexOf(q.inputSource);if(j===-1)return;let ot=_[j];ot!==void 0&&(ot.update(q.inputSource,q.frame,h||a),ot.dispatchEvent({type:q.type,data:q.inputSource}))}function G(){s.removeEventListener("select",F),s.removeEventListener("selectstart",F),s.removeEventListener("selectend",F),s.removeEventListener("squeeze",F),s.removeEventListener("squeezestart",F),s.removeEventListener("squeezeend",F),s.removeEventListener("end",G),s.removeEventListener("inputsourceschange",J);for(let q=0;q<_.length;q++){let j=v[q];j!==null&&(v[q]=null,_[q].disconnect(j))}P=null,z=null,x.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,y=null,Wt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(C.width,C.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(q){r=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(q){o=q,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return h||a},this.setReferenceSpace=function(q){h=q},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(q){if(s=q,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",F),s.addEventListener("selectstart",F),s.addEventListener("selectend",F),s.addEventListener("squeeze",F),s.addEventListener("squeezestart",F),s.addEventListener("squeezeend",F),s.addEventListener("end",G),s.addEventListener("inputsourceschange",J),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(C),s.renderState.layers===void 0){let j={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,j),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Xe(p.framebufferWidth,p.framebufferHeight,{format:sn,type:An,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let j=null,ot=null,it=null;m.depth&&(it=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,j=m.stencil?Wi:Oi,ot=m.stencil?Gi:Rn);let xt={colorFormat:e.RGBA8,depthFormat:it,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(xt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Xe(f.textureWidth,f.textureHeight,{format:sn,type:An,depthTexture:new Yi(f.textureWidth,f.textureHeight,ot,void 0,void 0,void 0,void 0,void 0,void 0,j),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),h=null,a=await s.requestReferenceSpace(o),Wt.setContext(s),Wt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return x.getDepthTexture()};function J(q){for(let j=0;j<q.removed.length;j++){let ot=q.removed[j],it=v.indexOf(ot);it>=0&&(v[it]=null,_[it].disconnect(ot))}for(let j=0;j<q.added.length;j++){let ot=q.added[j],it=v.indexOf(ot);if(it===-1){for(let mt=0;mt<_.length;mt++)if(mt>=v.length){v.push(ot),it=mt;break}else if(v[mt]===null){v[mt]=ot,it=mt;break}if(it===-1)break}let xt=_[it];xt&&xt.connect(ot)}}let k=new L,tt=new L;function H(q,j,ot){k.setFromMatrixPosition(j.matrixWorld),tt.setFromMatrixPosition(ot.matrixWorld);let it=k.distanceTo(tt),xt=j.projectionMatrix.elements,mt=ot.projectionMatrix.elements,Tt=xt[14]/(xt[10]-1),$t=xt[14]/(xt[10]+1),At=(xt[9]+1)/xt[5],ie=(xt[9]-1)/xt[5],I=(xt[8]-1)/xt[0],ae=(mt[8]+1)/mt[0],Lt=Tt*I,Dt=Tt*ae,ut=it/(-I+ae),qt=ut*-I;if(j.matrixWorld.decompose(q.position,q.quaternion,q.scale),q.translateX(qt),q.translateZ(ut),q.matrixWorld.compose(q.position,q.quaternion,q.scale),q.matrixWorldInverse.copy(q.matrixWorld).invert(),xt[10]===-1)q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse);else{let Rt=Tt+ut,T=$t+ut,M=Lt-qt,O=Dt+(it-qt),Z=At*$t/T*Rt,et=ie*$t/T*Rt;q.projectionMatrix.makePerspective(M,O,Z,et,Rt,T),q.projectionMatrixInverse.copy(q.projectionMatrix).invert()}}function rt(q,j){j===null?q.matrixWorld.copy(q.matrix):q.matrixWorld.multiplyMatrices(j.matrixWorld,q.matrix),q.matrixWorldInverse.copy(q.matrixWorld).invert()}this.updateCamera=function(q){if(s===null)return;let j=q.near,ot=q.far;x.texture!==null&&(x.depthNear>0&&(j=x.depthNear),x.depthFar>0&&(ot=x.depthFar)),b.near=R.near=A.near=j,b.far=R.far=A.far=ot,(P!==b.near||z!==b.far)&&(s.updateRenderState({depthNear:b.near,depthFar:b.far}),P=b.near,z=b.far),A.layers.mask=q.layers.mask|2,R.layers.mask=q.layers.mask|4,b.layers.mask=A.layers.mask|R.layers.mask;let it=q.parent,xt=b.cameras;rt(b,it);for(let mt=0;mt<xt.length;mt++)rt(xt[mt],it);xt.length===2?H(b,A,R):b.projectionMatrix.copy(A.projectionMatrix),Y(q,b,it)};function Y(q,j,ot){ot===null?q.matrix.copy(j.matrixWorld):(q.matrix.copy(ot.matrixWorld),q.matrix.invert(),q.matrix.multiply(j.matrixWorld)),q.matrix.decompose(q.position,q.quaternion,q.scale),q.updateMatrixWorld(!0),q.projectionMatrix.copy(j.projectionMatrix),q.projectionMatrixInverse.copy(j.projectionMatrixInverse),q.isPerspectiveCamera&&(q.fov=So*2*Math.atan(1/q.projectionMatrix.elements[5]),q.zoom=1)}this.getCamera=function(){return b},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(q){l=q,f!==null&&(f.fixedFoveation=q),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=q)},this.hasDepthSensing=function(){return x.texture!==null},this.getDepthSensingMesh=function(){return x.getMesh(b)};let ht=null;function Ct(q,j){if(c=j.getViewerPose(h||a),g=j,c!==null){let ot=c.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let it=!1;ot.length!==b.cameras.length&&(b.cameras.length=0,it=!0);for(let mt=0;mt<ot.length;mt++){let Tt=ot[mt],$t=null;if(p!==null)$t=p.getViewport(Tt);else{let ie=u.getViewSubImage(f,Tt);$t=ie.viewport,mt===0&&(t.setRenderTargetTextures(y,ie.colorTexture,f.ignoreDepthValues?void 0:ie.depthStencilTexture),t.setRenderTarget(y))}let At=S[mt];At===void 0&&(At=new Ee,At.layers.enable(mt),At.viewport=new ve,S[mt]=At),At.matrix.fromArray(Tt.transform.matrix),At.matrix.decompose(At.position,At.quaternion,At.scale),At.projectionMatrix.fromArray(Tt.projectionMatrix),At.projectionMatrixInverse.copy(At.projectionMatrix).invert(),At.viewport.set($t.x,$t.y,$t.width,$t.height),mt===0&&(b.matrix.copy(At.matrix),b.matrix.decompose(b.position,b.quaternion,b.scale)),it===!0&&b.cameras.push(At)}let xt=s.enabledFeatures;if(xt&&xt.includes("depth-sensing")){let mt=u.getDepthInformation(ot[0]);mt&&mt.isValid&&mt.texture&&x.init(t,mt,s.renderState)}}for(let ot=0;ot<_.length;ot++){let it=v[ot],xt=_[ot];it!==null&&xt!==void 0&&xt.update(it,j,h||a)}ht&&ht(q,j),j.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:j}),g=null}let Wt=new Qc;Wt.setAnimationLoop(Ct),this.setAnimationLoop=function(q){ht=q},this.dispose=function(){}}},oi=new Cn,V0=new ne;function G0(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,jc(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,_,v){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),c(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,v)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),x(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,y,_):d.isSpriteMaterial?h(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ce&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ce&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=t.get(d),_=y.envMap,v=y.envMapRotation;_&&(m.envMap.value=_,oi.copy(v),oi.x*=-1,oi.y*=-1,oi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(oi.y*=-1,oi.z*=-1),m.envMapRotation.value.setFromMatrix4(V0.makeRotationFromEuler(oi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=_*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ce&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function x(m,d){let y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function W0(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let v=_.program;n.uniformBlockBinding(y,v)}function h(y,_){let v=s[y.id];v===void 0&&(g(y),v=c(y),s[y.id]=v,y.addEventListener("dispose",m));let C=_.program;n.updateUBOMapping(y,C);let E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function c(y){let _=u();y.__bindingPointIndex=_;let v=i.createBuffer(),C=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,v),i.bufferData(i.UNIFORM_BUFFER,C,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,v),v}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],v=y.uniforms,C=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,A=v.length;E<A;E++){let R=Array.isArray(v[E])?v[E]:[v[E]];for(let S=0,b=R.length;S<b;S++){let P=R[S];if(p(P,E,S,C)===!0){let z=P.__offset,F=Array.isArray(P.value)?P.value:[P.value],G=0;for(let J=0;J<F.length;J++){let k=F[J],tt=x(k);typeof k=="number"||typeof k=="boolean"?(P.__data[0]=k,i.bufferSubData(i.UNIFORM_BUFFER,z+G,P.__data)):k.isMatrix3?(P.__data[0]=k.elements[0],P.__data[1]=k.elements[1],P.__data[2]=k.elements[2],P.__data[3]=0,P.__data[4]=k.elements[3],P.__data[5]=k.elements[4],P.__data[6]=k.elements[5],P.__data[7]=0,P.__data[8]=k.elements[6],P.__data[9]=k.elements[7],P.__data[10]=k.elements[8],P.__data[11]=0):(k.toArray(P.__data,G),G+=tt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,z,P.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,_,v,C){let E=y.value,A=_+"_"+v;if(C[A]===void 0)return typeof E=="number"||typeof E=="boolean"?C[A]=E:C[A]=E.clone(),!0;{let R=C[A];if(typeof E=="number"||typeof E=="boolean"){if(R!==E)return C[A]=E,!0}else if(R.equals(E)===!1)return R.copy(E),!0}return!1}function g(y){let _=y.uniforms,v=0,C=16;for(let A=0,R=_.length;A<R;A++){let S=Array.isArray(_[A])?_[A]:[_[A]];for(let b=0,P=S.length;b<P;b++){let z=S[b],F=Array.isArray(z.value)?z.value:[z.value];for(let G=0,J=F.length;G<J;G++){let k=F[G],tt=x(k),H=v%C,rt=H%tt.boundary,Y=H+rt;v+=rt,Y!==0&&C-Y<tt.storage&&(v+=C-Y),z.__data=new Float32Array(tt.storage/Float32Array.BYTES_PER_ELEMENT),z.__offset=v,v+=tt.storage}}}let E=v%C;return E>0&&(v+=C-E),y.__size=v,y.__cache={},this}function x(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let v=a.indexOf(_.__bindingPointIndex);a.splice(v,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:h,dispose:d}}var Tr=class{constructor(t={}){let{canvas:e=Yu(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:h=!1,powerPreference:c="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),x=new Int32Array(4),m=null,d=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=$e,this.toneMapping=Yn,this.toneMappingExposure=1;let v=this,C=!1,E=0,A=0,R=null,S=-1,b=null,P=new ve,z=new ve,F=null,G=new Ot(0),J=0,k=e.width,tt=e.height,H=1,rt=null,Y=null,ht=new ve(0,0,k,tt),Ct=new ve(0,0,k,tt),Wt=!1,q=new wr,j=!1,ot=!1,it=new ne,xt=new ne,mt=new L,Tt=new ve,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},At=!1;function ie(){return R===null?H:1}let I=n;function ae(w,U){return e.getContext(w,U)}try{let w={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:h,powerPreference:c,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${jo}`),e.addEventListener("webglcontextlost",K,!1),e.addEventListener("webglcontextrestored",gt,!1),e.addEventListener("webglcontextcreationerror",dt,!1),I===null){let U="webgl2";if(I=ae(U,w),I===null)throw ae(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(w){throw console.error("THREE.WebGLRenderer: "+w.message),w}let Lt,Dt,ut,qt,Rt,T,M,O,Z,et,$,Pt,ft,_t,Zt,st,yt,Ut,Ft,Mt,Yt,Vt,le,D;function ct(){Lt=new am(I),Lt.init(),Vt=new z0(I,Lt),Dt=new tm(I,Lt,t,Vt),ut=new N0(I,Lt),Dt.reverseDepthBuffer&&f&&ut.buffers.depth.setReversed(!0),qt=new cm(I),Rt=new b0,T=new O0(I,Lt,ut,Rt,Dt,Vt,qt),M=new nm(v),O=new rm(v),Z=new gf(I),le=new jp(I,Z),et=new om(I,Z,qt,le),$=new um(I,et,Z,qt),Ft=new hm(I,Dt,T),st=new em(Rt),Pt=new M0(v,M,O,Lt,Dt,le,st),ft=new G0(v,Rt),_t=new w0,Zt=new P0(Lt),Ut=new Kp(v,M,O,ut,$,p,l),yt=new D0(v,$,Dt),D=new W0(I,qt,Dt,ut),Mt=new Qp(I,Lt,qt),Yt=new lm(I,Lt,qt),qt.programs=Pt.programs,v.capabilities=Dt,v.extensions=Lt,v.properties=Rt,v.renderLists=_t,v.shadowMap=yt,v.state=ut,v.info=qt}ct();let X=new ko(v,I);this.xr=X,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let w=Lt.get("WEBGL_lose_context");w&&w.loseContext()},this.forceContextRestore=function(){let w=Lt.get("WEBGL_lose_context");w&&w.restoreContext()},this.getPixelRatio=function(){return H},this.setPixelRatio=function(w){w!==void 0&&(H=w,this.setSize(k,tt,!1))},this.getSize=function(w){return w.set(k,tt)},this.setSize=function(w,U,B=!0){if(X.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}k=w,tt=U,e.width=Math.floor(w*H),e.height=Math.floor(U*H),B===!0&&(e.style.width=w+"px",e.style.height=U+"px"),this.setViewport(0,0,w,U)},this.getDrawingBufferSize=function(w){return w.set(k*H,tt*H).floor()},this.setDrawingBufferSize=function(w,U,B){k=w,tt=U,H=B,e.width=Math.floor(w*B),e.height=Math.floor(U*B),this.setViewport(0,0,w,U)},this.getCurrentViewport=function(w){return w.copy(P)},this.getViewport=function(w){return w.copy(ht)},this.setViewport=function(w,U,B,V){w.isVector4?ht.set(w.x,w.y,w.z,w.w):ht.set(w,U,B,V),ut.viewport(P.copy(ht).multiplyScalar(H).round())},this.getScissor=function(w){return w.copy(Ct)},this.setScissor=function(w,U,B,V){w.isVector4?Ct.set(w.x,w.y,w.z,w.w):Ct.set(w,U,B,V),ut.scissor(z.copy(Ct).multiplyScalar(H).round())},this.getScissorTest=function(){return Wt},this.setScissorTest=function(w){ut.setScissorTest(Wt=w)},this.setOpaqueSort=function(w){rt=w},this.setTransparentSort=function(w){Y=w},this.getClearColor=function(w){return w.copy(Ut.getClearColor())},this.setClearColor=function(){Ut.setClearColor.apply(Ut,arguments)},this.getClearAlpha=function(){return Ut.getClearAlpha()},this.setClearAlpha=function(){Ut.setClearAlpha.apply(Ut,arguments)},this.clear=function(w=!0,U=!0,B=!0){let V=0;if(w){let N=!1;if(R!==null){let at=R.texture.format;N=at===sl||at===il||at===nl}if(N){let at=R.texture.type,pt=at===An||at===Rn||at===vs||at===Gi||at===tl||at===el,St=Ut.getClearColor(),wt=Ut.getClearAlpha(),zt=St.r,kt=St.g,Et=St.b;pt?(g[0]=zt,g[1]=kt,g[2]=Et,g[3]=wt,I.clearBufferuiv(I.COLOR,0,g)):(x[0]=zt,x[1]=kt,x[2]=Et,x[3]=wt,I.clearBufferiv(I.COLOR,0,x))}else V|=I.COLOR_BUFFER_BIT}U&&(V|=I.DEPTH_BUFFER_BIT),B&&(V|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(V)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",K,!1),e.removeEventListener("webglcontextrestored",gt,!1),e.removeEventListener("webglcontextcreationerror",dt,!1),_t.dispose(),Zt.dispose(),Rt.dispose(),M.dispose(),O.dispose(),$.dispose(),le.dispose(),D.dispose(),Pt.dispose(),X.dispose(),X.removeEventListener("sessionstart",Cl),X.removeEventListener("sessionend",Pl),ei.stop()};function K(w){w.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),C=!0}function gt(){console.log("THREE.WebGLRenderer: Context Restored."),C=!1;let w=qt.autoReset,U=yt.enabled,B=yt.autoUpdate,V=yt.needsUpdate,N=yt.type;ct(),qt.autoReset=w,yt.enabled=U,yt.autoUpdate=B,yt.needsUpdate=V,yt.type=N}function dt(w){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",w.statusMessage)}function Bt(w){let U=w.target;U.removeEventListener("dispose",Bt),me(U)}function me(w){Te(w),Rt.remove(w)}function Te(w){let U=Rt.get(w).programs;U!==void 0&&(U.forEach(function(B){Pt.releaseProgram(B)}),w.isShaderMaterial&&Pt.releaseShaderCache(w))}this.renderBufferDirect=function(w,U,B,V,N,at){U===null&&(U=$t);let pt=N.isMesh&&N.matrixWorld.determinant()<0,St=eu(w,U,B,V,N);ut.setMaterial(V,pt);let wt=B.index,zt=1;if(V.wireframe===!0){if(wt=et.getWireframeAttribute(B),wt===void 0)return;zt=2}let kt=B.drawRange,Et=B.attributes.position,jt=kt.start*zt,ce=(kt.start+kt.count)*zt;at!==null&&(jt=Math.max(jt,at.start*zt),ce=Math.min(ce,(at.start+at.count)*zt)),wt!==null?(jt=Math.max(jt,0),ce=Math.min(ce,wt.count)):Et!=null&&(jt=Math.max(jt,0),ce=Math.min(ce,Et.count));let he=ce-jt;if(he<0||he===1/0)return;le.setup(N,V,St,B,wt);let Ne,Qt=Mt;if(wt!==null&&(Ne=Z.get(wt),Qt=Yt,Qt.setIndex(Ne)),N.isMesh)V.wireframe===!0?(ut.setLineWidth(V.wireframeLinewidth*ie()),Qt.setMode(I.LINES)):Qt.setMode(I.TRIANGLES);else if(N.isLine){let It=V.linewidth;It===void 0&&(It=1),ut.setLineWidth(It*ie()),N.isLineSegments?Qt.setMode(I.LINES):N.isLineLoop?Qt.setMode(I.LINE_LOOP):Qt.setMode(I.LINE_STRIP)}else N.isPoints?Qt.setMode(I.POINTS):N.isSprite&&Qt.setMode(I.TRIANGLES);if(N.isBatchedMesh)if(N._multiDrawInstances!==null)Qt.renderMultiDrawInstances(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount,N._multiDrawInstances);else if(Lt.get("WEBGL_multi_draw"))Qt.renderMultiDraw(N._multiDrawStarts,N._multiDrawCounts,N._multiDrawCount);else{let It=N._multiDrawStarts,gn=N._multiDrawCounts,te=N._multiDrawCount,Qe=wt?Z.get(wt).bytesPerElement:1,yi=Rt.get(V).currentProgram.getUniforms();for(let ke=0;ke<te;ke++)yi.setValue(I,"_gl_DrawID",ke),Qt.render(It[ke]/Qe,gn[ke])}else if(N.isInstancedMesh)Qt.renderInstances(jt,he,N.count);else if(B.isInstancedBufferGeometry){let It=B._maxInstanceCount!==void 0?B._maxInstanceCount:1/0,gn=Math.min(B.instanceCount,It);Qt.renderInstances(jt,he,gn)}else Qt.render(jt,he)};function ee(w,U,B){w.transparent===!0&&w.side===ye&&w.forceSinglePass===!1?(w.side=Ce,w.needsUpdate=!0,Bs(w,U,B),w.side=$n,w.needsUpdate=!0,Bs(w,U,B),w.side=ye):Bs(w,U,B)}this.compile=function(w,U,B=null){B===null&&(B=w),d=Zt.get(B),d.init(U),_.push(d),B.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),w!==B&&w.traverseVisible(function(N){N.isLight&&N.layers.test(U.layers)&&(d.pushLight(N),N.castShadow&&d.pushShadow(N))}),d.setupLights();let V=new Set;return w.traverse(function(N){if(!(N.isMesh||N.isPoints||N.isLine||N.isSprite))return;let at=N.material;if(at)if(Array.isArray(at))for(let pt=0;pt<at.length;pt++){let St=at[pt];ee(St,B,N),V.add(St)}else ee(at,B,N),V.add(at)}),_.pop(),d=null,V},this.compileAsync=function(w,U,B=null){let V=this.compile(w,U,B);return new Promise(N=>{function at(){if(V.forEach(function(pt){Rt.get(pt).currentProgram.isReady()&&V.delete(pt)}),V.size===0){N(w);return}setTimeout(at,10)}Lt.get("KHR_parallel_shader_compile")!==null?at():setTimeout(at,10)})};let je=null;function mn(w){je&&je(w)}function Cl(){ei.stop()}function Pl(){ei.start()}let ei=new Qc;ei.setAnimationLoop(mn),typeof self<"u"&&ei.setContext(self),this.setAnimationLoop=function(w){je=w,X.setAnimationLoop(w),w===null?ei.stop():ei.start()},X.addEventListener("sessionstart",Cl),X.addEventListener("sessionend",Pl),this.render=function(w,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(C===!0)return;if(w.matrixWorldAutoUpdate===!0&&w.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),X.enabled===!0&&X.isPresenting===!0&&(X.cameraAutoUpdate===!0&&X.updateCamera(U),U=X.getCamera()),w.isScene===!0&&w.onBeforeRender(v,w,U,R),d=Zt.get(w,_.length),d.init(U),_.push(d),xt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),q.setFromProjectionMatrix(xt),ot=this.localClippingEnabled,j=st.init(this.clippingPlanes,ot),m=_t.get(w,y.length),m.init(),y.push(m),X.enabled===!0&&X.isPresenting===!0){let at=v.xr.getDepthSensingMesh();at!==null&&ra(at,U,-1/0,v.sortObjects)}ra(w,U,0,v.sortObjects),m.finish(),v.sortObjects===!0&&m.sort(rt,Y),At=X.enabled===!1||X.isPresenting===!1||X.hasDepthSensing()===!1,At&&Ut.addToRenderList(m,w),this.info.render.frame++,j===!0&&st.beginShadows();let B=d.state.shadowsArray;yt.render(B,w,U),j===!0&&st.endShadows(),this.info.autoReset===!0&&this.info.reset();let V=m.opaque,N=m.transmissive;if(d.setupLights(),U.isArrayCamera){let at=U.cameras;if(N.length>0)for(let pt=0,St=at.length;pt<St;pt++){let wt=at[pt];Ll(V,N,w,wt)}At&&Ut.render(w);for(let pt=0,St=at.length;pt<St;pt++){let wt=at[pt];Il(m,w,wt,wt.viewport)}}else N.length>0&&Ll(V,N,w,U),At&&Ut.render(w),Il(m,w,U);R!==null&&(T.updateMultisampleRenderTarget(R),T.updateRenderTargetMipmap(R)),w.isScene===!0&&w.onAfterRender(v,w,U),le.resetDefaultState(),S=-1,b=null,_.pop(),_.length>0?(d=_[_.length-1],j===!0&&st.setGlobalState(v.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function ra(w,U,B,V){if(w.visible===!1)return;if(w.layers.test(U.layers)){if(w.isGroup)B=w.renderOrder;else if(w.isLOD)w.autoUpdate===!0&&w.update(U);else if(w.isLight)d.pushLight(w),w.castShadow&&d.pushShadow(w);else if(w.isSprite){if(!w.frustumCulled||q.intersectsSprite(w)){V&&Tt.setFromMatrixPosition(w.matrixWorld).applyMatrix4(xt);let pt=$.update(w),St=w.material;St.visible&&m.push(w,pt,St,B,Tt.z,null)}}else if((w.isMesh||w.isLine||w.isPoints)&&(!w.frustumCulled||q.intersectsObject(w))){let pt=$.update(w),St=w.material;if(V&&(w.boundingSphere!==void 0?(w.boundingSphere===null&&w.computeBoundingSphere(),Tt.copy(w.boundingSphere.center)):(pt.boundingSphere===null&&pt.computeBoundingSphere(),Tt.copy(pt.boundingSphere.center)),Tt.applyMatrix4(w.matrixWorld).applyMatrix4(xt)),Array.isArray(St)){let wt=pt.groups;for(let zt=0,kt=wt.length;zt<kt;zt++){let Et=wt[zt],jt=St[Et.materialIndex];jt&&jt.visible&&m.push(w,pt,jt,B,Tt.z,Et)}}else St.visible&&m.push(w,pt,St,B,Tt.z,null)}}let at=w.children;for(let pt=0,St=at.length;pt<St;pt++)ra(at[pt],U,B,V)}function Il(w,U,B,V){let N=w.opaque,at=w.transmissive,pt=w.transparent;d.setupLightsView(B),j===!0&&st.setGlobalState(v.clippingPlanes,B),V&&ut.viewport(P.copy(V)),N.length>0&&zs(N,U,B),at.length>0&&zs(at,U,B),pt.length>0&&zs(pt,U,B),ut.buffers.depth.setTest(!0),ut.buffers.depth.setMask(!0),ut.buffers.color.setMask(!0),ut.setPolygonOffset(!1)}function Ll(w,U,B,V){if((B.isScene===!0?B.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[V.id]===void 0&&(d.state.transmissionRenderTarget[V.id]=new Xe(1,1,{generateMipmaps:!0,type:Lt.has("EXT_color_buffer_half_float")||Lt.has("EXT_color_buffer_float")?Ss:An,minFilter:di,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:Jt.workingColorSpace}));let at=d.state.transmissionRenderTarget[V.id],pt=V.viewport||P;at.setSize(pt.z,pt.w);let St=v.getRenderTarget();v.setRenderTarget(at),v.getClearColor(G),J=v.getClearAlpha(),J<1&&v.setClearColor(16777215,.5),v.clear(),At&&Ut.render(B);let wt=v.toneMapping;v.toneMapping=Yn;let zt=V.viewport;if(V.viewport!==void 0&&(V.viewport=void 0),d.setupLightsView(V),j===!0&&st.setGlobalState(v.clippingPlanes,V),zs(w,B,V),T.updateMultisampleRenderTarget(at),T.updateRenderTargetMipmap(at),Lt.has("WEBGL_multisampled_render_to_texture")===!1){let kt=!1;for(let Et=0,jt=U.length;Et<jt;Et++){let ce=U[Et],he=ce.object,Ne=ce.geometry,Qt=ce.material,It=ce.group;if(Qt.side===ye&&he.layers.test(V.layers)){let gn=Qt.side;Qt.side=Ce,Qt.needsUpdate=!0,Dl(he,B,V,Ne,Qt,It),Qt.side=gn,Qt.needsUpdate=!0,kt=!0}}kt===!0&&(T.updateMultisampleRenderTarget(at),T.updateRenderTargetMipmap(at))}v.setRenderTarget(St),v.setClearColor(G,J),zt!==void 0&&(V.viewport=zt),v.toneMapping=wt}function zs(w,U,B){let V=U.isScene===!0?U.overrideMaterial:null;for(let N=0,at=w.length;N<at;N++){let pt=w[N],St=pt.object,wt=pt.geometry,zt=V===null?pt.material:V,kt=pt.group;St.layers.test(B.layers)&&Dl(St,U,B,wt,zt,kt)}}function Dl(w,U,B,V,N,at){w.onBeforeRender(v,U,B,V,N,at),w.modelViewMatrix.multiplyMatrices(B.matrixWorldInverse,w.matrixWorld),w.normalMatrix.getNormalMatrix(w.modelViewMatrix),N.onBeforeRender(v,U,B,V,w,at),N.transparent===!0&&N.side===ye&&N.forceSinglePass===!1?(N.side=Ce,N.needsUpdate=!0,v.renderBufferDirect(B,U,V,N,w,at),N.side=$n,N.needsUpdate=!0,v.renderBufferDirect(B,U,V,N,w,at),N.side=ye):v.renderBufferDirect(B,U,V,N,w,at),w.onAfterRender(v,U,B,V,N,at)}function Bs(w,U,B){U.isScene!==!0&&(U=$t);let V=Rt.get(w),N=d.state.lights,at=d.state.shadowsArray,pt=N.state.version,St=Pt.getParameters(w,N.state,at,U,B),wt=Pt.getProgramCacheKey(St),zt=V.programs;V.environment=w.isMeshStandardMaterial?U.environment:null,V.fog=U.fog,V.envMap=(w.isMeshStandardMaterial?O:M).get(w.envMap||V.environment),V.envMapRotation=V.environment!==null&&w.envMap===null?U.environmentRotation:w.envMapRotation,zt===void 0&&(w.addEventListener("dispose",Bt),zt=new Map,V.programs=zt);let kt=zt.get(wt);if(kt!==void 0){if(V.currentProgram===kt&&V.lightsStateVersion===pt)return Nl(w,St),kt}else St.uniforms=Pt.getUniforms(w),w.onBeforeCompile(St,v),kt=Pt.acquireProgram(St,wt),zt.set(wt,kt),V.uniforms=St.uniforms;let Et=V.uniforms;return(!w.isShaderMaterial&&!w.isRawShaderMaterial||w.clipping===!0)&&(Et.clippingPlanes=st.uniform),Nl(w,St),V.needsLights=iu(w),V.lightsStateVersion=pt,V.needsLights&&(Et.ambientLightColor.value=N.state.ambient,Et.lightProbe.value=N.state.probe,Et.directionalLights.value=N.state.directional,Et.directionalLightShadows.value=N.state.directionalShadow,Et.spotLights.value=N.state.spot,Et.spotLightShadows.value=N.state.spotShadow,Et.rectAreaLights.value=N.state.rectArea,Et.ltc_1.value=N.state.rectAreaLTC1,Et.ltc_2.value=N.state.rectAreaLTC2,Et.pointLights.value=N.state.point,Et.pointLightShadows.value=N.state.pointShadow,Et.hemisphereLights.value=N.state.hemi,Et.directionalShadowMap.value=N.state.directionalShadowMap,Et.directionalShadowMatrix.value=N.state.directionalShadowMatrix,Et.spotShadowMap.value=N.state.spotShadowMap,Et.spotLightMatrix.value=N.state.spotLightMatrix,Et.spotLightMap.value=N.state.spotLightMap,Et.pointShadowMap.value=N.state.pointShadowMap,Et.pointShadowMatrix.value=N.state.pointShadowMatrix),V.currentProgram=kt,V.uniformsList=null,kt}function Ul(w){if(w.uniformsList===null){let U=w.currentProgram.getUniforms();w.uniformsList=Bi.seqWithValue(U.seq,w.uniforms)}return w.uniformsList}function Nl(w,U){let B=Rt.get(w);B.outputColorSpace=U.outputColorSpace,B.batching=U.batching,B.batchingColor=U.batchingColor,B.instancing=U.instancing,B.instancingColor=U.instancingColor,B.instancingMorph=U.instancingMorph,B.skinning=U.skinning,B.morphTargets=U.morphTargets,B.morphNormals=U.morphNormals,B.morphColors=U.morphColors,B.morphTargetsCount=U.morphTargetsCount,B.numClippingPlanes=U.numClippingPlanes,B.numIntersection=U.numClipIntersection,B.vertexAlphas=U.vertexAlphas,B.vertexTangents=U.vertexTangents,B.toneMapping=U.toneMapping}function eu(w,U,B,V,N){U.isScene!==!0&&(U=$t),T.resetTextureUnits();let at=U.fog,pt=V.isMeshStandardMaterial?U.environment:null,St=R===null?v.outputColorSpace:R.isXRRenderTarget===!0?R.texture.colorSpace:Kn,wt=(V.isMeshStandardMaterial?O:M).get(V.envMap||pt),zt=V.vertexColors===!0&&!!B.attributes.color&&B.attributes.color.itemSize===4,kt=!!B.attributes.tangent&&(!!V.normalMap||V.anisotropy>0),Et=!!B.morphAttributes.position,jt=!!B.morphAttributes.normal,ce=!!B.morphAttributes.color,he=Yn;V.toneMapped&&(R===null||R.isXRRenderTarget===!0)&&(he=v.toneMapping);let Ne=B.morphAttributes.position||B.morphAttributes.normal||B.morphAttributes.color,Qt=Ne!==void 0?Ne.length:0,It=Rt.get(V),gn=d.state.lights;if(j===!0&&(ot===!0||w!==b)){let qe=w===b&&V.id===S;st.setState(V,w,qe)}let te=!1;V.version===It.__version?(It.needsLights&&It.lightsStateVersion!==gn.state.version||It.outputColorSpace!==St||N.isBatchedMesh&&It.batching===!1||!N.isBatchedMesh&&It.batching===!0||N.isBatchedMesh&&It.batchingColor===!0&&N.colorTexture===null||N.isBatchedMesh&&It.batchingColor===!1&&N.colorTexture!==null||N.isInstancedMesh&&It.instancing===!1||!N.isInstancedMesh&&It.instancing===!0||N.isSkinnedMesh&&It.skinning===!1||!N.isSkinnedMesh&&It.skinning===!0||N.isInstancedMesh&&It.instancingColor===!0&&N.instanceColor===null||N.isInstancedMesh&&It.instancingColor===!1&&N.instanceColor!==null||N.isInstancedMesh&&It.instancingMorph===!0&&N.morphTexture===null||N.isInstancedMesh&&It.instancingMorph===!1&&N.morphTexture!==null||It.envMap!==wt||V.fog===!0&&It.fog!==at||It.numClippingPlanes!==void 0&&(It.numClippingPlanes!==st.numPlanes||It.numIntersection!==st.numIntersection)||It.vertexAlphas!==zt||It.vertexTangents!==kt||It.morphTargets!==Et||It.morphNormals!==jt||It.morphColors!==ce||It.toneMapping!==he||It.morphTargetsCount!==Qt)&&(te=!0):(te=!0,It.__version=V.version);let Qe=It.currentProgram;te===!0&&(Qe=Bs(V,U,N));let yi=!1,ke=!1,as=!1,ue=Qe.getUniforms(),cn=It.uniforms;if(ut.useProgram(Qe.program)&&(yi=!0,ke=!0,as=!0),V.id!==S&&(S=V.id,ke=!0),yi||b!==w){ut.buffers.depth.getReversed()?(it.copy(w.projectionMatrix),Zu(it),Ju(it),ue.setValue(I,"projectionMatrix",it)):ue.setValue(I,"projectionMatrix",w.projectionMatrix),ue.setValue(I,"viewMatrix",w.matrixWorldInverse);let Fn=ue.map.cameraPosition;Fn!==void 0&&Fn.setValue(I,mt.setFromMatrixPosition(w.matrixWorld)),Dt.logarithmicDepthBuffer&&ue.setValue(I,"logDepthBufFC",2/(Math.log(w.far+1)/Math.LN2)),(V.isMeshPhongMaterial||V.isMeshToonMaterial||V.isMeshLambertMaterial||V.isMeshBasicMaterial||V.isMeshStandardMaterial||V.isShaderMaterial)&&ue.setValue(I,"isOrthographic",w.isOrthographicCamera===!0),b!==w&&(b=w,ke=!0,as=!0)}if(N.isSkinnedMesh){ue.setOptional(I,N,"bindMatrix"),ue.setOptional(I,N,"bindMatrixInverse");let qe=N.skeleton;qe&&(qe.boneTexture===null&&qe.computeBoneTexture(),ue.setValue(I,"boneTexture",qe.boneTexture,T))}N.isBatchedMesh&&(ue.setOptional(I,N,"batchingTexture"),ue.setValue(I,"batchingTexture",N._matricesTexture,T),ue.setOptional(I,N,"batchingIdTexture"),ue.setValue(I,"batchingIdTexture",N._indirectTexture,T),ue.setOptional(I,N,"batchingColorTexture"),N._colorsTexture!==null&&ue.setValue(I,"batchingColorTexture",N._colorsTexture,T));let os=B.morphAttributes;if((os.position!==void 0||os.normal!==void 0||os.color!==void 0)&&Ft.update(N,B,Qe),(ke||It.receiveShadow!==N.receiveShadow)&&(It.receiveShadow=N.receiveShadow,ue.setValue(I,"receiveShadow",N.receiveShadow)),V.isMeshGouraudMaterial&&V.envMap!==null&&(cn.envMap.value=wt,cn.flipEnvMap.value=wt.isCubeTexture&&wt.isRenderTargetTexture===!1?-1:1),V.isMeshStandardMaterial&&V.envMap===null&&U.environment!==null&&(cn.envMapIntensity.value=U.environmentIntensity),ke&&(ue.setValue(I,"toneMappingExposure",v.toneMappingExposure),It.needsLights&&nu(cn,as),at&&V.fog===!0&&ft.refreshFogUniforms(cn,at),ft.refreshMaterialUniforms(cn,V,H,tt,d.state.transmissionRenderTarget[w.id]),Bi.upload(I,Ul(It),cn,T)),V.isShaderMaterial&&V.uniformsNeedUpdate===!0&&(Bi.upload(I,Ul(It),cn,T),V.uniformsNeedUpdate=!1),V.isSpriteMaterial&&ue.setValue(I,"center",N.center),ue.setValue(I,"modelViewMatrix",N.modelViewMatrix),ue.setValue(I,"normalMatrix",N.normalMatrix),ue.setValue(I,"modelMatrix",N.matrixWorld),V.isShaderMaterial||V.isRawShaderMaterial){let qe=V.uniformsGroups;for(let Fn=0,On=qe.length;Fn<On;Fn++){let Fl=qe[Fn];D.update(Fl,Qe),D.bind(Fl,Qe)}}return Qe}function nu(w,U){w.ambientLightColor.needsUpdate=U,w.lightProbe.needsUpdate=U,w.directionalLights.needsUpdate=U,w.directionalLightShadows.needsUpdate=U,w.pointLights.needsUpdate=U,w.pointLightShadows.needsUpdate=U,w.spotLights.needsUpdate=U,w.spotLightShadows.needsUpdate=U,w.rectAreaLights.needsUpdate=U,w.hemisphereLights.needsUpdate=U}function iu(w){return w.isMeshLambertMaterial||w.isMeshToonMaterial||w.isMeshPhongMaterial||w.isMeshStandardMaterial||w.isShadowMaterial||w.isShaderMaterial&&w.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return R},this.setRenderTargetTextures=function(w,U,B){Rt.get(w.texture).__webglTexture=U,Rt.get(w.depthTexture).__webglTexture=B;let V=Rt.get(w);V.__hasExternalTextures=!0,V.__autoAllocateDepthBuffer=B===void 0,V.__autoAllocateDepthBuffer||Lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),V.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(w,U){let B=Rt.get(w);B.__webglFramebuffer=U,B.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(w,U=0,B=0){R=w,E=U,A=B;let V=!0,N=null,at=!1,pt=!1;if(w){let wt=Rt.get(w);if(wt.__useDefaultFramebuffer!==void 0)ut.bindFramebuffer(I.FRAMEBUFFER,null),V=!1;else if(wt.__webglFramebuffer===void 0)T.setupRenderTarget(w);else if(wt.__hasExternalTextures)T.rebindTextures(w,Rt.get(w.texture).__webglTexture,Rt.get(w.depthTexture).__webglTexture);else if(w.depthBuffer){let Et=w.depthTexture;if(wt.__boundDepthTexture!==Et){if(Et!==null&&Rt.has(Et)&&(w.width!==Et.image.width||w.height!==Et.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(w)}}let zt=w.texture;(zt.isData3DTexture||zt.isDataArrayTexture||zt.isCompressedArrayTexture)&&(pt=!0);let kt=Rt.get(w).__webglFramebuffer;w.isWebGLCubeRenderTarget?(Array.isArray(kt[U])?N=kt[U][B]:N=kt[U],at=!0):w.samples>0&&T.useMultisampledRTT(w)===!1?N=Rt.get(w).__webglMultisampledFramebuffer:Array.isArray(kt)?N=kt[B]:N=kt,P.copy(w.viewport),z.copy(w.scissor),F=w.scissorTest}else P.copy(ht).multiplyScalar(H).floor(),z.copy(Ct).multiplyScalar(H).floor(),F=Wt;if(ut.bindFramebuffer(I.FRAMEBUFFER,N)&&V&&ut.drawBuffers(w,N),ut.viewport(P),ut.scissor(z),ut.setScissorTest(F),at){let wt=Rt.get(w.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,wt.__webglTexture,B)}else if(pt){let wt=Rt.get(w.texture),zt=U||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,wt.__webglTexture,B||0,zt)}S=-1},this.readRenderTargetPixels=function(w,U,B,V,N,at,pt){if(!(w&&w.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let St=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pt!==void 0&&(St=St[pt]),St){ut.bindFramebuffer(I.FRAMEBUFFER,St);try{let wt=w.texture,zt=wt.format,kt=wt.type;if(!Dt.textureFormatReadable(zt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!Dt.textureTypeReadable(kt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=w.width-V&&B>=0&&B<=w.height-N&&I.readPixels(U,B,V,N,Vt.convert(zt),Vt.convert(kt),at)}finally{let wt=R!==null?Rt.get(R).__webglFramebuffer:null;ut.bindFramebuffer(I.FRAMEBUFFER,wt)}}},this.readRenderTargetPixelsAsync=async function(w,U,B,V,N,at,pt){if(!(w&&w.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let St=Rt.get(w).__webglFramebuffer;if(w.isWebGLCubeRenderTarget&&pt!==void 0&&(St=St[pt]),St){let wt=w.texture,zt=wt.format,kt=wt.type;if(!Dt.textureFormatReadable(zt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!Dt.textureTypeReadable(kt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=w.width-V&&B>=0&&B<=w.height-N){ut.bindFramebuffer(I.FRAMEBUFFER,St);let Et=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Et),I.bufferData(I.PIXEL_PACK_BUFFER,at.byteLength,I.STREAM_READ),I.readPixels(U,B,V,N,Vt.convert(zt),Vt.convert(kt),0);let jt=R!==null?Rt.get(R).__webglFramebuffer:null;ut.bindFramebuffer(I.FRAMEBUFFER,jt);let ce=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await $u(I,ce,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Et),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,at),I.deleteBuffer(Et),I.deleteSync(ce),at}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(w,U=null,B=0){w.isTexture!==!0&&(ds("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,w=arguments[1]);let V=Math.pow(2,-B),N=Math.floor(w.image.width*V),at=Math.floor(w.image.height*V),pt=U!==null?U.x:0,St=U!==null?U.y:0;T.setTexture2D(w,0),I.copyTexSubImage2D(I.TEXTURE_2D,B,0,0,pt,St,N,at),ut.unbindTexture()},this.copyTextureToTexture=function(w,U,B=null,V=null,N=0){w.isTexture!==!0&&(ds("WebGLRenderer: copyTextureToTexture function signature has changed."),V=arguments[0]||null,w=arguments[1],U=arguments[2],N=arguments[3]||0,B=null);let at,pt,St,wt,zt,kt,Et,jt,ce,he=w.isCompressedTexture?w.mipmaps[N]:w.image;B!==null?(at=B.max.x-B.min.x,pt=B.max.y-B.min.y,St=B.isBox3?B.max.z-B.min.z:1,wt=B.min.x,zt=B.min.y,kt=B.isBox3?B.min.z:0):(at=he.width,pt=he.height,St=he.depth||1,wt=0,zt=0,kt=0),V!==null?(Et=V.x,jt=V.y,ce=V.z):(Et=0,jt=0,ce=0);let Ne=Vt.convert(U.format),Qt=Vt.convert(U.type),It;U.isData3DTexture?(T.setTexture3D(U,0),It=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(T.setTexture2DArray(U,0),It=I.TEXTURE_2D_ARRAY):(T.setTexture2D(U,0),It=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);let gn=I.getParameter(I.UNPACK_ROW_LENGTH),te=I.getParameter(I.UNPACK_IMAGE_HEIGHT),Qe=I.getParameter(I.UNPACK_SKIP_PIXELS),yi=I.getParameter(I.UNPACK_SKIP_ROWS),ke=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,he.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,he.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,wt),I.pixelStorei(I.UNPACK_SKIP_ROWS,zt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,kt);let as=w.isDataArrayTexture||w.isData3DTexture,ue=U.isDataArrayTexture||U.isData3DTexture;if(w.isRenderTargetTexture||w.isDepthTexture){let cn=Rt.get(w),os=Rt.get(U),qe=Rt.get(cn.__renderTarget),Fn=Rt.get(os.__renderTarget);ut.bindFramebuffer(I.READ_FRAMEBUFFER,qe.__webglFramebuffer),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,Fn.__webglFramebuffer);for(let On=0;On<St;On++)as&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Rt.get(w).__webglTexture,N,kt+On),w.isDepthTexture?(ue&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,Rt.get(U).__webglTexture,N,ce+On),I.blitFramebuffer(wt,zt,at,pt,Et,jt,at,pt,I.DEPTH_BUFFER_BIT,I.NEAREST)):ue?I.copyTexSubImage3D(It,N,Et,jt,ce+On,wt,zt,at,pt):I.copyTexSubImage2D(It,N,Et,jt,ce+On,wt,zt,at,pt);ut.bindFramebuffer(I.READ_FRAMEBUFFER,null),ut.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else ue?w.isDataTexture||w.isData3DTexture?I.texSubImage3D(It,N,Et,jt,ce,at,pt,St,Ne,Qt,he.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(It,N,Et,jt,ce,at,pt,St,Ne,he.data):I.texSubImage3D(It,N,Et,jt,ce,at,pt,St,Ne,Qt,he):w.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,N,Et,jt,at,pt,Ne,Qt,he.data):w.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,N,Et,jt,he.width,he.height,Ne,he.data):I.texSubImage2D(I.TEXTURE_2D,N,Et,jt,at,pt,Ne,Qt,he);I.pixelStorei(I.UNPACK_ROW_LENGTH,gn),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,te),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Qe),I.pixelStorei(I.UNPACK_SKIP_ROWS,yi),I.pixelStorei(I.UNPACK_SKIP_IMAGES,ke),N===0&&U.generateMipmaps&&I.generateMipmap(It),ut.unbindTexture()},this.copyTextureToTexture3D=function(w,U,B=null,V=null,N=0){return w.isTexture!==!0&&(ds("WebGLRenderer: copyTextureToTexture3D function signature has changed."),B=arguments[0]||null,V=arguments[1]||null,w=arguments[2],U=arguments[3],N=arguments[4]||0),ds('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(w,U,B,V,N)},this.initRenderTarget=function(w){Rt.get(w).__webglFramebuffer===void 0&&T.setupRenderTarget(w)},this.initTexture=function(w){w.isCubeTexture?T.setTextureCube(w,0):w.isData3DTexture?T.setTexture3D(w,0):w.isDataArrayTexture||w.isCompressedArrayTexture?T.setTexture2DArray(w,0):T.setTexture2D(w,0),ut.unbindTexture()},this.resetState=function(){E=0,A=0,R=null,ut.reset(),le.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return En}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=Jt._getDrawingBufferColorSpace(t),e.unpackColorSpace=Jt._getUnpackColorSpace()}};var Ms=class extends rn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Cn,this.environmentIntensity=1,this.environmentRotation=new Cn,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var Ar=class extends We{constructor(t=null,e=1,n=1,s,r,a,o,l,h=Ie,c=Ie,u,f){super(null,a,o,l,h,c,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var ze=class extends fe{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var Jn=class i extends Me{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let h=this;s=Math.floor(s),r=Math.floor(r);let c=[],u=[],f=[],p=[],g=0,x=[],m=n/2,d=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(c),this.setAttribute("position",new Xt(u,3)),this.setAttribute("normal",new Xt(f,3)),this.setAttribute("uv",new Xt(p,2));function y(){let v=new L,C=new L,E=0,A=(e-t)/n;for(let R=0;R<=r;R++){let S=[],b=R/r,P=b*(e-t)+t;for(let z=0;z<=s;z++){let F=z/s,G=F*l+o,J=Math.sin(G),k=Math.cos(G);C.x=P*J,C.y=-b*n+m,C.z=P*k,u.push(C.x,C.y,C.z),v.set(J,A,k).normalize(),f.push(v.x,v.y,v.z),p.push(F,1-b),S.push(g++)}x.push(S)}for(let R=0;R<s;R++)for(let S=0;S<r;S++){let b=x[S][R],P=x[S+1][R],z=x[S+1][R+1],F=x[S][R+1];(t>0||S!==0)&&(c.push(b,P,F),E+=3),(e>0||S!==r-1)&&(c.push(P,z,F),E+=3)}h.addGroup(d,E,0),d+=E}function _(v){let C=g,E=new Kt,A=new L,R=0,S=v===!0?t:e,b=v===!0?1:-1;for(let z=1;z<=s;z++)u.push(0,m*b,0),f.push(0,b,0),p.push(.5,.5),g++;let P=g;for(let z=0;z<=s;z++){let G=z/s*l+o,J=Math.cos(G),k=Math.sin(G);A.x=S*k,A.y=m*b,A.z=S*J,u.push(A.x,A.y,A.z),f.push(0,b,0),E.x=J*.5+.5,E.y=k*.5*b+.5,p.push(E.x,E.y),g++}for(let z=0;z<s;z++){let F=C+z,G=P+z;v===!0?c.push(G,G+1,F):c.push(G+1,G,F),R+=3}h.addGroup(d,R,v===!0?1:2),d+=R}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var Ho=class i extends Me{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),h(n),c(),this.setAttribute("position",new Xt(r,3)),this.setAttribute("normal",new Xt(r.slice(),3)),this.setAttribute("uv",new Xt(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new L,v=new L,C=new L;for(let E=0;E<e.length;E+=3)p(e[E+0],_),p(e[E+1],v),p(e[E+2],C),l(_,v,C,y)}function l(y,_,v,C){let E=C+1,A=[];for(let R=0;R<=E;R++){A[R]=[];let S=y.clone().lerp(v,R/E),b=_.clone().lerp(v,R/E),P=E-R;for(let z=0;z<=P;z++)z===0&&R===E?A[R][z]=S:A[R][z]=S.clone().lerp(b,z/P)}for(let R=0;R<E;R++)for(let S=0;S<2*(E-R)-1;S++){let b=Math.floor(S/2);S%2===0?(f(A[R][b+1]),f(A[R+1][b]),f(A[R][b])):(f(A[R][b+1]),f(A[R+1][b+1]),f(A[R+1][b]))}}function h(y){let _=new L;for(let v=0;v<r.length;v+=3)_.x=r[v+0],_.y=r[v+1],_.z=r[v+2],_.normalize().multiplyScalar(y),r[v+0]=_.x,r[v+1]=_.y,r[v+2]=_.z}function c(){let y=new L;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let v=m(y)/2/Math.PI+.5,C=d(y)/Math.PI+.5;a.push(v,1-C)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let _=a[y+0],v=a[y+2],C=a[y+4],E=Math.max(_,v,C),A=Math.min(_,v,C);E>.9&&A<.1&&(_<.2&&(a[y+0]+=1),v<.2&&(a[y+2]+=1),C<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,_){let v=y*3;_.x=t[v+0],_.y=t[v+1],_.z=t[v+2]}function g(){let y=new L,_=new L,v=new L,C=new L,E=new Kt,A=new Kt,R=new Kt;for(let S=0,b=0;S<r.length;S+=9,b+=6){y.set(r[S+0],r[S+1],r[S+2]),_.set(r[S+3],r[S+4],r[S+5]),v.set(r[S+6],r[S+7],r[S+8]),E.set(a[b+0],a[b+1]),A.set(a[b+2],a[b+3]),R.set(a[b+4],a[b+5]),C.copy(y).add(_).add(v).divideScalar(3);let P=m(C);x(E,b+0,y,P),x(A,b+2,_,P),x(R,b+4,v,P)}}function x(y,_,v,C){C<0&&y.x===1&&(a[_]=y.x-1),v.x===0&&v.z===0&&(a[_]=C/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Rr=class i extends Ho{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var bs=class i extends Me{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),h=0,c=[],u=new L,f=new L,p=[],g=[],x=[],m=[];for(let d=0;d<=n;d++){let y=[],_=d/n,v=0;d===0&&a===0?v=.5/e:d===n&&l===Math.PI&&(v=-.5/e);for(let C=0;C<=e;C++){let E=C/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),x.push(f.x,f.y,f.z),m.push(E+v,1-_),y.push(h++)}c.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let _=c[d][y+1],v=c[d][y],C=c[d+1][y],E=c[d+1][y+1];(d!==0||a>0)&&p.push(_,v,E),(d!==n-1||l<Math.PI)&&p.push(v,C,E)}this.setIndex(p),this.setAttribute("position",new Xt(g,3)),this.setAttribute("normal",new Xt(x,3)),this.setAttribute("uv",new Xt(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function or(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function X0(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var $i=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},Vo=class extends $i{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:kl,endingEnd:kl}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case Hl:r=t,o=2*e-n;break;case Vl:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case Hl:a=t,l=2*n-e;break;case Vl:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let h=(n-e)*.5,c=this.valueSize;this._weightPrev=h/(e-o),this._weightNext=h/(l-n),this._offsetPrev=r*c,this._offsetNext=a*c}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),x=g*g,m=x*g,d=-f*m+2*f*x-f*g,y=(1+f)*m+(-1.5-2*f)*x+(-.5+f)*g+1,_=(-1-p)*m+(1.5+p)*x+.5*g,v=p*m-p*x;for(let C=0;C!==o;++C)r[C]=d*a[c+C]+y*a[h+C]+_*a[l+C]+v*a[u+C];return r}},Go=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,h=l-o,c=(n-e)/(s-e),u=1-c;for(let f=0;f!==o;++f)r[f]=a[h+f]*u+a[l+f]*c;return r}},Wo=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},an=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=or(e,this.TimeBufferType),this.values=or(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:or(t.times,Array),values:or(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new Wo(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new Go(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new Vo(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case dr:e=this.InterpolantFactoryMethodDiscrete;break;case bo:e=this.InterpolantFactoryMethodLinear;break;case oa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return dr;case this.InterpolantFactoryMethodLinear:return bo;case this.InterpolantFactoryMethodSmooth:return oa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&X0(s))for(let o=0,l=s.length;o!==l;++o){let h=s[o];if(isNaN(h)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,h),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===oa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,h=t[o],c=t[o+1];if(h!==c&&(o!==1||h!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let x=e[u+g];if(x!==e[f+g]||x!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,h=0;h!==n;++h)e[l+h]=e[o+h];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};an.prototype.TimeBufferType=Float32Array;an.prototype.ValueBufferType=Float32Array;an.prototype.DefaultInterpolation=bo;var gi=class extends an{constructor(t,e,n){super(t,e,n)}};gi.prototype.ValueTypeName="bool";gi.prototype.ValueBufferType=Array;gi.prototype.DefaultInterpolation=dr;gi.prototype.InterpolantFactoryMethodLinear=void 0;gi.prototype.InterpolantFactoryMethodSmooth=void 0;var Xo=class extends an{};Xo.prototype.ValueTypeName="color";var qo=class extends an{};qo.prototype.ValueTypeName="number";var Yo=class extends $i{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),h=t*o;for(let c=h+o;h!==c;h+=4)un.slerpFlat(r,0,a,h-o,a,h,l);return r}},Cr=class extends an{InterpolantFactoryMethodLinear(t){return new Yo(this.times,this.values,this.getValueSize(),t)}};Cr.prototype.ValueTypeName="quaternion";Cr.prototype.InterpolantFactoryMethodSmooth=void 0;var vi=class extends an{constructor(t,e,n){super(t,e,n)}};vi.prototype.ValueTypeName="string";vi.prototype.ValueBufferType=Array;vi.prototype.DefaultInterpolation=dr;vi.prototype.InterpolantFactoryMethodLinear=void 0;vi.prototype.InterpolantFactoryMethodSmooth=void 0;var $o=class extends an{};$o.prototype.ValueTypeName="vector";var Zo=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,h=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(c){o++,r===!1&&s.onStart!==void 0&&s.onStart(c,a,o),r=!0},this.itemEnd=function(c){a++,s.onProgress!==void 0&&s.onProgress(c,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(c){s.onError!==void 0&&s.onError(c)},this.resolveURL=function(c){return l?l(c):c},this.setURLModifier=function(c){return l=c,this},this.addHandler=function(c,u){return h.push(c,u),this},this.removeHandler=function(c){let u=h.indexOf(c);return u!==-1&&h.splice(u,2),this},this.getHandler=function(c){for(let u=0,f=h.length;u<f;u+=2){let p=h[u],g=h[u+1];if(p.global&&(p.lastIndex=0),p.test(c))return g}return null}}},q0=new Zo,Jo=class{constructor(t){this.manager=t!==void 0?t:q0,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};Jo.DEFAULT_MATERIAL_NAME="__DEFAULT";var Ze=class extends Me{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var al="\\[\\]\\.:\\/",Y0=new RegExp("["+al+"]","g"),ol="[^"+al+"]",$0="[^"+al.replace("\\.","")+"]",Z0=/((?:WC+[\/:])*)/.source.replace("WC",ol),J0=/(WCOD+)?/.source.replace("WCOD",$0),K0=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",ol),j0=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",ol),Q0=new RegExp("^"+Z0+J0+K0+j0+"$"),tg=["material","materials","bones","map"],Ko=class{constructor(t,e,n){let s=n||de.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},de=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Y0,"")}static parseTrackName(t){let e=Q0.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);tg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let h=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let c=0;c<t.length;c++)if(t[c].name===h){h=c;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(h!==void 0){if(t[h]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[h]}}let a=t[s];if(a===void 0){let h=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+h+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};de.Composite=Ko;de.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};de.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};de.prototype.GetterByBindingType=[de.prototype._getValue_direct,de.prototype._getValue_array,de.prototype._getValue_arrayElement,de.prototype._getValue_toArray];de.prototype.SetterByBindingTypeAndVersioning=[[de.prototype._setValue_direct,de.prototype._setValue_direct_setNeedsUpdate,de.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[de.prototype._setValue_array,de.prototype._setValue_array_setNeedsUpdate,de.prototype._setValue_array_setMatrixWorldNeedsUpdate],[de.prototype._setValue_arrayElement,de.prototype._setValue_arrayElement_setNeedsUpdate,de.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[de.prototype._setValue_fromArray,de.prototype._setValue_fromArray_setNeedsUpdate,de.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var xv=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:jo}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=jo);var pe={BARK:0,LEAF:1,FLOWER:2,NEEDLE:3,DOT:4,FROND:5,PADDLE:6,SPIKE:7,STRAND:8},eg=[0,.23492,.43838,.63145,.81805,1],sh=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],Dr=i=>Math.max(0,Math.min(1,i));function ng(i,t,e){let n=t<4?t:0,s=sh(i.ramp[n][0]),r=sh(i.ramp[n][1]);t===4&&(s=[s[0]+.03,s[1]+.02,s[2]-.02],r=[r[0]+.07,r[1]+.05,r[2]-.05]),t===5&&(s=[s[0]-.02,s[1],s[2]+.03],r=[r[0]-.05,r[1]-.01,r[2]+.05]);let a=e*.2,o=(1-a)*(1-a),l=a*a,h=eg[e],c=[0,1,2].map(u=>s[u]+(r[u]-s[u])*h);return[Dr(c[0]-.015*o+.045*l),Dr(c[1]+.03*l),Dr(c[2]+.05*o-.035*l)]}function ig(i){let t=i>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function sg(i,t){let e=i.length/10,n=[];for(let v=0;v<e;v++)n.push(Array.from(i.subarray(v*10,v*10+10)));let s=t.height,r=[0,0,0],a=0,o=v=>v===pe.LEAF||v===pe.FLOWER||v===pe.NEEDLE||v===pe.DOT;for(let v of n)o(v[0])&&(r[0]+=v[2],r[1]+=v[3],r[2]+=v[4],a++);a?r=r.map(v=>v/a):r=[0,s*.6,0];let l=.05;for(let v of n)o(v[0])&&(l=Math.max(l,Math.hypot(v[2]-r[0],v[3]-r[1],v[4]-r[2])));l*=.85;let h=[],c=[],u=[],f=[],p=[],g=[],x=ig(t.sp*7919+13),m=(v,C,E,A,R,S)=>{h.push(v[0],v[1],v[2]),c.push(C[0],C[1]),u.push(E[0],E[1]),f.push(A[0],A[1],A[2]),p.push(R[0],R[1],R[2],R[3]),g.push(S)},d=(v,C,E,A)=>{m(...v),m(...C),m(...E),m(...v),m(...E),m(...A)},y=v=>Math.max(0,Math.min(1.3,v/s));for(let v of n){let[C,E,A,R,S,b,P,z,F,G]=v,J=x();if(C===pe.LEAF||C===pe.FLOWER||C===pe.NEEDLE||C===pe.DOT){let k=[(A-r[0])/l,(R-r[1])/l,(S-r[2])/l],tt=Math.hypot(k[0],k[1]+.3,k[2])||1,H=[k[0]/tt,(k[1]+.3)/tt,k[2]/tt],rt=Math.min(1,Math.hypot(...k)),Y=Dr(-k[1]),ht=(C===pe.DOT,F),Ct=C===pe.DOT?F:F*G,Wt=C===pe.DOT?1:1.18,q=(C===pe.LEAF||C===pe.NEEDLE)&&E===0?J<.125?4:J<.25?5:0:E,j=[C,q,J,Math.min(rt,.999)+Math.floor(Y*99)*2],ot=[A,R,S],it=[ht*Wt,Ct*Wt],xt=y(R);d([ot,[-1,-1],it,H,j,xt],[ot,[1,-1],it,H,j,xt],[ot,[1,1],it,H,j,xt],[ot,[-1,1],it,H,j,xt])}else if(C===pe.BARK){let k=[A,R,S],tt=[b,P,z],H=[b-A,P-R,z-S],rt=Math.hypot(...H)||1e-4,Y=H.map(mt=>mt/rt),ht=Math.abs(Y[1])<.9?[0,1,0]:[1,0,0],Ct=[ht[1]*Y[2]-ht[2]*Y[1],ht[2]*Y[0]-ht[0]*Y[2],ht[0]*Y[1]-ht[1]*Y[0]],Wt=Math.hypot(...Ct);Ct=Ct.map(mt=>mt/Wt);let q=[Y[1]*Ct[2]-Y[2]*Ct[1],Y[2]*Ct[0]-Y[0]*Ct[2],Y[0]*Ct[1]-Y[1]*Ct[0]],j=F>.06?7:5,ot=Math.max(.004,F*.5),it=Math.max(.003,G*.5),xt=[C,E,J,0];for(let mt=0;mt<j;mt++){let Tt=mt/j*Math.PI*2,$t=(mt+1)/j*Math.PI*2,At=[0,1,2].map(ut=>Ct[ut]*Math.cos(Tt)+q[ut]*Math.sin(Tt)),ie=[0,1,2].map(ut=>Ct[ut]*Math.cos($t)+q[ut]*Math.sin($t)),I=[0,1,2].map(ut=>k[ut]+At[ut]*ot),ae=[0,1,2].map(ut=>k[ut]+ie[ut]*ot),Lt=[0,1,2].map(ut=>tt[ut]+At[ut]*it),Dt=[0,1,2].map(ut=>tt[ut]+ie[ut]*it);d([I,[0,0],[0,0],At,xt,y(I[1])],[ae,[0,0],[0,0],ie,xt,y(ae[1])],[Dt,[0,1],[0,0],ie,xt,y(Dt[1])],[Lt,[0,1],[0,0],At,xt,y(Lt[1])])}}else if(C===pe.FROND||C===pe.PADDLE){let k=b,tt=P,H=z,rt=[Math.cos(k),0,Math.sin(k)],Y=[-Math.sin(k),0,Math.cos(k)],ht=Math.round(G),Ct=C===pe.FROND?.55:ht===2?.05:ht===1?.22:.38,Wt=C===pe.FROND?12:9,q=ot=>[A+rt[0]*H*ot*Math.cos(tt),R+H*ot*Math.sin(tt)-Ct*H*ot*ot,S+rt[2]*H*ot*Math.cos(tt)],j=[C,E,J,ht];for(let ot=0;ot<Wt;ot++){let it=ot/Wt,xt=(ot+1)/Wt,mt=q(it),Tt=q(xt),$t=[Tt[0]-mt[0],Tt[1]-mt[1],Tt[2]-mt[2]],At=[Y[1]*$t[2]-Y[2]*$t[1],Y[2]*$t[0]-Y[0]*$t[2],Y[0]*$t[1]-Y[1]*$t[0]],ie=Math.hypot(...At)||1;if(At=At.map(I=>I/ie),At[1]<0&&(At=At.map(I=>-I)),C===pe.PADDLE){let I=O=>F*.5*Math.sin(Math.PI*Math.min(1,O*1.08))*(ht===2?.8:1),ae=I(it),Lt=I(xt),Dt=[mt[0]-Y[0]*ae,mt[1],mt[2]-Y[2]*ae],ut=[mt[0]+Y[0]*ae,mt[1],mt[2]+Y[2]*ae],qt=[Tt[0]-Y[0]*Lt,Tt[1],Tt[2]-Y[2]*Lt],Rt=[Tt[0]+Y[0]*Lt,Tt[1],Tt[2]+Y[2]*Lt],T=y(mt[1])+it*.4,M=y(Tt[1])+xt*.4;d([Dt,[-1,it],[0,0],At,j,T],[ut,[1,it],[0,0],At,j,T],[Rt,[1,xt],[0,0],At,j,M],[qt,[-1,xt],[0,0],At,j,M])}else{let I=F*Math.sin(Math.PI*Math.min(1,it*1.15))*(1-.25*it),ae=y(mt[1])+it*.5,Lt=.01;d([[mt[0]-Y[0]*Lt,mt[1],mt[2]-Y[2]*Lt],[0,it],[0,0],At,j,ae],[[mt[0]+Y[0]*Lt,mt[1],mt[2]+Y[2]*Lt],[0,it],[0,0],At,j,ae],[[Tt[0]+Y[0]*Lt,Tt[1],Tt[2]+Y[2]*Lt],[0,xt],[0,0],At,j,ae],[[Tt[0]-Y[0]*Lt,Tt[1],Tt[2]-Y[2]*Lt],[0,xt],[0,0],At,j,ae]);for(let Dt of[-1,1])for(let ut of[0,.5]){let qt=it+ut/Wt,Rt=q(qt),T=q(qt+.6/Wt),M=[Rt[0]+Y[0]*I*Dt+rt[0]*I*.3,Rt[1]-I*.55,Rt[2]+Y[2]*I*Dt+rt[2]*I*.3],O=[T[0]+Y[0]*I*Dt*.9+rt[0]*I*.35,T[1]-I*.6,T[2]+Y[2]*I*Dt*.9+rt[2]*I*.35],Z=y(M[1])+qt*.5;d([Rt,[.2*Dt,qt],[0,0],At,j,ae],[M,[Dt,qt],[0,0],At,j,Z],[O,[Dt,qt],[0,0],At,j,Z],[T,[.2*Dt,qt],[0,0],At,j,ae])}}}}else if(C===pe.SPIKE||C===pe.STRAND){let k=P,tt=C===pe.SPIKE?Math.max(.018,s*.022):Math.max(.01,s*.008),H=C===pe.SPIKE?[A,R+k,S]:[A,R-k,S],rt=[A,R,S],Y=[C,E,J,k],ht=y(R),Ct=C===pe.STRAND?ht+.9:y(H[1]);d([rt,[-1,0],[tt,-1],[0,1,0],Y,ht],[rt,[1,0],[tt,-1],[0,1,0],Y,ht],[H,[1,1],[tt,-1],[0,1,0],Y,Ct],[H,[-1,1],[tt,-1],[0,1,0],Y,Ct])}}let _=new Me;return _.setAttribute("position",new Xt(h,3)),_.setAttribute("aCorner",new Xt(c,2)),_.setAttribute("aSize",new Xt(u,2)),_.setAttribute("normal",new Xt(f,3)),_.setAttribute("aInfo",new Xt(p,4)),_.setAttribute("aSway",new Xt(g,1)),_}var rg=`
attribute vec2 aCorner; attribute vec2 aSize; attribute vec4 aInfo; attribute float aSway;
attribute vec3 iPos; attribute float iScale; attribute float iRot; attribute vec3 iTint; attribute float iFade;
uniform float uH;
varying vec2 vCor; varying vec3 vN; varying vec4 vInfo; varying vec3 vW; varying float vD; varying float vFade; varying vec3 vTint; varying vec3 vVL; varying float vY;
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
  if (aInfo.x == 8.0) bend += uWind * aCorner.y * aCorner.y * 0.25 * (0.5 + g);   // strands trail in the wind
  p.xz += bend * w; p.y -= dot(bend, bend) * w * 0.4;
  vec4 wp = modelMatrix * vec4(iPos + p, 1.0);
  vec4 v = viewMatrix * wp;
  float k = aInfo.x; vec3 vo = vec3(0.0);
  if (k == 1.0 || k == 2.0 || k == 3.0 || k == 4.0) vo.xy = aCorner * aSize * iScale;          // a card facing the eye
  else if (k == 7.0 || k == 8.0) {                                                           // a card turned round the upright
    vec3 r = normalize(vec3(viewMatrix[0][0], 0.0, viewMatrix[2][0]) + vec3(1e-5, 0.0, 0.0));
    vo = mat3(viewMatrix) * (r * aCorner.x * aSize.x * iScale);
  }
  v.xyz += vo;
  vW = wp.xyz + transpose(mat3(viewMatrix)) * vo;
  vCor = aCorner; vN = nn; vInfo = aInfo; vFade = iFade; vTint = iTint; vY = position.y / uH;
  vVL = mat3(viewMatrix) * uSun;
  vD = -v.z; gl_Position = projectionMatrix * v;
}`,ag=`
uniform vec3 uRamp[36]; uniform float uFloor; uniform float uGrain; uniform float uBrush; uniform float uH;
varying vec2 vCor; varying vec3 vN; varying vec4 vInfo; varying vec3 vW; varying float vD; varying float vFade; varying vec3 vTint; varying vec3 vVL; varying float vY;
vec3 ramp(int k, float tone, vec2 fc){
  float vv = tone * 5.0 + bayer(fc) * 0.42;
  int i = int(clamp(floor(vv + 0.5), 0.0, 5.0));
  return uRamp[k * 6 + i];
}
// the scene's light as a tint for the pre-lit ramps (1 in full daylight)
vec3 lightTint(){ return (uAmb * 0.55 + uSunCol * 0.75) / 1.01; }
void main(){
  if (vW.y < uClipY) discard;
  vec2 fc = gl_FragCoord.xy;
  float kind = floor(vInfo.x + 0.5); int pal = int(vInfo.y + 0.5); float rnd = vInfo.z;
  vec3 L = normalize(uSun);
  vec3 col; float tone;
  if (kind == 1.0 || kind == 2.0 || kind == 3.0) {
    // a cluster dab (v2_dab): brush cells, ragged edge, crown-volume light, dark rim on the shadow side
    vec2 q = vCor * 1.18; float d2 = dot(q, q);
    bool needle = kind == 3.0;
    float br = needle ? 2.0 : (kind == 2.0 ? 3.0 : uBrush);
    vec2 f = q * 18.0 * (0.05 / uGrain) * 0.5 + rnd * 37.0;
    float n, inner = 0.0;
    if (br == 2.0) n = h21(floor(vec2(f.x * 0.45, f.y * 1.4)));
    else if (br == 1.0) { vec2 c = f * 1.4, ci = floor(c), u = c - ci - 0.5; n = h21(ci); inner = 0.25 - dot(u, u); }
    else if (br == 3.0) n = h21(floor(f * 1.6));
    else { vec2 c = f * 0.8, ci = floor(c), u = c - ci - 0.5; n = h21(ci); inner = (-u.x * 0.6 + u.y) * 0.35; }
    float edge = 1.15 - 0.5 * n;
    if (needle && q.y < 0.0) edge += 0.35 * q.y * n;
    if (d2 > edge) discard;
    if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
    if (vFade < 0.999 && bayer(fc) > vFade) discard;
    float outer = fract(vInfo.w), below = floor(vInfo.w * 0.5) / 99.0;
    vec3 N = normalize(vN);
    float sh = shadowAt(vW + L * 0.35 * uH, N);
    float lam = max(0.0, dot(N, L)) * (0.35 + 0.65 * sh);
    vec3 V = normalize(cameraPosition - vW);
    float facing = dot(N, V), back = clamp(-dot(normalize(vec3(L.x, 0.0, L.z)), normalize(vec3(V.x, 0.0, V.z))), 0.0, 1.0);
    float rim = back * clamp(1.0 - abs(facing), 0.0, 1.0) * outer * 0.35;
    tone = max(uFloor, clamp(0.08 + 0.50 * lam + 0.20 * outer + 0.08 * facing - 0.28 * below + rim + 0.1 * max(N.y, 0.0), 0.0, 1.0));
    float qq = 1.0 - min(d2, 1.0), zz = qq * (1.5 - 0.5 * qq);
    float lamL = q.x * vVL.x + q.y * vVL.y + zz * vVL.z;
    tone += (n - 0.5) * 0.3 + inner * 0.5 + (lamL - 0.25) * 0.28 * (0.4 + 0.6 * sh) - (q.y < -0.4 ? (-q.y - 0.4) * 0.3 : 0.0);
    if (d2 > edge - 0.14 && lamL < -0.15) tone -= 0.2;
    col = ramp(pal, tone, fc);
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
    else if (vY < 0.08) idx = max(0.0, idx - 1.0);
    else if (h21(floor(vec2(atan(N.z, N.x) * 4.0, vW.y * 40.0))) < 0.13) idx = max(0.0, idx - 1.0);
    col = uRamp[3 * 6 + int(idx)];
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
    } else { tone = 0.35 + 0.35 * sh + mod(floor(t * 10.0), 2.0) * 0.12 - (t > 0.8 ? 0.15 : 0.0); col = ramp(pal, tone, fc); }
  }
  vec3 c = col * vTint * lightTint() * (0.82 + 0.18 * clamp(vY * 2.0, 0.0, 1.0));
  c += col * lampAt(vW, normalize(vN), fc) * 0.9;
  if (kind < 4.5 && kind > 0.5) c += col * lampAt(vW, normalize(uLampPos - vW), fc) * 0.25;   // the lamp glows through the crown
  gl_FragColor = vec4(fogit(c, vD), 1.0);
}`,Ts=class{constructor(t,e,n){let s=new Ze;for(let a of Object.keys(t.attributes))s.setAttribute(a,t.attributes[a]);this.cap=n,this.n=0,this.pos=new Float32Array(n*3),this.scale=new Float32Array(n),this.rot=new Float32Array(n),this.tint=new Float32Array(n*3),this.fade=new Float32Array(n).fill(1);let r=(a,o)=>{let l=new ze(a,o);return l.setUsage(Pn),l};s.setAttribute("iPos",r(this.pos,3)),s.setAttribute("iScale",r(this.scale,1)),s.setAttribute("iRot",r(this.rot,1)),s.setAttribute("iTint",r(this.tint,3)),s.setAttribute("iFade",r(this.fade,1)),s.instanceCount=0,this.geo=s,this.owner=[],this.mesh=new re(s,e),this.mesh.frustumCulled=!1}grow(){let t=this,e=this.cap*2,n={pos:this.pos,scale:this.scale,rot:this.rot,tint:this.tint,fade:this.fade};this.cap=e,this.pos=new Float32Array(e*3),this.pos.set(n.pos),this.scale=new Float32Array(e),this.scale.set(n.scale),this.rot=new Float32Array(e),this.rot.set(n.rot),this.tint=new Float32Array(e*3),this.tint.set(n.tint),this.fade=new Float32Array(e).fill(1),this.fade.set(n.fade);let s=(a,o)=>{let l=new ze(a,o);return l.setUsage(Pn),l},r=this.geo;r.setAttribute("iPos",s(this.pos,3)),r.setAttribute("iScale",s(this.scale,1)),r.setAttribute("iRot",s(this.rot,1)),r.setAttribute("iTint",s(this.tint,3)),r.setAttribute("iFade",s(this.fade,1))}add(t,e,n,s,r,a){this.n>=this.cap&&this.grow();let o=this.n++;return this.pos.set([t,e,n],o*3),this.scale[o]=s,this.rot[o]=r,this.tint.set(a,o*3),this.fade[o]=1,this.geo.instanceCount=this.n,this.dirty(),o}removeAt(t){let e=this.n-1;if(t!==e){let n=this.owner[e];this.owner[t]=n,n&&(n.i=t),this.pos.copyWithin(t*3,e*3,e*3+3),this.scale[t]=this.scale[e],this.rot[t]=this.rot[e],this.tint.copyWithin(t*3,e*3,e*3+3),this.fade[t]=this.fade[e]}this.owner.length=this.n-1,this.n--,this.geo.instanceCount=this.n,this.dirty()}dirty(){for(let t of["iPos","iScale","iRot","iTint","iFade"])this.geo.attributes[t].needsUpdate=!0}},og=3,Ur=class{constructor(t,e,n,s){this.core=t,this.U=e,this.scene=n,this.common=s,this.species=t.species(),this.groups=new Map,this.mats=new Map}material(t){if(this.mats.has(t))return this.mats.get(t);let e=this.species[t],n=[];for(let a=0;a<6;a++)for(let o=0;o<6;o++)n.push(new L(...ng(e,a,o)));let s=Object.assign({},this.U,{uRamp:{value:n},uFloor:{value:e.floor},uGrain:{value:e.grain},uBrush:{value:e.brush},uH:{value:e.height}}),r=new oe({uniforms:s,vertexShader:this.common+rg,fragmentShader:this.common+ag,side:ye});return this.mats.set(t,r),r}geometry(t,e){let n=t+":"+e;return this.geos||(this.geos=new Map),this.geos.has(n)||this.geos.set(n,sg(this.core.plant(t,1e3+e*7717+t*31),this.species[t])),this.geos.get(n)}group(t,e){let n=t+":"+e,s=this.groups.get(n);if(!s){let r=this.geometry(t,e);s=new Ts(r,this.material(t),64),s.sp=t,s.v=e,this.groups.set(n,s),this.scene.add(s.mesh)}return s}add(t,e,n,s,r,a,o,l=Math.floor(Math.random()*og)){let h=this.group(t,l),c={g:h,i:h.add(e,n,s,r,a,o)};return h.owner[c.i]=c,c}remove(t){t&&t.i>=0&&(t.g.removeAt(t.i),t.i=-1)}count(){let t=0;for(let e of this.groups.values())t+=e.n;return t}*all(){for(let t of this.groups.values())for(let e=0;e<t.n;e++)yield[t,e]}};var rh=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],lg=`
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
}`,cg=`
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
  float sh = shadowAt(vW, vec3(0.0, 1.0, 0.0));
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
}`;function hg(){let i=[],t=n=>{i.push(...n[0],...n[1],...n[2],...n[0],...n[2],...n[3])};t([[-1,0,0],[1,0,0],[1,1,0],[-1,1,0]]),t([[-1,0,1],[1,0,1],[1,1,1],[-1,1,1]]),t([[0,0,2],[.2,0,2],[1,1,2],[.6,1,2]]);let e=new Me;return e.setAttribute("aPart",new Xt(i,3)),e.setAttribute("position",new Xt(new Array(i.length).fill(0),3)),e}var As=class{constructor(t,e,n,s,r=2e4){this.kinds=t.flowers();let a=hg(),o=new Ze;o.setAttribute("aPart",a.attributes.aPart),o.setAttribute("position",a.attributes.position),this.cap=r,this.n=0,this.pos=new Float32Array(r*3),this.a=new Float32Array(r*4),this.p=new Float32Array(r*3),this.c=new Float32Array(r*3),this.show=new Float32Array(r).fill(1);let l=(h,c)=>{let u=new ze(h,c);return u.setUsage(Pn),u};o.setAttribute("iPos",l(this.pos,3)),o.setAttribute("iA",l(this.a,4)),o.setAttribute("iP",l(this.p,3)),o.setAttribute("iC",l(this.c,3)),o.setAttribute("iShow",l(this.show,1)),o.instanceCount=0,this.geo=o,this.mesh=new re(o,new oe({uniforms:e,vertexShader:s+lg,fragmentShader:s+cg,side:ye})),this.mesh.frustumCulled=!1,n.add(this.mesh)}kindsFor(t){return this.kinds.filter(e=>e.biome===t).map(e=>e.f)}add(t,e,n,s,r=Math.random){if(this.n>=this.cap)return-1;let a=this.kinds[t],o=this.n++,l=a.petal2!==a.petal&&r()<.5,h=.92+r()*.16;return this.pos.set([e,n,s],o*3),this.a.set([a.height*(.85+.3*r()),a.size*(.9+.2*r()),a.head,r()],o*4),this.p.set(rh(l?a.petal2:a.petal).map(c=>c*h),o*3),this.c.set(rh(a.centre),o*3),this.show[o]=1,this.geo.instanceCount=this.n,this.dirty(),o}patch(t,e,n,s,r,a,o=Math.random){let l=o()*6.2832,h=[];for(let c=0;c<r;c++){let u=s*Math.sqrt((c+.5)/r)*(.9+.2*o()),f=l+c*2.39996,p=e+Math.cos(f)*u,g=n+Math.sin(f)*u;h.push(this.add(t,p,a(p,g)-.01,g,o))}return h}dirty(){for(let t of["iPos","iA","iP","iC","iShow"])this.geo.attributes[t].needsUpdate=!0}};var ug=`
attribute vec3 aB;                        // blade: x across (-1..1), y up (0..1), z: which blade (0..2)
attribute vec4 iPos;                      // xyz, height
attribute vec2 iR;                        // turn, random
uniform vec3 uFocus; uniform float uRad;
varying float vY; varying float vR; varying vec3 vW; varying float vD;
void main(){
  float d = length(iPos.xz - uFocus.xz), k = 1.0 - smoothstep(uRad * 0.55, uRad, d);
  k *= smoothstep(uPlant.z * 0.6, uPlant.z * 1.6, length(iPos.xz - uPlant.xy));   // a clearing round the sapling
  float h = iPos.w * k;
  float a = iR.x + aB.z * 2.094;
  vec2 dir = vec2(cos(a), sin(a));
  float lean = (fract(iR.y * 9.7) - 0.5) * 0.6;
  float g = gust(iPos.xz), ph = iPos.x * 1.7 + iPos.z * 1.3 + iR.y * 6.0;
  vec2 sway = uWind * (0.18 + 0.55 * g) + vec2(sin(uTime * 3.1 + ph), cos(uTime * 2.7 + ph)) * 0.06 * (0.4 + g);
  float t = aB.y;
  vec3 p = iPos.xyz + vec3(dir.y, 0.0, -dir.x) * aB.x * 0.011 * (1.0 - t) * (0.6 + iPos.w * 4.0)
         + vec3(dir.x * lean * t * h + sway.x * t * t * h, t * h, dir.y * lean * t * h + sway.y * t * t * h);
  vY = t; vR = iR.y; vW = p;
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,fg=`
varying float vY; varying float vR; varying vec3 vW; varying float vD;
void main(){
  if (vW.y < uClipY) discard;
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  vec3 g1 = vec3(0.247, 0.498, 0.208), g2 = vec3(0.471, 0.682, 0.275);
  vec3 c = mix(g1 * 0.8, mix(g1, g2, 0.4 + 0.6 * vR), vY);
  c += vec3(0.06, 0.07, 0.02) * gust(vW.xz) * vY;
  float sh = shadowAt(vW, vec3(0.0, 1.0, 0.0));
  vec3 lit = shade(c, normalize(vec3(0.0, 1.0, 0.0) + vec3(0.0, 0.0, 0.0)), 0.6 + 0.4 * vY, sh) + c * lampAt(vW, vec3(0.0, 1.0, 0.0), gl_FragCoord.xy);
  gl_FragColor = vec4(fogit(lit, vD), 1.0);
}`,Nr=class{constructor(t,e,n,s=9e3){let r=[];for(let o=0;o<3;o++)r.push(-1,0,o,1,0,o,0,1,o);let a=new Ze;a.setAttribute("aB",new Xt(r,3)),a.setAttribute("position",new Xt(new Array(r.length).fill(0),3)),this.cap=s,this.pos=new Float32Array(s*4),this.r=new Float32Array(s*2),a.setAttribute("iPos",new ze(this.pos,4)),a.setAttribute("iR",new ze(this.r,2)),a.instanceCount=0,this.geo=a,this.U=Object.assign({},t,{uFocus:{value:new L(1e6,0,1e6)},uRad:{value:13}}),this.mesh=new re(a,new oe({uniforms:this.U,vertexShader:n+ug,fragmentShader:n+fg,side:ye})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.at=null}follow(t,e,n,s){let r=Math.max(6,Math.min(16,n*.6));if(n>45){this.mesh.visible=!1;return}if(this.mesh.visible=!0,this.at&&Math.hypot(this.at[0]-t,this.at[1]-e)<r*.25&&Math.abs(this.at[2]-r)<2)return;this.at=[t,e,r],this.U.uFocus.value.set(t,0,e),this.U.uRad.value=r;let a=0,o=r*2/Math.sqrt(this.cap*1.25);for(let l=e-r;l<e+r&&a<this.cap;l+=o)for(let h=t-r;h<t+r&&a<this.cap;h+=o){let c=Math.round(h/o),u=Math.round(l/o),f=ll(c,u,1),p=ll(c,u,2),g=ll(c,u,3),x=(c+f-.5)*o,m=(u+p-.5)*o;if(Math.hypot(x-t,m-e)>r)continue;let d=s.at(x,m);if(!d||d.templ<0||d.sw<.25||d.sp<.3||d.soil>.25||d.soil<-.2)continue;let y=s.groundY(x,m);if(y>14.3)continue;let _=.05+.09*g*(.6+.4*(d.patch??.5))+(d.sw<.6?.05:0);this.pos.set([x,y-.01,m,_],a*4),this.r.set([f*6.28,p],a*2),a++}this.geo.instanceCount=a,this.geo.attributes.iPos.needsUpdate=!0,this.geo.attributes.iR.needsUpdate=!0}};function ll(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function fn(i,t,e,n,s=6){let r=t.map((o,l)=>{let h=t[Math.max(0,l-1)],c=t[Math.min(t.length-1,l+1)],u=new L(c[0]-h[0],c[1]-h[1],c[2]-h[2]).normalize(),f=Math.abs(u.y)>.9?new L(1,0,0):new L(0,1,0),p=new L().crossVectors(u,f).normalize(),g=new L().crossVectors(p,u).normalize();Math.abs(u.y)>.9&&(p.set(1,0,0),g.crossVectors(p,u).normalize());let x=[];for(let m=0;m<s;m++){let d=m/s*Math.PI*2+Math.PI/s,y=Math.cos(d),_=Math.sin(d),v=new L(o[0],o[1],o[2]).addScaledVector(p,y*o[3]).addScaledVector(g,_*o[4]),C=new L().addScaledVector(p,y/Math.max(.001,o[3])).addScaledVector(g,_/Math.max(.001,o[4])).normalize();x.push([v,C])}return{pts:x,c:new L(o[0],o[1],o[2]),t:u}}),a=(o,l,h)=>{for(let[c,u]of[o,l,h])i.pos.push(c.x,c.y,c.z),i.nor.push(u.x,u.y,u.z),i.part.push(e),i.piv.push(...n)};for(let o=0;o<r.length-1;o++)for(let l=0;l<s;l++){let h=r[o].pts,c=r[o+1].pts,u=(l+1)%s;a(h[l],c[l],c[u]),a(h[l],c[u],h[u])}for(let[o,l]of[[r[0],-1],[r[r.length-1],1]]){let h=o.t.clone().multiplyScalar(l);for(let c=0;c<s;c++){let u=o.pts[c],f=o.pts[(c+1)%s];l>0?a([o.c,h],u,f):a([o.c,h],f,u)}}}function Ki(i,t,e,n){let s=t.map(a=>new L(...a)),r=new L().crossVectors(s[1].clone().sub(s[0]),s[2].clone().sub(s[0])).normalize();for(let a=1;a<s.length-1;a++)for(let o of[s[0],s[a],s[a+1]])i.pos.push(o.x,o.y,o.z),i.nor.push(r.x,r.y,r.z),i.part.push(e),i.piv.push(...n)}function hl(i){let t=new Ze;return t.setAttribute("position",new Xt(i.pos,3)),t.setAttribute("normal",new Xt(i.nor,3)),t.setAttribute("aPart",new Xt(i.part,1)),t.setAttribute("aPiv",new Xt(i.piv,3)),t}var ul=()=>({pos:[],nor:[],part:[],piv:[]});function dg(i,t,e){let n={};for(let[s,r]of e){let a=new Float32Array(t*r),o=new ze(a,r);o.setUsage(Pn),i.setAttribute(s,o),n[s]=a}return i.instanceCount=0,n}var fl=`
mat3 rx(float a){ float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
mat3 ry(float a){ float c = cos(a), s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
mat3 rz(float a){ float c = cos(a), s = sin(a); return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0); }
`,Fr=i=>`vec3(${i.map(t=>t.toFixed(3)).join(", ")})`,cl=[0,.84,.44],Ji=[0,1.27,.66];function pg(){let i=ul();fn(i,[[0,.86,-.56,.08,.09],[0,.88,-.48,.15,.17],[0,.87,-.2,.17,.2],[0,.89,.18,.16,.21],[0,.93,.4,.14,.19],[0,.98,.5,.09,.12]],0,[0,.88,0],8),fn(i,[[0,.86,.42,.085,.11],[0,1.06,.55,.065,.08],[0,1.27,.66,.055,.065]],1,cl,7),fn(i,[[0,1.31,.62,.06,.06],[0,1.32,.68,.068,.072],[0,1.27,.82,.042,.05],[0,1.24,.92,.026,.034]],2,Ji);for(let e of[1,-1])Ki(i,[[.04*e,1.36,.64],[.07*e,1.36,.6],[.17*e,1.45,.56],[.12*e,1.43,.63]],3,[.05*e,1.36,.63]);let t=[[.1,.36,4],[-.1,.36,5],[.11,-.38,6],[-.11,-.38,7]];for(let[e,n,s]of t){let r=n<0;fn(i,r?[[e,.86,n,.07,.11],[e,.6,n-.04,.045,.06],[e,.4,n-.09,.025,.03],[e,.2,n-.05,.02,.022],[e,0,n-.03,.022,.026]]:[[e,.84,n,.055,.08],[e,.55,n+.01,.035,.04],[e,.3,n,.022,.024],[e,0,n+.01,.021,.025]],s,[e,.84,n],5)}fn(i,[[0,.95,-.55,.04,.025],[0,.9,-.62,.035,.02],[0,.84,-.66,.02,.012]],8,[0,.95,-.55],5);for(let e of[1,-1]){let n=[[.05*e,1.37,.64,.012,.012],[.12*e,1.5,.58,.01,.01],[.17*e,1.64,.6,.008,.008],[.16*e,1.75,.66,.006,.006]];fn(i,n,9,Ji,4),fn(i,[[.12*e,1.5,.58,.008,.008],[.12*e,1.58,.7,.005,.005]],9,Ji,4),fn(i,[[.165*e,1.63,.6,.007,.007],[.24*e,1.72,.6,.004,.004]],9,Ji,4)}return hl(i)}var mg=`
attribute float aPart; attribute vec3 aPiv;
attribute vec4 iPos;    // x, y, z, yaw
attribute vec4 iPose;   // neck down 0..1, leg phase, stride (0 still .. 1 walk), lying 0..1
attribute vec4 iPose2;  // body pitch, head nod, tail, running 0..1
attribute vec4 iMisc;   // head turn, ear flick, scale, kind (0 doe, 1 fawn, 2 stag)
varying vec3 vL; varying vec3 vN; varying vec3 vW; varying float vD; varying float vPart; varying float vKind; varying float vNy;
${fl}
void main(){
  float part = floor(aPart + 0.5), kind = iMisc.w;
  vec3 p = position, n = normal;
  vL = position; vNy = normal.y; vPart = part; vKind = kind;
  float neck = iPose.x, ph = iPose.y, stride = iPose.z, lie = iPose.w, run = iPose2.w;
  if (part > 8.5 && kind < 1.5) p = aPiv;                       // antlers: the stag only
  if (part > 3.5 && part < 7.5) {                               // legs swing about hip and shoulder; fold when lying
    bool front = part < 5.5, left = mod(part, 2.0) < 0.5;
    float o = run > 0.5 ? (front ? 0.0 : 2.6) + (left ? 0.0 : 0.4) : ((front == left) ? 0.0 : 3.1416);
    float s = sin(ph + o) * stride * mix(0.42, 0.8, run);
    float k = clamp((aPiv.y - p.y) / 0.8, 0.0, 1.0);
    mat3 R = rx(s + lie * (front ? 1.45 : -1.5));
    p = aPiv + R * (p - aPiv) * (1.0 - 0.7 * lie); n = R * n;   // lying: folded in under the body
    p.y += max(0.0, cos(ph + o)) * 0.08 * min(stride, 1.0) * k * (1.0 - lie);
  }
  if (part > 7.5 && part < 8.5) { mat3 R = rx(-0.5 + iPose2.z); p = aPiv + R * (p - aPiv); n = R * n; }
  if (part > 2.5 && part < 3.5) { mat3 R = rz(sign(p.x) * iMisc.y * 0.6) * rx(-iMisc.y * 0.3); p = aPiv + R * (p - aPiv); n = R * n; }
  bool headish = (part > 1.5 && part < 3.5) || part > 8.5;
  if (headish) { mat3 R = ry(iMisc.x) * rx(neck * -0.38 + iPose2.y); p = ${Fr(Ji)} + R * (p - ${Fr(Ji)}); n = R * n; }
  if (headish || (part > 0.5 && part < 1.5)) { mat3 R = rx(neck * 1.95 - lie * 0.25); p = ${Fr(cl)} + R * (p - ${Fr(cl)}); n = R * n; }
  p.y -= lie * 0.6;
  p.y += run * abs(sin(ph)) * 0.09;
  mat3 B = ry(iPos.w) * rx(iPose2.x);
  p = B * (p * iMisc.z) + iPos.xyz; n = B * n;
  vN = n; vW = p;
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,gg=`
varying vec3 vL; varying vec3 vN; varying vec3 vW; varying float vD; varying float vPart; varying float vKind; varying float vNy;
void main(){
  if (vW.y < uClipY) discard;
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  float part = floor(vPart + 0.5);
  vec3 coat = vKind > 1.5 ? vec3(0.56, 0.37, 0.22) : vec3(0.66, 0.45, 0.26), dark = coat * 0.7, light = vec3(0.86, 0.78, 0.66), white = vec3(0.95, 0.93, 0.88);
  vec3 c = coat;
  if (part < 0.5) {
    c = mix(light, coat, smoothstep(0.72, 0.8, vL.y)); c = mix(c, dark, smoothstep(0.98, 1.06, vL.y) * 0.7);
    if (vL.z < -0.44 && vL.y > 0.76 && abs(vL.x) < 0.1) c = white;                          // the white rump
    if (vKind > 0.5 && vKind < 1.5 && vL.y > 0.93 && h21(floor(vL.xz * 16.0)) > 0.78) c = white;   // a fawn's spots
  } else if (part < 1.5) { c = (vL.z > 0.5 && vNy < 0.2) ? mix(coat, light, 0.6) : coat; }
  else if (part < 2.5) {
    c = coat * 1.06;
    if (vL.z > 0.86) c = vec3(0.16, 0.12, 0.10);
    if (abs(abs(vL.x) - 0.055) < 0.02 && abs(vL.y - 1.33) < 0.018 && vL.z > 0.7 && vL.z < 0.77) c = vec3(0.05);
    if (vNy < -0.3 && vL.z < 0.8) c = light;
  } else if (part < 3.5) { c = gl_FrontFacing == (vL.x > 0.0) ? coat : vec3(0.74, 0.58, 0.52); }
  else if (part < 7.5) { c = mix(dark * 0.85, coat, smoothstep(0.35, 0.6, vL.y)); if (vL.y < 0.05) c = vec3(0.12, 0.10, 0.09); }
  else if (part < 8.5) { c = vNy < 0.0 ? white : coat; }
  else c = vec3(0.72, 0.64, 0.52);
  vec3 n = normalize(vN); if (part > 2.5 && part < 3.5 && !gl_FrontFacing) n = -n;   // only the ears are thin
  float sh = shadowAt(vW, n);
  vec3 col = shade(c, n, 1.0, sh) + c * lampAt(vW, n, gl_FragCoord.xy);
  gl_FragColor = vec4(fogit(col, vD), 1.0);
}`;function vg(){let i=ul();fn(i,[[0,0,-.13,.01,.008],[0,.005,-.07,.035,.03],[0,.01,.03,.04,.038],[0,.015,.09,.025,.025],[0,.01,.12,.008,.008]],0,[0,0,0],5),Ki(i,[[0,0,-.13],[.05,0,-.19],[-.05,0,-.19]],0,[0,0,0]);for(let t of[1,-1])Ki(i,[[.02*t,.015,.05],[.02*t,.015,-.05],[.2*t,.015,-.06],[.27*t,.015,0],[.14*t,.015,.05]],t>0?1:2,[.02*t,.015,0]);return hl(i)}var xg=`
attribute float aPart; attribute vec3 aPiv;
attribute vec4 iPos;    // x, y, z, yaw
attribute vec4 iFly;    // wing angle, bank, scale, shade
varying vec3 vN; varying vec3 vW; varying float vD; varying float vS; varying float vPart;
${fl}
void main(){
  float part = floor(aPart + 0.5); vec3 p = position, n = normal; vPart = part; vS = iFly.w;
  if (part > 0.5) { mat3 R = rz((part < 1.5 ? 1.0 : -1.0) * iFly.x); p = aPiv + R * (p - aPiv); n = R * n; }
  mat3 B = ry(iPos.w) * rz(iFly.y);
  p = B * (p * iFly.z) + iPos.xyz; n = B * n;
  vN = n; vW = p; vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,_g=`
varying vec3 vN; varying vec3 vW; varying float vD; varying float vS; varying float vPart;
void main(){
  if (vW.y < uClipY) discard;
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 c = mix(vec3(0.16, 0.15, 0.15), vec3(0.30, 0.24, 0.20), vS);
  if (vPart < 0.5 && n.y < -0.2) c *= 1.6;
  vec3 col = shade(c, n, 1.0, 1.0);
  gl_FragColor = vec4(fogit(col, vD), 1.0);
}`;function yg(){let i=ul();fn(i,[[0,0,-.2,.012,.012],[0,0,-.14,.04,.03],[0,.004,-.04,.07,.045],[0,.004,.07,.068,.046],[0,0,.15,.048,.036],[0,-.004,.2,.022,.022]],0,[0,0,0],6),Ki(i,[[0,0,-.19],[.08,0,-.32],[.02,0,-.27],[-.02,0,-.27],[-.08,0,-.32]],1,[0,0,-.19]);for(let t of[1,-1])Ki(i,[[.05*t,-.01,.09],[.12*t,-.012,.04],[.1*t,-.012,.01],[.05*t,-.01,.05]],2,[.05*t,-.01,.07]);return Ki(i,[[0,.04,.06],[0,.065,-.02],[0,.04,-.1]],3,[0,.04,0]),hl(i)}var Mg=`
attribute float aPart; attribute vec3 aPiv;
attribute vec4 iPos;    // x, y, z, yaw
attribute vec4 iSwim;   // wave phase, wave strength, scale, pattern seed
varying vec3 vL; varying vec3 vN; varying vec3 vW; varying float vD; varying vec2 vK; varying float vPart;
${fl}
void main(){
  float part = floor(aPart + 0.5); vec3 p = position, n = normal;
  vL = position; vPart = part; vK = vec2(iSwim.w, iSwim.z);
  // the body waves from the head back (more towards the tail); fins paddle
  float tailK = clamp((0.2 - p.z) / 0.5, 0.0, 1.0);
  p.x += sin(iSwim.x - p.z * 9.0) * iSwim.y * 0.06 * tailK * tailK;
  if (part > 1.5 && part < 2.5) { mat3 R = rz(sign(p.x) * sin(iSwim.x * 0.5) * 0.4); p = aPiv + R * (p - aPiv); }
  mat3 B = ry(iPos.w);
  p = B * (p * iSwim.z) + iPos.xyz; n = B * n;
  vN = n; vW = p; vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,bg=`
varying vec3 vL; varying vec3 vN; varying vec3 vW; varying float vD; varying vec2 vK; varying float vPart;
void main(){
  if (vW.y < uClipY || uDepthPass > 0.5) discard;   // under the water: no shadow, not in the mirror image
  float seed = vK.x, kind = floor(fract(seed * 7.13) * 10.0);
  vec2 q = floor(vL.xz * vec2(40.0, 26.0)) / vec2(40.0, 26.0);     // the pattern in coarse pixels
  float blot = vnoise(q * vec2(9.0, 7.0) + seed * 31.0), dots = h21(floor(vL.xz * 34.0) + seed * 17.0);
  vec3 white = vec3(0.97, 0.95, 0.9), red = vec3(0.92, 0.26, 0.12), orange = vec3(1.0, 0.55, 0.16), black = vec3(0.08, 0.08, 0.1), gold = vec3(0.98, 0.8, 0.36);
  vec3 c;
  if (kind < 3.5) c = blot > 0.48 ? red : white;                                  // kohaku: red on white
  else if (kind < 6.0) c = vL.z > 0.13 && blot > 0.4 ? white : (blot > 0.3 ? red : orange);   // red with a white face
  else if (kind < 8.0) { c = blot > 0.5 ? red : white; if (dots > 0.9 && vL.z < 0.12) c = black; }   // sanke: and black dots
  else if (kind < 9.0) c = gold * (0.9 + 0.2 * dots);                             // ogon
  else c = blot > 0.62 ? red : (blot > 0.4 ? white : black);                      // showa
  if (vPart > 0.5) c = mix(c, white, 0.5);                                         // the fins are thin and pale
  vec3 n = normalize(vN); if (vPart > 0.5 && !gl_FrontFacing) n = -n;
  vec3 col = shade(c, n, 1.0, 1.0) * 1.15;
  gl_FragColor = vec4(fogit(col, vD), 1.0);
}`,jn=Math.PI*2,Sg=i=>{for(;i>Math.PI;)i-=jn;for(;i<-Math.PI;)i+=jn;return i},In=(i,t,e)=>i+(t-i)*e,zr=[10,20,35,55,80,120];function Rs(i){let t=0;for(let e of zr)i>=e&&t++;return t}var Or=class{constructor(t,e,n){this.sc=t,this.U=e,this.score=0,this.rand=Math.random;let s=(r,a,o,l,h)=>{let c=dg(r,l,h),u=new re(r,new oe({uniforms:e,vertexShader:n+a,fragmentShader:n+o,side:ye}));return u.frustumCulled=!1,t.scene.add(u),{geo:r,at:c,m:u}};this.D=s(pg(),mg,gg,16,[["iPos",4],["iPose",4],["iPose2",4],["iMisc",4]]),this.B=s(vg(),xg,_g,40,[["iPos",4],["iFly",4]]),this.K=s(yg(),Mg,bg,80,[["iPos",4],["iSwim",4]]),this.K.m.renderOrder=1,this.deer=[],this.flocks=[],this.koi=[],this.birdWait=8,this.obst=null,this.obstAt=-1}setHabitat(t){this.score=t;let e=Rs(t);for(;this.deer.length>e;)this.deer.pop();this.deer.length<e&&this.sc.land&&this.addDeer(e-this.deer.length)}reset(){this.deer=[],this.flocks=[],this.obst=null,this.findPonds(),this.setHabitat(this.score)}obstacles(){let t=performance.now();if(this.obst&&t-this.obstAt<2500)return this.obst;let e=new Map,n=(s,r,a)=>{let o=Math.floor(s)+","+Math.floor(r),l=e.get(o);l||e.set(o,l=[]),l.push(s,r,a)};for(let[s,r]of this.sc.plants.all()){let a=this.sc.species[s.sp],o=s.scale[r];n(s.pos[r*3],s.pos[r*3+2],a.shrub?.25+.35*o:.22+.12*o*Math.min(3,a.height))}for(let s of this.sc.rocks)for(let r=0;r<s.n;r++)s.scale[r]>.3&&n(s.pos[r*3],s.pos[r*3+2],s.scale[r]*.85);return this.obst=e,this.obstAt=t,e}blocked(t,e,n=.35){let s=this.obstacles(),r=Math.floor(t),a=Math.floor(e);for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++){let h=s.get(r+l+","+(a+o));if(h){for(let c=0;c<h.length;c+=3)if(Math.hypot(h[c]-t,h[c+1]-e)<h[c+2]+n)return!0}}return!1}walkable(t,e){let n=this.sc.at(t,e);return!!n&&n.templ>=0&&n.dOut===0&&n.sw>.08&&this.sc.slope(t,e)<.7}free(t,e,n){return this.walkable(t,e)&&!this.blocked(t,e,n)}openSpot(t,e,n,s,r=40){let a=this.rand;for(let o=0;o<r;o++){let l=a()*jn,h=n+(s-n)*Math.sqrt(a()),c=t+Math.cos(l)*h,u=e+Math.sin(l)*h;if(this.free(c,u,.5)&&this.sc.slope(c,u)<.45)return[c,u]}return null}addDeer(t){let e=this.sc.land.tiles,n=this.rand;for(let s=0;s<t;s++){let r=null;if(this.deer.length){let l=this.deer[Math.floor(n()*this.deer.length)];r=this.openSpot(l.x,l.z,1.5,5)}for(let l=0;!r&&l<30;l++){let h=e[Math.floor(n()*e.length)];r=this.openSpot(h.gx*32+16,h.gz*32+16,0,15,20)}if(!r)return;let a=this.deer.length,o=a===1?2:a===2||a===5?1:0;this.deer.push({x:r[0],z:r[1],yaw:n()*jn,kind:o,scale:o===1?.62:o===2?1.08:.95+n()*.08,state:"graze",t:2+n()*6,neck:1,lie:0,ph:n()*jn,stride:0,speed:0,head:0,headGoal:0,ear:0,earT:n()*3,nod:0,tail:0,run:0,pitch:0,tx:0,tz:0,stuck:0})}}decide(t,e){let n=this.rand(),s=this.herdCentre(t);if(t.state==="lie"){t.state="look",t.t=2+this.rand()*3;return}if(n<(e?.3:.07)&&t.state!=="walk"){t.state="lie",t.t=25+this.rand()*50;return}if(n<.45){t.state="graze",t.t=5+this.rand()*10;return}if(n<.65){t.state="look",t.t=2+this.rand()*4,t.headGoal=(this.rand()-.5)*1.6;return}let r=s?t.x*.4+s[0]*.6:t.x,a=s?t.z*.4+s[1]*.6:t.z,o=this.openSpot(r,a,2,9);o&&!this.nearEye(o[0],o[1],8)?(t.state="walk",t.tx=o[0],t.tz=o[1],t.t=30):(t.state="graze",t.t=4+this.rand()*6)}herdCentre(t){let e=0,n=0,s=0;for(let r of this.deer)r!==t&&(e+=r.x,n+=r.z,s++);return s?[e/s,n/s]:null}nearEye(t,e,n){if(this.tame)return!1;let s=this.sc.camera.position;return Math.hypot(s.x-t,s.z-e)<n&&s.y-this.sc.groundY(s.x,s.z)<8}step(t,e,n){let s=Math.atan2(t.tx-t.x,t.tz-t.z),r=.5+n*.25,a=null;for(let f of[0,.4,-.4,.8,-.8,1.2,-1.2,1.7,-1.7]){let p=s+f,g=t.x+Math.sin(p)*r,x=t.z+Math.cos(p)*r;if(this.free(g,x,.3*t.scale)){a=p;break}}if(a==null)return t.stuck+=e,t.speed=In(t.speed,0,e*4),t.stuck<1.5;t.stuck=0;let o=Sg(a-t.yaw),l=n>2?4:2.2;t.yaw+=Math.max(-l*e,Math.min(l*e,o));let h=n*Math.max(.15,Math.cos(Math.min(1.5,Math.abs(o))));t.speed=In(t.speed,h,e*3);let c=t.x+Math.sin(t.yaw)*t.speed*e,u=t.z+Math.cos(t.yaw)*t.speed*e;return this.free(c,u,.25*t.scale)?(t.x=c,t.z=u):t.speed=0,!0}updateDeer(t,e){let n=this.U.uNight.value>.6;for(let r of this.deer){if(r.state!=="run"&&r.lie<.5&&this.nearEye(r.x,r.z,5.5)){let u=this.sc.camera.position,f=Math.atan2(r.x-u.x,r.z-u.z),p=null;for(let g of[0,.5,-.5,1,-1,1.5,-1.5]){let x=r.x+Math.sin(f+g)*14,m=r.z+Math.cos(f+g)*14;if(this.walkable(x,m)){p=[x,m];break}}p&&(r.state="run",r.tx=p[0],r.tz=p[1],r.t=8)}else r.state==="lie"&&r.lie>.5&&this.nearEye(r.x,r.z,4)&&(r.state="look",r.t=1);r.t-=t;let a=0,o=0,l=0;r.state==="graze"?(a=1,Math.sin(e*.7+r.ph)>.92&&(o=.12)):r.state==="look"?(a=0,r.headGoal=Math.sin(e*.5+r.ph)*.8):r.state==="lie"?(l=1,a=.15,r.headGoal=Math.sin(e*.13+r.ph)*.9):r.state==="walk"?(o=.7,a=.05,Math.hypot(r.tx-r.x,r.tz-r.z)<.5&&(r.t=0)):r.state==="run"&&(o=4.2,a=0,Math.hypot(r.tx-r.x,r.tz-r.z)<1&&(r.t=0)),o>.3?this.step(r,t,o)||(r.t=0):o>0?(r.tx=r.x+Math.sin(r.yaw)*2,r.tz=r.z+Math.cos(r.yaw)*2,this.step(r,t,o)||(r.yaw+=t*.6)):r.speed=In(r.speed,0,t*5),r.lie>.05&&l<.5&&(r.speed=0),r.t<=0&&(r.state==="run"?(r.state="look",r.t=3+this.rand()*3,r.headGoal=0):this.decide(r,n)),r.neck=In(r.neck,a,t*2.2),r.lie=In(r.lie,l,t*1.1),r.head=In(r.head,r.state==="look"||r.state==="lie"?r.headGoal:0,t*2.5),r.run=In(r.run,r.state==="run"?1:0,t*5),r.stride=Math.min(1,r.speed/.7),r.ph+=t*(r.run>.5?r.speed*2.6:r.speed*7.5),r.earT-=t,r.earT<0&&(r.earT=1+this.rand()*5,r.ear=1),r.ear=In(r.ear,0,t*6),r.tail=.3*Math.max(0,Math.sin(e*9+r.ph))*(r.state==="graze"?1:0)+r.run*.9,r.nod=r.state==="graze"?.12*Math.sin(e*2.3+r.ph):0;let h=this.sc.groundY(r.x+Math.sin(r.yaw)*.4,r.z+Math.cos(r.yaw)*.4),c=this.sc.groundY(r.x-Math.sin(r.yaw)*.4,r.z-Math.cos(r.yaw)*.4);r.pitch=Math.atan2(c-h,.8)*.8+r.neck*.08+r.run*.05*Math.sin(r.ph*1)}let s=this.D.at;this.deer.forEach((r,a)=>{s.iPos.set([r.x,this.sc.groundY(r.x,r.z)-.02,r.z,r.yaw],a*4),s.iPose.set([r.neck,r.ph,r.stride,r.lie],a*4),s.iPose2.set([r.pitch,r.nod,r.tail,r.run],a*4),s.iMisc.set([r.head,r.ear,r.scale,r.kind],a*4)}),this.D.geo.instanceCount=this.deer.length;for(let r of["iPos","iPose","iPose2","iMisc"])this.D.geo.attributes[r].needsUpdate=!0}updateBirds(t,e,n){let s=this.U.uNight.value>.4,r=this.rand;if(this.birdWait-=t,this.birdWait<=0&&!s&&this.score>=3){let l=n>=6&&n<9||n>=16&&n<19,h=n>=11&&n<14,c=(l?35:h?80:60)*(this.score>=30?.6:1);this.birdWait=Math.max(12,c*(.2+1.6*r())),this.startFlock()}let a=0,o=this.B.at;for(let l of this.flocks){l.t+=t;let h=l.t*l.v,c=l.x0+l.dx*h-l.dz*Math.sin(l.t*l.bend)*4,u=l.z0+l.dz*h+l.dx*Math.sin(l.t*l.bend)*4,f=Math.atan2(l.dx,l.dz)+Math.cos(l.t*l.bend)*l.bend*.6,p=l.t%6>4.2;for(let g of l.b){if(a>=40)break;let x=Math.sin(l.t*.7+g.ph)*g.lag,m=g.ox*Math.cos(f)+(g.oz-x)*Math.sin(f),d=-g.ox*Math.sin(f)+(g.oz-x)*Math.cos(f);g.ph+=t*g.rate*(p?.15:1);let y=p?.12:Math.sin(g.ph)*.95;o.iPos.set([c+m,l.y+g.oy+Math.sin(l.t*1.3+g.ph)*.15,u+d,f],a*4),o.iFly.set([y,-Math.sin(l.t*l.bend)*l.bend*.5,l.scale,g.shade],a*4),a++}}this.flocks=this.flocks.filter(l=>l.t*l.v<l.len),this.B.geo.instanceCount=a,this.B.geo.attributes.iPos.needsUpdate=!0,this.B.geo.attributes.iFly.needsUpdate=!0}startFlock(){let t=this.rand,e=this.sc.cam,n=[20,8,18,20,16,8,5,3,2],s=t()*100,r=1;for(let y=0,_=0;y<9;y++)if(_+=n[y],s<_){r=y+1;break}this.score<10&&(r=Math.min(r,2));let a=-Math.sin(e.yaw),o=-Math.cos(e.yaw),l=6+30*t()*t(),h=e.tx+a*(l-e.dist*.5),c=e.tz+o*(l-e.dist*.5),u=t()<.5?1:-1,f=Math.atan2(o,a)+u*Math.PI/2+(t()-.5)*.8,p=Math.cos(f),g=Math.sin(f),x=70+e.dist,m=Math.max(this.sc.groundY(h,c),this.sc.surfaceY(h,c))+5+t()*9+e.dist*.15,d=[];for(let y=0;y<r;y++){let _=Math.ceil(y/2),v=y%2?1:-1;d.push({ox:_*.55*v+(t()-.5)*.2,oz:-_*.6+(t()-.5)*.2,oy:(t()-.5)*.4,ph:t()*jn,rate:15+t()*6,lag:t()<.2?.6:.1,shade:t()})}this.flocks.push({x0:h-p*x/2,z0:c-g*x/2,dx:p,dz:g,y:m,v:6+t()*3,t:0,len:x,bend:(t()-.5)*.25,scale:.9+t()*.3,b:d})}callBirds(){this.birdWait=0}findPonds(){let t=this.sc.land;if(this.koi=[],!t)return;let e=Math.ceil(t.NX*.5),n=Math.ceil(t.NZ*.5),s=new Uint8Array(e*n),r=this.rand,a=(o,l)=>{let h=this.sc.at(o,l);return!h||h.templ<0||h.sw>=-.05?!1:this.sc.surfaceY(o,l)-this.sc.groundY(o,l)>.32};for(let o=0;o<n;o++)for(let l=0;l<e;l++){if(s[o*e+l])continue;let h=t.x0+l+.5,c=t.z0+o+.5;if(s[o*e+l]=1,!a(h,c))continue;let u=[[l,o]],f=[[l,o]];for(;f.length&&u.length<4e3;){let[g,x]=f.pop();for(let[m,d]of[[1,0],[-1,0],[0,1],[0,-1]]){let y=g+m,_=x+d;y<0||_<0||y>=e||_>=n||s[_*e+y]||(s[_*e+y]=1,a(t.x0+y+.5,t.z0+_+.5)&&(u.push([y,_]),f.push([y,_])))}}if(u.length<8)continue;let p=Math.min(9,Math.max(2,Math.round(u.length/14)));for(let g=0;g<p&&this.koi.length<80;g++){let[x,m]=u[Math.floor(r()*u.length)];this.koi.push({x:t.x0+x+.5,z:t.z0+m+.5,yaw:r()*jn,turn:0,v:.25,vGoal:.3,ph:r()*jn,seed:r(),scale:.9+r()*.55,dep:.09+r()*.1,rest:0})}}this.deep=a}updateKoi(t){let e=this.rand,n=this.K.at,s=this.sc;this.koi.forEach((r,a)=>{r.turn+=(e()-.5)*t*2,r.turn*=Math.pow(.4,t),e()<t*.08&&(r.vGoal=e()<.25?.04:.2+e()*.35);let o=.45*r.scale+.3;if(!this.deep(r.x+Math.sin(r.yaw)*o,r.z+Math.cos(r.yaw)*o)){let u=this.deep(r.x+Math.sin(r.yaw+.9)*o,r.z+Math.cos(r.yaw+.9)*o);r.turn=(u?1:-1)*1.6,r.v*=.9}r.yaw+=r.turn*t,r.v=In(r.v,r.vGoal,t*.8);let l=r.x+Math.sin(r.yaw)*r.v*t,h=r.z+Math.cos(r.yaw)*r.v*t;this.deep(l,h)?(r.x=l,r.z=h):r.yaw+=2.5*t,r.ph+=t*(3+r.v*14);let c=Math.max(s.surfaceY(r.x,r.z)-r.dep,s.groundY(r.x,r.z)+.06);n.iPos.set([r.x,c,r.z,r.yaw],a*4),n.iSwim.set([r.ph,.4+r.v*1.6+Math.abs(r.turn)*.3,r.scale,r.seed],a*4)}),this.K.geo.instanceCount=this.koi.length,this.K.geo.attributes.iPos.needsUpdate=!0,this.K.geo.attributes.iSwim.needsUpdate=!0}update(t,e,n){this.sc.land&&(this.updateDeer(t,e),this.updateBirds(t,e,n),this.updateKoi(t))}count(){return{deer:this.deer.length,birds:this.flocks.reduce((t,e)=>t+e.b.length,0),koi:this.koi.length}}};var pl=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function ah(i){return Cs(i)}function Cs(i){let t=i>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function wg(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}var oh=new L(-.55,.62,-.45).normalize(),on=`
uniform float uTime; uniform vec3 uSun; uniform vec3 uSunCol; uniform vec3 uAmb; uniform vec3 uFogCol; uniform float uFog;
uniform vec2 uWind; uniform float uClipY; uniform float uSoft;
uniform sampler2D uShadow; uniform mat4 uShadowMat; uniform float uShadowOn; uniform float uShadowTexel; uniform float uDepthPass;
uniform vec3 uLampPos; uniform vec3 uLampCol; uniform float uNight; uniform vec3 uPlant;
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
// light: soft (smooth lambert, wrapped) or pixel (stepped bands)
vec3 shade(vec3 c, vec3 n, float ao, float sh){
  float d = max(dot(n, uSun), 0.0);
  float l = uSoft > 0.5 ? smoothstep(-0.25, 1.0, dot(n, uSun)) : min(1.0, floor(d * 3.0 + 0.7) / 3.0);   // soft wrap vs three hard bands
  l *= sh;
  float sky = 0.6 + 0.4 * n.y;
  return c * (uAmb * sky * (0.7 + 0.3 * ao) + uSunCol * l);
}
float bayer(vec2 p){ vec2 q = mod(floor(p), 4.0);
  int i = int(q.x) + int(q.y) * 4;
  int m[16] = int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5);
  return (float(m[i]) + 0.5) / 16.0; }
// sun (or moon) shadow from the shadow map: one hard sample (pixel light) or a soft 3x3 filter
float shadowAt(vec3 wp, vec3 n){
  if (uShadowOn < 0.5) return 1.0;
  vec4 p = uShadowMat * vec4(wp + n * 0.08, 1.0); vec3 q = p.xyz / p.w;
  if (q.x < 0.0 || q.x > 1.0 || q.y < 0.0 || q.y > 1.0 || q.z > 1.0) return 1.0;
  float b = 0.0009, s = 0.0;
  if (uSoft < 0.5) s = step(q.z - b, texture2D(uShadow, q.xy).r);
  else { for (int i = -1; i <= 1; i++) for (int j = -1; j <= 1; j++) s += step(q.z - b, texture2D(uShadow, q.xy + vec2(i, j) * uShadowTexel * 1.3).r); s /= 9.0; }
  float edge = smoothstep(0.0, 0.1, min(min(q.x, 1.0 - q.x), min(q.y, 1.0 - q.y)));
  return mix(1.0, s, edge);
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
`,ji=2048,ge=.5,Qi=16;function Eg(i){let t=i.tiles(),e=1e9,n=1e9,s=-1e9,r=-1e9;for(let E of t)e=Math.min(e,E.gx),n=Math.min(n,E.gz),s=Math.max(s,E.gx),r=Math.max(r,E.gz);let a=e*32-Qi,o=n*32-Qi,l=Math.round(((s-e+1)*32+2*Qi)/ge)+1,h=Math.round(((r-n+1)*32+2*Qi)/ge)+1,c=i.sample(a,o,l,h,ge),u=l*h,f=new Float32Array(u),p=new Float32Array(u),g=new Int8Array(u),x=new Float32Array(u),m=new Map(t.map(E=>[E.i,E.templ]));for(let E=0;E<h;E++)for(let A=0;A<l;A++){let R=E*l+A,S=i.tileAt(a+A*ge,o+E*ge);g[R]=S>=0?m.get(S):-1}let d=new Int32Array(u);for(let E=0;E<u;E++)x[E]=g[E]>=0?0:1e9,d[E]=E;let y=ge,_=ge*1.414,v=(E,A,R)=>{x[A]+R<x[E]&&(x[E]=x[A]+R,d[E]=d[A])};for(let E=0;E<h;E++)for(let A=0;A<l;A++){let R=E*l+A;A>0&&v(R,R-1,y),E>0&&(v(R,R-l,y),A>0&&v(R,R-l-1,_),A<l-1&&v(R,R-l+1,_))}for(let E=h-1;E>=0;E--)for(let A=l-1;A>=0;A--){let R=E*l+A;A<l-1&&v(R,R+1,y),E<h-1&&(v(R,R+l,y),A<l-1&&v(R,R+l+1,_),A>0&&v(R,R+l-1,_))}let C=1e9;for(let E=0;E<u;E++)g[E]>=0&&(C=Math.min(C,c[E*5]));for(let E=0;E<u;E++){let A=c[E*5],R=c[E*5+2];if(g[E]<0){let b=d[E],P=pl(0,Qi*.8,x[E]),z=E%l,F=E/l|0,G=Math.sin(z*.9)*Math.sin(F*.7)+.5*Math.sin(z*2.3+F*1.7);A=Math.max(c[b*5],C)*(1-P)+(C-7)*P+G*.5*P*(1-P)*4,R=Math.max(1,c[b*5+2]),c[E*5]=A,c[E*5+2]=R,c[E*5+1]=c[b*5+1],c[E*5+3]=Math.max(1,c[b*5+3]),c[E*5+4]=Math.max(c[b*5+4],P*.8)}p[E]=A;let S=A;R<0?S-=Math.min(2.4,.12+.62*-R):R<.3&&(S-=.08*(1-R/.3)),f[E]=S}return{tiles:t,x0:a,z0:o,NX:l,NZ:h,S:c,H:f,surf:p,templ:g,dOut:x,minTileH:C}}function Tg(i,t,e,n){let{NX:s,NZ:r}=i,a=t[n*s+Math.max(0,e-1)],o=t[n*s+Math.min(s-1,e+1)],l=t[Math.max(0,n-1)*s+e],h=t[Math.min(r-1,n+1)*s+e];return new L(a-o,4*ge,l-h).normalize()}function Ag(i,t){let{NX:e,NZ:n,x0:s,z0:r,S:a,H:o,templ:l,dOut:h}=i,c=e*n,u=new Float32Array(c*3),f=new Float32Array(c*3),p=new Float32Array(c*4),g=new Float32Array(c*3);for(let y=0;y<n;y++)for(let _=0;_<e;_++){let v=y*e+_;u.set([s+_*ge,o[v],r+y*ge],v*3);let C=Tg(i,o,_,y);f.set([C.x,C.y,C.z],v*3),p.set([a[v*5+1],a[v*5+2],a[v*5+3],a[v*5+4]],v*4),g.set([l[v],h[v],a[v*5]],v*3)}let x=[];for(let y=0;y<n-1;y++)for(let _=0;_<e-1;_++){let v=y*e+_;Math.min(h[v],h[v+1],h[v+e],h[v+e+1])>Qi-.5||x.push(v,v+e,v+1,v+1,v+e,v+e+1)}let m=new Me;m.setAttribute("position",new fe(u,3)),m.setAttribute("normal",new fe(f,3)),m.setAttribute("aGround",new fe(p,4)),m.setAttribute("aExt",new fe(g,3)),m.setIndex(x);let d=new oe({uniforms:t,vertexShader:`
      attribute vec4 aGround; attribute vec3 aExt;
      varying vec4 vG; varying vec3 vE; varying vec3 vN; varying vec3 vW; varying float vD;
      void main(){ vG = aGround; vE = aExt; vN = normal; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
        vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:on+`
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
        float n = h21(floor(w * 10.0)) - 0.5;                   // fine speckle, 1/10 unit
        float n2 = vnoise(w * 1.3) - 0.5;                       // soft mottling
        vec3 N = normalize(vN);
        // fine relief: tiny bumps light and shade the ground (no geometry)
        vec2 e = vec2(0.17, 0.0);
        float b0 = vnoise(w * 3.1), bx = vnoise((w + e.xy) * 3.1), bz = vnoise((w + e.yx) * 3.1);
        N = normalize(N + vec3(b0 - bx, 0.0, b0 - bz) * 0.35);
        float slope = 1.0 - N.y;
        vec3 g1 = hexc(4161333.0), g2 = hexc(7908934.0), dry = hexc(11120732.0), alp = hexc(7309898.0);
        vec3 a = mix(g1, g2, clamp(ptch + n2 * 0.4, 0.0, 1.0));
        a = mix(a, dry, clamp((h - 4.0) * 0.18, 0.0, 1.0) * 0.5);
        a = mix(a, alp, clamp((h - 8.0) * 0.3, 0.0, 1.0) * 0.6);
        // grass blades: darker and lighter flecks, brighter where a gust bends them
        float bl = h21(floor(w * 14.0));
        a *= 0.9 + 0.2 * bl;
        float gst = gust(w);
        a += vec3(0.05, 0.07, 0.02) * gst * (0.5 + bl) * step(soil, 0.2);
        if (tmpl == 7.0 && soil < 0.0) soil = 0.0;                // round a marsh: wet grass, not sand
        // dirt between grass and rock, then gravel, then rock strata with ledges
        float dirtK = smoothstep(0.05, 0.35, soil + slope * 0.6 + n2 * 0.25);
        a = mix(a, mix(hexc(7034436.0), hexc(9205338.0), bl), dirtK * 0.55);
        float gravel = smoothstep(0.2, 0.5, soil + n2 * 0.3);
        if (gravel > 0.0 && h21(floor(w * 7.0) + 3.0) < gravel * 0.7) a = mix(hexc(8027246.0), hexc(11120796.0), h21(floor(w * 7.0)));
        if (soil > 0.35) {
          float band = h * 1.35 + ptch * 1.6 + n2 * 0.4; band = fract(band);
          vec3 r0 = band < 0.5 ? hexc(7301986.0) : hexc(6252144.0), r1 = band < 0.5 ? hexc(11774876.0) : hexc(10397358.0);
          vec3 rock = mix(r0, r1, clamp(h21(floor(w * 5.0)) * 0.7 + n * 0.4 + 0.15, 0.0, 1.0));
          if (band > 0.45 && band < 0.55) rock *= 0.7;              // ledges between layers
          a = mix(a, rock, smoothstep(0.35, 0.75, soil));
        }
        if (soil < 0.0) a = mix(a, mix(hexc(13500300.0), hexc(15129780.0), n + 0.5), clamp(-soil * 1.6, 0.0, 1.0));   // sand
        // snow above the snow line, steep rock stays bare
        float sn = smoothstep(14.1, 15.0, h + h21(floor(w * 1.7)) * 0.9 + ptch * 0.8 - 0.8) * (1.0 - smoothstep(0.55, 0.9, soil));
        a = mix(a, mix(hexc(14673646.0), hexc(16514303.0), clamp(ptch + n, 0.0, 1.0)), sn);
        // banks and paths
        if (sw < 0.18 && sw > -0.05) a = soil < -0.3 ? mix(hexc(11049584.0), hexc(12760202.0), n + 0.5) : mix(hexc(5918262.0), hexc(9077862.0), clamp(n * 1.6 + 0.5, 0.0, 1.0));
        if (sp < 0.22 + n * 0.07 && sw > 0.0) a = (tmpl == 0.0 || tmpl == 3.0 || tmpl == 4.0 || tmpl == 6.0) ? slab(w, n) : mix(hexc(9664335.0), hexc(11966060.0), clamp(ptch * 0.6 + n + 0.3, 0.0, 1.0));
        else if (sp < 0.33 && sw > 0.0) a = mix(a, hexc(9407058.0), 0.45);
        // the freshly dug spot of the new tree
        float pd = length(w - uPlant.xy) / uPlant.z;
        if (pd < 1.0 + n * 0.25) a = mix(hexc(6244410.0), hexc(8019534.0), clamp(n + 0.5 - pd * 0.4, 0.0, 1.0));
        // under water: wet, darker bed with pebbles
        if (sw < 0.0) a = mix(a, mix(hexc(6250066.0), hexc(9474170.0), h21(floor(w * 5.0))), 0.6) * 0.85;
        // background land round the tiles: duller, then cloud
        if (tmpl < 0.0) a = mix(a, mix(hexc(5991248.0), hexc(7635039.0), ptch), 0.55);
        vec3 c = shade(a, N, 1.0, shadowAt(vW, normalize(vN))) + a * lampAt(vW, N, gl_FragCoord.xy);
        float cloud = smoothstep(1.0, 9.0, dout + (vnoise(w * 0.35 + uTime * 0.02) - 0.5) * 6.0);
        c = mix(c, uFogCol * 1.03, cloud);
        gl_FragColor = vec4(fogit(c, vD), 1.0);
      }`});return new re(m,d)}function Rg(i,t){let{NX:e,NZ:n,x0:s,z0:r,S:a,H:o,surf:l}=i,h=e*n,c=new Float32Array(h*3),u=new Float32Array(h*4);for(let m=0;m<n;m++)for(let d=0;d<e;d++){let y=m*e+d,_=a[y*5+2],v=_<0?l[y]:l[y]-.06,C=l[m*e+Math.max(0,d-1)],E=l[m*e+Math.min(e-1,d+1)],A=l[Math.max(0,m-1)*e+d],R=l[Math.min(n-1,m+1)*e+d],S=C-E,b=A-R,P=Math.hypot(S,b);c.set([s+d*ge,v,r+m*ge],y*3),u.set([Math.max(0,l[y]-o[y]),_,P>.001?S/P*Math.min(1,P*3):0,P>.001?b/P*Math.min(1,P*3):0],y*4)}let f=[];for(let m=0;m<n-1;m++)for(let d=0;d<e-1;d++){let y=m*e+d;Math.min(a[y*5+2],a[(y+1)*5+2],a[(y+e)*5+2],a[(y+e+1)*5+2])>=0||f.push(y,y+e,y+1,y+1,y+e,y+e+1)}let p=new Me;p.setAttribute("position",new fe(c,3)),p.setAttribute("aW",new fe(u,4)),p.setIndex(f);let g=new oe({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 aW; uniform mat4 uReflMat;
      varying vec4 vA; varying vec3 vW; varying float vD; varying vec4 vR;
      void main(){ vA = aW; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vR = uReflMat * w;
        vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:on+`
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
        if (length(flow) > 0.45 && h21(floor(fp * 5.0)) > 0.55) { c = vec3(0.93, 0.97, 0.98) * (uAmb * 1.1 + uSunCol * 0.9); a = 0.95; }
        gl_FragColor = vec4(fogit(c, vD), a);
      }`}),x=new re(p,g);return x.renderOrder=2,x}function Cg(i,t){let e=new mi(4e3,4e3,1,1);e.rotateX(-Math.PI/2);let n=new oe({uniforms:t,transparent:!1,vertexShader:"varying vec3 vW; varying float vD; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }",fragmentShader:on+`varying vec3 vW; varying float vD;
      void main(){
        if (vW.y < uClipY) discard;
        vec2 p = vW.xz * 0.04 + vec2(uTime * 0.01, uTime * 0.004);
        float c = vnoise(p) * 0.6 + vnoise(p * 2.7) * 0.3 + vnoise(p * 6.1) * 0.1;
        vec3 col = mix(uFogCol * 0.86, uFogCol * 1.06, smoothstep(0.35, 0.75, c));
        col = mix(col, uSunCol * 0.5 + uFogCol * 0.6, smoothstep(0.7, 0.9, c) * 0.4);
        gl_FragColor = vec4(fogit(col, vD * 0.6), 1.0);
      }`}),s=new re(e,n);return s.position.set(i.x0+i.NX*ge/2,i.minTileH-1.4,i.z0+i.NZ*ge/2),s.renderOrder=0,s}function Pg(i){let t=new bs(900,32,16),e=new oe({uniforms:i,side:Ce,depthWrite:!1,vertexShader:"varying vec3 vP; void main(){ vP = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`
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
        gl_FragColor = vec4(c, 1.0); }`}),n=new re(t,e);return n.frustumCulled=!1,n.renderOrder=-1,n}var Br=38*Math.PI/180,Hr=new L(0,Math.sin(Br),Math.cos(Br)),lh=new L(0,.27,0).addScaledVector(Hr,.05),ts=lh.clone().addScaledVector(Hr,.115);function Ig(i){let t=new Xn,e=new Ot(.13,.14,.15),n=new Ot(.46,.45,.42),s=new Ot(1,.86,.62),r=(x,m,d)=>new ne().makeTranslation(x,m,d).multiply(new ne().makeRotationX(Math.PI/2-Br)),a=lh,o=ts,h=[[new Jn(.018,.012,.3,6),e,dl(0,.1,0),0],[new bs(.035,8,6),n,dl(0,.255,0),0],[new Jn(.068,.058,.22,16),e,r(a.x,a.y,a.z),0],[new Jn(.074,.074,.025,16),n,r(o.x,o.y,o.z).multiply(dl(0,-.012,0)),0],[new Jn(.058,.058,.006,16),s,r(o.x,o.y,o.z),1]].map(([x,m,d,y])=>{let _=x.toNonIndexed();_.applyMatrix4(d),_.computeVertexNormals();let v=_.attributes.position.count,C=new Float32Array(v*3),E=new Float32Array(v);for(let A=0;A<v;A++)C.set([m.r,m.g,m.b],A*3),E[A]=y;return _.setAttribute("color",new fe(C,3)),_.setAttribute("glow",new fe(E,1)),_}),c=Lg(h),u=new re(c,new oe({uniforms:i,vertexShader:`attribute vec3 color; attribute float glow; varying vec3 vC; varying vec3 vN; varying float vG; varying vec3 vW; varying float vD;
      void main(){ vC = color; vG = glow; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:on+`uniform float uLampOn; varying vec3 vC; varying vec3 vN; varying float vG; varying vec3 vW; varying float vD;
      void main(){ if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
        vec3 N = normalize(vN), c = shade(vC, N, 1.0, 1.0);
        c += vC * 0.6 * uLampCol * max(N.z, 0.0) * 0.3;                    // the lamp's own spill on its pole
        if (vG > 0.5) c = mix(vC * 0.35, vec3(1.0, 0.95, 0.82), uLampOn);   // the glowing face
        gl_FragColor = vec4(fogit(c, vD), 1.0); }`}));t.add(u);let f=new re(new mi(1.6,1.6),new oe({uniforms:i,transparent:!0,depthWrite:!1,blending:gs,vertexShader:"varying vec2 vU; void main(){ vU = uv * 2.0 - 1.0; vec4 c = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); c.xy += position.xy; gl_Position = projectionMatrix * c; }",fragmentShader:`uniform vec3 uLampCol; uniform float uDepthPass; uniform float uSoft; varying vec2 vU;
      float bayer(vec2 p){ vec2 q = mod(floor(p), 4.0); int i = int(q.x) + int(q.y) * 4; int m[16] = int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5); return (float(m[i]) + 0.5) / 16.0; }
      void main(){ if (uDepthPass > 0.5) discard; float r = length(vU); float a = pow(max(0.0, 1.0 - r), 2.2) * 0.55;
        if (uSoft < 0.5) a = floor(a * 5.0 + bayer(gl_FragCoord.xy)) / 5.0;
        gl_FragColor = vec4(uLampCol * a * 0.6, 1.0); }`}));f.position.copy(ts).addScaledVector(Hr,.03),f.scale.setScalar(.45),f.renderOrder=5,t.add(f);let p=new Jn(.55,.05,1.6,24,1,!0);p.translate(0,.8,0),p.applyMatrix4(new ne().makeTranslation(ts.x,ts.y,ts.z).multiply(new ne().makeRotationX(Math.PI/2-Br)));let g=new re(p,new oe({uniforms:i,transparent:!0,depthWrite:!1,blending:gs,side:ye,vertexShader:"varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vN = normalize(normalMatrix * normal); vec4 v = modelViewMatrix * vec4(position, 1.0); vV = normalize(-v.xyz); gl_Position = projectionMatrix * v; }",fragmentShader:`uniform vec3 uLampCol; uniform float uDepthPass; varying float vY; varying vec3 vN; varying vec3 vV;
      void main(){ if (uDepthPass > 0.5) discard; float rim = pow(abs(dot(normalize(vN), vV)), 2.0);
        float a = rim * pow(1.0 - vY, 1.3) * 0.11; gl_FragColor = vec4(uLampCol * a, 1.0); }`}));return g.renderOrder=4,t.add(g),t.visible=!1,t}function Lg(i){let t=i.reduce((n,s)=>n+s.attributes.position.count,0),e=new Me;for(let n of Object.keys(i[0].attributes)){let s=i[0].attributes[n].itemSize,r=new Float32Array(t*s),a=0;for(let o of i)r.set(o.attributes[n].array,a),a+=o.attributes[n].array.length;e.setAttribute(n,new fe(r,s))}return e}function Dg(i,t,e,n,s,r){let a=i.index?i.toNonIndexed():i;s&&a.applyMatrix4(s),a.computeVertexNormals();let o=a.attributes.position.count,l=new Float32Array(o*3),h=new Float32Array(o);for(let c=0;c<o;c++){let u=r?r(a,c):t;l.set([u.r,u.g,u.b],c*3);let f=a.attributes.position.getY(c);h[c]=n==null?0:Math.max(0,(f-e)/(n-e))}return a.setAttribute("color",new fe(l,3)),a.setAttribute("sway",new fe(h,1)),a}var dl=(i,t,e,n=1,s=1,r=1)=>new ne().compose(new L(i,t,e),new un,new L(n,s,r)),Av=new Ot(.36,.26,.19);function Ug(i,t){let e=new Rr(1,2),n=Cs(i),s=e.attributes.position,r=.85+n()*.5,a=.8+n()*.45,o=.5+n()*.3,l=.35+n()*.3,h=.2+n()*.35,c=[n()*9,n()*9,n()*9],u=new L,f=(y,_,v)=>Math.sin(y*2.1+c[0])*Math.sin(_*2.3+c[1])*Math.sin(v*1.9+c[2])*.6+Math.sin(y*4.7+c[1])*Math.sin(v*5.1+c[2])*.25;for(let y=0;y<s.count;y++){u.fromBufferAttribute(s,y);let _=1+.22*f(u.x,u.y,u.z),v=u.x*_*r,C=u.y*_*o,E=u.z*_*a;C>h*o+.2&&(C=h*o+.2+(C-h*o-.2)*l),C<-.1&&(C=-.1+(C+.1)*.25),s.setXYZ(y,v,C,E)}let p=.48+n()*.1,g=n()*.04,x=new Ot(.4,.52,.25),m=new Ot(.7,.69,.55);return Dg(e,null,0,null,null,(y,_)=>{let v=y.attributes.position,C=Math.floor(_/3)*3,E=C/3,A=new L().fromBufferAttribute(v,C),R=new L().fromBufferAttribute(v,C+1),S=new L().fromBufferAttribute(v,C+2),b=R.clone().sub(A).cross(S.clone().sub(A)).normalize(),P=(A.y+R.y+S.y)/3,z=wg(E,i,3),F=p*(.93+z*.12)+.08*Math.max(0,b.y)-.06*Math.max(0,-P*4),G=new Ot(F+g,F+g*.6,F-.01);return t&&b.y>.5&&z<.75?G.lerp(x,.55+.35*b.y):b.y>.2&&z>.88&&G.lerp(m,.6),G})}var Ng=`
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
}`,Fg=`
varying vec3 vC; varying vec3 vN; varying float vD; varying float vFade; varying float vAo; varying vec3 vW;
void main(){
  if (vW.y < uClipY) discard;
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  if (vFade < 0.999 && bayer(gl_FragCoord.xy) > vFade) discard;   // see-through by pixel dither
  vec3 N = normalize(vN);
  vec3 c = shade(vC, N, vAo, shadowAt(vW, N)) + vC * lampAt(vW, N, gl_FragCoord.xy);
  gl_FragColor = vec4(fogit(c, vD), 1.0);
}`,ml=class{constructor(t,e,n){let s=new Ze;for(let a of["position","normal","color","sway"])s.setAttribute(a,t.attributes[a]);this.cap=n,this.pos=new Float32Array(n*3),this.scale=new Float32Array(n),this.rot=new Float32Array(n),this.tint=new Float32Array(n*3),this.fade=new Float32Array(n).fill(1);let r=(a,o)=>{let l=new ze(a,o);return l.setUsage(Pn),l};s.setAttribute("iPos",r(this.pos,3)),s.setAttribute("iScale",r(this.scale,1)),s.setAttribute("iRot",r(this.rot,1)),s.setAttribute("iTint",r(this.tint,3)),s.setAttribute("iFade",r(this.fade,1)),s.instanceCount=0,this.geo=s,this.n=0,this.mesh=new re(s,new oe({uniforms:e,vertexShader:on+Ng,fragmentShader:on+Fg})),this.mesh.frustumCulled=!1}add(t,e,n,s,r,a){if(this.n>=this.cap)return-1;let o=this.n++;return this.pos.set([t,e,n],o*3),this.scale[o]=s,this.rot[o]=r,this.tint.set(a,o*3),this.fade[o]=1,this.geo.instanceCount=this.n,this.dirty(),o}dirty(){for(let t of["iPos","iScale","iRot","iTint","iFade"])this.geo.attributes[t].needsUpdate=!0}},kr=class{constructor(t,e){this.canvas=t,this.core=e,this.renderer=new Tr({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=Kn,this.scene=new Ms,this.camera=new Ee(42,1,.1,2e3),this.reflCam=new Ee(42,1,.1,2e3),this.reflRT=new Xe(64,64,{minFilter:Ge,magFilter:Ge}),this.U={uTime:{value:0},uSun:{value:oh.clone()},uSunCol:{value:new Ot(1,.95,.85).multiplyScalar(.72)},uAmb:{value:new Ot(.5,.56,.66)},uFogCol:{value:new Ot(.8,.88,.95)},uFog:{value:.0038},uWind:{value:new Kt(.8,.6)},uClipY:{value:-1e9},uSoft:{value:0},uSkyTop:{value:new Ot(.27,.52,.88)},uSkyHor:{value:new Ot(.8,.88,.95)},uRefl:{value:this.reflRT.texture},uReflMat:{value:new ne},uReflOn:{value:1},uShadow:{value:null},uShadowMat:{value:new ne},uShadowOn:{value:1},uShadowTexel:{value:1/ji},uDepthPass:{value:0},uLampPos:{value:new L},uPlant:{value:new L(1e6,1e6,.5)},uLampCol:{value:new Ot(0,0,0)},uLampOn:{value:0},uNight:{value:0},uSunDir:{value:oh.clone()},uMoonDir:{value:new L(.3,.5,.8).normalize()}};let n=new Yi(ji,ji);n.type=Rn,n.minFilter=n.magFilter=Ie,this.shadowRT=new Xe(ji,ji,{depthTexture:n,depthBuffer:!0}),this.U.uShadow.value=n,this.blank=new Ar(new Uint8Array([255,255,255,255]),1,1),this.blank.needsUpdate=!0,this.sunCam=new ys(-50,50,50,-50,1,500),this.lamp=Ig(this.U),this.lampK=0,this.lampWant=0,this.scene.add(Pg(this.U)),this.scene.add(this.lamp),this.plants=new Ur(e,this.U,this.scene,on),this.species=this.plants.species,this.flowers=new As(e,this.U,this.scene,on),this.grass=new Nr(this.U,this.scene,on),this.life=new Or(this,this.U,on),this.hours=12,this.rocks=[0,1,2,3,4,5].map(s=>{let r=new ml(Ug(s*7+3,s<3),this.U,1500);return this.scene.add(r.mesh),r}),this.cam={tx:0,tz:0,ty:0,yaw:.7,pitch:.5,dist:60},this.goal={...this.cam},this.occlude=!1,this.windA=Math.random()*6.28}setWorld(t=!1){if(this.land)for(let r of this.land.meshes)this.scene.remove(r),r.geometry.dispose();let e=performance.now(),n=Eg(this.core);n.meshes=[Ag(n,this.U),Rg(n,this.U),Cg(n,this.U)];for(let r of n.meshes)this.scene.add(r);this.land=n;for(let r of this.rocks)r.n=0,r.geo.instanceCount=0;this.scatterRocks(),this.flowers.n=0,this.scatterWildflowers(),this.life.reset(),this.buildMs=performance.now()-e;let s=n.tiles[0];s&&!t&&(Object.assign(this.goal,{tx:s.gx*32+16,tz:s.gz*32+16}),Object.assign(this.cam,{tx:s.gx*32+16,tz:s.gz*32+16}))}sampleGrid(t,e,n){let s=this.land;if(!s)return 0;let r=Math.min(s.NX-1.001,Math.max(0,(e-s.x0)/ge)),a=Math.min(s.NZ-1.001,Math.max(0,(n-s.z0)/ge)),o=Math.floor(r),l=Math.floor(a),h=r-o,c=a-l,u=s.NX,f=t[l*u+o],p=t[l*u+o+1],g=t[(l+1)*u+o],x=t[(l+1)*u+o+1];return(f+(p-f)*h)*(1-c)+(g+(x-g)*h)*c}groundY(t,e){return this.sampleGrid(this.land.H,t,e)}surfaceY(t,e){return this.sampleGrid(this.land.surf,t,e)}at(t,e){let n=this.land,s=Math.round((t-n.x0)/ge),r=Math.round((e-n.z0)/ge);if(s<0||r<0||s>=n.NX||r>=n.NZ)return null;let a=r*n.NX+s;return{patch:n.S[a*5+1],sw:n.S[a*5+2],sp:n.S[a*5+3],soil:n.S[a*5+4],templ:n.templ[a],dOut:n.dOut[a]}}slope(t,e){return Math.hypot(this.groundY(t+.6,e)-this.groundY(t-.6,e),this.groundY(t,e+.6)-this.groundY(t,e-.6))/(2*.6)}scatterRocks(){let t=this.land,e=Cs(911),n=[1.4,1,.5,.5,1.4,.35,1.8,.25];for(let s of t.tiles){let r=n[s.templ]??1;for(let a=0;a<2600;a++){let o=s.gx*32+e()*32,l=s.gz*32+e()*32,h=this.at(o,l);if(!h||h.templ<0||h.sw<-.3||h.sp<.5)continue;let c=this.slope(o,l);if(c>.9)continue;let u=Math.max(0,h.soil)+Math.max(0,c-.35),f=(u>.25?.008+u*.03:.0012)*r,p=h.sw>-.3&&h.sw<.35;if(p&&(f+=.035*r),e()>f)continue;let g=u>.6&&e()<.2?1.2+e()*1:.25+e()*(u>.25?.8:.45),x=p?.12+e()*.22:g,m=x*(.2+e()*.2+c*.5),d=this.rocks[(s.biome===2?3:0)+Math.floor(e()*3)],y=.92+e()*.16;d.add(o,this.groundY(o,l)-m,l,x,e()*6.28,[y,y,y])}}}clearGarden(){if(this.garden)for(let t of this.garden.values())this.dropEntry(t);this.garden=new Map}dropEntry(t){if(t.h&&this.plants.remove(t.h),t.fl){for(let e of t.fl)e>=0&&(this.flowers.show[e]=0);this.flowers.geo.attributes.iShow.needsUpdate=!0}}syncGarden(t){this.garden||(this.garden=new Map);let e=new Set,n=s=>s*s*(3-2*s);for(let s of t){e.add(s.id);let r=this.garden.get(s.id),a=s.grow>=255?1:Math.min(1,s.grow/254);if(r&&(r.sp!==s.sp||r.flower!==!!(s.flags&1))&&(this.dropEntry(r),this.garden.delete(s.id),r=null),!r){let o=l=>{let h=s.seed*2654435761+l*40503+s.id*97>>>0;return h=Math.imul(h^h>>>15,2246822519)>>>0,((h^h>>>13)>>>0)/4294967296};if(r={sp:s.sp,flower:!!(s.flags&1),size:s.size,g:-1},r.flower){let l=this.core.patchSize(s.sp,s.minutes,s.seed),h=Math.round(l.n),c=Math.max(1,Math.floor(h/8)),u=ah(s.seed*31+7),f=(p,g)=>this.groundY(p,g);r.fl=this.flowers.patch(s.sp,s.x,s.z,l.r,h-2*c,f,u);for(let p=0;p<2;p++){let g=o(10+p)*6.2832,x=l.r*.35,m=this.core.flowerMix(s.sp,p+s.seed%3);r.fl.push(...this.flowers.patch(m,s.x+Math.cos(g)*x,s.z+Math.sin(g)*x,l.r*.7,c,f,u))}for(let p=r.fl.length-1;p>0;p--){let g=Math.floor(o(100+p)*(p+1));[r.fl[p],r.fl[g]]=[r.fl[g],r.fl[p]]}}else{let l=.93+o(2)*.14;r.h=this.plants.add(s.sp,s.x,this.groundY(s.x,s.z)-.03,s.z,.01,o(1)*6.2832,[l,l*(.97+o(3)*.06),l],s.seed%3)}this.garden.set(s.id,r)}if(r.growing=!!(s.flags&128),Math.abs(r.g-a)>1e-4&&(r.g=a,r.h&&(r.h.g.scale[r.h.i]=r.size*(.18+.82*n(a)),r.h.g.geo.attributes.iScale.needsUpdate=!0),r.fl)){let o=this.flowers,l=r.fl.length;r.fl.forEach((h,c)=>{h>=0&&(o.show[h]=Math.max(0,Math.min(1,a*l*1.15-c)))}),o.geo.attributes.iShow.needsUpdate=!0}}for(let[s,r]of this.garden)e.has(s)||(this.dropEntry(r),this.garden.delete(s))}gardenCount(){let t=0,e=0;if(this.garden)for(let n of this.garden.values())n.flower?e++:t++;return{trees:t,patches:e}}areaCentre(t,e){let n=this.land.tiles.find(s=>s.i===t);return n?{x:n.gx*32+(e%10+.5)*3.2,z:n.gz*32+(Math.floor(e/10)+.5)*3.2,t:n}:null}areaAt(t,e){let n=this.core.tileAt(t,e);if(n<0)return null;let s=this.land.tiles.find(o=>o.i===n),r=Math.max(0,Math.min(9,Math.floor((t-s.gx*32)/3.2))),a=Math.max(0,Math.min(9,Math.floor((e-s.gz*32)/3.2)));return{tile:n,area:a*10+r,t:s}}thumb(t,e,n=!1){if(!this.th){let _=new Ms,v=new Xe(72,72),C=document.createElement("canvas");C.width=C.height=72,this.th={sc:_,rt:v,cv:C,cam:new Ee(30,1,.02,100),px:72,flowers:null,cache:new Map}}let r=this.th,a=t+":"+e+(n?":s":"");if(r.cache.has(a))return r.cache.get(a);for(;r.sc.children.length;)r.sc.remove(r.sc.children[0]);let o;if(t==="flower")r.flowers||(r.flowers=new As(this.core,this.U,r.sc,on,64)),r.flowers.n=0,r.sc.add(r.flowers.mesh),r.flowers.patch(e,0,0,.16,9,()=>0,ah(e+5)),o=Math.max(.25,this.flowers.kinds[e].height*1.25);else{let _=this.species[e],v=new Ts(this.plants.geometry(e,0),this.plants.material(e),1);v.add(0,0,0,1,.7,[1,1,1]),r.sc.add(v.mesh),o=_.height}let l=this.U,h={},c={uShadowOn:0,uFog:0,uClipY:-1e9,uNight:0};for(let _ in c)h[_]=l[_].value,l[_].value=c[_];let u=["uSun","uSunCol","uAmb","uLampCol"].map(_=>[_,l[_].value.clone()]);l.uSun.value.set(-.5,.75,.45).normalize(),l.uSunCol.value.setRGB(.72,.68,.61),l.uAmb.value.setRGB(.5,.56,.66),l.uLampCol.value.setRGB(0,0,0),r.cam.position.set(0,o*.62,o*2.5+.3),r.cam.lookAt(0,o*.5,0),r.cam.updateMatrixWorld();let f=this.renderer,p=new Ot;f.getClearColor(p);let g=f.getClearAlpha();f.setClearColor(0,0),f.setRenderTarget(r.rt),f.clear(),f.render(r.sc,r.cam);let x=new Uint8Array(r.px*r.px*4);f.readRenderTargetPixels(r.rt,0,0,r.px,r.px,x),f.setRenderTarget(null),f.setClearColor(p,g);for(let _ in h)l[_].value=h[_];for(let[_,v]of u)l[_].value.copy(v);let m=r.cv.getContext("2d"),d=m.createImageData(r.px,r.px);for(let _=0;_<r.px;_++)d.data.set(x.subarray((r.px-1-_)*r.px*4,(r.px-_)*r.px*4),_*r.px*4);if(n)for(let _=0;_<d.data.length;_+=4)d.data[_+3]&&(d.data[_]=d.data[_+1]=d.data[_+2]=255,d.data[_+3]=40);m.putImageData(d,0,0);let y=r.cv.toDataURL();return r.cache.set(a,y),y}kindsFor(t,e=null){return this.species.filter(n=>n.biomes>>t&1&&(e==null||n.shrub===e)).map(n=>n.sp)}scatterWildflowers(){let t=Cs(4242),e=this.flowers;for(let n of this.land.tiles){let s=e.kindsFor(n.biome===2?2:n.biome);if(!s.length)continue;let r=[.6,1,.7,1.2,.5,1.4,.5,1.6][n.templ]??1,a=Math.round(14*r);for(let o=0;o<a;o++){let l=n.gx*32+2+t()*28,h=n.gz*32+2+t()*28,c=this.at(l,h);if(!c||c.sw<.4||c.sp<.4||c.soil>.15||this.slope(l,h)>.4)continue;let u=s[Math.floor(t()*s.length)],f=s[Math.floor(t()*s.length)],p=.6+t()*1.6,g=Math.round(p*p*(6+t()*10));for(let x=0;x<g;x++){let m=t()*6.2832,d=p*Math.pow(t(),.7),y=l+Math.cos(m)*d,_=h+Math.sin(m)*d,v=this.at(y,_);!v||v.sw<.3||v.sp<.35||v.soil>.2||e.add(t()<.8?u:f,y,this.groundY(y,_)-.01,_,t)}}for(let o=0;o<120*r;o++){let l=n.gx*32+t()*32,h=n.gz*32+t()*32,c=this.at(l,h);!c||c.sw<.4||c.sp<.4||c.soil>.15||this.slope(l,h)>.45||e.add(s[Math.floor(t()*s.length)],l,this.groundY(l,h)-.01,h,t)}}}plantDemo(t=.3){let e=Cs(77);for(let n of this.land.tiles){let s=this.kindsFor(n.biome,!1),r=this.kindsFor(n.biome,!0);for(let a=0;a<100;a++)for(let o of this.core.slots(n.i,a)){if(e()>t)continue;let l=this.at(o.x,o.z);if(!l||l.sw<.2||l.sp<.3)continue;let h=e()<.3,c=h?r:s,u=c[Math.floor(e()*c.length)];this.addTree(u,o.x,o.z,.8*(.8+e()*.5),e)}}}addTree(t,e,n,s,r=Math.random){let a=.92+r()*.16;return this.plants.add(t,e,this.groundY(e,n)-.03,n,s,r()*6.28,[a,a*(.97+r()*.06),a],Math.floor(r()*3))}treeCount(){return this.plants.count()}clearing(t,e,n){n>0?this.U.uPlant.value.set(t,e,n):this.U.uPlant.value.set(1e6,1e6,.5)}resetPlants(){this.clearGarden();for(let t of this.plants.groups.values())t.n=0,t.owner.length=0,t.geo.instanceCount=0}resize(t,e,n){let s=Math.max(32,Math.round(t/n)),r=Math.max(32,Math.round(e/n));this.renderer.setSize(s,r,!1),this.camera.aspect=s/r,this.camera.updateProjectionMatrix(),this.reflRT.setSize(Math.max(32,s>>1),Math.max(32,r>>1)),this.size=[s,r]}pan(t,e,n){let s=this.goal.dist*1.25/n,r=Math.cos(this.goal.yaw),a=Math.sin(this.goal.yaw);this.goal.tx+=(-r*t-a*e)*s,this.goal.tz+=(a*t-r*e)*s;let o=this.land;o&&(this.goal.tx=Math.max(o.x0+8,Math.min(o.x0+o.NX*ge-8,this.goal.tx)),this.goal.tz=Math.max(o.z0+8,Math.min(o.z0+o.NZ*ge-8,this.goal.tz)))}turn(t,e){this.goal.yaw-=t*.006,this.goal.pitch=Math.max(.06,Math.min(1.4,this.goal.pitch+e*.004))}zoom(t){this.goal.dist=Math.max(this.minDist||3,Math.min(160,this.goal.dist*t))}update(t,e){this.U.uTime.value=e;let n=this.windA+.9*Math.sin(e/97)+.4*Math.sin(e/37+1.3),s=.55+.35*Math.sin(e/23+.7)+.15*Math.sin(e/7.3);this.U.uWind.value.set(Math.cos(n)*s,Math.sin(n)*s);let r=this.goal,a=this.cam,o=1-Math.exp(-t*9);for(let p of["tx","tz","yaw","pitch","dist"])a[p]+=(r[p]-a[p])*o;let l=Math.max(this.surfaceY(a.tx,a.tz),this.groundY(a.tx,a.tz))+(r.lift||0);a.ty+=(l-a.ty)*o;let h=Math.cos(a.pitch),c=a.tx+a.dist*h*Math.sin(a.yaw),u=a.tz+a.dist*h*Math.cos(a.yaw),f=a.ty+a.dist*Math.sin(a.pitch);f=Math.max(f,Math.max(this.groundY(c,u),this.surfaceY(c,u))+.8),this.camera.position.set(c,f,u),this.camera.lookAt(a.tx,a.ty,a.tz),this.camera.updateMatrixWorld(),this.lampK+=(this.lampWant-this.lampK)*(1-Math.exp(-t*2.5)),this.lamp.visible=this.lampK>.01,this.U.uLampOn.value=this.lampK,this.U.uLampCol.value.setRGB(1,.78,.5).multiplyScalar(1.5*this.lampK),this.land&&this.grass.follow(a.tx,a.tz,a.dist,this),this.fadeNearRocks(),(this.occlude||this._wasOcc)&&this.updateOcclusion(),this.land&&this.life.update(t,e,this.hours),this.renderShadow(a),this._wasOcc=this.occlude,this.renderReflection(a),this.renderer.render(this.scene,this.camera)}renderShadow(t){let e=this.U;if(!e.uShadowOn.value||!this.land)return;let n=Math.pow(1.25,Math.ceil(Math.log(Math.max(22,Math.min(130,t.dist*.95+12)))/Math.log(1.25))),s=this.sunCam,r=2*n/ji,a=e.uSun.value;s.right!==n&&(s.left=-n,s.right=n,s.top=n,s.bottom=-n,s.updateProjectionMatrix());let o=new L(t.tx,t.ty,t.tz);s.position.copy(o).addScaledVector(a,250),s.up.set(0,1,0),s.lookAt(o),s.updateMatrixWorld();let l=o.clone().applyMatrix4(s.matrixWorldInverse),h=l.x-Math.round(l.x/r)*r,c=l.y-Math.round(l.y/r)*r,u=new L().setFromMatrixColumn(s.matrixWorld,0),f=new L().setFromMatrixColumn(s.matrixWorld,1);s.position.addScaledVector(u,h).addScaledVector(f,c),s.updateMatrixWorld(),s.matrixWorldInverse.copy(s.matrixWorld).invert();let p=new ne().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);e.uShadowMat.value.copy(p).multiply(s.projectionMatrix).multiply(s.matrixWorldInverse);let g=[this.land.meshes[1],this.land.meshes[2],this.lamp],x=g.map(m=>m.visible);g.forEach(m=>m.visible=!1),e.uDepthPass.value=1,e.uShadow.value=this.blank,this.renderer.setRenderTarget(this.shadowRT),this.renderer.clear(),this.renderer.render(this.scene,s),this.renderer.setRenderTarget(null),e.uDepthPass.value=0,e.uShadow.value=this.shadowRT.depthTexture,g.forEach((m,d)=>m.visible=x[d])}setSky(t){let e=this.U;e.uSun.value.set(...t.key).normalize(),e.uSunCol.value.setRGB(...t.keyCol),e.uSunDir.value.set(...t.sun).normalize(),e.uMoonDir.value.set(...t.moon).normalize(),e.uAmb.value.setRGB(...t.amb),e.uSkyTop.value.setRGB(...t.top),e.uSkyHor.value.setRGB(...t.hor),e.uFogCol.value.setRGB(...t.hor),e.uNight.value=t.night,this.night=t.night}setLightStyle(t){this.U.uSoft.value=t?1:0}showLamp(t,e){if(this.lampWant=t?1:0,t&&e){let n=this.cam.yaw+.9,s=e.x+Math.sin(n)*.85,r=e.z+Math.cos(n)*.85;this.lamp.position.set(s,this.groundY(s,r)-.02,r),this.lamp.rotation.y=Math.atan2(e.x-s,e.z-r),this.lamp.updateMatrixWorld(!0),this.U.uLampPos.value.copy(ts).addScaledVector(Hr,.06).applyMatrix4(this.lamp.matrixWorld)}}renderReflection(t){let e=this.land;if(!e||!this.U.uReflOn.value)return;let n=this.waterLevelNear(t.tx,t.tz);if(n==null)return;let s=this.camera,r=this.reflCam;r.projectionMatrix.copy(s.projectionMatrix),r.projectionMatrixInverse.copy(s.projectionMatrixInverse),r.position.set(s.position.x,2*n-s.position.y,s.position.z),r.up.set(0,-1,0),r.lookAt(t.tx,2*n-t.ty,t.tz),r.updateMatrixWorld();let a=new ne().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);this.U.uReflMat.value.copy(a).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let o=e.meshes[1];o.visible=!1,this.U.uClipY.value=n-.05,this.renderer.setRenderTarget(this.reflRT),this.renderer.render(this.scene,r),this.renderer.setRenderTarget(null),this.U.uClipY.value=-1e9,o.visible=!0}waterLevelNear(t,e){if(this._wl&&Math.hypot(this._wl.x-t,this._wl.z-e)<4)return this._wl.y;let n=this.land,s=null,r=1e9,a=Math.round((t-n.x0)/ge),o=Math.round((e-n.z0)/ge);for(let l=0;l<120;l+=3)for(let h=o-l;h<=o+l;h+=3)for(let c=a-l;c<=a+l;c+=3){if(c<0||h<0||c>=n.NX||h>=n.NZ)continue;let u=h*n.NX+c;if(n.S[u*5+2]<-.3){let f=Math.hypot(c-a,h-o);f<r&&(r=f,s=n.surf[u])}if(s!=null&&l>r+6)break}return this._wl={x:t,z:e,y:s},s}bestYaw(t,e,n){let s=this.goal.yaw,r=1e9;for(let a=0;a<24;a++){let o=this.goal.yaw+a/24*Math.PI*2,l=t+Math.sin(o)*n,h=e+Math.cos(o)*n,c=Math.min(a,24-a)*.15,u=(f,p,g,x)=>{let m=((f-l)*(t-l)+(p-h)*(e-h))/(n*n);if(m<-.1||m>.92)return;let d=Math.abs((f-l)*(e-h)-(p-h)*(t-l))/n;d<g&&(c+=x*(1-d/g))};for(let[f,p]of this.plants.all())u(f.pos[p*3],f.pos[p*3+2],.5+.8*f.scale[p]*this.species[f.sp].height*.5,3);for(let f of this.rocks)for(let p=0;p<f.n;p++)u(f.pos[p*3],f.pos[p*3+2],f.scale[p]*1.2,2);for(let f=.2;f<.9;f+=.2){let p=l+(t-l)*f,g=h+(e-h)*f;this.groundY(p,g)>this.groundY(t,e)+.6+n*.4*(1-f)&&(c+=4)}c<r&&(r=c,s=o)}return s}fadeNearRocks(){let t=this.camera.position;for(let e of this.rocks){let n=!1;for(let s=0;s<e.n;s++){let r=Math.hypot(e.pos[s*3]-t.x,e.pos[s*3+1]-t.y,e.pos[s*3+2]-t.z),a=e.scale[s],o=r>a*2.5+1.2?1:.15+.85*pl(a*1.2+.3,a*2.5+1.2,r);Math.abs(e.fade[s]-o)>.02&&(e.fade[s]=o,n=!0)}n&&(e.geo.attributes.iFade.needsUpdate=!0)}}updateOcclusion(){let t=this.camera.position,e=this.cam,n=t.x,s=t.z,r=e.tx,a=e.tz,o=Math.hypot(r-n,a-s)||1,l=new Set;if(this.occlude&&this.garden)for(let c of this.garden.values())c.growing&&c.h&&l.add(c.h);let h=(c,u)=>{for(let f of l)if(f.g===c&&f.i===u)return!0;return!1};for(let c of this.plants.groups.values()){let u=!1;for(let f=0;f<c.n;f++){let p=1;if(this.occlude&&!h(c,f)){let g=c.pos[f*3],x=c.pos[f*3+2],m=((g-n)*(r-n)+(x-s)*(a-s))/(o*o);if(m>0&&m<.97){let d=Math.abs((g-n)*(a-s)-(x-s)*(r-n))/o;p=pl(.5,1.4*c.scale[f]+.4,d)*(m<.5?1:.8)+(m<.5?0:.2)}}Math.abs(c.fade[f]-p)>.01&&(c.fade[f]=p,u=!0)}u&&(c.geo.attributes.iFade.needsUpdate=!0)}}};async function ch(i){let t,e={environ_get:()=>0,environ_sizes_get:(l,h)=>{let c=new DataView(t.buffer);return c.setUint32(l,0,!0),c.setUint32(h,0,!0),0},fd_close:()=>0,fd_fdstat_get:()=>0,fd_seek:()=>0,fd_write:(l,h,c,u)=>{let f=new DataView(t.buffer),p="",g=0;for(let x=0;x<c;x++){let m=f.getUint32(h+x*8,!0),d=f.getUint32(h+x*8+4,!0);p+=new TextDecoder().decode(new Uint8Array(t.buffer,m,d)),g+=d}return f.setUint32(u,g,!0),p.trim()&&console.log("[core]",p.trimEnd()),0},proc_exit:l=>{throw new Error("core exit "+l)}},n=typeof i=="string"?await(await fetch(i)).arrayBuffer():i,{instance:s}=await WebAssembly.instantiate(n,{wasi_snapshot_preview1:e}),r=s.exports;t=r.memory,r._initialize();let a=l=>{let h=new Uint8Array(t.buffer,l),c=0;for(;h[c];)c++;return new TextDecoder().decode(h.subarray(0,c))},o=r.ffw_malloc(64);return{X:r,reset:()=>r.ffw_reset(),fits:(l,h,c)=>!!r.ffw_fits(l,h,c),add:(l,h,c,u)=>r.ffw_add(l,h,c,u),bake:()=>r.ffw_bake(),tiles(){let l=[];for(let h=0;h<r.ffw_ntiles();h++){r.ffw_tile(h,o);let c=new Int32Array(t.buffer,o,8);l.push({i:h,gx:c[0],gz:c[1],templ:c[2],level:c[3],biome:c[4],seed:c[5],lmx:c[6]/16,lmz:c[7]/16,name:a(r.ffw_templ_name(c[2]))})}return l},templName:l=>a(r.ffw_templ_name(l)),tileAt:(l,h)=>r.ffw_tile_at(l,h),sample(l,h,c,u,f){let p=r.ffw_malloc(c*u*20);r.ffw_sample(l,h,c,u,f,p);let g=new Float32Array(t.buffer,p,c*u*5).slice();return r.ffw_free(p),g},slots(l,h){let c=r.ffw_slots(l,h,o),u=new Float32Array(t.buffer,o,27),f=[];for(let p=0;p<c;p++)f.push({x:u[p*3],z:u[p*3+1],s:u[p*3+2]});return f},species(){let l=r.ffw_malloc(80),h=[];for(let c=0;c<r.ffw_nspecies();c++){r.ffw_species(c,l);let u=new Float32Array(t.buffer,l,17);h.push({sp:c,name:a(r.ffw_species_name(c)),cn:a(r.ffw_species_cn(c)),height:u[0],biomes:u[1],shrub:!!u[2],colour:!!u[3],rarity:u[4],wk:u[5],brush:u[6],floor:u[7],grain:u[8],ramp:[0,1,2,3].map(f=>[u[9+f*2]>>>0,u[10+f*2]>>>0])})}return r.ffw_free(l),h},plant(l,h){let u=r.ffw_malloc(28e3),f=r.ffw_plant(l,h|0,u,700),p=new Float32Array(t.buffer,u,f*10).slice();return r.ffw_free(u),p},flowers(){let l=r.ffw_malloc(48),h=[];for(let c=0;c<r.ffw_nflowers();c++){r.ffw_flower(c,l);let u=new Float32Array(t.buffer,l,9);h.push({f:c,name:a(r.ffw_flower_name(c)),cn:a(r.ffw_flower_cn(c)),biome:u[0],head:u[1],petal:u[2]>>>0,petal2:u[3]>>>0,centre:u[4]>>>0,height:u[5],size:u[6],vivid:!!u[7],rarity:u[8]})}return r.ffw_free(l),h},maxTiles:()=>r.ffw_max_tiles(),gardenRoom:(l,h,c,u)=>!!r.ffw_garden_room(l,h,c,u),roomCount(l,h){r.ffw_room_count(l,h,o);let c=new Int32Array(t.buffer,o,2);return{slots:c[0],spots:c[1]}},gardenStart:(l,h,c,u,f,p,g)=>!!r.ffw_garden_start(l,h,c,u,f,p|0,g),gardenUpdate:l=>r.ffw_garden_update(l),gardenSetMain:l=>!!r.ffw_garden_set_main(l),gardenFinish:l=>r.ffw_garden_finish(l|0),gardenAbandon:()=>r.ffw_garden_abandon(),gardenView(){r.ffw_garden_view(o);let l=new Float32Array(t.buffer,o,4);return{x:l[0],z:l[1],h:l[2],flower:l[3]>.5}},plants(){let h=r.ffw_malloc(208e4),c=r.ffw_plants(h,4e4),u=new Float32Array(t.buffer,h,c*13),f=[];for(let p=0;p<c;p++){let g=p*13;f.push({x:u[g],z:u[g+1],seed:u[g+2],sp:u[g+3],minutes:u[g+4],tile:u[g+5],area:u[g+6],pos:u[g+7],flags:u[g+8],grow:u[g+9],planted:u[g+10],size:u[g+11],id:u[g+12]})}return r.ffw_free(h),f},plantAdd:l=>r.ffw_plant_add(l.tile,l.area,l.pos,l.flags,l.sp,l.minutes,l.seed,l.planted|0),plantsClear:()=>r.ffw_plants_clear(),patchSize(l,h,c){r.ffw_patch_size(l,h,c,o);let u=new Float32Array(t.buffer,o,2);return{r:u[0],n:u[1]}},flowerMix:(l,h)=>r.ffw_flower_mix(l,h),areaCap:(l,h)=>r.ffw_area_cap(l,h)}}var Ps=35*Math.PI/180,Gr=Math.PI/180;function Og(i){let t=29.530588853,e=Date.UTC(2e3,0,6,18,14)/864e5;return((i.getTime()/864e5-e)%t+t)%t/t}function uh(i){return Math.floor((i-new Date(i.getFullYear(),0,0))/864e5)}function hh(i,t){let e=-Math.cos(t)*Math.sin(i),n=Math.sin(t)*Math.cos(Ps)-Math.cos(t)*Math.cos(i)*Math.sin(Ps),s=Math.sin(t)*Math.sin(Ps)+Math.cos(t)*Math.cos(i)*Math.cos(Ps);return[e,s,-n]}var gl=(i,t,e)=>i+(t-i)*e,Vr=(i,t,e)=>[gl(i[0],t[0],e),gl(i[1],t[1],e),gl(i[2],t[2],e)],vl=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},Qn=[{e:-14,top:[.02,.035,.09],hor:[.07,.1,.19],amb:[.19,.23,.38],sun:[0,0,0]},{e:-6,top:[.08,.11,.28],hor:[.3,.28,.45],amb:[.27,.27,.42],sun:[0,0,0]},{e:-1.5,top:[.17,.24,.5],hor:[.93,.52,.36],amb:[.32,.29,.42],sun:[.4,.17,.08]},{e:4,top:[.27,.42,.76],hor:[.98,.76,.54],amb:[.44,.43,.52],sun:[.74,.5,.3]},{e:14,top:[.27,.5,.86],hor:[.82,.86,.9],amb:[.5,.55,.65],sun:[.72,.67,.58]},{e:40,top:[.25,.51,.9],hor:[.78,.87,.96],amb:[.5,.56,.66],sun:[.72,.68,.61]}];function zg(i){if(i<=Qn[0].e)return Qn[0];for(let t=1;t<Qn.length;t++)if(i<=Qn[t].e){let e=Qn[t-1],n=Qn[t],s=vl(e.e,n.e,i);return{top:Vr(e.top,n.top,s),hor:Vr(e.hor,n.hor,s),amb:Vr(e.amb,n.amb,s),sun:Vr(e.sun,n.sun,s)}}return Qn[Qn.length-1]}function fh(i,t=new Date){let e=uh(t),n=23.44*Gr*Math.sin(2*Math.PI*(e-81)/365),s=(i-12)/24*2*Math.PI,r=hh(s,n),a=Math.asin(r[1])/Gr,o=Og(t),l=(1-Math.cos(2*Math.PI*o))/2,h=hh(s-o*2*Math.PI,-n*.8),c=Math.asin(h[1])/Gr,u=zg(a),f=vl(-2,-10,a),p=r,g=u.sun.slice();if(a<-3){p=h;let m=f*vl(-2,10,c)*(.45+.55*l);g=[.26*m,.33*m,.52*m]}if(p[1]<.12){let m=Math.hypot(p[0],p[2])||1,d=.12,y=Math.sqrt(1-d*d)/m;p=[p[0]*y,d,p[2]*y]}let x=u.amb.map((m,d)=>m*(1+f*.35*l*[.6,.8,1][d]));return{sun:r,sunE:a,moon:h,moonE:c,phase:o,illum:l,night:f,key:p,keyCol:g,amb:x,top:u.top,hor:u.hor}}function Bg(i=new Date){let t=uh(i),e=23.44*Gr*Math.sin(2*Math.PI*(t-81)/365),n=Math.acos(Math.max(-1,Math.min(1,-Math.tan(Ps)*Math.tan(e))))/Math.PI*12;return{rise:12-n,set:12+n}}function dh(i,t=new Date){let e=Bg(t);return{dawn:e.rise+.45,day:13,dusk:e.set-.3,night:23.5}[i]}var nt=i=>document.getElementById(i),Le=nt("stage"),ti=nt("gl"),bt={get(i,t){try{let e=localStorage.getItem("ff."+i);return e==null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem("ff."+i,JSON.stringify(t))}catch{}}},W={page:"forest",orient:{forest:bt.get("orient.forest","landscape"),focus:bt.get("orient.focus","portrait")},side:bt.get("side","auto"),lastSide:bt.get("lastSide","left"),px:bt.get("px",2),sleep:bt.get("sleep","black"),showFps:bt.get("fps",!1),focusMin:bt.get("focusMin",25),totalMs:bt.get("totalMs",0),light:bt.get("light","pixel"),clock:bt.get("clock","live")},bh=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,kg=/Android/i.test(navigator.userAgent),yl=2;if(bt.get("v",0)<yl){for(let i of["world","planted","plants","totalMs","focus"])try{localStorage.removeItem("ff."+i)}catch{}bt.set("v",yl)}W.totalMs=bt.get("totalMs",0);W.sessions=bt.get("sessions",[]);W.showcase=!1;var Q,Nt;function Sh(i){document.body.innerHTML='<p style="color:#fff;padding:40px;font:16px sans-serif">'+i+"</p>"}try{Nt=await ch("ffcore.wasm?v=1796372760")}catch(i){throw Sh("Could not load the world generator: "+i.message),i}var Hg=[[7,7,2,4660+7*7+7*131]];function Vg(){let i=[[7,7,2],[8,7,3],[7,8,1],[6,7,0],[7,6,6],[8,8,7],[6,8,4],[8,6,5],[6,6,0]],t=[];Nt.reset();for(let[e,n,s]of i)for(let r=0;r<8;r++){let a=(s+r)%8;if(!(t.some(o=>o[2]===a)&&r<7&&t.length<8)&&Nt.fits(e,n,a)){let o=4660+e*7+n*131;Nt.add(e,n,a,o),t.push([e,n,a,o]);break}}return t}function Xr(i){Nt.reset();for(let[t,e,n,s]of i)Nt.fits(t,e,n)&&Nt.add(t,e,n,s);Nt.bake()}W.world=bt.get("world",null);W.world||(W.world=Hg,bt.set("world",W.world));W.plants=bt.get("plants",[]);var Gg=(i,t)=>Nt.tiles().findIndex(e=>e.gx===i&&e.gz===t);function El(){Nt.plantsClear();let i=new Map(Nt.tiles().map(t=>[t.gx+","+t.gz,t.i]));for(let t of W.plants){let e=i.get(t.g[0]+","+t.g[1]);e!=null&&Nt.plantAdd({tile:e,area:t.a,pos:t.p,flags:t.f,sp:t.sp,minutes:t.m,seed:t.s,planted:Math.floor((t.t||0)/1e3)})}}function Wg(){let i=Nt.tiles(),t=new Map(W.plants.map(e=>[e.g+":"+e.a+":"+e.p+":"+(e.f&2),e.t]));W.plants=Nt.plants().filter(e=>e.grow>=255).map(e=>{let n=i[e.tile],s={g:[n.gx,n.gz],a:e.area,p:e.pos,f:e.flags&127,sp:e.sp,m:e.minutes,s:e.seed};return s.t=t.get(s.g+":"+s.a+":"+s.p+":"+(s.f&2))||Date.now(),s}),bt.set("plants",W.plants)}Xr(W.world);try{Q=new kr(ti,Nt)}catch(i){throw Sh("WebGL is not available: "+i.message),i}Q.setWorld();El();Q.syncGarden(Nt.plants());Q.setLightStyle(W.light==="soft");function Xg(){let i=new Date;return W.clock==="live"?i.getHours()+i.getMinutes()/60+i.getSeconds()/3600:dh(W.clock)}function Tl(){let i=Xg();Q.hours=i,Q.setSky(fh(i))}Tl();function wh(i){if(W.showcase=i,i){let t=Vg();Xr(t)}else Xr(W.world);Q.resetPlants(),Ds.clear(),Q.setWorld(),i?(Nt.plantsClear(),Q.plantDemo()):(El(),Q.syncGarden(Nt.plants())),jr()}function qr(){let i=new Map,t=new Map;for(let e of W.plants){let n=e.f&1?t:i;n.set(e.sp,(n.get(e.sp)||0)+1)}return{t:i,f:t}}function ns(){return W.showcase?200:W.plants.reduce((i,t)=>i+(t.f&1?.5:1),0)}function jr(){if(Q.life.setHabitat(ns()),W.showcase){nt("tileStats").textContent=`Showcase \xB7 ${Q.treeCount()} plants (not your forest)`;return}let i=0,t=0,e=0;for(let s of W.plants)s.f&1?e++:Q.species[s.sp].shrub?t++:i++;let n=(s,r)=>`${s} ${r}${s===1?"":"s"}`;nt("tileStats").textContent=[n(i,"tree"),t&&n(t,"shrub"),e&&n(e,"flower patch").replace("patchs","patches"),`${(W.totalMs/36e5).toFixed(1)} h focused`].filter(Boolean).join(" \xB7 ")}jr();var De={w:0,h:0,angle:0},is=0,ph=0,Yr=!1,Eh=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,Al=navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches;function Qr(){let i=innerWidth,t=innerHeight;if(Eh&&Al&&screen.width&&screen.height){let e=Math.min(screen.width,screen.height),n=Math.max(screen.width,screen.height);i<=t?(i=e,t=n):(i=n,t=e)}return[i,t]}function Th(){let i=getComputedStyle(nt("probe")),t={t:parseFloat(i.paddingTop)||0,r:parseFloat(i.paddingRight)||0,b:parseFloat(i.paddingBottom)||0,l:parseFloat(i.paddingLeft)||0},[e,n]=Qr();return Eh&&Al&&Math.max(e,n)>=812&&t.t+t.b+t.l+t.r===0&&(n>=e?(t.t=62,t.b=34):(t.l=62,t.r=62,t.b=21)),t}function Ah(){return!Yr||Math.abs(is)<4?null:(kg?-is:is)>0?"left":"right"}function qg(){return W.side!=="auto"?W.side:Ah()||W.lastSide}function Yg(i,t){let[e,n]=Qr();if(!bh){let o=2.174129353233831,l=40,h,c;return i==="portrait"?(c=Math.min(n-l,(e-l)*o),h=c/o):(h=Math.min(e-l,(n-l)*o),c=h/o),{w:Math.round(h),h:Math.round(c),angle:0,desk:!0}}let s=n>=e;return s===(i==="portrait")?{w:e,h:n,angle:0}:{w:n,h:e,angle:s&&t==="left"?90:-90}}function $g(i,t){let[e,n]=Qr(),s=De;Le.classList.toggle("desk",!!i.desk),Le.style.width=i.w+"px",Le.style.height=i.h+"px",Le.style.left=(e-i.w)/2+"px",Le.style.top=(n-i.h)/2+"px",Le.classList.toggle("port",i.h>=i.w),Le.classList.toggle("land",i.w>i.h);let r=i.desk?{t:14,r:0,b:6,l:0}:Th(),a=r;i.angle===90?a={t:r.r,r:r.b,b:r.l,l:r.t}:i.angle===-90&&(a={t:r.l,r:r.t,b:r.r,l:r.b});for(let h of["t","r","b","l"])Le.style.setProperty("--sa-"+h,a[h]+"px");let o=`rotate(${i.angle}deg)`;if(t&&s.w&&(s.angle!==i.angle||s.w!==i.w)){let h=s.angle,c=Math.abs(h)===90,u=c?i.h:i.w,f=c?i.w:i.h,p=Math.min(e/u,n/f,1);Le.classList.remove("anim"),Le.style.transform=`rotate(${h}deg) scale(${p})`,Le.getBoundingClientRect(),Le.classList.add("anim"),Le.style.transform=o}else Le.classList.remove("anim"),Le.style.transform=o;let l=nt("dark");l.style.width=e+"px",l.style.height=n+"px",De=i,Q.resize(i.w,i.h,W.px),Q.minDist=W.page==="focus"?1.5:2}function ln(i){let t=W.orient[W.page],e=t==="landscape"?qg():W.lastSide;t==="landscape"&&(W.lastSide=e,bt.set("lastSide",e)),$g(Yg(t,e),i)}addEventListener("resize",()=>ln(!1));addEventListener("orientationchange",()=>setTimeout(()=>ln(!1),300));window.visualViewport?.addEventListener("resize",()=>ln(!1));for(let i of[250,800,2e3])setTimeout(()=>ln(!1),i);document.querySelectorAll("[data-rot]").forEach(i=>{i.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M3 9a9 9 0 0 1 4-5M21 15a9 9 0 0 1-4 5"/><path d="M3 4v5h5M21 20v-5h-5" /></svg>',i.addEventListener("click",()=>{let t=i.dataset.rot;W.orient[t]=W.orient[t]==="portrait"?"landscape":"portrait",bt.set("orient."+t,W.orient[t]),ln(!0)})});var es=0;function Zg(i){if(W.side!=="auto"||W.orient[W.page]!=="landscape"||De.angle===0){es=0;return}let t=Ah(),e=De.angle===90?"left":"right";t&&t!==e?es?i-es>600&&(es=0,ln(!0)):es=i:es=0}async function Rh(){try{return typeof DeviceMotionEvent<"u"&&typeof DeviceMotionEvent.requestPermission=="function"&&await DeviceMotionEvent.requestPermission()!=="granted"?!1:(addEventListener("devicemotion",i=>{let t=i.accelerationIncludingGravity;!t||t.x==null||(is=is*.7+t.x*.3,ph=ph*.7+t.y*.3,Yr=!0)}),!0)}catch{return!1}}var mh=!1;addEventListener("pointerup",()=>{!mh&&bh&&(mh=!0,Rh().then(Je))},{once:!1});var Ue=new Map,xe=null;function Is(i,t){let e=De.angle*Math.PI/180,n=Math.cos(e),s=Math.sin(e);return[i*n+t*s,-i*s+t*n]}function Rl(){let i=0,t=0;for(let e of Ue.values())i+=e.x,t+=e.y;return[i/Ue.size,t/Ue.size]}function Ch(){let i=[...Ue.values()];return Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)}ti.addEventListener("pointerdown",i=>{ti.setPointerCapture(i.pointerId),Ue.set(i.pointerId,{x:i.clientX,y:i.clientY}),Ue.size===1&&(xe={start:performance.now(),moved:0,sx:i.clientX,sy:i.clientY}),Ue.size===2&&(xe.moved=99,xe.c=Rl(),xe.span=Ch())});ti.addEventListener("pointermove",i=>{let t=Ue.get(i.pointerId);if(!t)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,!!xe){if(xe.moved=Math.max(xe.moved,Math.hypot(i.clientX-xe.sx,i.clientY-xe.sy)),Ue.size===1)if(i.pointerType==="mouse"&&(i.buttons&2||i.shiftKey)){let[s,r]=Is(e,n);Q.turn(s,r)}else if(W.page==="forest"){let[s,r]=Is(e,n);Q.pan(s,r,De.h),Ml()}else{let[s,r]=Is(e,n);Q.turn(s,r*.5)}else if(Ue.size===2){let s=Rl(),r=Ch(),[a,o]=Is(s[0]-xe.c[0],s[1]-xe.c[1]);Q.turn(a,o),r>10&&xe.span>10&&Q.zoom(xe.span/r),xe.c=s,xe.span=r,Ml()}}});function Ph(i){Ue.has(i.pointerId)&&(Ue.delete(i.pointerId),Ue.size===1&&xe&&(xe.c=Rl()),Ue.size===0&&xe&&(xe.moved<8&&performance.now()-xe.start<350&&Kg(),xe=null))}ti.addEventListener("pointerup",Ph);ti.addEventListener("pointercancel",Ph);ti.addEventListener("contextmenu",i=>i.preventDefault());ti.addEventListener("wheel",i=>{i.preventDefault(),Q.zoom(Math.exp(i.deltaY*.0012))},{passive:!1});document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("dblclick",i=>i.preventDefault());var Jg=setTimeout(Ml,8e3);function Ml(){let i=nt("hint");i&&(i.style.opacity=0),clearTimeout(Jg)}var bl=!1;nt("bView").onclick=()=>{bl=!0,nt("forest").classList.add("hide-ui"),pn("Tap anywhere to show buttons",1600)};function Kg(){bl&&(bl=!1,nt("forest").classList.remove("hide-ui"))}document.querySelectorAll("[data-soon]").forEach(i=>i.onclick=()=>pn(i.dataset.soon+" comes in a later version"));var gh;function pn(i,t=1400){let e=nt("toast");e.textContent=i,e.classList.add("on"),clearTimeout(gh),gh=setTimeout(()=>e.classList.remove("on"),t)}function rs(i){Nn(),nt(i).classList.add("on"),nt("scrim").classList.add("on")}function Nn(){document.querySelectorAll(".sheet.on").forEach(i=>i.classList.remove("on")),nt("scrim").classList.remove("on")}nt("scrim").onclick=()=>{nt("sDone").classList.contains("on")||Nn()};function dn(i,t,e,n){i.innerHTML="";for(let[s,r]of t){let a=document.createElement("button");a.className="hit"+(s===e?" sel":""),a.textContent=r,a.onclick=()=>{n(s)},i.appendChild(a)}}function Je(){dn(nt("segSide"),[["auto","Auto"],["left","Left"],["right","Right"]],W.side,c=>{W.side=c,bt.set("side",c),c!=="auto"&&(W.lastSide=c),ln(!0),Je()}),dn(nt("segPx"),[[1,"1"],[2,"2"],[3,"3"],[4,"4"]],W.px,c=>{W.px=c,bt.set("px",c),Q.resize(De.w,De.h,W.px),Je()}),dn(nt("segSleep"),[["black","Black"],["dim","Dim"]],W.sleep,c=>{W.sleep=c,bt.set("sleep",c),Je()}),dn(nt("segLight"),[["pixel","Pixel"],["soft","Soft"]],W.light,c=>{W.light=c,bt.set("light",c),Q.setLightStyle(c==="soft"),Je()}),dn(nt("segClock"),[["live","Live"],["dawn","Dawn"],["day","Day"],["dusk","Dusk"],["night","Night"]],W.clock,c=>{W.clock=c,bt.set("clock",c),Tl(),Je()}),dn(nt("segWorld"),[[!1,"Mine"],[!0,"Showcase"]],W.showcase,c=>{vt||(wh(c),Je())});let i=ns(),t=Rs(i),e=Math.floor(i*2)/2;nt("lifeNote").textContent=W.showcase?"The showcase has every kind of animal.":i<3?`Birds start to visit once 3 trees grow here (you have ${e}).`:t<zr.length?`${t?t+" deer live here":"Birds visit"}; the ${t?"next deer comes":"first deer comes"} at ${zr[t]} trees (you have ${e}; a flower patch counts half).`:`${t} deer live in your forest.`;let n=sa,s=bt.get("lastBackup",0);nt("restoreAsk").style.display=n?"":"none",n&&(nt("restoreText").textContent=`Replace your forest with this copy from ${String(n.saved||"").slice(0,10)}: ${n.plants.length} plants on ${n.world.length} tiles, ${((n.totalMs||0)/36e5).toFixed(1)} h focused?`),nt("backupNote").textContent=s?`Last copy saved ${new Date(s).toLocaleDateString()}.`:"Your forest lives on this phone. Save a copy now and then (Files or iCloud Drive).",dn(nt("segFps"),[[!1,"Hide"],[!0,"Show"]],W.showFps,c=>{W.showFps=c,bt.set("fps",c),nt("fps").style.display=c?"block":"none",Je()}),nt("bTilt").textContent=Yr?"On":"Enable";let[r,a]=Q.size||[0,0],o=Th(),[l,h]=Qr();nt("menuInfo").textContent=`Test build \xB7 scene ${r}\xD7${a} px \xB7 pixel ${W.px} pt \xB7 ${Al?"home screen":"browser"} \xB7 view ${l}\xD7${h} (inner ${innerWidth}\xD7${innerHeight}, screen ${screen.width}\xD7${screen.height}) \xB7 safe ${o.t}/${o.r}/${o.b}/${o.l}`+(Yr?` \xB7 tilt x ${is.toFixed(1)}`:"")}nt("bTilt").onclick=()=>Rh().then(Je);nt("bMenu").onclick=()=>{Je(),rs("sMenu")};nt("bMenuClose").onclick=Nn;nt("fps").style.display=W.showFps?"block":"none";var jg=[1,5,10,15,20,25,30,40,50,60,90,120],Us=[["Tropical","Temperate","Boreal"],["Tropical","Temperate","Alpine"]],vh=["Common","Uncommon","Rare"];W.grow=bt.get("grow","tree");W.clim=null;W.choice=bt.get("choice",{});var Sl=()=>W.grow==="flower"?1:0,Ih=(i,t)=>i?Q.flowers.kinds[t].name:Q.species[t].name;function Lh(){let i=Q.areaAt(Q.goal.tx,Q.goal.tz);return i?i.t.biome:1}var ta=()=>W.clim??Lh();function Dh(){let i=qr(),t=ta();if(W.grow==="flower")return Q.flowers.kinds.filter(n=>n.biome===t&&i.f.has(n.f)).map(n=>n.f);let e=W.focusMin<20;return Q.species.filter(n=>n.shrub===e&&n.biomes>>t&1&&i.t.has(n.sp)).map(n=>n.sp)}var $r=()=>`${W.grow}:${ta()}:${W.grow==="tree"&&W.focusMin<20?"s":"t"}`;function Uh(){let i=W.choice[$r()];return i!=null&&i>=0&&Dh().includes(i)?i:-1}function Qg(i,t){let e=Q.areaAt(Q.goal.tx,Q.goal.tz);if(e&&Nt.gardenRoom(e.tile,e.area,i,t))return{...e,here:!0};let n=[];for(let s of Q.land.tiles)for(let r=0;r<100;r++){let a=s.gx*32+(r%10+.5)*3.2,o=s.gz*32+(Math.floor(r/10)+.5)*3.2;n.push([Math.hypot(a-Q.goal.tx,o-Q.goal.tz),s,r])}n.sort((s,r)=>s[0]-r[0]);for(let[,s,r]of n)if(Nt.gardenRoom(s.i,r,i,t))return{tile:s.i,area:r,t:s,here:!1};return null}function tv(i=W.focusMin,t=W.grow==="flower"){if(t){let n=Math.max(1,Math.ceil(i/30));return n>1?`${n} flower patches, one after another`:i<30?"A small flower patch":"A flower patch"}if(i<20)return"A shrub (20 min or more grows a tree)";let e=Math.floor(i/20)-1;return"A tree"+(e>0?` and ${e} shrub${e>1?"s":""} beside it`:"")+(i>=60?", grown big":"")}function xh(i,t,e,n,s,r){let a=document.createElement("button");if(a.className="kind hit"+(t===s?" sel":""),n){let l=new Image;l.src=n,a.appendChild(l)}else{let l=document.createElement("i");l.textContent="?",a.appendChild(l)}let o=document.createElement("span");o.textContent=e,a.appendChild(o),a.onclick=()=>r(t),i.appendChild(a)}function xi(){let i=nt("durs");i.innerHTML="";for(let a of jg){let o=document.createElement("button");o.className="hit"+(a===W.focusMin?" sel":""),o.textContent=a,o.onclick=()=>{W.focusMin=a,bt.set("focusMin",a),xi()},i.appendChild(o)}dn(nt("segGrow"),[["tree","Trees"],["flower","Flowers"]],W.grow,a=>{W.grow=a,bt.set("grow",a),xi()}),dn(nt("segClim"),Us[Sl()].map((a,o)=>[o,a]),ta(),a=>{W.clim=a,xi()});let t=W.grow==="flower",e=Dh(),n=Uh(),s=nt("kinds");s.innerHTML="",xh(s,-1,"Random",null,n,a=>{W.choice[$r()]=a,bt.set("choice",W.choice),xi()});for(let a of e)xh(s,a,Ih(t,a),Q.thumb(t?"flower":"tree",a),n,o=>{W.choice[$r()]=o,bt.set("choice",W.choice),xi()});nt("kindNote").textContent=e.length?n<0?"Random can find new kinds; longer focus makes rare ones likelier.":"":"Random finds new kinds. Kinds you have found can be picked here.";let r=Qg(Sl(),W.focusMin);W.spot=r,nt("whatText").textContent=tv(),nt("whereText").textContent=r?r.here?`Here, in ${r.t.name}`:`The nearest free ground, in ${r.t.name}`:"No room left for this: add land on the Map",nt("bStart").disabled=!r}nt("bFocus").onclick=()=>{if(W.showcase){pn("This is the showcase: switch to Mine in the Menu to plant",2400);return}W.clim=null,xi(),rs("sFocus")};var vt=null;function ss(i=performance.now()){return vt?vt.acc+(vt.runFrom!=null?i-vt.runFrom:0):0}var wl=null;async function Nh(){try{wl=await navigator.wakeLock?.request("screen")}catch{}}nt("bStart").onclick=()=>{let i=W.spot;i&&(Nn(),Fh({g:[i.t.gx,i.t.gz],a:i.area,kind:Sl(),bio:ta(),min:W.focusMin,seed:Math.random()*2147483647|0,main:Uh(),acc:0}))};function ea(){vt&&!vt.done&&bt.set("focus",{...vt.P,acc:ss()})}function Fh(i){let t=Gg(i.g[0],i.g[1]);if(t<0)return bt.set("focus",null),!1;if(i.yaw==null){let e=Q.areaCentre(t,i.a);i.yaw=Q.bestYaw(e.x,e.z,i.kind?2.5:4)}return Nt.gardenStart(t,i.a,i.kind,i.bio,i.min,i.seed,i.yaw+Math.PI)?(i.main>=0&&Nt.gardenSetMain(i.main),vt={P:i,total:i.min*6e4,acc:i.acc||0,runFrom:performance.now(),done:!1,saved:{...Q.goal},lastSync:-1},Nt.gardenUpdate(vt.acc/6e4),Q.syncGarden(Nt.plants()),ea(),W.page="focus",nt("forest").classList.remove("on"),nt("focus").classList.add("on"),nt("fOf").textContent=`of ${i.min} min`,nt("fNote").textContent=Oh(),zh(!0),Q.occlude=!0,vt.lamp=Q.night>.35,Q.showLamp(vt.lamp,vt.view),ln(!0),Nh(),na(),!0):(bt.set("focus",null),pn("No room there any more"),!1)}function _h(){return Nt.plants().find(i=>i.flags&128&&!(i.flags&4))}function Oh(){let i=vt.P.kind===1,t=i&&Bh()||_h(),e=t?Ih(i,t.sp):i?"Flowers":"A tree";return i?`${e} coming up here`:`${e} growing here`}function zh(i){let t=Nt.gardenView();vt.view=t;let e=Q.goal,n=Bh(t);if(t.flower){let s=n?Nt.patchSize(n.sp,n.minutes,n.seed).r:.8,r=n?Q.flowers.kinds[n.sp].height:.4;Object.assign(e,{tx:t.x,tz:t.z,dist:2.4+2.2*s+2*r,pitch:.72,lift:.3*r})}else{let s=2.6+1.8*t.h;Object.assign(e,{tx:t.x,tz:t.z,dist:s,pitch:.5,lift:.4*t.h})}i&&(e.yaw=vt.P.yaw),Q.clearing(t.x,t.z,t.flower?0:.25+.06*t.h)}function Bh(i=Nt.gardenView()){return Nt.plants().find(t=>t.flags&128&&Math.abs(t.x-i.x)<.02&&Math.abs(t.z-i.z)<.02)}var Ns=null;function na(){clearTimeout(Ns),!(!vt||vt.runFrom==null)&&(Ns=setTimeout(()=>{vt&&!vt.done&&ss()>=vt.total?kh():na()},Math.max(50,vt.total-ss()+30)))}document.addEventListener("visibilitychange",()=>{if(!vt||vt.done)return;let i=performance.now();document.hidden?(vt.runFrom!=null&&(vt.acc+=i-vt.runFrom,vt.runFrom=null),clearTimeout(Ns),ea()):(vt.runFrom=i,Nh(),na())});addEventListener("pagehide",ea);function ev(i){let t=ss(i),e=Math.min(1,t/vt.total),n=Math.floor(Math.min(t,vt.total)/1e3);if(nt("fElapsed").textContent=`${String(Math.floor(n/60)).padStart(2,"0")}:${String(n%60).padStart(2,"0")}`,nt("fPct").textContent=Math.floor(e*100)+"%",nt("fBar").style.width=(e*100).toFixed(1)+"%",i-vt.lastSync>200){vt.lastSync=i;let s=vt.view&&vt.view.x+","+vt.view.z;Nt.gardenUpdate(t/6e4),Q.syncGarden(Nt.plants());let r=Nt.gardenView();r.x+","+r.z!==s&&(zh(!1),nt("fNote").textContent=Oh(),vt.lamp&&Q.showLamp(!0,vt.view)),i-(vt.lastSave||0)>5e3&&(vt.lastSave=i,ea())}!vt.done&&t>=vt.total&&kh()}function kh(){if(!vt||vt.done)return;vt.done=!0,clearTimeout(Ns),vt.runFrom!=null&&(vt.acc+=performance.now()-vt.runFrom,vt.runFrom=null),Qh();let i=qr(),t=Rs(ns()),e=ns()>=3;Nt.gardenUpdate(vt.P.min+1);let n=Nt.plants().filter(c=>c.flags&128),s=n.find(c=>!(c.flags&4));Nt.gardenFinish(Math.floor(Date.now()/1e3)),Q.syncGarden(Nt.plants()),Wg(),bt.set("focus",null),W.totalMs+=vt.total,bt.set("totalMs",W.totalMs),W.sessions.push({t:Date.now(),m:vt.P.min,k:vt.P.kind,sp:s?s.sp:-1}),bt.set("sessions",W.sessions.slice(-2e3)),Q.occlude=!1,Q.clearing(0,0,0);let r=qr(),a=[];for(let[c]of r.t)i.t.has(c)||a.push(Q.species[c].name);for(let[c]of r.f)i.f.has(c)||a.push(Q.flowers.kinds[c].name);Object.assign(Q.goal,{dist:26,pitch:.85,lift:0}),vv();let o=nv(vt.P.kind===1,n),h=Rs(ns())>t?t?" Another deer has joined the herd.":" A deer has come to live in your forest.":!e&&ns()>=3?" Birds have started to visit.":"";setTimeout(()=>{nt("doneTitle").textContent=a.length?"A new kind!":"Planted",nt("doneText").textContent=`${o} \xB7 ${vt.P.min} min.`+(a.length?` ${a.join(", ")} ${a.length>1?"are":"is"} new in your album.`:" It now stands in your forest.")+h,rs("sDone")},2600)}function nv(i,t){if(i){let s=[...new Set(t.map(r=>Q.flowers.kinds[r.sp].name))];return t.length>1?`${t.length} flower patches (${s.join(", ")})`:`A patch of ${s[0]}`}let e=t.find(s=>!(s.flags&4)),n=t.length-1;return(e?Q.species[e.sp].name:"A tree")+(n>0?` with ${n} shrub${n>1?"s":""}`:"")}nt("bDone").onclick=()=>{Nn(),Hh()};function Hh(){vt=null,wl?.release?.(),wl=null,W.page="forest",Q.occlude=!1,Q.showLamp(!1),Q.clearing(0,0,0),nt("focus").classList.remove("on"),nt("forest").classList.add("on"),Q.goal.lift=0,Q.goal.dist<30&&(Q.goal.dist=40,Q.goal.pitch=.6),jr(),ln(!0)}var Zr=null,Vh=0,Fs=nt("bGive");Fs.addEventListener("pointerdown",i=>{Fs.setPointerCapture(i.pointerId),Vh=performance.now(),Zr=requestAnimationFrame(Gh)});function Gh(){let i=(performance.now()-Vh)/2e3;if(nt("giveFill").style.width=Math.min(100,i*100)+"%",i>=1){ia(),iv();return}Zr=requestAnimationFrame(Gh)}function ia(){cancelAnimationFrame(Zr),Zr=null,nt("giveFill").style.width="0"}Fs.addEventListener("pointerup",ia);Fs.addEventListener("pointercancel",ia);Fs.addEventListener("pointerleave",ia);function iv(){vt&&(clearTimeout(Ns),Nt.gardenAbandon(),Q.syncGarden(Nt.plants()),bt.set("focus",null),pn(vt.P.kind?"The flowers are gone":"The sapling is gone"),Hh())}var yh=["Lowland","Low hills","Upland","Highland"];W.albumTab="tree";var Ls=[],Jr=0,sv="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";function rv(i,t,e,n){Ls.push([i,t,e,n]),Jr||(Jr=requestAnimationFrame(Wh))}function Wh(){Jr=0;let i=performance.now();for(;Ls.length&&performance.now()-i<12;){let[t,e,n,s]=Ls.shift();t.isConnected&&(t.src=Q.thumb(e,n,s))}Ls.length&&(Jr=requestAnimationFrame(Wh))}function av(i){if(i==="flower")return Q.flowers.kinds.map(e=>({id:e.f,fl:!0,name:e.name,cn:e.cn,clim:[e.biome],rar:e.rarity})).sort((e,n)=>e.clim[0]-n.clim[0]||e.rar-n.rar);let t=i==="shrub";return Q.species.filter(e=>e.shrub===t).map(e=>({id:e.sp,fl:!1,shrub:t,name:e.name,cn:e.cn,clim:[0,1,2].filter(n=>e.biomes>>n&1),rar:e.rarity})).sort((e,n)=>e.clim[0]-n.clim[0]||e.rar-n.rar||e.id-n.id)}function Xh(){let i=qr(),t=Q.species.length,e=Q.flowers.kinds.length;nt("albumCount").textContent=`${i.t.size+i.f.size} of ${t+e} found`,dn(nt("segAlbum"),[["tree","Trees"],["shrub","Shrubs"],["flower","Flowers"]],W.albumTab,r=>{W.albumTab=r,Xh()});let n=nt("albumGrid");n.innerHTML="",Ls=[];let s=-1;for(let r of av(W.albumTab)){if(r.clim[0]!==s){s=r.clim[0];let c=document.createElement("div");c.className="ghead",c.textContent=Us[r.fl?1:0][s],n.appendChild(c)}let a=(r.fl?i.f:i.t).get(r.id)||0,o=document.createElement("button");o.className="cell hit"+(a?"":" unk");let l=new Image;l.alt="",l.src=sv,o.appendChild(l),rv(l,r.fl?"flower":"tree",r.id,!a);let h=document.createElement("span");if(h.textContent=a?r.name:"?",o.appendChild(h),a){let c=document.createElement("b");c.textContent=a,o.appendChild(c)}o.onclick=()=>ov(r,a),n.appendChild(o)}nt("albumDetail").classList.remove("on")}function ov(i,t){let e=nt("albumDetail");nt("kImg").src=Q.thumb(i.fl?"flower":"tree",i.id,!t),nt("kName").textContent=t?i.name:"Not found yet",nt("kCn").textContent=t?i.cn:"";let n=i.clim.map(s=>Us[i.fl?1:0][s]).join(" \xB7 ");nt("kInfo").textContent=t?`${vh[i.rar]||""} ${i.fl?"flower":i.shrub?"shrub":"tree"} \xB7 ${n}. You have grown ${t}${i.fl?t>1?" patches":" patch":""}.`:`${vh[i.rar]||""} \xB7 ${n}. Grow ${i.fl?"flowers":i.shrub?"shrubs (under 20 min)":"trees (20 min or more)"} with Random in this climate to find it${i.rar?"; longer focus makes it likelier":""}.`,nt("kGrow").style.display=t&&!W.showcase?"":"none",nt("kGrow").onclick=()=>{W.grow=i.fl?"flower":"tree";let s=Lh();W.clim=i.clim.includes(s)?s:i.clim[0],!i.fl&&i.shrub&&W.focusMin>=20&&(W.focusMin=15),!i.fl&&!i.shrub&&W.focusMin<20&&(W.focusMin=25),bt.set("focusMin",W.focusMin),bt.set("grow",W.grow),W.choice[$r()]=i.id,bt.set("choice",W.choice),xi(),rs("sFocus")},e.classList.add("on")}nt("kBack").onclick=()=>nt("albumDetail").classList.remove("on");nt("bAlbum").onclick=()=>{Xh(),rs("sAlbum")};nt("bAlbumClose").onclick=Nn;var Mh=[[3,2],[2,1],[1,1],[0,1],[3,2],[0,1],[3,2],[0,1]],Be=16,Un=null,Ke=!1,_i=-1,Ds=new Map;function lv(i){let t=i.gx+","+i.gz+":"+i.templ+":"+W.plants.length;if(Ds.has(t))return Ds.get(t);let e=32,n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d"),r=s.createImageData(e,e),a=[[.36,.66,.24],[.4,.64,.28],[.31,.53,.36]][i.biome]||[.4,.64,.28];for(let o=0;o<e;o++)for(let l=0;l<e;l++){let h=i.gx*32+l+.5,c=i.gz*32+o+.5,u=Q.groundY(h,c),f=Q.surfaceY(h,c),p=Q.at(h,c),g;if(f>u+.04){let m=Math.min(1,(f-u)/1.5);g=[.38-.2*m,.62-.22*m,.78-.12*m]}else{let m=Math.max(-1,Math.min(1,(Q.groundY(h-1,c-1)-u)*.9)),d=p?Math.max(0,Math.min(1,(p.soil-.1)*2.5+(Q.slope(h,c)-.7))):0;g=a.map((y,_)=>(y*(1-d)+[.55,.54,.5][_]*d)*(1+.05*(u-8)*.25)*(1-.28*m))}let x=(o*e+l)*4;r.data[x]=g[0]*255,r.data[x+1]=g[1]*255,r.data[x+2]=g[2]*255,r.data[x+3]=255}s.putImageData(r,0,0),s.fillStyle="rgba(20,52,24,.85)";for(let o of Nt.plants())o.tile===i.i&&!(o.flags&1)&&s.fillRect(Math.floor(o.x-i.gx*32),Math.floor(o.z-i.gz*32),1,1);s.fillStyle="rgba(236,140,190,.9)";for(let o of Nt.plants())o.tile===i.i&&o.flags&1&&s.fillRect(Math.floor(o.x-i.gx*32),Math.floor(o.z-i.gz*32),1,1);return Ds.set(t,n),n}var Kr=(i,t)=>Q.land.tiles.find(e=>e.gx===i&&e.gz===t);function qh(i,t){return i<0||t<0||i>=Be||t>=Be||Kr(i,t)?!1:[[1,0],[-1,0],[0,1],[0,-1]].some(([e,n])=>Kr(i+e,t+n))}var cv=(i,t)=>[0,1,2,3,4,5,6,7].filter(e=>Nt.fits(i,t,e));function hv(){return Math.floor(De.w>De.h?Math.min(De.h-100,De.w-330,460):Math.min(De.w-68,460))}var Dn={x0:0,z0:0,n:Be};function uv(){let i=Q.land.tiles;if(!i.length)return{x0:0,z0:0,n:Be};let t=Math.min(...i.map(a=>a.gx))-2,e=Math.max(...i.map(a=>a.gx))+2,n=Math.min(...i.map(a=>a.gz))-2,s=Math.max(...i.map(a=>a.gz))+2,r=Math.min(Be,Math.max(7,e-t+1,s-n+1));return t=Math.max(0,Math.min(Be-r,Math.round((t+e+1-r)/2))),n=Math.max(0,Math.min(Be-r,Math.round((n+s+1-r)/2))),{x0:t,z0:n,n:r}}function Yh(){Dn=uv();let i=nt("mapCv"),t=hv(),e=Math.min(3,devicePixelRatio||1),n=t/Dn.n;i.style.width=i.style.height=t+"px",i.nextElementSibling.style.height=De.w>De.h?t+"px":"",i.width=i.height=Math.round(t*e);let s=i.getContext("2d");s.setTransform(e,0,0,e,0,0),s.imageSmoothingEnabled=!1,s.fillStyle="#0d1412",s.fillRect(0,0,t,t),s.strokeStyle="rgba(255,255,255,.06)",s.lineWidth=1,s.translate(-Dn.x0*n,-Dn.z0*n);for(let o=1;o<Be;o++)s.beginPath(),s.moveTo(o*n,0),s.lineTo(o*n,Be*n),s.moveTo(0,o*n),s.lineTo(Be*n,o*n),s.stroke();for(let o of Q.land.tiles)s.drawImage(lv(o),o.gx*n,o.gz*n,n,n);if(!W.showcase&&!Ke){s.setLineDash([3,3]),s.strokeStyle="rgba(200,240,190,.45)",s.fillStyle="rgba(200,240,190,.7)",s.font=`${Math.round(n*.6)}px -apple-system,sans-serif`,s.textAlign="center",s.textBaseline="middle";for(let o=0;o<Be;o++)for(let l=0;l<Be;l++)qh(l,o)&&(s.strokeRect(l*n+2.5,o*n+2.5,n-5,n-5),s.fillText("+",l*n+n/2,o*n+n/2+1));s.setLineDash([])}let r=Q.goal.tx/32*n,a=Q.goal.tz/32*n;s.fillStyle="#fff",s.beginPath(),s.arc(r,a,Math.max(2.5,n*.12),0,7),s.fill(),Un&&(s.strokeStyle="#ffe27a",s.lineWidth=2,s.strokeRect(Un[0]*n+1,Un[1]*n+1,n-2,n-2)),$h()}function $h(){let i=nt("mapPanel");i.innerHTML="";let t=(l,h,c)=>{let u=document.createElement(l);return h&&(u.className=h),c!=null&&(u.textContent=c),i.appendChild(u),u};if(Ke&&t("div","small big","Choose the land for your forest. You can add more land next to it later, on the Map."),!Un){t("div","small big",W.showcase?"The showcase world. Tap a tile to go there.":"Tap a tile to go there, or a + to add land next to yours.");return}let[e,n]=Un,s=Kr(e,n);if(s&&!Ke){t("h4","",s.name);let[l]=Mh[s.templ]||[0],h=Nt.plants().filter(f=>f.tile===s.i),c=h.filter(f=>!(f.flags&1)).length;t("div","small big",`${yh[l]} \xB7 ${Us[0][s.biome]} \xB7 ${c} trees and shrubs${h.length-c?`, ${h.length-c} flower patches`:""}`);let u=t("button","primary go hit","Go there");u.onclick=()=>{Nn(),Object.assign(Q.goal,{tx:s.gx*32+16,tz:s.gz*32+16,dist:Math.max(Q.goal.dist,34),lift:0})};return}let r=Ke?[0,1,2,3,4,5,6,7]:cv(e,n);if(!r.length){t("div","small big","No style of land fits here (the neighbours are too high or too low).");return}r.includes(_i)||(_i=r.includes(2)?2:r[0]),t("h4","",Ke?"Your first land":"New land here");let a=t("div","styles");for(let l of r){let[h,c]=Mh[l],u=document.createElement("button");u.className="hit"+(l===_i?" sel":""),u.innerHTML="<b></b><span></span>",u.children[0].textContent=Nt.templName(l),u.children[1].textContent=`${yh[h]} \xB7 ${Us[0][c]}`,u.onclick=()=>{_i=l,$h()},a.appendChild(u)}let o=t("button","primary go hit",Ke?"Start here":"Add this land");o.onclick=()=>fv(e,n,_i)}function fv(i,t,e){let n=Math.random()*65535|0|1,s=Ke;s?(W.world=[[i,t,e,n]],Ke=!1,bt.set("firstDone",!0)):W.world.push([i,t,e,n]),bt.set("world",W.world),Nn(),dv(!s),Object.assign(Q.goal,{tx:i*32+16,tz:t*32+16,dist:44,pitch:.6,lift:0}),pn(`${Nt.templName(e)} added`,1800)}function dv(i){Q.resetPlants(),Ds.clear(),Xr(W.world),Q.setWorld(i),El(),Q.syncGarden(Nt.plants()),jr()}nt("mapCv").addEventListener("pointerdown",i=>{let t=nt("mapCv"),e=t.getBoundingClientRect(),n=t.offsetWidth,[s,r]=Is(i.clientX-(e.left+e.width/2),i.clientY-(e.top+e.height/2)),a=Dn.x0+Math.floor((s+n/2)/n*Dn.n),o=Dn.z0+Math.floor((r+n/2)/n*Dn.n);a<0||o<0||a>=Be||o>=Be||Ke||(Kr(a,o)||!W.showcase&&qh(a,o)?(Un=[a,o],_i=-1):Un=null,Yh())});function Zh(i=!1){if(Ke=i,i)Un=[W.world[0][0],W.world[0][1]];else{let t=Q.areaAt(Q.goal.tx,Q.goal.tz);Un=t?[t.t.gx,t.t.gz]:null}_i=i?W.world[0][2]:-1,nt("mapTitle").textContent=i?"Welcome to Focus Forest":"Map",rs("sMap"),Yh()}nt("bMap").onclick=()=>Zh(!1);nt("bMapClose").onclick=()=>{Ke&&(Ke=!1,bt.set("firstDone",!0)),Nn()};function Jh(){return{app:"Focus Forest",v:yl,saved:new Date().toISOString(),world:W.world,plants:W.plants,totalMs:W.totalMs,sessions:W.sessions,choice:W.choice}}async function pv(){let i=`focus-forest-${new Date().toISOString().slice(0,10)}.json`,t=new Blob([JSON.stringify(Jh())],{type:"application/json"});try{let n=new File([t],i,{type:"application/json"});if(navigator.canShare?.({files:[n]})){await navigator.share({files:[n]}),bt.set("lastBackup",Date.now()),pn("Saved a copy");return}}catch(n){if(n.name==="AbortError")return}let e=document.createElement("a");e.href=URL.createObjectURL(t),e.download=i,document.body.appendChild(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3),bt.set("lastBackup",Date.now()),pn("Saved a copy")}var sa=null;async function mv(i){let t=null;try{t=JSON.parse(await i.text())}catch{}if(!t||t.app!=="Focus Forest"||!Array.isArray(t.world)||!Array.isArray(t.plants)||!t.world.length){pn("That is not a Focus Forest copy",2200);return}sa=t,Je()}function gv(){let i=sa;i&&(bt.set("before-restore",Jh()),bt.set("world",i.world),bt.set("plants",i.plants),bt.set("totalMs",i.totalMs||0),bt.set("sessions",i.sessions||[]),bt.set("choice",i.choice||{}),bt.set("focus",null),bt.set("firstDone",!0),location.reload())}nt("bBackup").onclick=pv;nt("bRestore").onclick=()=>nt("fileIn").click();nt("fileIn").onchange=i=>{let t=i.target.files[0];i.target.value="",t&&mv(t)};nt("bRestoreYes").onclick=gv;nt("bRestoreNo").onclick=()=>{sa=null,Je()};navigator.storage?.persist?.().catch(()=>{});var Os=!1,Kh=null;nt("bDark").onclick=()=>{Os=!0,nt("dark").classList.add("on"),W.sleep==="dim"&&jh()};function jh(){if(!Os)return;let i=nt("dimText");i.textContent=Math.floor(ss()/6e4)+" min",i.style.left=40+Math.random()*(innerWidth-140)+"px",i.style.top=innerHeight*.55+Math.random()*innerHeight*.3+"px",Kh=setTimeout(jh,6e4-ss()%6e4+50)}function Qh(){Os&&(Os=!1,clearTimeout(Kh),nt("dark").classList.remove("on"),nt("dimText").textContent="")}nt("dark").addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),Qh()});var Ln=null;addEventListener("pointerdown",()=>{if(Ln)Ln.state==="suspended"&&Ln.resume();else try{Ln=new(window.AudioContext||window.webkitAudioContext)}catch{}},{capture:!0});function vv(){if(!Ln)return;let i=Ln.currentTime;[[784,0],[988,.18],[1319,.36]].forEach(([t,e])=>{let n=Ln.createOscillator(),s=Ln.createGain();n.type="sine",n.frequency.value=t,s.gain.setValueAtTime(0,i+e),s.gain.linearRampToValueAtTime(.18,i+e+.02),s.gain.exponentialRampToValueAtTime(.001,i+e+1.2),n.connect(s).connect(Ln.destination),n.start(i+e),n.stop(i+e+1.3)})}var Wr=performance.now(),xl=0,_l=Wr;function tu(i){if(requestAnimationFrame(tu),Os||document.hidden){Wr=i;return}let t=Math.min(.1,(i-Wr)/1e3);if(Wr=i,vt&&!vt.done&&(ev(i),Ue.size===0&&(Q.goal.yaw+=t*.035)),Zg(i),Q.update(t,i/1e3),xl++,i-_l>500){Tl(),vt&&!vt.done&&!vt.lamp&&Q.night>.35&&(vt.lamp=!0,Q.showLamp(!0,vt.view));let e=Nt.tileAt(Q.cam.tx,Q.cam.tz),n=e>=0?Q.land.tiles.find(r=>r.i===e):null,s=n?n.name:"";nt("tileName").textContent!==s&&(nt("tileName").textContent=s),W.showFps&&(nt("fps").textContent=`${Math.round(xl*1e3/(i-_l))} fps \xB7 ${Q.size[0]}\xD7${Q.size[1]}`),xl=0,_l=i}}ln(!1);requestAnimationFrame(tu);if("serviceWorker"in navigator&&(location.hostname.endsWith("github.io")||location.search.includes("sw"))){navigator.serviceWorker.register("sw.js").catch(()=>{});let i=!1,t=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{i=t}),document.addEventListener("visibilitychange",()=>{i&&!document.hidden&&!vt&&!document.querySelector(".sheet.on")&&location.reload()})}if(!bt.get("firstDone",!1)&&!W.plants.length)setTimeout(()=>Zh(!0),500);else{let i=bt.get("focus",null);i&&Fh(i)&&pn("Your focus goes on",2200)}window.__ff={S:W,scene:Q,core:Nt,relayout:ln,loadWorld:wh,get F(){return vt},MV:()=>Dn,skip(i){vt&&(vt.acc+=i,na())}};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
