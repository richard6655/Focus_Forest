var xl="170";var Wu=0,uc=1,Xu=2;var hh=1,qu=2,Tn=3,jn=0,Ne=1,me=2,Kn=0,Zi=1,Ps=2,fc=3,dc=4,Yu=5,yi=100,$u=101,Zu=102,Ku=103,Ju=104,ju=200,Qu=201,tf=202,ef=203,no=204,io=205,nf=206,sf=207,rf=208,af=209,of=210,lf=211,cf=212,hf=213,uf=214,so=0,ro=1,ao=2,Qi=3,oo=4,lo=5,co=6,ho=7,uh=0,ff=1,df=2,Jn=0,pf=1,mf=2,gf=3,vf=4,xf=5,yf=6,_f=7;var fh=300,ts=301,es=302,uo=303,fo=304,Gr=306,po=1e3,wi=1001,mo=1002,we=1003,Mf=1004;var tr=1005;var De=1006,Ta=1007;var bi=1008;var In=1009,dh=1010,ph=1011,Is=1012,yl=1013,Qe=1014,Rn=1015,Ri=1016,_l=1017,Ml=1018,ns=1020,mh=35902,gh=1021,vh=1022,ln=1023,xh=1024,yh=1025,Ki=1026,is=1027,_h=1028,wl=1029,Mh=1030,bl=1031;var Sl=1033,wr=33776,br=33777,Sr=33778,Er=33779,go=35840,vo=35841,xo=35842,yo=35843,_o=36196,Mo=37492,wo=37496,bo=37808,So=37809,Eo=37810,To=37811,Ao=37812,Ro=37813,Co=37814,Po=37815,Io=37816,Lo=37817,Do=37818,No=37819,Uo=37820,Fo=37821,Tr=36492,zo=36494,Oo=36495,wh=36283,Bo=36284,ko=36285,Ho=36286;var Ar=2300,Vo=2301,Aa=2302,pc=2400,mc=2401,gc=2402;var wf=3200,bf=3201;var Sf=0,Ef=1,$n="",je="srgb",ni="srgb-linear",Wr="linear",le="srgb";var Ni=7680;var vc=519,Tf=512,Af=513,Rf=514,bh=515,Cf=516,Pf=517,If=518,Lf=519,xc=35044,ii=35048;var yc="300 es",Cn=2e3,Rr=2001,Qn=class{addEventListener(t,e){this._listeners===void 0&&(this._listeners={});let n=this._listeners;n[t]===void 0&&(n[t]=[]),n[t].indexOf(e)===-1&&n[t].push(e)}hasEventListener(t,e){if(this._listeners===void 0)return!1;let n=this._listeners;return n[t]!==void 0&&n[t].indexOf(e)!==-1}removeEventListener(t,e){if(this._listeners===void 0)return;let s=this._listeners[t];if(s!==void 0){let r=s.indexOf(e);r!==-1&&s.splice(r,1)}}dispatchEvent(t){if(this._listeners===void 0)return;let n=this._listeners[t.type];if(n!==void 0){t.target=this;let s=n.slice(0);for(let r=0,a=s.length;r<a;r++)s[r].call(this,t);t.target=null}}},Ie=["00","01","02","03","04","05","06","07","08","09","0a","0b","0c","0d","0e","0f","10","11","12","13","14","15","16","17","18","19","1a","1b","1c","1d","1e","1f","20","21","22","23","24","25","26","27","28","29","2a","2b","2c","2d","2e","2f","30","31","32","33","34","35","36","37","38","39","3a","3b","3c","3d","3e","3f","40","41","42","43","44","45","46","47","48","49","4a","4b","4c","4d","4e","4f","50","51","52","53","54","55","56","57","58","59","5a","5b","5c","5d","5e","5f","60","61","62","63","64","65","66","67","68","69","6a","6b","6c","6d","6e","6f","70","71","72","73","74","75","76","77","78","79","7a","7b","7c","7d","7e","7f","80","81","82","83","84","85","86","87","88","89","8a","8b","8c","8d","8e","8f","90","91","92","93","94","95","96","97","98","99","9a","9b","9c","9d","9e","9f","a0","a1","a2","a3","a4","a5","a6","a7","a8","a9","aa","ab","ac","ad","ae","af","b0","b1","b2","b3","b4","b5","b6","b7","b8","b9","ba","bb","bc","bd","be","bf","c0","c1","c2","c3","c4","c5","c6","c7","c8","c9","ca","cb","cc","cd","ce","cf","d0","d1","d2","d3","d4","d5","d6","d7","d8","d9","da","db","dc","dd","de","df","e0","e1","e2","e3","e4","e5","e6","e7","e8","e9","ea","eb","ec","ed","ee","ef","f0","f1","f2","f3","f4","f5","f6","f7","f8","f9","fa","fb","fc","fd","fe","ff"];var Ra=Math.PI/180,Go=180/Math.PI;function Us(){let i=Math.random()*4294967295|0,t=Math.random()*4294967295|0,e=Math.random()*4294967295|0,n=Math.random()*4294967295|0;return(Ie[i&255]+Ie[i>>8&255]+Ie[i>>16&255]+Ie[i>>24&255]+"-"+Ie[t&255]+Ie[t>>8&255]+"-"+Ie[t>>16&15|64]+Ie[t>>24&255]+"-"+Ie[e&63|128]+Ie[e>>8&255]+"-"+Ie[e>>16&255]+Ie[e>>24&255]+Ie[n&255]+Ie[n>>8&255]+Ie[n>>16&255]+Ie[n>>24&255]).toLowerCase()}function Ve(i,t,e){return Math.max(t,Math.min(e,i))}function Df(i,t){return(i%t+t)%t}function Ca(i,t,e){return(1-e)*i+e*t}function ws(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return i/4294967295;case Uint16Array:return i/65535;case Uint8Array:return i/255;case Int32Array:return Math.max(i/2147483647,-1);case Int16Array:return Math.max(i/32767,-1);case Int8Array:return Math.max(i/127,-1);default:throw new Error("Invalid component type.")}}function He(i,t){switch(t.constructor){case Float32Array:return i;case Uint32Array:return Math.round(i*4294967295);case Uint16Array:return Math.round(i*65535);case Uint8Array:return Math.round(i*255);case Int32Array:return Math.round(i*2147483647);case Int16Array:return Math.round(i*32767);case Int8Array:return Math.round(i*127);default:throw new Error("Invalid component type.")}}var jt=class i{constructor(t=0,e=0){i.prototype.isVector2=!0,this.x=t,this.y=e}get width(){return this.x}set width(t){this.x=t}get height(){return this.y}set height(t){this.y=t}set(t,e){return this.x=t,this.y=e,this}setScalar(t){return this.x=t,this.y=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y)}copy(t){return this.x=t.x,this.y=t.y,this}add(t){return this.x+=t.x,this.y+=t.y,this}addScalar(t){return this.x+=t,this.y+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this}subScalar(t){return this.x-=t,this.y-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this}multiply(t){return this.x*=t.x,this.y*=t.y,this}multiplyScalar(t){return this.x*=t,this.y*=t,this}divide(t){return this.x/=t.x,this.y/=t.y,this}divideScalar(t){return this.multiplyScalar(1/t)}applyMatrix3(t){let e=this.x,n=this.y,s=t.elements;return this.x=s[0]*e+s[3]*n+s[6],this.y=s[1]*e+s[4]*n+s[7],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this}negate(){return this.x=-this.x,this.y=-this.y,this}dot(t){return this.x*t.x+this.y*t.y}cross(t){return this.x*t.y-this.y*t.x}lengthSq(){return this.x*this.x+this.y*this.y}length(){return Math.sqrt(this.x*this.x+this.y*this.y)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)}normalize(){return this.divideScalar(this.length()||1)}angle(){return Math.atan2(-this.y,-this.x)+Math.PI}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y;return e*e+n*n}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this}equals(t){return t.x===this.x&&t.y===this.y}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this}rotateAround(t,e){let n=Math.cos(e),s=Math.sin(e),r=this.x-t.x,a=this.y-t.y;return this.x=r*n-a*s+t.x,this.y=r*s+a*n+t.y,this}random(){return this.x=Math.random(),this.y=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y}},Xt=class i{constructor(t,e,n,s,r,a,o,l,c){i.prototype.isMatrix3=!0,this.elements=[1,0,0,0,1,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c)}set(t,e,n,s,r,a,o,l,c){let h=this.elements;return h[0]=t,h[1]=s,h[2]=o,h[3]=e,h[4]=r,h[5]=l,h[6]=n,h[7]=a,h[8]=c,this}identity(){return this.set(1,0,0,0,1,0,0,0,1),this}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],this}extractBasis(t,e,n){return t.setFromMatrix3Column(this,0),e.setFromMatrix3Column(this,1),n.setFromMatrix3Column(this,2),this}setFromMatrix4(t){let e=t.elements;return this.set(e[0],e[4],e[8],e[1],e[5],e[9],e[2],e[6],e[10]),this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[3],l=n[6],c=n[1],h=n[4],u=n[7],f=n[2],p=n[5],g=n[8],v=s[0],m=s[3],d=s[6],y=s[1],_=s[4],x=s[7],P=s[2],E=s[5],A=s[8];return r[0]=a*v+o*y+l*P,r[3]=a*m+o*_+l*E,r[6]=a*d+o*x+l*A,r[1]=c*v+h*y+u*P,r[4]=c*m+h*_+u*E,r[7]=c*d+h*x+u*A,r[2]=f*v+p*y+g*P,r[5]=f*m+p*_+g*E,r[8]=f*d+p*x+g*A,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[3]*=t,e[6]*=t,e[1]*=t,e[4]*=t,e[7]*=t,e[2]*=t,e[5]*=t,e[8]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8];return e*a*h-e*o*c-n*r*h+n*o*l+s*r*c-s*a*l}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=h*a-o*c,f=o*l-h*r,p=c*r-a*l,g=e*u+n*f+s*p;if(g===0)return this.set(0,0,0,0,0,0,0,0,0);let v=1/g;return t[0]=u*v,t[1]=(s*c-h*n)*v,t[2]=(o*n-s*a)*v,t[3]=f*v,t[4]=(h*e-s*l)*v,t[5]=(s*r-o*e)*v,t[6]=p*v,t[7]=(n*l-c*e)*v,t[8]=(a*e-n*r)*v,this}transpose(){let t,e=this.elements;return t=e[1],e[1]=e[3],e[3]=t,t=e[2],e[2]=e[6],e[6]=t,t=e[5],e[5]=e[7],e[7]=t,this}getNormalMatrix(t){return this.setFromMatrix4(t).invert().transpose()}transposeIntoArray(t){let e=this.elements;return t[0]=e[0],t[1]=e[3],t[2]=e[6],t[3]=e[1],t[4]=e[4],t[5]=e[7],t[6]=e[2],t[7]=e[5],t[8]=e[8],this}setUvTransform(t,e,n,s,r,a,o){let l=Math.cos(r),c=Math.sin(r);return this.set(n*l,n*c,-n*(l*a+c*o)+a+t,-s*c,s*l,-s*(-c*a+l*o)+o+e,0,0,1),this}scale(t,e){return this.premultiply(Pa.makeScale(t,e)),this}rotate(t){return this.premultiply(Pa.makeRotation(-t)),this}translate(t,e){return this.premultiply(Pa.makeTranslation(t,e)),this}makeTranslation(t,e){return t.isVector2?this.set(1,0,t.x,0,1,t.y,0,0,1):this.set(1,0,t,0,1,e,0,0,1),this}makeRotation(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,n,e,0,0,0,1),this}makeScale(t,e){return this.set(t,0,0,0,e,0,0,0,1),this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<9;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<9;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t}clone(){return new this.constructor().fromArray(this.elements)}},Pa=new Xt;function Sh(i){for(let t=i.length-1;t>=0;--t)if(i[t]>=65535)return!0;return!1}function Cr(i){return document.createElementNS("http://www.w3.org/1999/xhtml",i)}function Nf(){let i=Cr("canvas");return i.style.display="block",i}var _c={};function As(i){i in _c||(_c[i]=!0,console.warn(i))}function Uf(i,t,e){return new Promise(function(n,s){function r(){switch(i.clientWaitSync(t,i.SYNC_FLUSH_COMMANDS_BIT,0)){case i.WAIT_FAILED:s();break;case i.TIMEOUT_EXPIRED:setTimeout(r,e);break;default:n()}}setTimeout(r,e)})}function Ff(i){let t=i.elements;t[2]=.5*t[2]+.5*t[3],t[6]=.5*t[6]+.5*t[7],t[10]=.5*t[10]+.5*t[11],t[14]=.5*t[14]+.5*t[15]}function zf(i){let t=i.elements;t[11]===-1?(t[10]=-t[10]-1,t[14]=-t[14]):(t[10]=-t[10],t[14]=-t[14]+1)}var ee={enabled:!0,workingColorSpace:ni,spaces:{},convert:function(i,t,e){return this.enabled===!1||t===e||!t||!e||(this.spaces[t].transfer===le&&(i.r=Pn(i.r),i.g=Pn(i.g),i.b=Pn(i.b)),this.spaces[t].primaries!==this.spaces[e].primaries&&(i.applyMatrix3(this.spaces[t].toXYZ),i.applyMatrix3(this.spaces[e].fromXYZ)),this.spaces[e].transfer===le&&(i.r=Ji(i.r),i.g=Ji(i.g),i.b=Ji(i.b))),i},fromWorkingColorSpace:function(i,t){return this.convert(i,this.workingColorSpace,t)},toWorkingColorSpace:function(i,t){return this.convert(i,t,this.workingColorSpace)},getPrimaries:function(i){return this.spaces[i].primaries},getTransfer:function(i){return i===$n?Wr:this.spaces[i].transfer},getLuminanceCoefficients:function(i,t=this.workingColorSpace){return i.fromArray(this.spaces[t].luminanceCoefficients)},define:function(i){Object.assign(this.spaces,i)},_getMatrix:function(i,t,e){return i.copy(this.spaces[t].toXYZ).multiply(this.spaces[e].fromXYZ)},_getDrawingBufferColorSpace:function(i){return this.spaces[i].outputColorSpaceConfig.drawingBufferColorSpace},_getUnpackColorSpace:function(i=this.workingColorSpace){return this.spaces[i].workingColorSpaceConfig.unpackColorSpace}};function Pn(i){return i<.04045?i*.0773993808:Math.pow(i*.9478672986+.0521327014,2.4)}function Ji(i){return i<.0031308?i*12.92:1.055*Math.pow(i,.41666)-.055}var Mc=[.64,.33,.3,.6,.15,.06],wc=[.2126,.7152,.0722],bc=[.3127,.329],Sc=new Xt().set(.4123908,.3575843,.1804808,.212639,.7151687,.0721923,.0193308,.1191948,.9505322),Ec=new Xt().set(3.2409699,-1.5373832,-.4986108,-.9692436,1.8759675,.0415551,.0556301,-.203977,1.0569715);ee.define({[ni]:{primaries:Mc,whitePoint:bc,transfer:Wr,toXYZ:Sc,fromXYZ:Ec,luminanceCoefficients:wc,workingColorSpaceConfig:{unpackColorSpace:je},outputColorSpaceConfig:{drawingBufferColorSpace:je}},[je]:{primaries:Mc,whitePoint:bc,transfer:le,toXYZ:Sc,fromXYZ:Ec,luminanceCoefficients:wc,outputColorSpaceConfig:{drawingBufferColorSpace:je}}});var Ui,Wo=class{static getDataURL(t){if(/^data:/i.test(t.src)||typeof HTMLCanvasElement>"u")return t.src;let e;if(t instanceof HTMLCanvasElement)e=t;else{Ui===void 0&&(Ui=Cr("canvas")),Ui.width=t.width,Ui.height=t.height;let n=Ui.getContext("2d");t instanceof ImageData?n.putImageData(t,0,0):n.drawImage(t,0,0,t.width,t.height),e=Ui}return e.width>2048||e.height>2048?(console.warn("THREE.ImageUtils.getDataURL: Image converted to jpg for performance reasons",t),e.toDataURL("image/jpeg",.6)):e.toDataURL("image/png")}static sRGBToLinear(t){if(typeof HTMLImageElement<"u"&&t instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&t instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&t instanceof ImageBitmap){let e=Cr("canvas");e.width=t.width,e.height=t.height;let n=e.getContext("2d");n.drawImage(t,0,0,t.width,t.height);let s=n.getImageData(0,0,t.width,t.height),r=s.data;for(let a=0;a<r.length;a++)r[a]=Pn(r[a]/255)*255;return n.putImageData(s,0,0),e}else if(t.data){let e=t.data.slice(0);for(let n=0;n<e.length;n++)e instanceof Uint8Array||e instanceof Uint8ClampedArray?e[n]=Math.floor(Pn(e[n]/255)*255):e[n]=Pn(e[n]);return{data:e,width:t.width,height:t.height}}else return console.warn("THREE.ImageUtils.sRGBToLinear(): Unsupported image type. No color space conversion applied."),t}},Of=0,Pr=class{constructor(t=null){this.isSource=!0,Object.defineProperty(this,"id",{value:Of++}),this.uuid=Us(),this.data=t,this.dataReady=!0,this.version=0}set needsUpdate(t){t===!0&&this.version++}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.images[this.uuid]!==void 0)return t.images[this.uuid];let n={uuid:this.uuid,url:""},s=this.data;if(s!==null){let r;if(Array.isArray(s)){r=[];for(let a=0,o=s.length;a<o;a++)s[a].isDataTexture?r.push(Ia(s[a].image)):r.push(Ia(s[a]))}else r=Ia(s);n.url=r}return e||(t.images[this.uuid]=n),n}};function Ia(i){return typeof HTMLImageElement<"u"&&i instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&i instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&i instanceof ImageBitmap?Wo.getDataURL(i):i.data?{data:Array.from(i.data),width:i.width,height:i.height,type:i.data.constructor.name}:(console.warn("THREE.Texture: Unable to serialize Texture."),{})}var Bf=0,$e=class i extends Qn{constructor(t=i.DEFAULT_IMAGE,e=i.DEFAULT_MAPPING,n=wi,s=wi,r=De,a=bi,o=ln,l=In,c=i.DEFAULT_ANISOTROPY,h=$n){super(),this.isTexture=!0,Object.defineProperty(this,"id",{value:Bf++}),this.uuid=Us(),this.name="",this.source=new Pr(t),this.mipmaps=[],this.mapping=e,this.channel=0,this.wrapS=n,this.wrapT=s,this.magFilter=r,this.minFilter=a,this.anisotropy=c,this.format=o,this.internalFormat=null,this.type=l,this.offset=new jt(0,0),this.repeat=new jt(1,1),this.center=new jt(0,0),this.rotation=0,this.matrixAutoUpdate=!0,this.matrix=new Xt,this.generateMipmaps=!0,this.premultiplyAlpha=!1,this.flipY=!0,this.unpackAlignment=4,this.colorSpace=h,this.userData={},this.version=0,this.onUpdate=null,this.isRenderTargetTexture=!1,this.pmremVersion=0}get image(){return this.source.data}set image(t=null){this.source.data=t}updateMatrix(){this.matrix.setUvTransform(this.offset.x,this.offset.y,this.repeat.x,this.repeat.y,this.rotation,this.center.x,this.center.y)}clone(){return new this.constructor().copy(this)}copy(t){return this.name=t.name,this.source=t.source,this.mipmaps=t.mipmaps.slice(0),this.mapping=t.mapping,this.channel=t.channel,this.wrapS=t.wrapS,this.wrapT=t.wrapT,this.magFilter=t.magFilter,this.minFilter=t.minFilter,this.anisotropy=t.anisotropy,this.format=t.format,this.internalFormat=t.internalFormat,this.type=t.type,this.offset.copy(t.offset),this.repeat.copy(t.repeat),this.center.copy(t.center),this.rotation=t.rotation,this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrix.copy(t.matrix),this.generateMipmaps=t.generateMipmaps,this.premultiplyAlpha=t.premultiplyAlpha,this.flipY=t.flipY,this.unpackAlignment=t.unpackAlignment,this.colorSpace=t.colorSpace,this.userData=JSON.parse(JSON.stringify(t.userData)),this.needsUpdate=!0,this}toJSON(t){let e=t===void 0||typeof t=="string";if(!e&&t.textures[this.uuid]!==void 0)return t.textures[this.uuid];let n={metadata:{version:4.6,type:"Texture",generator:"Texture.toJSON"},uuid:this.uuid,name:this.name,image:this.source.toJSON(t).uuid,mapping:this.mapping,channel:this.channel,repeat:[this.repeat.x,this.repeat.y],offset:[this.offset.x,this.offset.y],center:[this.center.x,this.center.y],rotation:this.rotation,wrap:[this.wrapS,this.wrapT],format:this.format,internalFormat:this.internalFormat,type:this.type,colorSpace:this.colorSpace,minFilter:this.minFilter,magFilter:this.magFilter,anisotropy:this.anisotropy,flipY:this.flipY,generateMipmaps:this.generateMipmaps,premultiplyAlpha:this.premultiplyAlpha,unpackAlignment:this.unpackAlignment};return Object.keys(this.userData).length>0&&(n.userData=this.userData),e||(t.textures[this.uuid]=n),n}dispose(){this.dispatchEvent({type:"dispose"})}transformUv(t){if(this.mapping!==fh)return t;if(t.applyMatrix3(this.matrix),t.x<0||t.x>1)switch(this.wrapS){case po:t.x=t.x-Math.floor(t.x);break;case wi:t.x=t.x<0?0:1;break;case mo:Math.abs(Math.floor(t.x)%2)===1?t.x=Math.ceil(t.x)-t.x:t.x=t.x-Math.floor(t.x);break}if(t.y<0||t.y>1)switch(this.wrapT){case po:t.y=t.y-Math.floor(t.y);break;case wi:t.y=t.y<0?0:1;break;case mo:Math.abs(Math.floor(t.y)%2)===1?t.y=Math.ceil(t.y)-t.y:t.y=t.y-Math.floor(t.y);break}return this.flipY&&(t.y=1-t.y),t}set needsUpdate(t){t===!0&&(this.version++,this.source.needsUpdate=!0)}set needsPMREMUpdate(t){t===!0&&this.pmremVersion++}};$e.DEFAULT_IMAGE=null;$e.DEFAULT_MAPPING=fh;$e.DEFAULT_ANISOTROPY=1;var xe=class i{constructor(t=0,e=0,n=0,s=1){i.prototype.isVector4=!0,this.x=t,this.y=e,this.z=n,this.w=s}get width(){return this.z}set width(t){this.z=t}get height(){return this.w}set height(t){this.w=t}set(t,e,n,s){return this.x=t,this.y=e,this.z=n,this.w=s,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this.w=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setW(t){return this.w=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;case 3:this.w=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;case 3:return this.w;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z,this.w)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this.w=t.w!==void 0?t.w:1,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this.w+=t.w,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this.w+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this.w=t.w+e.w,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this.w+=t.w*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this.w-=t.w,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this.w-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this.w=t.w-e.w,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this.w*=t.w,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this.w*=t,this}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=this.w,a=t.elements;return this.x=a[0]*e+a[4]*n+a[8]*s+a[12]*r,this.y=a[1]*e+a[5]*n+a[9]*s+a[13]*r,this.z=a[2]*e+a[6]*n+a[10]*s+a[14]*r,this.w=a[3]*e+a[7]*n+a[11]*s+a[15]*r,this}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this.w/=t.w,this}divideScalar(t){return this.multiplyScalar(1/t)}setAxisAngleFromQuaternion(t){this.w=2*Math.acos(t.w);let e=Math.sqrt(1-t.w*t.w);return e<1e-4?(this.x=1,this.y=0,this.z=0):(this.x=t.x/e,this.y=t.y/e,this.z=t.z/e),this}setAxisAngleFromRotationMatrix(t){let e,n,s,r,l=t.elements,c=l[0],h=l[4],u=l[8],f=l[1],p=l[5],g=l[9],v=l[2],m=l[6],d=l[10];if(Math.abs(h-f)<.01&&Math.abs(u-v)<.01&&Math.abs(g-m)<.01){if(Math.abs(h+f)<.1&&Math.abs(u+v)<.1&&Math.abs(g+m)<.1&&Math.abs(c+p+d-3)<.1)return this.set(1,0,0,0),this;e=Math.PI;let _=(c+1)/2,x=(p+1)/2,P=(d+1)/2,E=(h+f)/4,A=(u+v)/4,C=(g+m)/4;return _>x&&_>P?_<.01?(n=0,s=.707106781,r=.707106781):(n=Math.sqrt(_),s=E/n,r=A/n):x>P?x<.01?(n=.707106781,s=0,r=.707106781):(s=Math.sqrt(x),n=E/s,r=C/s):P<.01?(n=.707106781,s=.707106781,r=0):(r=Math.sqrt(P),n=A/r,s=C/r),this.set(n,s,r,e),this}let y=Math.sqrt((m-g)*(m-g)+(u-v)*(u-v)+(f-h)*(f-h));return Math.abs(y)<.001&&(y=1),this.x=(m-g)/y,this.y=(u-v)/y,this.z=(f-h)/y,this.w=Math.acos((c+p+d-1)/2),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this.w=e[15],this}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this.w=Math.min(this.w,t.w),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this.w=Math.max(this.w,t.w),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this.w=Math.max(t.w,Math.min(e.w,this.w)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this.w=Math.max(t,Math.min(e,this.w)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this.w=Math.floor(this.w),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this.w=Math.ceil(this.w),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this.w=Math.round(this.w),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this.w=Math.trunc(this.w),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this.w=-this.w,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z+this.w*t.w}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z+this.w*this.w)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)+Math.abs(this.w)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this.w+=(t.w-this.w)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this.w=t.w+(e.w-t.w)*n,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z&&t.w===this.w}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this.w=t[e+3],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t[e+3]=this.w,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this.w=t.getW(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this.w=Math.random(),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z,yield this.w}},Xo=class extends Qn{constructor(t=1,e=1,n={}){super(),this.isRenderTarget=!0,this.width=t,this.height=e,this.depth=1,this.scissor=new xe(0,0,t,e),this.scissorTest=!1,this.viewport=new xe(0,0,t,e);let s={width:t,height:e,depth:1};n=Object.assign({generateMipmaps:!1,internalFormat:null,minFilter:De,depthBuffer:!0,stencilBuffer:!1,resolveDepthBuffer:!0,resolveStencilBuffer:!0,depthTexture:null,samples:0,count:1},n);let r=new $e(s,n.mapping,n.wrapS,n.wrapT,n.magFilter,n.minFilter,n.format,n.type,n.anisotropy,n.colorSpace);r.flipY=!1,r.generateMipmaps=n.generateMipmaps,r.internalFormat=n.internalFormat,this.textures=[];let a=n.count;for(let o=0;o<a;o++)this.textures[o]=r.clone(),this.textures[o].isRenderTargetTexture=!0;this.depthBuffer=n.depthBuffer,this.stencilBuffer=n.stencilBuffer,this.resolveDepthBuffer=n.resolveDepthBuffer,this.resolveStencilBuffer=n.resolveStencilBuffer,this.depthTexture=n.depthTexture,this.samples=n.samples}get texture(){return this.textures[0]}set texture(t){this.textures[0]=t}setSize(t,e,n=1){if(this.width!==t||this.height!==e||this.depth!==n){this.width=t,this.height=e,this.depth=n;for(let s=0,r=this.textures.length;s<r;s++)this.textures[s].image.width=t,this.textures[s].image.height=e,this.textures[s].image.depth=n;this.dispose()}this.viewport.set(0,0,t,e),this.scissor.set(0,0,t,e)}clone(){return new this.constructor().copy(this)}copy(t){this.width=t.width,this.height=t.height,this.depth=t.depth,this.scissor.copy(t.scissor),this.scissorTest=t.scissorTest,this.viewport.copy(t.viewport),this.textures.length=0;for(let n=0,s=t.textures.length;n<s;n++)this.textures[n]=t.textures[n].clone(),this.textures[n].isRenderTargetTexture=!0;let e=Object.assign({},t.texture.image);return this.texture.source=new Pr(e),this.depthBuffer=t.depthBuffer,this.stencilBuffer=t.stencilBuffer,this.resolveDepthBuffer=t.resolveDepthBuffer,this.resolveStencilBuffer=t.resolveStencilBuffer,t.depthTexture!==null&&(this.depthTexture=t.depthTexture.clone()),this.samples=t.samples,this}dispose(){this.dispatchEvent({type:"dispose"})}},Re=class extends Xo{constructor(t=1,e=1,n={}){super(t,e,n),this.isWebGLRenderTarget=!0}},Ir=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isDataArrayTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1,this.layerUpdates=new Set}addLayerUpdate(t){this.layerUpdates.add(t)}clearLayerUpdates(){this.layerUpdates.clear()}};var qo=class extends $e{constructor(t=null,e=1,n=1,s=1){super(null),this.isData3DTexture=!0,this.image={data:t,width:e,height:n,depth:s},this.magFilter=we,this.minFilter=we,this.wrapR=wi,this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var pn=class{constructor(t=0,e=0,n=0,s=1){this.isQuaternion=!0,this._x=t,this._y=e,this._z=n,this._w=s}static slerpFlat(t,e,n,s,r,a,o){let l=n[s+0],c=n[s+1],h=n[s+2],u=n[s+3],f=r[a+0],p=r[a+1],g=r[a+2],v=r[a+3];if(o===0){t[e+0]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u;return}if(o===1){t[e+0]=f,t[e+1]=p,t[e+2]=g,t[e+3]=v;return}if(u!==v||l!==f||c!==p||h!==g){let m=1-o,d=l*f+c*p+h*g+u*v,y=d>=0?1:-1,_=1-d*d;if(_>Number.EPSILON){let P=Math.sqrt(_),E=Math.atan2(P,d*y);m=Math.sin(m*E)/P,o=Math.sin(o*E)/P}let x=o*y;if(l=l*m+f*x,c=c*m+p*x,h=h*m+g*x,u=u*m+v*x,m===1-o){let P=1/Math.sqrt(l*l+c*c+h*h+u*u);l*=P,c*=P,h*=P,u*=P}}t[e]=l,t[e+1]=c,t[e+2]=h,t[e+3]=u}static multiplyQuaternionsFlat(t,e,n,s,r,a){let o=n[s],l=n[s+1],c=n[s+2],h=n[s+3],u=r[a],f=r[a+1],p=r[a+2],g=r[a+3];return t[e]=o*g+h*u+l*p-c*f,t[e+1]=l*g+h*f+c*u-o*p,t[e+2]=c*g+h*p+o*f-l*u,t[e+3]=h*g-o*u-l*f-c*p,t}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get w(){return this._w}set w(t){this._w=t,this._onChangeCallback()}set(t,e,n,s){return this._x=t,this._y=e,this._z=n,this._w=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._w)}copy(t){return this._x=t.x,this._y=t.y,this._z=t.z,this._w=t.w,this._onChangeCallback(),this}setFromEuler(t,e=!0){let n=t._x,s=t._y,r=t._z,a=t._order,o=Math.cos,l=Math.sin,c=o(n/2),h=o(s/2),u=o(r/2),f=l(n/2),p=l(s/2),g=l(r/2);switch(a){case"XYZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"YXZ":this._x=f*h*u+c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"ZXY":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u-f*p*g;break;case"ZYX":this._x=f*h*u-c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u+f*p*g;break;case"YZX":this._x=f*h*u+c*p*g,this._y=c*p*u+f*h*g,this._z=c*h*g-f*p*u,this._w=c*h*u-f*p*g;break;case"XZY":this._x=f*h*u-c*p*g,this._y=c*p*u-f*h*g,this._z=c*h*g+f*p*u,this._w=c*h*u+f*p*g;break;default:console.warn("THREE.Quaternion: .setFromEuler() encountered an unknown order: "+a)}return e===!0&&this._onChangeCallback(),this}setFromAxisAngle(t,e){let n=e/2,s=Math.sin(n);return this._x=t.x*s,this._y=t.y*s,this._z=t.z*s,this._w=Math.cos(n),this._onChangeCallback(),this}setFromRotationMatrix(t){let e=t.elements,n=e[0],s=e[4],r=e[8],a=e[1],o=e[5],l=e[9],c=e[2],h=e[6],u=e[10],f=n+o+u;if(f>0){let p=.5/Math.sqrt(f+1);this._w=.25/p,this._x=(h-l)*p,this._y=(r-c)*p,this._z=(a-s)*p}else if(n>o&&n>u){let p=2*Math.sqrt(1+n-o-u);this._w=(h-l)/p,this._x=.25*p,this._y=(s+a)/p,this._z=(r+c)/p}else if(o>u){let p=2*Math.sqrt(1+o-n-u);this._w=(r-c)/p,this._x=(s+a)/p,this._y=.25*p,this._z=(l+h)/p}else{let p=2*Math.sqrt(1+u-n-o);this._w=(a-s)/p,this._x=(r+c)/p,this._y=(l+h)/p,this._z=.25*p}return this._onChangeCallback(),this}setFromUnitVectors(t,e){let n=t.dot(e)+1;return n<Number.EPSILON?(n=0,Math.abs(t.x)>Math.abs(t.z)?(this._x=-t.y,this._y=t.x,this._z=0,this._w=n):(this._x=0,this._y=-t.z,this._z=t.y,this._w=n)):(this._x=t.y*e.z-t.z*e.y,this._y=t.z*e.x-t.x*e.z,this._z=t.x*e.y-t.y*e.x,this._w=n),this.normalize()}angleTo(t){return 2*Math.acos(Math.abs(Ve(this.dot(t),-1,1)))}rotateTowards(t,e){let n=this.angleTo(t);if(n===0)return this;let s=Math.min(1,e/n);return this.slerp(t,s),this}identity(){return this.set(0,0,0,1)}invert(){return this.conjugate()}conjugate(){return this._x*=-1,this._y*=-1,this._z*=-1,this._onChangeCallback(),this}dot(t){return this._x*t._x+this._y*t._y+this._z*t._z+this._w*t._w}lengthSq(){return this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w}length(){return Math.sqrt(this._x*this._x+this._y*this._y+this._z*this._z+this._w*this._w)}normalize(){let t=this.length();return t===0?(this._x=0,this._y=0,this._z=0,this._w=1):(t=1/t,this._x=this._x*t,this._y=this._y*t,this._z=this._z*t,this._w=this._w*t),this._onChangeCallback(),this}multiply(t){return this.multiplyQuaternions(this,t)}premultiply(t){return this.multiplyQuaternions(t,this)}multiplyQuaternions(t,e){let n=t._x,s=t._y,r=t._z,a=t._w,o=e._x,l=e._y,c=e._z,h=e._w;return this._x=n*h+a*o+s*c-r*l,this._y=s*h+a*l+r*o-n*c,this._z=r*h+a*c+n*l-s*o,this._w=a*h-n*o-s*l-r*c,this._onChangeCallback(),this}slerp(t,e){if(e===0)return this;if(e===1)return this.copy(t);let n=this._x,s=this._y,r=this._z,a=this._w,o=a*t._w+n*t._x+s*t._y+r*t._z;if(o<0?(this._w=-t._w,this._x=-t._x,this._y=-t._y,this._z=-t._z,o=-o):this.copy(t),o>=1)return this._w=a,this._x=n,this._y=s,this._z=r,this;let l=1-o*o;if(l<=Number.EPSILON){let p=1-e;return this._w=p*a+e*this._w,this._x=p*n+e*this._x,this._y=p*s+e*this._y,this._z=p*r+e*this._z,this.normalize(),this}let c=Math.sqrt(l),h=Math.atan2(c,o),u=Math.sin((1-e)*h)/c,f=Math.sin(e*h)/c;return this._w=a*u+this._w*f,this._x=n*u+this._x*f,this._y=s*u+this._y*f,this._z=r*u+this._z*f,this._onChangeCallback(),this}slerpQuaternions(t,e,n){return this.copy(t).slerp(e,n)}random(){let t=2*Math.PI*Math.random(),e=2*Math.PI*Math.random(),n=Math.random(),s=Math.sqrt(1-n),r=Math.sqrt(n);return this.set(s*Math.sin(t),s*Math.cos(t),r*Math.sin(e),r*Math.cos(e))}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._w===this._w}fromArray(t,e=0){return this._x=t[e],this._y=t[e+1],this._z=t[e+2],this._w=t[e+3],this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._w,t}fromBufferAttribute(t,e){return this._x=t.getX(e),this._y=t.getY(e),this._z=t.getZ(e),this._w=t.getW(e),this._onChangeCallback(),this}toJSON(){return this.toArray()}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._w}},D=class i{constructor(t=0,e=0,n=0){i.prototype.isVector3=!0,this.x=t,this.y=e,this.z=n}set(t,e,n){return n===void 0&&(n=this.z),this.x=t,this.y=e,this.z=n,this}setScalar(t){return this.x=t,this.y=t,this.z=t,this}setX(t){return this.x=t,this}setY(t){return this.y=t,this}setZ(t){return this.z=t,this}setComponent(t,e){switch(t){case 0:this.x=e;break;case 1:this.y=e;break;case 2:this.z=e;break;default:throw new Error("index is out of range: "+t)}return this}getComponent(t){switch(t){case 0:return this.x;case 1:return this.y;case 2:return this.z;default:throw new Error("index is out of range: "+t)}}clone(){return new this.constructor(this.x,this.y,this.z)}copy(t){return this.x=t.x,this.y=t.y,this.z=t.z,this}add(t){return this.x+=t.x,this.y+=t.y,this.z+=t.z,this}addScalar(t){return this.x+=t,this.y+=t,this.z+=t,this}addVectors(t,e){return this.x=t.x+e.x,this.y=t.y+e.y,this.z=t.z+e.z,this}addScaledVector(t,e){return this.x+=t.x*e,this.y+=t.y*e,this.z+=t.z*e,this}sub(t){return this.x-=t.x,this.y-=t.y,this.z-=t.z,this}subScalar(t){return this.x-=t,this.y-=t,this.z-=t,this}subVectors(t,e){return this.x=t.x-e.x,this.y=t.y-e.y,this.z=t.z-e.z,this}multiply(t){return this.x*=t.x,this.y*=t.y,this.z*=t.z,this}multiplyScalar(t){return this.x*=t,this.y*=t,this.z*=t,this}multiplyVectors(t,e){return this.x=t.x*e.x,this.y=t.y*e.y,this.z=t.z*e.z,this}applyEuler(t){return this.applyQuaternion(Tc.setFromEuler(t))}applyAxisAngle(t,e){return this.applyQuaternion(Tc.setFromAxisAngle(t,e))}applyMatrix3(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[3]*n+r[6]*s,this.y=r[1]*e+r[4]*n+r[7]*s,this.z=r[2]*e+r[5]*n+r[8]*s,this}applyNormalMatrix(t){return this.applyMatrix3(t).normalize()}applyMatrix4(t){let e=this.x,n=this.y,s=this.z,r=t.elements,a=1/(r[3]*e+r[7]*n+r[11]*s+r[15]);return this.x=(r[0]*e+r[4]*n+r[8]*s+r[12])*a,this.y=(r[1]*e+r[5]*n+r[9]*s+r[13])*a,this.z=(r[2]*e+r[6]*n+r[10]*s+r[14])*a,this}applyQuaternion(t){let e=this.x,n=this.y,s=this.z,r=t.x,a=t.y,o=t.z,l=t.w,c=2*(a*s-o*n),h=2*(o*e-r*s),u=2*(r*n-a*e);return this.x=e+l*c+a*u-o*h,this.y=n+l*h+o*c-r*u,this.z=s+l*u+r*h-a*c,this}project(t){return this.applyMatrix4(t.matrixWorldInverse).applyMatrix4(t.projectionMatrix)}unproject(t){return this.applyMatrix4(t.projectionMatrixInverse).applyMatrix4(t.matrixWorld)}transformDirection(t){let e=this.x,n=this.y,s=this.z,r=t.elements;return this.x=r[0]*e+r[4]*n+r[8]*s,this.y=r[1]*e+r[5]*n+r[9]*s,this.z=r[2]*e+r[6]*n+r[10]*s,this.normalize()}divide(t){return this.x/=t.x,this.y/=t.y,this.z/=t.z,this}divideScalar(t){return this.multiplyScalar(1/t)}min(t){return this.x=Math.min(this.x,t.x),this.y=Math.min(this.y,t.y),this.z=Math.min(this.z,t.z),this}max(t){return this.x=Math.max(this.x,t.x),this.y=Math.max(this.y,t.y),this.z=Math.max(this.z,t.z),this}clamp(t,e){return this.x=Math.max(t.x,Math.min(e.x,this.x)),this.y=Math.max(t.y,Math.min(e.y,this.y)),this.z=Math.max(t.z,Math.min(e.z,this.z)),this}clampScalar(t,e){return this.x=Math.max(t,Math.min(e,this.x)),this.y=Math.max(t,Math.min(e,this.y)),this.z=Math.max(t,Math.min(e,this.z)),this}clampLength(t,e){let n=this.length();return this.divideScalar(n||1).multiplyScalar(Math.max(t,Math.min(e,n)))}floor(){return this.x=Math.floor(this.x),this.y=Math.floor(this.y),this.z=Math.floor(this.z),this}ceil(){return this.x=Math.ceil(this.x),this.y=Math.ceil(this.y),this.z=Math.ceil(this.z),this}round(){return this.x=Math.round(this.x),this.y=Math.round(this.y),this.z=Math.round(this.z),this}roundToZero(){return this.x=Math.trunc(this.x),this.y=Math.trunc(this.y),this.z=Math.trunc(this.z),this}negate(){return this.x=-this.x,this.y=-this.y,this.z=-this.z,this}dot(t){return this.x*t.x+this.y*t.y+this.z*t.z}lengthSq(){return this.x*this.x+this.y*this.y+this.z*this.z}length(){return Math.sqrt(this.x*this.x+this.y*this.y+this.z*this.z)}manhattanLength(){return Math.abs(this.x)+Math.abs(this.y)+Math.abs(this.z)}normalize(){return this.divideScalar(this.length()||1)}setLength(t){return this.normalize().multiplyScalar(t)}lerp(t,e){return this.x+=(t.x-this.x)*e,this.y+=(t.y-this.y)*e,this.z+=(t.z-this.z)*e,this}lerpVectors(t,e,n){return this.x=t.x+(e.x-t.x)*n,this.y=t.y+(e.y-t.y)*n,this.z=t.z+(e.z-t.z)*n,this}cross(t){return this.crossVectors(this,t)}crossVectors(t,e){let n=t.x,s=t.y,r=t.z,a=e.x,o=e.y,l=e.z;return this.x=s*l-r*o,this.y=r*a-n*l,this.z=n*o-s*a,this}projectOnVector(t){let e=t.lengthSq();if(e===0)return this.set(0,0,0);let n=t.dot(this)/e;return this.copy(t).multiplyScalar(n)}projectOnPlane(t){return La.copy(this).projectOnVector(t),this.sub(La)}reflect(t){return this.sub(La.copy(t).multiplyScalar(2*this.dot(t)))}angleTo(t){let e=Math.sqrt(this.lengthSq()*t.lengthSq());if(e===0)return Math.PI/2;let n=this.dot(t)/e;return Math.acos(Ve(n,-1,1))}distanceTo(t){return Math.sqrt(this.distanceToSquared(t))}distanceToSquared(t){let e=this.x-t.x,n=this.y-t.y,s=this.z-t.z;return e*e+n*n+s*s}manhattanDistanceTo(t){return Math.abs(this.x-t.x)+Math.abs(this.y-t.y)+Math.abs(this.z-t.z)}setFromSpherical(t){return this.setFromSphericalCoords(t.radius,t.phi,t.theta)}setFromSphericalCoords(t,e,n){let s=Math.sin(e)*t;return this.x=s*Math.sin(n),this.y=Math.cos(e)*t,this.z=s*Math.cos(n),this}setFromCylindrical(t){return this.setFromCylindricalCoords(t.radius,t.theta,t.y)}setFromCylindricalCoords(t,e,n){return this.x=t*Math.sin(e),this.y=n,this.z=t*Math.cos(e),this}setFromMatrixPosition(t){let e=t.elements;return this.x=e[12],this.y=e[13],this.z=e[14],this}setFromMatrixScale(t){let e=this.setFromMatrixColumn(t,0).length(),n=this.setFromMatrixColumn(t,1).length(),s=this.setFromMatrixColumn(t,2).length();return this.x=e,this.y=n,this.z=s,this}setFromMatrixColumn(t,e){return this.fromArray(t.elements,e*4)}setFromMatrix3Column(t,e){return this.fromArray(t.elements,e*3)}setFromEuler(t){return this.x=t._x,this.y=t._y,this.z=t._z,this}setFromColor(t){return this.x=t.r,this.y=t.g,this.z=t.b,this}equals(t){return t.x===this.x&&t.y===this.y&&t.z===this.z}fromArray(t,e=0){return this.x=t[e],this.y=t[e+1],this.z=t[e+2],this}toArray(t=[],e=0){return t[e]=this.x,t[e+1]=this.y,t[e+2]=this.z,t}fromBufferAttribute(t,e){return this.x=t.getX(e),this.y=t.getY(e),this.z=t.getZ(e),this}random(){return this.x=Math.random(),this.y=Math.random(),this.z=Math.random(),this}randomDirection(){let t=Math.random()*Math.PI*2,e=Math.random()*2-1,n=Math.sqrt(1-e*e);return this.x=n*Math.cos(t),this.y=e,this.z=n*Math.sin(t),this}*[Symbol.iterator](){yield this.x,yield this.y,yield this.z}},La=new D,Tc=new pn,Si=class{constructor(t=new D(1/0,1/0,1/0),e=new D(-1/0,-1/0,-1/0)){this.isBox3=!0,this.min=t,this.max=e}set(t,e){return this.min.copy(t),this.max.copy(e),this}setFromArray(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e+=3)this.expandByPoint(rn.fromArray(t,e));return this}setFromBufferAttribute(t){this.makeEmpty();for(let e=0,n=t.count;e<n;e++)this.expandByPoint(rn.fromBufferAttribute(t,e));return this}setFromPoints(t){this.makeEmpty();for(let e=0,n=t.length;e<n;e++)this.expandByPoint(t[e]);return this}setFromCenterAndSize(t,e){let n=rn.copy(e).multiplyScalar(.5);return this.min.copy(t).sub(n),this.max.copy(t).add(n),this}setFromObject(t,e=!1){return this.makeEmpty(),this.expandByObject(t,e)}clone(){return new this.constructor().copy(this)}copy(t){return this.min.copy(t.min),this.max.copy(t.max),this}makeEmpty(){return this.min.x=this.min.y=this.min.z=1/0,this.max.x=this.max.y=this.max.z=-1/0,this}isEmpty(){return this.max.x<this.min.x||this.max.y<this.min.y||this.max.z<this.min.z}getCenter(t){return this.isEmpty()?t.set(0,0,0):t.addVectors(this.min,this.max).multiplyScalar(.5)}getSize(t){return this.isEmpty()?t.set(0,0,0):t.subVectors(this.max,this.min)}expandByPoint(t){return this.min.min(t),this.max.max(t),this}expandByVector(t){return this.min.sub(t),this.max.add(t),this}expandByScalar(t){return this.min.addScalar(-t),this.max.addScalar(t),this}expandByObject(t,e=!1){t.updateWorldMatrix(!1,!1);let n=t.geometry;if(n!==void 0){let r=n.getAttribute("position");if(e===!0&&r!==void 0&&t.isInstancedMesh!==!0)for(let a=0,o=r.count;a<o;a++)t.isMesh===!0?t.getVertexPosition(a,rn):rn.fromBufferAttribute(r,a),rn.applyMatrix4(t.matrixWorld),this.expandByPoint(rn);else t.boundingBox!==void 0?(t.boundingBox===null&&t.computeBoundingBox(),er.copy(t.boundingBox)):(n.boundingBox===null&&n.computeBoundingBox(),er.copy(n.boundingBox)),er.applyMatrix4(t.matrixWorld),this.union(er)}let s=t.children;for(let r=0,a=s.length;r<a;r++)this.expandByObject(s[r],e);return this}containsPoint(t){return t.x>=this.min.x&&t.x<=this.max.x&&t.y>=this.min.y&&t.y<=this.max.y&&t.z>=this.min.z&&t.z<=this.max.z}containsBox(t){return this.min.x<=t.min.x&&t.max.x<=this.max.x&&this.min.y<=t.min.y&&t.max.y<=this.max.y&&this.min.z<=t.min.z&&t.max.z<=this.max.z}getParameter(t,e){return e.set((t.x-this.min.x)/(this.max.x-this.min.x),(t.y-this.min.y)/(this.max.y-this.min.y),(t.z-this.min.z)/(this.max.z-this.min.z))}intersectsBox(t){return t.max.x>=this.min.x&&t.min.x<=this.max.x&&t.max.y>=this.min.y&&t.min.y<=this.max.y&&t.max.z>=this.min.z&&t.min.z<=this.max.z}intersectsSphere(t){return this.clampPoint(t.center,rn),rn.distanceToSquared(t.center)<=t.radius*t.radius}intersectsPlane(t){let e,n;return t.normal.x>0?(e=t.normal.x*this.min.x,n=t.normal.x*this.max.x):(e=t.normal.x*this.max.x,n=t.normal.x*this.min.x),t.normal.y>0?(e+=t.normal.y*this.min.y,n+=t.normal.y*this.max.y):(e+=t.normal.y*this.max.y,n+=t.normal.y*this.min.y),t.normal.z>0?(e+=t.normal.z*this.min.z,n+=t.normal.z*this.max.z):(e+=t.normal.z*this.max.z,n+=t.normal.z*this.min.z),e<=-t.constant&&n>=-t.constant}intersectsTriangle(t){if(this.isEmpty())return!1;this.getCenter(bs),nr.subVectors(this.max,bs),Fi.subVectors(t.a,bs),zi.subVectors(t.b,bs),Oi.subVectors(t.c,bs),Vn.subVectors(zi,Fi),Gn.subVectors(Oi,zi),fi.subVectors(Fi,Oi);let e=[0,-Vn.z,Vn.y,0,-Gn.z,Gn.y,0,-fi.z,fi.y,Vn.z,0,-Vn.x,Gn.z,0,-Gn.x,fi.z,0,-fi.x,-Vn.y,Vn.x,0,-Gn.y,Gn.x,0,-fi.y,fi.x,0];return!Da(e,Fi,zi,Oi,nr)||(e=[1,0,0,0,1,0,0,0,1],!Da(e,Fi,zi,Oi,nr))?!1:(ir.crossVectors(Vn,Gn),e=[ir.x,ir.y,ir.z],Da(e,Fi,zi,Oi,nr))}clampPoint(t,e){return e.copy(t).clamp(this.min,this.max)}distanceToPoint(t){return this.clampPoint(t,rn).distanceTo(t)}getBoundingSphere(t){return this.isEmpty()?t.makeEmpty():(this.getCenter(t.center),t.radius=this.getSize(rn).length()*.5),t}intersect(t){return this.min.max(t.min),this.max.min(t.max),this.isEmpty()&&this.makeEmpty(),this}union(t){return this.min.min(t.min),this.max.max(t.max),this}applyMatrix4(t){return this.isEmpty()?this:(Mn[0].set(this.min.x,this.min.y,this.min.z).applyMatrix4(t),Mn[1].set(this.min.x,this.min.y,this.max.z).applyMatrix4(t),Mn[2].set(this.min.x,this.max.y,this.min.z).applyMatrix4(t),Mn[3].set(this.min.x,this.max.y,this.max.z).applyMatrix4(t),Mn[4].set(this.max.x,this.min.y,this.min.z).applyMatrix4(t),Mn[5].set(this.max.x,this.min.y,this.max.z).applyMatrix4(t),Mn[6].set(this.max.x,this.max.y,this.min.z).applyMatrix4(t),Mn[7].set(this.max.x,this.max.y,this.max.z).applyMatrix4(t),this.setFromPoints(Mn),this)}translate(t){return this.min.add(t),this.max.add(t),this}equals(t){return t.min.equals(this.min)&&t.max.equals(this.max)}},Mn=[new D,new D,new D,new D,new D,new D,new D,new D],rn=new D,er=new Si,Fi=new D,zi=new D,Oi=new D,Vn=new D,Gn=new D,fi=new D,bs=new D,nr=new D,ir=new D,di=new D;function Da(i,t,e,n,s){for(let r=0,a=i.length-3;r<=a;r+=3){di.fromArray(i,r);let o=s.x*Math.abs(di.x)+s.y*Math.abs(di.y)+s.z*Math.abs(di.z),l=t.dot(di),c=e.dot(di),h=n.dot(di);if(Math.max(-Math.max(l,c,h),Math.min(l,c,h))>o)return!1}return!0}var kf=new Si,Ss=new D,Na=new D,Ls=class{constructor(t=new D,e=-1){this.isSphere=!0,this.center=t,this.radius=e}set(t,e){return this.center.copy(t),this.radius=e,this}setFromPoints(t,e){let n=this.center;e!==void 0?n.copy(e):kf.setFromPoints(t).getCenter(n);let s=0;for(let r=0,a=t.length;r<a;r++)s=Math.max(s,n.distanceToSquared(t[r]));return this.radius=Math.sqrt(s),this}copy(t){return this.center.copy(t.center),this.radius=t.radius,this}isEmpty(){return this.radius<0}makeEmpty(){return this.center.set(0,0,0),this.radius=-1,this}containsPoint(t){return t.distanceToSquared(this.center)<=this.radius*this.radius}distanceToPoint(t){return t.distanceTo(this.center)-this.radius}intersectsSphere(t){let e=this.radius+t.radius;return t.center.distanceToSquared(this.center)<=e*e}intersectsBox(t){return t.intersectsSphere(this)}intersectsPlane(t){return Math.abs(t.distanceToPoint(this.center))<=this.radius}clampPoint(t,e){let n=this.center.distanceToSquared(t);return e.copy(t),n>this.radius*this.radius&&(e.sub(this.center).normalize(),e.multiplyScalar(this.radius).add(this.center)),e}getBoundingBox(t){return this.isEmpty()?(t.makeEmpty(),t):(t.set(this.center,this.center),t.expandByScalar(this.radius),t)}applyMatrix4(t){return this.center.applyMatrix4(t),this.radius=this.radius*t.getMaxScaleOnAxis(),this}translate(t){return this.center.add(t),this}expandByPoint(t){if(this.isEmpty())return this.center.copy(t),this.radius=0,this;Ss.subVectors(t,this.center);let e=Ss.lengthSq();if(e>this.radius*this.radius){let n=Math.sqrt(e),s=(n-this.radius)*.5;this.center.addScaledVector(Ss,s/n),this.radius+=s}return this}union(t){return t.isEmpty()?this:this.isEmpty()?(this.copy(t),this):(this.center.equals(t.center)===!0?this.radius=Math.max(this.radius,t.radius):(Na.subVectors(t.center,this.center).setLength(t.radius),this.expandByPoint(Ss.copy(t.center).add(Na)),this.expandByPoint(Ss.copy(t.center).sub(Na))),this)}equals(t){return t.center.equals(this.center)&&t.radius===this.radius}clone(){return new this.constructor().copy(this)}},wn=new D,Ua=new D,sr=new D,Wn=new D,Fa=new D,rr=new D,za=new D,Yo=class{constructor(t=new D,e=new D(0,0,-1)){this.origin=t,this.direction=e}set(t,e){return this.origin.copy(t),this.direction.copy(e),this}copy(t){return this.origin.copy(t.origin),this.direction.copy(t.direction),this}at(t,e){return e.copy(this.origin).addScaledVector(this.direction,t)}lookAt(t){return this.direction.copy(t).sub(this.origin).normalize(),this}recast(t){return this.origin.copy(this.at(t,wn)),this}closestPointToPoint(t,e){e.subVectors(t,this.origin);let n=e.dot(this.direction);return n<0?e.copy(this.origin):e.copy(this.origin).addScaledVector(this.direction,n)}distanceToPoint(t){return Math.sqrt(this.distanceSqToPoint(t))}distanceSqToPoint(t){let e=wn.subVectors(t,this.origin).dot(this.direction);return e<0?this.origin.distanceToSquared(t):(wn.copy(this.origin).addScaledVector(this.direction,e),wn.distanceToSquared(t))}distanceSqToSegment(t,e,n,s){Ua.copy(t).add(e).multiplyScalar(.5),sr.copy(e).sub(t).normalize(),Wn.copy(this.origin).sub(Ua);let r=t.distanceTo(e)*.5,a=-this.direction.dot(sr),o=Wn.dot(this.direction),l=-Wn.dot(sr),c=Wn.lengthSq(),h=Math.abs(1-a*a),u,f,p,g;if(h>0)if(u=a*l-o,f=a*o-l,g=r*h,u>=0)if(f>=-g)if(f<=g){let v=1/h;u*=v,f*=v,p=u*(u+a*f+2*o)+f*(a*u+f+2*l)+c}else f=r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f=-r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;else f<=-g?(u=Math.max(0,-(-a*r+o)),f=u>0?-r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c):f<=g?(u=0,f=Math.min(Math.max(-r,-l),r),p=f*(f+2*l)+c):(u=Math.max(0,-(a*r+o)),f=u>0?r:Math.min(Math.max(-r,-l),r),p=-u*u+f*(f+2*l)+c);else f=a>0?-r:r,u=Math.max(0,-(a*f+o)),p=-u*u+f*(f+2*l)+c;return n&&n.copy(this.origin).addScaledVector(this.direction,u),s&&s.copy(Ua).addScaledVector(sr,f),p}intersectSphere(t,e){wn.subVectors(t.center,this.origin);let n=wn.dot(this.direction),s=wn.dot(wn)-n*n,r=t.radius*t.radius;if(s>r)return null;let a=Math.sqrt(r-s),o=n-a,l=n+a;return l<0?null:o<0?this.at(l,e):this.at(o,e)}intersectsSphere(t){return this.distanceSqToPoint(t.center)<=t.radius*t.radius}distanceToPlane(t){let e=t.normal.dot(this.direction);if(e===0)return t.distanceToPoint(this.origin)===0?0:null;let n=-(this.origin.dot(t.normal)+t.constant)/e;return n>=0?n:null}intersectPlane(t,e){let n=this.distanceToPlane(t);return n===null?null:this.at(n,e)}intersectsPlane(t){let e=t.distanceToPoint(this.origin);return e===0||t.normal.dot(this.direction)*e<0}intersectBox(t,e){let n,s,r,a,o,l,c=1/this.direction.x,h=1/this.direction.y,u=1/this.direction.z,f=this.origin;return c>=0?(n=(t.min.x-f.x)*c,s=(t.max.x-f.x)*c):(n=(t.max.x-f.x)*c,s=(t.min.x-f.x)*c),h>=0?(r=(t.min.y-f.y)*h,a=(t.max.y-f.y)*h):(r=(t.max.y-f.y)*h,a=(t.min.y-f.y)*h),n>a||r>s||((r>n||isNaN(n))&&(n=r),(a<s||isNaN(s))&&(s=a),u>=0?(o=(t.min.z-f.z)*u,l=(t.max.z-f.z)*u):(o=(t.max.z-f.z)*u,l=(t.min.z-f.z)*u),n>l||o>s)||((o>n||n!==n)&&(n=o),(l<s||s!==s)&&(s=l),s<0)?null:this.at(n>=0?n:s,e)}intersectsBox(t){return this.intersectBox(t,wn)!==null}intersectTriangle(t,e,n,s,r){Fa.subVectors(e,t),rr.subVectors(n,t),za.crossVectors(Fa,rr);let a=this.direction.dot(za),o;if(a>0){if(s)return null;o=1}else if(a<0)o=-1,a=-a;else return null;Wn.subVectors(this.origin,t);let l=o*this.direction.dot(rr.crossVectors(Wn,rr));if(l<0)return null;let c=o*this.direction.dot(Fa.cross(Wn));if(c<0||l+c>a)return null;let h=-o*Wn.dot(za);return h<0?null:this.at(h/a,r)}applyMatrix4(t){return this.origin.applyMatrix4(t),this.direction.transformDirection(t),this}equals(t){return t.origin.equals(this.origin)&&t.direction.equals(this.direction)}clone(){return new this.constructor().copy(this)}},ne=class i{constructor(t,e,n,s,r,a,o,l,c,h,u,f,p,g,v,m){i.prototype.isMatrix4=!0,this.elements=[1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1],t!==void 0&&this.set(t,e,n,s,r,a,o,l,c,h,u,f,p,g,v,m)}set(t,e,n,s,r,a,o,l,c,h,u,f,p,g,v,m){let d=this.elements;return d[0]=t,d[4]=e,d[8]=n,d[12]=s,d[1]=r,d[5]=a,d[9]=o,d[13]=l,d[2]=c,d[6]=h,d[10]=u,d[14]=f,d[3]=p,d[7]=g,d[11]=v,d[15]=m,this}identity(){return this.set(1,0,0,0,0,1,0,0,0,0,1,0,0,0,0,1),this}clone(){return new i().fromArray(this.elements)}copy(t){let e=this.elements,n=t.elements;return e[0]=n[0],e[1]=n[1],e[2]=n[2],e[3]=n[3],e[4]=n[4],e[5]=n[5],e[6]=n[6],e[7]=n[7],e[8]=n[8],e[9]=n[9],e[10]=n[10],e[11]=n[11],e[12]=n[12],e[13]=n[13],e[14]=n[14],e[15]=n[15],this}copyPosition(t){let e=this.elements,n=t.elements;return e[12]=n[12],e[13]=n[13],e[14]=n[14],this}setFromMatrix3(t){let e=t.elements;return this.set(e[0],e[3],e[6],0,e[1],e[4],e[7],0,e[2],e[5],e[8],0,0,0,0,1),this}extractBasis(t,e,n){return t.setFromMatrixColumn(this,0),e.setFromMatrixColumn(this,1),n.setFromMatrixColumn(this,2),this}makeBasis(t,e,n){return this.set(t.x,e.x,n.x,0,t.y,e.y,n.y,0,t.z,e.z,n.z,0,0,0,0,1),this}extractRotation(t){let e=this.elements,n=t.elements,s=1/Bi.setFromMatrixColumn(t,0).length(),r=1/Bi.setFromMatrixColumn(t,1).length(),a=1/Bi.setFromMatrixColumn(t,2).length();return e[0]=n[0]*s,e[1]=n[1]*s,e[2]=n[2]*s,e[3]=0,e[4]=n[4]*r,e[5]=n[5]*r,e[6]=n[6]*r,e[7]=0,e[8]=n[8]*a,e[9]=n[9]*a,e[10]=n[10]*a,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromEuler(t){let e=this.elements,n=t.x,s=t.y,r=t.z,a=Math.cos(n),o=Math.sin(n),l=Math.cos(s),c=Math.sin(s),h=Math.cos(r),u=Math.sin(r);if(t.order==="XYZ"){let f=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=-l*u,e[8]=c,e[1]=p+g*c,e[5]=f-v*c,e[9]=-o*l,e[2]=v-f*c,e[6]=g+p*c,e[10]=a*l}else if(t.order==="YXZ"){let f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f+v*o,e[4]=g*o-p,e[8]=a*c,e[1]=a*u,e[5]=a*h,e[9]=-o,e[2]=p*o-g,e[6]=v+f*o,e[10]=a*l}else if(t.order==="ZXY"){let f=l*h,p=l*u,g=c*h,v=c*u;e[0]=f-v*o,e[4]=-a*u,e[8]=g+p*o,e[1]=p+g*o,e[5]=a*h,e[9]=v-f*o,e[2]=-a*c,e[6]=o,e[10]=a*l}else if(t.order==="ZYX"){let f=a*h,p=a*u,g=o*h,v=o*u;e[0]=l*h,e[4]=g*c-p,e[8]=f*c+v,e[1]=l*u,e[5]=v*c+f,e[9]=p*c-g,e[2]=-c,e[6]=o*l,e[10]=a*l}else if(t.order==="YZX"){let f=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=v-f*u,e[8]=g*u+p,e[1]=u,e[5]=a*h,e[9]=-o*h,e[2]=-c*h,e[6]=p*u+g,e[10]=f-v*u}else if(t.order==="XZY"){let f=a*l,p=a*c,g=o*l,v=o*c;e[0]=l*h,e[4]=-u,e[8]=c*h,e[1]=f*u+v,e[5]=a*h,e[9]=p*u-g,e[2]=g*u-p,e[6]=o*h,e[10]=v*u+f}return e[3]=0,e[7]=0,e[11]=0,e[12]=0,e[13]=0,e[14]=0,e[15]=1,this}makeRotationFromQuaternion(t){return this.compose(Hf,t,Vf)}lookAt(t,e,n){let s=this.elements;return qe.subVectors(t,e),qe.lengthSq()===0&&(qe.z=1),qe.normalize(),Xn.crossVectors(n,qe),Xn.lengthSq()===0&&(Math.abs(n.z)===1?qe.x+=1e-4:qe.z+=1e-4,qe.normalize(),Xn.crossVectors(n,qe)),Xn.normalize(),ar.crossVectors(qe,Xn),s[0]=Xn.x,s[4]=ar.x,s[8]=qe.x,s[1]=Xn.y,s[5]=ar.y,s[9]=qe.y,s[2]=Xn.z,s[6]=ar.z,s[10]=qe.z,this}multiply(t){return this.multiplyMatrices(this,t)}premultiply(t){return this.multiplyMatrices(t,this)}multiplyMatrices(t,e){let n=t.elements,s=e.elements,r=this.elements,a=n[0],o=n[4],l=n[8],c=n[12],h=n[1],u=n[5],f=n[9],p=n[13],g=n[2],v=n[6],m=n[10],d=n[14],y=n[3],_=n[7],x=n[11],P=n[15],E=s[0],A=s[4],C=s[8],b=s[12],w=s[1],R=s[5],L=s[9],O=s[13],B=s[2],G=s[6],V=s[10],nt=s[14],X=s[3],rt=s[7],ot=s[11],At=s[15];return r[0]=a*E+o*w+l*B+c*X,r[4]=a*A+o*R+l*G+c*rt,r[8]=a*C+o*L+l*V+c*ot,r[12]=a*b+o*O+l*nt+c*At,r[1]=h*E+u*w+f*B+p*X,r[5]=h*A+u*R+f*G+p*rt,r[9]=h*C+u*L+f*V+p*ot,r[13]=h*b+u*O+f*nt+p*At,r[2]=g*E+v*w+m*B+d*X,r[6]=g*A+v*R+m*G+d*rt,r[10]=g*C+v*L+m*V+d*ot,r[14]=g*b+v*O+m*nt+d*At,r[3]=y*E+_*w+x*B+P*X,r[7]=y*A+_*R+x*G+P*rt,r[11]=y*C+_*L+x*V+P*ot,r[15]=y*b+_*O+x*nt+P*At,this}multiplyScalar(t){let e=this.elements;return e[0]*=t,e[4]*=t,e[8]*=t,e[12]*=t,e[1]*=t,e[5]*=t,e[9]*=t,e[13]*=t,e[2]*=t,e[6]*=t,e[10]*=t,e[14]*=t,e[3]*=t,e[7]*=t,e[11]*=t,e[15]*=t,this}determinant(){let t=this.elements,e=t[0],n=t[4],s=t[8],r=t[12],a=t[1],o=t[5],l=t[9],c=t[13],h=t[2],u=t[6],f=t[10],p=t[14],g=t[3],v=t[7],m=t[11],d=t[15];return g*(+r*l*u-s*c*u-r*o*f+n*c*f+s*o*p-n*l*p)+v*(+e*l*p-e*c*f+r*a*f-s*a*p+s*c*h-r*l*h)+m*(+e*c*u-e*o*p-r*a*u+n*a*p+r*o*h-n*c*h)+d*(-s*o*h-e*l*u+e*o*f+s*a*u-n*a*f+n*l*h)}transpose(){let t=this.elements,e;return e=t[1],t[1]=t[4],t[4]=e,e=t[2],t[2]=t[8],t[8]=e,e=t[6],t[6]=t[9],t[9]=e,e=t[3],t[3]=t[12],t[12]=e,e=t[7],t[7]=t[13],t[13]=e,e=t[11],t[11]=t[14],t[14]=e,this}setPosition(t,e,n){let s=this.elements;return t.isVector3?(s[12]=t.x,s[13]=t.y,s[14]=t.z):(s[12]=t,s[13]=e,s[14]=n),this}invert(){let t=this.elements,e=t[0],n=t[1],s=t[2],r=t[3],a=t[4],o=t[5],l=t[6],c=t[7],h=t[8],u=t[9],f=t[10],p=t[11],g=t[12],v=t[13],m=t[14],d=t[15],y=u*m*c-v*f*c+v*l*p-o*m*p-u*l*d+o*f*d,_=g*f*c-h*m*c-g*l*p+a*m*p+h*l*d-a*f*d,x=h*v*c-g*u*c+g*o*p-a*v*p-h*o*d+a*u*d,P=g*u*l-h*v*l-g*o*f+a*v*f+h*o*m-a*u*m,E=e*y+n*_+s*x+r*P;if(E===0)return this.set(0,0,0,0,0,0,0,0,0,0,0,0,0,0,0,0);let A=1/E;return t[0]=y*A,t[1]=(v*f*r-u*m*r-v*s*p+n*m*p+u*s*d-n*f*d)*A,t[2]=(o*m*r-v*l*r+v*s*c-n*m*c-o*s*d+n*l*d)*A,t[3]=(u*l*r-o*f*r-u*s*c+n*f*c+o*s*p-n*l*p)*A,t[4]=_*A,t[5]=(h*m*r-g*f*r+g*s*p-e*m*p-h*s*d+e*f*d)*A,t[6]=(g*l*r-a*m*r-g*s*c+e*m*c+a*s*d-e*l*d)*A,t[7]=(a*f*r-h*l*r+h*s*c-e*f*c-a*s*p+e*l*p)*A,t[8]=x*A,t[9]=(g*u*r-h*v*r-g*n*p+e*v*p+h*n*d-e*u*d)*A,t[10]=(a*v*r-g*o*r+g*n*c-e*v*c-a*n*d+e*o*d)*A,t[11]=(h*o*r-a*u*r-h*n*c+e*u*c+a*n*p-e*o*p)*A,t[12]=P*A,t[13]=(h*v*s-g*u*s+g*n*f-e*v*f-h*n*m+e*u*m)*A,t[14]=(g*o*s-a*v*s-g*n*l+e*v*l+a*n*m-e*o*m)*A,t[15]=(a*u*s-h*o*s+h*n*l-e*u*l-a*n*f+e*o*f)*A,this}scale(t){let e=this.elements,n=t.x,s=t.y,r=t.z;return e[0]*=n,e[4]*=s,e[8]*=r,e[1]*=n,e[5]*=s,e[9]*=r,e[2]*=n,e[6]*=s,e[10]*=r,e[3]*=n,e[7]*=s,e[11]*=r,this}getMaxScaleOnAxis(){let t=this.elements,e=t[0]*t[0]+t[1]*t[1]+t[2]*t[2],n=t[4]*t[4]+t[5]*t[5]+t[6]*t[6],s=t[8]*t[8]+t[9]*t[9]+t[10]*t[10];return Math.sqrt(Math.max(e,n,s))}makeTranslation(t,e,n){return t.isVector3?this.set(1,0,0,t.x,0,1,0,t.y,0,0,1,t.z,0,0,0,1):this.set(1,0,0,t,0,1,0,e,0,0,1,n,0,0,0,1),this}makeRotationX(t){let e=Math.cos(t),n=Math.sin(t);return this.set(1,0,0,0,0,e,-n,0,0,n,e,0,0,0,0,1),this}makeRotationY(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,0,n,0,0,1,0,0,-n,0,e,0,0,0,0,1),this}makeRotationZ(t){let e=Math.cos(t),n=Math.sin(t);return this.set(e,-n,0,0,n,e,0,0,0,0,1,0,0,0,0,1),this}makeRotationAxis(t,e){let n=Math.cos(e),s=Math.sin(e),r=1-n,a=t.x,o=t.y,l=t.z,c=r*a,h=r*o;return this.set(c*a+n,c*o-s*l,c*l+s*o,0,c*o+s*l,h*o+n,h*l-s*a,0,c*l-s*o,h*l+s*a,r*l*l+n,0,0,0,0,1),this}makeScale(t,e,n){return this.set(t,0,0,0,0,e,0,0,0,0,n,0,0,0,0,1),this}makeShear(t,e,n,s,r,a){return this.set(1,n,r,0,t,1,a,0,e,s,1,0,0,0,0,1),this}compose(t,e,n){let s=this.elements,r=e._x,a=e._y,o=e._z,l=e._w,c=r+r,h=a+a,u=o+o,f=r*c,p=r*h,g=r*u,v=a*h,m=a*u,d=o*u,y=l*c,_=l*h,x=l*u,P=n.x,E=n.y,A=n.z;return s[0]=(1-(v+d))*P,s[1]=(p+x)*P,s[2]=(g-_)*P,s[3]=0,s[4]=(p-x)*E,s[5]=(1-(f+d))*E,s[6]=(m+y)*E,s[7]=0,s[8]=(g+_)*A,s[9]=(m-y)*A,s[10]=(1-(f+v))*A,s[11]=0,s[12]=t.x,s[13]=t.y,s[14]=t.z,s[15]=1,this}decompose(t,e,n){let s=this.elements,r=Bi.set(s[0],s[1],s[2]).length(),a=Bi.set(s[4],s[5],s[6]).length(),o=Bi.set(s[8],s[9],s[10]).length();this.determinant()<0&&(r=-r),t.x=s[12],t.y=s[13],t.z=s[14],an.copy(this);let c=1/r,h=1/a,u=1/o;return an.elements[0]*=c,an.elements[1]*=c,an.elements[2]*=c,an.elements[4]*=h,an.elements[5]*=h,an.elements[6]*=h,an.elements[8]*=u,an.elements[9]*=u,an.elements[10]*=u,e.setFromRotationMatrix(an),n.x=r,n.y=a,n.z=o,this}makePerspective(t,e,n,s,r,a,o=Cn){let l=this.elements,c=2*r/(e-t),h=2*r/(n-s),u=(e+t)/(e-t),f=(n+s)/(n-s),p,g;if(o===Cn)p=-(a+r)/(a-r),g=-2*a*r/(a-r);else if(o===Rr)p=-a/(a-r),g=-a*r/(a-r);else throw new Error("THREE.Matrix4.makePerspective(): Invalid coordinate system: "+o);return l[0]=c,l[4]=0,l[8]=u,l[12]=0,l[1]=0,l[5]=h,l[9]=f,l[13]=0,l[2]=0,l[6]=0,l[10]=p,l[14]=g,l[3]=0,l[7]=0,l[11]=-1,l[15]=0,this}makeOrthographic(t,e,n,s,r,a,o=Cn){let l=this.elements,c=1/(e-t),h=1/(n-s),u=1/(a-r),f=(e+t)*c,p=(n+s)*h,g,v;if(o===Cn)g=(a+r)*u,v=-2*u;else if(o===Rr)g=r*u,v=-1*u;else throw new Error("THREE.Matrix4.makeOrthographic(): Invalid coordinate system: "+o);return l[0]=2*c,l[4]=0,l[8]=0,l[12]=-f,l[1]=0,l[5]=2*h,l[9]=0,l[13]=-p,l[2]=0,l[6]=0,l[10]=v,l[14]=-g,l[3]=0,l[7]=0,l[11]=0,l[15]=1,this}equals(t){let e=this.elements,n=t.elements;for(let s=0;s<16;s++)if(e[s]!==n[s])return!1;return!0}fromArray(t,e=0){for(let n=0;n<16;n++)this.elements[n]=t[n+e];return this}toArray(t=[],e=0){let n=this.elements;return t[e]=n[0],t[e+1]=n[1],t[e+2]=n[2],t[e+3]=n[3],t[e+4]=n[4],t[e+5]=n[5],t[e+6]=n[6],t[e+7]=n[7],t[e+8]=n[8],t[e+9]=n[9],t[e+10]=n[10],t[e+11]=n[11],t[e+12]=n[12],t[e+13]=n[13],t[e+14]=n[14],t[e+15]=n[15],t}},Bi=new D,an=new ne,Hf=new D(0,0,0),Vf=new D(1,1,1),Xn=new D,ar=new D,qe=new D,Ac=new ne,Rc=new pn,Ln=class i{constructor(t=0,e=0,n=0,s=i.DEFAULT_ORDER){this.isEuler=!0,this._x=t,this._y=e,this._z=n,this._order=s}get x(){return this._x}set x(t){this._x=t,this._onChangeCallback()}get y(){return this._y}set y(t){this._y=t,this._onChangeCallback()}get z(){return this._z}set z(t){this._z=t,this._onChangeCallback()}get order(){return this._order}set order(t){this._order=t,this._onChangeCallback()}set(t,e,n,s=this._order){return this._x=t,this._y=e,this._z=n,this._order=s,this._onChangeCallback(),this}clone(){return new this.constructor(this._x,this._y,this._z,this._order)}copy(t){return this._x=t._x,this._y=t._y,this._z=t._z,this._order=t._order,this._onChangeCallback(),this}setFromRotationMatrix(t,e=this._order,n=!0){let s=t.elements,r=s[0],a=s[4],o=s[8],l=s[1],c=s[5],h=s[9],u=s[2],f=s[6],p=s[10];switch(e){case"XYZ":this._y=Math.asin(Ve(o,-1,1)),Math.abs(o)<.9999999?(this._x=Math.atan2(-h,p),this._z=Math.atan2(-a,r)):(this._x=Math.atan2(f,c),this._z=0);break;case"YXZ":this._x=Math.asin(-Ve(h,-1,1)),Math.abs(h)<.9999999?(this._y=Math.atan2(o,p),this._z=Math.atan2(l,c)):(this._y=Math.atan2(-u,r),this._z=0);break;case"ZXY":this._x=Math.asin(Ve(f,-1,1)),Math.abs(f)<.9999999?(this._y=Math.atan2(-u,p),this._z=Math.atan2(-a,c)):(this._y=0,this._z=Math.atan2(l,r));break;case"ZYX":this._y=Math.asin(-Ve(u,-1,1)),Math.abs(u)<.9999999?(this._x=Math.atan2(f,p),this._z=Math.atan2(l,r)):(this._x=0,this._z=Math.atan2(-a,c));break;case"YZX":this._z=Math.asin(Ve(l,-1,1)),Math.abs(l)<.9999999?(this._x=Math.atan2(-h,c),this._y=Math.atan2(-u,r)):(this._x=0,this._y=Math.atan2(o,p));break;case"XZY":this._z=Math.asin(-Ve(a,-1,1)),Math.abs(a)<.9999999?(this._x=Math.atan2(f,c),this._y=Math.atan2(o,r)):(this._x=Math.atan2(-h,p),this._y=0);break;default:console.warn("THREE.Euler: .setFromRotationMatrix() encountered an unknown order: "+e)}return this._order=e,n===!0&&this._onChangeCallback(),this}setFromQuaternion(t,e,n){return Ac.makeRotationFromQuaternion(t),this.setFromRotationMatrix(Ac,e,n)}setFromVector3(t,e=this._order){return this.set(t.x,t.y,t.z,e)}reorder(t){return Rc.setFromEuler(this),this.setFromQuaternion(Rc,t)}equals(t){return t._x===this._x&&t._y===this._y&&t._z===this._z&&t._order===this._order}fromArray(t){return this._x=t[0],this._y=t[1],this._z=t[2],t[3]!==void 0&&(this._order=t[3]),this._onChangeCallback(),this}toArray(t=[],e=0){return t[e]=this._x,t[e+1]=this._y,t[e+2]=this._z,t[e+3]=this._order,t}_onChange(t){return this._onChangeCallback=t,this}_onChangeCallback(){}*[Symbol.iterator](){yield this._x,yield this._y,yield this._z,yield this._order}};Ln.DEFAULT_ORDER="XYZ";var Lr=class{constructor(){this.mask=1}set(t){this.mask=(1<<t|0)>>>0}enable(t){this.mask|=1<<t|0}enableAll(){this.mask=-1}toggle(t){this.mask^=1<<t|0}disable(t){this.mask&=~(1<<t|0)}disableAll(){this.mask=0}test(t){return(this.mask&t.mask)!==0}isEnabled(t){return(this.mask&(1<<t|0))!==0}},Gf=0,Cc=new D,ki=new pn,bn=new ne,or=new D,Es=new D,Wf=new D,Xf=new pn,Pc=new D(1,0,0),Ic=new D(0,1,0),Lc=new D(0,0,1),Dc={type:"added"},qf={type:"removed"},Hi={type:"childadded",child:null},Oa={type:"childremoved",child:null},cn=class i extends Qn{constructor(){super(),this.isObject3D=!0,Object.defineProperty(this,"id",{value:Gf++}),this.uuid=Us(),this.name="",this.type="Object3D",this.parent=null,this.children=[],this.up=i.DEFAULT_UP.clone();let t=new D,e=new Ln,n=new pn,s=new D(1,1,1);function r(){n.setFromEuler(e,!1)}function a(){e.setFromQuaternion(n,void 0,!1)}e._onChange(r),n._onChange(a),Object.defineProperties(this,{position:{configurable:!0,enumerable:!0,value:t},rotation:{configurable:!0,enumerable:!0,value:e},quaternion:{configurable:!0,enumerable:!0,value:n},scale:{configurable:!0,enumerable:!0,value:s},modelViewMatrix:{value:new ne},normalMatrix:{value:new Xt}}),this.matrix=new ne,this.matrixWorld=new ne,this.matrixAutoUpdate=i.DEFAULT_MATRIX_AUTO_UPDATE,this.matrixWorldAutoUpdate=i.DEFAULT_MATRIX_WORLD_AUTO_UPDATE,this.matrixWorldNeedsUpdate=!1,this.layers=new Lr,this.visible=!0,this.castShadow=!1,this.receiveShadow=!1,this.frustumCulled=!0,this.renderOrder=0,this.animations=[],this.userData={}}onBeforeShadow(){}onAfterShadow(){}onBeforeRender(){}onAfterRender(){}applyMatrix4(t){this.matrixAutoUpdate&&this.updateMatrix(),this.matrix.premultiply(t),this.matrix.decompose(this.position,this.quaternion,this.scale)}applyQuaternion(t){return this.quaternion.premultiply(t),this}setRotationFromAxisAngle(t,e){this.quaternion.setFromAxisAngle(t,e)}setRotationFromEuler(t){this.quaternion.setFromEuler(t,!0)}setRotationFromMatrix(t){this.quaternion.setFromRotationMatrix(t)}setRotationFromQuaternion(t){this.quaternion.copy(t)}rotateOnAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.multiply(ki),this}rotateOnWorldAxis(t,e){return ki.setFromAxisAngle(t,e),this.quaternion.premultiply(ki),this}rotateX(t){return this.rotateOnAxis(Pc,t)}rotateY(t){return this.rotateOnAxis(Ic,t)}rotateZ(t){return this.rotateOnAxis(Lc,t)}translateOnAxis(t,e){return Cc.copy(t).applyQuaternion(this.quaternion),this.position.add(Cc.multiplyScalar(e)),this}translateX(t){return this.translateOnAxis(Pc,t)}translateY(t){return this.translateOnAxis(Ic,t)}translateZ(t){return this.translateOnAxis(Lc,t)}localToWorld(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(this.matrixWorld)}worldToLocal(t){return this.updateWorldMatrix(!0,!1),t.applyMatrix4(bn.copy(this.matrixWorld).invert())}lookAt(t,e,n){t.isVector3?or.copy(t):or.set(t,e,n);let s=this.parent;this.updateWorldMatrix(!0,!1),Es.setFromMatrixPosition(this.matrixWorld),this.isCamera||this.isLight?bn.lookAt(Es,or,this.up):bn.lookAt(or,Es,this.up),this.quaternion.setFromRotationMatrix(bn),s&&(bn.extractRotation(s.matrixWorld),ki.setFromRotationMatrix(bn),this.quaternion.premultiply(ki.invert()))}add(t){if(arguments.length>1){for(let e=0;e<arguments.length;e++)this.add(arguments[e]);return this}return t===this?(console.error("THREE.Object3D.add: object can't be added as a child of itself.",t),this):(t&&t.isObject3D?(t.removeFromParent(),t.parent=this,this.children.push(t),t.dispatchEvent(Dc),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null):console.error("THREE.Object3D.add: object not an instance of THREE.Object3D.",t),this)}remove(t){if(arguments.length>1){for(let n=0;n<arguments.length;n++)this.remove(arguments[n]);return this}let e=this.children.indexOf(t);return e!==-1&&(t.parent=null,this.children.splice(e,1),t.dispatchEvent(qf),Oa.child=t,this.dispatchEvent(Oa),Oa.child=null),this}removeFromParent(){let t=this.parent;return t!==null&&t.remove(this),this}clear(){return this.remove(...this.children)}attach(t){return this.updateWorldMatrix(!0,!1),bn.copy(this.matrixWorld).invert(),t.parent!==null&&(t.parent.updateWorldMatrix(!0,!1),bn.multiply(t.parent.matrixWorld)),t.applyMatrix4(bn),t.removeFromParent(),t.parent=this,this.children.push(t),t.updateWorldMatrix(!1,!0),t.dispatchEvent(Dc),Hi.child=t,this.dispatchEvent(Hi),Hi.child=null,this}getObjectById(t){return this.getObjectByProperty("id",t)}getObjectByName(t){return this.getObjectByProperty("name",t)}getObjectByProperty(t,e){if(this[t]===e)return this;for(let n=0,s=this.children.length;n<s;n++){let a=this.children[n].getObjectByProperty(t,e);if(a!==void 0)return a}}getObjectsByProperty(t,e,n=[]){this[t]===e&&n.push(this);let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].getObjectsByProperty(t,e,n);return n}getWorldPosition(t){return this.updateWorldMatrix(!0,!1),t.setFromMatrixPosition(this.matrixWorld)}getWorldQuaternion(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,t,Wf),t}getWorldScale(t){return this.updateWorldMatrix(!0,!1),this.matrixWorld.decompose(Es,Xf,t),t}getWorldDirection(t){this.updateWorldMatrix(!0,!1);let e=this.matrixWorld.elements;return t.set(e[8],e[9],e[10]).normalize()}raycast(){}traverse(t){t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverse(t)}traverseVisible(t){if(this.visible===!1)return;t(this);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].traverseVisible(t)}traverseAncestors(t){let e=this.parent;e!==null&&(t(e),e.traverseAncestors(t))}updateMatrix(){this.matrix.compose(this.position,this.quaternion,this.scale),this.matrixWorldNeedsUpdate=!0}updateMatrixWorld(t){this.matrixAutoUpdate&&this.updateMatrix(),(this.matrixWorldNeedsUpdate||t)&&(this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),this.matrixWorldNeedsUpdate=!1,t=!0);let e=this.children;for(let n=0,s=e.length;n<s;n++)e[n].updateMatrixWorld(t)}updateWorldMatrix(t,e){let n=this.parent;if(t===!0&&n!==null&&n.updateWorldMatrix(!0,!1),this.matrixAutoUpdate&&this.updateMatrix(),this.matrixWorldAutoUpdate===!0&&(this.parent===null?this.matrixWorld.copy(this.matrix):this.matrixWorld.multiplyMatrices(this.parent.matrixWorld,this.matrix)),e===!0){let s=this.children;for(let r=0,a=s.length;r<a;r++)s[r].updateWorldMatrix(!1,!0)}}toJSON(t){let e=t===void 0||typeof t=="string",n={};e&&(t={geometries:{},materials:{},textures:{},images:{},shapes:{},skeletons:{},animations:{},nodes:{}},n.metadata={version:4.6,type:"Object",generator:"Object3D.toJSON"});let s={};s.uuid=this.uuid,s.type=this.type,this.name!==""&&(s.name=this.name),this.castShadow===!0&&(s.castShadow=!0),this.receiveShadow===!0&&(s.receiveShadow=!0),this.visible===!1&&(s.visible=!1),this.frustumCulled===!1&&(s.frustumCulled=!1),this.renderOrder!==0&&(s.renderOrder=this.renderOrder),Object.keys(this.userData).length>0&&(s.userData=this.userData),s.layers=this.layers.mask,s.matrix=this.matrix.toArray(),s.up=this.up.toArray(),this.matrixAutoUpdate===!1&&(s.matrixAutoUpdate=!1),this.isInstancedMesh&&(s.type="InstancedMesh",s.count=this.count,s.instanceMatrix=this.instanceMatrix.toJSON(),this.instanceColor!==null&&(s.instanceColor=this.instanceColor.toJSON())),this.isBatchedMesh&&(s.type="BatchedMesh",s.perObjectFrustumCulled=this.perObjectFrustumCulled,s.sortObjects=this.sortObjects,s.drawRanges=this._drawRanges,s.reservedRanges=this._reservedRanges,s.visibility=this._visibility,s.active=this._active,s.bounds=this._bounds.map(o=>({boxInitialized:o.boxInitialized,boxMin:o.box.min.toArray(),boxMax:o.box.max.toArray(),sphereInitialized:o.sphereInitialized,sphereRadius:o.sphere.radius,sphereCenter:o.sphere.center.toArray()})),s.maxInstanceCount=this._maxInstanceCount,s.maxVertexCount=this._maxVertexCount,s.maxIndexCount=this._maxIndexCount,s.geometryInitialized=this._geometryInitialized,s.geometryCount=this._geometryCount,s.matricesTexture=this._matricesTexture.toJSON(t),this._colorsTexture!==null&&(s.colorsTexture=this._colorsTexture.toJSON(t)),this.boundingSphere!==null&&(s.boundingSphere={center:s.boundingSphere.center.toArray(),radius:s.boundingSphere.radius}),this.boundingBox!==null&&(s.boundingBox={min:s.boundingBox.min.toArray(),max:s.boundingBox.max.toArray()}));function r(o,l){return o[l.uuid]===void 0&&(o[l.uuid]=l.toJSON(t)),l.uuid}if(this.isScene)this.background&&(this.background.isColor?s.background=this.background.toJSON():this.background.isTexture&&(s.background=this.background.toJSON(t).uuid)),this.environment&&this.environment.isTexture&&this.environment.isRenderTargetTexture!==!0&&(s.environment=this.environment.toJSON(t).uuid);else if(this.isMesh||this.isLine||this.isPoints){s.geometry=r(t.geometries,this.geometry);let o=this.geometry.parameters;if(o!==void 0&&o.shapes!==void 0){let l=o.shapes;if(Array.isArray(l))for(let c=0,h=l.length;c<h;c++){let u=l[c];r(t.shapes,u)}else r(t.shapes,l)}}if(this.isSkinnedMesh&&(s.bindMode=this.bindMode,s.bindMatrix=this.bindMatrix.toArray(),this.skeleton!==void 0&&(r(t.skeletons,this.skeleton),s.skeleton=this.skeleton.uuid)),this.material!==void 0)if(Array.isArray(this.material)){let o=[];for(let l=0,c=this.material.length;l<c;l++)o.push(r(t.materials,this.material[l]));s.material=o}else s.material=r(t.materials,this.material);if(this.children.length>0){s.children=[];for(let o=0;o<this.children.length;o++)s.children.push(this.children[o].toJSON(t).object)}if(this.animations.length>0){s.animations=[];for(let o=0;o<this.animations.length;o++){let l=this.animations[o];s.animations.push(r(t.animations,l))}}if(e){let o=a(t.geometries),l=a(t.materials),c=a(t.textures),h=a(t.images),u=a(t.shapes),f=a(t.skeletons),p=a(t.animations),g=a(t.nodes);o.length>0&&(n.geometries=o),l.length>0&&(n.materials=l),c.length>0&&(n.textures=c),h.length>0&&(n.images=h),u.length>0&&(n.shapes=u),f.length>0&&(n.skeletons=f),p.length>0&&(n.animations=p),g.length>0&&(n.nodes=g)}return n.object=s,n;function a(o){let l=[];for(let c in o){let h=o[c];delete h.metadata,l.push(h)}return l}}clone(t){return new this.constructor().copy(this,t)}copy(t,e=!0){if(this.name=t.name,this.up.copy(t.up),this.position.copy(t.position),this.rotation.order=t.rotation.order,this.quaternion.copy(t.quaternion),this.scale.copy(t.scale),this.matrix.copy(t.matrix),this.matrixWorld.copy(t.matrixWorld),this.matrixAutoUpdate=t.matrixAutoUpdate,this.matrixWorldAutoUpdate=t.matrixWorldAutoUpdate,this.matrixWorldNeedsUpdate=t.matrixWorldNeedsUpdate,this.layers.mask=t.layers.mask,this.visible=t.visible,this.castShadow=t.castShadow,this.receiveShadow=t.receiveShadow,this.frustumCulled=t.frustumCulled,this.renderOrder=t.renderOrder,this.animations=t.animations.slice(),this.userData=JSON.parse(JSON.stringify(t.userData)),e===!0)for(let n=0;n<t.children.length;n++){let s=t.children[n];this.add(s.clone())}return this}};cn.DEFAULT_UP=new D(0,1,0);cn.DEFAULT_MATRIX_AUTO_UPDATE=!0;cn.DEFAULT_MATRIX_WORLD_AUTO_UPDATE=!0;var on=new D,Sn=new D,Ba=new D,En=new D,Vi=new D,Gi=new D,Nc=new D,ka=new D,Ha=new D,Va=new D,Ga=new xe,Wa=new xe,Xa=new xe,_i=class i{constructor(t=new D,e=new D,n=new D){this.a=t,this.b=e,this.c=n}static getNormal(t,e,n,s){s.subVectors(n,e),on.subVectors(t,e),s.cross(on);let r=s.lengthSq();return r>0?s.multiplyScalar(1/Math.sqrt(r)):s.set(0,0,0)}static getBarycoord(t,e,n,s,r){on.subVectors(s,e),Sn.subVectors(n,e),Ba.subVectors(t,e);let a=on.dot(on),o=on.dot(Sn),l=on.dot(Ba),c=Sn.dot(Sn),h=Sn.dot(Ba),u=a*c-o*o;if(u===0)return r.set(0,0,0),null;let f=1/u,p=(c*l-o*h)*f,g=(a*h-o*l)*f;return r.set(1-p-g,g,p)}static containsPoint(t,e,n,s){return this.getBarycoord(t,e,n,s,En)===null?!1:En.x>=0&&En.y>=0&&En.x+En.y<=1}static getInterpolation(t,e,n,s,r,a,o,l){return this.getBarycoord(t,e,n,s,En)===null?(l.x=0,l.y=0,"z"in l&&(l.z=0),"w"in l&&(l.w=0),null):(l.setScalar(0),l.addScaledVector(r,En.x),l.addScaledVector(a,En.y),l.addScaledVector(o,En.z),l)}static getInterpolatedAttribute(t,e,n,s,r,a){return Ga.setScalar(0),Wa.setScalar(0),Xa.setScalar(0),Ga.fromBufferAttribute(t,e),Wa.fromBufferAttribute(t,n),Xa.fromBufferAttribute(t,s),a.setScalar(0),a.addScaledVector(Ga,r.x),a.addScaledVector(Wa,r.y),a.addScaledVector(Xa,r.z),a}static isFrontFacing(t,e,n,s){return on.subVectors(n,e),Sn.subVectors(t,e),on.cross(Sn).dot(s)<0}set(t,e,n){return this.a.copy(t),this.b.copy(e),this.c.copy(n),this}setFromPointsAndIndices(t,e,n,s){return this.a.copy(t[e]),this.b.copy(t[n]),this.c.copy(t[s]),this}setFromAttributeAndIndices(t,e,n,s){return this.a.fromBufferAttribute(t,e),this.b.fromBufferAttribute(t,n),this.c.fromBufferAttribute(t,s),this}clone(){return new this.constructor().copy(this)}copy(t){return this.a.copy(t.a),this.b.copy(t.b),this.c.copy(t.c),this}getArea(){return on.subVectors(this.c,this.b),Sn.subVectors(this.a,this.b),on.cross(Sn).length()*.5}getMidpoint(t){return t.addVectors(this.a,this.b).add(this.c).multiplyScalar(1/3)}getNormal(t){return i.getNormal(this.a,this.b,this.c,t)}getPlane(t){return t.setFromCoplanarPoints(this.a,this.b,this.c)}getBarycoord(t,e){return i.getBarycoord(t,this.a,this.b,this.c,e)}getInterpolation(t,e,n,s,r){return i.getInterpolation(t,this.a,this.b,this.c,e,n,s,r)}containsPoint(t){return i.containsPoint(t,this.a,this.b,this.c)}isFrontFacing(t){return i.isFrontFacing(this.a,this.b,this.c,t)}intersectsBox(t){return t.intersectsTriangle(this)}closestPointToPoint(t,e){let n=this.a,s=this.b,r=this.c,a,o;Vi.subVectors(s,n),Gi.subVectors(r,n),ka.subVectors(t,n);let l=Vi.dot(ka),c=Gi.dot(ka);if(l<=0&&c<=0)return e.copy(n);Ha.subVectors(t,s);let h=Vi.dot(Ha),u=Gi.dot(Ha);if(h>=0&&u<=h)return e.copy(s);let f=l*u-h*c;if(f<=0&&l>=0&&h<=0)return a=l/(l-h),e.copy(n).addScaledVector(Vi,a);Va.subVectors(t,r);let p=Vi.dot(Va),g=Gi.dot(Va);if(g>=0&&p<=g)return e.copy(r);let v=p*c-l*g;if(v<=0&&c>=0&&g<=0)return o=c/(c-g),e.copy(n).addScaledVector(Gi,o);let m=h*g-p*u;if(m<=0&&u-h>=0&&p-g>=0)return Nc.subVectors(r,s),o=(u-h)/(u-h+(p-g)),e.copy(s).addScaledVector(Nc,o);let d=1/(m+v+f);return a=v*d,o=f*d,e.copy(n).addScaledVector(Vi,a).addScaledVector(Gi,o)}equals(t){return t.a.equals(this.a)&&t.b.equals(this.b)&&t.c.equals(this.c)}},Eh={aliceblue:15792383,antiquewhite:16444375,aqua:65535,aquamarine:8388564,azure:15794175,beige:16119260,bisque:16770244,black:0,blanchedalmond:16772045,blue:255,blueviolet:9055202,brown:10824234,burlywood:14596231,cadetblue:6266528,chartreuse:8388352,chocolate:13789470,coral:16744272,cornflowerblue:6591981,cornsilk:16775388,crimson:14423100,cyan:65535,darkblue:139,darkcyan:35723,darkgoldenrod:12092939,darkgray:11119017,darkgreen:25600,darkgrey:11119017,darkkhaki:12433259,darkmagenta:9109643,darkolivegreen:5597999,darkorange:16747520,darkorchid:10040012,darkred:9109504,darksalmon:15308410,darkseagreen:9419919,darkslateblue:4734347,darkslategray:3100495,darkslategrey:3100495,darkturquoise:52945,darkviolet:9699539,deeppink:16716947,deepskyblue:49151,dimgray:6908265,dimgrey:6908265,dodgerblue:2003199,firebrick:11674146,floralwhite:16775920,forestgreen:2263842,fuchsia:16711935,gainsboro:14474460,ghostwhite:16316671,gold:16766720,goldenrod:14329120,gray:8421504,green:32768,greenyellow:11403055,grey:8421504,honeydew:15794160,hotpink:16738740,indianred:13458524,indigo:4915330,ivory:16777200,khaki:15787660,lavender:15132410,lavenderblush:16773365,lawngreen:8190976,lemonchiffon:16775885,lightblue:11393254,lightcoral:15761536,lightcyan:14745599,lightgoldenrodyellow:16448210,lightgray:13882323,lightgreen:9498256,lightgrey:13882323,lightpink:16758465,lightsalmon:16752762,lightseagreen:2142890,lightskyblue:8900346,lightslategray:7833753,lightslategrey:7833753,lightsteelblue:11584734,lightyellow:16777184,lime:65280,limegreen:3329330,linen:16445670,magenta:16711935,maroon:8388608,mediumaquamarine:6737322,mediumblue:205,mediumorchid:12211667,mediumpurple:9662683,mediumseagreen:3978097,mediumslateblue:8087790,mediumspringgreen:64154,mediumturquoise:4772300,mediumvioletred:13047173,midnightblue:1644912,mintcream:16121850,mistyrose:16770273,moccasin:16770229,navajowhite:16768685,navy:128,oldlace:16643558,olive:8421376,olivedrab:7048739,orange:16753920,orangered:16729344,orchid:14315734,palegoldenrod:15657130,palegreen:10025880,paleturquoise:11529966,palevioletred:14381203,papayawhip:16773077,peachpuff:16767673,peru:13468991,pink:16761035,plum:14524637,powderblue:11591910,purple:8388736,rebeccapurple:6697881,red:16711680,rosybrown:12357519,royalblue:4286945,saddlebrown:9127187,salmon:16416882,sandybrown:16032864,seagreen:3050327,seashell:16774638,sienna:10506797,silver:12632256,skyblue:8900331,slateblue:6970061,slategray:7372944,slategrey:7372944,snow:16775930,springgreen:65407,steelblue:4620980,tan:13808780,teal:32896,thistle:14204888,tomato:16737095,turquoise:4251856,violet:15631086,wheat:16113331,white:16777215,whitesmoke:16119285,yellow:16776960,yellowgreen:10145074},qn={h:0,s:0,l:0},lr={h:0,s:0,l:0};function qa(i,t,e){return e<0&&(e+=1),e>1&&(e-=1),e<1/6?i+(t-i)*6*e:e<1/2?t:e<2/3?i+(t-i)*6*(2/3-e):i}var Bt=class{constructor(t,e,n){return this.isColor=!0,this.r=1,this.g=1,this.b=1,this.set(t,e,n)}set(t,e,n){if(e===void 0&&n===void 0){let s=t;s&&s.isColor?this.copy(s):typeof s=="number"?this.setHex(s):typeof s=="string"&&this.setStyle(s)}else this.setRGB(t,e,n);return this}setScalar(t){return this.r=t,this.g=t,this.b=t,this}setHex(t,e=je){return t=Math.floor(t),this.r=(t>>16&255)/255,this.g=(t>>8&255)/255,this.b=(t&255)/255,ee.toWorkingColorSpace(this,e),this}setRGB(t,e,n,s=ee.workingColorSpace){return this.r=t,this.g=e,this.b=n,ee.toWorkingColorSpace(this,s),this}setHSL(t,e,n,s=ee.workingColorSpace){if(t=Df(t,1),e=Ve(e,0,1),n=Ve(n,0,1),e===0)this.r=this.g=this.b=n;else{let r=n<=.5?n*(1+e):n+e-n*e,a=2*n-r;this.r=qa(a,r,t+1/3),this.g=qa(a,r,t),this.b=qa(a,r,t-1/3)}return ee.toWorkingColorSpace(this,s),this}setStyle(t,e=je){function n(r){r!==void 0&&parseFloat(r)<1&&console.warn("THREE.Color: Alpha component of "+t+" will be ignored.")}let s;if(s=/^(\w+)\(([^\)]*)\)/.exec(t)){let r,a=s[1],o=s[2];switch(a){case"rgb":case"rgba":if(r=/^\s*(\d+)\s*,\s*(\d+)\s*,\s*(\d+)\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(255,parseInt(r[1],10))/255,Math.min(255,parseInt(r[2],10))/255,Math.min(255,parseInt(r[3],10))/255,e);if(r=/^\s*(\d+)\%\s*,\s*(\d+)\%\s*,\s*(\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setRGB(Math.min(100,parseInt(r[1],10))/100,Math.min(100,parseInt(r[2],10))/100,Math.min(100,parseInt(r[3],10))/100,e);break;case"hsl":case"hsla":if(r=/^\s*(\d*\.?\d+)\s*,\s*(\d*\.?\d+)\%\s*,\s*(\d*\.?\d+)\%\s*(?:,\s*(\d*\.?\d+)\s*)?$/.exec(o))return n(r[4]),this.setHSL(parseFloat(r[1])/360,parseFloat(r[2])/100,parseFloat(r[3])/100,e);break;default:console.warn("THREE.Color: Unknown color model "+t)}}else if(s=/^\#([A-Fa-f\d]+)$/.exec(t)){let r=s[1],a=r.length;if(a===3)return this.setRGB(parseInt(r.charAt(0),16)/15,parseInt(r.charAt(1),16)/15,parseInt(r.charAt(2),16)/15,e);if(a===6)return this.setHex(parseInt(r,16),e);console.warn("THREE.Color: Invalid hex color "+t)}else if(t&&t.length>0)return this.setColorName(t,e);return this}setColorName(t,e=je){let n=Eh[t.toLowerCase()];return n!==void 0?this.setHex(n,e):console.warn("THREE.Color: Unknown color "+t),this}clone(){return new this.constructor(this.r,this.g,this.b)}copy(t){return this.r=t.r,this.g=t.g,this.b=t.b,this}copySRGBToLinear(t){return this.r=Pn(t.r),this.g=Pn(t.g),this.b=Pn(t.b),this}copyLinearToSRGB(t){return this.r=Ji(t.r),this.g=Ji(t.g),this.b=Ji(t.b),this}convertSRGBToLinear(){return this.copySRGBToLinear(this),this}convertLinearToSRGB(){return this.copyLinearToSRGB(this),this}getHex(t=je){return ee.fromWorkingColorSpace(Le.copy(this),t),Math.round(Ve(Le.r*255,0,255))*65536+Math.round(Ve(Le.g*255,0,255))*256+Math.round(Ve(Le.b*255,0,255))}getHexString(t=je){return("000000"+this.getHex(t).toString(16)).slice(-6)}getHSL(t,e=ee.workingColorSpace){ee.fromWorkingColorSpace(Le.copy(this),e);let n=Le.r,s=Le.g,r=Le.b,a=Math.max(n,s,r),o=Math.min(n,s,r),l,c,h=(o+a)/2;if(o===a)l=0,c=0;else{let u=a-o;switch(c=h<=.5?u/(a+o):u/(2-a-o),a){case n:l=(s-r)/u+(s<r?6:0);break;case s:l=(r-n)/u+2;break;case r:l=(n-s)/u+4;break}l/=6}return t.h=l,t.s=c,t.l=h,t}getRGB(t,e=ee.workingColorSpace){return ee.fromWorkingColorSpace(Le.copy(this),e),t.r=Le.r,t.g=Le.g,t.b=Le.b,t}getStyle(t=je){ee.fromWorkingColorSpace(Le.copy(this),t);let e=Le.r,n=Le.g,s=Le.b;return t!==je?`color(${t} ${e.toFixed(3)} ${n.toFixed(3)} ${s.toFixed(3)})`:`rgb(${Math.round(e*255)},${Math.round(n*255)},${Math.round(s*255)})`}offsetHSL(t,e,n){return this.getHSL(qn),this.setHSL(qn.h+t,qn.s+e,qn.l+n)}add(t){return this.r+=t.r,this.g+=t.g,this.b+=t.b,this}addColors(t,e){return this.r=t.r+e.r,this.g=t.g+e.g,this.b=t.b+e.b,this}addScalar(t){return this.r+=t,this.g+=t,this.b+=t,this}sub(t){return this.r=Math.max(0,this.r-t.r),this.g=Math.max(0,this.g-t.g),this.b=Math.max(0,this.b-t.b),this}multiply(t){return this.r*=t.r,this.g*=t.g,this.b*=t.b,this}multiplyScalar(t){return this.r*=t,this.g*=t,this.b*=t,this}lerp(t,e){return this.r+=(t.r-this.r)*e,this.g+=(t.g-this.g)*e,this.b+=(t.b-this.b)*e,this}lerpColors(t,e,n){return this.r=t.r+(e.r-t.r)*n,this.g=t.g+(e.g-t.g)*n,this.b=t.b+(e.b-t.b)*n,this}lerpHSL(t,e){this.getHSL(qn),t.getHSL(lr);let n=Ca(qn.h,lr.h,e),s=Ca(qn.s,lr.s,e),r=Ca(qn.l,lr.l,e);return this.setHSL(n,s,r),this}setFromVector3(t){return this.r=t.x,this.g=t.y,this.b=t.z,this}applyMatrix3(t){let e=this.r,n=this.g,s=this.b,r=t.elements;return this.r=r[0]*e+r[3]*n+r[6]*s,this.g=r[1]*e+r[4]*n+r[7]*s,this.b=r[2]*e+r[5]*n+r[8]*s,this}equals(t){return t.r===this.r&&t.g===this.g&&t.b===this.b}fromArray(t,e=0){return this.r=t[e],this.g=t[e+1],this.b=t[e+2],this}toArray(t=[],e=0){return t[e]=this.r,t[e+1]=this.g,t[e+2]=this.b,t}fromBufferAttribute(t,e){return this.r=t.getX(e),this.g=t.getY(e),this.b=t.getZ(e),this}toJSON(){return this.getHex()}*[Symbol.iterator](){yield this.r,yield this.g,yield this.b}},Le=new Bt;Bt.NAMES=Eh;var Yf=0,ss=class extends Qn{static get type(){return"Material"}get type(){return this.constructor.type}set type(t){}constructor(){super(),this.isMaterial=!0,Object.defineProperty(this,"id",{value:Yf++}),this.uuid=Us(),this.name="",this.blending=Zi,this.side=jn,this.vertexColors=!1,this.opacity=1,this.transparent=!1,this.alphaHash=!1,this.blendSrc=no,this.blendDst=io,this.blendEquation=yi,this.blendSrcAlpha=null,this.blendDstAlpha=null,this.blendEquationAlpha=null,this.blendColor=new Bt(0,0,0),this.blendAlpha=0,this.depthFunc=Qi,this.depthTest=!0,this.depthWrite=!0,this.stencilWriteMask=255,this.stencilFunc=vc,this.stencilRef=0,this.stencilFuncMask=255,this.stencilFail=Ni,this.stencilZFail=Ni,this.stencilZPass=Ni,this.stencilWrite=!1,this.clippingPlanes=null,this.clipIntersection=!1,this.clipShadows=!1,this.shadowSide=null,this.colorWrite=!0,this.precision=null,this.polygonOffset=!1,this.polygonOffsetFactor=0,this.polygonOffsetUnits=0,this.dithering=!1,this.alphaToCoverage=!1,this.premultipliedAlpha=!1,this.forceSinglePass=!1,this.visible=!0,this.toneMapped=!0,this.userData={},this.version=0,this._alphaTest=0}get alphaTest(){return this._alphaTest}set alphaTest(t){this._alphaTest>0!=t>0&&this.version++,this._alphaTest=t}onBeforeRender(){}onBeforeCompile(){}customProgramCacheKey(){return this.onBeforeCompile.toString()}setValues(t){if(t!==void 0)for(let e in t){let n=t[e];if(n===void 0){console.warn(`THREE.Material: parameter '${e}' has value of undefined.`);continue}let s=this[e];if(s===void 0){console.warn(`THREE.Material: '${e}' is not a property of THREE.${this.type}.`);continue}s&&s.isColor?s.set(n):s&&s.isVector3&&n&&n.isVector3?s.copy(n):this[e]=n}}toJSON(t){let e=t===void 0||typeof t=="string";e&&(t={textures:{},images:{}});let n={metadata:{version:4.6,type:"Material",generator:"Material.toJSON"}};n.uuid=this.uuid,n.type=this.type,this.name!==""&&(n.name=this.name),this.color&&this.color.isColor&&(n.color=this.color.getHex()),this.roughness!==void 0&&(n.roughness=this.roughness),this.metalness!==void 0&&(n.metalness=this.metalness),this.sheen!==void 0&&(n.sheen=this.sheen),this.sheenColor&&this.sheenColor.isColor&&(n.sheenColor=this.sheenColor.getHex()),this.sheenRoughness!==void 0&&(n.sheenRoughness=this.sheenRoughness),this.emissive&&this.emissive.isColor&&(n.emissive=this.emissive.getHex()),this.emissiveIntensity!==void 0&&this.emissiveIntensity!==1&&(n.emissiveIntensity=this.emissiveIntensity),this.specular&&this.specular.isColor&&(n.specular=this.specular.getHex()),this.specularIntensity!==void 0&&(n.specularIntensity=this.specularIntensity),this.specularColor&&this.specularColor.isColor&&(n.specularColor=this.specularColor.getHex()),this.shininess!==void 0&&(n.shininess=this.shininess),this.clearcoat!==void 0&&(n.clearcoat=this.clearcoat),this.clearcoatRoughness!==void 0&&(n.clearcoatRoughness=this.clearcoatRoughness),this.clearcoatMap&&this.clearcoatMap.isTexture&&(n.clearcoatMap=this.clearcoatMap.toJSON(t).uuid),this.clearcoatRoughnessMap&&this.clearcoatRoughnessMap.isTexture&&(n.clearcoatRoughnessMap=this.clearcoatRoughnessMap.toJSON(t).uuid),this.clearcoatNormalMap&&this.clearcoatNormalMap.isTexture&&(n.clearcoatNormalMap=this.clearcoatNormalMap.toJSON(t).uuid,n.clearcoatNormalScale=this.clearcoatNormalScale.toArray()),this.dispersion!==void 0&&(n.dispersion=this.dispersion),this.iridescence!==void 0&&(n.iridescence=this.iridescence),this.iridescenceIOR!==void 0&&(n.iridescenceIOR=this.iridescenceIOR),this.iridescenceThicknessRange!==void 0&&(n.iridescenceThicknessRange=this.iridescenceThicknessRange),this.iridescenceMap&&this.iridescenceMap.isTexture&&(n.iridescenceMap=this.iridescenceMap.toJSON(t).uuid),this.iridescenceThicknessMap&&this.iridescenceThicknessMap.isTexture&&(n.iridescenceThicknessMap=this.iridescenceThicknessMap.toJSON(t).uuid),this.anisotropy!==void 0&&(n.anisotropy=this.anisotropy),this.anisotropyRotation!==void 0&&(n.anisotropyRotation=this.anisotropyRotation),this.anisotropyMap&&this.anisotropyMap.isTexture&&(n.anisotropyMap=this.anisotropyMap.toJSON(t).uuid),this.map&&this.map.isTexture&&(n.map=this.map.toJSON(t).uuid),this.matcap&&this.matcap.isTexture&&(n.matcap=this.matcap.toJSON(t).uuid),this.alphaMap&&this.alphaMap.isTexture&&(n.alphaMap=this.alphaMap.toJSON(t).uuid),this.lightMap&&this.lightMap.isTexture&&(n.lightMap=this.lightMap.toJSON(t).uuid,n.lightMapIntensity=this.lightMapIntensity),this.aoMap&&this.aoMap.isTexture&&(n.aoMap=this.aoMap.toJSON(t).uuid,n.aoMapIntensity=this.aoMapIntensity),this.bumpMap&&this.bumpMap.isTexture&&(n.bumpMap=this.bumpMap.toJSON(t).uuid,n.bumpScale=this.bumpScale),this.normalMap&&this.normalMap.isTexture&&(n.normalMap=this.normalMap.toJSON(t).uuid,n.normalMapType=this.normalMapType,n.normalScale=this.normalScale.toArray()),this.displacementMap&&this.displacementMap.isTexture&&(n.displacementMap=this.displacementMap.toJSON(t).uuid,n.displacementScale=this.displacementScale,n.displacementBias=this.displacementBias),this.roughnessMap&&this.roughnessMap.isTexture&&(n.roughnessMap=this.roughnessMap.toJSON(t).uuid),this.metalnessMap&&this.metalnessMap.isTexture&&(n.metalnessMap=this.metalnessMap.toJSON(t).uuid),this.emissiveMap&&this.emissiveMap.isTexture&&(n.emissiveMap=this.emissiveMap.toJSON(t).uuid),this.specularMap&&this.specularMap.isTexture&&(n.specularMap=this.specularMap.toJSON(t).uuid),this.specularIntensityMap&&this.specularIntensityMap.isTexture&&(n.specularIntensityMap=this.specularIntensityMap.toJSON(t).uuid),this.specularColorMap&&this.specularColorMap.isTexture&&(n.specularColorMap=this.specularColorMap.toJSON(t).uuid),this.envMap&&this.envMap.isTexture&&(n.envMap=this.envMap.toJSON(t).uuid,this.combine!==void 0&&(n.combine=this.combine)),this.envMapRotation!==void 0&&(n.envMapRotation=this.envMapRotation.toArray()),this.envMapIntensity!==void 0&&(n.envMapIntensity=this.envMapIntensity),this.reflectivity!==void 0&&(n.reflectivity=this.reflectivity),this.refractionRatio!==void 0&&(n.refractionRatio=this.refractionRatio),this.gradientMap&&this.gradientMap.isTexture&&(n.gradientMap=this.gradientMap.toJSON(t).uuid),this.transmission!==void 0&&(n.transmission=this.transmission),this.transmissionMap&&this.transmissionMap.isTexture&&(n.transmissionMap=this.transmissionMap.toJSON(t).uuid),this.thickness!==void 0&&(n.thickness=this.thickness),this.thicknessMap&&this.thicknessMap.isTexture&&(n.thicknessMap=this.thicknessMap.toJSON(t).uuid),this.attenuationDistance!==void 0&&this.attenuationDistance!==1/0&&(n.attenuationDistance=this.attenuationDistance),this.attenuationColor!==void 0&&(n.attenuationColor=this.attenuationColor.getHex()),this.size!==void 0&&(n.size=this.size),this.shadowSide!==null&&(n.shadowSide=this.shadowSide),this.sizeAttenuation!==void 0&&(n.sizeAttenuation=this.sizeAttenuation),this.blending!==Zi&&(n.blending=this.blending),this.side!==jn&&(n.side=this.side),this.vertexColors===!0&&(n.vertexColors=!0),this.opacity<1&&(n.opacity=this.opacity),this.transparent===!0&&(n.transparent=!0),this.blendSrc!==no&&(n.blendSrc=this.blendSrc),this.blendDst!==io&&(n.blendDst=this.blendDst),this.blendEquation!==yi&&(n.blendEquation=this.blendEquation),this.blendSrcAlpha!==null&&(n.blendSrcAlpha=this.blendSrcAlpha),this.blendDstAlpha!==null&&(n.blendDstAlpha=this.blendDstAlpha),this.blendEquationAlpha!==null&&(n.blendEquationAlpha=this.blendEquationAlpha),this.blendColor&&this.blendColor.isColor&&(n.blendColor=this.blendColor.getHex()),this.blendAlpha!==0&&(n.blendAlpha=this.blendAlpha),this.depthFunc!==Qi&&(n.depthFunc=this.depthFunc),this.depthTest===!1&&(n.depthTest=this.depthTest),this.depthWrite===!1&&(n.depthWrite=this.depthWrite),this.colorWrite===!1&&(n.colorWrite=this.colorWrite),this.stencilWriteMask!==255&&(n.stencilWriteMask=this.stencilWriteMask),this.stencilFunc!==vc&&(n.stencilFunc=this.stencilFunc),this.stencilRef!==0&&(n.stencilRef=this.stencilRef),this.stencilFuncMask!==255&&(n.stencilFuncMask=this.stencilFuncMask),this.stencilFail!==Ni&&(n.stencilFail=this.stencilFail),this.stencilZFail!==Ni&&(n.stencilZFail=this.stencilZFail),this.stencilZPass!==Ni&&(n.stencilZPass=this.stencilZPass),this.stencilWrite===!0&&(n.stencilWrite=this.stencilWrite),this.rotation!==void 0&&this.rotation!==0&&(n.rotation=this.rotation),this.polygonOffset===!0&&(n.polygonOffset=!0),this.polygonOffsetFactor!==0&&(n.polygonOffsetFactor=this.polygonOffsetFactor),this.polygonOffsetUnits!==0&&(n.polygonOffsetUnits=this.polygonOffsetUnits),this.linewidth!==void 0&&this.linewidth!==1&&(n.linewidth=this.linewidth),this.dashSize!==void 0&&(n.dashSize=this.dashSize),this.gapSize!==void 0&&(n.gapSize=this.gapSize),this.scale!==void 0&&(n.scale=this.scale),this.dithering===!0&&(n.dithering=!0),this.alphaTest>0&&(n.alphaTest=this.alphaTest),this.alphaHash===!0&&(n.alphaHash=!0),this.alphaToCoverage===!0&&(n.alphaToCoverage=!0),this.premultipliedAlpha===!0&&(n.premultipliedAlpha=!0),this.forceSinglePass===!0&&(n.forceSinglePass=!0),this.wireframe===!0&&(n.wireframe=!0),this.wireframeLinewidth>1&&(n.wireframeLinewidth=this.wireframeLinewidth),this.wireframeLinecap!=="round"&&(n.wireframeLinecap=this.wireframeLinecap),this.wireframeLinejoin!=="round"&&(n.wireframeLinejoin=this.wireframeLinejoin),this.flatShading===!0&&(n.flatShading=!0),this.visible===!1&&(n.visible=!1),this.toneMapped===!1&&(n.toneMapped=!1),this.fog===!1&&(n.fog=!1),Object.keys(this.userData).length>0&&(n.userData=this.userData);function s(r){let a=[];for(let o in r){let l=r[o];delete l.metadata,a.push(l)}return a}if(e){let r=s(t.textures),a=s(t.images);r.length>0&&(n.textures=r),a.length>0&&(n.images=a)}return n}clone(){return new this.constructor().copy(this)}copy(t){this.name=t.name,this.blending=t.blending,this.side=t.side,this.vertexColors=t.vertexColors,this.opacity=t.opacity,this.transparent=t.transparent,this.blendSrc=t.blendSrc,this.blendDst=t.blendDst,this.blendEquation=t.blendEquation,this.blendSrcAlpha=t.blendSrcAlpha,this.blendDstAlpha=t.blendDstAlpha,this.blendEquationAlpha=t.blendEquationAlpha,this.blendColor.copy(t.blendColor),this.blendAlpha=t.blendAlpha,this.depthFunc=t.depthFunc,this.depthTest=t.depthTest,this.depthWrite=t.depthWrite,this.stencilWriteMask=t.stencilWriteMask,this.stencilFunc=t.stencilFunc,this.stencilRef=t.stencilRef,this.stencilFuncMask=t.stencilFuncMask,this.stencilFail=t.stencilFail,this.stencilZFail=t.stencilZFail,this.stencilZPass=t.stencilZPass,this.stencilWrite=t.stencilWrite;let e=t.clippingPlanes,n=null;if(e!==null){let s=e.length;n=new Array(s);for(let r=0;r!==s;++r)n[r]=e[r].clone()}return this.clippingPlanes=n,this.clipIntersection=t.clipIntersection,this.clipShadows=t.clipShadows,this.shadowSide=t.shadowSide,this.colorWrite=t.colorWrite,this.precision=t.precision,this.polygonOffset=t.polygonOffset,this.polygonOffsetFactor=t.polygonOffsetFactor,this.polygonOffsetUnits=t.polygonOffsetUnits,this.dithering=t.dithering,this.alphaTest=t.alphaTest,this.alphaHash=t.alphaHash,this.alphaToCoverage=t.alphaToCoverage,this.premultipliedAlpha=t.premultipliedAlpha,this.forceSinglePass=t.forceSinglePass,this.visible=t.visible,this.toneMapped=t.toneMapped,this.userData=JSON.parse(JSON.stringify(t.userData)),this}dispose(){this.dispatchEvent({type:"dispose"})}set needsUpdate(t){t===!0&&this.version++}onBuild(){console.warn("Material: onBuild() has been removed.")}},Dr=class extends ss{static get type(){return"MeshBasicMaterial"}constructor(t){super(),this.isMeshBasicMaterial=!0,this.color=new Bt(16777215),this.map=null,this.lightMap=null,this.lightMapIntensity=1,this.aoMap=null,this.aoMapIntensity=1,this.specularMap=null,this.alphaMap=null,this.envMap=null,this.envMapRotation=new Ln,this.combine=uh,this.reflectivity=1,this.refractionRatio=.98,this.wireframe=!1,this.wireframeLinewidth=1,this.wireframeLinecap="round",this.wireframeLinejoin="round",this.fog=!0,this.setValues(t)}copy(t){return super.copy(t),this.color.copy(t.color),this.map=t.map,this.lightMap=t.lightMap,this.lightMapIntensity=t.lightMapIntensity,this.aoMap=t.aoMap,this.aoMapIntensity=t.aoMapIntensity,this.specularMap=t.specularMap,this.alphaMap=t.alphaMap,this.envMap=t.envMap,this.envMapRotation.copy(t.envMapRotation),this.combine=t.combine,this.reflectivity=t.reflectivity,this.refractionRatio=t.refractionRatio,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.wireframeLinecap=t.wireframeLinecap,this.wireframeLinejoin=t.wireframeLinejoin,this.fog=t.fog,this}};var Me=new D,cr=new jt,de=class{constructor(t,e,n=!1){if(Array.isArray(t))throw new TypeError("THREE.BufferAttribute: array should be a Typed Array.");this.isBufferAttribute=!0,this.name="",this.array=t,this.itemSize=e,this.count=t!==void 0?t.length/e:0,this.normalized=n,this.usage=xc,this.updateRanges=[],this.gpuType=Rn,this.version=0}onUploadCallback(){}set needsUpdate(t){t===!0&&this.version++}setUsage(t){return this.usage=t,this}addUpdateRange(t,e){this.updateRanges.push({start:t,count:e})}clearUpdateRanges(){this.updateRanges.length=0}copy(t){return this.name=t.name,this.array=new t.array.constructor(t.array),this.itemSize=t.itemSize,this.count=t.count,this.normalized=t.normalized,this.usage=t.usage,this.gpuType=t.gpuType,this}copyAt(t,e,n){t*=this.itemSize,n*=e.itemSize;for(let s=0,r=this.itemSize;s<r;s++)this.array[t+s]=e.array[n+s];return this}copyArray(t){return this.array.set(t),this}applyMatrix3(t){if(this.itemSize===2)for(let e=0,n=this.count;e<n;e++)cr.fromBufferAttribute(this,e),cr.applyMatrix3(t),this.setXY(e,cr.x,cr.y);else if(this.itemSize===3)for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix3(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyMatrix4(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyMatrix4(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}applyNormalMatrix(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.applyNormalMatrix(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}transformDirection(t){for(let e=0,n=this.count;e<n;e++)Me.fromBufferAttribute(this,e),Me.transformDirection(t),this.setXYZ(e,Me.x,Me.y,Me.z);return this}set(t,e=0){return this.array.set(t,e),this}getComponent(t,e){let n=this.array[t*this.itemSize+e];return this.normalized&&(n=ws(n,this.array)),n}setComponent(t,e,n){return this.normalized&&(n=He(n,this.array)),this.array[t*this.itemSize+e]=n,this}getX(t){let e=this.array[t*this.itemSize];return this.normalized&&(e=ws(e,this.array)),e}setX(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize]=e,this}getY(t){let e=this.array[t*this.itemSize+1];return this.normalized&&(e=ws(e,this.array)),e}setY(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+1]=e,this}getZ(t){let e=this.array[t*this.itemSize+2];return this.normalized&&(e=ws(e,this.array)),e}setZ(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+2]=e,this}getW(t){let e=this.array[t*this.itemSize+3];return this.normalized&&(e=ws(e,this.array)),e}setW(t,e){return this.normalized&&(e=He(e,this.array)),this.array[t*this.itemSize+3]=e,this}setXY(t,e,n){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array)),this.array[t+0]=e,this.array[t+1]=n,this}setXYZ(t,e,n,s){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this}setXYZW(t,e,n,s,r){return t*=this.itemSize,this.normalized&&(e=He(e,this.array),n=He(n,this.array),s=He(s,this.array),r=He(r,this.array)),this.array[t+0]=e,this.array[t+1]=n,this.array[t+2]=s,this.array[t+3]=r,this}onUpload(t){return this.onUploadCallback=t,this}clone(){return new this.constructor(this.array,this.itemSize).copy(this)}toJSON(){let t={itemSize:this.itemSize,type:this.array.constructor.name,array:Array.from(this.array),normalized:this.normalized};return this.name!==""&&(t.name=this.name),this.usage!==xc&&(t.usage=this.usage),t}};var Nr=class extends de{constructor(t,e,n){super(new Uint16Array(t),e,n)}};var Ur=class extends de{constructor(t,e,n){super(new Uint32Array(t),e,n)}};var Ft=class extends de{constructor(t,e,n){super(new Float32Array(t),e,n)}},$f=0,Je=new ne,Ya=new cn,Wi=new D,Ye=new Si,Ts=new Si,Ae=new D,ye=class i extends Qn{constructor(){super(),this.isBufferGeometry=!0,Object.defineProperty(this,"id",{value:$f++}),this.uuid=Us(),this.name="",this.type="BufferGeometry",this.index=null,this.indirect=null,this.attributes={},this.morphAttributes={},this.morphTargetsRelative=!1,this.groups=[],this.boundingBox=null,this.boundingSphere=null,this.drawRange={start:0,count:1/0},this.userData={}}getIndex(){return this.index}setIndex(t){return Array.isArray(t)?this.index=new(Sh(t)?Ur:Nr)(t,1):this.index=t,this}setIndirect(t){return this.indirect=t,this}getIndirect(){return this.indirect}getAttribute(t){return this.attributes[t]}setAttribute(t,e){return this.attributes[t]=e,this}deleteAttribute(t){return delete this.attributes[t],this}hasAttribute(t){return this.attributes[t]!==void 0}addGroup(t,e,n=0){this.groups.push({start:t,count:e,materialIndex:n})}clearGroups(){this.groups=[]}setDrawRange(t,e){this.drawRange.start=t,this.drawRange.count=e}applyMatrix4(t){let e=this.attributes.position;e!==void 0&&(e.applyMatrix4(t),e.needsUpdate=!0);let n=this.attributes.normal;if(n!==void 0){let r=new Xt().getNormalMatrix(t);n.applyNormalMatrix(r),n.needsUpdate=!0}let s=this.attributes.tangent;return s!==void 0&&(s.transformDirection(t),s.needsUpdate=!0),this.boundingBox!==null&&this.computeBoundingBox(),this.boundingSphere!==null&&this.computeBoundingSphere(),this}applyQuaternion(t){return Je.makeRotationFromQuaternion(t),this.applyMatrix4(Je),this}rotateX(t){return Je.makeRotationX(t),this.applyMatrix4(Je),this}rotateY(t){return Je.makeRotationY(t),this.applyMatrix4(Je),this}rotateZ(t){return Je.makeRotationZ(t),this.applyMatrix4(Je),this}translate(t,e,n){return Je.makeTranslation(t,e,n),this.applyMatrix4(Je),this}scale(t,e,n){return Je.makeScale(t,e,n),this.applyMatrix4(Je),this}lookAt(t){return Ya.lookAt(t),Ya.updateMatrix(),this.applyMatrix4(Ya.matrix),this}center(){return this.computeBoundingBox(),this.boundingBox.getCenter(Wi).negate(),this.translate(Wi.x,Wi.y,Wi.z),this}setFromPoints(t){let e=this.getAttribute("position");if(e===void 0){let n=[];for(let s=0,r=t.length;s<r;s++){let a=t[s];n.push(a.x,a.y,a.z||0)}this.setAttribute("position",new Ft(n,3))}else{for(let n=0,s=e.count;n<s;n++){let r=t[n];e.setXYZ(n,r.x,r.y,r.z||0)}t.length>e.count&&console.warn("THREE.BufferGeometry: Buffer size too small for points data. Use .dispose() and create a new geometry."),e.needsUpdate=!0}return this}computeBoundingBox(){this.boundingBox===null&&(this.boundingBox=new Si);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingBox(): GLBufferAttribute requires a manual bounding box.",this),this.boundingBox.set(new D(-1/0,-1/0,-1/0),new D(1/0,1/0,1/0));return}if(t!==void 0){if(this.boundingBox.setFromBufferAttribute(t),e)for(let n=0,s=e.length;n<s;n++){let r=e[n];Ye.setFromBufferAttribute(r),this.morphTargetsRelative?(Ae.addVectors(this.boundingBox.min,Ye.min),this.boundingBox.expandByPoint(Ae),Ae.addVectors(this.boundingBox.max,Ye.max),this.boundingBox.expandByPoint(Ae)):(this.boundingBox.expandByPoint(Ye.min),this.boundingBox.expandByPoint(Ye.max))}}else this.boundingBox.makeEmpty();(isNaN(this.boundingBox.min.x)||isNaN(this.boundingBox.min.y)||isNaN(this.boundingBox.min.z))&&console.error('THREE.BufferGeometry.computeBoundingBox(): Computed min/max have NaN values. The "position" attribute is likely to have NaN values.',this)}computeBoundingSphere(){this.boundingSphere===null&&(this.boundingSphere=new Ls);let t=this.attributes.position,e=this.morphAttributes.position;if(t&&t.isGLBufferAttribute){console.error("THREE.BufferGeometry.computeBoundingSphere(): GLBufferAttribute requires a manual bounding sphere.",this),this.boundingSphere.set(new D,1/0);return}if(t){let n=this.boundingSphere.center;if(Ye.setFromBufferAttribute(t),e)for(let r=0,a=e.length;r<a;r++){let o=e[r];Ts.setFromBufferAttribute(o),this.morphTargetsRelative?(Ae.addVectors(Ye.min,Ts.min),Ye.expandByPoint(Ae),Ae.addVectors(Ye.max,Ts.max),Ye.expandByPoint(Ae)):(Ye.expandByPoint(Ts.min),Ye.expandByPoint(Ts.max))}Ye.getCenter(n);let s=0;for(let r=0,a=t.count;r<a;r++)Ae.fromBufferAttribute(t,r),s=Math.max(s,n.distanceToSquared(Ae));if(e)for(let r=0,a=e.length;r<a;r++){let o=e[r],l=this.morphTargetsRelative;for(let c=0,h=o.count;c<h;c++)Ae.fromBufferAttribute(o,c),l&&(Wi.fromBufferAttribute(t,c),Ae.add(Wi)),s=Math.max(s,n.distanceToSquared(Ae))}this.boundingSphere.radius=Math.sqrt(s),isNaN(this.boundingSphere.radius)&&console.error('THREE.BufferGeometry.computeBoundingSphere(): Computed radius is NaN. The "position" attribute is likely to have NaN values.',this)}}computeTangents(){let t=this.index,e=this.attributes;if(t===null||e.position===void 0||e.normal===void 0||e.uv===void 0){console.error("THREE.BufferGeometry: .computeTangents() failed. Missing required attributes (index, position, normal or uv)");return}let n=e.position,s=e.normal,r=e.uv;this.hasAttribute("tangent")===!1&&this.setAttribute("tangent",new de(new Float32Array(4*n.count),4));let a=this.getAttribute("tangent"),o=[],l=[];for(let C=0;C<n.count;C++)o[C]=new D,l[C]=new D;let c=new D,h=new D,u=new D,f=new jt,p=new jt,g=new jt,v=new D,m=new D;function d(C,b,w){c.fromBufferAttribute(n,C),h.fromBufferAttribute(n,b),u.fromBufferAttribute(n,w),f.fromBufferAttribute(r,C),p.fromBufferAttribute(r,b),g.fromBufferAttribute(r,w),h.sub(c),u.sub(c),p.sub(f),g.sub(f);let R=1/(p.x*g.y-g.x*p.y);isFinite(R)&&(v.copy(h).multiplyScalar(g.y).addScaledVector(u,-p.y).multiplyScalar(R),m.copy(u).multiplyScalar(p.x).addScaledVector(h,-g.x).multiplyScalar(R),o[C].add(v),o[b].add(v),o[w].add(v),l[C].add(m),l[b].add(m),l[w].add(m))}let y=this.groups;y.length===0&&(y=[{start:0,count:t.count}]);for(let C=0,b=y.length;C<b;++C){let w=y[C],R=w.start,L=w.count;for(let O=R,B=R+L;O<B;O+=3)d(t.getX(O+0),t.getX(O+1),t.getX(O+2))}let _=new D,x=new D,P=new D,E=new D;function A(C){P.fromBufferAttribute(s,C),E.copy(P);let b=o[C];_.copy(b),_.sub(P.multiplyScalar(P.dot(b))).normalize(),x.crossVectors(E,b);let R=x.dot(l[C])<0?-1:1;a.setXYZW(C,_.x,_.y,_.z,R)}for(let C=0,b=y.length;C<b;++C){let w=y[C],R=w.start,L=w.count;for(let O=R,B=R+L;O<B;O+=3)A(t.getX(O+0)),A(t.getX(O+1)),A(t.getX(O+2))}}computeVertexNormals(){let t=this.index,e=this.getAttribute("position");if(e!==void 0){let n=this.getAttribute("normal");if(n===void 0)n=new de(new Float32Array(e.count*3),3),this.setAttribute("normal",n);else for(let f=0,p=n.count;f<p;f++)n.setXYZ(f,0,0,0);let s=new D,r=new D,a=new D,o=new D,l=new D,c=new D,h=new D,u=new D;if(t)for(let f=0,p=t.count;f<p;f+=3){let g=t.getX(f+0),v=t.getX(f+1),m=t.getX(f+2);s.fromBufferAttribute(e,g),r.fromBufferAttribute(e,v),a.fromBufferAttribute(e,m),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),o.fromBufferAttribute(n,g),l.fromBufferAttribute(n,v),c.fromBufferAttribute(n,m),o.add(h),l.add(h),c.add(h),n.setXYZ(g,o.x,o.y,o.z),n.setXYZ(v,l.x,l.y,l.z),n.setXYZ(m,c.x,c.y,c.z)}else for(let f=0,p=e.count;f<p;f+=3)s.fromBufferAttribute(e,f+0),r.fromBufferAttribute(e,f+1),a.fromBufferAttribute(e,f+2),h.subVectors(a,r),u.subVectors(s,r),h.cross(u),n.setXYZ(f+0,h.x,h.y,h.z),n.setXYZ(f+1,h.x,h.y,h.z),n.setXYZ(f+2,h.x,h.y,h.z);this.normalizeNormals(),n.needsUpdate=!0}}normalizeNormals(){let t=this.attributes.normal;for(let e=0,n=t.count;e<n;e++)Ae.fromBufferAttribute(t,e),Ae.normalize(),t.setXYZ(e,Ae.x,Ae.y,Ae.z)}toNonIndexed(){function t(o,l){let c=o.array,h=o.itemSize,u=o.normalized,f=new c.constructor(l.length*h),p=0,g=0;for(let v=0,m=l.length;v<m;v++){o.isInterleavedBufferAttribute?p=l[v]*o.data.stride+o.offset:p=l[v]*h;for(let d=0;d<h;d++)f[g++]=c[p++]}return new de(f,h,u)}if(this.index===null)return console.warn("THREE.BufferGeometry.toNonIndexed(): BufferGeometry is already non-indexed."),this;let e=new i,n=this.index.array,s=this.attributes;for(let o in s){let l=s[o],c=t(l,n);e.setAttribute(o,c)}let r=this.morphAttributes;for(let o in r){let l=[],c=r[o];for(let h=0,u=c.length;h<u;h++){let f=c[h],p=t(f,n);l.push(p)}e.morphAttributes[o]=l}e.morphTargetsRelative=this.morphTargetsRelative;let a=this.groups;for(let o=0,l=a.length;o<l;o++){let c=a[o];e.addGroup(c.start,c.count,c.materialIndex)}return e}toJSON(){let t={metadata:{version:4.6,type:"BufferGeometry",generator:"BufferGeometry.toJSON"}};if(t.uuid=this.uuid,t.type=this.type,this.name!==""&&(t.name=this.name),Object.keys(this.userData).length>0&&(t.userData=this.userData),this.parameters!==void 0){let l=this.parameters;for(let c in l)l[c]!==void 0&&(t[c]=l[c]);return t}t.data={attributes:{}};let e=this.index;e!==null&&(t.data.index={type:e.array.constructor.name,array:Array.prototype.slice.call(e.array)});let n=this.attributes;for(let l in n){let c=n[l];t.data.attributes[l]=c.toJSON(t.data)}let s={},r=!1;for(let l in this.morphAttributes){let c=this.morphAttributes[l],h=[];for(let u=0,f=c.length;u<f;u++){let p=c[u];h.push(p.toJSON(t.data))}h.length>0&&(s[l]=h,r=!0)}r&&(t.data.morphAttributes=s,t.data.morphTargetsRelative=this.morphTargetsRelative);let a=this.groups;a.length>0&&(t.data.groups=JSON.parse(JSON.stringify(a)));let o=this.boundingSphere;return o!==null&&(t.data.boundingSphere={center:o.center.toArray(),radius:o.radius}),t}clone(){return new this.constructor().copy(this)}copy(t){this.index=null,this.attributes={},this.morphAttributes={},this.groups=[],this.boundingBox=null,this.boundingSphere=null;let e={};this.name=t.name;let n=t.index;n!==null&&this.setIndex(n.clone(e));let s=t.attributes;for(let c in s){let h=s[c];this.setAttribute(c,h.clone(e))}let r=t.morphAttributes;for(let c in r){let h=[],u=r[c];for(let f=0,p=u.length;f<p;f++)h.push(u[f].clone(e));this.morphAttributes[c]=h}this.morphTargetsRelative=t.morphTargetsRelative;let a=t.groups;for(let c=0,h=a.length;c<h;c++){let u=a[c];this.addGroup(u.start,u.count,u.materialIndex)}let o=t.boundingBox;o!==null&&(this.boundingBox=o.clone());let l=t.boundingSphere;return l!==null&&(this.boundingSphere=l.clone()),this.drawRange.start=t.drawRange.start,this.drawRange.count=t.drawRange.count,this.userData=t.userData,this}dispose(){this.dispatchEvent({type:"dispose"})}},Uc=new ne,pi=new Yo,hr=new Ls,Fc=new D,ur=new D,fr=new D,dr=new D,$a=new D,pr=new D,zc=new D,mr=new D,Jt=class extends cn{constructor(t=new ye,e=new Dr){super(),this.isMesh=!0,this.type="Mesh",this.geometry=t,this.material=e,this.updateMorphTargets()}copy(t,e){return super.copy(t,e),t.morphTargetInfluences!==void 0&&(this.morphTargetInfluences=t.morphTargetInfluences.slice()),t.morphTargetDictionary!==void 0&&(this.morphTargetDictionary=Object.assign({},t.morphTargetDictionary)),this.material=Array.isArray(t.material)?t.material.slice():t.material,this.geometry=t.geometry,this}updateMorphTargets(){let e=this.geometry.morphAttributes,n=Object.keys(e);if(n.length>0){let s=e[n[0]];if(s!==void 0){this.morphTargetInfluences=[],this.morphTargetDictionary={};for(let r=0,a=s.length;r<a;r++){let o=s[r].name||String(r);this.morphTargetInfluences.push(0),this.morphTargetDictionary[o]=r}}}}getVertexPosition(t,e){let n=this.geometry,s=n.attributes.position,r=n.morphAttributes.position,a=n.morphTargetsRelative;e.fromBufferAttribute(s,t);let o=this.morphTargetInfluences;if(r&&o){pr.set(0,0,0);for(let l=0,c=r.length;l<c;l++){let h=o[l],u=r[l];h!==0&&($a.fromBufferAttribute(u,t),a?pr.addScaledVector($a,h):pr.addScaledVector($a.sub(e),h))}e.add(pr)}return e}raycast(t,e){let n=this.geometry,s=this.material,r=this.matrixWorld;s!==void 0&&(n.boundingSphere===null&&n.computeBoundingSphere(),hr.copy(n.boundingSphere),hr.applyMatrix4(r),pi.copy(t.ray).recast(t.near),!(hr.containsPoint(pi.origin)===!1&&(pi.intersectSphere(hr,Fc)===null||pi.origin.distanceToSquared(Fc)>(t.far-t.near)**2))&&(Uc.copy(r).invert(),pi.copy(t.ray).applyMatrix4(Uc),!(n.boundingBox!==null&&pi.intersectsBox(n.boundingBox)===!1)&&this._computeIntersections(t,e,pi)))}_computeIntersections(t,e,n){let s,r=this.geometry,a=this.material,o=r.index,l=r.attributes.position,c=r.attributes.uv,h=r.attributes.uv1,u=r.attributes.normal,f=r.groups,p=r.drawRange;if(o!==null)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=a[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(o.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,P=_;x<P;x+=3){let E=o.getX(x),A=o.getX(x+1),C=o.getX(x+2);s=gr(this,d,t,n,c,h,u,E,A,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(o.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let y=o.getX(m),_=o.getX(m+1),x=o.getX(m+2);s=gr(this,a,t,n,c,h,u,y,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}else if(l!==void 0)if(Array.isArray(a))for(let g=0,v=f.length;g<v;g++){let m=f[g],d=a[m.materialIndex],y=Math.max(m.start,p.start),_=Math.min(l.count,Math.min(m.start+m.count,p.start+p.count));for(let x=y,P=_;x<P;x+=3){let E=x,A=x+1,C=x+2;s=gr(this,d,t,n,c,h,u,E,A,C),s&&(s.faceIndex=Math.floor(x/3),s.face.materialIndex=m.materialIndex,e.push(s))}}else{let g=Math.max(0,p.start),v=Math.min(l.count,p.start+p.count);for(let m=g,d=v;m<d;m+=3){let y=m,_=m+1,x=m+2;s=gr(this,a,t,n,c,h,u,y,_,x),s&&(s.faceIndex=Math.floor(m/3),e.push(s))}}}};function Zf(i,t,e,n,s,r,a,o){let l;if(t.side===Ne?l=n.intersectTriangle(a,r,s,!0,o):l=n.intersectTriangle(s,r,a,t.side===jn,o),l===null)return null;mr.copy(o),mr.applyMatrix4(i.matrixWorld);let c=e.ray.origin.distanceTo(mr);return c<e.near||c>e.far?null:{distance:c,point:mr.clone(),object:i}}function gr(i,t,e,n,s,r,a,o,l,c){i.getVertexPosition(o,ur),i.getVertexPosition(l,fr),i.getVertexPosition(c,dr);let h=Zf(i,t,e,n,ur,fr,dr,zc);if(h){let u=new D;_i.getBarycoord(zc,ur,fr,dr,u),s&&(h.uv=_i.getInterpolatedAttribute(s,o,l,c,u,new jt)),r&&(h.uv1=_i.getInterpolatedAttribute(r,o,l,c,u,new jt)),a&&(h.normal=_i.getInterpolatedAttribute(a,o,l,c,u,new D),h.normal.dot(n.direction)>0&&h.normal.multiplyScalar(-1));let f={a:o,b:l,c,normal:new D,materialIndex:0};_i.getNormal(ur,fr,dr,f.normal),h.face=f,h.barycoord=u}return h}var Ds=class i extends ye{constructor(t=1,e=1,n=1,s=1,r=1,a=1){super(),this.type="BoxGeometry",this.parameters={width:t,height:e,depth:n,widthSegments:s,heightSegments:r,depthSegments:a};let o=this;s=Math.floor(s),r=Math.floor(r),a=Math.floor(a);let l=[],c=[],h=[],u=[],f=0,p=0;g("z","y","x",-1,-1,n,e,t,a,r,0),g("z","y","x",1,-1,n,e,-t,a,r,1),g("x","z","y",1,1,t,n,e,s,a,2),g("x","z","y",1,-1,t,n,-e,s,a,3),g("x","y","z",1,-1,t,e,n,s,r,4),g("x","y","z",-1,-1,t,e,-n,s,r,5),this.setIndex(l),this.setAttribute("position",new Ft(c,3)),this.setAttribute("normal",new Ft(h,3)),this.setAttribute("uv",new Ft(u,2));function g(v,m,d,y,_,x,P,E,A,C,b){let w=x/A,R=P/C,L=x/2,O=P/2,B=E/2,G=A+1,V=C+1,nt=0,X=0,rt=new D;for(let ot=0;ot<V;ot++){let At=ot*R-O;for(let Nt=0;Nt<G;Nt++){let Lt=Nt*w-L;rt[v]=Lt*y,rt[m]=At*_,rt[d]=B,c.push(rt.x,rt.y,rt.z),rt[v]=0,rt[m]=0,rt[d]=E>0?1:-1,h.push(rt.x,rt.y,rt.z),u.push(Nt/A),u.push(1-ot/C),nt+=1}}for(let ot=0;ot<C;ot++)for(let At=0;At<A;At++){let Nt=f+At+G*ot,Lt=f+At+G*(ot+1),W=f+(At+1)+G*(ot+1),Q=f+(At+1)+G*ot;l.push(Nt,Lt,Q),l.push(Lt,W,Q),X+=6}o.addGroup(p,X,b),p+=X,f+=nt}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.depth,t.widthSegments,t.heightSegments,t.depthSegments)}};function rs(i){let t={};for(let e in i){t[e]={};for(let n in i[e]){let s=i[e][n];s&&(s.isColor||s.isMatrix3||s.isMatrix4||s.isVector2||s.isVector3||s.isVector4||s.isTexture||s.isQuaternion)?s.isRenderTargetTexture?(console.warn("UniformsUtils: Textures of render targets cannot be cloned via cloneUniforms() or mergeUniforms()."),t[e][n]=null):t[e][n]=s.clone():Array.isArray(s)?t[e][n]=s.slice():t[e][n]=s}}return t}function Ue(i){let t={};for(let e=0;e<i.length;e++){let n=rs(i[e]);for(let s in n)t[s]=n[s]}return t}function Kf(i){let t=[];for(let e=0;e<i.length;e++)t.push(i[e].clone());return t}function Th(i){let t=i.getRenderTarget();return t===null?i.outputColorSpace:t.isXRRenderTarget===!0?t.texture.colorSpace:ee.workingColorSpace}var Jf={clone:rs,merge:Ue},jf=`void main() {
	gl_Position = projectionMatrix * modelViewMatrix * vec4( position, 1.0 );
}`,Qf=`void main() {
	gl_FragColor = vec4( 1.0, 0.0, 0.0, 1.0 );
}`,Qt=class extends ss{static get type(){return"ShaderMaterial"}constructor(t){super(),this.isShaderMaterial=!0,this.defines={},this.uniforms={},this.uniformsGroups=[],this.vertexShader=jf,this.fragmentShader=Qf,this.linewidth=1,this.wireframe=!1,this.wireframeLinewidth=1,this.fog=!1,this.lights=!1,this.clipping=!1,this.forceSinglePass=!0,this.extensions={clipCullDistance:!1,multiDraw:!1},this.defaultAttributeValues={color:[1,1,1],uv:[0,0],uv1:[0,0]},this.index0AttributeName=void 0,this.uniformsNeedUpdate=!1,this.glslVersion=null,t!==void 0&&this.setValues(t)}copy(t){return super.copy(t),this.fragmentShader=t.fragmentShader,this.vertexShader=t.vertexShader,this.uniforms=rs(t.uniforms),this.uniformsGroups=Kf(t.uniformsGroups),this.defines=Object.assign({},t.defines),this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this.fog=t.fog,this.lights=t.lights,this.clipping=t.clipping,this.extensions=Object.assign({},t.extensions),this.glslVersion=t.glslVersion,this}toJSON(t){let e=super.toJSON(t);e.glslVersion=this.glslVersion,e.uniforms={};for(let s in this.uniforms){let a=this.uniforms[s].value;a&&a.isTexture?e.uniforms[s]={type:"t",value:a.toJSON(t).uuid}:a&&a.isColor?e.uniforms[s]={type:"c",value:a.getHex()}:a&&a.isVector2?e.uniforms[s]={type:"v2",value:a.toArray()}:a&&a.isVector3?e.uniforms[s]={type:"v3",value:a.toArray()}:a&&a.isVector4?e.uniforms[s]={type:"v4",value:a.toArray()}:a&&a.isMatrix3?e.uniforms[s]={type:"m3",value:a.toArray()}:a&&a.isMatrix4?e.uniforms[s]={type:"m4",value:a.toArray()}:e.uniforms[s]={value:a}}Object.keys(this.defines).length>0&&(e.defines=this.defines),e.vertexShader=this.vertexShader,e.fragmentShader=this.fragmentShader,e.lights=this.lights,e.clipping=this.clipping;let n={};for(let s in this.extensions)this.extensions[s]===!0&&(n[s]=!0);return Object.keys(n).length>0&&(e.extensions=n),e}},as=class extends cn{constructor(){super(),this.isCamera=!0,this.type="Camera",this.matrixWorldInverse=new ne,this.projectionMatrix=new ne,this.projectionMatrixInverse=new ne,this.coordinateSystem=Cn}copy(t,e){return super.copy(t,e),this.matrixWorldInverse.copy(t.matrixWorldInverse),this.projectionMatrix.copy(t.projectionMatrix),this.projectionMatrixInverse.copy(t.projectionMatrixInverse),this.coordinateSystem=t.coordinateSystem,this}getWorldDirection(t){return super.getWorldDirection(t).negate()}updateMatrixWorld(t){super.updateMatrixWorld(t),this.matrixWorldInverse.copy(this.matrixWorld).invert()}updateWorldMatrix(t,e){super.updateWorldMatrix(t,e),this.matrixWorldInverse.copy(this.matrixWorld).invert()}clone(){return new this.constructor().copy(this)}},Yn=new D,Oc=new jt,Bc=new jt,Ce=class extends as{constructor(t=50,e=1,n=.1,s=2e3){super(),this.isPerspectiveCamera=!0,this.type="PerspectiveCamera",this.fov=t,this.zoom=1,this.near=n,this.far=s,this.focus=10,this.aspect=e,this.view=null,this.filmGauge=35,this.filmOffset=0,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.fov=t.fov,this.zoom=t.zoom,this.near=t.near,this.far=t.far,this.focus=t.focus,this.aspect=t.aspect,this.view=t.view===null?null:Object.assign({},t.view),this.filmGauge=t.filmGauge,this.filmOffset=t.filmOffset,this}setFocalLength(t){let e=.5*this.getFilmHeight()/t;this.fov=Go*2*Math.atan(e),this.updateProjectionMatrix()}getFocalLength(){let t=Math.tan(Ra*.5*this.fov);return .5*this.getFilmHeight()/t}getEffectiveFOV(){return Go*2*Math.atan(Math.tan(Ra*.5*this.fov)/this.zoom)}getFilmWidth(){return this.filmGauge*Math.min(this.aspect,1)}getFilmHeight(){return this.filmGauge/Math.max(this.aspect,1)}getViewBounds(t,e,n){Yn.set(-1,-1,.5).applyMatrix4(this.projectionMatrixInverse),e.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z),Yn.set(1,1,.5).applyMatrix4(this.projectionMatrixInverse),n.set(Yn.x,Yn.y).multiplyScalar(-t/Yn.z)}getViewSize(t,e){return this.getViewBounds(t,Oc,Bc),e.subVectors(Bc,Oc)}setViewOffset(t,e,n,s,r,a){this.aspect=t/e,this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=this.near,e=t*Math.tan(Ra*.5*this.fov)/this.zoom,n=2*e,s=this.aspect*n,r=-.5*s,a=this.view;if(this.view!==null&&this.view.enabled){let l=a.fullWidth,c=a.fullHeight;r+=a.offsetX*s/l,e-=a.offsetY*n/c,s*=a.width/l,n*=a.height/c}let o=this.filmOffset;o!==0&&(r+=t*o/this.getFilmWidth()),this.projectionMatrix.makePerspective(r,r+s,e,e-n,t,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.fov=this.fov,e.object.zoom=this.zoom,e.object.near=this.near,e.object.far=this.far,e.object.focus=this.focus,e.object.aspect=this.aspect,this.view!==null&&(e.object.view=Object.assign({},this.view)),e.object.filmGauge=this.filmGauge,e.object.filmOffset=this.filmOffset,e}},Xi=-90,qi=1,$o=class extends cn{constructor(t,e,n){super(),this.type="CubeCamera",this.renderTarget=n,this.coordinateSystem=null,this.activeMipmapLevel=0;let s=new Ce(Xi,qi,t,e);s.layers=this.layers,this.add(s);let r=new Ce(Xi,qi,t,e);r.layers=this.layers,this.add(r);let a=new Ce(Xi,qi,t,e);a.layers=this.layers,this.add(a);let o=new Ce(Xi,qi,t,e);o.layers=this.layers,this.add(o);let l=new Ce(Xi,qi,t,e);l.layers=this.layers,this.add(l);let c=new Ce(Xi,qi,t,e);c.layers=this.layers,this.add(c)}updateCoordinateSystem(){let t=this.coordinateSystem,e=this.children.concat(),[n,s,r,a,o,l]=e;for(let c of e)this.remove(c);if(t===Cn)n.up.set(0,1,0),n.lookAt(1,0,0),s.up.set(0,1,0),s.lookAt(-1,0,0),r.up.set(0,0,-1),r.lookAt(0,1,0),a.up.set(0,0,1),a.lookAt(0,-1,0),o.up.set(0,1,0),o.lookAt(0,0,1),l.up.set(0,1,0),l.lookAt(0,0,-1);else if(t===Rr)n.up.set(0,-1,0),n.lookAt(-1,0,0),s.up.set(0,-1,0),s.lookAt(1,0,0),r.up.set(0,0,1),r.lookAt(0,1,0),a.up.set(0,0,-1),a.lookAt(0,-1,0),o.up.set(0,-1,0),o.lookAt(0,0,1),l.up.set(0,-1,0),l.lookAt(0,0,-1);else throw new Error("THREE.CubeCamera.updateCoordinateSystem(): Invalid coordinate system: "+t);for(let c of e)this.add(c),c.updateMatrixWorld()}update(t,e){this.parent===null&&this.updateMatrixWorld();let{renderTarget:n,activeMipmapLevel:s}=this;this.coordinateSystem!==t.coordinateSystem&&(this.coordinateSystem=t.coordinateSystem,this.updateCoordinateSystem());let[r,a,o,l,c,h]=this.children,u=t.getRenderTarget(),f=t.getActiveCubeFace(),p=t.getActiveMipmapLevel(),g=t.xr.enabled;t.xr.enabled=!1;let v=n.texture.generateMipmaps;n.texture.generateMipmaps=!1,t.setRenderTarget(n,0,s),t.render(e,r),t.setRenderTarget(n,1,s),t.render(e,a),t.setRenderTarget(n,2,s),t.render(e,o),t.setRenderTarget(n,3,s),t.render(e,l),t.setRenderTarget(n,4,s),t.render(e,c),n.texture.generateMipmaps=v,t.setRenderTarget(n,5,s),t.render(e,h),t.setRenderTarget(u,f,p),t.xr.enabled=g,n.texture.needsPMREMUpdate=!0}},Fr=class extends $e{constructor(t,e,n,s,r,a,o,l,c,h){t=t!==void 0?t:[],e=e!==void 0?e:ts,super(t,e,n,s,r,a,o,l,c,h),this.isCubeTexture=!0,this.flipY=!1}get images(){return this.image}set images(t){this.image=t}},Zo=class extends Re{constructor(t=1,e={}){super(t,t,e),this.isWebGLCubeRenderTarget=!0;let n={width:t,height:t,depth:1},s=[n,n,n,n,n,n];this.texture=new Fr(s,e.mapping,e.wrapS,e.wrapT,e.magFilter,e.minFilter,e.format,e.type,e.anisotropy,e.colorSpace),this.texture.isRenderTargetTexture=!0,this.texture.generateMipmaps=e.generateMipmaps!==void 0?e.generateMipmaps:!1,this.texture.minFilter=e.minFilter!==void 0?e.minFilter:De}fromEquirectangularTexture(t,e){this.texture.type=e.type,this.texture.colorSpace=e.colorSpace,this.texture.generateMipmaps=e.generateMipmaps,this.texture.minFilter=e.minFilter,this.texture.magFilter=e.magFilter;let n={uniforms:{tEquirect:{value:null}},vertexShader:`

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
			`},s=new Ds(5,5,5),r=new Qt({name:"CubemapFromEquirect",uniforms:rs(n.uniforms),vertexShader:n.vertexShader,fragmentShader:n.fragmentShader,side:Ne,blending:Kn});r.uniforms.tEquirect.value=e;let a=new Jt(s,r),o=e.minFilter;return e.minFilter===bi&&(e.minFilter=De),new $o(1,10,this).update(t,a),e.minFilter=o,a.geometry.dispose(),a.material.dispose(),this}clear(t,e,n,s){let r=t.getRenderTarget();for(let a=0;a<6;a++)t.setRenderTarget(this,a),t.clear(e,n,s);t.setRenderTarget(r)}},Za=new D,td=new D,ed=new Xt,An=class{constructor(t=new D(1,0,0),e=0){this.isPlane=!0,this.normal=t,this.constant=e}set(t,e){return this.normal.copy(t),this.constant=e,this}setComponents(t,e,n,s){return this.normal.set(t,e,n),this.constant=s,this}setFromNormalAndCoplanarPoint(t,e){return this.normal.copy(t),this.constant=-e.dot(this.normal),this}setFromCoplanarPoints(t,e,n){let s=Za.subVectors(n,e).cross(td.subVectors(t,e)).normalize();return this.setFromNormalAndCoplanarPoint(s,t),this}copy(t){return this.normal.copy(t.normal),this.constant=t.constant,this}normalize(){let t=1/this.normal.length();return this.normal.multiplyScalar(t),this.constant*=t,this}negate(){return this.constant*=-1,this.normal.negate(),this}distanceToPoint(t){return this.normal.dot(t)+this.constant}distanceToSphere(t){return this.distanceToPoint(t.center)-t.radius}projectPoint(t,e){return e.copy(t).addScaledVector(this.normal,-this.distanceToPoint(t))}intersectLine(t,e){let n=t.delta(Za),s=this.normal.dot(n);if(s===0)return this.distanceToPoint(t.start)===0?e.copy(t.start):null;let r=-(t.start.dot(this.normal)+this.constant)/s;return r<0||r>1?null:e.copy(t.start).addScaledVector(n,r)}intersectsLine(t){let e=this.distanceToPoint(t.start),n=this.distanceToPoint(t.end);return e<0&&n>0||n<0&&e>0}intersectsBox(t){return t.intersectsPlane(this)}intersectsSphere(t){return t.intersectsPlane(this)}coplanarPoint(t){return t.copy(this.normal).multiplyScalar(-this.constant)}applyMatrix4(t,e){let n=e||ed.getNormalMatrix(t),s=this.coplanarPoint(Za).applyMatrix4(t),r=this.normal.applyMatrix3(n).normalize();return this.constant=-s.dot(r),this}translate(t){return this.constant-=t.dot(this.normal),this}equals(t){return t.normal.equals(this.normal)&&t.constant===this.constant}clone(){return new this.constructor().copy(this)}},mi=new Ls,vr=new D,zr=class{constructor(t=new An,e=new An,n=new An,s=new An,r=new An,a=new An){this.planes=[t,e,n,s,r,a]}set(t,e,n,s,r,a){let o=this.planes;return o[0].copy(t),o[1].copy(e),o[2].copy(n),o[3].copy(s),o[4].copy(r),o[5].copy(a),this}copy(t){let e=this.planes;for(let n=0;n<6;n++)e[n].copy(t.planes[n]);return this}setFromProjectionMatrix(t,e=Cn){let n=this.planes,s=t.elements,r=s[0],a=s[1],o=s[2],l=s[3],c=s[4],h=s[5],u=s[6],f=s[7],p=s[8],g=s[9],v=s[10],m=s[11],d=s[12],y=s[13],_=s[14],x=s[15];if(n[0].setComponents(l-r,f-c,m-p,x-d).normalize(),n[1].setComponents(l+r,f+c,m+p,x+d).normalize(),n[2].setComponents(l+a,f+h,m+g,x+y).normalize(),n[3].setComponents(l-a,f-h,m-g,x-y).normalize(),n[4].setComponents(l-o,f-u,m-v,x-_).normalize(),e===Cn)n[5].setComponents(l+o,f+u,m+v,x+_).normalize();else if(e===Rr)n[5].setComponents(o,u,v,_).normalize();else throw new Error("THREE.Frustum.setFromProjectionMatrix(): Invalid coordinate system: "+e);return this}intersectsObject(t){if(t.boundingSphere!==void 0)t.boundingSphere===null&&t.computeBoundingSphere(),mi.copy(t.boundingSphere).applyMatrix4(t.matrixWorld);else{let e=t.geometry;e.boundingSphere===null&&e.computeBoundingSphere(),mi.copy(e.boundingSphere).applyMatrix4(t.matrixWorld)}return this.intersectsSphere(mi)}intersectsSprite(t){return mi.center.set(0,0,0),mi.radius=.7071067811865476,mi.applyMatrix4(t.matrixWorld),this.intersectsSphere(mi)}intersectsSphere(t){let e=this.planes,n=t.center,s=-t.radius;for(let r=0;r<6;r++)if(e[r].distanceToPoint(n)<s)return!1;return!0}intersectsBox(t){let e=this.planes;for(let n=0;n<6;n++){let s=e[n];if(vr.x=s.normal.x>0?t.max.x:t.min.x,vr.y=s.normal.y>0?t.max.y:t.min.y,vr.z=s.normal.z>0?t.max.z:t.min.z,s.distanceToPoint(vr)<0)return!1}return!0}containsPoint(t){let e=this.planes;for(let n=0;n<6;n++)if(e[n].distanceToPoint(t)<0)return!1;return!0}clone(){return new this.constructor().copy(this)}};function Ah(){let i=null,t=!1,e=null,n=null;function s(r,a){e(r,a),n=i.requestAnimationFrame(s)}return{start:function(){t!==!0&&e!==null&&(n=i.requestAnimationFrame(s),t=!0)},stop:function(){i.cancelAnimationFrame(n),t=!1},setAnimationLoop:function(r){e=r},setContext:function(r){i=r}}}function nd(i){let t=new WeakMap;function e(o,l){let c=o.array,h=o.usage,u=c.byteLength,f=i.createBuffer();i.bindBuffer(l,f),i.bufferData(l,c,h),o.onUploadCallback();let p;if(c instanceof Float32Array)p=i.FLOAT;else if(c instanceof Uint16Array)o.isFloat16BufferAttribute?p=i.HALF_FLOAT:p=i.UNSIGNED_SHORT;else if(c instanceof Int16Array)p=i.SHORT;else if(c instanceof Uint32Array)p=i.UNSIGNED_INT;else if(c instanceof Int32Array)p=i.INT;else if(c instanceof Int8Array)p=i.BYTE;else if(c instanceof Uint8Array)p=i.UNSIGNED_BYTE;else if(c instanceof Uint8ClampedArray)p=i.UNSIGNED_BYTE;else throw new Error("THREE.WebGLAttributes: Unsupported buffer data format: "+c);return{buffer:f,type:p,bytesPerElement:c.BYTES_PER_ELEMENT,version:o.version,size:u}}function n(o,l,c){let h=l.array,u=l.updateRanges;if(i.bindBuffer(c,o),u.length===0)i.bufferSubData(c,0,h);else{u.sort((p,g)=>p.start-g.start);let f=0;for(let p=1;p<u.length;p++){let g=u[f],v=u[p];v.start<=g.start+g.count+1?g.count=Math.max(g.count,v.start+v.count-g.start):(++f,u[f]=v)}u.length=f+1;for(let p=0,g=u.length;p<g;p++){let v=u[p];i.bufferSubData(c,v.start*h.BYTES_PER_ELEMENT,h,v.start,v.count)}l.clearUpdateRanges()}l.onUploadCallback()}function s(o){return o.isInterleavedBufferAttribute&&(o=o.data),t.get(o)}function r(o){o.isInterleavedBufferAttribute&&(o=o.data);let l=t.get(o);l&&(i.deleteBuffer(l.buffer),t.delete(o))}function a(o,l){if(o.isInterleavedBufferAttribute&&(o=o.data),o.isGLBufferAttribute){let h=t.get(o);(!h||h.version<o.version)&&t.set(o,{buffer:o.buffer,type:o.type,bytesPerElement:o.elementSize,version:o.version});return}let c=t.get(o);if(c===void 0)t.set(o,e(o,l));else if(c.version<o.version){if(c.size!==o.array.byteLength)throw new Error("THREE.WebGLAttributes: The size of the buffer attribute's array buffer does not match the original size. Resizing buffer attributes is not supported.");n(c.buffer,o,l),c.version=o.version}}return{get:s,remove:r,update:a}}var Ei=class i extends ye{constructor(t=1,e=1,n=1,s=1){super(),this.type="PlaneGeometry",this.parameters={width:t,height:e,widthSegments:n,heightSegments:s};let r=t/2,a=e/2,o=Math.floor(n),l=Math.floor(s),c=o+1,h=l+1,u=t/o,f=e/l,p=[],g=[],v=[],m=[];for(let d=0;d<h;d++){let y=d*f-a;for(let _=0;_<c;_++){let x=_*u-r;g.push(x,-y,0),v.push(0,0,1),m.push(_/o),m.push(1-d/l)}}for(let d=0;d<l;d++)for(let y=0;y<o;y++){let _=y+c*d,x=y+c*(d+1),P=y+1+c*(d+1),E=y+1+c*d;p.push(_,x,E),p.push(x,P,E)}this.setIndex(p),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.width,t.height,t.widthSegments,t.heightSegments)}},id=`#ifdef USE_ALPHAHASH
	if ( diffuseColor.a < getAlphaHashThreshold( vPosition ) ) discard;
#endif`,sd=`#ifdef USE_ALPHAHASH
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
#endif`,rd=`#ifdef USE_ALPHAMAP
	diffuseColor.a *= texture2D( alphaMap, vAlphaMapUv ).g;
#endif`,ad=`#ifdef USE_ALPHAMAP
	uniform sampler2D alphaMap;
#endif`,od=`#ifdef USE_ALPHATEST
	#ifdef ALPHA_TO_COVERAGE
	diffuseColor.a = smoothstep( alphaTest, alphaTest + fwidth( diffuseColor.a ), diffuseColor.a );
	if ( diffuseColor.a == 0.0 ) discard;
	#else
	if ( diffuseColor.a < alphaTest ) discard;
	#endif
#endif`,ld=`#ifdef USE_ALPHATEST
	uniform float alphaTest;
#endif`,cd=`#ifdef USE_AOMAP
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
#endif`,hd=`#ifdef USE_AOMAP
	uniform sampler2D aoMap;
	uniform float aoMapIntensity;
#endif`,ud=`#ifdef USE_BATCHING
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
#endif`,fd=`#ifdef USE_BATCHING
	mat4 batchingMatrix = getBatchingMatrix( getIndirectIndex( gl_DrawID ) );
#endif`,dd=`vec3 transformed = vec3( position );
#ifdef USE_ALPHAHASH
	vPosition = vec3( position );
#endif`,pd=`vec3 objectNormal = vec3( normal );
#ifdef USE_TANGENT
	vec3 objectTangent = vec3( tangent.xyz );
#endif`,md=`float G_BlinnPhong_Implicit( ) {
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
} // validated`,gd=`#ifdef USE_IRIDESCENCE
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
#endif`,vd=`#ifdef USE_BUMPMAP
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
#endif`,xd=`#if NUM_CLIPPING_PLANES > 0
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
#endif`,yd=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
	uniform vec4 clippingPlanes[ NUM_CLIPPING_PLANES ];
#endif`,_d=`#if NUM_CLIPPING_PLANES > 0
	varying vec3 vClipPosition;
#endif`,Md=`#if NUM_CLIPPING_PLANES > 0
	vClipPosition = - mvPosition.xyz;
#endif`,wd=`#if defined( USE_COLOR_ALPHA )
	diffuseColor *= vColor;
#elif defined( USE_COLOR )
	diffuseColor.rgb *= vColor;
#endif`,bd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR )
	varying vec3 vColor;
#endif`,Sd=`#if defined( USE_COLOR_ALPHA )
	varying vec4 vColor;
#elif defined( USE_COLOR ) || defined( USE_INSTANCING_COLOR ) || defined( USE_BATCHING_COLOR )
	varying vec3 vColor;
#endif`,Ed=`#if defined( USE_COLOR_ALPHA )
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
#endif`,Td=`#define PI 3.141592653589793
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
} // validated`,Ad=`#ifdef ENVMAP_TYPE_CUBE_UV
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
#endif`,Rd=`vec3 transformedNormal = objectNormal;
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
#endif`,Cd=`#ifdef USE_DISPLACEMENTMAP
	uniform sampler2D displacementMap;
	uniform float displacementScale;
	uniform float displacementBias;
#endif`,Pd=`#ifdef USE_DISPLACEMENTMAP
	transformed += normalize( objectNormal ) * ( texture2D( displacementMap, vDisplacementMapUv ).x * displacementScale + displacementBias );
#endif`,Id=`#ifdef USE_EMISSIVEMAP
	vec4 emissiveColor = texture2D( emissiveMap, vEmissiveMapUv );
	#ifdef DECODE_VIDEO_TEXTURE_EMISSIVE
		emissiveColor = sRGBTransferEOTF( emissiveColor );
	#endif
	totalEmissiveRadiance *= emissiveColor.rgb;
#endif`,Ld=`#ifdef USE_EMISSIVEMAP
	uniform sampler2D emissiveMap;
#endif`,Dd="gl_FragColor = linearToOutputTexel( gl_FragColor );",Nd=`vec4 LinearTransferOETF( in vec4 value ) {
	return value;
}
vec4 sRGBTransferEOTF( in vec4 value ) {
	return vec4( mix( pow( value.rgb * 0.9478672986 + vec3( 0.0521327014 ), vec3( 2.4 ) ), value.rgb * 0.0773993808, vec3( lessThanEqual( value.rgb, vec3( 0.04045 ) ) ) ), value.a );
}
vec4 sRGBTransferOETF( in vec4 value ) {
	return vec4( mix( pow( value.rgb, vec3( 0.41666 ) ) * 1.055 - vec3( 0.055 ), value.rgb * 12.92, vec3( lessThanEqual( value.rgb, vec3( 0.0031308 ) ) ) ), value.a );
}`,Ud=`#ifdef USE_ENVMAP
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
#endif`,Fd=`#ifdef USE_ENVMAP
	uniform float envMapIntensity;
	uniform float flipEnvMap;
	uniform mat3 envMapRotation;
	#ifdef ENVMAP_TYPE_CUBE
		uniform samplerCube envMap;
	#else
		uniform sampler2D envMap;
	#endif
	
#endif`,zd=`#ifdef USE_ENVMAP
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
#endif`,Od=`#ifdef USE_ENVMAP
	#if defined( USE_BUMPMAP ) || defined( USE_NORMALMAP ) || defined( PHONG ) || defined( LAMBERT )
		#define ENV_WORLDPOS
	#endif
	#ifdef ENV_WORLDPOS
		
		varying vec3 vWorldPosition;
	#else
		varying vec3 vReflect;
		uniform float refractionRatio;
	#endif
#endif`,Bd=`#ifdef USE_ENVMAP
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
#endif`,kd=`#ifdef USE_FOG
	vFogDepth = - mvPosition.z;
#endif`,Hd=`#ifdef USE_FOG
	varying float vFogDepth;
#endif`,Vd=`#ifdef USE_FOG
	#ifdef FOG_EXP2
		float fogFactor = 1.0 - exp( - fogDensity * fogDensity * vFogDepth * vFogDepth );
	#else
		float fogFactor = smoothstep( fogNear, fogFar, vFogDepth );
	#endif
	gl_FragColor.rgb = mix( gl_FragColor.rgb, fogColor, fogFactor );
#endif`,Gd=`#ifdef USE_FOG
	uniform vec3 fogColor;
	varying float vFogDepth;
	#ifdef FOG_EXP2
		uniform float fogDensity;
	#else
		uniform float fogNear;
		uniform float fogFar;
	#endif
#endif`,Wd=`#ifdef USE_GRADIENTMAP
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
}`,Xd=`#ifdef USE_LIGHTMAP
	uniform sampler2D lightMap;
	uniform float lightMapIntensity;
#endif`,qd=`LambertMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularStrength = specularStrength;`,Yd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Lambert`,$d=`uniform bool receiveShadow;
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
#endif`,Zd=`#ifdef USE_ENVMAP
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
#endif`,Kd=`ToonMaterial material;
material.diffuseColor = diffuseColor.rgb;`,Jd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_Toon`,jd=`BlinnPhongMaterial material;
material.diffuseColor = diffuseColor.rgb;
material.specularColor = specular;
material.specularShininess = shininess;
material.specularStrength = specularStrength;`,Qd=`varying vec3 vViewPosition;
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
#define RE_IndirectDiffuse		RE_IndirectDiffuse_BlinnPhong`,tp=`PhysicalMaterial material;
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
#endif`,ep=`struct PhysicalMaterial {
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
}`,np=`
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
#endif`,ip=`#if defined( RE_IndirectDiffuse )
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
#endif`,sp=`#if defined( RE_IndirectDiffuse )
	RE_IndirectDiffuse( irradiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif
#if defined( RE_IndirectSpecular )
	RE_IndirectSpecular( radiance, iblIrradiance, clearcoatRadiance, geometryPosition, geometryNormal, geometryViewDir, geometryClearcoatNormal, material, reflectedLight );
#endif`,rp=`#if defined( USE_LOGDEPTHBUF )
	gl_FragDepth = vIsPerspective == 0.0 ? gl_FragCoord.z : log2( vFragDepth ) * logDepthBufFC * 0.5;
#endif`,ap=`#if defined( USE_LOGDEPTHBUF )
	uniform float logDepthBufFC;
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,op=`#ifdef USE_LOGDEPTHBUF
	varying float vFragDepth;
	varying float vIsPerspective;
#endif`,lp=`#ifdef USE_LOGDEPTHBUF
	vFragDepth = 1.0 + gl_Position.w;
	vIsPerspective = float( isPerspectiveMatrix( projectionMatrix ) );
#endif`,cp=`#ifdef USE_MAP
	vec4 sampledDiffuseColor = texture2D( map, vMapUv );
	#ifdef DECODE_VIDEO_TEXTURE
		sampledDiffuseColor = sRGBTransferEOTF( sampledDiffuseColor );
	#endif
	diffuseColor *= sampledDiffuseColor;
#endif`,hp=`#ifdef USE_MAP
	uniform sampler2D map;
#endif`,up=`#if defined( USE_MAP ) || defined( USE_ALPHAMAP )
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
#endif`,fp=`#if defined( USE_POINTS_UV )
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
#endif`,dp=`float metalnessFactor = metalness;
#ifdef USE_METALNESSMAP
	vec4 texelMetalness = texture2D( metalnessMap, vMetalnessMapUv );
	metalnessFactor *= texelMetalness.b;
#endif`,pp=`#ifdef USE_METALNESSMAP
	uniform sampler2D metalnessMap;
#endif`,mp=`#ifdef USE_INSTANCING_MORPH
	float morphTargetInfluences[ MORPHTARGETS_COUNT ];
	float morphTargetBaseInfluence = texelFetch( morphTexture, ivec2( 0, gl_InstanceID ), 0 ).r;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		morphTargetInfluences[i] =  texelFetch( morphTexture, ivec2( i + 1, gl_InstanceID ), 0 ).r;
	}
#endif`,gp=`#if defined( USE_MORPHCOLORS )
	vColor *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		#if defined( USE_COLOR_ALPHA )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ) * morphTargetInfluences[ i ];
		#elif defined( USE_COLOR )
			if ( morphTargetInfluences[ i ] != 0.0 ) vColor += getMorph( gl_VertexID, i, 2 ).rgb * morphTargetInfluences[ i ];
		#endif
	}
#endif`,vp=`#ifdef USE_MORPHNORMALS
	objectNormal *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) objectNormal += getMorph( gl_VertexID, i, 1 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,xp=`#ifdef USE_MORPHTARGETS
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
#endif`,yp=`#ifdef USE_MORPHTARGETS
	transformed *= morphTargetBaseInfluence;
	for ( int i = 0; i < MORPHTARGETS_COUNT; i ++ ) {
		if ( morphTargetInfluences[ i ] != 0.0 ) transformed += getMorph( gl_VertexID, i, 0 ).xyz * morphTargetInfluences[ i ];
	}
#endif`,_p=`float faceDirection = gl_FrontFacing ? 1.0 : - 1.0;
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
vec3 nonPerturbedNormal = normal;`,Mp=`#ifdef USE_NORMALMAP_OBJECTSPACE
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
#endif`,wp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,bp=`#ifndef FLAT_SHADED
	varying vec3 vNormal;
	#ifdef USE_TANGENT
		varying vec3 vTangent;
		varying vec3 vBitangent;
	#endif
#endif`,Sp=`#ifndef FLAT_SHADED
	vNormal = normalize( transformedNormal );
	#ifdef USE_TANGENT
		vTangent = normalize( transformedTangent );
		vBitangent = normalize( cross( vNormal, vTangent ) * tangent.w );
	#endif
#endif`,Ep=`#ifdef USE_NORMALMAP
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
#endif`,Tp=`#ifdef USE_CLEARCOAT
	vec3 clearcoatNormal = nonPerturbedNormal;
#endif`,Ap=`#ifdef USE_CLEARCOAT_NORMALMAP
	vec3 clearcoatMapN = texture2D( clearcoatNormalMap, vClearcoatNormalMapUv ).xyz * 2.0 - 1.0;
	clearcoatMapN.xy *= clearcoatNormalScale;
	clearcoatNormal = normalize( tbn2 * clearcoatMapN );
#endif`,Rp=`#ifdef USE_CLEARCOATMAP
	uniform sampler2D clearcoatMap;
#endif
#ifdef USE_CLEARCOAT_NORMALMAP
	uniform sampler2D clearcoatNormalMap;
	uniform vec2 clearcoatNormalScale;
#endif
#ifdef USE_CLEARCOAT_ROUGHNESSMAP
	uniform sampler2D clearcoatRoughnessMap;
#endif`,Cp=`#ifdef USE_IRIDESCENCEMAP
	uniform sampler2D iridescenceMap;
#endif
#ifdef USE_IRIDESCENCE_THICKNESSMAP
	uniform sampler2D iridescenceThicknessMap;
#endif`,Pp=`#ifdef OPAQUE
diffuseColor.a = 1.0;
#endif
#ifdef USE_TRANSMISSION
diffuseColor.a *= material.transmissionAlpha;
#endif
gl_FragColor = vec4( outgoingLight, diffuseColor.a );`,Ip=`vec3 packNormalToRGB( const in vec3 normal ) {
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
}`,Lp=`#ifdef PREMULTIPLIED_ALPHA
	gl_FragColor.rgb *= gl_FragColor.a;
#endif`,Dp=`vec4 mvPosition = vec4( transformed, 1.0 );
#ifdef USE_BATCHING
	mvPosition = batchingMatrix * mvPosition;
#endif
#ifdef USE_INSTANCING
	mvPosition = instanceMatrix * mvPosition;
#endif
mvPosition = modelViewMatrix * mvPosition;
gl_Position = projectionMatrix * mvPosition;`,Np=`#ifdef DITHERING
	gl_FragColor.rgb = dithering( gl_FragColor.rgb );
#endif`,Up=`#ifdef DITHERING
	vec3 dithering( vec3 color ) {
		float grid_position = rand( gl_FragCoord.xy );
		vec3 dither_shift_RGB = vec3( 0.25 / 255.0, -0.25 / 255.0, 0.25 / 255.0 );
		dither_shift_RGB = mix( 2.0 * dither_shift_RGB, -2.0 * dither_shift_RGB, grid_position );
		return color + dither_shift_RGB;
	}
#endif`,Fp=`float roughnessFactor = roughness;
#ifdef USE_ROUGHNESSMAP
	vec4 texelRoughness = texture2D( roughnessMap, vRoughnessMapUv );
	roughnessFactor *= texelRoughness.g;
#endif`,zp=`#ifdef USE_ROUGHNESSMAP
	uniform sampler2D roughnessMap;
#endif`,Op=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,Bp=`#if NUM_SPOT_LIGHT_COORDS > 0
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
#endif`,kp=`#if ( defined( USE_SHADOWMAP ) && ( NUM_DIR_LIGHT_SHADOWS > 0 || NUM_POINT_LIGHT_SHADOWS > 0 ) ) || ( NUM_SPOT_LIGHT_COORDS > 0 )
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
#endif`,Hp=`float getShadowMask() {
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
}`,Vp=`#ifdef USE_SKINNING
	mat4 boneMatX = getBoneMatrix( skinIndex.x );
	mat4 boneMatY = getBoneMatrix( skinIndex.y );
	mat4 boneMatZ = getBoneMatrix( skinIndex.z );
	mat4 boneMatW = getBoneMatrix( skinIndex.w );
#endif`,Gp=`#ifdef USE_SKINNING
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
#endif`,Wp=`#ifdef USE_SKINNING
	vec4 skinVertex = bindMatrix * vec4( transformed, 1.0 );
	vec4 skinned = vec4( 0.0 );
	skinned += boneMatX * skinVertex * skinWeight.x;
	skinned += boneMatY * skinVertex * skinWeight.y;
	skinned += boneMatZ * skinVertex * skinWeight.z;
	skinned += boneMatW * skinVertex * skinWeight.w;
	transformed = ( bindMatrixInverse * skinned ).xyz;
#endif`,Xp=`#ifdef USE_SKINNING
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
#endif`,qp=`float specularStrength;
#ifdef USE_SPECULARMAP
	vec4 texelSpecular = texture2D( specularMap, vSpecularMapUv );
	specularStrength = texelSpecular.r;
#else
	specularStrength = 1.0;
#endif`,Yp=`#ifdef USE_SPECULARMAP
	uniform sampler2D specularMap;
#endif`,$p=`#if defined( TONE_MAPPING )
	gl_FragColor.rgb = toneMapping( gl_FragColor.rgb );
#endif`,Zp=`#ifndef saturate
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
vec3 CustomToneMapping( vec3 color ) { return color; }`,Kp=`#ifdef USE_TRANSMISSION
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
#endif`,Jp=`#ifdef USE_TRANSMISSION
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
#endif`,jp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,Qp=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,t0=`#if defined( USE_UV ) || defined( USE_ANISOTROPY )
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
#endif`,e0=`#if defined( USE_ENVMAP ) || defined( DISTANCE ) || defined ( USE_SHADOWMAP ) || defined ( USE_TRANSMISSION ) || NUM_SPOT_LIGHT_COORDS > 0
	vec4 worldPosition = vec4( transformed, 1.0 );
	#ifdef USE_BATCHING
		worldPosition = batchingMatrix * worldPosition;
	#endif
	#ifdef USE_INSTANCING
		worldPosition = instanceMatrix * worldPosition;
	#endif
	worldPosition = modelMatrix * worldPosition;
#endif`,n0=`varying vec2 vUv;
uniform mat3 uvTransform;
void main() {
	vUv = ( uvTransform * vec3( uv, 1 ) ).xy;
	gl_Position = vec4( position.xy, 1.0, 1.0 );
}`,i0=`uniform sampler2D t2D;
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
}`,s0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,r0=`#ifdef ENVMAP_TYPE_CUBE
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
}`,a0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
	gl_Position.z = gl_Position.w;
}`,o0=`uniform samplerCube tCube;
uniform float tFlip;
uniform float opacity;
varying vec3 vWorldDirection;
void main() {
	vec4 texColor = textureCube( tCube, vec3( tFlip * vWorldDirection.x, vWorldDirection.yz ) );
	gl_FragColor = texColor;
	gl_FragColor.a *= opacity;
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,l0=`#include <common>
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
}`,c0=`#if DEPTH_PACKING == 3200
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
}`,h0=`#define DISTANCE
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
}`,u0=`#define DISTANCE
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
}`,f0=`varying vec3 vWorldDirection;
#include <common>
void main() {
	vWorldDirection = transformDirection( position, modelMatrix );
	#include <begin_vertex>
	#include <project_vertex>
}`,d0=`uniform sampler2D tEquirect;
varying vec3 vWorldDirection;
#include <common>
void main() {
	vec3 direction = normalize( vWorldDirection );
	vec2 sampleUV = equirectUv( direction );
	gl_FragColor = texture2D( tEquirect, sampleUV );
	#include <tonemapping_fragment>
	#include <colorspace_fragment>
}`,p0=`uniform float scale;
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
}`,m0=`uniform vec3 diffuse;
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
}`,g0=`#include <common>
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
}`,v0=`uniform vec3 diffuse;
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
}`,x0=`#define LAMBERT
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
}`,y0=`#define LAMBERT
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
}`,_0=`#define MATCAP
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
}`,M0=`#define MATCAP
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
}`,w0=`#define NORMAL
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
}`,b0=`#define NORMAL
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
}`,S0=`#define PHONG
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
}`,E0=`#define PHONG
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
}`,T0=`#define STANDARD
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
}`,A0=`#define STANDARD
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
}`,R0=`#define TOON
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
}`,C0=`#define TOON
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
}`,P0=`uniform float size;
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
}`,I0=`uniform vec3 diffuse;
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
}`,L0=`#include <common>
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
}`,D0=`uniform vec3 color;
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
}`,N0=`uniform float rotation;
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
}`,U0=`uniform vec3 diffuse;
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
}`,Yt={alphahash_fragment:id,alphahash_pars_fragment:sd,alphamap_fragment:rd,alphamap_pars_fragment:ad,alphatest_fragment:od,alphatest_pars_fragment:ld,aomap_fragment:cd,aomap_pars_fragment:hd,batching_pars_vertex:ud,batching_vertex:fd,begin_vertex:dd,beginnormal_vertex:pd,bsdfs:md,iridescence_fragment:gd,bumpmap_pars_fragment:vd,clipping_planes_fragment:xd,clipping_planes_pars_fragment:yd,clipping_planes_pars_vertex:_d,clipping_planes_vertex:Md,color_fragment:wd,color_pars_fragment:bd,color_pars_vertex:Sd,color_vertex:Ed,common:Td,cube_uv_reflection_fragment:Ad,defaultnormal_vertex:Rd,displacementmap_pars_vertex:Cd,displacementmap_vertex:Pd,emissivemap_fragment:Id,emissivemap_pars_fragment:Ld,colorspace_fragment:Dd,colorspace_pars_fragment:Nd,envmap_fragment:Ud,envmap_common_pars_fragment:Fd,envmap_pars_fragment:zd,envmap_pars_vertex:Od,envmap_physical_pars_fragment:Zd,envmap_vertex:Bd,fog_vertex:kd,fog_pars_vertex:Hd,fog_fragment:Vd,fog_pars_fragment:Gd,gradientmap_pars_fragment:Wd,lightmap_pars_fragment:Xd,lights_lambert_fragment:qd,lights_lambert_pars_fragment:Yd,lights_pars_begin:$d,lights_toon_fragment:Kd,lights_toon_pars_fragment:Jd,lights_phong_fragment:jd,lights_phong_pars_fragment:Qd,lights_physical_fragment:tp,lights_physical_pars_fragment:ep,lights_fragment_begin:np,lights_fragment_maps:ip,lights_fragment_end:sp,logdepthbuf_fragment:rp,logdepthbuf_pars_fragment:ap,logdepthbuf_pars_vertex:op,logdepthbuf_vertex:lp,map_fragment:cp,map_pars_fragment:hp,map_particle_fragment:up,map_particle_pars_fragment:fp,metalnessmap_fragment:dp,metalnessmap_pars_fragment:pp,morphinstance_vertex:mp,morphcolor_vertex:gp,morphnormal_vertex:vp,morphtarget_pars_vertex:xp,morphtarget_vertex:yp,normal_fragment_begin:_p,normal_fragment_maps:Mp,normal_pars_fragment:wp,normal_pars_vertex:bp,normal_vertex:Sp,normalmap_pars_fragment:Ep,clearcoat_normal_fragment_begin:Tp,clearcoat_normal_fragment_maps:Ap,clearcoat_pars_fragment:Rp,iridescence_pars_fragment:Cp,opaque_fragment:Pp,packing:Ip,premultiplied_alpha_fragment:Lp,project_vertex:Dp,dithering_fragment:Np,dithering_pars_fragment:Up,roughnessmap_fragment:Fp,roughnessmap_pars_fragment:zp,shadowmap_pars_fragment:Op,shadowmap_pars_vertex:Bp,shadowmap_vertex:kp,shadowmask_pars_fragment:Hp,skinbase_vertex:Vp,skinning_pars_vertex:Gp,skinning_vertex:Wp,skinnormal_vertex:Xp,specularmap_fragment:qp,specularmap_pars_fragment:Yp,tonemapping_fragment:$p,tonemapping_pars_fragment:Zp,transmission_fragment:Kp,transmission_pars_fragment:Jp,uv_pars_fragment:jp,uv_pars_vertex:Qp,uv_vertex:t0,worldpos_vertex:e0,background_vert:n0,background_frag:i0,backgroundCube_vert:s0,backgroundCube_frag:r0,cube_vert:a0,cube_frag:o0,depth_vert:l0,depth_frag:c0,distanceRGBA_vert:h0,distanceRGBA_frag:u0,equirect_vert:f0,equirect_frag:d0,linedashed_vert:p0,linedashed_frag:m0,meshbasic_vert:g0,meshbasic_frag:v0,meshlambert_vert:x0,meshlambert_frag:y0,meshmatcap_vert:_0,meshmatcap_frag:M0,meshnormal_vert:w0,meshnormal_frag:b0,meshphong_vert:S0,meshphong_frag:E0,meshphysical_vert:T0,meshphysical_frag:A0,meshtoon_vert:R0,meshtoon_frag:C0,points_vert:P0,points_frag:I0,shadow_vert:L0,shadow_frag:D0,sprite_vert:N0,sprite_frag:U0},ht={common:{diffuse:{value:new Bt(16777215)},opacity:{value:1},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}},specularmap:{specularMap:{value:null},specularMapTransform:{value:new Xt}},envmap:{envMap:{value:null},envMapRotation:{value:new Xt},flipEnvMap:{value:-1},reflectivity:{value:1},ior:{value:1.5},refractionRatio:{value:.98}},aomap:{aoMap:{value:null},aoMapIntensity:{value:1},aoMapTransform:{value:new Xt}},lightmap:{lightMap:{value:null},lightMapIntensity:{value:1},lightMapTransform:{value:new Xt}},bumpmap:{bumpMap:{value:null},bumpMapTransform:{value:new Xt},bumpScale:{value:1}},normalmap:{normalMap:{value:null},normalMapTransform:{value:new Xt},normalScale:{value:new jt(1,1)}},displacementmap:{displacementMap:{value:null},displacementMapTransform:{value:new Xt},displacementScale:{value:1},displacementBias:{value:0}},emissivemap:{emissiveMap:{value:null},emissiveMapTransform:{value:new Xt}},metalnessmap:{metalnessMap:{value:null},metalnessMapTransform:{value:new Xt}},roughnessmap:{roughnessMap:{value:null},roughnessMapTransform:{value:new Xt}},gradientmap:{gradientMap:{value:null}},fog:{fogDensity:{value:25e-5},fogNear:{value:1},fogFar:{value:2e3},fogColor:{value:new Bt(16777215)}},lights:{ambientLightColor:{value:[]},lightProbe:{value:[]},directionalLights:{value:[],properties:{direction:{},color:{}}},directionalLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},directionalShadowMap:{value:[]},directionalShadowMatrix:{value:[]},spotLights:{value:[],properties:{color:{},position:{},direction:{},distance:{},coneCos:{},penumbraCos:{},decay:{}}},spotLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{}}},spotLightMap:{value:[]},spotShadowMap:{value:[]},spotLightMatrix:{value:[]},pointLights:{value:[],properties:{color:{},position:{},decay:{},distance:{}}},pointLightShadows:{value:[],properties:{shadowIntensity:1,shadowBias:{},shadowNormalBias:{},shadowRadius:{},shadowMapSize:{},shadowCameraNear:{},shadowCameraFar:{}}},pointShadowMap:{value:[]},pointShadowMatrix:{value:[]},hemisphereLights:{value:[],properties:{direction:{},skyColor:{},groundColor:{}}},rectAreaLights:{value:[],properties:{color:{},position:{},width:{},height:{}}},ltc_1:{value:null},ltc_2:{value:null}},points:{diffuse:{value:new Bt(16777215)},opacity:{value:1},size:{value:1},scale:{value:1},map:{value:null},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0},uvTransform:{value:new Xt}},sprite:{diffuse:{value:new Bt(16777215)},opacity:{value:1},center:{value:new jt(.5,.5)},rotation:{value:0},map:{value:null},mapTransform:{value:new Xt},alphaMap:{value:null},alphaMapTransform:{value:new Xt},alphaTest:{value:0}}},dn={basic:{uniforms:Ue([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.fog]),vertexShader:Yt.meshbasic_vert,fragmentShader:Yt.meshbasic_frag},lambert:{uniforms:Ue([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Yt.meshlambert_vert,fragmentShader:Yt.meshlambert_frag},phong:{uniforms:Ue([ht.common,ht.specularmap,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)},specular:{value:new Bt(1118481)},shininess:{value:30}}]),vertexShader:Yt.meshphong_vert,fragmentShader:Yt.meshphong_frag},standard:{uniforms:Ue([ht.common,ht.envmap,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.roughnessmap,ht.metalnessmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)},roughness:{value:1},metalness:{value:0},envMapIntensity:{value:1}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag},toon:{uniforms:Ue([ht.common,ht.aomap,ht.lightmap,ht.emissivemap,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.gradientmap,ht.fog,ht.lights,{emissive:{value:new Bt(0)}}]),vertexShader:Yt.meshtoon_vert,fragmentShader:Yt.meshtoon_frag},matcap:{uniforms:Ue([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,ht.fog,{matcap:{value:null}}]),vertexShader:Yt.meshmatcap_vert,fragmentShader:Yt.meshmatcap_frag},points:{uniforms:Ue([ht.points,ht.fog]),vertexShader:Yt.points_vert,fragmentShader:Yt.points_frag},dashed:{uniforms:Ue([ht.common,ht.fog,{scale:{value:1},dashSize:{value:1},totalSize:{value:2}}]),vertexShader:Yt.linedashed_vert,fragmentShader:Yt.linedashed_frag},depth:{uniforms:Ue([ht.common,ht.displacementmap]),vertexShader:Yt.depth_vert,fragmentShader:Yt.depth_frag},normal:{uniforms:Ue([ht.common,ht.bumpmap,ht.normalmap,ht.displacementmap,{opacity:{value:1}}]),vertexShader:Yt.meshnormal_vert,fragmentShader:Yt.meshnormal_frag},sprite:{uniforms:Ue([ht.sprite,ht.fog]),vertexShader:Yt.sprite_vert,fragmentShader:Yt.sprite_frag},background:{uniforms:{uvTransform:{value:new Xt},t2D:{value:null},backgroundIntensity:{value:1}},vertexShader:Yt.background_vert,fragmentShader:Yt.background_frag},backgroundCube:{uniforms:{envMap:{value:null},flipEnvMap:{value:-1},backgroundBlurriness:{value:0},backgroundIntensity:{value:1},backgroundRotation:{value:new Xt}},vertexShader:Yt.backgroundCube_vert,fragmentShader:Yt.backgroundCube_frag},cube:{uniforms:{tCube:{value:null},tFlip:{value:-1},opacity:{value:1}},vertexShader:Yt.cube_vert,fragmentShader:Yt.cube_frag},equirect:{uniforms:{tEquirect:{value:null}},vertexShader:Yt.equirect_vert,fragmentShader:Yt.equirect_frag},distanceRGBA:{uniforms:Ue([ht.common,ht.displacementmap,{referencePosition:{value:new D},nearDistance:{value:1},farDistance:{value:1e3}}]),vertexShader:Yt.distanceRGBA_vert,fragmentShader:Yt.distanceRGBA_frag},shadow:{uniforms:Ue([ht.lights,ht.fog,{color:{value:new Bt(0)},opacity:{value:1}}]),vertexShader:Yt.shadow_vert,fragmentShader:Yt.shadow_frag}};dn.physical={uniforms:Ue([dn.standard.uniforms,{clearcoat:{value:0},clearcoatMap:{value:null},clearcoatMapTransform:{value:new Xt},clearcoatNormalMap:{value:null},clearcoatNormalMapTransform:{value:new Xt},clearcoatNormalScale:{value:new jt(1,1)},clearcoatRoughness:{value:0},clearcoatRoughnessMap:{value:null},clearcoatRoughnessMapTransform:{value:new Xt},dispersion:{value:0},iridescence:{value:0},iridescenceMap:{value:null},iridescenceMapTransform:{value:new Xt},iridescenceIOR:{value:1.3},iridescenceThicknessMinimum:{value:100},iridescenceThicknessMaximum:{value:400},iridescenceThicknessMap:{value:null},iridescenceThicknessMapTransform:{value:new Xt},sheen:{value:0},sheenColor:{value:new Bt(0)},sheenColorMap:{value:null},sheenColorMapTransform:{value:new Xt},sheenRoughness:{value:1},sheenRoughnessMap:{value:null},sheenRoughnessMapTransform:{value:new Xt},transmission:{value:0},transmissionMap:{value:null},transmissionMapTransform:{value:new Xt},transmissionSamplerSize:{value:new jt},transmissionSamplerMap:{value:null},thickness:{value:0},thicknessMap:{value:null},thicknessMapTransform:{value:new Xt},attenuationDistance:{value:0},attenuationColor:{value:new Bt(0)},specularColor:{value:new Bt(1,1,1)},specularColorMap:{value:null},specularColorMapTransform:{value:new Xt},specularIntensity:{value:1},specularIntensityMap:{value:null},specularIntensityMapTransform:{value:new Xt},anisotropyVector:{value:new jt},anisotropyMap:{value:null},anisotropyMapTransform:{value:new Xt}}]),vertexShader:Yt.meshphysical_vert,fragmentShader:Yt.meshphysical_frag};var xr={r:0,b:0,g:0},gi=new Ln,F0=new ne;function z0(i,t,e,n,s,r,a){let o=new Bt(0),l=r===!0?0:1,c,h,u=null,f=0,p=null;function g(y){let _=y.isScene===!0?y.background:null;return _&&_.isTexture&&(_=(y.backgroundBlurriness>0?e:t).get(_)),_}function v(y){let _=!1,x=g(y);x===null?d(o,l):x&&x.isColor&&(d(x,1),_=!0);let P=i.xr.getEnvironmentBlendMode();P==="additive"?n.buffers.color.setClear(0,0,0,1,a):P==="alpha-blend"&&n.buffers.color.setClear(0,0,0,0,a),(i.autoClear||_)&&(n.buffers.depth.setTest(!0),n.buffers.depth.setMask(!0),n.buffers.color.setMask(!0),i.clear(i.autoClearColor,i.autoClearDepth,i.autoClearStencil))}function m(y,_){let x=g(_);x&&(x.isCubeTexture||x.mapping===Gr)?(h===void 0&&(h=new Jt(new Ds(1,1,1),new Qt({name:"BackgroundCubeMaterial",uniforms:rs(dn.backgroundCube.uniforms),vertexShader:dn.backgroundCube.vertexShader,fragmentShader:dn.backgroundCube.fragmentShader,side:Ne,depthTest:!1,depthWrite:!1,fog:!1})),h.geometry.deleteAttribute("normal"),h.geometry.deleteAttribute("uv"),h.onBeforeRender=function(P,E,A){this.matrixWorld.copyPosition(A.matrixWorld)},Object.defineProperty(h.material,"envMap",{get:function(){return this.uniforms.envMap.value}}),s.update(h)),gi.copy(_.backgroundRotation),gi.x*=-1,gi.y*=-1,gi.z*=-1,x.isCubeTexture&&x.isRenderTargetTexture===!1&&(gi.y*=-1,gi.z*=-1),h.material.uniforms.envMap.value=x,h.material.uniforms.flipEnvMap.value=x.isCubeTexture&&x.isRenderTargetTexture===!1?-1:1,h.material.uniforms.backgroundBlurriness.value=_.backgroundBlurriness,h.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,h.material.uniforms.backgroundRotation.value.setFromMatrix4(F0.makeRotationFromEuler(gi)),h.material.toneMapped=ee.getTransfer(x.colorSpace)!==le,(u!==x||f!==x.version||p!==i.toneMapping)&&(h.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),h.layers.enableAll(),y.unshift(h,h.geometry,h.material,0,0,null)):x&&x.isTexture&&(c===void 0&&(c=new Jt(new Ei(2,2),new Qt({name:"BackgroundMaterial",uniforms:rs(dn.background.uniforms),vertexShader:dn.background.vertexShader,fragmentShader:dn.background.fragmentShader,side:jn,depthTest:!1,depthWrite:!1,fog:!1})),c.geometry.deleteAttribute("normal"),Object.defineProperty(c.material,"map",{get:function(){return this.uniforms.t2D.value}}),s.update(c)),c.material.uniforms.t2D.value=x,c.material.uniforms.backgroundIntensity.value=_.backgroundIntensity,c.material.toneMapped=ee.getTransfer(x.colorSpace)!==le,x.matrixAutoUpdate===!0&&x.updateMatrix(),c.material.uniforms.uvTransform.value.copy(x.matrix),(u!==x||f!==x.version||p!==i.toneMapping)&&(c.material.needsUpdate=!0,u=x,f=x.version,p=i.toneMapping),c.layers.enableAll(),y.unshift(c,c.geometry,c.material,0,0,null))}function d(y,_){y.getRGB(xr,Th(i)),n.buffers.color.setClear(xr.r,xr.g,xr.b,_,a)}return{getClearColor:function(){return o},setClearColor:function(y,_=1){o.set(y),l=_,d(o,l)},getClearAlpha:function(){return l},setClearAlpha:function(y){l=y,d(o,l)},render:v,addToRenderList:m}}function O0(i,t){let e=i.getParameter(i.MAX_VERTEX_ATTRIBS),n={},s=f(null),r=s,a=!1;function o(w,R,L,O,B){let G=!1,V=u(O,L,R);r!==V&&(r=V,c(r.object)),G=p(w,O,L,B),G&&g(w,O,L,B),B!==null&&t.update(B,i.ELEMENT_ARRAY_BUFFER),(G||a)&&(a=!1,x(w,R,L,O),B!==null&&i.bindBuffer(i.ELEMENT_ARRAY_BUFFER,t.get(B).buffer))}function l(){return i.createVertexArray()}function c(w){return i.bindVertexArray(w)}function h(w){return i.deleteVertexArray(w)}function u(w,R,L){let O=L.wireframe===!0,B=n[w.id];B===void 0&&(B={},n[w.id]=B);let G=B[R.id];G===void 0&&(G={},B[R.id]=G);let V=G[O];return V===void 0&&(V=f(l()),G[O]=V),V}function f(w){let R=[],L=[],O=[];for(let B=0;B<e;B++)R[B]=0,L[B]=0,O[B]=0;return{geometry:null,program:null,wireframe:!1,newAttributes:R,enabledAttributes:L,attributeDivisors:O,object:w,attributes:{},index:null}}function p(w,R,L,O){let B=r.attributes,G=R.attributes,V=0,nt=L.getAttributes();for(let X in nt)if(nt[X].location>=0){let ot=B[X],At=G[X];if(At===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(At=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(At=w.instanceColor)),ot===void 0||ot.attribute!==At||At&&ot.data!==At.data)return!0;V++}return r.attributesNum!==V||r.index!==O}function g(w,R,L,O){let B={},G=R.attributes,V=0,nt=L.getAttributes();for(let X in nt)if(nt[X].location>=0){let ot=G[X];ot===void 0&&(X==="instanceMatrix"&&w.instanceMatrix&&(ot=w.instanceMatrix),X==="instanceColor"&&w.instanceColor&&(ot=w.instanceColor));let At={};At.attribute=ot,ot&&ot.data&&(At.data=ot.data),B[X]=At,V++}r.attributes=B,r.attributesNum=V,r.index=O}function v(){let w=r.newAttributes;for(let R=0,L=w.length;R<L;R++)w[R]=0}function m(w){d(w,0)}function d(w,R){let L=r.newAttributes,O=r.enabledAttributes,B=r.attributeDivisors;L[w]=1,O[w]===0&&(i.enableVertexAttribArray(w),O[w]=1),B[w]!==R&&(i.vertexAttribDivisor(w,R),B[w]=R)}function y(){let w=r.newAttributes,R=r.enabledAttributes;for(let L=0,O=R.length;L<O;L++)R[L]!==w[L]&&(i.disableVertexAttribArray(L),R[L]=0)}function _(w,R,L,O,B,G,V){V===!0?i.vertexAttribIPointer(w,R,L,B,G):i.vertexAttribPointer(w,R,L,O,B,G)}function x(w,R,L,O){v();let B=O.attributes,G=L.getAttributes(),V=R.defaultAttributeValues;for(let nt in G){let X=G[nt];if(X.location>=0){let rt=B[nt];if(rt===void 0&&(nt==="instanceMatrix"&&w.instanceMatrix&&(rt=w.instanceMatrix),nt==="instanceColor"&&w.instanceColor&&(rt=w.instanceColor)),rt!==void 0){let ot=rt.normalized,At=rt.itemSize,Nt=t.get(rt);if(Nt===void 0)continue;let Lt=Nt.buffer,W=Nt.type,Q=Nt.bytesPerElement,ut=W===i.INT||W===i.UNSIGNED_INT||rt.gpuType===yl;if(rt.isInterleavedBufferAttribute){let $=rt.data,yt=$.stride,Mt=rt.offset;if($.isInstancedInterleavedBuffer){for(let zt=0;zt<X.locationSize;zt++)d(X.location+zt,$.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=$.meshPerAttribute*$.count)}else for(let zt=0;zt<X.locationSize;zt++)m(X.location+zt);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let zt=0;zt<X.locationSize;zt++)_(X.location+zt,At/X.locationSize,W,ot,yt*Q,(Mt+At/X.locationSize*zt)*Q,ut)}else{if(rt.isInstancedBufferAttribute){for(let $=0;$<X.locationSize;$++)d(X.location+$,rt.meshPerAttribute);w.isInstancedMesh!==!0&&O._maxInstanceCount===void 0&&(O._maxInstanceCount=rt.meshPerAttribute*rt.count)}else for(let $=0;$<X.locationSize;$++)m(X.location+$);i.bindBuffer(i.ARRAY_BUFFER,Lt);for(let $=0;$<X.locationSize;$++)_(X.location+$,At/X.locationSize,W,ot,At*Q,At/X.locationSize*$*Q,ut)}}else if(V!==void 0){let ot=V[nt];if(ot!==void 0)switch(ot.length){case 2:i.vertexAttrib2fv(X.location,ot);break;case 3:i.vertexAttrib3fv(X.location,ot);break;case 4:i.vertexAttrib4fv(X.location,ot);break;default:i.vertexAttrib1fv(X.location,ot)}}}}y()}function P(){C();for(let w in n){let R=n[w];for(let L in R){let O=R[L];for(let B in O)h(O[B].object),delete O[B];delete R[L]}delete n[w]}}function E(w){if(n[w.id]===void 0)return;let R=n[w.id];for(let L in R){let O=R[L];for(let B in O)h(O[B].object),delete O[B];delete R[L]}delete n[w.id]}function A(w){for(let R in n){let L=n[R];if(L[w.id]===void 0)continue;let O=L[w.id];for(let B in O)h(O[B].object),delete O[B];delete L[w.id]}}function C(){b(),a=!0,r!==s&&(r=s,c(r.object))}function b(){s.geometry=null,s.program=null,s.wireframe=!1}return{setup:o,reset:C,resetDefaultState:b,dispose:P,releaseStatesOfGeometry:E,releaseStatesOfProgram:A,initAttributes:v,enableAttribute:m,disableUnusedAttributes:y}}function B0(i,t,e){let n;function s(c){n=c}function r(c,h){i.drawArrays(n,c,h),e.update(h,n,1)}function a(c,h,u){u!==0&&(i.drawArraysInstanced(n,c,h,u),e.update(h,n,u))}function o(c,h,u){if(u===0)return;t.get("WEBGL_multi_draw").multiDrawArraysWEBGL(n,c,0,h,0,u);let p=0;for(let g=0;g<u;g++)p+=h[g];e.update(p,n,1)}function l(c,h,u,f){if(u===0)return;let p=t.get("WEBGL_multi_draw");if(p===null)for(let g=0;g<c.length;g++)a(c[g],h[g],f[g]);else{p.multiDrawArraysInstancedWEBGL(n,c,0,h,0,f,0,u);let g=0;for(let v=0;v<u;v++)g+=h[v]*f[v];e.update(g,n,1)}}this.setMode=s,this.render=r,this.renderInstances=a,this.renderMultiDraw=o,this.renderMultiDrawInstances=l}function k0(i,t,e,n){let s;function r(){if(s!==void 0)return s;if(t.has("EXT_texture_filter_anisotropic")===!0){let A=t.get("EXT_texture_filter_anisotropic");s=i.getParameter(A.MAX_TEXTURE_MAX_ANISOTROPY_EXT)}else s=0;return s}function a(A){return!(A!==ln&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_FORMAT))}function o(A){let C=A===Ri&&(t.has("EXT_color_buffer_half_float")||t.has("EXT_color_buffer_float"));return!(A!==In&&n.convert(A)!==i.getParameter(i.IMPLEMENTATION_COLOR_READ_TYPE)&&A!==Rn&&!C)}function l(A){if(A==="highp"){if(i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.HIGH_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.HIGH_FLOAT).precision>0)return"highp";A="mediump"}return A==="mediump"&&i.getShaderPrecisionFormat(i.VERTEX_SHADER,i.MEDIUM_FLOAT).precision>0&&i.getShaderPrecisionFormat(i.FRAGMENT_SHADER,i.MEDIUM_FLOAT).precision>0?"mediump":"lowp"}let c=e.precision!==void 0?e.precision:"highp",h=l(c);h!==c&&(console.warn("THREE.WebGLRenderer:",c,"not supported, using",h,"instead."),c=h);let u=e.logarithmicDepthBuffer===!0,f=e.reverseDepthBuffer===!0&&t.has("EXT_clip_control"),p=i.getParameter(i.MAX_TEXTURE_IMAGE_UNITS),g=i.getParameter(i.MAX_VERTEX_TEXTURE_IMAGE_UNITS),v=i.getParameter(i.MAX_TEXTURE_SIZE),m=i.getParameter(i.MAX_CUBE_MAP_TEXTURE_SIZE),d=i.getParameter(i.MAX_VERTEX_ATTRIBS),y=i.getParameter(i.MAX_VERTEX_UNIFORM_VECTORS),_=i.getParameter(i.MAX_VARYING_VECTORS),x=i.getParameter(i.MAX_FRAGMENT_UNIFORM_VECTORS),P=g>0,E=i.getParameter(i.MAX_SAMPLES);return{isWebGL2:!0,getMaxAnisotropy:r,getMaxPrecision:l,textureFormatReadable:a,textureTypeReadable:o,precision:c,logarithmicDepthBuffer:u,reverseDepthBuffer:f,maxTextures:p,maxVertexTextures:g,maxTextureSize:v,maxCubemapSize:m,maxAttributes:d,maxVertexUniforms:y,maxVaryings:_,maxFragmentUniforms:x,vertexTextures:P,maxSamples:E}}function H0(i){let t=this,e=null,n=0,s=!1,r=!1,a=new An,o=new Xt,l={value:null,needsUpdate:!1};this.uniform=l,this.numPlanes=0,this.numIntersection=0,this.init=function(u,f){let p=u.length!==0||f||n!==0||s;return s=f,n=u.length,p},this.beginShadows=function(){r=!0,h(null)},this.endShadows=function(){r=!1},this.setGlobalState=function(u,f){e=h(u,f,0)},this.setState=function(u,f,p){let g=u.clippingPlanes,v=u.clipIntersection,m=u.clipShadows,d=i.get(u);if(!s||g===null||g.length===0||r&&!m)r?h(null):c();else{let y=r?0:n,_=y*4,x=d.clippingState||null;l.value=x,x=h(g,f,_,p);for(let P=0;P!==_;++P)x[P]=e[P];d.clippingState=x,this.numIntersection=v?this.numPlanes:0,this.numPlanes+=y}};function c(){l.value!==e&&(l.value=e,l.needsUpdate=n>0),t.numPlanes=n,t.numIntersection=0}function h(u,f,p,g){let v=u!==null?u.length:0,m=null;if(v!==0){if(m=l.value,g!==!0||m===null){let d=p+v*4,y=f.matrixWorldInverse;o.getNormalMatrix(y),(m===null||m.length<d)&&(m=new Float32Array(d));for(let _=0,x=p;_!==v;++_,x+=4)a.copy(u[_]).applyMatrix4(y,o),a.normal.toArray(m,x),m[x+3]=a.constant}l.value=m,l.needsUpdate=!0}return t.numPlanes=v,t.numIntersection=0,m}}function V0(i){let t=new WeakMap;function e(a,o){return o===uo?a.mapping=ts:o===fo&&(a.mapping=es),a}function n(a){if(a&&a.isTexture){let o=a.mapping;if(o===uo||o===fo)if(t.has(a)){let l=t.get(a).texture;return e(l,a.mapping)}else{let l=a.image;if(l&&l.height>0){let c=new Zo(l.height);return c.fromEquirectangularTexture(i,a),t.set(a,c),a.addEventListener("dispose",s),e(c.texture,a.mapping)}else return null}}return a}function s(a){let o=a.target;o.removeEventListener("dispose",s);let l=t.get(o);l!==void 0&&(t.delete(o),l.dispose())}function r(){t=new WeakMap}return{get:n,dispose:r}}var os=class extends as{constructor(t=-1,e=1,n=1,s=-1,r=.1,a=2e3){super(),this.isOrthographicCamera=!0,this.type="OrthographicCamera",this.zoom=1,this.view=null,this.left=t,this.right=e,this.top=n,this.bottom=s,this.near=r,this.far=a,this.updateProjectionMatrix()}copy(t,e){return super.copy(t,e),this.left=t.left,this.right=t.right,this.top=t.top,this.bottom=t.bottom,this.near=t.near,this.far=t.far,this.zoom=t.zoom,this.view=t.view===null?null:Object.assign({},t.view),this}setViewOffset(t,e,n,s,r,a){this.view===null&&(this.view={enabled:!0,fullWidth:1,fullHeight:1,offsetX:0,offsetY:0,width:1,height:1}),this.view.enabled=!0,this.view.fullWidth=t,this.view.fullHeight=e,this.view.offsetX=n,this.view.offsetY=s,this.view.width=r,this.view.height=a,this.updateProjectionMatrix()}clearViewOffset(){this.view!==null&&(this.view.enabled=!1),this.updateProjectionMatrix()}updateProjectionMatrix(){let t=(this.right-this.left)/(2*this.zoom),e=(this.top-this.bottom)/(2*this.zoom),n=(this.right+this.left)/2,s=(this.top+this.bottom)/2,r=n-t,a=n+t,o=s+e,l=s-e;if(this.view!==null&&this.view.enabled){let c=(this.right-this.left)/this.view.fullWidth/this.zoom,h=(this.top-this.bottom)/this.view.fullHeight/this.zoom;r+=c*this.view.offsetX,a=r+c*this.view.width,o-=h*this.view.offsetY,l=o-h*this.view.height}this.projectionMatrix.makeOrthographic(r,a,o,l,this.near,this.far,this.coordinateSystem),this.projectionMatrixInverse.copy(this.projectionMatrix).invert()}toJSON(t){let e=super.toJSON(t);return e.object.zoom=this.zoom,e.object.left=this.left,e.object.right=this.right,e.object.top=this.top,e.object.bottom=this.bottom,e.object.near=this.near,e.object.far=this.far,this.view!==null&&(e.object.view=Object.assign({},this.view)),e}},$i=4,kc=[.125,.215,.35,.446,.526,.582],Mi=20,Ka=new os,Hc=new Bt,Ja=null,ja=0,Qa=0,to=!1,xi=(1+Math.sqrt(5))/2,Yi=1/xi,Vc=[new D(-xi,Yi,0),new D(xi,Yi,0),new D(-Yi,0,xi),new D(Yi,0,xi),new D(0,xi,-Yi),new D(0,xi,Yi),new D(-1,1,-1),new D(1,1,-1),new D(-1,1,1),new D(1,1,1)],Or=class{constructor(t){this._renderer=t,this._pingPongRenderTarget=null,this._lodMax=0,this._cubeSize=0,this._lodPlanes=[],this._sizeLods=[],this._sigmas=[],this._blurMaterial=null,this._cubemapMaterial=null,this._equirectMaterial=null,this._compileMaterial(this._blurMaterial)}fromScene(t,e=0,n=.1,s=100){Ja=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1,this._setSize(256);let r=this._allocateTargets();return r.depthBuffer=!0,this._sceneToCubeUV(t,n,s,r),e>0&&this._blur(r,0,0,e),this._applyPMREM(r),this._cleanup(r),r}fromEquirectangular(t,e=null){return this._fromTexture(t,e)}fromCubemap(t,e=null){return this._fromTexture(t,e)}compileCubemapShader(){this._cubemapMaterial===null&&(this._cubemapMaterial=Xc(),this._compileMaterial(this._cubemapMaterial))}compileEquirectangularShader(){this._equirectMaterial===null&&(this._equirectMaterial=Wc(),this._compileMaterial(this._equirectMaterial))}dispose(){this._dispose(),this._cubemapMaterial!==null&&this._cubemapMaterial.dispose(),this._equirectMaterial!==null&&this._equirectMaterial.dispose()}_setSize(t){this._lodMax=Math.floor(Math.log2(t)),this._cubeSize=Math.pow(2,this._lodMax)}_dispose(){this._blurMaterial!==null&&this._blurMaterial.dispose(),this._pingPongRenderTarget!==null&&this._pingPongRenderTarget.dispose();for(let t=0;t<this._lodPlanes.length;t++)this._lodPlanes[t].dispose()}_cleanup(t){this._renderer.setRenderTarget(Ja,ja,Qa),this._renderer.xr.enabled=to,t.scissorTest=!1,yr(t,0,0,t.width,t.height)}_fromTexture(t,e){t.mapping===ts||t.mapping===es?this._setSize(t.image.length===0?16:t.image[0].width||t.image[0].image.width):this._setSize(t.image.width/4),Ja=this._renderer.getRenderTarget(),ja=this._renderer.getActiveCubeFace(),Qa=this._renderer.getActiveMipmapLevel(),to=this._renderer.xr.enabled,this._renderer.xr.enabled=!1;let n=e||this._allocateTargets();return this._textureToCubeUV(t,n),this._applyPMREM(n),this._cleanup(n),n}_allocateTargets(){let t=3*Math.max(this._cubeSize,112),e=4*this._cubeSize,n={magFilter:De,minFilter:De,generateMipmaps:!1,type:Ri,format:ln,colorSpace:ni,depthBuffer:!1},s=Gc(t,e,n);if(this._pingPongRenderTarget===null||this._pingPongRenderTarget.width!==t||this._pingPongRenderTarget.height!==e){this._pingPongRenderTarget!==null&&this._dispose(),this._pingPongRenderTarget=Gc(t,e,n);let{_lodMax:r}=this;({sizeLods:this._sizeLods,lodPlanes:this._lodPlanes,sigmas:this._sigmas}=G0(r)),this._blurMaterial=W0(r,t,e)}return s}_compileMaterial(t){let e=new Jt(this._lodPlanes[0],t);this._renderer.compile(e,Ka)}_sceneToCubeUV(t,e,n,s){let o=new Ce(90,1,e,n),l=[1,-1,1,1,1,1],c=[1,1,1,-1,-1,-1],h=this._renderer,u=h.autoClear,f=h.toneMapping;h.getClearColor(Hc),h.toneMapping=Jn,h.autoClear=!1;let p=new Dr({name:"PMREM.Background",side:Ne,depthWrite:!1,depthTest:!1}),g=new Jt(new Ds,p),v=!1,m=t.background;m?m.isColor&&(p.color.copy(m),t.background=null,v=!0):(p.color.copy(Hc),v=!0);for(let d=0;d<6;d++){let y=d%3;y===0?(o.up.set(0,l[d],0),o.lookAt(c[d],0,0)):y===1?(o.up.set(0,0,l[d]),o.lookAt(0,c[d],0)):(o.up.set(0,l[d],0),o.lookAt(0,0,c[d]));let _=this._cubeSize;yr(s,y*_,d>2?_:0,_,_),h.setRenderTarget(s),v&&h.render(g,o),h.render(t,o)}g.geometry.dispose(),g.material.dispose(),h.toneMapping=f,h.autoClear=u,t.background=m}_textureToCubeUV(t,e){let n=this._renderer,s=t.mapping===ts||t.mapping===es;s?(this._cubemapMaterial===null&&(this._cubemapMaterial=Xc()),this._cubemapMaterial.uniforms.flipEnvMap.value=t.isRenderTargetTexture===!1?-1:1):this._equirectMaterial===null&&(this._equirectMaterial=Wc());let r=s?this._cubemapMaterial:this._equirectMaterial,a=new Jt(this._lodPlanes[0],r),o=r.uniforms;o.envMap.value=t;let l=this._cubeSize;yr(e,0,0,3*l,2*l),n.setRenderTarget(e),n.render(a,Ka)}_applyPMREM(t){let e=this._renderer,n=e.autoClear;e.autoClear=!1;let s=this._lodPlanes.length;for(let r=1;r<s;r++){let a=Math.sqrt(this._sigmas[r]*this._sigmas[r]-this._sigmas[r-1]*this._sigmas[r-1]),o=Vc[(s-r-1)%Vc.length];this._blur(t,r-1,r,a,o)}e.autoClear=n}_blur(t,e,n,s,r){let a=this._pingPongRenderTarget;this._halfBlur(t,a,e,n,s,"latitudinal",r),this._halfBlur(a,t,n,n,s,"longitudinal",r)}_halfBlur(t,e,n,s,r,a,o){let l=this._renderer,c=this._blurMaterial;a!=="latitudinal"&&a!=="longitudinal"&&console.error("blur direction must be either latitudinal or longitudinal!");let h=3,u=new Jt(this._lodPlanes[s],c),f=c.uniforms,p=this._sizeLods[n]-1,g=isFinite(r)?Math.PI/(2*p):2*Math.PI/(2*Mi-1),v=r/g,m=isFinite(r)?1+Math.floor(h*v):Mi;m>Mi&&console.warn(`sigmaRadians, ${r}, is too large and will clip, as it requested ${m} samples when the maximum is set to ${Mi}`);let d=[],y=0;for(let A=0;A<Mi;++A){let C=A/v,b=Math.exp(-C*C/2);d.push(b),A===0?y+=b:A<m&&(y+=2*b)}for(let A=0;A<d.length;A++)d[A]=d[A]/y;f.envMap.value=t.texture,f.samples.value=m,f.weights.value=d,f.latitudinal.value=a==="latitudinal",o&&(f.poleAxis.value=o);let{_lodMax:_}=this;f.dTheta.value=g,f.mipInt.value=_-n;let x=this._sizeLods[s],P=3*x*(s>_-$i?s-_+$i:0),E=4*(this._cubeSize-x);yr(e,P,E,3*x,2*x),l.setRenderTarget(e),l.render(u,Ka)}};function G0(i){let t=[],e=[],n=[],s=i,r=i-$i+1+kc.length;for(let a=0;a<r;a++){let o=Math.pow(2,s);e.push(o);let l=1/o;a>i-$i?l=kc[a-i+$i-1]:a===0&&(l=0),n.push(l);let c=1/(o-2),h=-c,u=1+c,f=[h,h,u,h,u,u,h,h,u,u,h,u],p=6,g=6,v=3,m=2,d=1,y=new Float32Array(v*g*p),_=new Float32Array(m*g*p),x=new Float32Array(d*g*p);for(let E=0;E<p;E++){let A=E%3*2/3-1,C=E>2?0:-1,b=[A,C,0,A+2/3,C,0,A+2/3,C+1,0,A,C,0,A+2/3,C+1,0,A,C+1,0];y.set(b,v*g*E),_.set(f,m*g*E);let w=[E,E,E,E,E,E];x.set(w,d*g*E)}let P=new ye;P.setAttribute("position",new de(y,v)),P.setAttribute("uv",new de(_,m)),P.setAttribute("faceIndex",new de(x,d)),t.push(P),s>$i&&s--}return{lodPlanes:t,sizeLods:e,sigmas:n}}function Gc(i,t,e){let n=new Re(i,t,e);return n.texture.mapping=Gr,n.texture.name="PMREM.cubeUv",n.scissorTest=!0,n}function yr(i,t,e,n,s){i.viewport.set(t,e,n,s),i.scissor.set(t,e,n,s)}function W0(i,t,e){let n=new Float32Array(Mi),s=new D(0,1,0);return new Qt({name:"SphericalGaussianBlur",defines:{n:Mi,CUBEUV_TEXEL_WIDTH:1/t,CUBEUV_TEXEL_HEIGHT:1/e,CUBEUV_MAX_MIP:`${i}.0`},uniforms:{envMap:{value:null},samples:{value:1},weights:{value:n},latitudinal:{value:!1},dTheta:{value:0},mipInt:{value:0},poleAxis:{value:s}},vertexShader:El(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Wc(){return new Qt({name:"EquirectangularToCubeUV",uniforms:{envMap:{value:null}},vertexShader:El(),fragmentShader:`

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
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function Xc(){return new Qt({name:"CubemapToCubeUV",uniforms:{envMap:{value:null},flipEnvMap:{value:-1}},vertexShader:El(),fragmentShader:`

			precision mediump float;
			precision mediump int;

			uniform float flipEnvMap;

			varying vec3 vOutputDirection;

			uniform samplerCube envMap;

			void main() {

				gl_FragColor = textureCube( envMap, vec3( flipEnvMap * vOutputDirection.x, vOutputDirection.yz ) );

			}
		`,blending:Kn,depthTest:!1,depthWrite:!1})}function El(){return`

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
	`}function X0(i){let t=new WeakMap,e=null;function n(o){if(o&&o.isTexture){let l=o.mapping,c=l===uo||l===fo,h=l===ts||l===es;if(c||h){let u=t.get(o),f=u!==void 0?u.texture.pmremVersion:0;if(o.isRenderTargetTexture&&o.pmremVersion!==f)return e===null&&(e=new Or(i)),u=c?e.fromEquirectangular(o,u):e.fromCubemap(o,u),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),u.texture;if(u!==void 0)return u.texture;{let p=o.image;return c&&p&&p.height>0||h&&p&&s(p)?(e===null&&(e=new Or(i)),u=c?e.fromEquirectangular(o):e.fromCubemap(o),u.texture.pmremVersion=o.pmremVersion,t.set(o,u),o.addEventListener("dispose",r),u.texture):null}}}return o}function s(o){let l=0,c=6;for(let h=0;h<c;h++)o[h]!==void 0&&l++;return l===c}function r(o){let l=o.target;l.removeEventListener("dispose",r);let c=t.get(l);c!==void 0&&(t.delete(l),c.dispose())}function a(){t=new WeakMap,e!==null&&(e.dispose(),e=null)}return{get:n,dispose:a}}function q0(i){let t={};function e(n){if(t[n]!==void 0)return t[n];let s;switch(n){case"WEBGL_depth_texture":s=i.getExtension("WEBGL_depth_texture")||i.getExtension("MOZ_WEBGL_depth_texture")||i.getExtension("WEBKIT_WEBGL_depth_texture");break;case"EXT_texture_filter_anisotropic":s=i.getExtension("EXT_texture_filter_anisotropic")||i.getExtension("MOZ_EXT_texture_filter_anisotropic")||i.getExtension("WEBKIT_EXT_texture_filter_anisotropic");break;case"WEBGL_compressed_texture_s3tc":s=i.getExtension("WEBGL_compressed_texture_s3tc")||i.getExtension("MOZ_WEBGL_compressed_texture_s3tc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_s3tc");break;case"WEBGL_compressed_texture_pvrtc":s=i.getExtension("WEBGL_compressed_texture_pvrtc")||i.getExtension("WEBKIT_WEBGL_compressed_texture_pvrtc");break;default:s=i.getExtension(n)}return t[n]=s,s}return{has:function(n){return e(n)!==null},init:function(){e("EXT_color_buffer_float"),e("WEBGL_clip_cull_distance"),e("OES_texture_float_linear"),e("EXT_color_buffer_half_float"),e("WEBGL_multisampled_render_to_texture"),e("WEBGL_render_shared_exponent")},get:function(n){let s=e(n);return s===null&&As("THREE.WebGLRenderer: "+n+" extension not supported."),s}}}function Y0(i,t,e,n){let s={},r=new WeakMap;function a(u){let f=u.target;f.index!==null&&t.remove(f.index);for(let g in f.attributes)t.remove(f.attributes[g]);for(let g in f.morphAttributes){let v=f.morphAttributes[g];for(let m=0,d=v.length;m<d;m++)t.remove(v[m])}f.removeEventListener("dispose",a),delete s[f.id];let p=r.get(f);p&&(t.remove(p),r.delete(f)),n.releaseStatesOfGeometry(f),f.isInstancedBufferGeometry===!0&&delete f._maxInstanceCount,e.memory.geometries--}function o(u,f){return s[f.id]===!0||(f.addEventListener("dispose",a),s[f.id]=!0,e.memory.geometries++),f}function l(u){let f=u.attributes;for(let g in f)t.update(f[g],i.ARRAY_BUFFER);let p=u.morphAttributes;for(let g in p){let v=p[g];for(let m=0,d=v.length;m<d;m++)t.update(v[m],i.ARRAY_BUFFER)}}function c(u){let f=[],p=u.index,g=u.attributes.position,v=0;if(p!==null){let y=p.array;v=p.version;for(let _=0,x=y.length;_<x;_+=3){let P=y[_+0],E=y[_+1],A=y[_+2];f.push(P,E,E,A,A,P)}}else if(g!==void 0){let y=g.array;v=g.version;for(let _=0,x=y.length/3-1;_<x;_+=3){let P=_+0,E=_+1,A=_+2;f.push(P,E,E,A,A,P)}}else return;let m=new(Sh(f)?Ur:Nr)(f,1);m.version=v;let d=r.get(u);d&&t.remove(d),r.set(u,m)}function h(u){let f=r.get(u);if(f){let p=u.index;p!==null&&f.version<p.version&&c(u)}else c(u);return r.get(u)}return{get:o,update:l,getWireframeAttribute:h}}function $0(i,t,e){let n;function s(f){n=f}let r,a;function o(f){r=f.type,a=f.bytesPerElement}function l(f,p){i.drawElements(n,p,r,f*a),e.update(p,n,1)}function c(f,p,g){g!==0&&(i.drawElementsInstanced(n,p,r,f*a,g),e.update(p,n,g))}function h(f,p,g){if(g===0)return;t.get("WEBGL_multi_draw").multiDrawElementsWEBGL(n,p,0,r,f,0,g);let m=0;for(let d=0;d<g;d++)m+=p[d];e.update(m,n,1)}function u(f,p,g,v){if(g===0)return;let m=t.get("WEBGL_multi_draw");if(m===null)for(let d=0;d<f.length;d++)c(f[d]/a,p[d],v[d]);else{m.multiDrawElementsInstancedWEBGL(n,p,0,r,f,0,v,0,g);let d=0;for(let y=0;y<g;y++)d+=p[y]*v[y];e.update(d,n,1)}}this.setMode=s,this.setIndex=o,this.render=l,this.renderInstances=c,this.renderMultiDraw=h,this.renderMultiDrawInstances=u}function Z0(i){let t={geometries:0,textures:0},e={frame:0,calls:0,triangles:0,points:0,lines:0};function n(r,a,o){switch(e.calls++,a){case i.TRIANGLES:e.triangles+=o*(r/3);break;case i.LINES:e.lines+=o*(r/2);break;case i.LINE_STRIP:e.lines+=o*(r-1);break;case i.LINE_LOOP:e.lines+=o*r;break;case i.POINTS:e.points+=o*r;break;default:console.error("THREE.WebGLInfo: Unknown draw mode:",a);break}}function s(){e.calls=0,e.triangles=0,e.points=0,e.lines=0}return{memory:t,render:e,programs:null,autoReset:!0,reset:s,update:n}}function K0(i,t,e){let n=new WeakMap,s=new xe;function r(a,o,l){let c=a.morphTargetInfluences,h=o.morphAttributes.position||o.morphAttributes.normal||o.morphAttributes.color,u=h!==void 0?h.length:0,f=n.get(o);if(f===void 0||f.count!==u){let b=function(){A.dispose(),n.delete(o),o.removeEventListener("dispose",b)};f!==void 0&&f.texture.dispose();let p=o.morphAttributes.position!==void 0,g=o.morphAttributes.normal!==void 0,v=o.morphAttributes.color!==void 0,m=o.morphAttributes.position||[],d=o.morphAttributes.normal||[],y=o.morphAttributes.color||[],_=0;p===!0&&(_=1),g===!0&&(_=2),v===!0&&(_=3);let x=o.attributes.position.count*_,P=1;x>t.maxTextureSize&&(P=Math.ceil(x/t.maxTextureSize),x=t.maxTextureSize);let E=new Float32Array(x*P*4*u),A=new Ir(E,x,P,u);A.type=Rn,A.needsUpdate=!0;let C=_*4;for(let w=0;w<u;w++){let R=m[w],L=d[w],O=y[w],B=x*P*4*w;for(let G=0;G<R.count;G++){let V=G*C;p===!0&&(s.fromBufferAttribute(R,G),E[B+V+0]=s.x,E[B+V+1]=s.y,E[B+V+2]=s.z,E[B+V+3]=0),g===!0&&(s.fromBufferAttribute(L,G),E[B+V+4]=s.x,E[B+V+5]=s.y,E[B+V+6]=s.z,E[B+V+7]=0),v===!0&&(s.fromBufferAttribute(O,G),E[B+V+8]=s.x,E[B+V+9]=s.y,E[B+V+10]=s.z,E[B+V+11]=O.itemSize===4?s.w:1)}}f={count:u,texture:A,size:new jt(x,P)},n.set(o,f),o.addEventListener("dispose",b)}if(a.isInstancedMesh===!0&&a.morphTexture!==null)l.getUniforms().setValue(i,"morphTexture",a.morphTexture,e);else{let p=0;for(let v=0;v<c.length;v++)p+=c[v];let g=o.morphTargetsRelative?1:1-p;l.getUniforms().setValue(i,"morphTargetBaseInfluence",g),l.getUniforms().setValue(i,"morphTargetInfluences",c)}l.getUniforms().setValue(i,"morphTargetsTexture",f.texture,e),l.getUniforms().setValue(i,"morphTargetsTextureSize",f.size)}return{update:r}}function J0(i,t,e,n){let s=new WeakMap;function r(l){let c=n.render.frame,h=l.geometry,u=t.get(l,h);if(s.get(u)!==c&&(t.update(u),s.set(u,c)),l.isInstancedMesh&&(l.hasEventListener("dispose",o)===!1&&l.addEventListener("dispose",o),s.get(l)!==c&&(e.update(l.instanceMatrix,i.ARRAY_BUFFER),l.instanceColor!==null&&e.update(l.instanceColor,i.ARRAY_BUFFER),s.set(l,c))),l.isSkinnedMesh){let f=l.skeleton;s.get(f)!==c&&(f.update(),s.set(f,c))}return u}function a(){s=new WeakMap}function o(l){let c=l.target;c.removeEventListener("dispose",o),e.remove(c.instanceMatrix),c.instanceColor!==null&&e.remove(c.instanceColor)}return{update:r,dispose:a}}var Dn=class extends $e{constructor(t,e,n,s,r,a,o,l,c,h=Ki){if(h!==Ki&&h!==is)throw new Error("DepthTexture format must be either THREE.DepthFormat or THREE.DepthStencilFormat");n===void 0&&h===Ki&&(n=Qe),n===void 0&&h===is&&(n=ns),super(null,s,r,a,o,l,h,n,c),this.isDepthTexture=!0,this.image={width:t,height:e},this.magFilter=o!==void 0?o:we,this.minFilter=l!==void 0?l:we,this.flipY=!1,this.generateMipmaps=!1,this.compareFunction=null}copy(t){return super.copy(t),this.compareFunction=t.compareFunction,this}toJSON(t){let e=super.toJSON(t);return this.compareFunction!==null&&(e.compareFunction=this.compareFunction),e}},Rh=new $e,qc=new Dn(1,1),Ch=new Ir,Ph=new qo,Ih=new Fr,Yc=[],$c=[],Zc=new Float32Array(16),Kc=new Float32Array(9),Jc=new Float32Array(4);function cs(i,t,e){let n=i[0];if(n<=0||n>0)return i;let s=t*e,r=Yc[s];if(r===void 0&&(r=new Float32Array(s),Yc[s]=r),t!==0){n.toArray(r,0);for(let a=1,o=0;a!==t;++a)o+=e,i[a].toArray(r,o)}return r}function be(i,t){if(i.length!==t.length)return!1;for(let e=0,n=i.length;e<n;e++)if(i[e]!==t[e])return!1;return!0}function Se(i,t){for(let e=0,n=t.length;e<n;e++)i[e]=t[e]}function Xr(i,t){let e=$c[t];e===void 0&&(e=new Int32Array(t),$c[t]=e);for(let n=0;n!==t;++n)e[n]=i.allocateTextureUnit();return e}function j0(i,t){let e=this.cache;e[0]!==t&&(i.uniform1f(this.addr,t),e[0]=t)}function Q0(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2f(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2fv(this.addr,t),Se(e,t)}}function tm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3f(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else if(t.r!==void 0)(e[0]!==t.r||e[1]!==t.g||e[2]!==t.b)&&(i.uniform3f(this.addr,t.r,t.g,t.b),e[0]=t.r,e[1]=t.g,e[2]=t.b);else{if(be(e,t))return;i.uniform3fv(this.addr,t),Se(e,t)}}function em(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4f(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4fv(this.addr,t),Se(e,t)}}function nm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix2fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;Jc.set(n),i.uniformMatrix2fv(this.addr,!1,Jc),Se(e,n)}}function im(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix3fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;Kc.set(n),i.uniformMatrix3fv(this.addr,!1,Kc),Se(e,n)}}function sm(i,t){let e=this.cache,n=t.elements;if(n===void 0){if(be(e,t))return;i.uniformMatrix4fv(this.addr,!1,t),Se(e,t)}else{if(be(e,n))return;Zc.set(n),i.uniformMatrix4fv(this.addr,!1,Zc),Se(e,n)}}function rm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1i(this.addr,t),e[0]=t)}function am(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2i(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2iv(this.addr,t),Se(e,t)}}function om(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3i(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3iv(this.addr,t),Se(e,t)}}function lm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4i(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4iv(this.addr,t),Se(e,t)}}function cm(i,t){let e=this.cache;e[0]!==t&&(i.uniform1ui(this.addr,t),e[0]=t)}function hm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y)&&(i.uniform2ui(this.addr,t.x,t.y),e[0]=t.x,e[1]=t.y);else{if(be(e,t))return;i.uniform2uiv(this.addr,t),Se(e,t)}}function um(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z)&&(i.uniform3ui(this.addr,t.x,t.y,t.z),e[0]=t.x,e[1]=t.y,e[2]=t.z);else{if(be(e,t))return;i.uniform3uiv(this.addr,t),Se(e,t)}}function fm(i,t){let e=this.cache;if(t.x!==void 0)(e[0]!==t.x||e[1]!==t.y||e[2]!==t.z||e[3]!==t.w)&&(i.uniform4ui(this.addr,t.x,t.y,t.z,t.w),e[0]=t.x,e[1]=t.y,e[2]=t.z,e[3]=t.w);else{if(be(e,t))return;i.uniform4uiv(this.addr,t),Se(e,t)}}function dm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s);let r;this.type===i.SAMPLER_2D_SHADOW?(qc.compareFunction=bh,r=qc):r=Rh,e.setTexture2D(t||r,s)}function pm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture3D(t||Ph,s)}function mm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTextureCube(t||Ih,s)}function gm(i,t,e){let n=this.cache,s=e.allocateTextureUnit();n[0]!==s&&(i.uniform1i(this.addr,s),n[0]=s),e.setTexture2DArray(t||Ch,s)}function vm(i){switch(i){case 5126:return j0;case 35664:return Q0;case 35665:return tm;case 35666:return em;case 35674:return nm;case 35675:return im;case 35676:return sm;case 5124:case 35670:return rm;case 35667:case 35671:return am;case 35668:case 35672:return om;case 35669:case 35673:return lm;case 5125:return cm;case 36294:return hm;case 36295:return um;case 36296:return fm;case 35678:case 36198:case 36298:case 36306:case 35682:return dm;case 35679:case 36299:case 36307:return pm;case 35680:case 36300:case 36308:case 36293:return mm;case 36289:case 36303:case 36311:case 36292:return gm}}function xm(i,t){i.uniform1fv(this.addr,t)}function ym(i,t){let e=cs(t,this.size,2);i.uniform2fv(this.addr,e)}function _m(i,t){let e=cs(t,this.size,3);i.uniform3fv(this.addr,e)}function Mm(i,t){let e=cs(t,this.size,4);i.uniform4fv(this.addr,e)}function wm(i,t){let e=cs(t,this.size,4);i.uniformMatrix2fv(this.addr,!1,e)}function bm(i,t){let e=cs(t,this.size,9);i.uniformMatrix3fv(this.addr,!1,e)}function Sm(i,t){let e=cs(t,this.size,16);i.uniformMatrix4fv(this.addr,!1,e)}function Em(i,t){i.uniform1iv(this.addr,t)}function Tm(i,t){i.uniform2iv(this.addr,t)}function Am(i,t){i.uniform3iv(this.addr,t)}function Rm(i,t){i.uniform4iv(this.addr,t)}function Cm(i,t){i.uniform1uiv(this.addr,t)}function Pm(i,t){i.uniform2uiv(this.addr,t)}function Im(i,t){i.uniform3uiv(this.addr,t)}function Lm(i,t){i.uniform4uiv(this.addr,t)}function Dm(i,t,e){let n=this.cache,s=t.length,r=Xr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture2D(t[a]||Rh,r[a])}function Nm(i,t,e){let n=this.cache,s=t.length,r=Xr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture3D(t[a]||Ph,r[a])}function Um(i,t,e){let n=this.cache,s=t.length,r=Xr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTextureCube(t[a]||Ih,r[a])}function Fm(i,t,e){let n=this.cache,s=t.length,r=Xr(e,s);be(n,r)||(i.uniform1iv(this.addr,r),Se(n,r));for(let a=0;a!==s;++a)e.setTexture2DArray(t[a]||Ch,r[a])}function zm(i){switch(i){case 5126:return xm;case 35664:return ym;case 35665:return _m;case 35666:return Mm;case 35674:return wm;case 35675:return bm;case 35676:return Sm;case 5124:case 35670:return Em;case 35667:case 35671:return Tm;case 35668:case 35672:return Am;case 35669:case 35673:return Rm;case 5125:return Cm;case 36294:return Pm;case 36295:return Im;case 36296:return Lm;case 35678:case 36198:case 36298:case 36306:case 35682:return Dm;case 35679:case 36299:case 36307:return Nm;case 35680:case 36300:case 36308:case 36293:return Um;case 36289:case 36303:case 36311:case 36292:return Fm}}var Ko=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.setValue=vm(e.type)}},Jo=class{constructor(t,e,n){this.id=t,this.addr=n,this.cache=[],this.type=e.type,this.size=e.size,this.setValue=zm(e.type)}},jo=class{constructor(t){this.id=t,this.seq=[],this.map={}}setValue(t,e,n){let s=this.seq;for(let r=0,a=s.length;r!==a;++r){let o=s[r];o.setValue(t,e[o.id],n)}}},eo=/(\w+)(\])?(\[|\.)?/g;function jc(i,t){i.seq.push(t),i.map[t.id]=t}function Om(i,t,e){let n=i.name,s=n.length;for(eo.lastIndex=0;;){let r=eo.exec(n),a=eo.lastIndex,o=r[1],l=r[2]==="]",c=r[3];if(l&&(o=o|0),c===void 0||c==="["&&a+2===s){jc(e,c===void 0?new Ko(o,i,t):new Jo(o,i,t));break}else{let u=e.map[o];u===void 0&&(u=new jo(o),jc(e,u)),e=u}}}var ji=class{constructor(t,e){this.seq=[],this.map={};let n=t.getProgramParameter(e,t.ACTIVE_UNIFORMS);for(let s=0;s<n;++s){let r=t.getActiveUniform(e,s),a=t.getUniformLocation(e,r.name);Om(r,a,this)}}setValue(t,e,n,s){let r=this.map[e];r!==void 0&&r.setValue(t,n,s)}setOptional(t,e,n){let s=e[n];s!==void 0&&this.setValue(t,n,s)}static upload(t,e,n,s){for(let r=0,a=e.length;r!==a;++r){let o=e[r],l=n[o.id];l.needsUpdate!==!1&&o.setValue(t,l.value,s)}}static seqWithValue(t,e){let n=[];for(let s=0,r=t.length;s!==r;++s){let a=t[s];a.id in e&&n.push(a)}return n}};function Qc(i,t,e){let n=i.createShader(t);return i.shaderSource(n,e),i.compileShader(n),n}var Bm=37297,km=0;function Hm(i,t){let e=i.split(`
`),n=[],s=Math.max(t-6,0),r=Math.min(t+6,e.length);for(let a=s;a<r;a++){let o=a+1;n.push(`${o===t?">":" "} ${o}: ${e[a]}`)}return n.join(`
`)}var th=new Xt;function Vm(i){ee._getMatrix(th,ee.workingColorSpace,i);let t=`mat3( ${th.elements.map(e=>e.toFixed(4))} )`;switch(ee.getTransfer(i)){case Wr:return[t,"LinearTransferOETF"];case le:return[t,"sRGBTransferOETF"];default:return console.warn("THREE.WebGLProgram: Unsupported color space: ",i),[t,"LinearTransferOETF"]}}function eh(i,t,e){let n=i.getShaderParameter(t,i.COMPILE_STATUS),s=i.getShaderInfoLog(t).trim();if(n&&s==="")return"";let r=/ERROR: 0:(\d+)/.exec(s);if(r){let a=parseInt(r[1]);return e.toUpperCase()+`

`+s+`

`+Hm(i.getShaderSource(t),a)}else return s}function Gm(i,t){let e=Vm(t);return[`vec4 ${i}( vec4 value ) {`,`	return ${e[1]}( vec4( value.rgb * ${e[0]}, value.a ) );`,"}"].join(`
`)}function Wm(i,t){let e;switch(t){case pf:e="Linear";break;case mf:e="Reinhard";break;case gf:e="Cineon";break;case vf:e="ACESFilmic";break;case yf:e="AgX";break;case _f:e="Neutral";break;case xf:e="Custom";break;default:console.warn("THREE.WebGLProgram: Unsupported toneMapping:",t),e="Linear"}return"vec3 "+i+"( vec3 color ) { return "+e+"ToneMapping( color ); }"}var _r=new D;function Xm(){ee.getLuminanceCoefficients(_r);let i=_r.x.toFixed(4),t=_r.y.toFixed(4),e=_r.z.toFixed(4);return["float luminance( const in vec3 rgb ) {",`	const vec3 weights = vec3( ${i}, ${t}, ${e} );`,"	return dot( weights, rgb );","}"].join(`
`)}function qm(i){return[i.extensionClipCullDistance?"#extension GL_ANGLE_clip_cull_distance : require":"",i.extensionMultiDraw?"#extension GL_ANGLE_multi_draw : require":""].filter(Rs).join(`
`)}function Ym(i){let t=[];for(let e in i){let n=i[e];n!==!1&&t.push("#define "+e+" "+n)}return t.join(`
`)}function $m(i,t){let e={},n=i.getProgramParameter(t,i.ACTIVE_ATTRIBUTES);for(let s=0;s<n;s++){let r=i.getActiveAttrib(t,s),a=r.name,o=1;r.type===i.FLOAT_MAT2&&(o=2),r.type===i.FLOAT_MAT3&&(o=3),r.type===i.FLOAT_MAT4&&(o=4),e[a]={type:r.type,location:i.getAttribLocation(t,a),locationSize:o}}return e}function Rs(i){return i!==""}function nh(i,t){let e=t.numSpotLightShadows+t.numSpotLightMaps-t.numSpotLightShadowsWithMaps;return i.replace(/NUM_DIR_LIGHTS/g,t.numDirLights).replace(/NUM_SPOT_LIGHTS/g,t.numSpotLights).replace(/NUM_SPOT_LIGHT_MAPS/g,t.numSpotLightMaps).replace(/NUM_SPOT_LIGHT_COORDS/g,e).replace(/NUM_RECT_AREA_LIGHTS/g,t.numRectAreaLights).replace(/NUM_POINT_LIGHTS/g,t.numPointLights).replace(/NUM_HEMI_LIGHTS/g,t.numHemiLights).replace(/NUM_DIR_LIGHT_SHADOWS/g,t.numDirLightShadows).replace(/NUM_SPOT_LIGHT_SHADOWS_WITH_MAPS/g,t.numSpotLightShadowsWithMaps).replace(/NUM_SPOT_LIGHT_SHADOWS/g,t.numSpotLightShadows).replace(/NUM_POINT_LIGHT_SHADOWS/g,t.numPointLightShadows)}function ih(i,t){return i.replace(/NUM_CLIPPING_PLANES/g,t.numClippingPlanes).replace(/UNION_CLIPPING_PLANES/g,t.numClippingPlanes-t.numClipIntersection)}var Zm=/^[ \t]*#include +<([\w\d./]+)>/gm;function Qo(i){return i.replace(Zm,Jm)}var Km=new Map;function Jm(i,t){let e=Yt[t];if(e===void 0){let n=Km.get(t);if(n!==void 0)e=Yt[n],console.warn('THREE.WebGLRenderer: Shader chunk "%s" has been deprecated. Use "%s" instead.',t,n);else throw new Error("Can not resolve #include <"+t+">")}return Qo(e)}var jm=/#pragma unroll_loop_start\s+for\s*\(\s*int\s+i\s*=\s*(\d+)\s*;\s*i\s*<\s*(\d+)\s*;\s*i\s*\+\+\s*\)\s*{([\s\S]+?)}\s+#pragma unroll_loop_end/g;function sh(i){return i.replace(jm,Qm)}function Qm(i,t,e,n){let s="";for(let r=parseInt(t);r<parseInt(e);r++)s+=n.replace(/\[\s*i\s*\]/g,"[ "+r+" ]").replace(/UNROLLED_LOOP_INDEX/g,r);return s}function rh(i){let t=`precision ${i.precision} float;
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
#define LOW_PRECISION`),t}function tg(i){let t="SHADOWMAP_TYPE_BASIC";return i.shadowMapType===hh?t="SHADOWMAP_TYPE_PCF":i.shadowMapType===qu?t="SHADOWMAP_TYPE_PCF_SOFT":i.shadowMapType===Tn&&(t="SHADOWMAP_TYPE_VSM"),t}function eg(i){let t="ENVMAP_TYPE_CUBE";if(i.envMap)switch(i.envMapMode){case ts:case es:t="ENVMAP_TYPE_CUBE";break;case Gr:t="ENVMAP_TYPE_CUBE_UV";break}return t}function ng(i){let t="ENVMAP_MODE_REFLECTION";if(i.envMap)switch(i.envMapMode){case es:t="ENVMAP_MODE_REFRACTION";break}return t}function ig(i){let t="ENVMAP_BLENDING_NONE";if(i.envMap)switch(i.combine){case uh:t="ENVMAP_BLENDING_MULTIPLY";break;case ff:t="ENVMAP_BLENDING_MIX";break;case df:t="ENVMAP_BLENDING_ADD";break}return t}function sg(i){let t=i.envMapCubeUVHeight;if(t===null)return null;let e=Math.log2(t)-2,n=1/t;return{texelWidth:1/(3*Math.max(Math.pow(2,e),7*16)),texelHeight:n,maxMip:e}}function rg(i,t,e,n){let s=i.getContext(),r=e.defines,a=e.vertexShader,o=e.fragmentShader,l=tg(e),c=eg(e),h=ng(e),u=ig(e),f=sg(e),p=qm(e),g=Ym(r),v=s.createProgram(),m,d,y=e.glslVersion?"#version "+e.glslVersion+`
`:"";e.isRawShaderMaterial?(m=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),m.length>0&&(m+=`
`),d=["#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g].filter(Rs).join(`
`),d.length>0&&(d+=`
`)):(m=[rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.extensionClipCullDistance?"#define USE_CLIP_DISTANCE":"",e.batching?"#define USE_BATCHING":"",e.batchingColor?"#define USE_BATCHING_COLOR":"",e.instancing?"#define USE_INSTANCING":"",e.instancingColor?"#define USE_INSTANCING_COLOR":"",e.instancingMorph?"#define USE_INSTANCING_MORPH":"",e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.map?"#define USE_MAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+h:"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.displacementMap?"#define USE_DISPLACEMENTMAP":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.mapUv?"#define MAP_UV "+e.mapUv:"",e.alphaMapUv?"#define ALPHAMAP_UV "+e.alphaMapUv:"",e.lightMapUv?"#define LIGHTMAP_UV "+e.lightMapUv:"",e.aoMapUv?"#define AOMAP_UV "+e.aoMapUv:"",e.emissiveMapUv?"#define EMISSIVEMAP_UV "+e.emissiveMapUv:"",e.bumpMapUv?"#define BUMPMAP_UV "+e.bumpMapUv:"",e.normalMapUv?"#define NORMALMAP_UV "+e.normalMapUv:"",e.displacementMapUv?"#define DISPLACEMENTMAP_UV "+e.displacementMapUv:"",e.metalnessMapUv?"#define METALNESSMAP_UV "+e.metalnessMapUv:"",e.roughnessMapUv?"#define ROUGHNESSMAP_UV "+e.roughnessMapUv:"",e.anisotropyMapUv?"#define ANISOTROPYMAP_UV "+e.anisotropyMapUv:"",e.clearcoatMapUv?"#define CLEARCOATMAP_UV "+e.clearcoatMapUv:"",e.clearcoatNormalMapUv?"#define CLEARCOAT_NORMALMAP_UV "+e.clearcoatNormalMapUv:"",e.clearcoatRoughnessMapUv?"#define CLEARCOAT_ROUGHNESSMAP_UV "+e.clearcoatRoughnessMapUv:"",e.iridescenceMapUv?"#define IRIDESCENCEMAP_UV "+e.iridescenceMapUv:"",e.iridescenceThicknessMapUv?"#define IRIDESCENCE_THICKNESSMAP_UV "+e.iridescenceThicknessMapUv:"",e.sheenColorMapUv?"#define SHEEN_COLORMAP_UV "+e.sheenColorMapUv:"",e.sheenRoughnessMapUv?"#define SHEEN_ROUGHNESSMAP_UV "+e.sheenRoughnessMapUv:"",e.specularMapUv?"#define SPECULARMAP_UV "+e.specularMapUv:"",e.specularColorMapUv?"#define SPECULAR_COLORMAP_UV "+e.specularColorMapUv:"",e.specularIntensityMapUv?"#define SPECULAR_INTENSITYMAP_UV "+e.specularIntensityMapUv:"",e.transmissionMapUv?"#define TRANSMISSIONMAP_UV "+e.transmissionMapUv:"",e.thicknessMapUv?"#define THICKNESSMAP_UV "+e.thicknessMapUv:"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.flatShading?"#define FLAT_SHADED":"",e.skinning?"#define USE_SKINNING":"",e.morphTargets?"#define USE_MORPHTARGETS":"",e.morphNormals&&e.flatShading===!1?"#define USE_MORPHNORMALS":"",e.morphColors?"#define USE_MORPHCOLORS":"",e.morphTargetsCount>0?"#define MORPHTARGETS_TEXTURE_STRIDE "+e.morphTextureStride:"",e.morphTargetsCount>0?"#define MORPHTARGETS_COUNT "+e.morphTargetsCount:"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.sizeAttenuation?"#define USE_SIZEATTENUATION":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 modelMatrix;","uniform mat4 modelViewMatrix;","uniform mat4 projectionMatrix;","uniform mat4 viewMatrix;","uniform mat3 normalMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;","#ifdef USE_INSTANCING","	attribute mat4 instanceMatrix;","#endif","#ifdef USE_INSTANCING_COLOR","	attribute vec3 instanceColor;","#endif","#ifdef USE_INSTANCING_MORPH","	uniform sampler2D morphTexture;","#endif","attribute vec3 position;","attribute vec3 normal;","attribute vec2 uv;","#ifdef USE_UV1","	attribute vec2 uv1;","#endif","#ifdef USE_UV2","	attribute vec2 uv2;","#endif","#ifdef USE_UV3","	attribute vec2 uv3;","#endif","#ifdef USE_TANGENT","	attribute vec4 tangent;","#endif","#if defined( USE_COLOR_ALPHA )","	attribute vec4 color;","#elif defined( USE_COLOR )","	attribute vec3 color;","#endif","#ifdef USE_SKINNING","	attribute vec4 skinIndex;","	attribute vec4 skinWeight;","#endif",`
`].filter(Rs).join(`
`),d=[rh(e),"#define SHADER_TYPE "+e.shaderType,"#define SHADER_NAME "+e.shaderName,g,e.useFog&&e.fog?"#define USE_FOG":"",e.useFog&&e.fogExp2?"#define FOG_EXP2":"",e.alphaToCoverage?"#define ALPHA_TO_COVERAGE":"",e.map?"#define USE_MAP":"",e.matcap?"#define USE_MATCAP":"",e.envMap?"#define USE_ENVMAP":"",e.envMap?"#define "+c:"",e.envMap?"#define "+h:"",e.envMap?"#define "+u:"",f?"#define CUBEUV_TEXEL_WIDTH "+f.texelWidth:"",f?"#define CUBEUV_TEXEL_HEIGHT "+f.texelHeight:"",f?"#define CUBEUV_MAX_MIP "+f.maxMip+".0":"",e.lightMap?"#define USE_LIGHTMAP":"",e.aoMap?"#define USE_AOMAP":"",e.bumpMap?"#define USE_BUMPMAP":"",e.normalMap?"#define USE_NORMALMAP":"",e.normalMapObjectSpace?"#define USE_NORMALMAP_OBJECTSPACE":"",e.normalMapTangentSpace?"#define USE_NORMALMAP_TANGENTSPACE":"",e.emissiveMap?"#define USE_EMISSIVEMAP":"",e.anisotropy?"#define USE_ANISOTROPY":"",e.anisotropyMap?"#define USE_ANISOTROPYMAP":"",e.clearcoat?"#define USE_CLEARCOAT":"",e.clearcoatMap?"#define USE_CLEARCOATMAP":"",e.clearcoatRoughnessMap?"#define USE_CLEARCOAT_ROUGHNESSMAP":"",e.clearcoatNormalMap?"#define USE_CLEARCOAT_NORMALMAP":"",e.dispersion?"#define USE_DISPERSION":"",e.iridescence?"#define USE_IRIDESCENCE":"",e.iridescenceMap?"#define USE_IRIDESCENCEMAP":"",e.iridescenceThicknessMap?"#define USE_IRIDESCENCE_THICKNESSMAP":"",e.specularMap?"#define USE_SPECULARMAP":"",e.specularColorMap?"#define USE_SPECULAR_COLORMAP":"",e.specularIntensityMap?"#define USE_SPECULAR_INTENSITYMAP":"",e.roughnessMap?"#define USE_ROUGHNESSMAP":"",e.metalnessMap?"#define USE_METALNESSMAP":"",e.alphaMap?"#define USE_ALPHAMAP":"",e.alphaTest?"#define USE_ALPHATEST":"",e.alphaHash?"#define USE_ALPHAHASH":"",e.sheen?"#define USE_SHEEN":"",e.sheenColorMap?"#define USE_SHEEN_COLORMAP":"",e.sheenRoughnessMap?"#define USE_SHEEN_ROUGHNESSMAP":"",e.transmission?"#define USE_TRANSMISSION":"",e.transmissionMap?"#define USE_TRANSMISSIONMAP":"",e.thicknessMap?"#define USE_THICKNESSMAP":"",e.vertexTangents&&e.flatShading===!1?"#define USE_TANGENT":"",e.vertexColors||e.instancingColor||e.batchingColor?"#define USE_COLOR":"",e.vertexAlphas?"#define USE_COLOR_ALPHA":"",e.vertexUv1s?"#define USE_UV1":"",e.vertexUv2s?"#define USE_UV2":"",e.vertexUv3s?"#define USE_UV3":"",e.pointsUvs?"#define USE_POINTS_UV":"",e.gradientMap?"#define USE_GRADIENTMAP":"",e.flatShading?"#define FLAT_SHADED":"",e.doubleSided?"#define DOUBLE_SIDED":"",e.flipSided?"#define FLIP_SIDED":"",e.shadowMapEnabled?"#define USE_SHADOWMAP":"",e.shadowMapEnabled?"#define "+l:"",e.premultipliedAlpha?"#define PREMULTIPLIED_ALPHA":"",e.numLightProbes>0?"#define USE_LIGHT_PROBES":"",e.decodeVideoTexture?"#define DECODE_VIDEO_TEXTURE":"",e.decodeVideoTextureEmissive?"#define DECODE_VIDEO_TEXTURE_EMISSIVE":"",e.logarithmicDepthBuffer?"#define USE_LOGDEPTHBUF":"",e.reverseDepthBuffer?"#define USE_REVERSEDEPTHBUF":"","uniform mat4 viewMatrix;","uniform vec3 cameraPosition;","uniform bool isOrthographic;",e.toneMapping!==Jn?"#define TONE_MAPPING":"",e.toneMapping!==Jn?Yt.tonemapping_pars_fragment:"",e.toneMapping!==Jn?Wm("toneMapping",e.toneMapping):"",e.dithering?"#define DITHERING":"",e.opaque?"#define OPAQUE":"",Yt.colorspace_pars_fragment,Gm("linearToOutputTexel",e.outputColorSpace),Xm(),e.useDepthPacking?"#define DEPTH_PACKING "+e.depthPacking:"",`
`].filter(Rs).join(`
`)),a=Qo(a),a=nh(a,e),a=ih(a,e),o=Qo(o),o=nh(o,e),o=ih(o,e),a=sh(a),o=sh(o),e.isRawShaderMaterial!==!0&&(y=`#version 300 es
`,m=[p,"#define attribute in","#define varying out","#define texture2D texture"].join(`
`)+`
`+m,d=["#define varying in",e.glslVersion===yc?"":"layout(location = 0) out highp vec4 pc_fragColor;",e.glslVersion===yc?"":"#define gl_FragColor pc_fragColor","#define gl_FragDepthEXT gl_FragDepth","#define texture2D texture","#define textureCube texture","#define texture2DProj textureProj","#define texture2DLodEXT textureLod","#define texture2DProjLodEXT textureProjLod","#define textureCubeLodEXT textureLod","#define texture2DGradEXT textureGrad","#define texture2DProjGradEXT textureProjGrad","#define textureCubeGradEXT textureGrad"].join(`
`)+`
`+d);let _=y+m+a,x=y+d+o,P=Qc(s,s.VERTEX_SHADER,_),E=Qc(s,s.FRAGMENT_SHADER,x);s.attachShader(v,P),s.attachShader(v,E),e.index0AttributeName!==void 0?s.bindAttribLocation(v,0,e.index0AttributeName):e.morphTargets===!0&&s.bindAttribLocation(v,0,"position"),s.linkProgram(v);function A(R){if(i.debug.checkShaderErrors){let L=s.getProgramInfoLog(v).trim(),O=s.getShaderInfoLog(P).trim(),B=s.getShaderInfoLog(E).trim(),G=!0,V=!0;if(s.getProgramParameter(v,s.LINK_STATUS)===!1)if(G=!1,typeof i.debug.onShaderError=="function")i.debug.onShaderError(s,v,P,E);else{let nt=eh(s,P,"vertex"),X=eh(s,E,"fragment");console.error("THREE.WebGLProgram: Shader Error "+s.getError()+" - VALIDATE_STATUS "+s.getProgramParameter(v,s.VALIDATE_STATUS)+`

Material Name: `+R.name+`
Material Type: `+R.type+`

Program Info Log: `+L+`
`+nt+`
`+X)}else L!==""?console.warn("THREE.WebGLProgram: Program Info Log:",L):(O===""||B==="")&&(V=!1);V&&(R.diagnostics={runnable:G,programLog:L,vertexShader:{log:O,prefix:m},fragmentShader:{log:B,prefix:d}})}s.deleteShader(P),s.deleteShader(E),C=new ji(s,v),b=$m(s,v)}let C;this.getUniforms=function(){return C===void 0&&A(this),C};let b;this.getAttributes=function(){return b===void 0&&A(this),b};let w=e.rendererExtensionParallelShaderCompile===!1;return this.isReady=function(){return w===!1&&(w=s.getProgramParameter(v,Bm)),w},this.destroy=function(){n.releaseStatesOfProgram(this),s.deleteProgram(v),this.program=void 0},this.type=e.shaderType,this.name=e.shaderName,this.id=km++,this.cacheKey=t,this.usedTimes=1,this.program=v,this.vertexShader=P,this.fragmentShader=E,this}var ag=0,tl=class{constructor(){this.shaderCache=new Map,this.materialCache=new Map}update(t){let e=t.vertexShader,n=t.fragmentShader,s=this._getShaderStage(e),r=this._getShaderStage(n),a=this._getShaderCacheForMaterial(t);return a.has(s)===!1&&(a.add(s),s.usedTimes++),a.has(r)===!1&&(a.add(r),r.usedTimes++),this}remove(t){let e=this.materialCache.get(t);for(let n of e)n.usedTimes--,n.usedTimes===0&&this.shaderCache.delete(n.code);return this.materialCache.delete(t),this}getVertexShaderID(t){return this._getShaderStage(t.vertexShader).id}getFragmentShaderID(t){return this._getShaderStage(t.fragmentShader).id}dispose(){this.shaderCache.clear(),this.materialCache.clear()}_getShaderCacheForMaterial(t){let e=this.materialCache,n=e.get(t);return n===void 0&&(n=new Set,e.set(t,n)),n}_getShaderStage(t){let e=this.shaderCache,n=e.get(t);return n===void 0&&(n=new el(t),e.set(t,n)),n}},el=class{constructor(t){this.id=ag++,this.code=t,this.usedTimes=0}};function og(i,t,e,n,s,r,a){let o=new Lr,l=new tl,c=new Set,h=[],u=s.logarithmicDepthBuffer,f=s.vertexTextures,p=s.precision,g={MeshDepthMaterial:"depth",MeshDistanceMaterial:"distanceRGBA",MeshNormalMaterial:"normal",MeshBasicMaterial:"basic",MeshLambertMaterial:"lambert",MeshPhongMaterial:"phong",MeshToonMaterial:"toon",MeshStandardMaterial:"physical",MeshPhysicalMaterial:"physical",MeshMatcapMaterial:"matcap",LineBasicMaterial:"basic",LineDashedMaterial:"dashed",PointsMaterial:"points",ShadowMaterial:"shadow",SpriteMaterial:"sprite"};function v(b){return c.add(b),b===0?"uv":`uv${b}`}function m(b,w,R,L,O){let B=L.fog,G=O.geometry,V=b.isMeshStandardMaterial?L.environment:null,nt=(b.isMeshStandardMaterial?e:t).get(b.envMap||V),X=nt&&nt.mapping===Gr?nt.image.height:null,rt=g[b.type];b.precision!==null&&(p=s.getMaxPrecision(b.precision),p!==b.precision&&console.warn("THREE.WebGLProgram.getParameters:",b.precision,"not supported, using",p,"instead."));let ot=G.morphAttributes.position||G.morphAttributes.normal||G.morphAttributes.color,At=ot!==void 0?ot.length:0,Nt=0;G.morphAttributes.position!==void 0&&(Nt=1),G.morphAttributes.normal!==void 0&&(Nt=2),G.morphAttributes.color!==void 0&&(Nt=3);let Lt,W,Q,ut;if(rt){let oe=dn[rt];Lt=oe.vertexShader,W=oe.fragmentShader}else Lt=b.vertexShader,W=b.fragmentShader,l.update(b),Q=l.getVertexShaderID(b),ut=l.getFragmentShaderID(b);let $=i.getRenderTarget(),yt=i.state.buffers.depth.getReversed(),Mt=O.isInstancedMesh===!0,zt=O.isBatchedMesh===!0,$t=!!b.map,gt=!!b.matcap,Ut=!!nt,I=!!b.aoMap,Zt=!!b.lightMap,lt=!!b.bumpMap,_t=!!b.normalMap,ct=!!b.displacementMap,It=!!b.emissiveMap,wt=!!b.metalnessMap,T=!!b.roughnessMap,M=b.anisotropy>0,z=b.clearcoat>0,K=b.dispersion>0,J=b.iridescence>0,Z=b.sheen>0,bt=b.transmission>0,at=M&&!!b.anisotropyMap,dt=z&&!!b.clearcoatMap,Kt=z&&!!b.clearcoatNormalMap,it=z&&!!b.clearcoatRoughnessMap,St=J&&!!b.iridescenceMap,Ot=J&&!!b.iridescenceThicknessMap,Ht=Z&&!!b.sheenColorMap,Et=Z&&!!b.sheenRoughnessMap,te=!!b.specularMap,qt=!!b.specularColorMap,ce=!!b.specularIntensityMap,N=bt&&!!b.transmissionMap,ft=bt&&!!b.thicknessMap,Y=!!b.gradientMap,tt=!!b.alphaMap,vt=b.alphaTest>0,pt=!!b.alphaHash,Gt=!!b.extensions,ge=Jn;b.toneMapped&&($===null||$.isXRRenderTarget===!0)&&(ge=i.toneMapping);let Pe={shaderID:rt,shaderType:b.type,shaderName:b.name,vertexShader:Lt,fragmentShader:W,defines:b.defines,customVertexShaderID:Q,customFragmentShaderID:ut,isRawShaderMaterial:b.isRawShaderMaterial===!0,glslVersion:b.glslVersion,precision:p,batching:zt,batchingColor:zt&&O._colorsTexture!==null,instancing:Mt,instancingColor:Mt&&O.instanceColor!==null,instancingMorph:Mt&&O.morphTexture!==null,supportsVertexTextures:f,outputColorSpace:$===null?i.outputColorSpace:$.isXRRenderTarget===!0?$.texture.colorSpace:ni,alphaToCoverage:!!b.alphaToCoverage,map:$t,matcap:gt,envMap:Ut,envMapMode:Ut&&nt.mapping,envMapCubeUVHeight:X,aoMap:I,lightMap:Zt,bumpMap:lt,normalMap:_t,displacementMap:f&&ct,emissiveMap:It,normalMapObjectSpace:_t&&b.normalMapType===Ef,normalMapTangentSpace:_t&&b.normalMapType===Sf,metalnessMap:wt,roughnessMap:T,anisotropy:M,anisotropyMap:at,clearcoat:z,clearcoatMap:dt,clearcoatNormalMap:Kt,clearcoatRoughnessMap:it,dispersion:K,iridescence:J,iridescenceMap:St,iridescenceThicknessMap:Ot,sheen:Z,sheenColorMap:Ht,sheenRoughnessMap:Et,specularMap:te,specularColorMap:qt,specularIntensityMap:ce,transmission:bt,transmissionMap:N,thicknessMap:ft,gradientMap:Y,opaque:b.transparent===!1&&b.blending===Zi&&b.alphaToCoverage===!1,alphaMap:tt,alphaTest:vt,alphaHash:pt,combine:b.combine,mapUv:$t&&v(b.map.channel),aoMapUv:I&&v(b.aoMap.channel),lightMapUv:Zt&&v(b.lightMap.channel),bumpMapUv:lt&&v(b.bumpMap.channel),normalMapUv:_t&&v(b.normalMap.channel),displacementMapUv:ct&&v(b.displacementMap.channel),emissiveMapUv:It&&v(b.emissiveMap.channel),metalnessMapUv:wt&&v(b.metalnessMap.channel),roughnessMapUv:T&&v(b.roughnessMap.channel),anisotropyMapUv:at&&v(b.anisotropyMap.channel),clearcoatMapUv:dt&&v(b.clearcoatMap.channel),clearcoatNormalMapUv:Kt&&v(b.clearcoatNormalMap.channel),clearcoatRoughnessMapUv:it&&v(b.clearcoatRoughnessMap.channel),iridescenceMapUv:St&&v(b.iridescenceMap.channel),iridescenceThicknessMapUv:Ot&&v(b.iridescenceThicknessMap.channel),sheenColorMapUv:Ht&&v(b.sheenColorMap.channel),sheenRoughnessMapUv:Et&&v(b.sheenRoughnessMap.channel),specularMapUv:te&&v(b.specularMap.channel),specularColorMapUv:qt&&v(b.specularColorMap.channel),specularIntensityMapUv:ce&&v(b.specularIntensityMap.channel),transmissionMapUv:N&&v(b.transmissionMap.channel),thicknessMapUv:ft&&v(b.thicknessMap.channel),alphaMapUv:tt&&v(b.alphaMap.channel),vertexTangents:!!G.attributes.tangent&&(_t||M),vertexColors:b.vertexColors,vertexAlphas:b.vertexColors===!0&&!!G.attributes.color&&G.attributes.color.itemSize===4,pointsUvs:O.isPoints===!0&&!!G.attributes.uv&&($t||tt),fog:!!B,useFog:b.fog===!0,fogExp2:!!B&&B.isFogExp2,flatShading:b.flatShading===!0,sizeAttenuation:b.sizeAttenuation===!0,logarithmicDepthBuffer:u,reverseDepthBuffer:yt,skinning:O.isSkinnedMesh===!0,morphTargets:G.morphAttributes.position!==void 0,morphNormals:G.morphAttributes.normal!==void 0,morphColors:G.morphAttributes.color!==void 0,morphTargetsCount:At,morphTextureStride:Nt,numDirLights:w.directional.length,numPointLights:w.point.length,numSpotLights:w.spot.length,numSpotLightMaps:w.spotLightMap.length,numRectAreaLights:w.rectArea.length,numHemiLights:w.hemi.length,numDirLightShadows:w.directionalShadowMap.length,numPointLightShadows:w.pointShadowMap.length,numSpotLightShadows:w.spotShadowMap.length,numSpotLightShadowsWithMaps:w.numSpotLightShadowsWithMaps,numLightProbes:w.numLightProbes,numClippingPlanes:a.numPlanes,numClipIntersection:a.numIntersection,dithering:b.dithering,shadowMapEnabled:i.shadowMap.enabled&&R.length>0,shadowMapType:i.shadowMap.type,toneMapping:ge,decodeVideoTexture:$t&&b.map.isVideoTexture===!0&&ee.getTransfer(b.map.colorSpace)===le,decodeVideoTextureEmissive:It&&b.emissiveMap.isVideoTexture===!0&&ee.getTransfer(b.emissiveMap.colorSpace)===le,premultipliedAlpha:b.premultipliedAlpha,doubleSided:b.side===me,flipSided:b.side===Ne,useDepthPacking:b.depthPacking>=0,depthPacking:b.depthPacking||0,index0AttributeName:b.index0AttributeName,extensionClipCullDistance:Gt&&b.extensions.clipCullDistance===!0&&n.has("WEBGL_clip_cull_distance"),extensionMultiDraw:(Gt&&b.extensions.multiDraw===!0||zt)&&n.has("WEBGL_multi_draw"),rendererExtensionParallelShaderCompile:n.has("KHR_parallel_shader_compile"),customProgramCacheKey:b.customProgramCacheKey()};return Pe.vertexUv1s=c.has(1),Pe.vertexUv2s=c.has(2),Pe.vertexUv3s=c.has(3),c.clear(),Pe}function d(b){let w=[];if(b.shaderID?w.push(b.shaderID):(w.push(b.customVertexShaderID),w.push(b.customFragmentShaderID)),b.defines!==void 0)for(let R in b.defines)w.push(R),w.push(b.defines[R]);return b.isRawShaderMaterial===!1&&(y(w,b),_(w,b),w.push(i.outputColorSpace)),w.push(b.customProgramCacheKey),w.join()}function y(b,w){b.push(w.precision),b.push(w.outputColorSpace),b.push(w.envMapMode),b.push(w.envMapCubeUVHeight),b.push(w.mapUv),b.push(w.alphaMapUv),b.push(w.lightMapUv),b.push(w.aoMapUv),b.push(w.bumpMapUv),b.push(w.normalMapUv),b.push(w.displacementMapUv),b.push(w.emissiveMapUv),b.push(w.metalnessMapUv),b.push(w.roughnessMapUv),b.push(w.anisotropyMapUv),b.push(w.clearcoatMapUv),b.push(w.clearcoatNormalMapUv),b.push(w.clearcoatRoughnessMapUv),b.push(w.iridescenceMapUv),b.push(w.iridescenceThicknessMapUv),b.push(w.sheenColorMapUv),b.push(w.sheenRoughnessMapUv),b.push(w.specularMapUv),b.push(w.specularColorMapUv),b.push(w.specularIntensityMapUv),b.push(w.transmissionMapUv),b.push(w.thicknessMapUv),b.push(w.combine),b.push(w.fogExp2),b.push(w.sizeAttenuation),b.push(w.morphTargetsCount),b.push(w.morphAttributeCount),b.push(w.numDirLights),b.push(w.numPointLights),b.push(w.numSpotLights),b.push(w.numSpotLightMaps),b.push(w.numHemiLights),b.push(w.numRectAreaLights),b.push(w.numDirLightShadows),b.push(w.numPointLightShadows),b.push(w.numSpotLightShadows),b.push(w.numSpotLightShadowsWithMaps),b.push(w.numLightProbes),b.push(w.shadowMapType),b.push(w.toneMapping),b.push(w.numClippingPlanes),b.push(w.numClipIntersection),b.push(w.depthPacking)}function _(b,w){o.disableAll(),w.supportsVertexTextures&&o.enable(0),w.instancing&&o.enable(1),w.instancingColor&&o.enable(2),w.instancingMorph&&o.enable(3),w.matcap&&o.enable(4),w.envMap&&o.enable(5),w.normalMapObjectSpace&&o.enable(6),w.normalMapTangentSpace&&o.enable(7),w.clearcoat&&o.enable(8),w.iridescence&&o.enable(9),w.alphaTest&&o.enable(10),w.vertexColors&&o.enable(11),w.vertexAlphas&&o.enable(12),w.vertexUv1s&&o.enable(13),w.vertexUv2s&&o.enable(14),w.vertexUv3s&&o.enable(15),w.vertexTangents&&o.enable(16),w.anisotropy&&o.enable(17),w.alphaHash&&o.enable(18),w.batching&&o.enable(19),w.dispersion&&o.enable(20),w.batchingColor&&o.enable(21),b.push(o.mask),o.disableAll(),w.fog&&o.enable(0),w.useFog&&o.enable(1),w.flatShading&&o.enable(2),w.logarithmicDepthBuffer&&o.enable(3),w.reverseDepthBuffer&&o.enable(4),w.skinning&&o.enable(5),w.morphTargets&&o.enable(6),w.morphNormals&&o.enable(7),w.morphColors&&o.enable(8),w.premultipliedAlpha&&o.enable(9),w.shadowMapEnabled&&o.enable(10),w.doubleSided&&o.enable(11),w.flipSided&&o.enable(12),w.useDepthPacking&&o.enable(13),w.dithering&&o.enable(14),w.transmission&&o.enable(15),w.sheen&&o.enable(16),w.opaque&&o.enable(17),w.pointsUvs&&o.enable(18),w.decodeVideoTexture&&o.enable(19),w.decodeVideoTextureEmissive&&o.enable(20),w.alphaToCoverage&&o.enable(21),b.push(o.mask)}function x(b){let w=g[b.type],R;if(w){let L=dn[w];R=Jf.clone(L.uniforms)}else R=b.uniforms;return R}function P(b,w){let R;for(let L=0,O=h.length;L<O;L++){let B=h[L];if(B.cacheKey===w){R=B,++R.usedTimes;break}}return R===void 0&&(R=new rg(i,w,b,r),h.push(R)),R}function E(b){if(--b.usedTimes===0){let w=h.indexOf(b);h[w]=h[h.length-1],h.pop(),b.destroy()}}function A(b){l.remove(b)}function C(){l.dispose()}return{getParameters:m,getProgramCacheKey:d,getUniforms:x,acquireProgram:P,releaseProgram:E,releaseShaderCache:A,programs:h,dispose:C}}function lg(){let i=new WeakMap;function t(a){return i.has(a)}function e(a){let o=i.get(a);return o===void 0&&(o={},i.set(a,o)),o}function n(a){i.delete(a)}function s(a,o,l){i.get(a)[o]=l}function r(){i=new WeakMap}return{has:t,get:e,remove:n,update:s,dispose:r}}function cg(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.material.id!==t.material.id?i.material.id-t.material.id:i.z!==t.z?i.z-t.z:i.id-t.id}function ah(i,t){return i.groupOrder!==t.groupOrder?i.groupOrder-t.groupOrder:i.renderOrder!==t.renderOrder?i.renderOrder-t.renderOrder:i.z!==t.z?t.z-i.z:i.id-t.id}function oh(){let i=[],t=0,e=[],n=[],s=[];function r(){t=0,e.length=0,n.length=0,s.length=0}function a(u,f,p,g,v,m){let d=i[t];return d===void 0?(d={id:u.id,object:u,geometry:f,material:p,groupOrder:g,renderOrder:u.renderOrder,z:v,group:m},i[t]=d):(d.id=u.id,d.object=u,d.geometry=f,d.material=p,d.groupOrder=g,d.renderOrder=u.renderOrder,d.z=v,d.group=m),t++,d}function o(u,f,p,g,v,m){let d=a(u,f,p,g,v,m);p.transmission>0?n.push(d):p.transparent===!0?s.push(d):e.push(d)}function l(u,f,p,g,v,m){let d=a(u,f,p,g,v,m);p.transmission>0?n.unshift(d):p.transparent===!0?s.unshift(d):e.unshift(d)}function c(u,f){e.length>1&&e.sort(u||cg),n.length>1&&n.sort(f||ah),s.length>1&&s.sort(f||ah)}function h(){for(let u=t,f=i.length;u<f;u++){let p=i[u];if(p.id===null)break;p.id=null,p.object=null,p.geometry=null,p.material=null,p.group=null}}return{opaque:e,transmissive:n,transparent:s,init:r,push:o,unshift:l,finish:h,sort:c}}function hg(){let i=new WeakMap;function t(n,s){let r=i.get(n),a;return r===void 0?(a=new oh,i.set(n,[a])):s>=r.length?(a=new oh,r.push(a)):a=r[s],a}function e(){i=new WeakMap}return{get:t,dispose:e}}function ug(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={direction:new D,color:new Bt};break;case"SpotLight":e={position:new D,direction:new D,color:new Bt,distance:0,coneCos:0,penumbraCos:0,decay:0};break;case"PointLight":e={position:new D,color:new Bt,distance:0,decay:0};break;case"HemisphereLight":e={direction:new D,skyColor:new Bt,groundColor:new Bt};break;case"RectAreaLight":e={color:new Bt,position:new D,halfWidth:new D,halfHeight:new D};break}return i[t.id]=e,e}}}function fg(){let i={};return{get:function(t){if(i[t.id]!==void 0)return i[t.id];let e;switch(t.type){case"DirectionalLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"SpotLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt};break;case"PointLight":e={shadowIntensity:1,shadowBias:0,shadowNormalBias:0,shadowRadius:1,shadowMapSize:new jt,shadowCameraNear:1,shadowCameraFar:1e3};break}return i[t.id]=e,e}}}var dg=0;function pg(i,t){return(t.castShadow?2:0)-(i.castShadow?2:0)+(t.map?1:0)-(i.map?1:0)}function mg(i){let t=new ug,e=fg(),n={version:0,hash:{directionalLength:-1,pointLength:-1,spotLength:-1,rectAreaLength:-1,hemiLength:-1,numDirectionalShadows:-1,numPointShadows:-1,numSpotShadows:-1,numSpotMaps:-1,numLightProbes:-1},ambient:[0,0,0],probe:[],directional:[],directionalShadow:[],directionalShadowMap:[],directionalShadowMatrix:[],spot:[],spotLightMap:[],spotShadow:[],spotShadowMap:[],spotLightMatrix:[],rectArea:[],rectAreaLTC1:null,rectAreaLTC2:null,point:[],pointShadow:[],pointShadowMap:[],pointShadowMatrix:[],hemi:[],numSpotLightShadowsWithMaps:0,numLightProbes:0};for(let c=0;c<9;c++)n.probe.push(new D);let s=new D,r=new ne,a=new ne;function o(c){let h=0,u=0,f=0;for(let b=0;b<9;b++)n.probe[b].set(0,0,0);let p=0,g=0,v=0,m=0,d=0,y=0,_=0,x=0,P=0,E=0,A=0;c.sort(pg);for(let b=0,w=c.length;b<w;b++){let R=c[b],L=R.color,O=R.intensity,B=R.distance,G=R.shadow&&R.shadow.map?R.shadow.map.texture:null;if(R.isAmbientLight)h+=L.r*O,u+=L.g*O,f+=L.b*O;else if(R.isLightProbe){for(let V=0;V<9;V++)n.probe[V].addScaledVector(R.sh.coefficients[V],O);A++}else if(R.isDirectionalLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),R.castShadow){let nt=R.shadow,X=e.get(R);X.shadowIntensity=nt.intensity,X.shadowBias=nt.bias,X.shadowNormalBias=nt.normalBias,X.shadowRadius=nt.radius,X.shadowMapSize=nt.mapSize,n.directionalShadow[p]=X,n.directionalShadowMap[p]=G,n.directionalShadowMatrix[p]=R.shadow.matrix,y++}n.directional[p]=V,p++}else if(R.isSpotLight){let V=t.get(R);V.position.setFromMatrixPosition(R.matrixWorld),V.color.copy(L).multiplyScalar(O),V.distance=B,V.coneCos=Math.cos(R.angle),V.penumbraCos=Math.cos(R.angle*(1-R.penumbra)),V.decay=R.decay,n.spot[v]=V;let nt=R.shadow;if(R.map&&(n.spotLightMap[P]=R.map,P++,nt.updateMatrices(R),R.castShadow&&E++),n.spotLightMatrix[v]=nt.matrix,R.castShadow){let X=e.get(R);X.shadowIntensity=nt.intensity,X.shadowBias=nt.bias,X.shadowNormalBias=nt.normalBias,X.shadowRadius=nt.radius,X.shadowMapSize=nt.mapSize,n.spotShadow[v]=X,n.spotShadowMap[v]=G,x++}v++}else if(R.isRectAreaLight){let V=t.get(R);V.color.copy(L).multiplyScalar(O),V.halfWidth.set(R.width*.5,0,0),V.halfHeight.set(0,R.height*.5,0),n.rectArea[m]=V,m++}else if(R.isPointLight){let V=t.get(R);if(V.color.copy(R.color).multiplyScalar(R.intensity),V.distance=R.distance,V.decay=R.decay,R.castShadow){let nt=R.shadow,X=e.get(R);X.shadowIntensity=nt.intensity,X.shadowBias=nt.bias,X.shadowNormalBias=nt.normalBias,X.shadowRadius=nt.radius,X.shadowMapSize=nt.mapSize,X.shadowCameraNear=nt.camera.near,X.shadowCameraFar=nt.camera.far,n.pointShadow[g]=X,n.pointShadowMap[g]=G,n.pointShadowMatrix[g]=R.shadow.matrix,_++}n.point[g]=V,g++}else if(R.isHemisphereLight){let V=t.get(R);V.skyColor.copy(R.color).multiplyScalar(O),V.groundColor.copy(R.groundColor).multiplyScalar(O),n.hemi[d]=V,d++}}m>0&&(i.has("OES_texture_float_linear")===!0?(n.rectAreaLTC1=ht.LTC_FLOAT_1,n.rectAreaLTC2=ht.LTC_FLOAT_2):(n.rectAreaLTC1=ht.LTC_HALF_1,n.rectAreaLTC2=ht.LTC_HALF_2)),n.ambient[0]=h,n.ambient[1]=u,n.ambient[2]=f;let C=n.hash;(C.directionalLength!==p||C.pointLength!==g||C.spotLength!==v||C.rectAreaLength!==m||C.hemiLength!==d||C.numDirectionalShadows!==y||C.numPointShadows!==_||C.numSpotShadows!==x||C.numSpotMaps!==P||C.numLightProbes!==A)&&(n.directional.length=p,n.spot.length=v,n.rectArea.length=m,n.point.length=g,n.hemi.length=d,n.directionalShadow.length=y,n.directionalShadowMap.length=y,n.pointShadow.length=_,n.pointShadowMap.length=_,n.spotShadow.length=x,n.spotShadowMap.length=x,n.directionalShadowMatrix.length=y,n.pointShadowMatrix.length=_,n.spotLightMatrix.length=x+P-E,n.spotLightMap.length=P,n.numSpotLightShadowsWithMaps=E,n.numLightProbes=A,C.directionalLength=p,C.pointLength=g,C.spotLength=v,C.rectAreaLength=m,C.hemiLength=d,C.numDirectionalShadows=y,C.numPointShadows=_,C.numSpotShadows=x,C.numSpotMaps=P,C.numLightProbes=A,n.version=dg++)}function l(c,h){let u=0,f=0,p=0,g=0,v=0,m=h.matrixWorldInverse;for(let d=0,y=c.length;d<y;d++){let _=c[d];if(_.isDirectionalLight){let x=n.directional[u];x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),u++}else if(_.isSpotLight){let x=n.spot[p];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),x.direction.setFromMatrixPosition(_.matrixWorld),s.setFromMatrixPosition(_.target.matrixWorld),x.direction.sub(s),x.direction.transformDirection(m),p++}else if(_.isRectAreaLight){let x=n.rectArea[g];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),a.identity(),r.copy(_.matrixWorld),r.premultiply(m),a.extractRotation(r),x.halfWidth.set(_.width*.5,0,0),x.halfHeight.set(0,_.height*.5,0),x.halfWidth.applyMatrix4(a),x.halfHeight.applyMatrix4(a),g++}else if(_.isPointLight){let x=n.point[f];x.position.setFromMatrixPosition(_.matrixWorld),x.position.applyMatrix4(m),f++}else if(_.isHemisphereLight){let x=n.hemi[v];x.direction.setFromMatrixPosition(_.matrixWorld),x.direction.transformDirection(m),v++}}}return{setup:o,setupView:l,state:n}}function lh(i){let t=new mg(i),e=[],n=[];function s(h){c.camera=h,e.length=0,n.length=0}function r(h){e.push(h)}function a(h){n.push(h)}function o(){t.setup(e)}function l(h){t.setupView(e,h)}let c={lightsArray:e,shadowsArray:n,camera:null,lights:t,transmissionRenderTarget:{}};return{init:s,state:c,setupLights:o,setupLightsView:l,pushLight:r,pushShadow:a}}function gg(i){let t=new WeakMap;function e(s,r=0){let a=t.get(s),o;return a===void 0?(o=new lh(i),t.set(s,[o])):r>=a.length?(o=new lh(i),a.push(o)):o=a[r],o}function n(){t=new WeakMap}return{get:e,dispose:n}}var nl=class extends ss{static get type(){return"MeshDepthMaterial"}constructor(t){super(),this.isMeshDepthMaterial=!0,this.depthPacking=wf,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.wireframe=!1,this.wireframeLinewidth=1,this.setValues(t)}copy(t){return super.copy(t),this.depthPacking=t.depthPacking,this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this.wireframe=t.wireframe,this.wireframeLinewidth=t.wireframeLinewidth,this}},il=class extends ss{static get type(){return"MeshDistanceMaterial"}constructor(t){super(),this.isMeshDistanceMaterial=!0,this.map=null,this.alphaMap=null,this.displacementMap=null,this.displacementScale=1,this.displacementBias=0,this.setValues(t)}copy(t){return super.copy(t),this.map=t.map,this.alphaMap=t.alphaMap,this.displacementMap=t.displacementMap,this.displacementScale=t.displacementScale,this.displacementBias=t.displacementBias,this}},vg=`void main() {
	gl_Position = vec4( position, 1.0 );
}`,xg=`uniform sampler2D shadow_pass;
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
}`;function yg(i,t,e){let n=new zr,s=new jt,r=new jt,a=new xe,o=new nl({depthPacking:bf}),l=new il,c={},h=e.maxTextureSize,u={[jn]:Ne,[Ne]:jn,[me]:me},f=new Qt({defines:{VSM_SAMPLES:8},uniforms:{shadow_pass:{value:null},resolution:{value:new jt},radius:{value:4}},vertexShader:vg,fragmentShader:xg}),p=f.clone();p.defines.HORIZONTAL_PASS=1;let g=new ye;g.setAttribute("position",new de(new Float32Array([-1,-1,.5,3,-1,.5,-1,3,.5]),3));let v=new Jt(g,f),m=this;this.enabled=!1,this.autoUpdate=!0,this.needsUpdate=!1,this.type=hh;let d=this.type;this.render=function(E,A,C){if(m.enabled===!1||m.autoUpdate===!1&&m.needsUpdate===!1||E.length===0)return;let b=i.getRenderTarget(),w=i.getActiveCubeFace(),R=i.getActiveMipmapLevel(),L=i.state;L.setBlending(Kn),L.buffers.color.setClear(1,1,1,1),L.buffers.depth.setTest(!0),L.setScissorTest(!1);let O=d!==Tn&&this.type===Tn,B=d===Tn&&this.type!==Tn;for(let G=0,V=E.length;G<V;G++){let nt=E[G],X=nt.shadow;if(X===void 0){console.warn("THREE.WebGLShadowMap:",nt,"has no shadow.");continue}if(X.autoUpdate===!1&&X.needsUpdate===!1)continue;s.copy(X.mapSize);let rt=X.getFrameExtents();if(s.multiply(rt),r.copy(X.mapSize),(s.x>h||s.y>h)&&(s.x>h&&(r.x=Math.floor(h/rt.x),s.x=r.x*rt.x,X.mapSize.x=r.x),s.y>h&&(r.y=Math.floor(h/rt.y),s.y=r.y*rt.y,X.mapSize.y=r.y)),X.map===null||O===!0||B===!0){let At=this.type!==Tn?{minFilter:we,magFilter:we}:{};X.map!==null&&X.map.dispose(),X.map=new Re(s.x,s.y,At),X.map.texture.name=nt.name+".shadowMap",X.camera.updateProjectionMatrix()}i.setRenderTarget(X.map),i.clear();let ot=X.getViewportCount();for(let At=0;At<ot;At++){let Nt=X.getViewport(At);a.set(r.x*Nt.x,r.y*Nt.y,r.x*Nt.z,r.y*Nt.w),L.viewport(a),X.updateMatrices(nt,At),n=X.getFrustum(),x(A,C,X.camera,nt,this.type)}X.isPointLightShadow!==!0&&this.type===Tn&&y(X,C),X.needsUpdate=!1}d=this.type,m.needsUpdate=!1,i.setRenderTarget(b,w,R)};function y(E,A){let C=t.update(v);f.defines.VSM_SAMPLES!==E.blurSamples&&(f.defines.VSM_SAMPLES=E.blurSamples,p.defines.VSM_SAMPLES=E.blurSamples,f.needsUpdate=!0,p.needsUpdate=!0),E.mapPass===null&&(E.mapPass=new Re(s.x,s.y)),f.uniforms.shadow_pass.value=E.map.texture,f.uniforms.resolution.value=E.mapSize,f.uniforms.radius.value=E.radius,i.setRenderTarget(E.mapPass),i.clear(),i.renderBufferDirect(A,null,C,f,v,null),p.uniforms.shadow_pass.value=E.mapPass.texture,p.uniforms.resolution.value=E.mapSize,p.uniforms.radius.value=E.radius,i.setRenderTarget(E.map),i.clear(),i.renderBufferDirect(A,null,C,p,v,null)}function _(E,A,C,b){let w=null,R=C.isPointLight===!0?E.customDistanceMaterial:E.customDepthMaterial;if(R!==void 0)w=R;else if(w=C.isPointLight===!0?l:o,i.localClippingEnabled&&A.clipShadows===!0&&Array.isArray(A.clippingPlanes)&&A.clippingPlanes.length!==0||A.displacementMap&&A.displacementScale!==0||A.alphaMap&&A.alphaTest>0||A.map&&A.alphaTest>0){let L=w.uuid,O=A.uuid,B=c[L];B===void 0&&(B={},c[L]=B);let G=B[O];G===void 0&&(G=w.clone(),B[O]=G,A.addEventListener("dispose",P)),w=G}if(w.visible=A.visible,w.wireframe=A.wireframe,b===Tn?w.side=A.shadowSide!==null?A.shadowSide:A.side:w.side=A.shadowSide!==null?A.shadowSide:u[A.side],w.alphaMap=A.alphaMap,w.alphaTest=A.alphaTest,w.map=A.map,w.clipShadows=A.clipShadows,w.clippingPlanes=A.clippingPlanes,w.clipIntersection=A.clipIntersection,w.displacementMap=A.displacementMap,w.displacementScale=A.displacementScale,w.displacementBias=A.displacementBias,w.wireframeLinewidth=A.wireframeLinewidth,w.linewidth=A.linewidth,C.isPointLight===!0&&w.isMeshDistanceMaterial===!0){let L=i.properties.get(w);L.light=C}return w}function x(E,A,C,b,w){if(E.visible===!1)return;if(E.layers.test(A.layers)&&(E.isMesh||E.isLine||E.isPoints)&&(E.castShadow||E.receiveShadow&&w===Tn)&&(!E.frustumCulled||n.intersectsObject(E))){E.modelViewMatrix.multiplyMatrices(C.matrixWorldInverse,E.matrixWorld);let O=t.update(E),B=E.material;if(Array.isArray(B)){let G=O.groups;for(let V=0,nt=G.length;V<nt;V++){let X=G[V],rt=B[X.materialIndex];if(rt&&rt.visible){let ot=_(E,rt,b,w);E.onBeforeShadow(i,E,A,C,O,ot,X),i.renderBufferDirect(C,null,O,ot,E,X),E.onAfterShadow(i,E,A,C,O,ot,X)}}}else if(B.visible){let G=_(E,B,b,w);E.onBeforeShadow(i,E,A,C,O,G,null),i.renderBufferDirect(C,null,O,G,E,null),E.onAfterShadow(i,E,A,C,O,G,null)}}let L=E.children;for(let O=0,B=L.length;O<B;O++)x(L[O],A,C,b,w)}function P(E){E.target.removeEventListener("dispose",P);for(let C in c){let b=c[C],w=E.target.uuid;w in b&&(b[w].dispose(),delete b[w])}}}var _g={[so]:ro,[ao]:co,[oo]:ho,[Qi]:lo,[ro]:so,[co]:ao,[ho]:oo,[lo]:Qi};function Mg(i,t){function e(){let N=!1,ft=new xe,Y=null,tt=new xe(0,0,0,0);return{setMask:function(vt){Y!==vt&&!N&&(i.colorMask(vt,vt,vt,vt),Y=vt)},setLocked:function(vt){N=vt},setClear:function(vt,pt,Gt,ge,Pe){Pe===!0&&(vt*=ge,pt*=ge,Gt*=ge),ft.set(vt,pt,Gt,ge),tt.equals(ft)===!1&&(i.clearColor(vt,pt,Gt,ge),tt.copy(ft))},reset:function(){N=!1,Y=null,tt.set(-1,0,0,0)}}}function n(){let N=!1,ft=!1,Y=null,tt=null,vt=null;return{setReversed:function(pt){if(ft!==pt){let Gt=t.get("EXT_clip_control");ft?Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.ZERO_TO_ONE_EXT):Gt.clipControlEXT(Gt.LOWER_LEFT_EXT,Gt.NEGATIVE_ONE_TO_ONE_EXT);let ge=vt;vt=null,this.setClear(ge)}ft=pt},getReversed:function(){return ft},setTest:function(pt){pt?$(i.DEPTH_TEST):yt(i.DEPTH_TEST)},setMask:function(pt){Y!==pt&&!N&&(i.depthMask(pt),Y=pt)},setFunc:function(pt){if(ft&&(pt=_g[pt]),tt!==pt){switch(pt){case so:i.depthFunc(i.NEVER);break;case ro:i.depthFunc(i.ALWAYS);break;case ao:i.depthFunc(i.LESS);break;case Qi:i.depthFunc(i.LEQUAL);break;case oo:i.depthFunc(i.EQUAL);break;case lo:i.depthFunc(i.GEQUAL);break;case co:i.depthFunc(i.GREATER);break;case ho:i.depthFunc(i.NOTEQUAL);break;default:i.depthFunc(i.LEQUAL)}tt=pt}},setLocked:function(pt){N=pt},setClear:function(pt){vt!==pt&&(ft&&(pt=1-pt),i.clearDepth(pt),vt=pt)},reset:function(){N=!1,Y=null,tt=null,vt=null,ft=!1}}}function s(){let N=!1,ft=null,Y=null,tt=null,vt=null,pt=null,Gt=null,ge=null,Pe=null;return{setTest:function(oe){N||(oe?$(i.STENCIL_TEST):yt(i.STENCIL_TEST))},setMask:function(oe){ft!==oe&&!N&&(i.stencilMask(oe),ft=oe)},setFunc:function(oe,nn,yn){(Y!==oe||tt!==nn||vt!==yn)&&(i.stencilFunc(oe,nn,yn),Y=oe,tt=nn,vt=yn)},setOp:function(oe,nn,yn){(pt!==oe||Gt!==nn||ge!==yn)&&(i.stencilOp(oe,nn,yn),pt=oe,Gt=nn,ge=yn)},setLocked:function(oe){N=oe},setClear:function(oe){Pe!==oe&&(i.clearStencil(oe),Pe=oe)},reset:function(){N=!1,ft=null,Y=null,tt=null,vt=null,pt=null,Gt=null,ge=null,Pe=null}}}let r=new e,a=new n,o=new s,l=new WeakMap,c=new WeakMap,h={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,y=null,_=null,x=null,P=null,E=null,A=new Bt(0,0,0),C=0,b=!1,w=null,R=null,L=null,O=null,B=null,G=i.getParameter(i.MAX_COMBINED_TEXTURE_IMAGE_UNITS),V=!1,nt=0,X=i.getParameter(i.VERSION);X.indexOf("WebGL")!==-1?(nt=parseFloat(/^WebGL (\d)/.exec(X)[1]),V=nt>=1):X.indexOf("OpenGL ES")!==-1&&(nt=parseFloat(/^OpenGL ES (\d)/.exec(X)[1]),V=nt>=2);let rt=null,ot={},At=i.getParameter(i.SCISSOR_BOX),Nt=i.getParameter(i.VIEWPORT),Lt=new xe().fromArray(At),W=new xe().fromArray(Nt);function Q(N,ft,Y,tt){let vt=new Uint8Array(4),pt=i.createTexture();i.bindTexture(N,pt),i.texParameteri(N,i.TEXTURE_MIN_FILTER,i.NEAREST),i.texParameteri(N,i.TEXTURE_MAG_FILTER,i.NEAREST);for(let Gt=0;Gt<Y;Gt++)N===i.TEXTURE_3D||N===i.TEXTURE_2D_ARRAY?i.texImage3D(ft,0,i.RGBA,1,1,tt,0,i.RGBA,i.UNSIGNED_BYTE,vt):i.texImage2D(ft+Gt,0,i.RGBA,1,1,0,i.RGBA,i.UNSIGNED_BYTE,vt);return pt}let ut={};ut[i.TEXTURE_2D]=Q(i.TEXTURE_2D,i.TEXTURE_2D,1),ut[i.TEXTURE_CUBE_MAP]=Q(i.TEXTURE_CUBE_MAP,i.TEXTURE_CUBE_MAP_POSITIVE_X,6),ut[i.TEXTURE_2D_ARRAY]=Q(i.TEXTURE_2D_ARRAY,i.TEXTURE_2D_ARRAY,1,1),ut[i.TEXTURE_3D]=Q(i.TEXTURE_3D,i.TEXTURE_3D,1,1),r.setClear(0,0,0,1),a.setClear(1),o.setClear(0),$(i.DEPTH_TEST),a.setFunc(Qi),lt(!1),_t(uc),$(i.CULL_FACE),I(Kn);function $(N){h[N]!==!0&&(i.enable(N),h[N]=!0)}function yt(N){h[N]!==!1&&(i.disable(N),h[N]=!1)}function Mt(N,ft){return u[N]!==ft?(i.bindFramebuffer(N,ft),u[N]=ft,N===i.DRAW_FRAMEBUFFER&&(u[i.FRAMEBUFFER]=ft),N===i.FRAMEBUFFER&&(u[i.DRAW_FRAMEBUFFER]=ft),!0):!1}function zt(N,ft){let Y=p,tt=!1;if(N){Y=f.get(ft),Y===void 0&&(Y=[],f.set(ft,Y));let vt=N.textures;if(Y.length!==vt.length||Y[0]!==i.COLOR_ATTACHMENT0){for(let pt=0,Gt=vt.length;pt<Gt;pt++)Y[pt]=i.COLOR_ATTACHMENT0+pt;Y.length=vt.length,tt=!0}}else Y[0]!==i.BACK&&(Y[0]=i.BACK,tt=!0);tt&&i.drawBuffers(Y)}function $t(N){return g!==N?(i.useProgram(N),g=N,!0):!1}let gt={[yi]:i.FUNC_ADD,[$u]:i.FUNC_SUBTRACT,[Zu]:i.FUNC_REVERSE_SUBTRACT};gt[Ku]=i.MIN,gt[Ju]=i.MAX;let Ut={[ju]:i.ZERO,[Qu]:i.ONE,[tf]:i.SRC_COLOR,[no]:i.SRC_ALPHA,[of]:i.SRC_ALPHA_SATURATE,[rf]:i.DST_COLOR,[nf]:i.DST_ALPHA,[ef]:i.ONE_MINUS_SRC_COLOR,[io]:i.ONE_MINUS_SRC_ALPHA,[af]:i.ONE_MINUS_DST_COLOR,[sf]:i.ONE_MINUS_DST_ALPHA,[lf]:i.CONSTANT_COLOR,[cf]:i.ONE_MINUS_CONSTANT_COLOR,[hf]:i.CONSTANT_ALPHA,[uf]:i.ONE_MINUS_CONSTANT_ALPHA};function I(N,ft,Y,tt,vt,pt,Gt,ge,Pe,oe){if(N===Kn){v===!0&&(yt(i.BLEND),v=!1);return}if(v===!1&&($(i.BLEND),v=!0),N!==Yu){if(N!==m||oe!==b){if((d!==yi||x!==yi)&&(i.blendEquation(i.FUNC_ADD),d=yi,x=yi),oe)switch(N){case Zi:i.blendFuncSeparate(i.ONE,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ps:i.blendFunc(i.ONE,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFuncSeparate(i.ZERO,i.SRC_COLOR,i.ZERO,i.SRC_ALPHA);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}else switch(N){case Zi:i.blendFuncSeparate(i.SRC_ALPHA,i.ONE_MINUS_SRC_ALPHA,i.ONE,i.ONE_MINUS_SRC_ALPHA);break;case Ps:i.blendFunc(i.SRC_ALPHA,i.ONE);break;case fc:i.blendFuncSeparate(i.ZERO,i.ONE_MINUS_SRC_COLOR,i.ZERO,i.ONE);break;case dc:i.blendFunc(i.ZERO,i.SRC_COLOR);break;default:console.error("THREE.WebGLState: Invalid blending: ",N);break}y=null,_=null,P=null,E=null,A.set(0,0,0),C=0,m=N,b=oe}return}vt=vt||ft,pt=pt||Y,Gt=Gt||tt,(ft!==d||vt!==x)&&(i.blendEquationSeparate(gt[ft],gt[vt]),d=ft,x=vt),(Y!==y||tt!==_||pt!==P||Gt!==E)&&(i.blendFuncSeparate(Ut[Y],Ut[tt],Ut[pt],Ut[Gt]),y=Y,_=tt,P=pt,E=Gt),(ge.equals(A)===!1||Pe!==C)&&(i.blendColor(ge.r,ge.g,ge.b,Pe),A.copy(ge),C=Pe),m=N,b=!1}function Zt(N,ft){N.side===me?yt(i.CULL_FACE):$(i.CULL_FACE);let Y=N.side===Ne;ft&&(Y=!Y),lt(Y),N.blending===Zi&&N.transparent===!1?I(Kn):I(N.blending,N.blendEquation,N.blendSrc,N.blendDst,N.blendEquationAlpha,N.blendSrcAlpha,N.blendDstAlpha,N.blendColor,N.blendAlpha,N.premultipliedAlpha),a.setFunc(N.depthFunc),a.setTest(N.depthTest),a.setMask(N.depthWrite),r.setMask(N.colorWrite);let tt=N.stencilWrite;o.setTest(tt),tt&&(o.setMask(N.stencilWriteMask),o.setFunc(N.stencilFunc,N.stencilRef,N.stencilFuncMask),o.setOp(N.stencilFail,N.stencilZFail,N.stencilZPass)),It(N.polygonOffset,N.polygonOffsetFactor,N.polygonOffsetUnits),N.alphaToCoverage===!0?$(i.SAMPLE_ALPHA_TO_COVERAGE):yt(i.SAMPLE_ALPHA_TO_COVERAGE)}function lt(N){w!==N&&(N?i.frontFace(i.CW):i.frontFace(i.CCW),w=N)}function _t(N){N!==Wu?($(i.CULL_FACE),N!==R&&(N===uc?i.cullFace(i.BACK):N===Xu?i.cullFace(i.FRONT):i.cullFace(i.FRONT_AND_BACK))):yt(i.CULL_FACE),R=N}function ct(N){N!==L&&(V&&i.lineWidth(N),L=N)}function It(N,ft,Y){N?($(i.POLYGON_OFFSET_FILL),(O!==ft||B!==Y)&&(i.polygonOffset(ft,Y),O=ft,B=Y)):yt(i.POLYGON_OFFSET_FILL)}function wt(N){N?$(i.SCISSOR_TEST):yt(i.SCISSOR_TEST)}function T(N){N===void 0&&(N=i.TEXTURE0+G-1),rt!==N&&(i.activeTexture(N),rt=N)}function M(N,ft,Y){Y===void 0&&(rt===null?Y=i.TEXTURE0+G-1:Y=rt);let tt=ot[Y];tt===void 0&&(tt={type:void 0,texture:void 0},ot[Y]=tt),(tt.type!==N||tt.texture!==ft)&&(rt!==Y&&(i.activeTexture(Y),rt=Y),i.bindTexture(N,ft||ut[N]),tt.type=N,tt.texture=ft)}function z(){let N=ot[rt];N!==void 0&&N.type!==void 0&&(i.bindTexture(N.type,null),N.type=void 0,N.texture=void 0)}function K(){try{i.compressedTexImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function J(){try{i.compressedTexImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Z(){try{i.texSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function bt(){try{i.texSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function at(){try{i.compressedTexSubImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function dt(){try{i.compressedTexSubImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Kt(){try{i.texStorage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function it(){try{i.texStorage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function St(){try{i.texImage2D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ot(){try{i.texImage3D.apply(i,arguments)}catch(N){console.error("THREE.WebGLState:",N)}}function Ht(N){Lt.equals(N)===!1&&(i.scissor(N.x,N.y,N.z,N.w),Lt.copy(N))}function Et(N){W.equals(N)===!1&&(i.viewport(N.x,N.y,N.z,N.w),W.copy(N))}function te(N,ft){let Y=c.get(ft);Y===void 0&&(Y=new WeakMap,c.set(ft,Y));let tt=Y.get(N);tt===void 0&&(tt=i.getUniformBlockIndex(ft,N.name),Y.set(N,tt))}function qt(N,ft){let tt=c.get(ft).get(N);l.get(ft)!==tt&&(i.uniformBlockBinding(ft,tt,N.__bindingPointIndex),l.set(ft,tt))}function ce(){i.disable(i.BLEND),i.disable(i.CULL_FACE),i.disable(i.DEPTH_TEST),i.disable(i.POLYGON_OFFSET_FILL),i.disable(i.SCISSOR_TEST),i.disable(i.STENCIL_TEST),i.disable(i.SAMPLE_ALPHA_TO_COVERAGE),i.blendEquation(i.FUNC_ADD),i.blendFunc(i.ONE,i.ZERO),i.blendFuncSeparate(i.ONE,i.ZERO,i.ONE,i.ZERO),i.blendColor(0,0,0,0),i.colorMask(!0,!0,!0,!0),i.clearColor(0,0,0,0),i.depthMask(!0),i.depthFunc(i.LESS),a.setReversed(!1),i.clearDepth(1),i.stencilMask(4294967295),i.stencilFunc(i.ALWAYS,0,4294967295),i.stencilOp(i.KEEP,i.KEEP,i.KEEP),i.clearStencil(0),i.cullFace(i.BACK),i.frontFace(i.CCW),i.polygonOffset(0,0),i.activeTexture(i.TEXTURE0),i.bindFramebuffer(i.FRAMEBUFFER,null),i.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),i.bindFramebuffer(i.READ_FRAMEBUFFER,null),i.useProgram(null),i.lineWidth(1),i.scissor(0,0,i.canvas.width,i.canvas.height),i.viewport(0,0,i.canvas.width,i.canvas.height),h={},rt=null,ot={},u={},f=new WeakMap,p=[],g=null,v=!1,m=null,d=null,y=null,_=null,x=null,P=null,E=null,A=new Bt(0,0,0),C=0,b=!1,w=null,R=null,L=null,O=null,B=null,Lt.set(0,0,i.canvas.width,i.canvas.height),W.set(0,0,i.canvas.width,i.canvas.height),r.reset(),a.reset(),o.reset()}return{buffers:{color:r,depth:a,stencil:o},enable:$,disable:yt,bindFramebuffer:Mt,drawBuffers:zt,useProgram:$t,setBlending:I,setMaterial:Zt,setFlipSided:lt,setCullFace:_t,setLineWidth:ct,setPolygonOffset:It,setScissorTest:wt,activeTexture:T,bindTexture:M,unbindTexture:z,compressedTexImage2D:K,compressedTexImage3D:J,texImage2D:St,texImage3D:Ot,updateUBOMapping:te,uniformBlockBinding:qt,texStorage2D:Kt,texStorage3D:it,texSubImage2D:Z,texSubImage3D:bt,compressedTexSubImage2D:at,compressedTexSubImage3D:dt,scissor:Ht,viewport:Et,reset:ce}}function ch(i,t,e,n){let s=wg(n);switch(e){case gh:return i*t;case xh:return i*t;case yh:return i*t*2;case _h:return i*t/s.components*s.byteLength;case wl:return i*t/s.components*s.byteLength;case Mh:return i*t*2/s.components*s.byteLength;case bl:return i*t*2/s.components*s.byteLength;case vh:return i*t*3/s.components*s.byteLength;case ln:return i*t*4/s.components*s.byteLength;case Sl:return i*t*4/s.components*s.byteLength;case wr:case br:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case Sr:case Er:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case vo:case yo:return Math.max(i,16)*Math.max(t,8)/4;case go:case xo:return Math.max(i,8)*Math.max(t,8)/2;case _o:case Mo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*8;case wo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case bo:return Math.floor((i+3)/4)*Math.floor((t+3)/4)*16;case So:return Math.floor((i+4)/5)*Math.floor((t+3)/4)*16;case Eo:return Math.floor((i+4)/5)*Math.floor((t+4)/5)*16;case To:return Math.floor((i+5)/6)*Math.floor((t+4)/5)*16;case Ao:return Math.floor((i+5)/6)*Math.floor((t+5)/6)*16;case Ro:return Math.floor((i+7)/8)*Math.floor((t+4)/5)*16;case Co:return Math.floor((i+7)/8)*Math.floor((t+5)/6)*16;case Po:return Math.floor((i+7)/8)*Math.floor((t+7)/8)*16;case Io:return Math.floor((i+9)/10)*Math.floor((t+4)/5)*16;case Lo:return Math.floor((i+9)/10)*Math.floor((t+5)/6)*16;case Do:return Math.floor((i+9)/10)*Math.floor((t+7)/8)*16;case No:return Math.floor((i+9)/10)*Math.floor((t+9)/10)*16;case Uo:return Math.floor((i+11)/12)*Math.floor((t+9)/10)*16;case Fo:return Math.floor((i+11)/12)*Math.floor((t+11)/12)*16;case Tr:case zo:case Oo:return Math.ceil(i/4)*Math.ceil(t/4)*16;case wh:case Bo:return Math.ceil(i/4)*Math.ceil(t/4)*8;case ko:case Ho:return Math.ceil(i/4)*Math.ceil(t/4)*16}throw new Error(`Unable to determine texture byte length for ${e} format.`)}function wg(i){switch(i){case In:case dh:return{byteLength:1,components:1};case Is:case ph:case Ri:return{byteLength:2,components:1};case _l:case Ml:return{byteLength:2,components:4};case Qe:case yl:case Rn:return{byteLength:4,components:1};case mh:return{byteLength:4,components:3}}throw new Error(`Unknown texture type ${i}.`)}function bg(i,t,e,n,s,r,a){let o=t.has("WEBGL_multisampled_render_to_texture")?t.get("WEBGL_multisampled_render_to_texture"):null,l=typeof navigator>"u"?!1:/OculusBrowser/g.test(navigator.userAgent),c=new jt,h=new WeakMap,u,f=new WeakMap,p=!1;try{p=typeof OffscreenCanvas<"u"&&new OffscreenCanvas(1,1).getContext("2d")!==null}catch{}function g(T,M){return p?new OffscreenCanvas(T,M):Cr("canvas")}function v(T,M,z){let K=1,J=wt(T);if((J.width>z||J.height>z)&&(K=z/Math.max(J.width,J.height)),K<1)if(typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement||typeof HTMLCanvasElement<"u"&&T instanceof HTMLCanvasElement||typeof ImageBitmap<"u"&&T instanceof ImageBitmap||typeof VideoFrame<"u"&&T instanceof VideoFrame){let Z=Math.floor(K*J.width),bt=Math.floor(K*J.height);u===void 0&&(u=g(Z,bt));let at=M?g(Z,bt):u;return at.width=Z,at.height=bt,at.getContext("2d").drawImage(T,0,0,Z,bt),console.warn("THREE.WebGLRenderer: Texture has been resized from ("+J.width+"x"+J.height+") to ("+Z+"x"+bt+")."),at}else return"data"in T&&console.warn("THREE.WebGLRenderer: Image in DataTexture is too big ("+J.width+"x"+J.height+")."),T;return T}function m(T){return T.generateMipmaps}function d(T){i.generateMipmap(T)}function y(T){return T.isWebGLCubeRenderTarget?i.TEXTURE_CUBE_MAP:T.isWebGL3DRenderTarget?i.TEXTURE_3D:T.isWebGLArrayRenderTarget||T.isCompressedArrayTexture?i.TEXTURE_2D_ARRAY:i.TEXTURE_2D}function _(T,M,z,K,J=!1){if(T!==null){if(i[T]!==void 0)return i[T];console.warn("THREE.WebGLRenderer: Attempt to use non-existing WebGL internal format '"+T+"'")}let Z=M;if(M===i.RED&&(z===i.FLOAT&&(Z=i.R32F),z===i.HALF_FLOAT&&(Z=i.R16F),z===i.UNSIGNED_BYTE&&(Z=i.R8)),M===i.RED_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.R8UI),z===i.UNSIGNED_SHORT&&(Z=i.R16UI),z===i.UNSIGNED_INT&&(Z=i.R32UI),z===i.BYTE&&(Z=i.R8I),z===i.SHORT&&(Z=i.R16I),z===i.INT&&(Z=i.R32I)),M===i.RG&&(z===i.FLOAT&&(Z=i.RG32F),z===i.HALF_FLOAT&&(Z=i.RG16F),z===i.UNSIGNED_BYTE&&(Z=i.RG8)),M===i.RG_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RG8UI),z===i.UNSIGNED_SHORT&&(Z=i.RG16UI),z===i.UNSIGNED_INT&&(Z=i.RG32UI),z===i.BYTE&&(Z=i.RG8I),z===i.SHORT&&(Z=i.RG16I),z===i.INT&&(Z=i.RG32I)),M===i.RGB_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGB8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGB16UI),z===i.UNSIGNED_INT&&(Z=i.RGB32UI),z===i.BYTE&&(Z=i.RGB8I),z===i.SHORT&&(Z=i.RGB16I),z===i.INT&&(Z=i.RGB32I)),M===i.RGBA_INTEGER&&(z===i.UNSIGNED_BYTE&&(Z=i.RGBA8UI),z===i.UNSIGNED_SHORT&&(Z=i.RGBA16UI),z===i.UNSIGNED_INT&&(Z=i.RGBA32UI),z===i.BYTE&&(Z=i.RGBA8I),z===i.SHORT&&(Z=i.RGBA16I),z===i.INT&&(Z=i.RGBA32I)),M===i.RGB&&z===i.UNSIGNED_INT_5_9_9_9_REV&&(Z=i.RGB9_E5),M===i.RGBA){let bt=J?Wr:ee.getTransfer(K);z===i.FLOAT&&(Z=i.RGBA32F),z===i.HALF_FLOAT&&(Z=i.RGBA16F),z===i.UNSIGNED_BYTE&&(Z=bt===le?i.SRGB8_ALPHA8:i.RGBA8),z===i.UNSIGNED_SHORT_4_4_4_4&&(Z=i.RGBA4),z===i.UNSIGNED_SHORT_5_5_5_1&&(Z=i.RGB5_A1)}return(Z===i.R16F||Z===i.R32F||Z===i.RG16F||Z===i.RG32F||Z===i.RGBA16F||Z===i.RGBA32F)&&t.get("EXT_color_buffer_float"),Z}function x(T,M){let z;return T?M===null||M===Qe||M===ns?z=i.DEPTH24_STENCIL8:M===Rn?z=i.DEPTH32F_STENCIL8:M===Is&&(z=i.DEPTH24_STENCIL8,console.warn("DepthTexture: 16 bit depth attachment is not supported with stencil. Using 24-bit attachment.")):M===null||M===Qe||M===ns?z=i.DEPTH_COMPONENT24:M===Rn?z=i.DEPTH_COMPONENT32F:M===Is&&(z=i.DEPTH_COMPONENT16),z}function P(T,M){return m(T)===!0||T.isFramebufferTexture&&T.minFilter!==we&&T.minFilter!==De?Math.log2(Math.max(M.width,M.height))+1:T.mipmaps!==void 0&&T.mipmaps.length>0?T.mipmaps.length:T.isCompressedTexture&&Array.isArray(T.image)?M.mipmaps.length:1}function E(T){let M=T.target;M.removeEventListener("dispose",E),C(M),M.isVideoTexture&&h.delete(M)}function A(T){let M=T.target;M.removeEventListener("dispose",A),w(M)}function C(T){let M=n.get(T);if(M.__webglInit===void 0)return;let z=T.source,K=f.get(z);if(K){let J=K[M.__cacheKey];J.usedTimes--,J.usedTimes===0&&b(T),Object.keys(K).length===0&&f.delete(z)}n.remove(T)}function b(T){let M=n.get(T);i.deleteTexture(M.__webglTexture);let z=T.source,K=f.get(z);delete K[M.__cacheKey],a.memory.textures--}function w(T){let M=n.get(T);if(T.depthTexture&&(T.depthTexture.dispose(),n.remove(T.depthTexture)),T.isWebGLCubeRenderTarget)for(let K=0;K<6;K++){if(Array.isArray(M.__webglFramebuffer[K]))for(let J=0;J<M.__webglFramebuffer[K].length;J++)i.deleteFramebuffer(M.__webglFramebuffer[K][J]);else i.deleteFramebuffer(M.__webglFramebuffer[K]);M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer[K])}else{if(Array.isArray(M.__webglFramebuffer))for(let K=0;K<M.__webglFramebuffer.length;K++)i.deleteFramebuffer(M.__webglFramebuffer[K]);else i.deleteFramebuffer(M.__webglFramebuffer);if(M.__webglDepthbuffer&&i.deleteRenderbuffer(M.__webglDepthbuffer),M.__webglMultisampledFramebuffer&&i.deleteFramebuffer(M.__webglMultisampledFramebuffer),M.__webglColorRenderbuffer)for(let K=0;K<M.__webglColorRenderbuffer.length;K++)M.__webglColorRenderbuffer[K]&&i.deleteRenderbuffer(M.__webglColorRenderbuffer[K]);M.__webglDepthRenderbuffer&&i.deleteRenderbuffer(M.__webglDepthRenderbuffer)}let z=T.textures;for(let K=0,J=z.length;K<J;K++){let Z=n.get(z[K]);Z.__webglTexture&&(i.deleteTexture(Z.__webglTexture),a.memory.textures--),n.remove(z[K])}n.remove(T)}let R=0;function L(){R=0}function O(){let T=R;return T>=s.maxTextures&&console.warn("THREE.WebGLTextures: Trying to use "+T+" texture units while this GPU supports only "+s.maxTextures),R+=1,T}function B(T){let M=[];return M.push(T.wrapS),M.push(T.wrapT),M.push(T.wrapR||0),M.push(T.magFilter),M.push(T.minFilter),M.push(T.anisotropy),M.push(T.internalFormat),M.push(T.format),M.push(T.type),M.push(T.generateMipmaps),M.push(T.premultiplyAlpha),M.push(T.flipY),M.push(T.unpackAlignment),M.push(T.colorSpace),M.join()}function G(T,M){let z=n.get(T);if(T.isVideoTexture&&ct(T),T.isRenderTargetTexture===!1&&T.version>0&&z.__version!==T.version){let K=T.image;if(K===null)console.warn("THREE.WebGLRenderer: Texture marked for update but no image data found.");else if(K.complete===!1)console.warn("THREE.WebGLRenderer: Texture marked for update but image is incomplete");else{W(z,T,M);return}}e.bindTexture(i.TEXTURE_2D,z.__webglTexture,i.TEXTURE0+M)}function V(T,M){let z=n.get(T);if(T.version>0&&z.__version!==T.version){W(z,T,M);return}e.bindTexture(i.TEXTURE_2D_ARRAY,z.__webglTexture,i.TEXTURE0+M)}function nt(T,M){let z=n.get(T);if(T.version>0&&z.__version!==T.version){W(z,T,M);return}e.bindTexture(i.TEXTURE_3D,z.__webglTexture,i.TEXTURE0+M)}function X(T,M){let z=n.get(T);if(T.version>0&&z.__version!==T.version){Q(z,T,M);return}e.bindTexture(i.TEXTURE_CUBE_MAP,z.__webglTexture,i.TEXTURE0+M)}let rt={[po]:i.REPEAT,[wi]:i.CLAMP_TO_EDGE,[mo]:i.MIRRORED_REPEAT},ot={[we]:i.NEAREST,[Mf]:i.NEAREST_MIPMAP_NEAREST,[tr]:i.NEAREST_MIPMAP_LINEAR,[De]:i.LINEAR,[Ta]:i.LINEAR_MIPMAP_NEAREST,[bi]:i.LINEAR_MIPMAP_LINEAR},At={[Tf]:i.NEVER,[Lf]:i.ALWAYS,[Af]:i.LESS,[bh]:i.LEQUAL,[Rf]:i.EQUAL,[If]:i.GEQUAL,[Cf]:i.GREATER,[Pf]:i.NOTEQUAL};function Nt(T,M){if(M.type===Rn&&t.has("OES_texture_float_linear")===!1&&(M.magFilter===De||M.magFilter===Ta||M.magFilter===tr||M.magFilter===bi||M.minFilter===De||M.minFilter===Ta||M.minFilter===tr||M.minFilter===bi)&&console.warn("THREE.WebGLRenderer: Unable to use linear filtering with floating point textures. OES_texture_float_linear not supported on this device."),i.texParameteri(T,i.TEXTURE_WRAP_S,rt[M.wrapS]),i.texParameteri(T,i.TEXTURE_WRAP_T,rt[M.wrapT]),(T===i.TEXTURE_3D||T===i.TEXTURE_2D_ARRAY)&&i.texParameteri(T,i.TEXTURE_WRAP_R,rt[M.wrapR]),i.texParameteri(T,i.TEXTURE_MAG_FILTER,ot[M.magFilter]),i.texParameteri(T,i.TEXTURE_MIN_FILTER,ot[M.minFilter]),M.compareFunction&&(i.texParameteri(T,i.TEXTURE_COMPARE_MODE,i.COMPARE_REF_TO_TEXTURE),i.texParameteri(T,i.TEXTURE_COMPARE_FUNC,At[M.compareFunction])),t.has("EXT_texture_filter_anisotropic")===!0){if(M.magFilter===we||M.minFilter!==tr&&M.minFilter!==bi||M.type===Rn&&t.has("OES_texture_float_linear")===!1)return;if(M.anisotropy>1||n.get(M).__currentAnisotropy){let z=t.get("EXT_texture_filter_anisotropic");i.texParameterf(T,z.TEXTURE_MAX_ANISOTROPY_EXT,Math.min(M.anisotropy,s.getMaxAnisotropy())),n.get(M).__currentAnisotropy=M.anisotropy}}}function Lt(T,M){let z=!1;T.__webglInit===void 0&&(T.__webglInit=!0,M.addEventListener("dispose",E));let K=M.source,J=f.get(K);J===void 0&&(J={},f.set(K,J));let Z=B(M);if(Z!==T.__cacheKey){J[Z]===void 0&&(J[Z]={texture:i.createTexture(),usedTimes:0},a.memory.textures++,z=!0),J[Z].usedTimes++;let bt=J[T.__cacheKey];bt!==void 0&&(J[T.__cacheKey].usedTimes--,bt.usedTimes===0&&b(M)),T.__cacheKey=Z,T.__webglTexture=J[Z].texture}return z}function W(T,M,z){let K=i.TEXTURE_2D;(M.isDataArrayTexture||M.isCompressedArrayTexture)&&(K=i.TEXTURE_2D_ARRAY),M.isData3DTexture&&(K=i.TEXTURE_3D);let J=Lt(T,M),Z=M.source;e.bindTexture(K,T.__webglTexture,i.TEXTURE0+z);let bt=n.get(Z);if(Z.version!==bt.__version||J===!0){e.activeTexture(i.TEXTURE0+z);let at=ee.getPrimaries(ee.workingColorSpace),dt=M.colorSpace===$n?null:ee.getPrimaries(M.colorSpace),Kt=M.colorSpace===$n||at===dt?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,Kt);let it=v(M.image,!1,s.maxTextureSize);it=It(M,it);let St=r.convert(M.format,M.colorSpace),Ot=r.convert(M.type),Ht=_(M.internalFormat,St,Ot,M.colorSpace,M.isVideoTexture);Nt(K,M);let Et,te=M.mipmaps,qt=M.isVideoTexture!==!0,ce=bt.__version===void 0||J===!0,N=Z.dataReady,ft=P(M,it);if(M.isDepthTexture)Ht=x(M.format===is,M.type),ce&&(qt?e.texStorage2D(i.TEXTURE_2D,1,Ht,it.width,it.height):e.texImage2D(i.TEXTURE_2D,0,Ht,it.width,it.height,0,St,Ot,null));else if(M.isDataTexture)if(te.length>0){qt&&ce&&e.texStorage2D(i.TEXTURE_2D,ft,Ht,te[0].width,te[0].height);for(let Y=0,tt=te.length;Y<tt;Y++)Et=te[Y],qt?N&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Et.width,Et.height,St,Ot,Et.data):e.texImage2D(i.TEXTURE_2D,Y,Ht,Et.width,Et.height,0,St,Ot,Et.data);M.generateMipmaps=!1}else qt?(ce&&e.texStorage2D(i.TEXTURE_2D,ft,Ht,it.width,it.height),N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,it.width,it.height,St,Ot,it.data)):e.texImage2D(i.TEXTURE_2D,0,Ht,it.width,it.height,0,St,Ot,it.data);else if(M.isCompressedTexture)if(M.isCompressedArrayTexture){qt&&ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Ht,te[0].width,te[0].height,it.depth);for(let Y=0,tt=te.length;Y<tt;Y++)if(Et=te[Y],M.format!==ln)if(St!==null)if(qt){if(N)if(M.layerUpdates.size>0){let vt=ch(Et.width,Et.height,M.format,M.type);for(let pt of M.layerUpdates){let Gt=Et.data.subarray(pt*vt/Et.data.BYTES_PER_ELEMENT,(pt+1)*vt/Et.data.BYTES_PER_ELEMENT);e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,pt,Et.width,Et.height,1,St,Gt)}M.clearLayerUpdates()}else e.compressedTexSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Et.width,Et.height,it.depth,St,Et.data)}else e.compressedTexImage3D(i.TEXTURE_2D_ARRAY,Y,Ht,Et.width,Et.height,it.depth,0,Et.data,0,0);else console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()");else qt?N&&e.texSubImage3D(i.TEXTURE_2D_ARRAY,Y,0,0,0,Et.width,Et.height,it.depth,St,Ot,Et.data):e.texImage3D(i.TEXTURE_2D_ARRAY,Y,Ht,Et.width,Et.height,it.depth,0,St,Ot,Et.data)}else{qt&&ce&&e.texStorage2D(i.TEXTURE_2D,ft,Ht,te[0].width,te[0].height);for(let Y=0,tt=te.length;Y<tt;Y++)Et=te[Y],M.format!==ln?St!==null?qt?N&&e.compressedTexSubImage2D(i.TEXTURE_2D,Y,0,0,Et.width,Et.height,St,Et.data):e.compressedTexImage2D(i.TEXTURE_2D,Y,Ht,Et.width,Et.height,0,Et.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .uploadTexture()"):qt?N&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,Et.width,Et.height,St,Ot,Et.data):e.texImage2D(i.TEXTURE_2D,Y,Ht,Et.width,Et.height,0,St,Ot,Et.data)}else if(M.isDataArrayTexture)if(qt){if(ce&&e.texStorage3D(i.TEXTURE_2D_ARRAY,ft,Ht,it.width,it.height,it.depth),N)if(M.layerUpdates.size>0){let Y=ch(it.width,it.height,M.format,M.type);for(let tt of M.layerUpdates){let vt=it.data.subarray(tt*Y/it.data.BYTES_PER_ELEMENT,(tt+1)*Y/it.data.BYTES_PER_ELEMENT);e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,tt,it.width,it.height,1,St,Ot,vt)}M.clearLayerUpdates()}else e.texSubImage3D(i.TEXTURE_2D_ARRAY,0,0,0,0,it.width,it.height,it.depth,St,Ot,it.data)}else e.texImage3D(i.TEXTURE_2D_ARRAY,0,Ht,it.width,it.height,it.depth,0,St,Ot,it.data);else if(M.isData3DTexture)qt?(ce&&e.texStorage3D(i.TEXTURE_3D,ft,Ht,it.width,it.height,it.depth),N&&e.texSubImage3D(i.TEXTURE_3D,0,0,0,0,it.width,it.height,it.depth,St,Ot,it.data)):e.texImage3D(i.TEXTURE_3D,0,Ht,it.width,it.height,it.depth,0,St,Ot,it.data);else if(M.isFramebufferTexture){if(ce)if(qt)e.texStorage2D(i.TEXTURE_2D,ft,Ht,it.width,it.height);else{let Y=it.width,tt=it.height;for(let vt=0;vt<ft;vt++)e.texImage2D(i.TEXTURE_2D,vt,Ht,Y,tt,0,St,Ot,null),Y>>=1,tt>>=1}}else if(te.length>0){if(qt&&ce){let Y=wt(te[0]);e.texStorage2D(i.TEXTURE_2D,ft,Ht,Y.width,Y.height)}for(let Y=0,tt=te.length;Y<tt;Y++)Et=te[Y],qt?N&&e.texSubImage2D(i.TEXTURE_2D,Y,0,0,St,Ot,Et):e.texImage2D(i.TEXTURE_2D,Y,Ht,St,Ot,Et);M.generateMipmaps=!1}else if(qt){if(ce){let Y=wt(it);e.texStorage2D(i.TEXTURE_2D,ft,Ht,Y.width,Y.height)}N&&e.texSubImage2D(i.TEXTURE_2D,0,0,0,St,Ot,it)}else e.texImage2D(i.TEXTURE_2D,0,Ht,St,Ot,it);m(M)&&d(K),bt.__version=Z.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function Q(T,M,z){if(M.image.length!==6)return;let K=Lt(T,M),J=M.source;e.bindTexture(i.TEXTURE_CUBE_MAP,T.__webglTexture,i.TEXTURE0+z);let Z=n.get(J);if(J.version!==Z.__version||K===!0){e.activeTexture(i.TEXTURE0+z);let bt=ee.getPrimaries(ee.workingColorSpace),at=M.colorSpace===$n?null:ee.getPrimaries(M.colorSpace),dt=M.colorSpace===$n||bt===at?i.NONE:i.BROWSER_DEFAULT_WEBGL;i.pixelStorei(i.UNPACK_FLIP_Y_WEBGL,M.flipY),i.pixelStorei(i.UNPACK_PREMULTIPLY_ALPHA_WEBGL,M.premultiplyAlpha),i.pixelStorei(i.UNPACK_ALIGNMENT,M.unpackAlignment),i.pixelStorei(i.UNPACK_COLORSPACE_CONVERSION_WEBGL,dt);let Kt=M.isCompressedTexture||M.image[0].isCompressedTexture,it=M.image[0]&&M.image[0].isDataTexture,St=[];for(let tt=0;tt<6;tt++)!Kt&&!it?St[tt]=v(M.image[tt],!0,s.maxCubemapSize):St[tt]=it?M.image[tt].image:M.image[tt],St[tt]=It(M,St[tt]);let Ot=St[0],Ht=r.convert(M.format,M.colorSpace),Et=r.convert(M.type),te=_(M.internalFormat,Ht,Et,M.colorSpace),qt=M.isVideoTexture!==!0,ce=Z.__version===void 0||K===!0,N=J.dataReady,ft=P(M,Ot);Nt(i.TEXTURE_CUBE_MAP,M);let Y;if(Kt){qt&&ce&&e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,te,Ot.width,Ot.height);for(let tt=0;tt<6;tt++){Y=St[tt].mipmaps;for(let vt=0;vt<Y.length;vt++){let pt=Y[vt];M.format!==ln?Ht!==null?qt?N&&e.compressedTexSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,0,0,pt.width,pt.height,Ht,pt.data):e.compressedTexImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,te,pt.width,pt.height,0,pt.data):console.warn("THREE.WebGLRenderer: Attempt to load unsupported compressed texture format in .setTextureCube()"):qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,0,0,pt.width,pt.height,Ht,Et,pt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt,te,pt.width,pt.height,0,Ht,Et,pt.data)}}}else{if(Y=M.mipmaps,qt&&ce){Y.length>0&&ft++;let tt=wt(St[0]);e.texStorage2D(i.TEXTURE_CUBE_MAP,ft,te,tt.width,tt.height)}for(let tt=0;tt<6;tt++)if(it){qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,St[tt].width,St[tt].height,Ht,Et,St[tt].data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,te,St[tt].width,St[tt].height,0,Ht,Et,St[tt].data);for(let vt=0;vt<Y.length;vt++){let Gt=Y[vt].image[tt].image;qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,0,0,Gt.width,Gt.height,Ht,Et,Gt.data):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,te,Gt.width,Gt.height,0,Ht,Et,Gt.data)}}else{qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,0,0,Ht,Et,St[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,0,te,Ht,Et,St[tt]);for(let vt=0;vt<Y.length;vt++){let pt=Y[vt];qt?N&&e.texSubImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,0,0,Ht,Et,pt.image[tt]):e.texImage2D(i.TEXTURE_CUBE_MAP_POSITIVE_X+tt,vt+1,te,Ht,Et,pt.image[tt])}}}m(M)&&d(i.TEXTURE_CUBE_MAP),Z.__version=J.version,M.onUpdate&&M.onUpdate(M)}T.__version=M.version}function ut(T,M,z,K,J,Z){let bt=r.convert(z.format,z.colorSpace),at=r.convert(z.type),dt=_(z.internalFormat,bt,at,z.colorSpace),Kt=n.get(M),it=n.get(z);if(it.__renderTarget=M,!Kt.__hasExternalTextures){let St=Math.max(1,M.width>>Z),Ot=Math.max(1,M.height>>Z);J===i.TEXTURE_3D||J===i.TEXTURE_2D_ARRAY?e.texImage3D(J,Z,dt,St,Ot,M.depth,0,bt,at,null):e.texImage2D(J,Z,dt,St,Ot,0,bt,at,null)}e.bindFramebuffer(i.FRAMEBUFFER,T),_t(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,K,J,it.__webglTexture,0,lt(M)):(J===i.TEXTURE_2D||J>=i.TEXTURE_CUBE_MAP_POSITIVE_X&&J<=i.TEXTURE_CUBE_MAP_NEGATIVE_Z)&&i.framebufferTexture2D(i.FRAMEBUFFER,K,J,it.__webglTexture,Z),e.bindFramebuffer(i.FRAMEBUFFER,null)}function $(T,M,z){if(i.bindRenderbuffer(i.RENDERBUFFER,T),M.depthBuffer){let K=M.depthTexture,J=K&&K.isDepthTexture?K.type:null,Z=x(M.stencilBuffer,J),bt=M.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,at=lt(M);_t(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,at,Z,M.width,M.height):z?i.renderbufferStorageMultisample(i.RENDERBUFFER,at,Z,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,Z,M.width,M.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,bt,i.RENDERBUFFER,T)}else{let K=M.textures;for(let J=0;J<K.length;J++){let Z=K[J],bt=r.convert(Z.format,Z.colorSpace),at=r.convert(Z.type),dt=_(Z.internalFormat,bt,at,Z.colorSpace),Kt=lt(M);z&&_t(M)===!1?i.renderbufferStorageMultisample(i.RENDERBUFFER,Kt,dt,M.width,M.height):_t(M)?o.renderbufferStorageMultisampleEXT(i.RENDERBUFFER,Kt,dt,M.width,M.height):i.renderbufferStorage(i.RENDERBUFFER,dt,M.width,M.height)}}i.bindRenderbuffer(i.RENDERBUFFER,null)}function yt(T,M){if(M&&M.isWebGLCubeRenderTarget)throw new Error("Depth Texture with cube render targets is not supported");if(e.bindFramebuffer(i.FRAMEBUFFER,T),!(M.depthTexture&&M.depthTexture.isDepthTexture))throw new Error("renderTarget.depthTexture must be an instance of THREE.DepthTexture");let K=n.get(M.depthTexture);K.__renderTarget=M,(!K.__webglTexture||M.depthTexture.image.width!==M.width||M.depthTexture.image.height!==M.height)&&(M.depthTexture.image.width=M.width,M.depthTexture.image.height=M.height,M.depthTexture.needsUpdate=!0),G(M.depthTexture,0);let J=K.__webglTexture,Z=lt(M);if(M.depthTexture.format===Ki)_t(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_ATTACHMENT,i.TEXTURE_2D,J,0);else if(M.depthTexture.format===is)_t(M)?o.framebufferTexture2DMultisampleEXT(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0,Z):i.framebufferTexture2D(i.FRAMEBUFFER,i.DEPTH_STENCIL_ATTACHMENT,i.TEXTURE_2D,J,0);else throw new Error("Unknown depthTexture format")}function Mt(T){let M=n.get(T),z=T.isWebGLCubeRenderTarget===!0;if(M.__boundDepthTexture!==T.depthTexture){let K=T.depthTexture;if(M.__depthDisposeCallback&&M.__depthDisposeCallback(),K){let J=()=>{delete M.__boundDepthTexture,delete M.__depthDisposeCallback,K.removeEventListener("dispose",J)};K.addEventListener("dispose",J),M.__depthDisposeCallback=J}M.__boundDepthTexture=K}if(T.depthTexture&&!M.__autoAllocateDepthBuffer){if(z)throw new Error("target.depthTexture not supported in Cube render targets");yt(M.__webglFramebuffer,T)}else if(z){M.__webglDepthbuffer=[];for(let K=0;K<6;K++)if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer[K]),M.__webglDepthbuffer[K]===void 0)M.__webglDepthbuffer[K]=i.createRenderbuffer(),$(M.__webglDepthbuffer[K],T,!1);else{let J=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,Z=M.__webglDepthbuffer[K];i.bindRenderbuffer(i.RENDERBUFFER,Z),i.framebufferRenderbuffer(i.FRAMEBUFFER,J,i.RENDERBUFFER,Z)}}else if(e.bindFramebuffer(i.FRAMEBUFFER,M.__webglFramebuffer),M.__webglDepthbuffer===void 0)M.__webglDepthbuffer=i.createRenderbuffer(),$(M.__webglDepthbuffer,T,!1);else{let K=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,J=M.__webglDepthbuffer;i.bindRenderbuffer(i.RENDERBUFFER,J),i.framebufferRenderbuffer(i.FRAMEBUFFER,K,i.RENDERBUFFER,J)}e.bindFramebuffer(i.FRAMEBUFFER,null)}function zt(T,M,z){let K=n.get(T);M!==void 0&&ut(K.__webglFramebuffer,T,T.texture,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,0),z!==void 0&&Mt(T)}function $t(T){let M=T.texture,z=n.get(T),K=n.get(M);T.addEventListener("dispose",A);let J=T.textures,Z=T.isWebGLCubeRenderTarget===!0,bt=J.length>1;if(bt||(K.__webglTexture===void 0&&(K.__webglTexture=i.createTexture()),K.__version=M.version,a.memory.textures++),Z){z.__webglFramebuffer=[];for(let at=0;at<6;at++)if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer[at]=[];for(let dt=0;dt<M.mipmaps.length;dt++)z.__webglFramebuffer[at][dt]=i.createFramebuffer()}else z.__webglFramebuffer[at]=i.createFramebuffer()}else{if(M.mipmaps&&M.mipmaps.length>0){z.__webglFramebuffer=[];for(let at=0;at<M.mipmaps.length;at++)z.__webglFramebuffer[at]=i.createFramebuffer()}else z.__webglFramebuffer=i.createFramebuffer();if(bt)for(let at=0,dt=J.length;at<dt;at++){let Kt=n.get(J[at]);Kt.__webglTexture===void 0&&(Kt.__webglTexture=i.createTexture(),a.memory.textures++)}if(T.samples>0&&_t(T)===!1){z.__webglMultisampledFramebuffer=i.createFramebuffer(),z.__webglColorRenderbuffer=[],e.bindFramebuffer(i.FRAMEBUFFER,z.__webglMultisampledFramebuffer);for(let at=0;at<J.length;at++){let dt=J[at];z.__webglColorRenderbuffer[at]=i.createRenderbuffer(),i.bindRenderbuffer(i.RENDERBUFFER,z.__webglColorRenderbuffer[at]);let Kt=r.convert(dt.format,dt.colorSpace),it=r.convert(dt.type),St=_(dt.internalFormat,Kt,it,dt.colorSpace,T.isXRRenderTarget===!0),Ot=lt(T);i.renderbufferStorageMultisample(i.RENDERBUFFER,Ot,St,T.width,T.height),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+at,i.RENDERBUFFER,z.__webglColorRenderbuffer[at])}i.bindRenderbuffer(i.RENDERBUFFER,null),T.depthBuffer&&(z.__webglDepthRenderbuffer=i.createRenderbuffer(),$(z.__webglDepthRenderbuffer,T,!0)),e.bindFramebuffer(i.FRAMEBUFFER,null)}}if(Z){e.bindTexture(i.TEXTURE_CUBE_MAP,K.__webglTexture),Nt(i.TEXTURE_CUBE_MAP,M);for(let at=0;at<6;at++)if(M.mipmaps&&M.mipmaps.length>0)for(let dt=0;dt<M.mipmaps.length;dt++)ut(z.__webglFramebuffer[at][dt],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,dt);else ut(z.__webglFramebuffer[at],T,M,i.COLOR_ATTACHMENT0,i.TEXTURE_CUBE_MAP_POSITIVE_X+at,0);m(M)&&d(i.TEXTURE_CUBE_MAP),e.unbindTexture()}else if(bt){for(let at=0,dt=J.length;at<dt;at++){let Kt=J[at],it=n.get(Kt);e.bindTexture(i.TEXTURE_2D,it.__webglTexture),Nt(i.TEXTURE_2D,Kt),ut(z.__webglFramebuffer,T,Kt,i.COLOR_ATTACHMENT0+at,i.TEXTURE_2D,0),m(Kt)&&d(i.TEXTURE_2D)}e.unbindTexture()}else{let at=i.TEXTURE_2D;if((T.isWebGL3DRenderTarget||T.isWebGLArrayRenderTarget)&&(at=T.isWebGL3DRenderTarget?i.TEXTURE_3D:i.TEXTURE_2D_ARRAY),e.bindTexture(at,K.__webglTexture),Nt(at,M),M.mipmaps&&M.mipmaps.length>0)for(let dt=0;dt<M.mipmaps.length;dt++)ut(z.__webglFramebuffer[dt],T,M,i.COLOR_ATTACHMENT0,at,dt);else ut(z.__webglFramebuffer,T,M,i.COLOR_ATTACHMENT0,at,0);m(M)&&d(at),e.unbindTexture()}T.depthBuffer&&Mt(T)}function gt(T){let M=T.textures;for(let z=0,K=M.length;z<K;z++){let J=M[z];if(m(J)){let Z=y(T),bt=n.get(J).__webglTexture;e.bindTexture(Z,bt),d(Z),e.unbindTexture()}}}let Ut=[],I=[];function Zt(T){if(T.samples>0){if(_t(T)===!1){let M=T.textures,z=T.width,K=T.height,J=i.COLOR_BUFFER_BIT,Z=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT,bt=n.get(T),at=M.length>1;if(at)for(let dt=0;dt<M.length;dt++)e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,null),e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,null,0);e.bindFramebuffer(i.READ_FRAMEBUFFER,bt.__webglMultisampledFramebuffer),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglFramebuffer);for(let dt=0;dt<M.length;dt++){if(T.resolveDepthBuffer&&(T.depthBuffer&&(J|=i.DEPTH_BUFFER_BIT),T.stencilBuffer&&T.resolveStencilBuffer&&(J|=i.STENCIL_BUFFER_BIT)),at){i.framebufferRenderbuffer(i.READ_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.RENDERBUFFER,bt.__webglColorRenderbuffer[dt]);let Kt=n.get(M[dt]).__webglTexture;i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0,i.TEXTURE_2D,Kt,0)}i.blitFramebuffer(0,0,z,K,0,0,z,K,J,i.NEAREST),l===!0&&(Ut.length=0,I.length=0,Ut.push(i.COLOR_ATTACHMENT0+dt),T.depthBuffer&&T.resolveDepthBuffer===!1&&(Ut.push(Z),I.push(Z),i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,I)),i.invalidateFramebuffer(i.READ_FRAMEBUFFER,Ut))}if(e.bindFramebuffer(i.READ_FRAMEBUFFER,null),e.bindFramebuffer(i.DRAW_FRAMEBUFFER,null),at)for(let dt=0;dt<M.length;dt++){e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglMultisampledFramebuffer),i.framebufferRenderbuffer(i.FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.RENDERBUFFER,bt.__webglColorRenderbuffer[dt]);let Kt=n.get(M[dt]).__webglTexture;e.bindFramebuffer(i.FRAMEBUFFER,bt.__webglFramebuffer),i.framebufferTexture2D(i.DRAW_FRAMEBUFFER,i.COLOR_ATTACHMENT0+dt,i.TEXTURE_2D,Kt,0)}e.bindFramebuffer(i.DRAW_FRAMEBUFFER,bt.__webglMultisampledFramebuffer)}else if(T.depthBuffer&&T.resolveDepthBuffer===!1&&l){let M=T.stencilBuffer?i.DEPTH_STENCIL_ATTACHMENT:i.DEPTH_ATTACHMENT;i.invalidateFramebuffer(i.DRAW_FRAMEBUFFER,[M])}}}function lt(T){return Math.min(s.maxSamples,T.samples)}function _t(T){let M=n.get(T);return T.samples>0&&t.has("WEBGL_multisampled_render_to_texture")===!0&&M.__useRenderToTexture!==!1}function ct(T){let M=a.render.frame;h.get(T)!==M&&(h.set(T,M),T.update())}function It(T,M){let z=T.colorSpace,K=T.format,J=T.type;return T.isCompressedTexture===!0||T.isVideoTexture===!0||z!==ni&&z!==$n&&(ee.getTransfer(z)===le?(K!==ln||J!==In)&&console.warn("THREE.WebGLTextures: sRGB encoded textures have to use RGBAFormat and UnsignedByteType."):console.error("THREE.WebGLTextures: Unsupported texture color space:",z)),M}function wt(T){return typeof HTMLImageElement<"u"&&T instanceof HTMLImageElement?(c.width=T.naturalWidth||T.width,c.height=T.naturalHeight||T.height):typeof VideoFrame<"u"&&T instanceof VideoFrame?(c.width=T.displayWidth,c.height=T.displayHeight):(c.width=T.width,c.height=T.height),c}this.allocateTextureUnit=O,this.resetTextureUnits=L,this.setTexture2D=G,this.setTexture2DArray=V,this.setTexture3D=nt,this.setTextureCube=X,this.rebindTextures=zt,this.setupRenderTarget=$t,this.updateRenderTargetMipmap=gt,this.updateMultisampleRenderTarget=Zt,this.setupDepthRenderbuffer=Mt,this.setupFrameBufferTexture=ut,this.useMultisampledRTT=_t}function Sg(i,t){function e(n,s=$n){let r,a=ee.getTransfer(s);if(n===In)return i.UNSIGNED_BYTE;if(n===_l)return i.UNSIGNED_SHORT_4_4_4_4;if(n===Ml)return i.UNSIGNED_SHORT_5_5_5_1;if(n===mh)return i.UNSIGNED_INT_5_9_9_9_REV;if(n===dh)return i.BYTE;if(n===ph)return i.SHORT;if(n===Is)return i.UNSIGNED_SHORT;if(n===yl)return i.INT;if(n===Qe)return i.UNSIGNED_INT;if(n===Rn)return i.FLOAT;if(n===Ri)return i.HALF_FLOAT;if(n===gh)return i.ALPHA;if(n===vh)return i.RGB;if(n===ln)return i.RGBA;if(n===xh)return i.LUMINANCE;if(n===yh)return i.LUMINANCE_ALPHA;if(n===Ki)return i.DEPTH_COMPONENT;if(n===is)return i.DEPTH_STENCIL;if(n===_h)return i.RED;if(n===wl)return i.RED_INTEGER;if(n===Mh)return i.RG;if(n===bl)return i.RG_INTEGER;if(n===Sl)return i.RGBA_INTEGER;if(n===wr||n===br||n===Sr||n===Er)if(a===le)if(r=t.get("WEBGL_compressed_texture_s3tc_srgb"),r!==null){if(n===wr)return r.COMPRESSED_SRGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_SRGB_ALPHA_S3TC_DXT5_EXT}else return null;else if(r=t.get("WEBGL_compressed_texture_s3tc"),r!==null){if(n===wr)return r.COMPRESSED_RGB_S3TC_DXT1_EXT;if(n===br)return r.COMPRESSED_RGBA_S3TC_DXT1_EXT;if(n===Sr)return r.COMPRESSED_RGBA_S3TC_DXT3_EXT;if(n===Er)return r.COMPRESSED_RGBA_S3TC_DXT5_EXT}else return null;if(n===go||n===vo||n===xo||n===yo)if(r=t.get("WEBGL_compressed_texture_pvrtc"),r!==null){if(n===go)return r.COMPRESSED_RGB_PVRTC_4BPPV1_IMG;if(n===vo)return r.COMPRESSED_RGB_PVRTC_2BPPV1_IMG;if(n===xo)return r.COMPRESSED_RGBA_PVRTC_4BPPV1_IMG;if(n===yo)return r.COMPRESSED_RGBA_PVRTC_2BPPV1_IMG}else return null;if(n===_o||n===Mo||n===wo)if(r=t.get("WEBGL_compressed_texture_etc"),r!==null){if(n===_o||n===Mo)return a===le?r.COMPRESSED_SRGB8_ETC2:r.COMPRESSED_RGB8_ETC2;if(n===wo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ETC2_EAC:r.COMPRESSED_RGBA8_ETC2_EAC}else return null;if(n===bo||n===So||n===Eo||n===To||n===Ao||n===Ro||n===Co||n===Po||n===Io||n===Lo||n===Do||n===No||n===Uo||n===Fo)if(r=t.get("WEBGL_compressed_texture_astc"),r!==null){if(n===bo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_4x4_KHR:r.COMPRESSED_RGBA_ASTC_4x4_KHR;if(n===So)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x4_KHR:r.COMPRESSED_RGBA_ASTC_5x4_KHR;if(n===Eo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_5x5_KHR:r.COMPRESSED_RGBA_ASTC_5x5_KHR;if(n===To)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x5_KHR:r.COMPRESSED_RGBA_ASTC_6x5_KHR;if(n===Ao)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_6x6_KHR:r.COMPRESSED_RGBA_ASTC_6x6_KHR;if(n===Ro)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x5_KHR:r.COMPRESSED_RGBA_ASTC_8x5_KHR;if(n===Co)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x6_KHR:r.COMPRESSED_RGBA_ASTC_8x6_KHR;if(n===Po)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_8x8_KHR:r.COMPRESSED_RGBA_ASTC_8x8_KHR;if(n===Io)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x5_KHR:r.COMPRESSED_RGBA_ASTC_10x5_KHR;if(n===Lo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x6_KHR:r.COMPRESSED_RGBA_ASTC_10x6_KHR;if(n===Do)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x8_KHR:r.COMPRESSED_RGBA_ASTC_10x8_KHR;if(n===No)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_10x10_KHR:r.COMPRESSED_RGBA_ASTC_10x10_KHR;if(n===Uo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x10_KHR:r.COMPRESSED_RGBA_ASTC_12x10_KHR;if(n===Fo)return a===le?r.COMPRESSED_SRGB8_ALPHA8_ASTC_12x12_KHR:r.COMPRESSED_RGBA_ASTC_12x12_KHR}else return null;if(n===Tr||n===zo||n===Oo)if(r=t.get("EXT_texture_compression_bptc"),r!==null){if(n===Tr)return a===le?r.COMPRESSED_SRGB_ALPHA_BPTC_UNORM_EXT:r.COMPRESSED_RGBA_BPTC_UNORM_EXT;if(n===zo)return r.COMPRESSED_RGB_BPTC_SIGNED_FLOAT_EXT;if(n===Oo)return r.COMPRESSED_RGB_BPTC_UNSIGNED_FLOAT_EXT}else return null;if(n===wh||n===Bo||n===ko||n===Ho)if(r=t.get("EXT_texture_compression_rgtc"),r!==null){if(n===Tr)return r.COMPRESSED_RED_RGTC1_EXT;if(n===Bo)return r.COMPRESSED_SIGNED_RED_RGTC1_EXT;if(n===ko)return r.COMPRESSED_RED_GREEN_RGTC2_EXT;if(n===Ho)return r.COMPRESSED_SIGNED_RED_GREEN_RGTC2_EXT}else return null;return n===ns?i.UNSIGNED_INT_24_8:i[n]!==void 0?i[n]:null}return{convert:e}}var sl=class extends Ce{constructor(t=[]){super(),this.isArrayCamera=!0,this.cameras=t}},Zn=class extends cn{constructor(){super(),this.isGroup=!0,this.type="Group"}},Eg={type:"move"},Cs=class{constructor(){this._targetRay=null,this._grip=null,this._hand=null}getHandSpace(){return this._hand===null&&(this._hand=new Zn,this._hand.matrixAutoUpdate=!1,this._hand.visible=!1,this._hand.joints={},this._hand.inputState={pinching:!1}),this._hand}getTargetRaySpace(){return this._targetRay===null&&(this._targetRay=new Zn,this._targetRay.matrixAutoUpdate=!1,this._targetRay.visible=!1,this._targetRay.hasLinearVelocity=!1,this._targetRay.linearVelocity=new D,this._targetRay.hasAngularVelocity=!1,this._targetRay.angularVelocity=new D),this._targetRay}getGripSpace(){return this._grip===null&&(this._grip=new Zn,this._grip.matrixAutoUpdate=!1,this._grip.visible=!1,this._grip.hasLinearVelocity=!1,this._grip.linearVelocity=new D,this._grip.hasAngularVelocity=!1,this._grip.angularVelocity=new D),this._grip}dispatchEvent(t){return this._targetRay!==null&&this._targetRay.dispatchEvent(t),this._grip!==null&&this._grip.dispatchEvent(t),this._hand!==null&&this._hand.dispatchEvent(t),this}connect(t){if(t&&t.hand){let e=this._hand;if(e)for(let n of t.hand.values())this._getHandJoint(e,n)}return this.dispatchEvent({type:"connected",data:t}),this}disconnect(t){return this.dispatchEvent({type:"disconnected",data:t}),this._targetRay!==null&&(this._targetRay.visible=!1),this._grip!==null&&(this._grip.visible=!1),this._hand!==null&&(this._hand.visible=!1),this}update(t,e,n){let s=null,r=null,a=null,o=this._targetRay,l=this._grip,c=this._hand;if(t&&e.session.visibilityState!=="visible-blurred"){if(c&&t.hand){a=!0;for(let v of t.hand.values()){let m=e.getJointPose(v,n),d=this._getHandJoint(c,v);m!==null&&(d.matrix.fromArray(m.transform.matrix),d.matrix.decompose(d.position,d.rotation,d.scale),d.matrixWorldNeedsUpdate=!0,d.jointRadius=m.radius),d.visible=m!==null}let h=c.joints["index-finger-tip"],u=c.joints["thumb-tip"],f=h.position.distanceTo(u.position),p=.02,g=.005;c.inputState.pinching&&f>p+g?(c.inputState.pinching=!1,this.dispatchEvent({type:"pinchend",handedness:t.handedness,target:this})):!c.inputState.pinching&&f<=p-g&&(c.inputState.pinching=!0,this.dispatchEvent({type:"pinchstart",handedness:t.handedness,target:this}))}else l!==null&&t.gripSpace&&(r=e.getPose(t.gripSpace,n),r!==null&&(l.matrix.fromArray(r.transform.matrix),l.matrix.decompose(l.position,l.rotation,l.scale),l.matrixWorldNeedsUpdate=!0,r.linearVelocity?(l.hasLinearVelocity=!0,l.linearVelocity.copy(r.linearVelocity)):l.hasLinearVelocity=!1,r.angularVelocity?(l.hasAngularVelocity=!0,l.angularVelocity.copy(r.angularVelocity)):l.hasAngularVelocity=!1));o!==null&&(s=e.getPose(t.targetRaySpace,n),s===null&&r!==null&&(s=r),s!==null&&(o.matrix.fromArray(s.transform.matrix),o.matrix.decompose(o.position,o.rotation,o.scale),o.matrixWorldNeedsUpdate=!0,s.linearVelocity?(o.hasLinearVelocity=!0,o.linearVelocity.copy(s.linearVelocity)):o.hasLinearVelocity=!1,s.angularVelocity?(o.hasAngularVelocity=!0,o.angularVelocity.copy(s.angularVelocity)):o.hasAngularVelocity=!1,this.dispatchEvent(Eg)))}return o!==null&&(o.visible=s!==null),l!==null&&(l.visible=r!==null),c!==null&&(c.visible=a!==null),this}_getHandJoint(t,e){if(t.joints[e.jointName]===void 0){let n=new Zn;n.matrixAutoUpdate=!1,n.visible=!1,t.joints[e.jointName]=n,t.add(n)}return t.joints[e.jointName]}},Tg=`
void main() {

	gl_Position = vec4( position, 1.0 );

}`,Ag=`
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

}`,rl=class{constructor(){this.texture=null,this.mesh=null,this.depthNear=0,this.depthFar=0}init(t,e,n){if(this.texture===null){let s=new $e,r=t.properties.get(s);r.__webglTexture=e.texture,(e.depthNear!=n.depthNear||e.depthFar!=n.depthFar)&&(this.depthNear=e.depthNear,this.depthFar=e.depthFar),this.texture=s}}getMesh(t){if(this.texture!==null&&this.mesh===null){let e=t.cameras[0].viewport,n=new Qt({vertexShader:Tg,fragmentShader:Ag,uniforms:{depthColor:{value:this.texture},depthWidth:{value:e.z},depthHeight:{value:e.w}}});this.mesh=new Jt(new Ei(20,20),n)}return this.mesh}reset(){this.texture=null,this.mesh=null}getDepthTexture(){return this.texture}},al=class extends Qn{constructor(t,e){super();let n=this,s=null,r=1,a=null,o="local-floor",l=1,c=null,h=null,u=null,f=null,p=null,g=null,v=new rl,m=e.getContextAttributes(),d=null,y=null,_=[],x=[],P=new jt,E=null,A=new Ce;A.viewport=new xe;let C=new Ce;C.viewport=new xe;let b=[A,C],w=new sl,R=null,L=null;this.cameraAutoUpdate=!0,this.enabled=!1,this.isPresenting=!1,this.getController=function(W){let Q=_[W];return Q===void 0&&(Q=new Cs,_[W]=Q),Q.getTargetRaySpace()},this.getControllerGrip=function(W){let Q=_[W];return Q===void 0&&(Q=new Cs,_[W]=Q),Q.getGripSpace()},this.getHand=function(W){let Q=_[W];return Q===void 0&&(Q=new Cs,_[W]=Q),Q.getHandSpace()};function O(W){let Q=x.indexOf(W.inputSource);if(Q===-1)return;let ut=_[Q];ut!==void 0&&(ut.update(W.inputSource,W.frame,c||a),ut.dispatchEvent({type:W.type,data:W.inputSource}))}function B(){s.removeEventListener("select",O),s.removeEventListener("selectstart",O),s.removeEventListener("selectend",O),s.removeEventListener("squeeze",O),s.removeEventListener("squeezestart",O),s.removeEventListener("squeezeend",O),s.removeEventListener("end",B),s.removeEventListener("inputsourceschange",G);for(let W=0;W<_.length;W++){let Q=x[W];Q!==null&&(x[W]=null,_[W].disconnect(Q))}R=null,L=null,v.reset(),t.setRenderTarget(d),p=null,f=null,u=null,s=null,y=null,Lt.stop(),n.isPresenting=!1,t.setPixelRatio(E),t.setSize(P.width,P.height,!1),n.dispatchEvent({type:"sessionend"})}this.setFramebufferScaleFactor=function(W){r=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change framebuffer scale while presenting.")},this.setReferenceSpaceType=function(W){o=W,n.isPresenting===!0&&console.warn("THREE.WebXRManager: Cannot change reference space type while presenting.")},this.getReferenceSpace=function(){return c||a},this.setReferenceSpace=function(W){c=W},this.getBaseLayer=function(){return f!==null?f:p},this.getBinding=function(){return u},this.getFrame=function(){return g},this.getSession=function(){return s},this.setSession=async function(W){if(s=W,s!==null){if(d=t.getRenderTarget(),s.addEventListener("select",O),s.addEventListener("selectstart",O),s.addEventListener("selectend",O),s.addEventListener("squeeze",O),s.addEventListener("squeezestart",O),s.addEventListener("squeezeend",O),s.addEventListener("end",B),s.addEventListener("inputsourceschange",G),m.xrCompatible!==!0&&await e.makeXRCompatible(),E=t.getPixelRatio(),t.getSize(P),s.renderState.layers===void 0){let Q={antialias:m.antialias,alpha:!0,depth:m.depth,stencil:m.stencil,framebufferScaleFactor:r};p=new XRWebGLLayer(s,e,Q),s.updateRenderState({baseLayer:p}),t.setPixelRatio(1),t.setSize(p.framebufferWidth,p.framebufferHeight,!1),y=new Re(p.framebufferWidth,p.framebufferHeight,{format:ln,type:In,colorSpace:t.outputColorSpace,stencilBuffer:m.stencil})}else{let Q=null,ut=null,$=null;m.depth&&($=m.stencil?e.DEPTH24_STENCIL8:e.DEPTH_COMPONENT24,Q=m.stencil?is:Ki,ut=m.stencil?ns:Qe);let yt={colorFormat:e.RGBA8,depthFormat:$,scaleFactor:r};u=new XRWebGLBinding(s,e),f=u.createProjectionLayer(yt),s.updateRenderState({layers:[f]}),t.setPixelRatio(1),t.setSize(f.textureWidth,f.textureHeight,!1),y=new Re(f.textureWidth,f.textureHeight,{format:ln,type:In,depthTexture:new Dn(f.textureWidth,f.textureHeight,ut,void 0,void 0,void 0,void 0,void 0,void 0,Q),stencilBuffer:m.stencil,colorSpace:t.outputColorSpace,samples:m.antialias?4:0,resolveDepthBuffer:f.ignoreDepthValues===!1})}y.isXRRenderTarget=!0,this.setFoveation(l),c=null,a=await s.requestReferenceSpace(o),Lt.setContext(s),Lt.start(),n.isPresenting=!0,n.dispatchEvent({type:"sessionstart"})}},this.getEnvironmentBlendMode=function(){if(s!==null)return s.environmentBlendMode},this.getDepthTexture=function(){return v.getDepthTexture()};function G(W){for(let Q=0;Q<W.removed.length;Q++){let ut=W.removed[Q],$=x.indexOf(ut);$>=0&&(x[$]=null,_[$].disconnect(ut))}for(let Q=0;Q<W.added.length;Q++){let ut=W.added[Q],$=x.indexOf(ut);if($===-1){for(let Mt=0;Mt<_.length;Mt++)if(Mt>=x.length){x.push(ut),$=Mt;break}else if(x[Mt]===null){x[Mt]=ut,$=Mt;break}if($===-1)break}let yt=_[$];yt&&yt.connect(ut)}}let V=new D,nt=new D;function X(W,Q,ut){V.setFromMatrixPosition(Q.matrixWorld),nt.setFromMatrixPosition(ut.matrixWorld);let $=V.distanceTo(nt),yt=Q.projectionMatrix.elements,Mt=ut.projectionMatrix.elements,zt=yt[14]/(yt[10]-1),$t=yt[14]/(yt[10]+1),gt=(yt[9]+1)/yt[5],Ut=(yt[9]-1)/yt[5],I=(yt[8]-1)/yt[0],Zt=(Mt[8]+1)/Mt[0],lt=zt*I,_t=zt*Zt,ct=$/(-I+Zt),It=ct*-I;if(Q.matrixWorld.decompose(W.position,W.quaternion,W.scale),W.translateX(It),W.translateZ(ct),W.matrixWorld.compose(W.position,W.quaternion,W.scale),W.matrixWorldInverse.copy(W.matrixWorld).invert(),yt[10]===-1)W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse);else{let wt=zt+ct,T=$t+ct,M=lt-It,z=_t+($-It),K=gt*$t/T*wt,J=Ut*$t/T*wt;W.projectionMatrix.makePerspective(M,z,K,J,wt,T),W.projectionMatrixInverse.copy(W.projectionMatrix).invert()}}function rt(W,Q){Q===null?W.matrixWorld.copy(W.matrix):W.matrixWorld.multiplyMatrices(Q.matrixWorld,W.matrix),W.matrixWorldInverse.copy(W.matrixWorld).invert()}this.updateCamera=function(W){if(s===null)return;let Q=W.near,ut=W.far;v.texture!==null&&(v.depthNear>0&&(Q=v.depthNear),v.depthFar>0&&(ut=v.depthFar)),w.near=C.near=A.near=Q,w.far=C.far=A.far=ut,(R!==w.near||L!==w.far)&&(s.updateRenderState({depthNear:w.near,depthFar:w.far}),R=w.near,L=w.far),A.layers.mask=W.layers.mask|2,C.layers.mask=W.layers.mask|4,w.layers.mask=A.layers.mask|C.layers.mask;let $=W.parent,yt=w.cameras;rt(w,$);for(let Mt=0;Mt<yt.length;Mt++)rt(yt[Mt],$);yt.length===2?X(w,A,C):w.projectionMatrix.copy(A.projectionMatrix),ot(W,w,$)};function ot(W,Q,ut){ut===null?W.matrix.copy(Q.matrixWorld):(W.matrix.copy(ut.matrixWorld),W.matrix.invert(),W.matrix.multiply(Q.matrixWorld)),W.matrix.decompose(W.position,W.quaternion,W.scale),W.updateMatrixWorld(!0),W.projectionMatrix.copy(Q.projectionMatrix),W.projectionMatrixInverse.copy(Q.projectionMatrixInverse),W.isPerspectiveCamera&&(W.fov=Go*2*Math.atan(1/W.projectionMatrix.elements[5]),W.zoom=1)}this.getCamera=function(){return w},this.getFoveation=function(){if(!(f===null&&p===null))return l},this.setFoveation=function(W){l=W,f!==null&&(f.fixedFoveation=W),p!==null&&p.fixedFoveation!==void 0&&(p.fixedFoveation=W)},this.hasDepthSensing=function(){return v.texture!==null},this.getDepthSensingMesh=function(){return v.getMesh(w)};let At=null;function Nt(W,Q){if(h=Q.getViewerPose(c||a),g=Q,h!==null){let ut=h.views;p!==null&&(t.setRenderTargetFramebuffer(y,p.framebuffer),t.setRenderTarget(y));let $=!1;ut.length!==w.cameras.length&&(w.cameras.length=0,$=!0);for(let Mt=0;Mt<ut.length;Mt++){let zt=ut[Mt],$t=null;if(p!==null)$t=p.getViewport(zt);else{let Ut=u.getViewSubImage(f,zt);$t=Ut.viewport,Mt===0&&(t.setRenderTargetTextures(y,Ut.colorTexture,f.ignoreDepthValues?void 0:Ut.depthStencilTexture),t.setRenderTarget(y))}let gt=b[Mt];gt===void 0&&(gt=new Ce,gt.layers.enable(Mt),gt.viewport=new xe,b[Mt]=gt),gt.matrix.fromArray(zt.transform.matrix),gt.matrix.decompose(gt.position,gt.quaternion,gt.scale),gt.projectionMatrix.fromArray(zt.projectionMatrix),gt.projectionMatrixInverse.copy(gt.projectionMatrix).invert(),gt.viewport.set($t.x,$t.y,$t.width,$t.height),Mt===0&&(w.matrix.copy(gt.matrix),w.matrix.decompose(w.position,w.quaternion,w.scale)),$===!0&&w.cameras.push(gt)}let yt=s.enabledFeatures;if(yt&&yt.includes("depth-sensing")){let Mt=u.getDepthInformation(ut[0]);Mt&&Mt.isValid&&Mt.texture&&v.init(t,Mt,s.renderState)}}for(let ut=0;ut<_.length;ut++){let $=x[ut],yt=_[ut];$!==null&&yt!==void 0&&yt.update($,Q,c||a)}At&&At(W,Q),Q.detectedPlanes&&n.dispatchEvent({type:"planesdetected",data:Q}),g=null}let Lt=new Ah;Lt.setAnimationLoop(Nt),this.setAnimationLoop=function(W){At=W},this.dispose=function(){}}},vi=new Ln,Rg=new ne;function Cg(i,t){function e(m,d){m.matrixAutoUpdate===!0&&m.updateMatrix(),d.value.copy(m.matrix)}function n(m,d){d.color.getRGB(m.fogColor.value,Th(i)),d.isFog?(m.fogNear.value=d.near,m.fogFar.value=d.far):d.isFogExp2&&(m.fogDensity.value=d.density)}function s(m,d,y,_,x){d.isMeshBasicMaterial||d.isMeshLambertMaterial?r(m,d):d.isMeshToonMaterial?(r(m,d),u(m,d)):d.isMeshPhongMaterial?(r(m,d),h(m,d)):d.isMeshStandardMaterial?(r(m,d),f(m,d),d.isMeshPhysicalMaterial&&p(m,d,x)):d.isMeshMatcapMaterial?(r(m,d),g(m,d)):d.isMeshDepthMaterial?r(m,d):d.isMeshDistanceMaterial?(r(m,d),v(m,d)):d.isMeshNormalMaterial?r(m,d):d.isLineBasicMaterial?(a(m,d),d.isLineDashedMaterial&&o(m,d)):d.isPointsMaterial?l(m,d,y,_):d.isSpriteMaterial?c(m,d):d.isShadowMaterial?(m.color.value.copy(d.color),m.opacity.value=d.opacity):d.isShaderMaterial&&(d.uniformsNeedUpdate=!1)}function r(m,d){m.opacity.value=d.opacity,d.color&&m.diffuse.value.copy(d.color),d.emissive&&m.emissive.value.copy(d.emissive).multiplyScalar(d.emissiveIntensity),d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.bumpMap&&(m.bumpMap.value=d.bumpMap,e(d.bumpMap,m.bumpMapTransform),m.bumpScale.value=d.bumpScale,d.side===Ne&&(m.bumpScale.value*=-1)),d.normalMap&&(m.normalMap.value=d.normalMap,e(d.normalMap,m.normalMapTransform),m.normalScale.value.copy(d.normalScale),d.side===Ne&&m.normalScale.value.negate()),d.displacementMap&&(m.displacementMap.value=d.displacementMap,e(d.displacementMap,m.displacementMapTransform),m.displacementScale.value=d.displacementScale,m.displacementBias.value=d.displacementBias),d.emissiveMap&&(m.emissiveMap.value=d.emissiveMap,e(d.emissiveMap,m.emissiveMapTransform)),d.specularMap&&(m.specularMap.value=d.specularMap,e(d.specularMap,m.specularMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest);let y=t.get(d),_=y.envMap,x=y.envMapRotation;_&&(m.envMap.value=_,vi.copy(x),vi.x*=-1,vi.y*=-1,vi.z*=-1,_.isCubeTexture&&_.isRenderTargetTexture===!1&&(vi.y*=-1,vi.z*=-1),m.envMapRotation.value.setFromMatrix4(Rg.makeRotationFromEuler(vi)),m.flipEnvMap.value=_.isCubeTexture&&_.isRenderTargetTexture===!1?-1:1,m.reflectivity.value=d.reflectivity,m.ior.value=d.ior,m.refractionRatio.value=d.refractionRatio),d.lightMap&&(m.lightMap.value=d.lightMap,m.lightMapIntensity.value=d.lightMapIntensity,e(d.lightMap,m.lightMapTransform)),d.aoMap&&(m.aoMap.value=d.aoMap,m.aoMapIntensity.value=d.aoMapIntensity,e(d.aoMap,m.aoMapTransform))}function a(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform))}function o(m,d){m.dashSize.value=d.dashSize,m.totalSize.value=d.dashSize+d.gapSize,m.scale.value=d.scale}function l(m,d,y,_){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.size.value=d.size*y,m.scale.value=_*.5,d.map&&(m.map.value=d.map,e(d.map,m.uvTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function c(m,d){m.diffuse.value.copy(d.color),m.opacity.value=d.opacity,m.rotation.value=d.rotation,d.map&&(m.map.value=d.map,e(d.map,m.mapTransform)),d.alphaMap&&(m.alphaMap.value=d.alphaMap,e(d.alphaMap,m.alphaMapTransform)),d.alphaTest>0&&(m.alphaTest.value=d.alphaTest)}function h(m,d){m.specular.value.copy(d.specular),m.shininess.value=Math.max(d.shininess,1e-4)}function u(m,d){d.gradientMap&&(m.gradientMap.value=d.gradientMap)}function f(m,d){m.metalness.value=d.metalness,d.metalnessMap&&(m.metalnessMap.value=d.metalnessMap,e(d.metalnessMap,m.metalnessMapTransform)),m.roughness.value=d.roughness,d.roughnessMap&&(m.roughnessMap.value=d.roughnessMap,e(d.roughnessMap,m.roughnessMapTransform)),d.envMap&&(m.envMapIntensity.value=d.envMapIntensity)}function p(m,d,y){m.ior.value=d.ior,d.sheen>0&&(m.sheenColor.value.copy(d.sheenColor).multiplyScalar(d.sheen),m.sheenRoughness.value=d.sheenRoughness,d.sheenColorMap&&(m.sheenColorMap.value=d.sheenColorMap,e(d.sheenColorMap,m.sheenColorMapTransform)),d.sheenRoughnessMap&&(m.sheenRoughnessMap.value=d.sheenRoughnessMap,e(d.sheenRoughnessMap,m.sheenRoughnessMapTransform))),d.clearcoat>0&&(m.clearcoat.value=d.clearcoat,m.clearcoatRoughness.value=d.clearcoatRoughness,d.clearcoatMap&&(m.clearcoatMap.value=d.clearcoatMap,e(d.clearcoatMap,m.clearcoatMapTransform)),d.clearcoatRoughnessMap&&(m.clearcoatRoughnessMap.value=d.clearcoatRoughnessMap,e(d.clearcoatRoughnessMap,m.clearcoatRoughnessMapTransform)),d.clearcoatNormalMap&&(m.clearcoatNormalMap.value=d.clearcoatNormalMap,e(d.clearcoatNormalMap,m.clearcoatNormalMapTransform),m.clearcoatNormalScale.value.copy(d.clearcoatNormalScale),d.side===Ne&&m.clearcoatNormalScale.value.negate())),d.dispersion>0&&(m.dispersion.value=d.dispersion),d.iridescence>0&&(m.iridescence.value=d.iridescence,m.iridescenceIOR.value=d.iridescenceIOR,m.iridescenceThicknessMinimum.value=d.iridescenceThicknessRange[0],m.iridescenceThicknessMaximum.value=d.iridescenceThicknessRange[1],d.iridescenceMap&&(m.iridescenceMap.value=d.iridescenceMap,e(d.iridescenceMap,m.iridescenceMapTransform)),d.iridescenceThicknessMap&&(m.iridescenceThicknessMap.value=d.iridescenceThicknessMap,e(d.iridescenceThicknessMap,m.iridescenceThicknessMapTransform))),d.transmission>0&&(m.transmission.value=d.transmission,m.transmissionSamplerMap.value=y.texture,m.transmissionSamplerSize.value.set(y.width,y.height),d.transmissionMap&&(m.transmissionMap.value=d.transmissionMap,e(d.transmissionMap,m.transmissionMapTransform)),m.thickness.value=d.thickness,d.thicknessMap&&(m.thicknessMap.value=d.thicknessMap,e(d.thicknessMap,m.thicknessMapTransform)),m.attenuationDistance.value=d.attenuationDistance,m.attenuationColor.value.copy(d.attenuationColor)),d.anisotropy>0&&(m.anisotropyVector.value.set(d.anisotropy*Math.cos(d.anisotropyRotation),d.anisotropy*Math.sin(d.anisotropyRotation)),d.anisotropyMap&&(m.anisotropyMap.value=d.anisotropyMap,e(d.anisotropyMap,m.anisotropyMapTransform))),m.specularIntensity.value=d.specularIntensity,m.specularColor.value.copy(d.specularColor),d.specularColorMap&&(m.specularColorMap.value=d.specularColorMap,e(d.specularColorMap,m.specularColorMapTransform)),d.specularIntensityMap&&(m.specularIntensityMap.value=d.specularIntensityMap,e(d.specularIntensityMap,m.specularIntensityMapTransform))}function g(m,d){d.matcap&&(m.matcap.value=d.matcap)}function v(m,d){let y=t.get(d).light;m.referencePosition.value.setFromMatrixPosition(y.matrixWorld),m.nearDistance.value=y.shadow.camera.near,m.farDistance.value=y.shadow.camera.far}return{refreshFogUniforms:n,refreshMaterialUniforms:s}}function Pg(i,t,e,n){let s={},r={},a=[],o=i.getParameter(i.MAX_UNIFORM_BUFFER_BINDINGS);function l(y,_){let x=_.program;n.uniformBlockBinding(y,x)}function c(y,_){let x=s[y.id];x===void 0&&(g(y),x=h(y),s[y.id]=x,y.addEventListener("dispose",m));let P=_.program;n.updateUBOMapping(y,P);let E=t.render.frame;r[y.id]!==E&&(f(y),r[y.id]=E)}function h(y){let _=u();y.__bindingPointIndex=_;let x=i.createBuffer(),P=y.__size,E=y.usage;return i.bindBuffer(i.UNIFORM_BUFFER,x),i.bufferData(i.UNIFORM_BUFFER,P,E),i.bindBuffer(i.UNIFORM_BUFFER,null),i.bindBufferBase(i.UNIFORM_BUFFER,_,x),x}function u(){for(let y=0;y<o;y++)if(a.indexOf(y)===-1)return a.push(y),y;return console.error("THREE.WebGLRenderer: Maximum number of simultaneously usable uniforms groups reached."),0}function f(y){let _=s[y.id],x=y.uniforms,P=y.__cache;i.bindBuffer(i.UNIFORM_BUFFER,_);for(let E=0,A=x.length;E<A;E++){let C=Array.isArray(x[E])?x[E]:[x[E]];for(let b=0,w=C.length;b<w;b++){let R=C[b];if(p(R,E,b,P)===!0){let L=R.__offset,O=Array.isArray(R.value)?R.value:[R.value],B=0;for(let G=0;G<O.length;G++){let V=O[G],nt=v(V);typeof V=="number"||typeof V=="boolean"?(R.__data[0]=V,i.bufferSubData(i.UNIFORM_BUFFER,L+B,R.__data)):V.isMatrix3?(R.__data[0]=V.elements[0],R.__data[1]=V.elements[1],R.__data[2]=V.elements[2],R.__data[3]=0,R.__data[4]=V.elements[3],R.__data[5]=V.elements[4],R.__data[6]=V.elements[5],R.__data[7]=0,R.__data[8]=V.elements[6],R.__data[9]=V.elements[7],R.__data[10]=V.elements[8],R.__data[11]=0):(V.toArray(R.__data,B),B+=nt.storage/Float32Array.BYTES_PER_ELEMENT)}i.bufferSubData(i.UNIFORM_BUFFER,L,R.__data)}}}i.bindBuffer(i.UNIFORM_BUFFER,null)}function p(y,_,x,P){let E=y.value,A=_+"_"+x;if(P[A]===void 0)return typeof E=="number"||typeof E=="boolean"?P[A]=E:P[A]=E.clone(),!0;{let C=P[A];if(typeof E=="number"||typeof E=="boolean"){if(C!==E)return P[A]=E,!0}else if(C.equals(E)===!1)return C.copy(E),!0}return!1}function g(y){let _=y.uniforms,x=0,P=16;for(let A=0,C=_.length;A<C;A++){let b=Array.isArray(_[A])?_[A]:[_[A]];for(let w=0,R=b.length;w<R;w++){let L=b[w],O=Array.isArray(L.value)?L.value:[L.value];for(let B=0,G=O.length;B<G;B++){let V=O[B],nt=v(V),X=x%P,rt=X%nt.boundary,ot=X+rt;x+=rt,ot!==0&&P-ot<nt.storage&&(x+=P-ot),L.__data=new Float32Array(nt.storage/Float32Array.BYTES_PER_ELEMENT),L.__offset=x,x+=nt.storage}}}let E=x%P;return E>0&&(x+=P-E),y.__size=x,y.__cache={},this}function v(y){let _={boundary:0,storage:0};return typeof y=="number"||typeof y=="boolean"?(_.boundary=4,_.storage=4):y.isVector2?(_.boundary=8,_.storage=8):y.isVector3||y.isColor?(_.boundary=16,_.storage=12):y.isVector4?(_.boundary=16,_.storage=16):y.isMatrix3?(_.boundary=48,_.storage=48):y.isMatrix4?(_.boundary=64,_.storage=64):y.isTexture?console.warn("THREE.WebGLRenderer: Texture samplers can not be part of an uniforms group."):console.warn("THREE.WebGLRenderer: Unsupported uniform value type.",y),_}function m(y){let _=y.target;_.removeEventListener("dispose",m);let x=a.indexOf(_.__bindingPointIndex);a.splice(x,1),i.deleteBuffer(s[_.id]),delete s[_.id],delete r[_.id]}function d(){for(let y in s)i.deleteBuffer(s[y]);a=[],s={},r={}}return{bind:l,update:c,dispose:d}}var Br=class{constructor(t={}){let{canvas:e=Nf(),context:n=null,depth:s=!0,stencil:r=!1,alpha:a=!1,antialias:o=!1,premultipliedAlpha:l=!0,preserveDrawingBuffer:c=!1,powerPreference:h="default",failIfMajorPerformanceCaveat:u=!1,reverseDepthBuffer:f=!1}=t;this.isWebGLRenderer=!0;let p;if(n!==null){if(typeof WebGLRenderingContext<"u"&&n instanceof WebGLRenderingContext)throw new Error("THREE.WebGLRenderer: WebGL 1 is not supported since r163.");p=n.getContextAttributes().alpha}else p=a;let g=new Uint32Array(4),v=new Int32Array(4),m=null,d=null,y=[],_=[];this.domElement=e,this.debug={checkShaderErrors:!0,onShaderError:null},this.autoClear=!0,this.autoClearColor=!0,this.autoClearDepth=!0,this.autoClearStencil=!0,this.sortObjects=!0,this.clippingPlanes=[],this.localClippingEnabled=!1,this._outputColorSpace=je,this.toneMapping=Jn,this.toneMappingExposure=1;let x=this,P=!1,E=0,A=0,C=null,b=-1,w=null,R=new xe,L=new xe,O=null,B=new Bt(0),G=0,V=e.width,nt=e.height,X=1,rt=null,ot=null,At=new xe(0,0,V,nt),Nt=new xe(0,0,V,nt),Lt=!1,W=new zr,Q=!1,ut=!1,$=new ne,yt=new ne,Mt=new D,zt=new xe,$t={background:null,fog:null,environment:null,overrideMaterial:null,isScene:!0},gt=!1;function Ut(){return C===null?X:1}let I=n;function Zt(S,U){return e.getContext(S,U)}try{let S={alpha:!0,depth:s,stencil:r,antialias:o,premultipliedAlpha:l,preserveDrawingBuffer:c,powerPreference:h,failIfMajorPerformanceCaveat:u};if("setAttribute"in e&&e.setAttribute("data-engine",`three.js r${xl}`),e.addEventListener("webglcontextlost",tt,!1),e.addEventListener("webglcontextrestored",vt,!1),e.addEventListener("webglcontextcreationerror",pt,!1),I===null){let U="webgl2";if(I=Zt(U,S),I===null)throw Zt(U)?new Error("Error creating WebGL context with your selected attributes."):new Error("Error creating WebGL context.")}}catch(S){throw console.error("THREE.WebGLRenderer: "+S.message),S}let lt,_t,ct,It,wt,T,M,z,K,J,Z,bt,at,dt,Kt,it,St,Ot,Ht,Et,te,qt,ce,N;function ft(){lt=new q0(I),lt.init(),qt=new Sg(I,lt),_t=new k0(I,lt,t,qt),ct=new Mg(I,lt),_t.reverseDepthBuffer&&f&&ct.buffers.depth.setReversed(!0),It=new Z0(I),wt=new lg,T=new bg(I,lt,ct,wt,_t,qt,It),M=new V0(x),z=new X0(x),K=new nd(I),ce=new O0(I,K),J=new Y0(I,K,It,ce),Z=new J0(I,J,K,It),Ht=new K0(I,_t,T),it=new H0(wt),bt=new og(x,M,z,lt,_t,ce,it),at=new Cg(x,wt),dt=new hg,Kt=new gg(lt),Ot=new z0(x,M,z,ct,Z,p,l),St=new yg(x,Z,_t),N=new Pg(I,It,_t,ct),Et=new B0(I,lt,It),te=new $0(I,lt,It),It.programs=bt.programs,x.capabilities=_t,x.extensions=lt,x.properties=wt,x.renderLists=dt,x.shadowMap=St,x.state=ct,x.info=It}ft();let Y=new al(x,I);this.xr=Y,this.getContext=function(){return I},this.getContextAttributes=function(){return I.getContextAttributes()},this.forceContextLoss=function(){let S=lt.get("WEBGL_lose_context");S&&S.loseContext()},this.forceContextRestore=function(){let S=lt.get("WEBGL_lose_context");S&&S.restoreContext()},this.getPixelRatio=function(){return X},this.setPixelRatio=function(S){S!==void 0&&(X=S,this.setSize(V,nt,!1))},this.getSize=function(S){return S.set(V,nt)},this.setSize=function(S,U,k=!0){if(Y.isPresenting){console.warn("THREE.WebGLRenderer: Can't change size while VR device is presenting.");return}V=S,nt=U,e.width=Math.floor(S*X),e.height=Math.floor(U*X),k===!0&&(e.style.width=S+"px",e.style.height=U+"px"),this.setViewport(0,0,S,U)},this.getDrawingBufferSize=function(S){return S.set(V*X,nt*X).floor()},this.setDrawingBufferSize=function(S,U,k){V=S,nt=U,X=k,e.width=Math.floor(S*k),e.height=Math.floor(U*k),this.setViewport(0,0,S,U)},this.getCurrentViewport=function(S){return S.copy(R)},this.getViewport=function(S){return S.copy(At)},this.setViewport=function(S,U,k,H){S.isVector4?At.set(S.x,S.y,S.z,S.w):At.set(S,U,k,H),ct.viewport(R.copy(At).multiplyScalar(X).round())},this.getScissor=function(S){return S.copy(Nt)},this.setScissor=function(S,U,k,H){S.isVector4?Nt.set(S.x,S.y,S.z,S.w):Nt.set(S,U,k,H),ct.scissor(L.copy(Nt).multiplyScalar(X).round())},this.getScissorTest=function(){return Lt},this.setScissorTest=function(S){ct.setScissorTest(Lt=S)},this.setOpaqueSort=function(S){rt=S},this.setTransparentSort=function(S){ot=S},this.getClearColor=function(S){return S.copy(Ot.getClearColor())},this.setClearColor=function(){Ot.setClearColor.apply(Ot,arguments)},this.getClearAlpha=function(){return Ot.getClearAlpha()},this.setClearAlpha=function(){Ot.setClearAlpha.apply(Ot,arguments)},this.clear=function(S=!0,U=!0,k=!0){let H=0;if(S){let F=!1;if(C!==null){let st=C.texture.format;F=st===Sl||st===bl||st===wl}if(F){let st=C.texture.type,mt=st===In||st===Qe||st===Is||st===ns||st===_l||st===Ml,Rt=Ot.getClearColor(),Ct=Ot.getClearAlpha(),Vt=Rt.r,Wt=Rt.g,Pt=Rt.b;mt?(g[0]=Vt,g[1]=Wt,g[2]=Pt,g[3]=Ct,I.clearBufferuiv(I.COLOR,0,g)):(v[0]=Vt,v[1]=Wt,v[2]=Pt,v[3]=Ct,I.clearBufferiv(I.COLOR,0,v))}else H|=I.COLOR_BUFFER_BIT}U&&(H|=I.DEPTH_BUFFER_BIT),k&&(H|=I.STENCIL_BUFFER_BIT,this.state.buffers.stencil.setMask(4294967295)),I.clear(H)},this.clearColor=function(){this.clear(!0,!1,!1)},this.clearDepth=function(){this.clear(!1,!0,!1)},this.clearStencil=function(){this.clear(!1,!1,!0)},this.dispose=function(){e.removeEventListener("webglcontextlost",tt,!1),e.removeEventListener("webglcontextrestored",vt,!1),e.removeEventListener("webglcontextcreationerror",pt,!1),dt.dispose(),Kt.dispose(),wt.dispose(),M.dispose(),z.dispose(),Z.dispose(),ce.dispose(),N.dispose(),bt.dispose(),Y.dispose(),Y.removeEventListener("sessionstart",ic),Y.removeEventListener("sessionend",sc),ui.stop()};function tt(S){S.preventDefault(),console.log("THREE.WebGLRenderer: Context Lost."),P=!0}function vt(){console.log("THREE.WebGLRenderer: Context Restored."),P=!1;let S=It.autoReset,U=St.enabled,k=St.autoUpdate,H=St.needsUpdate,F=St.type;ft(),It.autoReset=S,St.enabled=U,St.autoUpdate=k,St.needsUpdate=H,St.type=F}function pt(S){console.error("THREE.WebGLRenderer: A WebGL context could not be created. Reason: ",S.statusMessage)}function Gt(S){let U=S.target;U.removeEventListener("dispose",Gt),ge(U)}function ge(S){Pe(S),wt.remove(S)}function Pe(S){let U=wt.get(S).programs;U!==void 0&&(U.forEach(function(k){bt.releaseProgram(k)}),S.isShaderMaterial&&bt.releaseShaderCache(S))}this.renderBufferDirect=function(S,U,k,H,F,st){U===null&&(U=$t);let mt=F.isMesh&&F.matrixWorld.determinant()<0,Rt=Hu(S,U,k,H,F);ct.setMaterial(H,mt);let Ct=k.index,Vt=1;if(H.wireframe===!0){if(Ct=J.getWireframeAttribute(k),Ct===void 0)return;Vt=2}let Wt=k.drawRange,Pt=k.attributes.position,ie=Wt.start*Vt,he=(Wt.start+Wt.count)*Vt;st!==null&&(ie=Math.max(ie,st.start*Vt),he=Math.min(he,(st.start+st.count)*Vt)),Ct!==null?(ie=Math.max(ie,0),he=Math.min(he,Ct.count)):Pt!=null&&(ie=Math.max(ie,0),he=Math.min(he,Pt.count));let ue=he-ie;if(ue<0||ue===1/0)return;ce.setup(F,H,Rt,k,Ct);let ke,re=Et;if(Ct!==null&&(ke=K.get(Ct),re=te,re.setIndex(ke)),F.isMesh)H.wireframe===!0?(ct.setLineWidth(H.wireframeLinewidth*Ut()),re.setMode(I.LINES)):re.setMode(I.TRIANGLES);else if(F.isLine){let Dt=H.linewidth;Dt===void 0&&(Dt=1),ct.setLineWidth(Dt*Ut()),F.isLineSegments?re.setMode(I.LINES):F.isLineLoop?re.setMode(I.LINE_LOOP):re.setMode(I.LINE_STRIP)}else F.isPoints?re.setMode(I.POINTS):F.isSprite&&re.setMode(I.TRIANGLES);if(F.isBatchedMesh)if(F._multiDrawInstances!==null)re.renderMultiDrawInstances(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount,F._multiDrawInstances);else if(lt.get("WEBGL_multi_draw"))re.renderMultiDraw(F._multiDrawStarts,F._multiDrawCounts,F._multiDrawCount);else{let Dt=F._multiDrawStarts,_n=F._multiDrawCounts,ae=F._multiDrawCount,sn=Ct?K.get(Ct).bytesPerElement:1,Di=wt.get(H).currentProgram.getUniforms();for(let Xe=0;Xe<ae;Xe++)Di.setValue(I,"_gl_DrawID",Xe),re.render(Dt[Xe]/sn,_n[Xe])}else if(F.isInstancedMesh)re.renderInstances(ie,ue,F.count);else if(k.isInstancedBufferGeometry){let Dt=k._maxInstanceCount!==void 0?k._maxInstanceCount:1/0,_n=Math.min(k.instanceCount,Dt);re.renderInstances(ie,ue,_n)}else re.render(ie,ue)};function oe(S,U,k){S.transparent===!0&&S.side===me&&S.forceSinglePass===!1?(S.side=Ne,S.needsUpdate=!0,Qs(S,U,k),S.side=jn,S.needsUpdate=!0,Qs(S,U,k),S.side=me):Qs(S,U,k)}this.compile=function(S,U,k=null){k===null&&(k=S),d=Kt.get(k),d.init(U),_.push(d),k.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),S!==k&&S.traverseVisible(function(F){F.isLight&&F.layers.test(U.layers)&&(d.pushLight(F),F.castShadow&&d.pushShadow(F))}),d.setupLights();let H=new Set;return S.traverse(function(F){if(!(F.isMesh||F.isPoints||F.isLine||F.isSprite))return;let st=F.material;if(st)if(Array.isArray(st))for(let mt=0;mt<st.length;mt++){let Rt=st[mt];oe(Rt,k,F),H.add(Rt)}else oe(st,k,F),H.add(st)}),_.pop(),d=null,H},this.compileAsync=function(S,U,k=null){let H=this.compile(S,U,k);return new Promise(F=>{function st(){if(H.forEach(function(mt){wt.get(mt).currentProgram.isReady()&&H.delete(mt)}),H.size===0){F(S);return}setTimeout(st,10)}lt.get("KHR_parallel_shader_compile")!==null?st():setTimeout(st,10)})};let nn=null;function yn(S){nn&&nn(S)}function ic(){ui.stop()}function sc(){ui.start()}let ui=new Ah;ui.setAnimationLoop(yn),typeof self<"u"&&ui.setContext(self),this.setAnimationLoop=function(S){nn=S,Y.setAnimationLoop(S),S===null?ui.stop():ui.start()},Y.addEventListener("sessionstart",ic),Y.addEventListener("sessionend",sc),this.render=function(S,U){if(U!==void 0&&U.isCamera!==!0){console.error("THREE.WebGLRenderer.render: camera is not an instance of THREE.Camera.");return}if(P===!0)return;if(S.matrixWorldAutoUpdate===!0&&S.updateMatrixWorld(),U.parent===null&&U.matrixWorldAutoUpdate===!0&&U.updateMatrixWorld(),Y.enabled===!0&&Y.isPresenting===!0&&(Y.cameraAutoUpdate===!0&&Y.updateCamera(U),U=Y.getCamera()),S.isScene===!0&&S.onBeforeRender(x,S,U,C),d=Kt.get(S,_.length),d.init(U),_.push(d),yt.multiplyMatrices(U.projectionMatrix,U.matrixWorldInverse),W.setFromProjectionMatrix(yt),ut=this.localClippingEnabled,Q=it.init(this.clippingPlanes,ut),m=dt.get(S,y.length),m.init(),y.push(m),Y.enabled===!0&&Y.isPresenting===!0){let st=x.xr.getDepthSensingMesh();st!==null&&Ea(st,U,-1/0,x.sortObjects)}Ea(S,U,0,x.sortObjects),m.finish(),x.sortObjects===!0&&m.sort(rt,ot),gt=Y.enabled===!1||Y.isPresenting===!1||Y.hasDepthSensing()===!1,gt&&Ot.addToRenderList(m,S),this.info.render.frame++,Q===!0&&it.beginShadows();let k=d.state.shadowsArray;St.render(k,S,U),Q===!0&&it.endShadows(),this.info.autoReset===!0&&this.info.reset();let H=m.opaque,F=m.transmissive;if(d.setupLights(),U.isArrayCamera){let st=U.cameras;if(F.length>0)for(let mt=0,Rt=st.length;mt<Rt;mt++){let Ct=st[mt];ac(H,F,S,Ct)}gt&&Ot.render(S);for(let mt=0,Rt=st.length;mt<Rt;mt++){let Ct=st[mt];rc(m,S,Ct,Ct.viewport)}}else F.length>0&&ac(H,F,S,U),gt&&Ot.render(S),rc(m,S,U);C!==null&&(T.updateMultisampleRenderTarget(C),T.updateRenderTargetMipmap(C)),S.isScene===!0&&S.onAfterRender(x,S,U),ce.resetDefaultState(),b=-1,w=null,_.pop(),_.length>0?(d=_[_.length-1],Q===!0&&it.setGlobalState(x.clippingPlanes,d.state.camera)):d=null,y.pop(),y.length>0?m=y[y.length-1]:m=null};function Ea(S,U,k,H){if(S.visible===!1)return;if(S.layers.test(U.layers)){if(S.isGroup)k=S.renderOrder;else if(S.isLOD)S.autoUpdate===!0&&S.update(U);else if(S.isLight)d.pushLight(S),S.castShadow&&d.pushShadow(S);else if(S.isSprite){if(!S.frustumCulled||W.intersectsSprite(S)){H&&zt.setFromMatrixPosition(S.matrixWorld).applyMatrix4(yt);let mt=Z.update(S),Rt=S.material;Rt.visible&&m.push(S,mt,Rt,k,zt.z,null)}}else if((S.isMesh||S.isLine||S.isPoints)&&(!S.frustumCulled||W.intersectsObject(S))){let mt=Z.update(S),Rt=S.material;if(H&&(S.boundingSphere!==void 0?(S.boundingSphere===null&&S.computeBoundingSphere(),zt.copy(S.boundingSphere.center)):(mt.boundingSphere===null&&mt.computeBoundingSphere(),zt.copy(mt.boundingSphere.center)),zt.applyMatrix4(S.matrixWorld).applyMatrix4(yt)),Array.isArray(Rt)){let Ct=mt.groups;for(let Vt=0,Wt=Ct.length;Vt<Wt;Vt++){let Pt=Ct[Vt],ie=Rt[Pt.materialIndex];ie&&ie.visible&&m.push(S,mt,ie,k,zt.z,Pt)}}else Rt.visible&&m.push(S,mt,Rt,k,zt.z,null)}}let st=S.children;for(let mt=0,Rt=st.length;mt<Rt;mt++)Ea(st[mt],U,k,H)}function rc(S,U,k,H){let F=S.opaque,st=S.transmissive,mt=S.transparent;d.setupLightsView(k),Q===!0&&it.setGlobalState(x.clippingPlanes,k),H&&ct.viewport(R.copy(H)),F.length>0&&js(F,U,k),st.length>0&&js(st,U,k),mt.length>0&&js(mt,U,k),ct.buffers.depth.setTest(!0),ct.buffers.depth.setMask(!0),ct.buffers.color.setMask(!0),ct.setPolygonOffset(!1)}function ac(S,U,k,H){if((k.isScene===!0?k.overrideMaterial:null)!==null)return;d.state.transmissionRenderTarget[H.id]===void 0&&(d.state.transmissionRenderTarget[H.id]=new Re(1,1,{generateMipmaps:!0,type:lt.has("EXT_color_buffer_half_float")||lt.has("EXT_color_buffer_float")?Ri:In,minFilter:bi,samples:4,stencilBuffer:r,resolveDepthBuffer:!1,resolveStencilBuffer:!1,colorSpace:ee.workingColorSpace}));let st=d.state.transmissionRenderTarget[H.id],mt=H.viewport||R;st.setSize(mt.z,mt.w);let Rt=x.getRenderTarget();x.setRenderTarget(st),x.getClearColor(B),G=x.getClearAlpha(),G<1&&x.setClearColor(16777215,.5),x.clear(),gt&&Ot.render(k);let Ct=x.toneMapping;x.toneMapping=Jn;let Vt=H.viewport;if(H.viewport!==void 0&&(H.viewport=void 0),d.setupLightsView(H),Q===!0&&it.setGlobalState(x.clippingPlanes,H),js(S,k,H),T.updateMultisampleRenderTarget(st),T.updateRenderTargetMipmap(st),lt.has("WEBGL_multisampled_render_to_texture")===!1){let Wt=!1;for(let Pt=0,ie=U.length;Pt<ie;Pt++){let he=U[Pt],ue=he.object,ke=he.geometry,re=he.material,Dt=he.group;if(re.side===me&&ue.layers.test(H.layers)){let _n=re.side;re.side=Ne,re.needsUpdate=!0,oc(ue,k,H,ke,re,Dt),re.side=_n,re.needsUpdate=!0,Wt=!0}}Wt===!0&&(T.updateMultisampleRenderTarget(st),T.updateRenderTargetMipmap(st))}x.setRenderTarget(Rt),x.setClearColor(B,G),Vt!==void 0&&(H.viewport=Vt),x.toneMapping=Ct}function js(S,U,k){let H=U.isScene===!0?U.overrideMaterial:null;for(let F=0,st=S.length;F<st;F++){let mt=S[F],Rt=mt.object,Ct=mt.geometry,Vt=H===null?mt.material:H,Wt=mt.group;Rt.layers.test(k.layers)&&oc(Rt,U,k,Ct,Vt,Wt)}}function oc(S,U,k,H,F,st){S.onBeforeRender(x,U,k,H,F,st),S.modelViewMatrix.multiplyMatrices(k.matrixWorldInverse,S.matrixWorld),S.normalMatrix.getNormalMatrix(S.modelViewMatrix),F.onBeforeRender(x,U,k,H,S,st),F.transparent===!0&&F.side===me&&F.forceSinglePass===!1?(F.side=Ne,F.needsUpdate=!0,x.renderBufferDirect(k,U,H,F,S,st),F.side=jn,F.needsUpdate=!0,x.renderBufferDirect(k,U,H,F,S,st),F.side=me):x.renderBufferDirect(k,U,H,F,S,st),S.onAfterRender(x,U,k,H,F,st)}function Qs(S,U,k){U.isScene!==!0&&(U=$t);let H=wt.get(S),F=d.state.lights,st=d.state.shadowsArray,mt=F.state.version,Rt=bt.getParameters(S,F.state,st,U,k),Ct=bt.getProgramCacheKey(Rt),Vt=H.programs;H.environment=S.isMeshStandardMaterial?U.environment:null,H.fog=U.fog,H.envMap=(S.isMeshStandardMaterial?z:M).get(S.envMap||H.environment),H.envMapRotation=H.environment!==null&&S.envMap===null?U.environmentRotation:S.envMapRotation,Vt===void 0&&(S.addEventListener("dispose",Gt),Vt=new Map,H.programs=Vt);let Wt=Vt.get(Ct);if(Wt!==void 0){if(H.currentProgram===Wt&&H.lightsStateVersion===mt)return cc(S,Rt),Wt}else Rt.uniforms=bt.getUniforms(S),S.onBeforeCompile(Rt,x),Wt=bt.acquireProgram(Rt,Ct),Vt.set(Ct,Wt),H.uniforms=Rt.uniforms;let Pt=H.uniforms;return(!S.isShaderMaterial&&!S.isRawShaderMaterial||S.clipping===!0)&&(Pt.clippingPlanes=it.uniform),cc(S,Rt),H.needsLights=Gu(S),H.lightsStateVersion=mt,H.needsLights&&(Pt.ambientLightColor.value=F.state.ambient,Pt.lightProbe.value=F.state.probe,Pt.directionalLights.value=F.state.directional,Pt.directionalLightShadows.value=F.state.directionalShadow,Pt.spotLights.value=F.state.spot,Pt.spotLightShadows.value=F.state.spotShadow,Pt.rectAreaLights.value=F.state.rectArea,Pt.ltc_1.value=F.state.rectAreaLTC1,Pt.ltc_2.value=F.state.rectAreaLTC2,Pt.pointLights.value=F.state.point,Pt.pointLightShadows.value=F.state.pointShadow,Pt.hemisphereLights.value=F.state.hemi,Pt.directionalShadowMap.value=F.state.directionalShadowMap,Pt.directionalShadowMatrix.value=F.state.directionalShadowMatrix,Pt.spotShadowMap.value=F.state.spotShadowMap,Pt.spotLightMatrix.value=F.state.spotLightMatrix,Pt.spotLightMap.value=F.state.spotLightMap,Pt.pointShadowMap.value=F.state.pointShadowMap,Pt.pointShadowMatrix.value=F.state.pointShadowMatrix),H.currentProgram=Wt,H.uniformsList=null,Wt}function lc(S){if(S.uniformsList===null){let U=S.currentProgram.getUniforms();S.uniformsList=ji.seqWithValue(U.seq,S.uniforms)}return S.uniformsList}function cc(S,U){let k=wt.get(S);k.outputColorSpace=U.outputColorSpace,k.batching=U.batching,k.batchingColor=U.batchingColor,k.instancing=U.instancing,k.instancingColor=U.instancingColor,k.instancingMorph=U.instancingMorph,k.skinning=U.skinning,k.morphTargets=U.morphTargets,k.morphNormals=U.morphNormals,k.morphColors=U.morphColors,k.morphTargetsCount=U.morphTargetsCount,k.numClippingPlanes=U.numClippingPlanes,k.numIntersection=U.numClipIntersection,k.vertexAlphas=U.vertexAlphas,k.vertexTangents=U.vertexTangents,k.toneMapping=U.toneMapping}function Hu(S,U,k,H,F){U.isScene!==!0&&(U=$t),T.resetTextureUnits();let st=U.fog,mt=H.isMeshStandardMaterial?U.environment:null,Rt=C===null?x.outputColorSpace:C.isXRRenderTarget===!0?C.texture.colorSpace:ni,Ct=(H.isMeshStandardMaterial?z:M).get(H.envMap||mt),Vt=H.vertexColors===!0&&!!k.attributes.color&&k.attributes.color.itemSize===4,Wt=!!k.attributes.tangent&&(!!H.normalMap||H.anisotropy>0),Pt=!!k.morphAttributes.position,ie=!!k.morphAttributes.normal,he=!!k.morphAttributes.color,ue=Jn;H.toneMapped&&(C===null||C.isXRRenderTarget===!0)&&(ue=x.toneMapping);let ke=k.morphAttributes.position||k.morphAttributes.normal||k.morphAttributes.color,re=ke!==void 0?ke.length:0,Dt=wt.get(H),_n=d.state.lights;if(Q===!0&&(ut===!0||S!==w)){let Ke=S===w&&H.id===b;it.setState(H,S,Ke)}let ae=!1;H.version===Dt.__version?(Dt.needsLights&&Dt.lightsStateVersion!==_n.state.version||Dt.outputColorSpace!==Rt||F.isBatchedMesh&&Dt.batching===!1||!F.isBatchedMesh&&Dt.batching===!0||F.isBatchedMesh&&Dt.batchingColor===!0&&F.colorTexture===null||F.isBatchedMesh&&Dt.batchingColor===!1&&F.colorTexture!==null||F.isInstancedMesh&&Dt.instancing===!1||!F.isInstancedMesh&&Dt.instancing===!0||F.isSkinnedMesh&&Dt.skinning===!1||!F.isSkinnedMesh&&Dt.skinning===!0||F.isInstancedMesh&&Dt.instancingColor===!0&&F.instanceColor===null||F.isInstancedMesh&&Dt.instancingColor===!1&&F.instanceColor!==null||F.isInstancedMesh&&Dt.instancingMorph===!0&&F.morphTexture===null||F.isInstancedMesh&&Dt.instancingMorph===!1&&F.morphTexture!==null||Dt.envMap!==Ct||H.fog===!0&&Dt.fog!==st||Dt.numClippingPlanes!==void 0&&(Dt.numClippingPlanes!==it.numPlanes||Dt.numIntersection!==it.numIntersection)||Dt.vertexAlphas!==Vt||Dt.vertexTangents!==Wt||Dt.morphTargets!==Pt||Dt.morphNormals!==ie||Dt.morphColors!==he||Dt.toneMapping!==ue||Dt.morphTargetsCount!==re)&&(ae=!0):(ae=!0,Dt.__version=H.version);let sn=Dt.currentProgram;ae===!0&&(sn=Qs(H,U,F));let Di=!1,Xe=!1,_s=!1,fe=sn.getUniforms(),fn=Dt.uniforms;if(ct.useProgram(sn.program)&&(Di=!0,Xe=!0,_s=!0),H.id!==b&&(b=H.id,Xe=!0),Di||w!==S){ct.buffers.depth.getReversed()?($.copy(S.projectionMatrix),Ff($),zf($),fe.setValue(I,"projectionMatrix",$)):fe.setValue(I,"projectionMatrix",S.projectionMatrix),fe.setValue(I,"viewMatrix",S.matrixWorldInverse);let kn=fe.map.cameraPosition;kn!==void 0&&kn.setValue(I,Mt.setFromMatrixPosition(S.matrixWorld)),_t.logarithmicDepthBuffer&&fe.setValue(I,"logDepthBufFC",2/(Math.log(S.far+1)/Math.LN2)),(H.isMeshPhongMaterial||H.isMeshToonMaterial||H.isMeshLambertMaterial||H.isMeshBasicMaterial||H.isMeshStandardMaterial||H.isShaderMaterial)&&fe.setValue(I,"isOrthographic",S.isOrthographicCamera===!0),w!==S&&(w=S,Xe=!0,_s=!0)}if(F.isSkinnedMesh){fe.setOptional(I,F,"bindMatrix"),fe.setOptional(I,F,"bindMatrixInverse");let Ke=F.skeleton;Ke&&(Ke.boneTexture===null&&Ke.computeBoneTexture(),fe.setValue(I,"boneTexture",Ke.boneTexture,T))}F.isBatchedMesh&&(fe.setOptional(I,F,"batchingTexture"),fe.setValue(I,"batchingTexture",F._matricesTexture,T),fe.setOptional(I,F,"batchingIdTexture"),fe.setValue(I,"batchingIdTexture",F._indirectTexture,T),fe.setOptional(I,F,"batchingColorTexture"),F._colorsTexture!==null&&fe.setValue(I,"batchingColorTexture",F._colorsTexture,T));let Ms=k.morphAttributes;if((Ms.position!==void 0||Ms.normal!==void 0||Ms.color!==void 0)&&Ht.update(F,k,sn),(Xe||Dt.receiveShadow!==F.receiveShadow)&&(Dt.receiveShadow=F.receiveShadow,fe.setValue(I,"receiveShadow",F.receiveShadow)),H.isMeshGouraudMaterial&&H.envMap!==null&&(fn.envMap.value=Ct,fn.flipEnvMap.value=Ct.isCubeTexture&&Ct.isRenderTargetTexture===!1?-1:1),H.isMeshStandardMaterial&&H.envMap===null&&U.environment!==null&&(fn.envMapIntensity.value=U.environmentIntensity),Xe&&(fe.setValue(I,"toneMappingExposure",x.toneMappingExposure),Dt.needsLights&&Vu(fn,_s),st&&H.fog===!0&&at.refreshFogUniforms(fn,st),at.refreshMaterialUniforms(fn,H,X,nt,d.state.transmissionRenderTarget[S.id]),ji.upload(I,lc(Dt),fn,T)),H.isShaderMaterial&&H.uniformsNeedUpdate===!0&&(ji.upload(I,lc(Dt),fn,T),H.uniformsNeedUpdate=!1),H.isSpriteMaterial&&fe.setValue(I,"center",F.center),fe.setValue(I,"modelViewMatrix",F.modelViewMatrix),fe.setValue(I,"normalMatrix",F.normalMatrix),fe.setValue(I,"modelMatrix",F.matrixWorld),H.isShaderMaterial||H.isRawShaderMaterial){let Ke=H.uniformsGroups;for(let kn=0,Hn=Ke.length;kn<Hn;kn++){let hc=Ke[kn];N.update(hc,sn),N.bind(hc,sn)}}return sn}function Vu(S,U){S.ambientLightColor.needsUpdate=U,S.lightProbe.needsUpdate=U,S.directionalLights.needsUpdate=U,S.directionalLightShadows.needsUpdate=U,S.pointLights.needsUpdate=U,S.pointLightShadows.needsUpdate=U,S.spotLights.needsUpdate=U,S.spotLightShadows.needsUpdate=U,S.rectAreaLights.needsUpdate=U,S.hemisphereLights.needsUpdate=U}function Gu(S){return S.isMeshLambertMaterial||S.isMeshToonMaterial||S.isMeshPhongMaterial||S.isMeshStandardMaterial||S.isShadowMaterial||S.isShaderMaterial&&S.lights===!0}this.getActiveCubeFace=function(){return E},this.getActiveMipmapLevel=function(){return A},this.getRenderTarget=function(){return C},this.setRenderTargetTextures=function(S,U,k){wt.get(S.texture).__webglTexture=U,wt.get(S.depthTexture).__webglTexture=k;let H=wt.get(S);H.__hasExternalTextures=!0,H.__autoAllocateDepthBuffer=k===void 0,H.__autoAllocateDepthBuffer||lt.has("WEBGL_multisampled_render_to_texture")===!0&&(console.warn("THREE.WebGLRenderer: Render-to-texture extension was disabled because an external texture was provided"),H.__useRenderToTexture=!1)},this.setRenderTargetFramebuffer=function(S,U){let k=wt.get(S);k.__webglFramebuffer=U,k.__useDefaultFramebuffer=U===void 0},this.setRenderTarget=function(S,U=0,k=0){C=S,E=U,A=k;let H=!0,F=null,st=!1,mt=!1;if(S){let Ct=wt.get(S);if(Ct.__useDefaultFramebuffer!==void 0)ct.bindFramebuffer(I.FRAMEBUFFER,null),H=!1;else if(Ct.__webglFramebuffer===void 0)T.setupRenderTarget(S);else if(Ct.__hasExternalTextures)T.rebindTextures(S,wt.get(S.texture).__webglTexture,wt.get(S.depthTexture).__webglTexture);else if(S.depthBuffer){let Pt=S.depthTexture;if(Ct.__boundDepthTexture!==Pt){if(Pt!==null&&wt.has(Pt)&&(S.width!==Pt.image.width||S.height!==Pt.image.height))throw new Error("WebGLRenderTarget: Attached DepthTexture is initialized to the incorrect size.");T.setupDepthRenderbuffer(S)}}let Vt=S.texture;(Vt.isData3DTexture||Vt.isDataArrayTexture||Vt.isCompressedArrayTexture)&&(mt=!0);let Wt=wt.get(S).__webglFramebuffer;S.isWebGLCubeRenderTarget?(Array.isArray(Wt[U])?F=Wt[U][k]:F=Wt[U],st=!0):S.samples>0&&T.useMultisampledRTT(S)===!1?F=wt.get(S).__webglMultisampledFramebuffer:Array.isArray(Wt)?F=Wt[k]:F=Wt,R.copy(S.viewport),L.copy(S.scissor),O=S.scissorTest}else R.copy(At).multiplyScalar(X).floor(),L.copy(Nt).multiplyScalar(X).floor(),O=Lt;if(ct.bindFramebuffer(I.FRAMEBUFFER,F)&&H&&ct.drawBuffers(S,F),ct.viewport(R),ct.scissor(L),ct.setScissorTest(O),st){let Ct=wt.get(S.texture);I.framebufferTexture2D(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,I.TEXTURE_CUBE_MAP_POSITIVE_X+U,Ct.__webglTexture,k)}else if(mt){let Ct=wt.get(S.texture),Vt=U||0;I.framebufferTextureLayer(I.FRAMEBUFFER,I.COLOR_ATTACHMENT0,Ct.__webglTexture,k||0,Vt)}b=-1},this.readRenderTargetPixels=function(S,U,k,H,F,st,mt){if(!(S&&S.isWebGLRenderTarget)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");return}let Rt=wt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(Rt=Rt[mt]),Rt){ct.bindFramebuffer(I.FRAMEBUFFER,Rt);try{let Ct=S.texture,Vt=Ct.format,Wt=Ct.type;if(!_t.textureFormatReadable(Vt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in RGBA or implementation defined format.");return}if(!_t.textureTypeReadable(Wt)){console.error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not in UnsignedByteType or implementation defined type.");return}U>=0&&U<=S.width-H&&k>=0&&k<=S.height-F&&I.readPixels(U,k,H,F,qt.convert(Vt),qt.convert(Wt),st)}finally{let Ct=C!==null?wt.get(C).__webglFramebuffer:null;ct.bindFramebuffer(I.FRAMEBUFFER,Ct)}}},this.readRenderTargetPixelsAsync=async function(S,U,k,H,F,st,mt){if(!(S&&S.isWebGLRenderTarget))throw new Error("THREE.WebGLRenderer.readRenderTargetPixels: renderTarget is not THREE.WebGLRenderTarget.");let Rt=wt.get(S).__webglFramebuffer;if(S.isWebGLCubeRenderTarget&&mt!==void 0&&(Rt=Rt[mt]),Rt){let Ct=S.texture,Vt=Ct.format,Wt=Ct.type;if(!_t.textureFormatReadable(Vt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in RGBA or implementation defined format.");if(!_t.textureTypeReadable(Wt))throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: renderTarget is not in UnsignedByteType or implementation defined type.");if(U>=0&&U<=S.width-H&&k>=0&&k<=S.height-F){ct.bindFramebuffer(I.FRAMEBUFFER,Rt);let Pt=I.createBuffer();I.bindBuffer(I.PIXEL_PACK_BUFFER,Pt),I.bufferData(I.PIXEL_PACK_BUFFER,st.byteLength,I.STREAM_READ),I.readPixels(U,k,H,F,qt.convert(Vt),qt.convert(Wt),0);let ie=C!==null?wt.get(C).__webglFramebuffer:null;ct.bindFramebuffer(I.FRAMEBUFFER,ie);let he=I.fenceSync(I.SYNC_GPU_COMMANDS_COMPLETE,0);return I.flush(),await Uf(I,he,4),I.bindBuffer(I.PIXEL_PACK_BUFFER,Pt),I.getBufferSubData(I.PIXEL_PACK_BUFFER,0,st),I.deleteBuffer(Pt),I.deleteSync(he),st}else throw new Error("THREE.WebGLRenderer.readRenderTargetPixelsAsync: requested read bounds are out of range.")}},this.copyFramebufferToTexture=function(S,U=null,k=0){S.isTexture!==!0&&(As("WebGLRenderer: copyFramebufferToTexture function signature has changed."),U=arguments[0]||null,S=arguments[1]);let H=Math.pow(2,-k),F=Math.floor(S.image.width*H),st=Math.floor(S.image.height*H),mt=U!==null?U.x:0,Rt=U!==null?U.y:0;T.setTexture2D(S,0),I.copyTexSubImage2D(I.TEXTURE_2D,k,0,0,mt,Rt,F,st),ct.unbindTexture()},this.copyTextureToTexture=function(S,U,k=null,H=null,F=0){S.isTexture!==!0&&(As("WebGLRenderer: copyTextureToTexture function signature has changed."),H=arguments[0]||null,S=arguments[1],U=arguments[2],F=arguments[3]||0,k=null);let st,mt,Rt,Ct,Vt,Wt,Pt,ie,he,ue=S.isCompressedTexture?S.mipmaps[F]:S.image;k!==null?(st=k.max.x-k.min.x,mt=k.max.y-k.min.y,Rt=k.isBox3?k.max.z-k.min.z:1,Ct=k.min.x,Vt=k.min.y,Wt=k.isBox3?k.min.z:0):(st=ue.width,mt=ue.height,Rt=ue.depth||1,Ct=0,Vt=0,Wt=0),H!==null?(Pt=H.x,ie=H.y,he=H.z):(Pt=0,ie=0,he=0);let ke=qt.convert(U.format),re=qt.convert(U.type),Dt;U.isData3DTexture?(T.setTexture3D(U,0),Dt=I.TEXTURE_3D):U.isDataArrayTexture||U.isCompressedArrayTexture?(T.setTexture2DArray(U,0),Dt=I.TEXTURE_2D_ARRAY):(T.setTexture2D(U,0),Dt=I.TEXTURE_2D),I.pixelStorei(I.UNPACK_FLIP_Y_WEBGL,U.flipY),I.pixelStorei(I.UNPACK_PREMULTIPLY_ALPHA_WEBGL,U.premultiplyAlpha),I.pixelStorei(I.UNPACK_ALIGNMENT,U.unpackAlignment);let _n=I.getParameter(I.UNPACK_ROW_LENGTH),ae=I.getParameter(I.UNPACK_IMAGE_HEIGHT),sn=I.getParameter(I.UNPACK_SKIP_PIXELS),Di=I.getParameter(I.UNPACK_SKIP_ROWS),Xe=I.getParameter(I.UNPACK_SKIP_IMAGES);I.pixelStorei(I.UNPACK_ROW_LENGTH,ue.width),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ue.height),I.pixelStorei(I.UNPACK_SKIP_PIXELS,Ct),I.pixelStorei(I.UNPACK_SKIP_ROWS,Vt),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Wt);let _s=S.isDataArrayTexture||S.isData3DTexture,fe=U.isDataArrayTexture||U.isData3DTexture;if(S.isRenderTargetTexture||S.isDepthTexture){let fn=wt.get(S),Ms=wt.get(U),Ke=wt.get(fn.__renderTarget),kn=wt.get(Ms.__renderTarget);ct.bindFramebuffer(I.READ_FRAMEBUFFER,Ke.__webglFramebuffer),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,kn.__webglFramebuffer);for(let Hn=0;Hn<Rt;Hn++)_s&&I.framebufferTextureLayer(I.READ_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wt.get(S).__webglTexture,F,Wt+Hn),S.isDepthTexture?(fe&&I.framebufferTextureLayer(I.DRAW_FRAMEBUFFER,I.COLOR_ATTACHMENT0,wt.get(U).__webglTexture,F,he+Hn),I.blitFramebuffer(Ct,Vt,st,mt,Pt,ie,st,mt,I.DEPTH_BUFFER_BIT,I.NEAREST)):fe?I.copyTexSubImage3D(Dt,F,Pt,ie,he+Hn,Ct,Vt,st,mt):I.copyTexSubImage2D(Dt,F,Pt,ie,he+Hn,Ct,Vt,st,mt);ct.bindFramebuffer(I.READ_FRAMEBUFFER,null),ct.bindFramebuffer(I.DRAW_FRAMEBUFFER,null)}else fe?S.isDataTexture||S.isData3DTexture?I.texSubImage3D(Dt,F,Pt,ie,he,st,mt,Rt,ke,re,ue.data):U.isCompressedArrayTexture?I.compressedTexSubImage3D(Dt,F,Pt,ie,he,st,mt,Rt,ke,ue.data):I.texSubImage3D(Dt,F,Pt,ie,he,st,mt,Rt,ke,re,ue):S.isDataTexture?I.texSubImage2D(I.TEXTURE_2D,F,Pt,ie,st,mt,ke,re,ue.data):S.isCompressedTexture?I.compressedTexSubImage2D(I.TEXTURE_2D,F,Pt,ie,ue.width,ue.height,ke,ue.data):I.texSubImage2D(I.TEXTURE_2D,F,Pt,ie,st,mt,ke,re,ue);I.pixelStorei(I.UNPACK_ROW_LENGTH,_n),I.pixelStorei(I.UNPACK_IMAGE_HEIGHT,ae),I.pixelStorei(I.UNPACK_SKIP_PIXELS,sn),I.pixelStorei(I.UNPACK_SKIP_ROWS,Di),I.pixelStorei(I.UNPACK_SKIP_IMAGES,Xe),F===0&&U.generateMipmaps&&I.generateMipmap(Dt),ct.unbindTexture()},this.copyTextureToTexture3D=function(S,U,k=null,H=null,F=0){return S.isTexture!==!0&&(As("WebGLRenderer: copyTextureToTexture3D function signature has changed."),k=arguments[0]||null,H=arguments[1]||null,S=arguments[2],U=arguments[3],F=arguments[4]||0),As('WebGLRenderer: copyTextureToTexture3D function has been deprecated. Use "copyTextureToTexture" instead.'),this.copyTextureToTexture(S,U,k,H,F)},this.initRenderTarget=function(S){wt.get(S).__webglFramebuffer===void 0&&T.setupRenderTarget(S)},this.initTexture=function(S){S.isCubeTexture?T.setTextureCube(S,0):S.isData3DTexture?T.setTexture3D(S,0):S.isDataArrayTexture||S.isCompressedArrayTexture?T.setTexture2DArray(S,0):T.setTexture2D(S,0),ct.unbindTexture()},this.resetState=function(){E=0,A=0,C=null,ct.reset(),ce.reset()},typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}get coordinateSystem(){return Cn}get outputColorSpace(){return this._outputColorSpace}set outputColorSpace(t){this._outputColorSpace=t;let e=this.getContext();e.drawingBufferColorspace=ee._getDrawingBufferColorSpace(t),e.unpackColorSpace=ee._getUnpackColorSpace()}};var ti=class extends cn{constructor(){super(),this.isScene=!0,this.type="Scene",this.background=null,this.environment=null,this.fog=null,this.backgroundBlurriness=0,this.backgroundIntensity=1,this.backgroundRotation=new Ln,this.environmentIntensity=1,this.environmentRotation=new Ln,this.overrideMaterial=null,typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("observe",{detail:this}))}copy(t,e){return super.copy(t,e),t.background!==null&&(this.background=t.background.clone()),t.environment!==null&&(this.environment=t.environment.clone()),t.fog!==null&&(this.fog=t.fog.clone()),this.backgroundBlurriness=t.backgroundBlurriness,this.backgroundIntensity=t.backgroundIntensity,this.backgroundRotation.copy(t.backgroundRotation),this.environmentIntensity=t.environmentIntensity,this.environmentRotation.copy(t.environmentRotation),t.overrideMaterial!==null&&(this.overrideMaterial=t.overrideMaterial.clone()),this.matrixAutoUpdate=t.matrixAutoUpdate,this}toJSON(t){let e=super.toJSON(t);return this.fog!==null&&(e.object.fog=this.fog.toJSON()),this.backgroundBlurriness>0&&(e.object.backgroundBlurriness=this.backgroundBlurriness),this.backgroundIntensity!==1&&(e.object.backgroundIntensity=this.backgroundIntensity),e.object.backgroundRotation=this.backgroundRotation.toArray(),this.environmentIntensity!==1&&(e.object.environmentIntensity=this.environmentIntensity),e.object.environmentRotation=this.environmentRotation.toArray(),e}};var kr=class extends $e{constructor(t=null,e=1,n=1,s,r,a,o,l,c=we,h=we,u,f){super(null,a,o,l,c,h,s,r,u,f),this.isDataTexture=!0,this.image={data:t,width:e,height:n},this.generateMipmaps=!1,this.flipY=!1,this.unpackAlignment=1}};var Ee=class extends de{constructor(t,e,n,s=1){super(t,e,n),this.isInstancedBufferAttribute=!0,this.meshPerAttribute=s}copy(t){return super.copy(t),this.meshPerAttribute=t.meshPerAttribute,this}toJSON(){let t=super.toJSON();return t.meshPerAttribute=this.meshPerAttribute,t.isInstancedBufferAttribute=!0,t}};var ei=class i extends ye{constructor(t=1,e=1,n=1,s=32,r=1,a=!1,o=0,l=Math.PI*2){super(),this.type="CylinderGeometry",this.parameters={radiusTop:t,radiusBottom:e,height:n,radialSegments:s,heightSegments:r,openEnded:a,thetaStart:o,thetaLength:l};let c=this;s=Math.floor(s),r=Math.floor(r);let h=[],u=[],f=[],p=[],g=0,v=[],m=n/2,d=0;y(),a===!1&&(t>0&&_(!0),e>0&&_(!1)),this.setIndex(h),this.setAttribute("position",new Ft(u,3)),this.setAttribute("normal",new Ft(f,3)),this.setAttribute("uv",new Ft(p,2));function y(){let x=new D,P=new D,E=0,A=(e-t)/n;for(let C=0;C<=r;C++){let b=[],w=C/r,R=w*(e-t)+t;for(let L=0;L<=s;L++){let O=L/s,B=O*l+o,G=Math.sin(B),V=Math.cos(B);P.x=R*G,P.y=-w*n+m,P.z=R*V,u.push(P.x,P.y,P.z),x.set(G,A,V).normalize(),f.push(x.x,x.y,x.z),p.push(O,1-w),b.push(g++)}v.push(b)}for(let C=0;C<s;C++)for(let b=0;b<r;b++){let w=v[b][C],R=v[b+1][C],L=v[b+1][C+1],O=v[b][C+1];(t>0||b!==0)&&(h.push(w,R,O),E+=3),(e>0||b!==r-1)&&(h.push(R,L,O),E+=3)}c.addGroup(d,E,0),d+=E}function _(x){let P=g,E=new jt,A=new D,C=0,b=x===!0?t:e,w=x===!0?1:-1;for(let L=1;L<=s;L++)u.push(0,m*w,0),f.push(0,w,0),p.push(.5,.5),g++;let R=g;for(let L=0;L<=s;L++){let B=L/s*l+o,G=Math.cos(B),V=Math.sin(B);A.x=b*V,A.y=m*w,A.z=b*G,u.push(A.x,A.y,A.z),f.push(0,w,0),E.x=G*.5+.5,E.y=V*.5*w+.5,p.push(E.x,E.y),g++}for(let L=0;L<s;L++){let O=P+L,B=R+L;x===!0?h.push(B,B+1,O):h.push(B+1,B,O),C+=3}c.addGroup(d,C,x===!0?1:2),d+=C}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radiusTop,t.radiusBottom,t.height,t.radialSegments,t.heightSegments,t.openEnded,t.thetaStart,t.thetaLength)}};var ol=class i extends ye{constructor(t=[],e=[],n=1,s=0){super(),this.type="PolyhedronGeometry",this.parameters={vertices:t,indices:e,radius:n,detail:s};let r=[],a=[];o(s),c(n),h(),this.setAttribute("position",new Ft(r,3)),this.setAttribute("normal",new Ft(r.slice(),3)),this.setAttribute("uv",new Ft(a,2)),s===0?this.computeVertexNormals():this.normalizeNormals();function o(y){let _=new D,x=new D,P=new D;for(let E=0;E<e.length;E+=3)p(e[E+0],_),p(e[E+1],x),p(e[E+2],P),l(_,x,P,y)}function l(y,_,x,P){let E=P+1,A=[];for(let C=0;C<=E;C++){A[C]=[];let b=y.clone().lerp(x,C/E),w=_.clone().lerp(x,C/E),R=E-C;for(let L=0;L<=R;L++)L===0&&C===E?A[C][L]=b:A[C][L]=b.clone().lerp(w,L/R)}for(let C=0;C<E;C++)for(let b=0;b<2*(E-C)-1;b++){let w=Math.floor(b/2);b%2===0?(f(A[C][w+1]),f(A[C+1][w]),f(A[C][w])):(f(A[C][w+1]),f(A[C+1][w+1]),f(A[C+1][w]))}}function c(y){let _=new D;for(let x=0;x<r.length;x+=3)_.x=r[x+0],_.y=r[x+1],_.z=r[x+2],_.normalize().multiplyScalar(y),r[x+0]=_.x,r[x+1]=_.y,r[x+2]=_.z}function h(){let y=new D;for(let _=0;_<r.length;_+=3){y.x=r[_+0],y.y=r[_+1],y.z=r[_+2];let x=m(y)/2/Math.PI+.5,P=d(y)/Math.PI+.5;a.push(x,1-P)}g(),u()}function u(){for(let y=0;y<a.length;y+=6){let _=a[y+0],x=a[y+2],P=a[y+4],E=Math.max(_,x,P),A=Math.min(_,x,P);E>.9&&A<.1&&(_<.2&&(a[y+0]+=1),x<.2&&(a[y+2]+=1),P<.2&&(a[y+4]+=1))}}function f(y){r.push(y.x,y.y,y.z)}function p(y,_){let x=y*3;_.x=t[x+0],_.y=t[x+1],_.z=t[x+2]}function g(){let y=new D,_=new D,x=new D,P=new D,E=new jt,A=new jt,C=new jt;for(let b=0,w=0;b<r.length;b+=9,w+=6){y.set(r[b+0],r[b+1],r[b+2]),_.set(r[b+3],r[b+4],r[b+5]),x.set(r[b+6],r[b+7],r[b+8]),E.set(a[w+0],a[w+1]),A.set(a[w+2],a[w+3]),C.set(a[w+4],a[w+5]),P.copy(y).add(_).add(x).divideScalar(3);let R=m(P);v(E,w+0,y,R),v(A,w+2,_,R),v(C,w+4,x,R)}}function v(y,_,x,P){P<0&&y.x===1&&(a[_]=y.x-1),x.x===0&&x.z===0&&(a[_]=P/2/Math.PI+.5)}function m(y){return Math.atan2(y.z,-y.x)}function d(y){return Math.atan2(-y.y,Math.sqrt(y.x*y.x+y.z*y.z))}}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.vertices,t.indices,t.radius,t.details)}};var Hr=class i extends ol{constructor(t=1,e=0){let n=(1+Math.sqrt(5))/2,s=[-1,n,0,1,n,0,-1,-n,0,1,-n,0,0,-1,n,0,1,n,0,-1,-n,0,1,-n,n,0,-1,n,0,1,-n,0,-1,-n,0,1],r=[0,11,5,0,5,1,0,1,7,0,7,10,0,10,11,1,5,9,5,11,4,11,10,2,10,7,6,7,1,8,3,9,4,3,4,2,3,2,6,3,6,8,3,8,9,4,9,5,2,4,11,6,2,10,8,6,7,9,8,1];super(s,r,t,e),this.type="IcosahedronGeometry",this.parameters={radius:t,detail:e}}static fromJSON(t){return new i(t.radius,t.detail)}};var Ns=class i extends ye{constructor(t=1,e=32,n=16,s=0,r=Math.PI*2,a=0,o=Math.PI){super(),this.type="SphereGeometry",this.parameters={radius:t,widthSegments:e,heightSegments:n,phiStart:s,phiLength:r,thetaStart:a,thetaLength:o},e=Math.max(3,Math.floor(e)),n=Math.max(2,Math.floor(n));let l=Math.min(a+o,Math.PI),c=0,h=[],u=new D,f=new D,p=[],g=[],v=[],m=[];for(let d=0;d<=n;d++){let y=[],_=d/n,x=0;d===0&&a===0?x=.5/e:d===n&&l===Math.PI&&(x=-.5/e);for(let P=0;P<=e;P++){let E=P/e;u.x=-t*Math.cos(s+E*r)*Math.sin(a+_*o),u.y=t*Math.cos(a+_*o),u.z=t*Math.sin(s+E*r)*Math.sin(a+_*o),g.push(u.x,u.y,u.z),f.copy(u).normalize(),v.push(f.x,f.y,f.z),m.push(E+x,1-_),y.push(c++)}h.push(y)}for(let d=0;d<n;d++)for(let y=0;y<e;y++){let _=h[d][y+1],x=h[d][y],P=h[d+1][y],E=h[d+1][y+1];(d!==0||a>0)&&p.push(_,x,E),(d!==n-1||l<Math.PI)&&p.push(x,P,E)}this.setIndex(p),this.setAttribute("position",new Ft(g,3)),this.setAttribute("normal",new Ft(v,3)),this.setAttribute("uv",new Ft(m,2))}copy(t){return super.copy(t),this.parameters=Object.assign({},t.parameters),this}static fromJSON(t){return new i(t.radius,t.widthSegments,t.heightSegments,t.phiStart,t.phiLength,t.thetaStart,t.thetaLength)}};function Mr(i,t,e){return!i||!e&&i.constructor===t?i:typeof t.BYTES_PER_ELEMENT=="number"?new t(i):Array.prototype.slice.call(i)}function Ig(i){return ArrayBuffer.isView(i)&&!(i instanceof DataView)}var ls=class{constructor(t,e,n,s){this.parameterPositions=t,this._cachedIndex=0,this.resultBuffer=s!==void 0?s:new e.constructor(n),this.sampleValues=e,this.valueSize=n,this.settings=null,this.DefaultSettings_={}}evaluate(t){let e=this.parameterPositions,n=this._cachedIndex,s=e[n],r=e[n-1];n:{t:{let a;e:{i:if(!(t<s)){for(let o=n+2;;){if(s===void 0){if(t<r)break i;return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}if(n===o)break;if(r=s,s=e[++n],t<s)break t}a=e.length;break e}if(!(t>=r)){let o=e[1];t<o&&(n=2,r=o);for(let l=n-2;;){if(r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(n===l)break;if(s=r,r=e[--n-1],t>=r)break t}a=n,n=0;break e}break n}for(;n<a;){let o=n+a>>>1;t<e[o]?a=o:n=o+1}if(s=e[n],r=e[n-1],r===void 0)return this._cachedIndex=0,this.copySampleValue_(0);if(s===void 0)return n=e.length,this._cachedIndex=n,this.copySampleValue_(n-1)}this._cachedIndex=n,this.intervalChanged_(n,r,s)}return this.interpolate_(n,r,t,s)}getSettings_(){return this.settings||this.DefaultSettings_}copySampleValue_(t){let e=this.resultBuffer,n=this.sampleValues,s=this.valueSize,r=t*s;for(let a=0;a!==s;++a)e[a]=n[r+a];return e}interpolate_(){throw new Error("call to abstract method")}intervalChanged_(){}},ll=class extends ls{constructor(t,e,n,s){super(t,e,n,s),this._weightPrev=-0,this._offsetPrev=-0,this._weightNext=-0,this._offsetNext=-0,this.DefaultSettings_={endingStart:pc,endingEnd:pc}}intervalChanged_(t,e,n){let s=this.parameterPositions,r=t-2,a=t+1,o=s[r],l=s[a];if(o===void 0)switch(this.getSettings_().endingStart){case mc:r=t,o=2*e-n;break;case gc:r=s.length-2,o=e+s[r]-s[r+1];break;default:r=t,o=n}if(l===void 0)switch(this.getSettings_().endingEnd){case mc:a=t,l=2*n-e;break;case gc:a=1,l=n+s[1]-s[0];break;default:a=t-1,l=e}let c=(n-e)*.5,h=this.valueSize;this._weightPrev=c/(e-o),this._weightNext=c/(l-n),this._offsetPrev=r*h,this._offsetNext=a*h}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=this._offsetPrev,u=this._offsetNext,f=this._weightPrev,p=this._weightNext,g=(n-e)/(s-e),v=g*g,m=v*g,d=-f*m+2*f*v-f*g,y=(1+f)*m+(-1.5-2*f)*v+(-.5+f)*g+1,_=(-1-p)*m+(1.5+p)*v+.5*g,x=p*m-p*v;for(let P=0;P!==o;++P)r[P]=d*a[h+P]+y*a[c+P]+_*a[l+P]+x*a[u+P];return r}},cl=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=t*o,c=l-o,h=(n-e)/(s-e),u=1-h;for(let f=0;f!==o;++f)r[f]=a[c+f]*u+a[l+f]*h;return r}},hl=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t){return this.copySampleValue_(t-1)}},hn=class{constructor(t,e,n,s){if(t===void 0)throw new Error("THREE.KeyframeTrack: track name is undefined");if(e===void 0||e.length===0)throw new Error("THREE.KeyframeTrack: no keyframes in track named "+t);this.name=t,this.times=Mr(e,this.TimeBufferType),this.values=Mr(n,this.ValueBufferType),this.setInterpolation(s||this.DefaultInterpolation)}static toJSON(t){let e=t.constructor,n;if(e.toJSON!==this.toJSON)n=e.toJSON(t);else{n={name:t.name,times:Mr(t.times,Array),values:Mr(t.values,Array)};let s=t.getInterpolation();s!==t.DefaultInterpolation&&(n.interpolation=s)}return n.type=t.ValueTypeName,n}InterpolantFactoryMethodDiscrete(t){return new hl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodLinear(t){return new cl(this.times,this.values,this.getValueSize(),t)}InterpolantFactoryMethodSmooth(t){return new ll(this.times,this.values,this.getValueSize(),t)}setInterpolation(t){let e;switch(t){case Ar:e=this.InterpolantFactoryMethodDiscrete;break;case Vo:e=this.InterpolantFactoryMethodLinear;break;case Aa:e=this.InterpolantFactoryMethodSmooth;break}if(e===void 0){let n="unsupported interpolation for "+this.ValueTypeName+" keyframe track named "+this.name;if(this.createInterpolant===void 0)if(t!==this.DefaultInterpolation)this.setInterpolation(this.DefaultInterpolation);else throw new Error(n);return console.warn("THREE.KeyframeTrack:",n),this}return this.createInterpolant=e,this}getInterpolation(){switch(this.createInterpolant){case this.InterpolantFactoryMethodDiscrete:return Ar;case this.InterpolantFactoryMethodLinear:return Vo;case this.InterpolantFactoryMethodSmooth:return Aa}}getValueSize(){return this.values.length/this.times.length}shift(t){if(t!==0){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]+=t}return this}scale(t){if(t!==1){let e=this.times;for(let n=0,s=e.length;n!==s;++n)e[n]*=t}return this}trim(t,e){let n=this.times,s=n.length,r=0,a=s-1;for(;r!==s&&n[r]<t;)++r;for(;a!==-1&&n[a]>e;)--a;if(++a,r!==0||a!==s){r>=a&&(a=Math.max(a,1),r=a-1);let o=this.getValueSize();this.times=n.slice(r,a),this.values=this.values.slice(r*o,a*o)}return this}validate(){let t=!0,e=this.getValueSize();e-Math.floor(e)!==0&&(console.error("THREE.KeyframeTrack: Invalid value size in track.",this),t=!1);let n=this.times,s=this.values,r=n.length;r===0&&(console.error("THREE.KeyframeTrack: Track is empty.",this),t=!1);let a=null;for(let o=0;o!==r;o++){let l=n[o];if(typeof l=="number"&&isNaN(l)){console.error("THREE.KeyframeTrack: Time is not a valid number.",this,o,l),t=!1;break}if(a!==null&&a>l){console.error("THREE.KeyframeTrack: Out of order keys.",this,o,l,a),t=!1;break}a=l}if(s!==void 0&&Ig(s))for(let o=0,l=s.length;o!==l;++o){let c=s[o];if(isNaN(c)){console.error("THREE.KeyframeTrack: Value is not a valid number.",this,o,c),t=!1;break}}return t}optimize(){let t=this.times.slice(),e=this.values.slice(),n=this.getValueSize(),s=this.getInterpolation()===Aa,r=t.length-1,a=1;for(let o=1;o<r;++o){let l=!1,c=t[o],h=t[o+1];if(c!==h&&(o!==1||c!==t[0]))if(s)l=!0;else{let u=o*n,f=u-n,p=u+n;for(let g=0;g!==n;++g){let v=e[u+g];if(v!==e[f+g]||v!==e[p+g]){l=!0;break}}}if(l){if(o!==a){t[a]=t[o];let u=o*n,f=a*n;for(let p=0;p!==n;++p)e[f+p]=e[u+p]}++a}}if(r>0){t[a]=t[r];for(let o=r*n,l=a*n,c=0;c!==n;++c)e[l+c]=e[o+c];++a}return a!==t.length?(this.times=t.slice(0,a),this.values=e.slice(0,a*n)):(this.times=t,this.values=e),this}clone(){let t=this.times.slice(),e=this.values.slice(),n=this.constructor,s=new n(this.name,t,e);return s.createInterpolant=this.createInterpolant,s}};hn.prototype.TimeBufferType=Float32Array;hn.prototype.ValueBufferType=Float32Array;hn.prototype.DefaultInterpolation=Vo;var Ti=class extends hn{constructor(t,e,n){super(t,e,n)}};Ti.prototype.ValueTypeName="bool";Ti.prototype.ValueBufferType=Array;Ti.prototype.DefaultInterpolation=Ar;Ti.prototype.InterpolantFactoryMethodLinear=void 0;Ti.prototype.InterpolantFactoryMethodSmooth=void 0;var ul=class extends hn{};ul.prototype.ValueTypeName="color";var fl=class extends hn{};fl.prototype.ValueTypeName="number";var dl=class extends ls{constructor(t,e,n,s){super(t,e,n,s)}interpolate_(t,e,n,s){let r=this.resultBuffer,a=this.sampleValues,o=this.valueSize,l=(n-e)/(s-e),c=t*o;for(let h=c+o;c!==h;c+=4)pn.slerpFlat(r,0,a,c-o,a,c,l);return r}},Vr=class extends hn{InterpolantFactoryMethodLinear(t){return new dl(this.times,this.values,this.getValueSize(),t)}};Vr.prototype.ValueTypeName="quaternion";Vr.prototype.InterpolantFactoryMethodSmooth=void 0;var Ai=class extends hn{constructor(t,e,n){super(t,e,n)}};Ai.prototype.ValueTypeName="string";Ai.prototype.ValueBufferType=Array;Ai.prototype.DefaultInterpolation=Ar;Ai.prototype.InterpolantFactoryMethodLinear=void 0;Ai.prototype.InterpolantFactoryMethodSmooth=void 0;var pl=class extends hn{};pl.prototype.ValueTypeName="vector";var ml=class{constructor(t,e,n){let s=this,r=!1,a=0,o=0,l,c=[];this.onStart=void 0,this.onLoad=t,this.onProgress=e,this.onError=n,this.itemStart=function(h){o++,r===!1&&s.onStart!==void 0&&s.onStart(h,a,o),r=!0},this.itemEnd=function(h){a++,s.onProgress!==void 0&&s.onProgress(h,a,o),a===o&&(r=!1,s.onLoad!==void 0&&s.onLoad())},this.itemError=function(h){s.onError!==void 0&&s.onError(h)},this.resolveURL=function(h){return l?l(h):h},this.setURLModifier=function(h){return l=h,this},this.addHandler=function(h,u){return c.push(h,u),this},this.removeHandler=function(h){let u=c.indexOf(h);return u!==-1&&c.splice(u,2),this},this.getHandler=function(h){for(let u=0,f=c.length;u<f;u+=2){let p=c[u],g=c[u+1];if(p.global&&(p.lastIndex=0),p.test(h))return g}return null}}},Lg=new ml,gl=class{constructor(t){this.manager=t!==void 0?t:Lg,this.crossOrigin="anonymous",this.withCredentials=!1,this.path="",this.resourcePath="",this.requestHeader={}}load(){}loadAsync(t,e){let n=this;return new Promise(function(s,r){n.load(t,s,e,r)})}parse(){}setCrossOrigin(t){return this.crossOrigin=t,this}setWithCredentials(t){return this.withCredentials=t,this}setPath(t){return this.path=t,this}setResourcePath(t){return this.resourcePath=t,this}setRequestHeader(t){return this.requestHeader=t,this}};gl.DEFAULT_MATERIAL_NAME="__DEFAULT";var Te=class extends ye{constructor(){super(),this.isInstancedBufferGeometry=!0,this.type="InstancedBufferGeometry",this.instanceCount=1/0}copy(t){return super.copy(t),this.instanceCount=t.instanceCount,this}toJSON(){let t=super.toJSON();return t.instanceCount=this.instanceCount,t.isInstancedBufferGeometry=!0,t}};var Tl="\\[\\]\\.:\\/",Dg=new RegExp("["+Tl+"]","g"),Al="[^"+Tl+"]",Ng="[^"+Tl.replace("\\.","")+"]",Ug=/((?:WC+[\/:])*)/.source.replace("WC",Al),Fg=/(WCOD+)?/.source.replace("WCOD",Ng),zg=/(?:\.(WC+)(?:\[(.+)\])?)?/.source.replace("WC",Al),Og=/\.(WC+)(?:\[(.+)\])?/.source.replace("WC",Al),Bg=new RegExp("^"+Ug+Fg+zg+Og+"$"),kg=["material","materials","bones","map"],vl=class{constructor(t,e,n){let s=n||pe.parseTrackName(e);this._targetGroup=t,this._bindings=t.subscribe_(e,s)}getValue(t,e){this.bind();let n=this._targetGroup.nCachedObjects_,s=this._bindings[n];s!==void 0&&s.getValue(t,e)}setValue(t,e){let n=this._bindings;for(let s=this._targetGroup.nCachedObjects_,r=n.length;s!==r;++s)n[s].setValue(t,e)}bind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].bind()}unbind(){let t=this._bindings;for(let e=this._targetGroup.nCachedObjects_,n=t.length;e!==n;++e)t[e].unbind()}},pe=class i{constructor(t,e,n){this.path=e,this.parsedPath=n||i.parseTrackName(e),this.node=i.findNode(t,this.parsedPath.nodeName),this.rootNode=t,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}static create(t,e,n){return t&&t.isAnimationObjectGroup?new i.Composite(t,e,n):new i(t,e,n)}static sanitizeNodeName(t){return t.replace(/\s/g,"_").replace(Dg,"")}static parseTrackName(t){let e=Bg.exec(t);if(e===null)throw new Error("PropertyBinding: Cannot parse trackName: "+t);let n={nodeName:e[2],objectName:e[3],objectIndex:e[4],propertyName:e[5],propertyIndex:e[6]},s=n.nodeName&&n.nodeName.lastIndexOf(".");if(s!==void 0&&s!==-1){let r=n.nodeName.substring(s+1);kg.indexOf(r)!==-1&&(n.nodeName=n.nodeName.substring(0,s),n.objectName=r)}if(n.propertyName===null||n.propertyName.length===0)throw new Error("PropertyBinding: can not parse propertyName from trackName: "+t);return n}static findNode(t,e){if(e===void 0||e===""||e==="."||e===-1||e===t.name||e===t.uuid)return t;if(t.skeleton){let n=t.skeleton.getBoneByName(e);if(n!==void 0)return n}if(t.children){let n=function(r){for(let a=0;a<r.length;a++){let o=r[a];if(o.name===e||o.uuid===e)return o;let l=n(o.children);if(l)return l}return null},s=n(t.children);if(s)return s}return null}_getValue_unavailable(){}_setValue_unavailable(){}_getValue_direct(t,e){t[e]=this.targetObject[this.propertyName]}_getValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)t[e++]=n[s]}_getValue_arrayElement(t,e){t[e]=this.resolvedProperty[this.propertyIndex]}_getValue_toArray(t,e){this.resolvedProperty.toArray(t,e)}_setValue_direct(t,e){this.targetObject[this.propertyName]=t[e]}_setValue_direct_setNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.needsUpdate=!0}_setValue_direct_setMatrixWorldNeedsUpdate(t,e){this.targetObject[this.propertyName]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_array(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++]}_setValue_array_setNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.needsUpdate=!0}_setValue_array_setMatrixWorldNeedsUpdate(t,e){let n=this.resolvedProperty;for(let s=0,r=n.length;s!==r;++s)n[s]=t[e++];this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_arrayElement(t,e){this.resolvedProperty[this.propertyIndex]=t[e]}_setValue_arrayElement_setNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.needsUpdate=!0}_setValue_arrayElement_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty[this.propertyIndex]=t[e],this.targetObject.matrixWorldNeedsUpdate=!0}_setValue_fromArray(t,e){this.resolvedProperty.fromArray(t,e)}_setValue_fromArray_setNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.needsUpdate=!0}_setValue_fromArray_setMatrixWorldNeedsUpdate(t,e){this.resolvedProperty.fromArray(t,e),this.targetObject.matrixWorldNeedsUpdate=!0}_getValue_unbound(t,e){this.bind(),this.getValue(t,e)}_setValue_unbound(t,e){this.bind(),this.setValue(t,e)}bind(){let t=this.node,e=this.parsedPath,n=e.objectName,s=e.propertyName,r=e.propertyIndex;if(t||(t=i.findNode(this.rootNode,e.nodeName),this.node=t),this.getValue=this._getValue_unavailable,this.setValue=this._setValue_unavailable,!t){console.warn("THREE.PropertyBinding: No target node found for track: "+this.path+".");return}if(n){let c=e.objectIndex;switch(n){case"materials":if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.materials){console.error("THREE.PropertyBinding: Can not bind to material.materials as node.material does not have a materials array.",this);return}t=t.material.materials;break;case"bones":if(!t.skeleton){console.error("THREE.PropertyBinding: Can not bind to bones as node does not have a skeleton.",this);return}t=t.skeleton.bones;for(let h=0;h<t.length;h++)if(t[h].name===c){c=h;break}break;case"map":if("map"in t){t=t.map;break}if(!t.material){console.error("THREE.PropertyBinding: Can not bind to material as node does not have a material.",this);return}if(!t.material.map){console.error("THREE.PropertyBinding: Can not bind to material.map as node.material does not have a map.",this);return}t=t.material.map;break;default:if(t[n]===void 0){console.error("THREE.PropertyBinding: Can not bind to objectName of node undefined.",this);return}t=t[n]}if(c!==void 0){if(t[c]===void 0){console.error("THREE.PropertyBinding: Trying to bind to objectIndex of objectName, but is undefined.",this,t);return}t=t[c]}}let a=t[s];if(a===void 0){let c=e.nodeName;console.error("THREE.PropertyBinding: Trying to update property for track: "+c+"."+s+" but it wasn't found.",t);return}let o=this.Versioning.None;this.targetObject=t,t.needsUpdate!==void 0?o=this.Versioning.NeedsUpdate:t.matrixWorldNeedsUpdate!==void 0&&(o=this.Versioning.MatrixWorldNeedsUpdate);let l=this.BindingType.Direct;if(r!==void 0){if(s==="morphTargetInfluences"){if(!t.geometry){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.",this);return}if(!t.geometry.morphAttributes){console.error("THREE.PropertyBinding: Can not bind to morphTargetInfluences because node does not have a geometry.morphAttributes.",this);return}t.morphTargetDictionary[r]!==void 0&&(r=t.morphTargetDictionary[r])}l=this.BindingType.ArrayElement,this.resolvedProperty=a,this.propertyIndex=r}else a.fromArray!==void 0&&a.toArray!==void 0?(l=this.BindingType.HasFromToArray,this.resolvedProperty=a):Array.isArray(a)?(l=this.BindingType.EntireArray,this.resolvedProperty=a):this.propertyName=s;this.getValue=this.GetterByBindingType[l],this.setValue=this.SetterByBindingTypeAndVersioning[l][o]}unbind(){this.node=null,this.getValue=this._getValue_unbound,this.setValue=this._setValue_unbound}};pe.Composite=vl;pe.prototype.BindingType={Direct:0,EntireArray:1,ArrayElement:2,HasFromToArray:3};pe.prototype.Versioning={None:0,NeedsUpdate:1,MatrixWorldNeedsUpdate:2};pe.prototype.GetterByBindingType=[pe.prototype._getValue_direct,pe.prototype._getValue_array,pe.prototype._getValue_arrayElement,pe.prototype._getValue_toArray];pe.prototype.SetterByBindingTypeAndVersioning=[[pe.prototype._setValue_direct,pe.prototype._setValue_direct_setNeedsUpdate,pe.prototype._setValue_direct_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_array,pe.prototype._setValue_array_setNeedsUpdate,pe.prototype._setValue_array_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_arrayElement,pe.prototype._setValue_arrayElement_setNeedsUpdate,pe.prototype._setValue_arrayElement_setMatrixWorldNeedsUpdate],[pe.prototype._setValue_fromArray,pe.prototype._setValue_fromArray_setNeedsUpdate,pe.prototype._setValue_fromArray_setMatrixWorldNeedsUpdate]];var Ax=new Float32Array(1);typeof __THREE_DEVTOOLS__<"u"&&__THREE_DEVTOOLS__.dispatchEvent(new CustomEvent("register",{detail:{revision:xl}}));typeof window<"u"&&(window.__THREE__?console.warn("WARNING: Multiple instances of Three.js being imported."):window.__THREE__=xl);var Fs=72,Hg=[396047,659986,1315089,989973,1120042,1448735,1317422,1252905,1253915,1451549,1712432,1714717,3743256,2042684,2241824,3291174,2376237,5582112,4079165,3819046,3034929,4214060,5327172,3692860,5133613,7620399,4416054,5528413,6512949,4812092,4812400,9461562,5733183,7107424,6061944,5999428,7441996,11106633,7897517,7638402,6790986,8364116,9804185,9090395,7972584,11775138,15644546,13096161,13650474,15632940,15779904,15245504,10119888,5926624,16052970,10512440,13142096,6957594,11062512,16763008,12099808,12606090,15780056,7360688,7383264,5937824,10275008,15251656,14192816,16047332,13146808],Lh=`
varying vec2 vUv;
void main(){ vUv = uv; gl_Position = vec4(position.xy, 0.0, 1.0); }`,Vg=`
uniform sampler2D tCol; uniform sampler2D tDep; uniform vec2 uRes; uniform float uNear; uniform float uFar;
uniform float uGrade; uniform float uDof; uniform float uFocusD; uniform float uBloom; uniform sampler2D tBloom; uniform float uVig; uniform float uHi; uniform vec3 uHaze;
uniform float uOut; uniform float uQuant; uniform float uLevels; uniform vec3 uPal[${Fs}]; uniform float uPalN; uniform float uSat; uniform float uDith;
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
    for (int i = 0; i < ${Fs}; i++) {
      if (float(i) >= uPalN) break;
      vec3 e = uPal[i] - q; float dd = dot(e * e, vec3(0.32, 0.42, 0.26));
      if (dd < bd) { bd = dd; best = uPal[i]; }
    }
    c = best;
  } else if (uQuant > 0.5) {
    c = floor(c * uLevels + 0.5 + t * uDith * 2.0) / uLevels;      // a few steps a channel
  }
  gl_FragColor = vec4(c, 1.0);
}`,Gg=`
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
}`,ri=4,qr=class{constructor(){let t=new Dn(64,64);t.type=Qe,t.minFilter=t.magFilter=we,this.rt=new Re(64,64,{depthTexture:t,depthBuffer:!0,minFilter:we,magFilter:we}),this.U={tCol:{value:this.rt.texture},tDep:{value:t},uRes:{value:new jt(64,64)},uNear:{value:.1},uFar:{value:2e3},uOut:{value:1},uQuant:{value:0},uLevels:{value:7},uPal:{value:Array.from({length:Fs},()=>new D)},uPalN:{value:0},uSat:{value:1.08},uDith:{value:.08},uVol:{value:1},uProjInv:{value:new ne},uCamWorld:{value:new ne},uCamPos:{value:new D},uGroundY:{value:0},uVolDen:{value:.022},uVolI:{value:1},uVolN:{value:28},uGrade:{value:0},uDof:{value:0},uFocusD:{value:10},uBloom:{value:.14},uVig:{value:.35},uHi:{value:0},uHaze:{value:new Bt(.7,.8,.92)}},this.mat=new Qt({uniforms:this.U,vertexShader:Lh,fragmentShader:Vg,depthTest:!1,depthWrite:!1});let e={minFilter:De,magFilter:De,type:Ri,depthBuffer:!1};this.down=Array.from({length:ri},()=>new Re(16,16,e)),this.up=Array.from({length:ri-1},()=>new Re(16,16,e)),this.BU={tSrc:{value:null},tAdd:{value:null},uTexel:{value:new jt},uMode:{value:0},uThr:{value:.8}},this.bmat=new Qt({uniforms:this.BU,vertexShader:Lh,fragmentShader:Gg,depthTest:!1,depthWrite:!1}),this.U.tBloom={value:this.up[0].texture};let n=new ye;n.setAttribute("position",new Ft([-1,-1,0,3,-1,0,-1,3,0],3)),n.setAttribute("uv",new Ft([0,0,2,0,0,2],2)),this.quad=new Jt(n,this.mat),this.quad.frustumCulled=!1,this.sc=new ti,this.sc.add(this.quad),this.cam=new as,this.bquad=new Jt(n,this.bmat),this.bquad.frustumCulled=!1,this.bsc=new ti,this.bsc.add(this.bquad),this.setPalette(Hg)}setSize(t,e){this.rt.setSize(t,e),this.U.uRes.value.set(t,e);for(let n=0;n<ri;n++){let s=2<<n;this.down[n].setSize(Math.max(4,Math.round(t/s)),Math.max(4,Math.round(e/s))),n<ri-1&&this.up[n].setSize(Math.max(4,Math.round(t/s)),Math.max(4,Math.round(e/s)))}}bloom(t){let e=this.BU,n=(s,r,a,o)=>{e.tSrc.value=s.texture||s,e.tAdd.value=r?r.texture:null,e.uMode.value=o;let l=(s.texture||s).image;e.uTexel.value.set(1/(l.width||64),1/(l.height||64)),t.setRenderTarget(a),t.render(this.bsc,this.cam)};n(this.rt,null,this.down[0],0);for(let s=1;s<ri;s++)n(this.down[s-1],null,this.down[s],1);for(let s=ri-2;s>=0;s--)n(s===ri-2?this.down[ri-1]:this.up[s+1],this.down[s],this.up[s],2)}setPalette(t){t.slice(0,Fs).forEach((e,n)=>this.U.uPal.value[n].set((e>>16&255)/255,(e>>8&255)/255,(e&255)/255)),this.U.uPalN.value=Math.min(Fs,t.length)}share(t){for(let e of["uShadow","uShadowN","uShadowMat","uShadowMatN","uShadowOn","uSun","uSunCol","uAmb","uTime","uWind","uCloud","uNight"])this.U[e]=t[e]}render(t,e,n,s){this.U.uNear.value=n.near,this.U.uFar.value=n.far,this.U.uProjInv.value.copy(n.projectionMatrixInverse),this.U.uCamWorld.value.copy(n.matrixWorld),this.U.uCamPos.value.copy(n.position),s&&(this.U.uGroundY.value=s.cam.ty),t.setRenderTarget(this.rt),t.render(e,n),this.U.uGrade.value>.5&&this.bloom(t),t.setRenderTarget(null),t.render(this.sc,this.cam)}};var Os={BARK:0,LEAF:1,FLOWER:2,NEEDLE:3,DOT:4},Dh={DEFAULT:0,FAN:1,BLOSSOM:2},Nh={DEFAULT:0,CHERRY:1,FURROWED:2};function Fh(i){let t=i>>>0||1,e=()=>(t=t*1664525+1013904223>>>0,t/4294967296);return e.r=(n,s)=>n+(s-n)*e(),e}var Fe=(i,t)=>[i[0]+t[0],i[1]+t[1],i[2]+t[2]],ai=(i,t)=>[i[0]*t,i[1]*t,i[2]*t],Wg=i=>Math.hypot(i[0],i[1],i[2]),zs=i=>{let t=Wg(i)||1;return[i[0]/t,i[1]/t,i[2]/t]},Uh=(i,t)=>[i[1]*t[2]-i[2]*t[1],i[2]*t[0]-i[0]*t[2],i[0]*t[1]-i[1]*t[0]],Nn=(i,t)=>[Math.cos(i)*Math.cos(t),Math.sin(t),Math.sin(i)*Math.cos(t)];function Rl(i){let t=Math.abs(i[1])<.9?[0,1,0]:[1,0,0],e=zs(Uh(t,i));return[e,Uh(i,e)]}var Yr=class{constructor(){this.p=[]}bark(t,e,n,s){this.p.push(Os.BARK,3,t[0],t[1],t[2],e[0],e[1],e[2],n,s)}clump(t,e,n,s,r){this.p.push(t,e,n[0],n[1],n[2],n[0],n[1],n[2],s,r)}dot(t,e,n){this.p.push(Os.DOT,t,e[0],e[1],e[2],e[0],e[1],e[2],n,0)}out(){return new Float32Array(this.p)}};function oi(i,t,e,n,s,r,a,o={}){let l=Math.max(2,Math.round(s/(o.seg||.06))),c=s/l,h=[e],u=[n],f=[r],p=zs(n),g=e,v=t()*6.28;for(let m=1;m<=l;m++){let d=m/l,y=(o.up0||0)+((o.up1||0)-(o.up0||0))*d;v+=t.r(-1,1)*1.4;let[_,x]=Rl(p),P=(o.wig||0)*t.r(.4,1);if(p=zs(Fe(Fe(p,[0,y*c*6,0]),Fe(ai(_,Math.cos(v)*P),ai(x,Math.sin(v)*P)))),o.out){let C=zs([p[0],0,p[2]]);p=zs(Fe(p,ai(C,o.out*c*6)))}let E=Fe(g,ai(p,c)),A=r+(a-r)*d;i.bark(g,E,f[f.length-1],A),h.push(E),u.push(p),f.push(A),g=E}return{pts:h,dirs:u,ws:f,L:s}}function mn(i,t){let e=Math.min(i.pts.length-1.001,Math.max(0,t*(i.pts.length-1))),n=Math.floor(e),s=e-n,r=i.pts[n],a=i.pts[n+1];return{p:[r[0]+(a[0]-r[0])*s,r[1]+(a[1]-r[1])*s,r[2]+(a[2]-r[2])*s],d:i.dirs[n+1],w:i.ws[n]+(i.ws[n+1]-i.ws[n])*s}}function zh(i,t,e,n,s=4){for(let r=0;r<s;r++){let a=r/s*6.28+t.r(-.4,.4),o=Nn(a,0);i.bark(Fe(e,[o[0]*n*.15,n*.9,o[2]*n*.15]),Fe(e,[o[0]*n*.95,-n*.15,o[2]*n*.95]),n*.55,n*.25)}}function Xg(i,t){let e=new Yr,n=Fh(t*2654435761+6),s=Nn(n()*6.28,Math.PI/2-n.r(0,.06)),r=i*.07;zh(e,n,[0,0,0],r);let a=oi(e,n,[0,0,0],s,i*.97,r,i*.012,{seg:i*.05,wig:.03,up0:.15,up1:.2}),o=i*.032,l=(u,f,p,g=1)=>{for(let v=f;v<=1.001;v+=p/u.L*n.r(.8,1.25)){let m=mn(u,v),[d,y]=Rl(m.d);for(let _=n()<.55?2:1,x=n()<.5?1:-1;_>0;_--,x=-x){let P=Fe(Fe(ai(d,x*n.r(.4,.9)*o),ai(y,n.r(-.6,.6)*o)),[0,o*n.r(.1,.6),0]);e.clump(Os.LEAF,0,Fe(m.p,P),o*g*n.r(.75,1.2)*(.8+.3*v),n.r(.6,.8))}}},c=10+Math.floor(n()*4),h=n()*6.28;for(let u=0;u<c;u++){let f=.2+.68*(u+n.r(-.3,.3))/c,p=mn(a,f);h+=2.4+n.r(-.5,.5);let g=n.r(.55,.85)+f*.2,v=i*(.52-.38*f)*n.r(.8,1.15),m=oi(e,n,p.p,Nn(h,g),v,p.w*.5,i*.008,{seg:i*.05,wig:.02,up0:.02,up1:-.04}),d=2+Math.floor(n()*3);for(let y=0;y<d;y++){let _=.3+.6*(y+n()*.5)/d,x=mn(m,_),P=y%2?1:-1,E=Math.atan2(x.d[2],x.d[0])+P*n.r(.6,1),A=oi(e,n,x.p,Nn(E,n.r(.2,.5)),v*n.r(.28,.42),x.w*.6,i*.005,{seg:i*.045,wig:.03,up0:0,up1:-.05});if(n()<.7){let C=mn(A,n.r(.35,.7)),b=Math.atan2(C.d[2],C.d[0])-P*n.r(.5,.9);l(oi(e,n,C.p,Nn(b,n.r(.2,.6)),v*n.r(.12,.2),C.w*.7,i*.004,{seg:i*.04,wig:.04}),.2,i*.04,.9)}l(A,.15,i*.04,.95)}l(m,.25,i*.042)}return l({...a,pts:a.pts.slice(-6),dirs:a.dirs.slice(-6),ws:a.ws.slice(-6),L:i*.2},0,i*.04,.9),e.out()}function qg(i,t){let e=new Yr,n=Fh(t*2246822519+2),s=i*.12,r=n()*6.28;zh(e,n,[0,0,0],s,5);let a=oi(e,n,[0,0,0],Nn(r,Math.PI/2-n.r(.1,.22)),i*n.r(.4,.46),s,s*.45,{seg:i*.05,wig:.07}),o=(c,h,u,f)=>{for(let p=h;p<=1.001;p+=u/c.L*n.r(.75,1.3)){let g=mn(c,p),[v,m]=Rl(g.d),d=i*.046*f*n.r(.8,1.2),y=Fe(Fe(ai(v,n.r(-.5,.5)*d),ai(m,n.r(-.5,.5)*d)),[0,d*n.r(.2,.55),0]);e.clump(Os.FLOWER,1,Fe(g.p,y),d,n.r(.55,.72))}},l=4+Math.floor(n()*3);for(let c=0;c<=l;c++){let h=c===l,u=h?1:.5+.45*(c+n()*.6)/l,f=mn(a,u),p=r+c/l*6.28+n.r(-.35,.35),g=h?n.r(1.1,1.3):n.r(.55,.85)-.15*(1-u),v=i*(h?n.r(.45,.55):n.r(.62,.82)*(1.1-.25*u)),m=oi(e,n,f.p,Nn(p,g),v,f.w*(h?.95:.7),i*.016,{seg:i*.05,wig:.09,up0:h?0:.04,up1:-.09,out:h?0:.02}),d=4+Math.floor(n()*3);for(let y=0;y<d;y++){let _=.25+.7*(y+n()*.6)/d,x=mn(m,_),P=y%2?1:-1,E=(h||y%3===0)&&Math.hypot(x.p[0],x.p[2])>i*.08,A=E?Math.atan2(-x.p[2],-x.p[0])+n.r(-.5,.5):Math.atan2(x.d[2],x.d[0])+P*n.r(.5,1.1),C=i*n.r(.24,.38)*(1.15-.4*_)*(E?.8:1),b=oi(e,n,x.p,Nn(A,E?n.r(.45,.8):n.r(.05,.45)),C,x.w*.6,i*.006,{seg:i*.045,wig:.1,up0:.02,up1:-.06}),w=3+Math.floor(n()*2);for(let R=0;R<w;R++){let L=mn(b,.35+.55*(R+n()*.5)/w),O=Math.atan2(L.d[2],L.d[0])+(R%2?1:-1)*n.r(.5,1),B=oi(e,n,L.p,Nn(O,n.r(-.1,.5)),C*n.r(.35,.55),L.w*.7,i*.004,{seg:i*.04,wig:.12,up1:-.03});if(o(B,.15,i*.034,.85),n()<.6){let G=mn(B,n.r(.5,1));e.clump(Os.FLOWER,1,Fe(G.p,[0,i*n.r(.05,.09),0]),i*.042*n.r(.8,1.2),n.r(.6,.75))}}o(b,.3,i*.038,1)}o(m,h?.3:.45,i*.04,1.1);for(let y=0;y<3;y++){let _=mn(m,n.r(.15,.6));e.dot(1,Fe(_.p,[0,_.w*.6,0]),i*.012)}}return e.out()}var Yg={6:Xg,2:qg},Cl={6:{ramp:[[8015366,16770688],[8015366,16770688],[8015366,16770688],[3090724,10260868]],leafK:Dh.FAN,barkK:Nh.FURROWED,brush:3},2:{ramp:[[8802410,16773620],[8802410,16773620],[10107994,15902396],[2167573,9069920]],leafK:Dh.BLOSSOM,barkK:Nh.CHERRY,brush:3}};function Oh(i,t,e){let n=Yg[i];return n?n(e,t):null}var $g=[0,0,0],se={BARK:0,LEAF:1,FLOWER:2,NEEDLE:3,DOT:4,FROND:5,PADDLE:6,SPIKE:7,STRAND:8},Zg=[0,.23492,.43838,.63145,.81805,1],Bh=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],$r=i=>Math.max(0,Math.min(1,i));function Kg(i,t,e){let n=t<4?t:0,s=Bh(i.ramp[n][0]),r=Bh(i.ramp[n][1]);t===4&&(s=[s[0]+.03,s[1]+.02,s[2]-.02],r=[r[0]+.07,r[1]+.05,r[2]-.05]),t===5&&(s=[s[0]-.02,s[1],s[2]+.03],r=[r[0]-.05,r[1]-.01,r[2]+.05]);let a=e*.2,o=(1-a)*(1-a),l=a*a,c=Zg[e],h=[0,1,2].map(u=>s[u]+(r[u]-s[u])*c);return[$r(h[0]-.015*o+.045*l),$r(h[1]+.03*l),$r(h[2]+.05*o-.035*l)]}function Jg(i){let t=i>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function jg(i,t,e=!1){let n=i.length/10,s=[];for(let R=0;R<n;R++)s.push(Array.from(i.subarray(R*10,R*10+10)));let r=t.height,a=[0,0,0],o=0,l=R=>R===se.LEAF||R===se.FLOWER||R===se.NEEDLE||R===se.DOT;for(let R of s)l(R[0])&&(a[0]+=R[2],a[1]+=R[3],a[2]+=R[4],o++);o?a=a.map(R=>R/o):a=[0,r*.6,0];let c=.05;for(let R of s)l(R[0])&&(c=Math.max(c,Math.hypot(R[2]-a[0],R[3]-a[1],R[4]-a[2])));c*=.85;let h=[],u=[],f=[],p=[],g=[],v=[],m=[],d=[],y=0;for(let R of s)l(R[0])&&y++;let _=e?[]:s.filter(R=>R[0]===se.LEAF||R[0]===se.FLOWER||R[0]===se.NEEDLE).map(R=>[R[2],R[3],R[4],R[8]*1.02,R[8]*R[9]*1.02]),x=R=>{let L=[0,0,0];for(let G of _){if(G===R)continue;let V=G[0]-R[0],nt=G[1]-R[1],X=G[2]-R[2],rt=Math.hypot(V,nt,X)||1,ot=rt/(R[3]+G[3]);if(ot>1.6)continue;let At=Math.min(1,(1.6-ot)/.9)*Math.min(1.5,G[3]/R[3]);L[0]+=V/rt*At,L[1]+=nt/rt*At,L[2]+=X/rt*At}let O=Math.hypot(...L),B=O>1.2?1.2/O:1;return L.map(G=>G*B)},P=-1,E=Jg(t.sp*7919+13),A=(R,L,O,B,G,V,nt=$g)=>{h.push(R[0],R[1],R[2]),u.push(L[0],L[1]),f.push(O[0],O[1]),p.push(B[0],B[1],B[2]),g.push(G[0],G[1],G[2],G[3]),v.push(V),m.push(nt[0],nt[1],nt[2])},C=(R,L,O,B)=>{let G=h.length/3;A(...R),A(...L),A(...O),A(...B),d.push(G,G+1,G+2,G,G+2,G+3)},b=R=>Math.max(0,Math.min(1.3,R/r));for(let R of s){let[L,O,B,G,V,nt,X,rt,ot,At]=R,Nt=E();if(L===se.LEAF||L===se.FLOWER||L===se.NEEDLE||L===se.DOT){if(e&&y>10&&Nt>.5)continue;let Lt=[(B-a[0])/c,(G-a[1])/c,(V-a[2])/c],W=Math.hypot(Lt[0],Lt[1]+.3,Lt[2])||1,Q=[Lt[0]/W,(Lt[1]+.3)/W,Lt[2]/W],ut=Math.min(1,Math.hypot(...Lt)),$=$r(-Lt[1]),yt=(L===se.DOT,ot),Mt=L===se.DOT?ot:ot*At,zt=(L===se.DOT?1:1.18)*(e&&y>10?1.3:1),$t=(L===se.LEAF||L===se.NEEDLE)&&O===0?Nt<.125?4:Nt<.25?5:0:O,gt=[L,$t,Nt,Math.min(ut,.999)+Math.floor($*99)*2],Ut=[B,G,V],I=[yt*zt,Mt*zt],Zt=b(G);if(L!==se.DOT&&P++,!e&&L===se.DOT){let lt=null,_t=1.08;for(let ct of _){let It=(B-ct[0])/ct[3],wt=(G-ct[1])/ct[4],T=(V-ct[2])/ct[3],M=Math.hypot(It,wt,T);M<_t&&(_t=M,lt=[ct,It,wt,T,M])}if(lt){let[ct,It,wt,T,M]=lt,z=1.06/Math.max(M,.05);Ut[0]=ct[0]+It*z*ct[3],Ut[1]=ct[1]+wt*z*ct[4],Ut[2]=ct[2]+T*z*ct[3]}}if(!e&&L!==se.DOT){let lt=x(_[P]),_t=[L+30,gt[1],gt[2],gt[3]];C([Ut,[-1,-1],I,Q,_t,Zt,lt],[Ut,[1,-1],I,Q,_t,Zt,lt],[Ut,[1,1],I,Q,_t,Zt,lt],[Ut,[-1,1],I,Q,_t,Zt,lt]);continue}C([Ut,[-1,-1],I,Q,gt,Zt],[Ut,[1,-1],I,Q,gt,Zt],[Ut,[1,1],I,Q,gt,Zt],[Ut,[-1,1],I,Q,gt,Zt])}else if(L===se.BARK){if(e&&ot<.03)continue;let Lt=[B,G,V],W=[nt,X,rt],Q=[nt-B,X-G,rt-V],ut=Math.hypot(...Q)||1e-4,$=Q.map(lt=>lt/ut),yt=Math.abs($[1])<.9?[0,1,0]:[1,0,0],Mt=[yt[1]*$[2]-yt[2]*$[1],yt[2]*$[0]-yt[0]*$[2],yt[0]*$[1]-yt[1]*$[0]],zt=Math.hypot(...Mt);Mt=Mt.map(lt=>lt/zt);let $t=[$[1]*Mt[2]-$[2]*Mt[1],$[2]*Mt[0]-$[0]*Mt[2],$[0]*Mt[1]-$[1]*Mt[0]],gt=e?ot>.1?5:3:ot>.06?7:5,Ut=Math.max(.004,ot*.5),I=Math.max(.003,At*.5),Zt=[L,O,Nt,0];for(let lt=0;lt<gt;lt++){let _t=lt/gt*Math.PI*2,ct=(lt+1)/gt*Math.PI*2,It=[0,1,2].map(J=>Mt[J]*Math.cos(_t)+$t[J]*Math.sin(_t)),wt=[0,1,2].map(J=>Mt[J]*Math.cos(ct)+$t[J]*Math.sin(ct)),T=[0,1,2].map(J=>Lt[J]+It[J]*Ut),M=[0,1,2].map(J=>Lt[J]+wt[J]*Ut),z=[0,1,2].map(J=>W[J]+It[J]*I),K=[0,1,2].map(J=>W[J]+wt[J]*I);C([T,[0,0],[0,0],It,Zt,b(T[1])],[M,[0,0],[0,0],wt,Zt,b(M[1])],[K,[0,1],[0,0],wt,Zt,b(K[1])],[z,[0,1],[0,0],It,Zt,b(z[1])])}}else if(L===se.FROND||L===se.PADDLE){let Lt=nt,W=X,Q=rt,ut=[Math.cos(Lt),0,Math.sin(Lt)],$=[-Math.sin(Lt),0,Math.cos(Lt)],yt=Math.round(At),Mt=L===se.FROND?.55:yt===2?.05:yt===1?.22:.38,zt=(L===se.FROND?12:9)/(e?2:1),$t=Ut=>[B+ut[0]*Q*Ut*Math.cos(W),G+Q*Ut*Math.sin(W)-Mt*Q*Ut*Ut,V+ut[2]*Q*Ut*Math.cos(W)],gt=[L,O,Nt,yt];for(let Ut=0;Ut<zt;Ut++){let I=Ut/zt,Zt=(Ut+1)/zt,lt=$t(I),_t=$t(Zt),ct=[_t[0]-lt[0],_t[1]-lt[1],_t[2]-lt[2]],It=[$[1]*ct[2]-$[2]*ct[1],$[2]*ct[0]-$[0]*ct[2],$[0]*ct[1]-$[1]*ct[0]],wt=Math.hypot(...It)||1;if(It=It.map(T=>T/wt),It[1]<0&&(It=It.map(T=>-T)),L===se.PADDLE){let T=Kt=>ot*.5*Math.sin(Math.PI*Math.min(1,Kt*1.08))*(yt===2?.8:1),M=T(I),z=T(Zt),K=[lt[0]-$[0]*M,lt[1],lt[2]-$[2]*M],J=[lt[0]+$[0]*M,lt[1],lt[2]+$[2]*M],Z=[_t[0]-$[0]*z,_t[1],_t[2]-$[2]*z],bt=[_t[0]+$[0]*z,_t[1],_t[2]+$[2]*z],at=b(lt[1])+I*.4,dt=b(_t[1])+Zt*.4;C([K,[-1,I],[0,0],It,gt,at],[J,[1,I],[0,0],It,gt,at],[bt,[1,Zt],[0,0],It,gt,dt],[Z,[-1,Zt],[0,0],It,gt,dt])}else{let T=ot*Math.sin(Math.PI*Math.min(1,I*1.15))*(1-.25*I),M=b(lt[1])+I*.5,z=.01;C([[lt[0]-$[0]*z,lt[1],lt[2]-$[2]*z],[0,I],[0,0],It,gt,M],[[lt[0]+$[0]*z,lt[1],lt[2]+$[2]*z],[0,I],[0,0],It,gt,M],[[_t[0]+$[0]*z,_t[1],_t[2]+$[2]*z],[0,Zt],[0,0],It,gt,M],[[_t[0]-$[0]*z,_t[1],_t[2]-$[2]*z],[0,Zt],[0,0],It,gt,M]);for(let K of[-1,1])for(let J of e?[.25]:[0,.5]){let Z=I+J/zt,bt=$t(Z),at=$t(Z+.6/zt),dt=[bt[0]+$[0]*T*K+ut[0]*T*.3,bt[1]-T*.55,bt[2]+$[2]*T*K+ut[2]*T*.3],Kt=[at[0]+$[0]*T*K*.9+ut[0]*T*.35,at[1]-T*.6,at[2]+$[2]*T*K*.9+ut[2]*T*.35],it=b(dt[1])+Z*.5;C([bt,[.2*K,Z],[0,0],It,gt,M],[dt,[K,Z],[0,0],It,gt,it],[Kt,[K,Z],[0,0],It,gt,it],[at,[.2*K,Z],[0,0],It,gt,M])}}}}else if(L===se.STRAND&&!e){let Lt=X,W=Math.max(.01,r*.008)*1.15,Q=Math.hypot(B,V)||1,ut=B/Q,$=V/Q,yt=Math.max(3,Math.min(14,Math.round(Lt/.1))),Mt=[L+10,O,Nt,Lt],zt=b(G);for(let $t=0;$t<2;$t++){let gt=null;for(let Ut=0;Ut<=yt;Ut++){let I=Ut/yt,Zt=.1*Lt*Math.sin(Math.min(1,I*2.5)*Math.PI/2)+.02*Lt*Math.sin(I*7+Nt*20),lt=[B+ut*Zt+$*.03*Lt*Math.sin(I*5+Nt*9),G-Lt*I,V+$*Zt-ut*.03*Lt*Math.sin(I*5+Nt*9)],_t=Nt*6.2832+$t*Math.PI/2+I*2.4,ct=Math.cos(_t)*W,It=Math.sin(_t)*W,wt=[-Math.sin(_t),0,Math.cos(_t)],T={L:[lt[0]-ct,lt[1],lt[2]-It],R:[lt[0]+ct,lt[1],lt[2]+It],t:I,nn:wt,sw:zt};gt&&C([gt.L,[-1,gt.t],[W,-1],gt.nn,Mt,gt.sw],[gt.R,[1,gt.t],[W,-1],gt.nn,Mt,gt.sw],[T.R,[1,I],[W,-1],wt,Mt,T.sw],[T.L,[-1,I],[W,-1],wt,Mt,T.sw]),gt=T}}}else if(L===se.SPIKE||L===se.STRAND){if(e&&Nt>.5)continue;let Lt=X,W=L===se.SPIKE?Math.max(.018,r*.022):Math.max(.01,r*.008),Q=L===se.SPIKE?[B,G+Lt,V]:[B,G-Lt,V],ut=[B,G,V],$=[L,O,Nt,Lt],yt=b(G),Mt=L===se.STRAND?yt:b(Q[1]);C([ut,[-1,0],[W,-1],[0,1,0],$,yt],[ut,[1,0],[W,-1],[0,1,0],$,yt],[Q,[1,1],[W,-1],[0,1,0],$,Mt],[Q,[-1,1],[W,-1],[0,1,0],$,Mt])}}let w=new ye;return w.setAttribute("position",new Ft(h,3)),w.setAttribute("aCorner",new Ft(u,2)),w.setAttribute("aSize",new Ft(f,2)),w.setAttribute("normal",new Ft(p,3)),w.setAttribute("aInfo",new Ft(g,4)),w.setAttribute("aSway",new Ft(v,1)),w.setAttribute("aLocal",new Ft(m,3)),w.setIndex(d),w}var kh=`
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
}`,Hh=`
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
    gShape = (kind == 1.0 && uLeafK > 0.5 && uLeafK < 1.5) ? 1.0 : ((kind == 2.0 && uLeafK > 1.5 && uLeafK < 2.5) ? 2.0 : 0.0);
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
    float gk = gShape > 1.5 ? 1.15 : (gShape > 0.5 ? 0.85 : (needle ? 6.0 : (kind == 2.0 ? 4.4 : 3.4)));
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
    tone += (n - 0.5) * 0.3 * (1.0 - 0.65 * uClean) + inner * 0.5 * (1.0 - 0.5 * uClean) + (lamL - 0.25) * 0.28 * (0.4 + 0.6 * sh) - (upY < -0.4 ? (-upY - 0.4) * 0.3 : 0.0);
    if (d2 > edge - 0.14 && lamL < -0.15) tone -= 0.2;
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
    else if (vY < 0.08) idx = max(0.0, idx - 1.0);
    else if (uBarkK > 0.5) {
      float ang = atan(N.z, N.x), nearK = 1.0 - smoothstep(0.012, 0.045, length(fwidth(vW)));
      if (uBarkK < 1.5) {
        // cherry: smooth, glossy, dark; pale lenticels in short horizontal dashes; a sheen where the sun glances off
        float row = vW.y * 36.0 + rnd * 5.0, dash = h21(floor(vec2(ang * 5.0 + floor(row) * 1.7, row)));
        if (fract(row) < 0.2 && dash < 0.45 && nearK > 0.3) idx = min(5.0, idx + 1.0);
        float gl = pow(max(0.0, dot(reflect(-L, N), normalize(cameraPosition - vW))), 10.0) * sh;
        if (gl > 0.45) idx = min(5.0, idx + 1.0);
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
}`,Bs=[["iPos",3],["iScale",1],["iRot",1],["iTint",3],["iFade",1]];function Pl(i,t){let e=new Te;for(let n of Object.keys(i.attributes))e.setAttribute(n,i.attributes[n]);i.index&&e.setIndex(i.index);for(let[n,s]of Bs){let r=new Ee(t[n],s);r.setUsage(ii),e.setAttribute(n,r)}return e.instanceCount=0,e}var Il=i=>({iPos:new Float32Array(i*3),iScale:new Float32Array(i),iRot:new Float32Array(i),iTint:new Float32Array(i*3),iFade:new Float32Array(i).fill(1)}),Ci=class i{static near=1;constructor(t,e,n,s=null){this.full=t,this.lodGeo=s,this.mat=e,this.cap=n,this.n=0,this.owner=[],this.alloc(n)}alloc(t){let e=this.A,n=this.n;if(this.cap=t,this.A=Il(t),e)for(let[r,a]of Bs)this.A[r].set(e[r].subarray(0,n*a));this.pos=this.A.iPos,this.scale=this.A.iScale,this.rot=this.A.iRot,this.tint=this.A.iTint,this.fade=this.A.iFade;let s=Pl(this.lodGeo||this.full,this.A);if(s.instanceCount=n,this.mesh?this.mesh.geometry=s:(this.mesh=new Jt(s,this.mat),this.mesh.frustumCulled=!1),this.geo=s,this.lodGeo){this.N=Il(t),this.F=Il(t);let r=Pl(this.full,this.N),a=Pl(this.lodGeo,this.F);this.meshN?(this.meshN.geometry=r,this.meshF.geometry=a):(this.meshN=new Jt(r,this.mat.near||this.mat),this.meshF=new Jt(a,this.mat),this.meshN.frustumCulled=this.meshF.frustumCulled=!1,this.mesh.visible=!1),this.geoN=r,this.geoF=a,this.splitV=-1}}grow(){this.alloc(this.cap*2)}version(){let t=0;for(let[e]of Bs)t+=this.geo.attributes[e].version;return t+this.n*1e6}split(t,e,n,s,r){let a=this.version();if(!r&&a===this.splitV)return;this.splitV=a;let o=this.A,l=this.N,c=this.F,h=0,u=0;for(let f=0;f<this.n;f++){let p=o.iPos[f*3]-t,g=o.iPos[f*3+1]-e,v=o.iPos[f*3+2]-n,m=i.near*(20+4.5*s*o.iScale[f]),d=p*p+g*g+v*v<m*m?l:c,y=d===l?h++:u++;d.iPos[y*3]=o.iPos[f*3],d.iPos[y*3+1]=o.iPos[f*3+1],d.iPos[y*3+2]=o.iPos[f*3+2],d.iScale[y]=o.iScale[f],d.iRot[y]=o.iRot[f],d.iFade[y]=o.iFade[f],d.iTint[y*3]=o.iTint[f*3],d.iTint[y*3+1]=o.iTint[f*3+1],d.iTint[y*3+2]=o.iTint[f*3+2]}this.geoN.instanceCount=h,this.geoF.instanceCount=u,this.nn=h,this.nf=u,this.mesh.visible||(this.meshN.visible=h>0,this.meshF.visible=u>0);for(let[f]of Bs)this.geoN.attributes[f].needsUpdate=!0,this.geoF.attributes[f].needsUpdate=!0}add(t,e,n,s,r,a){this.n>=this.cap&&this.grow();let o=this.n++;return this.pos.set([t,e,n],o*3),this.scale[o]=s,this.rot[o]=r,this.tint.set(a,o*3),this.fade[o]=1,this.geo.instanceCount=this.n,this.dirty(),o}removeAt(t){let e=this.n-1;if(t!==e){let n=this.owner[e];this.owner[t]=n,n&&(n.i=t),this.pos.copyWithin(t*3,e*3,e*3+3),this.scale[t]=this.scale[e],this.rot[t]=this.rot[e],this.tint.copyWithin(t*3,e*3,e*3+3),this.fade[t]=this.fade[e]}this.owner.length=this.n-1,this.n--,this.geo.instanceCount=this.n,this.dirty()}clear(){this.n=0,this.owner.length=0,this.geo.instanceCount=0,this.dirty()}dirty(){for(let[t]of Bs)this.geo.attributes[t].needsUpdate=!0}},Qg=3,Zr=class{constructor(t,e,n,s){this.core=t,this.U=e,this.scene=n,this.common=s,this.species=t.species();for(let r in Cl)this.species[r]&&Object.assign(this.species[r],Cl[r]);this.groups=new Map,this.mats=new Map}material(t){if(this.mats.has(t))return this.mats.get(t);let e=this.species[t],n=[];for(let a=0;a<6;a++)for(let o=0;o<6;o++)n.push(new D(...Kg(e,a,o)));let s=Object.assign({},this.U,{uRamp:{value:n},uFloor:{value:e.floor},uGrain:{value:e.grain},uBrush:{value:e.brush},uH:{value:e.height},uLeafK:{value:e.leafK||0},uBarkK:{value:e.barkK||0}}),r=new Qt({uniforms:s,vertexShader:this.common+kh,fragmentShader:this.common+Hh,side:me});return r.near=new Qt({uniforms:s,vertexShader:this.common+kh,fragmentShader:this.common+Hh,side:me,defines:{IMPOSTOR:1}}),this.mats.set(t,r),r}geometry(t,e,n=!1){let s=t+":"+e+(n?":f":"");if(this.geos||(this.geos=new Map),!this.geos.has(s)){let r=1e3+e*7717+t*31;this.geos.set(s,jg(Oh(t,r,this.species[t].height)||this.core.plant(t,r),this.species[t],n))}return this.geos.get(s)}group(t,e){let n=t+":"+e,s=this.groups.get(n);if(!s){let r=this.geometry(t,e);s=new Ci(r,this.material(t),64,this.geometry(t,e,!0)),s.sp=t,s.v=e,this.groups.set(n,s),this.scene.add(s.mesh,s.meshN,s.meshF)}return s}add(t,e,n,s,r,a,o,l=Math.floor(Math.random()*Qg)){let c=this.group(t,l),h={g:c,i:c.add(e,n,s,r,a,o)};return c.owner[h.i]=h,h}update(t){let e=!this.eye||this.eye.distanceToSquared(t)>16;e&&(this.eye=t.clone());for(let n of this.groups.values())n.lodGeo&&n.split(this.eye.x,this.eye.y,this.eye.z,this.species[n.sp].height,e)}light(t){for(let e of this.groups.values())if(e.lodGeo){let n=t==="near";e.mesh.visible=t===!0&&e.n>0,e.meshN.visible=(!t||n)&&e.nn>0,e.meshF.visible=!t&&e.nf>0}}tris(){let t=0,e=0;for(let n of this.groups.values())t+=n.full.index.count/3*n.n,e+=(n.lodGeo?n.lodGeo.index.count/3:0)*n.n;return{full:t,lite:e}}remove(t){t&&t.i>=0&&(t.g.removeAt(t.i),t.i=-1)}count(){let t=0;for(let e of this.groups.values())t+=e.n;return t}*all(){for(let t of this.groups.values())for(let e=0;e<t.n;e++)yield[t,e]}};var Vh=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],tv=`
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
}`,ev=`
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
}`;function nv(){let i=[],t=n=>{i.push(...n[0],...n[1],...n[2],...n[0],...n[2],...n[3])};t([[-1,0,0],[1,0,0],[1,1,0],[-1,1,0]]),t([[-1,0,1],[1,0,1],[1,1,1],[-1,1,1]]),t([[0,0,2],[.2,0,2],[1,1,2],[.6,1,2]]);let e=new ye;return e.setAttribute("aPart",new Ft(i,3)),e.setAttribute("position",new Ft(new Array(i.length).fill(0),3)),e}var ks=class{constructor(t,e,n,s,r=2e4){this.kinds=t.flowers();let a=nv(),o=new Te;o.setAttribute("aPart",a.attributes.aPart),o.setAttribute("position",a.attributes.position),this.cap=r,this.n=0,this.pos=new Float32Array(r*3),this.a=new Float32Array(r*4),this.p=new Float32Array(r*3),this.c=new Float32Array(r*3),this.show=new Float32Array(r).fill(1);let l=(c,h)=>{let u=new Ee(c,h);return u.setUsage(ii),u};o.setAttribute("iPos",l(this.pos,3)),o.setAttribute("iA",l(this.a,4)),o.setAttribute("iP",l(this.p,3)),o.setAttribute("iC",l(this.c,3)),o.setAttribute("iShow",l(this.show,1)),o.instanceCount=0,this.geo=o,this.mesh=new Jt(o,new Qt({uniforms:e,vertexShader:s+tv,fragmentShader:s+ev,side:me})),this.mesh.frustumCulled=!1,n.add(this.mesh)}kindsFor(t){return this.kinds.filter(e=>e.biome===t).map(e=>e.f)}add(t,e,n,s,r=Math.random){if(this.n>=this.cap)return-1;let a=this.kinds[t],o=this.n++,l=a.petal2!==a.petal&&r()<.5,c=.92+r()*.16;return this.pos.set([e,n,s],o*3),this.a.set([a.height*(.85+.3*r()),a.size*(.9+.2*r()),a.head,r()],o*4),this.p.set(Vh(l?a.petal2:a.petal).map(h=>h*c),o*3),this.c.set(Vh(a.centre),o*3),this.show[o]=1,this.geo.instanceCount=this.n,this.dirty(),o}patch(t,e,n,s,r,a,o=Math.random){let l=o()*6.2832,c=[];for(let h=0;h<r;h++){let u=s*Math.sqrt((h+.5)/r)*(.9+.2*o()),f=l+h*2.39996,p=e+Math.cos(f)*u,g=n+Math.sin(f)*u;c.push(this.add(t,p,a(p,g)-.01,g,o))}return c}dirty(){for(let t of["iPos","iA","iP","iC","iShow"])this.geo.attributes[t].needsUpdate=!0}};var iv=`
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
}`,sv=`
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
}`,Kr=class{constructor(t,e,n,s=11e3){let r=[],a=[];for(let l=0;l<5;l++){let c=l*5;r.push(-1,0,l,1,0,l,-1,.5,l,1,.5,l,0,1,l),a.push(c,c+1,c+3,c,c+3,c+2,c+2,c+3,c+4)}let o=new Te;o.setAttribute("aB",new Ft(r,3)),o.setIndex(a),o.setAttribute("position",new Ft(new Array(r.length).fill(0),3)),this.cap=s,this.pos=new Float32Array(s*4),this.r=new Float32Array(s*2),o.setAttribute("iPos",new Ee(this.pos,4)),o.setAttribute("iR",new Ee(this.r,2)),o.instanceCount=0,this.geo=o,this.U=Object.assign({},t,{uFocus:{value:new D(1e6,0,1e6)},uRad:{value:13}}),this.mesh=new Jt(o,new Qt({uniforms:this.U,vertexShader:n+iv,fragmentShader:n+sv,side:me})),this.mesh.frustumCulled=!1,e.add(this.mesh),this.at=null}follow(t,e,n,s){let r=Math.max(6,Math.min(16,n*.6));if(n>45){this.mesh.visible=!1;return}if(this.mesh.visible=!0,this.at&&Math.hypot(this.at[0]-t,this.at[1]-e)<r*.25&&Math.abs(this.at[2]-r)<2)return;this.at=[t,e,r],this.U.uFocus.value.set(t,0,e),this.U.uRad.value=r;let a=0,o=r*2/Math.sqrt(this.cap*1.25);for(let l=e-r;l<e+r&&a<this.cap;l+=o)for(let c=t-r;c<t+r&&a<this.cap;c+=o){let h=Math.round(c/o),u=Math.round(l/o),f=Ll(h,u,1),p=Ll(h,u,2),g=Ll(h,u,3),v=(h+f-.5)*o,m=(u+p-.5)*o;if(Math.hypot(v-t,m-e)>r)continue;let d=s.at(v,m);if(!d||d.templ<0||d.sw<.25||d.sp<.3||d.soil>.25||d.soil<-.2)continue;let y=s.groundY(v,m);if(y>14.3)continue;let _=.05+.09*g*(.6+.4*(d.patch??.5))+(d.sw<.6?.05:0);this.pos.set([v,y-.01,m,_],a*4),this.r.set([f*6.28,p],a*2),a++}this.geo.instanceCount=a,this.geo.attributes.iPos.needsUpdate=!0,this.geo.attributes.iR.needsUpdate=!0}};function Ll(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function Nl(i,t,e,n,s,r){i.pos.push(t.x,t.y,t.z),i.nor.push(e.x,e.y,e.z),i.part.push(n),i.piv.push(...s),i.piv2.push(...r)}function Ge(i,t,e,n,s=6,r=n){let a=t.map((l,c)=>{let h=t[Math.max(0,c-1)],u=t[Math.min(t.length-1,c+1)],f=new D(u[0]-h[0],u[1]-h[1],u[2]-h[2]).normalize(),p=Math.abs(f.y)>.9?new D(1,0,0):new D(0,1,0),g=new D().crossVectors(f,p).normalize(),v=new D().crossVectors(g,f).normalize();Math.abs(f.y)>.9&&(g.set(1,0,0),v.crossVectors(g,f).normalize()),g.x<0&&(g.negate(),v.negate());let m=[];for(let d=0;d<s;d++){let y=d/s*Math.PI*2+Math.PI/s,_=Math.cos(y),x=Math.sin(y),P=new D(l[0],l[1],l[2]).addScaledVector(g,_*l[3]).addScaledVector(v,x*l[4]),E=new D().addScaledVector(g,_/Math.max(.001,l[3])).addScaledVector(v,x/Math.max(.001,l[4])).normalize(),A=Math.hypot(u[0]-h[0],u[1]-h[1],u[2]-h[2])||1,C=Math.abs(_),b=Math.abs(x),w=((u[3]-h[3])*C+(u[4]-h[4])*b)/(C+b)/A;E.addScaledVector(f,-w).normalize(),m.push([P,E])}return{pts:m,c:new D(l[0],l[1],l[2]),t:f}}),o=(l,c,h)=>{for(let[u,f]of[l,c,h])Nl(i,u,f,e,n,r)};for(let l=0;l<a.length-1;l++)for(let c=0;c<s;c++){let h=a[l].pts,u=a[l+1].pts,f=(c+1)%s;o(h[c],u[c],u[f]),o(h[c],u[f],h[f])}for(let[l,c]of[[a[0],-1],[a[a.length-1],1]]){let h=l.t.clone().multiplyScalar(c);for(let u=0;u<s;u++){let f=l.pts[u],p=l.pts[(u+1)%s];c>0?o([l.c,h],f,p):o([l.c,h],p,f)}}}function Gh(i,t,e,n){let s=t.map(a=>new D(...a)),r=new D().crossVectors(s[1].clone().sub(s[0]),s[2].clone().sub(s[0])).normalize();for(let a=1;a<s.length-1;a++)for(let o of[s[0],s[a],s[a+1]])Nl(i,o,r,e,n,n)}function jr(i,t,e,n,s,r,a,o,l,c=5,h=4){let u=new D(...t),f=new D(...e).normalize(),p=new D(...n).normalize(),g=new D().crossVectors(p,f).normalize(),v=[];for(let d=0;d<=c;d++){let y=d/c,_=r*Math.pow(Math.sin(Math.PI*(.22+.78*y)),.75),x=[];for(let P=0;P<=h;P++){let E=P/h*2-1,A=u.clone().addScaledVector(f,s*y).addScaledVector(p,E*_).addScaledVector(g,a*E*E*(_/r)*r),C=g.clone().addScaledVector(p,-2*a*E).normalize();x.push([A,C])}v.push(x)}let m=(d,y,_)=>{for(let[x,P]of[d,y,_])Nl(i,x,P,o,l,l)};for(let d=0;d<c;d++)for(let y=0;y<h;y++)m(v[d][y],v[d+1][y],v[d+1][y+1]),m(v[d][y],v[d+1][y+1],v[d][y+1])}function Ul(i){let t=new Te;return t.setAttribute("position",new Ft(i.pos,3)),t.setAttribute("normal",new Ft(i.nor,3)),t.setAttribute("aPart",new Ft(i.part,1)),t.setAttribute("aPiv",new Ft(i.piv,3)),t.setAttribute("aPiv2",new Ft(i.piv2,3)),t}var Fl=()=>({pos:[],nor:[],part:[],piv:[],piv2:[]});function rv(i,t,e){let n={};for(let[s,r]of e){let a=new Float32Array(t*r),o=new Ee(a,r);o.setUsage(ii),i.setAttribute(s,o),n[s]=a}return i.instanceCount=0,n}var zl=`
mat3 rx(float a){ float c = cos(a), s = sin(a); return mat3(1.0, 0.0, 0.0, 0.0, c, s, 0.0, -s, c); }
mat3 ry(float a){ float c = cos(a), s = sin(a); return mat3(c, 0.0, -s, 0.0, 1.0, 0.0, s, 0.0, c); }
mat3 rz(float a){ float c = cos(a), s = sin(a); return mat3(c, s, 0.0, -s, c, 0.0, 0.0, 0.0, 1.0); }
`,Jr=i=>`vec3(${i.map(t=>t.toFixed(3)).join(", ")})`,Dl=[0,.86,.42],Pi=[0,1.27,.64];function av(){let i=Fl();Ge(i,[[0,.95,-.63,.025,.03],[0,.94,-.6,.085,.1],[0,.925,-.54,.135,.165],[0,.91,-.45,.158,.2],[0,.9,-.34,.16,.208],[0,.885,-.2,.148,.2],[0,.875,-.05,.158,.21],[0,.885,.1,.168,.225],[0,.91,.24,.158,.225],[0,.95,.35,.135,.2],[0,.99,.43,.105,.16],[0,1.02,.48,.07,.1],[0,1.03,.5,.02,.03]],0,[0,.88,0],16),Ge(i,[[0,.93,.36,.1,.14],[0,1.02,.45,.085,.115],[0,1.12,.52,.068,.088],[0,1.21,.58,.058,.07],[0,1.28,.62,.054,.062]],1,Dl,12),Ge(i,[[0,1.3,.575,.03,.03],[0,1.325,.6,.058,.062],[0,1.335,.645,.066,.07],[0,1.322,.695,.062,.064],[0,1.298,.755,.048,.052],[0,1.276,.815,.037,.043],[0,1.262,.87,.031,.037],[0,1.255,.905,.027,.03],[0,1.252,.925,.012,.016]],2,Pi,12);for(let t of[1,-1])jr(i,[.04*t,1.37,.615],[.75*t,.5,-.3],[.2*t,-.2,1],.16,.048,.022,3,[.04*t,1.37,.615]);for(let t of[1,-1]){let e=.082*t,n=4+(t>0?0:1),s=6+(t>0?0:1),r=[e,.9,.3],a=[e,.44,.33];Ge(i,[[e,.9,.29,.045,.08],[e*1.05,.8,.31,.055,.085],[e*1.1,.7,.335,.05,.065],[e,.6,.34,.038,.045],[e,.5,.335,.029,.034],[e,.42,.33,.027,.03]],n,r,10),Ge(i,[[e,.47,.332,.029,.032],[e,.4,.33,.021,.026],[e,.26,.334,.016,.02],[e,.12,.338,.016,.019],[e,.075,.345,.021,.024],[e,.035,.36,.021,.026],[e,0,.375,.023,.03],[e,-.005,.38,.01,.012]],n+6,r,8,a);let o=.085*t,l=[o,.92,-.4],c=[o,.46,-.5];Ge(i,[[o,.92,-.38,.05,.12],[o*1.12,.8,-.385,.068,.15],[o*1.12,.7,-.39,.06,.12],[o,.63,-.42,.05,.08],[o,.54,-.465,.034,.05],[o,.45,-.5,.028,.034]],s,l,10),Ge(i,[[o,.49,-.505,.028,.036],[o,.42,-.49,.02,.027],[o,.26,-.455,.016,.02],[o,.12,-.425,.016,.019],[o,.075,-.415,.021,.024],[o,.035,-.4,.021,.026],[o,0,-.385,.023,.03],[o,-.005,-.38,.01,.012]],s+6,l,8,c)}Ge(i,[[0,.98,-.585,.04,.03],[0,.95,-.64,.045,.028],[0,.89,-.69,.035,.02],[0,.84,-.7,.015,.01]],8,[0,.97,-.58],8);for(let t of[1,-1])Ge(i,[[.035*t,1.385,.62,.014,.014],[.08*t,1.47,.58,.012,.012],[.13*t,1.58,.56,.01,.01],[.16*t,1.68,.6,.008,.008],[.15*t,1.77,.66,.005,.005]],9,Pi,6),Ge(i,[[.07*t,1.45,.59,.009,.009],[.08*t,1.5,.68,.007,.007],[.07*t,1.52,.74,.003,.003]],9,Pi,5),Ge(i,[[.13*t,1.58,.56,.008,.008],[.15*t,1.65,.65,.005,.005],[.14*t,1.68,.7,.003,.003]],9,Pi,5),Ge(i,[[.155*t,1.67,.6,.007,.007],[.22*t,1.75,.58,.004,.004],[.25*t,1.79,.58,.002,.002]],9,Pi,5);return Ul(i)}var ov=`
attribute float aPart; attribute vec3 aPiv; attribute vec3 aPiv2;
attribute vec4 iPos;    // x, y, z, yaw
attribute vec4 iPose;   // neck down 0..1, leg phase, stride (0 still .. 1 walk), lying 0..1
attribute vec4 iPose2;  // body pitch, head nod, tail, running 0..1
attribute vec4 iMisc;   // head turn, ear flick, scale, kind (0 doe, 1 fawn, 2 stag)
varying vec3 vL; varying vec3 vN; varying vec3 vW; varying float vD; varying float vPart; varying float vKind; varying vec3 vLN;
${zl}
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
  if (headish) { mat3 R = ry(iMisc.x) * rx(neck * -0.38 + iPose2.y); p = ${Jr(Pi)} + R * (p - ${Jr(Pi)}); n = R * n; }
  if (headish || (part > 0.5 && part < 1.5)) { mat3 R = rx(neck * 1.95 - lie * 0.25); p = ${Jr(Dl)} + R * (p - ${Jr(Dl)}); n = R * n; }
  p.y -= lie * 0.64;
  p.y += run * abs(sin(ph)) * 0.09;
  mat3 B = ry(iPos.w) * rx(iPose2.x);
  p = B * (p * iMisc.z) + iPos.xyz; n = B * n;
  vN = n; vW = p;
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,lv=`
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
}`;function cv(){let i=Fl();Ge(i,[[0,0,-.13,.01,.008],[0,.005,-.07,.035,.03],[0,.01,.03,.04,.038],[0,.015,.09,.025,.025],[0,.01,.12,.008,.008]],0,[0,0,0],5),Gh(i,[[0,0,-.13],[.05,0,-.19],[-.05,0,-.19]],0,[0,0,0]);for(let t of[1,-1])Gh(i,[[.02*t,.015,.05],[.02*t,.015,-.05],[.2*t,.015,-.06],[.27*t,.015,0],[.14*t,.015,.05]],t>0?1:2,[.02*t,.015,0]);return Ul(i)}var hv=`
attribute float aPart; attribute vec3 aPiv;
attribute vec4 iPos;    // x, y, z, yaw
attribute vec4 iFly;    // wing angle, bank, scale, shade
varying vec3 vN; varying vec3 vW; varying float vD; varying float vS; varying float vPart;
${zl}
void main(){
  float part = floor(aPart + 0.5); vec3 p = position, n = normal; vPart = part; vS = iFly.w;
  if (part > 0.5) { mat3 R = rz((part < 1.5 ? 1.0 : -1.0) * iFly.x); p = aPiv + R * (p - aPiv); n = R * n; }
  mat3 B = ry(iPos.w) * rz(iFly.y);
  p = B * (p * iFly.z) + iPos.xyz; n = B * n;
  vN = n; vW = p; vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,uv=`
varying vec3 vN; varying vec3 vW; varying float vD; varying float vS; varying float vPart;
void main(){
  if (vW.y < uClipY) discard;
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  vec3 n = normalize(vN); if (!gl_FrontFacing) n = -n;
  vec3 c = mix(vec3(0.16, 0.15, 0.15), vec3(0.30, 0.24, 0.20), vS);
  if (vPart < 0.5 && n.y < -0.2) c *= 1.6;
  vec3 col = shade(c, n, 1.0, 1.0);
  gl_FragColor = vec4(fogit(col, vD), 1.0);
}`;function fv(){let i=Fl();Ge(i,[[0,0,-.25,.006,.008],[0,0,-.22,.016,.022],[0,.002,-.17,.03,.034],[0,.004,-.1,.052,.048],[0,.006,-.02,.068,.058],[0,.006,.05,.072,.06],[0,.004,.11,.066,.054],[0,0,.16,.053,.044],[0,-.004,.2,.036,.032],[0,-.006,.23,.018,.02],[0,-.007,.245,.004,.006]],0,[0,0,0],12);for(let t of[1,-1])jr(i,[0,0,-.235],[.42*t,0,-1],[1,0,.42*t],.15,.05,.004,1,[0,0,-.235],5,3);for(let t of[1,-1])jr(i,[.05*t,-.022,.1],[t,-.25,-.55],[0,0,1],.1,.034,.006,2,[.05*t,-.022,.1],4,2);return jr(i,[0,.05,.08],[0,.18,-1],[0,1,0],.2,.026,0,3,[0,.05,0],5,2),Ul(i)}var dv=`
attribute float aPart; attribute vec3 aPiv;
attribute vec4 iPos;    // x, y, z, yaw
attribute vec4 iSwim;   // wave phase, wave strength, scale, pattern seed
varying vec3 vL; varying vec3 vN; varying vec3 vW; varying float vD; varying vec2 vK; varying float vPart; varying vec3 vLN;
${zl}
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
}`,pv=`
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
}`,li=Math.PI*2,mv=i=>{for(;i>Math.PI;)i-=li;for(;i<-Math.PI;)i+=li;return i},Un=(i,t,e)=>i+(t-i)*e,ta=[10,20,35,55,80,120],Ol=!1;function Hs(i){if(!Ol)return 0;let t=0;for(let e of ta)i>=e&&t++;return t}var Qr=class{constructor(t,e,n){this.sc=t,this.U=e,this.score=0,this.rand=Math.random;let s=(r,a,o,l,c)=>{let h=rv(r,l,c),u=new Jt(r,new Qt({uniforms:e,vertexShader:n+a,fragmentShader:n+o,side:me}));return u.frustumCulled=!1,t.scene.add(u),{geo:r,at:h,m:u}};this.D=s(av(),ov,lv,16,[["iPos",4],["iPose",4],["iPose2",4],["iMisc",4]]),this.B=s(cv(),hv,uv,40,[["iPos",4],["iFly",4]]),this.K=s(fv(),dv,pv,80,[["iPos",4],["iSwim",4]]),this.K.m.renderOrder=3,this.K.m.material.transparent=!0,this.deer=[],this.flocks=[],this.koi=[],this.birdWait=8,this.obst=null,this.obstAt=-1}setHabitat(t){this.score=t;let e=Hs(t);for(;this.deer.length>e;)this.deer.pop();this.deer.length<e&&this.sc.land&&this.addDeer(e-this.deer.length)}reset(){this.deer=[],this.flocks=[],this.obst=null,this.findPonds(),this.setHabitat(this.score)}obstacles(){let t=performance.now();if(this.obst&&t-this.obstAt<2500)return this.obst;let e=new Map,n=(s,r,a)=>{let o=Math.floor(s)+","+Math.floor(r),l=e.get(o);l||e.set(o,l=[]),l.push(s,r,a)};for(let[s,r]of this.sc.plants.all()){let a=this.sc.species[s.sp],o=s.scale[r];n(s.pos[r*3],s.pos[r*3+2],a.shrub?.25+.35*o:.22+.12*o*Math.min(3,a.height))}for(let s of this.sc.rocks)for(let r=0;r<s.n;r++)s.scale[r]>.3&&n(s.pos[r*3],s.pos[r*3+2],s.scale[r]*.85);return this.obst=e,this.obstAt=t,e}blocked(t,e,n=.35){let s=this.obstacles(),r=Math.floor(t),a=Math.floor(e);for(let o=-2;o<=2;o++)for(let l=-2;l<=2;l++){let c=s.get(r+l+","+(a+o));if(c){for(let h=0;h<c.length;h+=3)if(Math.hypot(c[h]-t,c[h+1]-e)<c[h+2]+n)return!0}}return!1}walkable(t,e){let n=this.sc.at(t,e);return!!n&&n.templ>=0&&n.dOut===0&&n.sw>.08&&this.sc.slope(t,e)<.7}free(t,e,n){return this.walkable(t,e)&&!this.blocked(t,e,n)}openSpot(t,e,n,s,r=40){let a=this.rand;for(let o=0;o<r;o++){let l=a()*li,c=n+(s-n)*Math.sqrt(a()),h=t+Math.cos(l)*c,u=e+Math.sin(l)*c;if(this.free(h,u,.5)&&this.sc.slope(h,u)<.45)return[h,u]}return null}addDeer(t){let e=this.sc.land.tiles,n=this.rand;for(let s=0;s<t;s++){let r=null;if(this.deer.length){let l=this.deer[Math.floor(n()*this.deer.length)];r=this.openSpot(l.x,l.z,1.5,5)}for(let l=0;!r&&l<30;l++){let c=e[Math.floor(n()*e.length)];r=this.openSpot(c.gx*32+16,c.gz*32+16,0,15,20)}if(!r)return;let a=this.deer.length,o=a===1?2:a===2||a===5?1:0;this.deer.push({x:r[0],z:r[1],yaw:n()*li,kind:o,scale:o===1?.62:o===2?1.08:.95+n()*.08,state:"graze",t:2+n()*6,neck:1,lie:0,ph:n()*li,stride:0,speed:0,head:0,headGoal:0,ear:0,earT:n()*3,nod:0,tail:0,run:0,pitch:0,tx:0,tz:0,stuck:0})}}decide(t,e){let n=this.rand(),s=this.herdCentre(t);if(t.state==="lie"){t.state="look",t.t=2+this.rand()*3;return}if(n<(e?.3:.07)&&t.state!=="walk"){t.state="lie",t.t=25+this.rand()*50;return}if(n<.45){t.state="graze",t.t=5+this.rand()*10;return}if(n<.65){t.state="look",t.t=2+this.rand()*4,t.headGoal=(this.rand()-.5)*1.6;return}let r=s?t.x*.4+s[0]*.6:t.x,a=s?t.z*.4+s[1]*.6:t.z,o=this.openSpot(r,a,2,9);o&&!this.nearEye(o[0],o[1],8)?(t.state="walk",t.tx=o[0],t.tz=o[1],t.t=30):(t.state="graze",t.t=4+this.rand()*6)}herdCentre(t){let e=0,n=0,s=0;for(let r of this.deer)r!==t&&(e+=r.x,n+=r.z,s++);return s?[e/s,n/s]:null}nearEye(t,e,n){if(this.tame)return!1;let s=this.sc.camera.position;return Math.hypot(s.x-t,s.z-e)<n&&s.y-this.sc.groundY(s.x,s.z)<8}step(t,e,n){let s=Math.atan2(t.tx-t.x,t.tz-t.z),r=.5+n*.25,a=null;for(let f of[0,.4,-.4,.8,-.8,1.2,-1.2,1.7,-1.7]){let p=s+f,g=t.x+Math.sin(p)*r,v=t.z+Math.cos(p)*r;if(this.free(g,v,.3*t.scale)){a=p;break}}if(a==null)return t.stuck+=e,t.speed=Un(t.speed,0,e*4),t.stuck<1.5;t.stuck=0;let o=mv(a-t.yaw),l=n>2?4:2.2;t.yaw+=Math.max(-l*e,Math.min(l*e,o));let c=n*Math.max(.15,Math.cos(Math.min(1.5,Math.abs(o))));t.speed=Un(t.speed,c,e*3);let h=t.x+Math.sin(t.yaw)*t.speed*e,u=t.z+Math.cos(t.yaw)*t.speed*e;return this.free(h,u,.25*t.scale)?(t.x=h,t.z=u):t.speed=0,!0}updateDeer(t,e){let n=this.U.uNight.value>.6;for(let r of this.deer){if(r.state!=="run"&&r.lie<.5&&this.nearEye(r.x,r.z,5.5)){let u=this.sc.camera.position,f=Math.atan2(r.x-u.x,r.z-u.z),p=null;for(let g of[0,.5,-.5,1,-1,1.5,-1.5]){let v=r.x+Math.sin(f+g)*14,m=r.z+Math.cos(f+g)*14;if(this.walkable(v,m)){p=[v,m];break}}p&&(r.state="run",r.tx=p[0],r.tz=p[1],r.t=8)}else r.state==="lie"&&r.lie>.5&&this.nearEye(r.x,r.z,4)&&(r.state="look",r.t=1);r.t-=t;let a=0,o=0,l=0;r.state==="graze"?(a=1,Math.sin(e*.7+r.ph)>.92&&(o=.12)):r.state==="look"?(a=0,r.headGoal=Math.sin(e*.5+r.ph)*.8):r.state==="lie"?(l=1,a=.15,r.headGoal=Math.sin(e*.13+r.ph)*.9):r.state==="walk"?(o=.7,a=.05,Math.hypot(r.tx-r.x,r.tz-r.z)<.5&&(r.t=0)):r.state==="run"&&(o=4.2,a=0,Math.hypot(r.tx-r.x,r.tz-r.z)<1&&(r.t=0)),o>.3?this.step(r,t,o)||(r.t=0):o>0?(r.tx=r.x+Math.sin(r.yaw)*2,r.tz=r.z+Math.cos(r.yaw)*2,this.step(r,t,o)||(r.yaw+=t*.6)):r.speed=Un(r.speed,0,t*5),r.lie>.05&&l<.5&&(r.speed=0),r.t<=0&&(r.state==="run"?(r.state="look",r.t=3+this.rand()*3,r.headGoal=0):this.decide(r,n)),r.neck=Un(r.neck,a,t*2.2),r.lie=Un(r.lie,l,t*1.1),r.head=Un(r.head,r.state==="look"||r.state==="lie"?r.headGoal:0,t*2.5),r.run=Un(r.run,r.state==="run"?1:0,t*5),r.stride=Math.min(1,r.speed/.7),r.ph+=t*(r.run>.5?r.speed*2.6:r.speed*7.5),r.earT-=t,r.earT<0&&(r.earT=1+this.rand()*5,r.ear=1),r.ear=Un(r.ear,0,t*6),r.tail=.3*Math.max(0,Math.sin(e*9+r.ph))*(r.state==="graze"?1:0)+r.run*.9,r.nod=r.state==="graze"?.12*Math.sin(e*2.3+r.ph):0;let c=this.sc.groundY(r.x+Math.sin(r.yaw)*.4,r.z+Math.cos(r.yaw)*.4),h=this.sc.groundY(r.x-Math.sin(r.yaw)*.4,r.z-Math.cos(r.yaw)*.4);r.pitch=Math.atan2(h-c,.8)*.8+r.neck*.08+r.run*.05*Math.sin(r.ph*1)}let s=this.D.at;this.deer.forEach((r,a)=>{s.iPos.set([r.x,this.sc.groundY(r.x,r.z)-.02,r.z,r.yaw],a*4),s.iPose.set([r.neck,r.ph,r.stride,r.lie],a*4),s.iPose2.set([r.pitch,r.nod,r.tail,r.run],a*4),s.iMisc.set([r.head,r.ear,r.scale,r.kind],a*4)}),this.D.geo.instanceCount=this.deer.length;for(let r of["iPos","iPose","iPose2","iMisc"])this.D.geo.attributes[r].needsUpdate=!0}updateBirds(t,e,n){let s=this.U.uNight.value>.4,r=this.rand;if(this.birdWait-=t,this.birdWait<=0&&!s&&this.score>=3){let l=n>=6&&n<9||n>=16&&n<19,c=n>=11&&n<14,h=(l?35:c?80:60)*(this.score>=30?.6:1);this.birdWait=Math.max(12,h*(.2+1.6*r())),this.startFlock()}let a=0,o=this.B.at;for(let l of this.flocks){l.t+=t;let c=l.t*l.v,h=l.x0+l.dx*c-l.dz*Math.sin(l.t*l.bend)*4,u=l.z0+l.dz*c+l.dx*Math.sin(l.t*l.bend)*4,f=Math.atan2(l.dx,l.dz)+Math.cos(l.t*l.bend)*l.bend*.6,p=l.t%6>4.2;for(let g of l.b){if(a>=40)break;let v=Math.sin(l.t*.7+g.ph)*g.lag,m=g.ox*Math.cos(f)+(g.oz-v)*Math.sin(f),d=-g.ox*Math.sin(f)+(g.oz-v)*Math.cos(f);g.ph+=t*g.rate*(p?.15:1);let y=p?.12:Math.sin(g.ph)*.95;o.iPos.set([h+m,l.y+g.oy+Math.sin(l.t*1.3+g.ph)*.15,u+d,f],a*4),o.iFly.set([y,-Math.sin(l.t*l.bend)*l.bend*.5,l.scale,g.shade],a*4),a++}}this.flocks=this.flocks.filter(l=>l.t*l.v<l.len),this.B.geo.instanceCount=a,this.B.geo.attributes.iPos.needsUpdate=!0,this.B.geo.attributes.iFly.needsUpdate=!0}startFlock(){let t=this.rand,e=this.sc.cam,n=[20,8,18,20,16,8,5,3,2],s=t()*100,r=1;for(let y=0,_=0;y<9;y++)if(_+=n[y],s<_){r=y+1;break}this.score<10&&(r=Math.min(r,2));let a=-Math.sin(e.yaw),o=-Math.cos(e.yaw),l=6+30*t()*t(),c=e.tx+a*(l-e.dist*.5),h=e.tz+o*(l-e.dist*.5),u=t()<.5?1:-1,f=Math.atan2(o,a)+u*Math.PI/2+(t()-.5)*.8,p=Math.cos(f),g=Math.sin(f),v=70+e.dist,m=Math.max(this.sc.groundY(c,h),this.sc.surfaceY(c,h))+5+t()*9+e.dist*.15,d=[];for(let y=0;y<r;y++){let _=Math.ceil(y/2),x=y%2?1:-1;d.push({ox:_*.55*x+(t()-.5)*.2,oz:-_*.6+(t()-.5)*.2,oy:(t()-.5)*.4,ph:t()*li,rate:15+t()*6,lag:t()<.2?.6:.1,shade:t()})}this.flocks.push({x0:c-p*v/2,z0:h-g*v/2,dx:p,dz:g,y:m,v:6+t()*3,t:0,len:v,bend:(t()-.5)*.25,scale:.9+t()*.3,b:d})}callBirds(){this.birdWait=0}findPonds(){let t=this.sc.land;if(this.koi=[],!t)return;let e=Math.ceil(t.NX*.5),n=Math.ceil(t.NZ*.5),s=new Uint8Array(e*n),r=this.rand,a=(o,l)=>{let c=this.sc.at(o,l);return!c||c.templ<0||c.sw>=-.05?!1:this.sc.surfaceY(o,l)-this.sc.groundY(o,l)>.32};for(let o=0;o<n;o++)for(let l=0;l<e;l++){if(s[o*e+l])continue;let c=t.x0+l+.5,h=t.z0+o+.5;if(s[o*e+l]=1,!a(c,h))continue;let u=[[l,o]],f=[[l,o]];for(;f.length&&u.length<4e3;){let[g,v]=f.pop();for(let[m,d]of[[1,0],[-1,0],[0,1],[0,-1]]){let y=g+m,_=v+d;y<0||_<0||y>=e||_>=n||s[_*e+y]||(s[_*e+y]=1,a(t.x0+y+.5,t.z0+_+.5)&&(u.push([y,_]),f.push([y,_])))}}if(u.length<8)continue;let p=Math.min(9,Math.max(2,Math.round(u.length/14)));for(let g=0;g<p&&this.koi.length<80;g++){let[v,m]=u[Math.floor(r()*u.length)];this.koi.push({x:t.x0+v+.5,z:t.z0+m+.5,yaw:r()*li,turn:0,v:.25,vGoal:.3,ph:r()*li,seed:r(),scale:.9+r()*.55,dep:.09+r()*.1,rest:0})}}this.deep=a}updateKoi(t){let e=this.rand,n=this.K.at,s=this.sc;this.koi.forEach((r,a)=>{r.turn+=(e()-.5)*t*2,r.turn*=Math.pow(.4,t),e()<t*.08&&(r.vGoal=e()<.25?.04:.2+e()*.35);let o=.45*r.scale+.3;if(!this.deep(r.x+Math.sin(r.yaw)*o,r.z+Math.cos(r.yaw)*o)){let u=this.deep(r.x+Math.sin(r.yaw+.9)*o,r.z+Math.cos(r.yaw+.9)*o);r.turn=(u?1:-1)*1.6,r.v*=.9}r.yaw+=r.turn*t,r.v=Un(r.v,r.vGoal,t*.8);let l=r.x+Math.sin(r.yaw)*r.v*t,c=r.z+Math.cos(r.yaw)*r.v*t;this.deep(l,c)?(r.x=l,r.z=c):r.yaw+=2.5*t,r.ph+=t*(3+r.v*14);let h=Math.max(s.surfaceY(r.x,r.z)-r.dep,s.groundY(r.x,r.z)+.06);n.iPos.set([r.x,h,r.z,r.yaw],a*4),n.iSwim.set([r.ph,.4+r.v*1.6+Math.abs(r.turn)*.3,r.scale,r.seed],a*4)}),this.K.geo.instanceCount=this.koi.length,this.K.geo.attributes.iPos.needsUpdate=!0,this.K.geo.attributes.iSwim.needsUpdate=!0}update(t,e,n){this.sc.land&&(this.updateDeer(t,e),this.updateBirds(t,e,n),this.updateKoi(t))}count(){return{deer:this.deer.length,birds:this.flocks.reduce((t,e)=>t+e.b.length,0),koi:this.koi.length}}};var hs=.5;function us(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}function gv(i,t,e){let n={};for(let[s,r]of e){let a=new Float32Array(t*r);i.setAttribute(s,new Ee(a,r)),n[s]=a}return i.instanceCount=0,n}function vv(){let i=[],t=[],e=[0,.4,.7,.72,.9,.92,1];for(let s=0;s<7;s++){let r=i.length/3;for(let a of e)i.push(-1,a,s,1,a,s);for(let a=0;a<e.length-1;a++){let o=r+a*2;t.push(o,o+1,o+3,o,o+3,o+2)}}let n=new Te;return n.setAttribute("position",new Ft(i,3)),n.setIndex(t),n}var xv=`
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
}`,yv=`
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
}`;function _v(){let i=[0,0,0,0,0],t=16,e=[];for(let a=0;a<=t;a++){let o=.32+a/t*(Math.PI*2-.64);i.push(Math.cos(o),0,Math.sin(o),1,o)}for(let a=1;a<=t;a++)e.push(0,a+1,a);let n=new Te,s=[],r=[];for(let a=0;a<i.length;a+=5)s.push(i[a],i[a+1],i[a+2]),r.push(i[a+3],i[a+4]);return n.setAttribute("position",new Ft(s,3)),n.setAttribute("aR",new Ft(r,2)),n.setIndex(e),n}var Mv=`
attribute vec2 aR; attribute vec4 iPos; attribute vec4 iP;   // x, y, z, turn; radius, seed, flower, tint
varying vec2 vL; varying float vRim; varying vec3 vW; varying float vD; varying vec2 vS;
void main(){
  float c = cos(iPos.w), s = sin(iPos.w);
  vec2 q = position.xz * iP.x;
  float bob = sin(uTime * 0.9 + iP.y * 30.0) * 0.006;
  vec3 p = vec3(iPos.x + c * q.x - s * q.y, iPos.y + bob + position.y + aR.x * 0.004, iPos.z + s * q.x + c * q.y);
  vL = position.xz; vRim = aR.x; vS = iP.yw; vW = p;
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,wv=`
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
}`;function bv(){let i=[],t=[],e=[],n=(a,o,l,c)=>(i.push(a,o,l),t.push(c),i.length/3-1);for(let a=0;a<16;a++){let o=a>=8,l=a%8/8*Math.PI*2+(o?.39:0),c=o?.07:.095,h=o?.075:.05,u=o?.022:.028,f=Math.cos(l),p=Math.sin(l),g=n(-p*u*.4,.005,f*u*.4,0),v=n(p*u*.4,.005,-f*u*.4,0),m=n(f*c*.6-p*u,h*.55,p*c*.6+f*u,.6),d=n(f*c*.6+p*u,h*.55,p*c*.6-f*u,.6),y=n(f*c,h,p*c,1);e.push(g,v,d,g,d,m,m,d,y)}let s=n(0,.03,0,2);for(let a=0;a<6;a++){let o=a/6*Math.PI*2,l=(a+1)/6*Math.PI*2;e.push(s,n(Math.cos(l)*.02,.025,Math.sin(l)*.02,2),n(Math.cos(o)*.02,.025,Math.sin(o)*.02,2))}let r=new Te;return r.setAttribute("position",new Ft(i,3)),r.setAttribute("aT",new Ft(t,1)),r.setIndex(e),r}var Sv=`
attribute float aT; attribute vec4 iPos; attribute vec4 iP;   // x, y, z, turn; size, seed, pink, -
varying float vT; varying float vPink; varying vec3 vW; varying float vD; varying vec3 vN;
void main(){
  float c = cos(iPos.w), s = sin(iPos.w);
  vec3 q = position * iP.x;
  float bob = sin(uTime * 0.9 + iP.y * 30.0) * 0.006;
  vec3 p = vec3(iPos.x + c * q.x - s * q.z, iPos.y + bob + q.y, iPos.z + s * q.x + c * q.z);
  vT = aT; vPink = iP.z; vW = p; vN = normalize(vec3(c * position.x - s * position.z, 0.6, s * position.x + c * position.z));
  vec4 v = viewMatrix * vec4(p, 1.0); vD = -v.z; gl_Position = projectionMatrix * v;
}`,Ev=`
varying float vT; varying float vPink; varying vec3 vW; varying float vD; varying vec3 vN;
void main(){
  if (vW.y < uClipY || uDepthPass > 0.5) discard;
  vec3 tip = vPink > 0.5 ? vec3(0.96, 0.62, 0.74) : vec3(0.98, 0.97, 0.92), base = vPink > 0.5 ? vec3(0.92, 0.82, 0.86) : vec3(0.9, 0.92, 0.78);
  vec3 c = vT > 1.5 ? vec3(1.0, 0.82, 0.25) : mix(base, tip, vT);
  vec3 col = shade(c, normalize(vN), 1.0, shadowAt(vW, vec3(0.0, 1.0, 0.0))) + c * lampAt(vW, vec3(0.0, 1.0, 0.0), gl_FragCoord.xy);
  gl_FragColor = vec4(fogit(col, vD), 0.0);
}`;function Tv(){let i=[],t=[];for(let n=0;n<4;n++){let s=i.length/3;for(let r=0;r<=5;r++)i.push(-1,r/5,n,1,r/5,n);for(let r=0;r<5;r++){let a=s+r*2;t.push(a,a+1,a+3,a,a+3,a+2)}}let e=new Te;return e.setAttribute("position",new Ft(i,3)),e.setIndex(t),e}var Av=`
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
}`,Rv=`
varying float vT; varying float vB; varying vec3 vW; varying float vD;
void main(){
  if (vW.y < uClipY || uDepthPass > 0.5) discard;
  vec3 c = mix(vec3(0.10, 0.24, 0.14), mix(vec3(0.24, 0.42, 0.18), vec3(0.36, 0.40, 0.16), vB), vT);
  vec3 col = shade(c, vec3(0.0, 1.0, 0.0), 0.6 + 0.4 * vT, 1.0);
  gl_FragColor = vec4(fogit(col, vD), 1.0);
}`,ea=class{constructor(t,e,n){this.sc=t;let s=(a,o,l,c,h,u={})=>{let f=gv(a,c,h),p=new Jt(a,new Qt(Object.assign({uniforms:e,vertexShader:n+o,fragmentShader:n+l,side:me},u)));return p.frustumCulled=!1,t.scene.add(p),{geo:a,at:f,m:p,cap:c}},r=[["iPos",4],["iP",4]];this.reeds=s(vv(),xv,yv,9e3,r),this.pads=s(_v(),Mv,wv,6e3,r),this.flow=s(bv(),Sv,Ev,800,r),this.weed=s(Tv(),Av,Rv,6e3,r)}bodies(){let t=this.sc.land,e=t.NX,n=t.NZ,s=new Uint8Array(e*n),r=[],a=o=>t.S[o*5+2];for(let o=0;o<e*n;o++){if(s[o]||a(o)>=-.02||t.templ[o]<0)continue;let l=[o],c=[];s[o]=1;let h=0;for(;l.length;){let u=l.pop();c.push(u),a(u)<-.6&&h++;for(let f of[1,-1,e,-e]){let p=u+f;p<0||p>=e*n||s[p]||a(p)>=-.02||(s[p]=1,l.push(p))}}h>=10&&r.push(c)}return r}build(){let t=this.sc.land,e=t.NX,n=this;for(let r of[this.reeds,this.pads,this.flow,this.weed])r.n=0;if(!t)return;let s=(r,a,o)=>{r.n>=r.cap||(r.at.iPos.set(a,r.n*4),r.at.iP.set(o,r.n*4),r.n++)};for(let r of this.bodies())for(let a of r){let o=a%e,l=(a-o)/e,c=t.S[a*5+2],h=t.x0+o*hs,u=t.z0+l*hs,f=us(o,l,1),p=us(o,l,2),g=us(o,l,3),v=us(o,l,4),m=t.surf[a],d=t.H[a],y=m-d,_=Math.abs(t.surf[Math.min(a+1,e*t.NZ-1)]-m)+Math.abs(t.surf[Math.min(a+e,e*t.NZ-1)]-m)<.02,x=us(o>>4,l>>4,9),P=us(o>>3,l>>3,7);if(c>-.6&&c<-.04&&f<.22+.55*x*x){let E=(p-.5)*hs,A=(g-.5)*hs;s(this.reeds,[h+E,this.sc.groundY(h+E,u+A)-.05,u+A,v*6.28],[Math.max(.6,y+.55)*(.8+.5*p),g,v<.35?1:0,0])}else if(_&&c<-.7&&P>.45&&f<.55*(P-.45)/.55+.08){let E=.12+.12*p,A=(g-.5)*.3,C=(v-.5)*.3;s(this.pads,[h+A,m+.012,u+C,f*40],[E,g,0,v]),p>.82&&s(this.flow,[h+A,m+.016,u+C,g*6.28],[.8+E*1.6,v,f>.5?1:0,0])}else c<-.45&&y>.35&&f>.94-.08*x&&s(this.weed,[h+(p-.5)*hs,d-.03,u+(g-.5)*hs,v*6.28],[Math.min(.85,y-.15)*(.6+.4*p),g,0,0])}for(let r of[this.reeds,this.pads,this.flow,this.weed])r.geo.instanceCount=r.n,r.geo.attributes.iPos.needsUpdate=!0,r.geo.attributes.iP.needsUpdate=!0}count(){return{reeds:this.reeds.n,pads:this.pads.n,flowers:this.flow.n,weed:this.weed.n}}meshes(){return[this.reeds.m,this.pads.m,this.flow.m,this.weed.m]}};var Wh=/cherry|plum|peach|sakura|almond|apple|magnolia|blossom|crab|pear|wisteria|redbud|dogwood|jacaranda/i,Xh=i=>[(i>>16&255)/255,(i>>8&255)/255,(i&255)/255],Cv=`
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
}`,Pv=`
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
}`,na=class{constructor(t,e,n,s=1200){this.sc=t,this.cap=s;let r=new Te;r.setAttribute("aC",new Ft([-1,-1,1,-1,1,1,-1,1],2)),r.setAttribute("position",new Ft(new Array(12).fill(0),3)),r.setIndex([0,1,2,0,2,3]),this.A=new Float32Array(s*4),this.B=new Float32Array(s*4),this.C=new Float32Array(s*3),r.setAttribute("iA",new Ee(this.A,4)),r.setAttribute("iB",new Ee(this.B,4)),r.setAttribute("iCol",new Ee(this.C,3)),r.instanceCount=0,this.geo=r,this.mesh=new Jt(r,new Qt({uniforms:e,vertexShader:n+Cv,fragmentShader:n+Pv,side:me})),this.mesh.frustumCulled=!1,t.scene.add(this.mesh),this.at=null,this.night=-1}follow(t,e,n,s){let r=this.sc;if(!r.land)return;let a=Math.max(8,Math.min(30,n*.8)),o=s?1:0;if(this.at&&Math.hypot(this.at[0]-t,this.at[1]-e)<a*.3&&Math.abs(this.at[2]-a)<4&&this.night===o)return;this.at=[t,e,a],this.night=o;let l=Math.random,c=[];for(let[f,p]of r.plants.all()){let g=f.pos[p*3],v=f.pos[p*3+2];if(Math.hypot(g-t,v-e)>a)continue;let m=r.species[f.sp];m.shrub&&!Wh.test(m.name||"")||c.push([g,f.pos[p*3+1],v,m.height*f.scale[p],m])}let h=0,u=(f,p,g)=>{h>=this.cap||(this.A.set(f,h*4),this.B.set(p,h*4),this.C.set(g,h*3),h++)};for(let[f,p,g,v,m]of c){let d=Wh.test(m.name||""),y=d?Math.min(26,6+v*4):l()<.45?1+v*.5:0;for(let _=0;_<y;_++){let x=l()*6.28,P=Math.sqrt(l())*Math.max(.6,v*.35),E=p+v*(.45+.4*l()),A=d&&m.ramp[1]?Xh(m.ramp[1][1]):Xh(m.ramp[0][l()<.5?0:1]);!d&&l()<.3&&(A[0]=Math.min(1,A[0]+.35),A[1]=Math.min(1,A[1]+.1),A[2]*=.6),u([f+Math.cos(x)*P,E,g+Math.sin(x)*P,E-p+.1],[l(),d?7+l()*5:9+l()*7,d?1:0,d?.016+l()*.008:.024+l()*.012],A)}}for(let f=0;f<(s?90:70)&&h<this.cap;f++){let p=l()*6.28,g=Math.sqrt(l())*a,v=t+Math.cos(p)*g,m=e+Math.sin(p)*g,d=r.at(v,m);if(!d||d.templ<0||d.sw<-.3)continue;let y=r.groundY(v,m)+(s?.3+l()*1.2:.6+l()*2);u([v,y,m,0],[l(),1,s?3:2,s?.03:.008],s?[.75,1,.35]:[.95,.9,.7])}this.geo.instanceCount=h;for(let f of["iA","iB","iCol"])this.geo.attributes[f].needsUpdate=!0}};var kl=(i,t,e)=>{let n=Math.min(1,Math.max(0,(e-i)/(t-i)));return n*n*(3-2*n)};function qh(i){return Vs(i)}function Vs(i){let t=i>>>0||1;return()=>(t=t*1664525+1013904223>>>0,t/4294967296)}function Iv(i,t,e){let n=i*374761393+t*668265263+e*2147483647|0;return n=Math.imul(n^n>>>13,1274126177),((n^n>>>16)>>>0)/4294967295}var Yh=new D(-.55,.62,-.45).normalize(),Ze=`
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
`,gn=2048,ve=.5,fs=16;function Lv(i){let t=i.tiles(),e=1e9,n=1e9,s=-1e9,r=-1e9;for(let E of t)e=Math.min(e,E.gx),n=Math.min(n,E.gz),s=Math.max(s,E.gx),r=Math.max(r,E.gz);let a=e*32-fs,o=n*32-fs,l=Math.round(((s-e+1)*32+2*fs)/ve)+1,c=Math.round(((r-n+1)*32+2*fs)/ve)+1,h=i.sample(a,o,l,c,ve),u=l*c,f=new Float32Array(u),p=new Float32Array(u),g=new Int8Array(u),v=new Float32Array(u),m=new Map(t.map(E=>[E.i,E.templ]));for(let E=0;E<c;E++)for(let A=0;A<l;A++){let C=E*l+A,b=i.tileAt(a+A*ve,o+E*ve);g[C]=b>=0?m.get(b):-1}let d=new Int32Array(u);for(let E=0;E<u;E++)v[E]=g[E]>=0?0:1e9,d[E]=E;let y=ve,_=ve*1.414,x=(E,A,C)=>{v[A]+C<v[E]&&(v[E]=v[A]+C,d[E]=d[A])};for(let E=0;E<c;E++)for(let A=0;A<l;A++){let C=E*l+A;A>0&&x(C,C-1,y),E>0&&(x(C,C-l,y),A>0&&x(C,C-l-1,_),A<l-1&&x(C,C-l+1,_))}for(let E=c-1;E>=0;E--)for(let A=l-1;A>=0;A--){let C=E*l+A;A<l-1&&x(C,C+1,y),E<c-1&&(x(C,C+l,y),A<l-1&&x(C,C+l+1,_),A>0&&x(C,C+l-1,_))}let P=1e9;for(let E=0;E<u;E++)g[E]>=0&&(P=Math.min(P,h[E*5]));for(let E=0;E<u;E++){let A=h[E*5],C=h[E*5+2];if(g[E]<0){let w=d[E],R=kl(0,fs*.8,v[E]),L=E%l,O=E/l|0,B=Math.sin(L*.9)*Math.sin(O*.7)+.5*Math.sin(L*2.3+O*1.7);A=Math.max(h[w*5],P)*(1-R)+(P-7)*R+B*.5*R*(1-R)*4,C=Math.max(1,h[w*5+2]),h[E*5]=A,h[E*5+2]=C,h[E*5+1]=h[w*5+1],h[E*5+3]=Math.max(1,h[w*5+3]),h[E*5+4]=Math.max(h[w*5+4],R*.8)}p[E]=A;let b=A;C<0?b-=Math.min(2.4,.12+.62*-C):C<.3&&(b-=.08*(1-C/.3)),f[E]=b}return{tiles:t,x0:a,z0:o,NX:l,NZ:c,S:h,H:f,surf:p,templ:g,dOut:v,minTileH:P}}function Dv(i,t,e,n){let{NX:s,NZ:r}=i,a=t[n*s+Math.max(0,e-1)],o=t[n*s+Math.min(s-1,e+1)],l=t[Math.max(0,n-1)*s+e],c=t[Math.min(r-1,n+1)*s+e];return new D(a-o,4*ve,l-c).normalize()}function Nv(i,t){let{NX:e,NZ:n,x0:s,z0:r,S:a,H:o,templ:l,dOut:c}=i,h=e*n,u=new Float32Array(h*3),f=new Float32Array(h*3),p=new Float32Array(h*4),g=new Float32Array(h*3);for(let y=0;y<n;y++)for(let _=0;_<e;_++){let x=y*e+_;u.set([s+_*ve,o[x],r+y*ve],x*3);let P=Dv(i,o,_,y);f.set([P.x,P.y,P.z],x*3),p.set([a[x*5+1],a[x*5+2],a[x*5+3],a[x*5+4]],x*4),g.set([l[x],c[x],a[x*5]],x*3)}let v=[];for(let y=0;y<n-1;y++)for(let _=0;_<e-1;_++){let x=y*e+_;Math.min(c[x],c[x+1],c[x+e],c[x+e+1])>fs-.5||v.push(x,x+e,x+1,x+1,x+e,x+e+1)}let m=new ye;m.setAttribute("position",new de(u,3)),m.setAttribute("normal",new de(f,3)),m.setAttribute("aGround",new de(p,4)),m.setAttribute("aExt",new de(g,3)),m.setIndex(v);let d=new Qt({uniforms:t,vertexShader:`
      attribute vec4 aGround; attribute vec3 aExt;
      varying vec4 vG; varying vec3 vE; varying vec3 vN; varying vec3 vW; varying float vD;
      void main(){ vG = aGround; vE = aExt; vN = normal; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz;
        vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:Ze+`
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
      }`});return new Jt(m,d)}function Uv(i,t){let{NX:e,NZ:n,x0:s,z0:r,S:a,H:o,surf:l}=i,c=e*n,h=new Float32Array(c*3),u=new Float32Array(c*4);for(let m=0;m<n;m++)for(let d=0;d<e;d++){let y=m*e+d,_=a[y*5+2],x=_<0?l[y]:l[y]-.06,P=O=>a[O*5+2]<.02?l[O]:l[y],E=P(m*e+Math.max(0,d-1)),A=P(m*e+Math.min(e-1,d+1)),C=P(Math.max(0,m-1)*e+d),b=P(Math.min(n-1,m+1)*e+d),w=E-A,R=C-b,L=Math.hypot(w,R);h.set([s+d*ve,x,r+m*ve],y*3),u.set([Math.max(0,l[y]-o[y]),_,L>.001?w/L*Math.min(1,L*3):0,L>.001?R/L*Math.min(1,L*3):0],y*4)}let f=[];for(let m=0;m<n-1;m++)for(let d=0;d<e-1;d++){let y=m*e+d;Math.min(a[y*5+2],a[(y+1)*5+2],a[(y+e)*5+2],a[(y+e+1)*5+2])>=0||f.push(y,y+e,y+1,y+1,y+e,y+e+1)}let p=new ye;p.setAttribute("position",new de(h,3)),p.setAttribute("aW",new de(u,4)),p.setIndex(f);let g=new Qt({uniforms:t,transparent:!0,depthWrite:!1,vertexShader:`
      attribute vec4 aW; uniform mat4 uReflMat;
      varying vec4 vA; varying vec3 vW; varying float vD; varying vec4 vR;
      void main(){ vA = aW; vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vR = uReflMat * w;
        vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:Ze+`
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
      }`}),v=new Jt(p,g);return v.renderOrder=2,v}function Fv(i,t){let e=new Ei(4e3,4e3,1,1);e.rotateX(-Math.PI/2);let n=new Qt({uniforms:t,transparent:!1,vertexShader:"varying vec3 vW; varying float vD; void main(){ vec4 w = modelMatrix * vec4(position,1.0); vW = w.xyz; vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }",fragmentShader:Ze+`varying vec3 vW; varying float vD;
      void main(){
        if (vW.y < uClipY) discard;
        vec2 p = vW.xz * 0.04 + vec2(uTime * 0.01, uTime * 0.004);
        float c = vnoise(p) * 0.6 + vnoise(p * 2.7) * 0.3 + vnoise(p * 6.1) * 0.1;
        vec3 col = mix(uFogCol * 0.86, uFogCol * 1.06, smoothstep(0.35, 0.75, c));
        col = mix(col, uSunCol * 0.5 + uFogCol * 0.6, smoothstep(0.7, 0.9, c) * 0.4);
        gl_FragColor = vec4(fogit(col, vD * 0.6), 1.0);
      }`}),s=new Jt(e,n);return s.position.set(i.x0+i.NX*ve/2,i.minTileH-1.4,i.z0+i.NZ*ve/2),s.renderOrder=0,s}function zv(i){let t=new Ns(900,32,16),e=new Qt({uniforms:i,side:Ne,depthWrite:!1,vertexShader:"varying vec3 vP; void main(){ vP = position; vec4 p = projectionMatrix * modelViewMatrix * vec4(position, 1.0); gl_Position = p.xyww; }",fragmentShader:`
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
        gl_FragColor = vec4(c, 1.0); }`}),n=new Jt(t,e);return n.frustumCulled=!1,n.renderOrder=-1,n}var ia=38*Math.PI/180,ra=new D(0,Math.sin(ia),Math.cos(ia)),$h=new D(0,.27,0).addScaledVector(ra,.05),ds=$h.clone().addScaledVector(ra,.115);function Ov(i){let t=new Zn,e=new Bt(.13,.14,.15),n=new Bt(.46,.45,.42),s=new Bt(1,.86,.62),r=(v,m,d)=>new ne().makeTranslation(v,m,d).multiply(new ne().makeRotationX(Math.PI/2-ia)),a=$h,o=ds,c=[[new ei(.018,.012,.3,6),e,Bl(0,.1,0),0],[new Ns(.035,8,6),n,Bl(0,.255,0),0],[new ei(.068,.058,.22,16),e,r(a.x,a.y,a.z),0],[new ei(.074,.074,.025,16),n,r(o.x,o.y,o.z).multiply(Bl(0,-.012,0)),0],[new ei(.058,.058,.006,16),s,r(o.x,o.y,o.z),1]].map(([v,m,d,y])=>{let _=v.toNonIndexed();_.applyMatrix4(d),_.computeVertexNormals();let x=_.attributes.position.count,P=new Float32Array(x*3),E=new Float32Array(x);for(let A=0;A<x;A++)P.set([m.r,m.g,m.b],A*3),E[A]=y;return _.setAttribute("color",new de(P,3)),_.setAttribute("glow",new de(E,1)),_}),h=Bv(c),u=new Jt(h,new Qt({uniforms:i,vertexShader:`attribute vec3 color; attribute float glow; varying vec3 vC; varying vec3 vN; varying float vG; varying vec3 vW; varying float vD;
      void main(){ vC = color; vG = glow; vN = normalize(mat3(modelMatrix) * normal); vec4 w = modelMatrix * vec4(position, 1.0); vW = w.xyz; vec4 v = viewMatrix * w; vD = -v.z; gl_Position = projectionMatrix * v; }`,fragmentShader:Ze+`uniform float uLampOn; varying vec3 vC; varying vec3 vN; varying float vG; varying vec3 vW; varying float vD;
      void main(){ if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
        vec3 N = normalize(vN), c = shade(vC, N, 1.0, 1.0);
        c += vC * 0.6 * uLampCol * max(N.z, 0.0) * 0.3;                    // the lamp's own spill on its pole
        if (vG > 0.5) c = mix(vC * 0.35, vec3(1.0, 0.95, 0.82), uLampOn);   // the glowing face
        gl_FragColor = vec4(fogit(c, vD), 1.0); }`}));t.add(u);let f=new Jt(new Ei(1.6,1.6),new Qt({uniforms:i,transparent:!0,depthWrite:!1,blending:Ps,vertexShader:"varying vec2 vU; void main(){ vU = uv * 2.0 - 1.0; vec4 c = modelViewMatrix * vec4(0.0, 0.0, 0.0, 1.0); c.xy += position.xy; gl_Position = projectionMatrix * c; }",fragmentShader:`uniform vec3 uLampCol; uniform float uDepthPass; uniform float uSoft; varying vec2 vU;
      float bayer(vec2 p){ vec2 q = mod(floor(p), 4.0); int i = int(q.x) + int(q.y) * 4; int m[16] = int[16](0,8,2,10,12,4,14,6,3,11,1,9,15,7,13,5); return (float(m[i]) + 0.5) / 16.0; }
      void main(){ if (uDepthPass > 0.5) discard; float r = length(vU); float a = pow(max(0.0, 1.0 - r), 2.2) * 0.55;
        if (uSoft < 0.5) a = floor(a * 5.0 + bayer(gl_FragCoord.xy)) / 5.0;
        gl_FragColor = vec4(uLampCol * a * 0.6, 1.0); }`}));f.position.copy(ds).addScaledVector(ra,.03),f.scale.setScalar(.45),f.renderOrder=5,t.add(f);let p=new ei(.55,.05,1.6,24,1,!0);p.translate(0,.8,0),p.applyMatrix4(new ne().makeTranslation(ds.x,ds.y,ds.z).multiply(new ne().makeRotationX(Math.PI/2-ia)));let g=new Jt(p,new Qt({uniforms:i,transparent:!0,depthWrite:!1,blending:Ps,side:me,vertexShader:"varying float vY; varying vec3 vN; varying vec3 vV; void main(){ vY = uv.y; vN = normalize(normalMatrix * normal); vec4 v = modelViewMatrix * vec4(position, 1.0); vV = normalize(-v.xyz); gl_Position = projectionMatrix * v; }",fragmentShader:`uniform vec3 uLampCol; uniform float uDepthPass; varying float vY; varying vec3 vN; varying vec3 vV;
      void main(){ if (uDepthPass > 0.5) discard; float rim = pow(abs(dot(normalize(vN), vV)), 2.0);
        float a = rim * pow(1.0 - vY, 1.3) * 0.11; gl_FragColor = vec4(uLampCol * a, 1.0); }`}));return g.renderOrder=4,t.add(g),t.visible=!1,t}function Bv(i){let t=i.reduce((n,s)=>n+s.attributes.position.count,0),e=new ye;for(let n of Object.keys(i[0].attributes)){let s=i[0].attributes[n].itemSize,r=new Float32Array(t*s),a=0;for(let o of i)r.set(o.attributes[n].array,a),a+=o.attributes[n].array.length;e.setAttribute(n,new de(r,s))}return e}function kv(i,t,e,n,s,r){let a=i.index?i.toNonIndexed():i;s&&a.applyMatrix4(s),a.computeVertexNormals();let o=a.attributes.position.count,l=new Float32Array(o*3),c=new Float32Array(o);for(let h=0;h<o;h++){let u=r?r(a,h):t;l.set([u.r,u.g,u.b],h*3);let f=a.attributes.position.getY(h);c[h]=n==null?0:Math.max(0,(f-e)/(n-e))}return a.setAttribute("color",new de(l,3)),a.setAttribute("sway",new de(c,1)),a}var Bl=(i,t,e,n=1,s=1,r=1)=>new ne().compose(new D(i,t,e),new pn,new D(n,s,r)),Wx=new Bt(.36,.26,.19);function Hv(i,t){let e=new Hr(1,2),n=Vs(i),s=e.attributes.position,r=.85+n()*.5,a=.8+n()*.45,o=.5+n()*.3,l=.35+n()*.3,c=.2+n()*.35,h=[n()*9,n()*9,n()*9],u=new D,f=(y,_,x)=>Math.sin(y*2.1+h[0])*Math.sin(_*2.3+h[1])*Math.sin(x*1.9+h[2])*.6+Math.sin(y*4.7+h[1])*Math.sin(x*5.1+h[2])*.25;for(let y=0;y<s.count;y++){u.fromBufferAttribute(s,y);let _=1+.22*f(u.x,u.y,u.z),x=u.x*_*r,P=u.y*_*o,E=u.z*_*a;P>c*o+.2&&(P=c*o+.2+(P-c*o-.2)*l),P<-.1&&(P=-.1+(P+.1)*.25),s.setXYZ(y,x,P,E)}let p=.48+n()*.1,g=n()*.04,v=new Bt(.4,.52,.25),m=new Bt(.7,.69,.55);return kv(e,null,0,null,null,(y,_)=>{let x=y.attributes.position,P=Math.floor(_/3)*3,E=P/3,A=new D().fromBufferAttribute(x,P),C=new D().fromBufferAttribute(x,P+1),b=new D().fromBufferAttribute(x,P+2),w=C.clone().sub(A).cross(b.clone().sub(A)).normalize(),R=(A.y+C.y+b.y)/3,L=Iv(E,i,3),O=p*(.93+L*.12)+.08*Math.max(0,w.y)-.06*Math.max(0,-R*4),B=new Bt(O+g,O+g*.6,O-.01);return t&&w.y>.5&&L<.75?B.lerp(v,.55+.35*w.y):w.y>.2&&L>.88&&B.lerp(m,.6),B})}var Vv=`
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
}`,Gv=`
varying vec3 vC; varying vec3 vN; varying float vD; varying float vFade; varying float vAo; varying vec3 vW;
void main(){
  if (vW.y < uClipY) discard;
  if (uDepthPass > 0.5) { gl_FragColor = vec4(1.0); return; }
  if (vFade < 0.999 && bayer(gl_FragCoord.xy) > vFade) discard;   // see-through by pixel dither
  vec3 N = normalize(vN);
  vec3 c = shade(vC, N, vAo, shadowAt(vW, N)) + vC * lampAt(vW, N, gl_FragCoord.xy);
  gl_FragColor = vec4(fogit(c, vD), 1.0);
}`,Hl=class{constructor(t,e,n){let s=new Te;for(let a of["position","normal","color","sway"])s.setAttribute(a,t.attributes[a]);this.cap=n,this.pos=new Float32Array(n*3),this.scale=new Float32Array(n),this.rot=new Float32Array(n),this.tint=new Float32Array(n*3),this.fade=new Float32Array(n).fill(1);let r=(a,o)=>{let l=new Ee(a,o);return l.setUsage(ii),l};s.setAttribute("iPos",r(this.pos,3)),s.setAttribute("iScale",r(this.scale,1)),s.setAttribute("iRot",r(this.rot,1)),s.setAttribute("iTint",r(this.tint,3)),s.setAttribute("iFade",r(this.fade,1)),s.instanceCount=0,this.geo=s,this.n=0,this.mesh=new Jt(s,new Qt({uniforms:e,vertexShader:Ze+Vv,fragmentShader:Ze+Gv})),this.mesh.frustumCulled=!1}add(t,e,n,s,r,a){if(this.n>=this.cap)return-1;let o=this.n++;return this.pos.set([t,e,n],o*3),this.scale[o]=s,this.rot[o]=r,this.tint.set(a,o*3),this.fade[o]=1,this.geo.instanceCount=this.n,this.dirty(),o}dirty(){for(let t of["iPos","iScale","iRot","iTint","iFade"])this.geo.attributes[t].needsUpdate=!0}},sa=class{constructor(t,e){this.canvas=t,this.core=e,this.renderer=new Br({canvas:t,antialias:!1,powerPreference:"high-performance"}),this.renderer.setPixelRatio(1),this.renderer.outputColorSpace=ni,this.scene=new ti,this.camera=new Ce(42,1,.1,2e3),this.reflCam=new Ce(42,1,.1,2e3),this.reflRT=new Re(64,64,{minFilter:De,magFilter:De}),this.post=new qr,this.style={post:!1},this.U={uTime:{value:0},uSun:{value:Yh.clone()},uSunCol:{value:new Bt(1,.95,.85).multiplyScalar(.72)},uAmb:{value:new Bt(.5,.56,.66)},uFogCol:{value:new Bt(.8,.88,.95)},uFog:{value:.0038},uWind:{value:new jt(.8,.6)},uClipY:{value:-1e9},uSoft:{value:0},uSkyTop:{value:new Bt(.27,.52,.88)},uSkyHor:{value:new Bt(.8,.88,.95)},uRefl:{value:this.reflRT.texture},uReflMat:{value:new ne},uReflOn:{value:1},uShadow:{value:null},uShadowMat:{value:new ne},uShadowOn:{value:1},uShadowTexel:{value:1/gn},uDepthPass:{value:0},uLampPos:{value:new D},uPlant:{value:new D(1e6,1e6,.5)},uLampCol:{value:new Bt(0,0,0)},uLampOn:{value:0},uNight:{value:0},uShadowE:{value:22},uShadowRange:{value:499},uSunSize:{value:.014},uShadowN:{value:null},uShadowMatN:{value:new ne},uShadowEN:{value:6},uLightQ:{value:0},uPix:{value:0},uCloud:{value:0},uFill:{value:0},uClean:{value:0},uSunDir:{value:Yh.clone()},uMoonDir:{value:new D(.3,.5,.8).normalize()}};let n=new Dn(gn,gn);n.type=Qe,n.minFilter=n.magFilter=we,this.shadowRT=new Re(gn,gn,{depthTexture:n,depthBuffer:!0}),this.U.uShadow.value=n;let s=new Dn(gn,gn);s.type=Qe,s.minFilter=s.magFilter=we,this.shadowRTN=new Re(gn,gn,{depthTexture:s,depthBuffer:!0}),this.U.uShadowN.value=s,this.sunCamN=new os(-6,6,6,-6,1,500),this.post.share(this.U),this.blank=new kr(new Uint8Array([255,255,255,255]),1,1),this.blank.needsUpdate=!0,this.sunCam=new os(-50,50,50,-50,1,500),this.lamp=Ov(this.U),this.lampK=0,this.lampWant=0,this.scene.add(zv(this.U)),this.scene.add(this.lamp),this.plants=new Zr(e,this.U,this.scene,Ze),this.species=this.plants.species,this.flowers=new ks(e,this.U,this.scene,Ze),this.grass=new Kr(this.U,this.scene,Ze),this.life=new Qr(this,this.U,Ze),this.hours=12,this.wplants=new ea(this,this.U,Ze),this.parts=new na(this,this.U,Ze),this.rocks=[0,1,2,3,4,5].map(r=>{let a=new Hl(Hv(r*7+3,r<3),this.U,1500);return this.scene.add(a.mesh),a}),this.cam={tx:0,tz:0,ty:0,yaw:.7,pitch:.5,dist:60},this.goal={...this.cam},this.occlude=!1,this.windA=Math.random()*6.28}setWorld(t=!1){if(this.land)for(let r of this.land.meshes)this.scene.remove(r),r.geometry.dispose();let e=performance.now(),n=Lv(this.core);n.meshes=[Nv(n,this.U),Uv(n,this.U),Fv(n,this.U)];for(let r of n.meshes)this.scene.add(r);this.land=n;for(let r of this.rocks)r.n=0,r.geo.instanceCount=0;this.scatterRocks(),this.flowers.n=0,this.scatterWildflowers(),this.life.reset(),this.wplants.build(),this.parts.at=null,this.buildMs=performance.now()-e;let s=n.tiles[0];s&&!t&&(Object.assign(this.goal,{tx:s.gx*32+16,tz:s.gz*32+16}),Object.assign(this.cam,{tx:s.gx*32+16,tz:s.gz*32+16}))}sampleGrid(t,e,n){let s=this.land;if(!s)return 0;let r=Math.min(s.NX-1.001,Math.max(0,(e-s.x0)/ve)),a=Math.min(s.NZ-1.001,Math.max(0,(n-s.z0)/ve)),o=Math.floor(r),l=Math.floor(a),c=r-o,h=a-l,u=s.NX,f=t[l*u+o],p=t[l*u+o+1],g=t[(l+1)*u+o],v=t[(l+1)*u+o+1];return(f+(p-f)*c)*(1-h)+(g+(v-g)*c)*h}groundY(t,e){return this.sampleGrid(this.land.H,t,e)}surfaceY(t,e){return this.sampleGrid(this.land.surf,t,e)}at(t,e){let n=this.land,s=Math.round((t-n.x0)/ve),r=Math.round((e-n.z0)/ve);if(s<0||r<0||s>=n.NX||r>=n.NZ)return null;let a=r*n.NX+s;return{patch:n.S[a*5+1],sw:n.S[a*5+2],sp:n.S[a*5+3],soil:n.S[a*5+4],templ:n.templ[a],dOut:n.dOut[a]}}slope(t,e){return Math.hypot(this.groundY(t+.6,e)-this.groundY(t-.6,e),this.groundY(t,e+.6)-this.groundY(t,e-.6))/(2*.6)}scatterRocks(){let t=this.land,e=Vs(911),n=[1.4,1,.5,.5,1.4,.35,1.8,.25];for(let s of t.tiles){let r=n[s.templ]??1;for(let a=0;a<2600;a++){let o=s.gx*32+e()*32,l=s.gz*32+e()*32,c=this.at(o,l);if(!c||c.templ<0||c.sw<-.3||c.sp<.5)continue;let h=this.slope(o,l);if(h>.9)continue;let u=Math.max(0,c.soil)+Math.max(0,h-.35),f=(u>.25?.008+u*.03:.0012)*r,p=c.sw>-.3&&c.sw<.35;if(p&&(f+=.035*r),e()>f)continue;let g=u>.6&&e()<.2?1.2+e()*1:.25+e()*(u>.25?.8:.45),v=p?.12+e()*.22:g,m=v*(.2+e()*.2+h*.5),d=this.rocks[(s.biome===2?3:0)+Math.floor(e()*3)],y=.92+e()*.16;d.add(o,this.groundY(o,l)-m,l,v,e()*6.28,[y,y,y])}}}clearGarden(){if(this.garden)for(let t of this.garden.values())this.dropEntry(t);this.garden=new Map}dropEntry(t){if(t.h&&this.plants.remove(t.h),t.fl){for(let e of t.fl)e>=0&&(this.flowers.show[e]=0);this.flowers.geo.attributes.iShow.needsUpdate=!0}}syncGarden(t){this.garden||(this.garden=new Map);let e=new Set,n=s=>s*s*(3-2*s);for(let s of t){e.add(s.id);let r=this.garden.get(s.id),a=s.grow>=255?1:Math.min(1,s.grow/254);if(r&&(r.sp!==s.sp||r.flower!==!!(s.flags&1))&&(this.dropEntry(r),this.garden.delete(s.id),r=null),!r){let o=l=>{let c=s.seed*2654435761+l*40503+s.id*97>>>0;return c=Math.imul(c^c>>>15,2246822519)>>>0,((c^c>>>13)>>>0)/4294967296};if(r={sp:s.sp,flower:!!(s.flags&1),size:s.size,g:-1},r.flower){let l=this.core.patchSize(s.sp,s.minutes,s.seed),c=Math.round(l.n),h=Math.max(1,Math.floor(c/8)),u=qh(s.seed*31+7),f=(p,g)=>this.groundY(p,g);r.fl=this.flowers.patch(s.sp,s.x,s.z,l.r,c-2*h,f,u);for(let p=0;p<2;p++){let g=o(10+p)*6.2832,v=l.r*.35,m=this.core.flowerMix(s.sp,p+s.seed%3);r.fl.push(...this.flowers.patch(m,s.x+Math.cos(g)*v,s.z+Math.sin(g)*v,l.r*.7,h,f,u))}for(let p=r.fl.length-1;p>0;p--){let g=Math.floor(o(100+p)*(p+1));[r.fl[p],r.fl[g]]=[r.fl[g],r.fl[p]]}}else{let l=.93+o(2)*.14;r.h=this.plants.add(s.sp,s.x,this.groundY(s.x,s.z)-.03,s.z,.01,o(1)*6.2832,[l,l*(.97+o(3)*.06),l],s.seed%3)}this.garden.set(s.id,r)}if(r.growing=!!(s.flags&128),Math.abs(r.g-a)>1e-4&&(r.g=a,r.h&&(r.h.g.scale[r.h.i]=r.size*(.18+.82*n(a)),r.h.g.geo.attributes.iScale.needsUpdate=!0),r.fl)){let o=this.flowers,l=r.fl.length;r.fl.forEach((c,h)=>{c>=0&&(o.show[c]=Math.max(0,Math.min(1,a*l*1.15-h)))}),o.geo.attributes.iShow.needsUpdate=!0}}for(let[s,r]of this.garden)e.has(s)||(this.dropEntry(r),this.garden.delete(s))}gardenCount(){let t=0,e=0;if(this.garden)for(let n of this.garden.values())n.flower?e++:t++;return{trees:t,patches:e}}areaCentre(t,e){let n=this.land.tiles.find(s=>s.i===t);return n?{x:n.gx*32+(e%10+.5)*3.2,z:n.gz*32+(Math.floor(e/10)+.5)*3.2,t:n}:null}areaAt(t,e){let n=this.core.tileAt(t,e);if(n<0)return null;let s=this.land.tiles.find(o=>o.i===n),r=Math.max(0,Math.min(9,Math.floor((t-s.gx*32)/3.2))),a=Math.max(0,Math.min(9,Math.floor((e-s.gz*32)/3.2)));return{tile:n,area:a*10+r,t:s}}thumb(t,e,n=!1){if(!this.th){let _=new ti,x=new Re(72,72),P=document.createElement("canvas");P.width=P.height=72,this.th={sc:_,rt:x,cv:P,cam:new Ce(30,1,.02,100),px:72,flowers:null,cache:new Map}}let r=this.th,a=t+":"+e+(n?":s":"");if(r.cache.has(a))return r.cache.get(a);for(;r.sc.children.length;)r.sc.remove(r.sc.children[0]);let o;if(t==="flower")r.flowers||(r.flowers=new ks(this.core,this.U,r.sc,Ze,64)),r.flowers.n=0,r.sc.add(r.flowers.mesh),r.flowers.patch(e,0,0,.16,9,()=>0,qh(e+5)),o=Math.max(.25,this.flowers.kinds[e].height*1.25);else{let _=this.species[e],x=new Ci(this.plants.geometry(e,0),this.plants.material(e),1);x.add(0,0,0,1,.7,[1,1,1]),r.sc.add(x.mesh),o=_.height}let l=this.U,c={},h={uShadowOn:0,uFog:0,uClipY:-1e9,uNight:0};for(let _ in h)c[_]=l[_].value,l[_].value=h[_];let u=["uSun","uSunCol","uAmb","uLampCol"].map(_=>[_,l[_].value.clone()]);l.uSun.value.set(-.5,.75,.45).normalize(),l.uSunCol.value.setRGB(.72,.68,.61),l.uAmb.value.setRGB(.5,.56,.66),l.uLampCol.value.setRGB(0,0,0),r.cam.position.set(0,o*.62,o*2.5+.3),r.cam.lookAt(0,o*.5,0),r.cam.updateMatrixWorld();let f=this.renderer,p=new Bt;f.getClearColor(p);let g=f.getClearAlpha();f.setClearColor(0,0),f.setRenderTarget(r.rt),f.clear(),f.render(r.sc,r.cam);let v=new Uint8Array(r.px*r.px*4);f.readRenderTargetPixels(r.rt,0,0,r.px,r.px,v),f.setRenderTarget(null),f.setClearColor(p,g);for(let _ in c)l[_].value=c[_];for(let[_,x]of u)l[_].value.copy(x);let m=r.cv.getContext("2d"),d=m.createImageData(r.px,r.px);for(let _=0;_<r.px;_++)d.data.set(v.subarray((r.px-1-_)*r.px*4,(r.px-_)*r.px*4),_*r.px*4);if(n)for(let _=0;_<d.data.length;_+=4)d.data[_+3]&&(d.data[_]=d.data[_+1]=d.data[_+2]=255,d.data[_+3]=40);m.putImageData(d,0,0);let y=r.cv.toDataURL();return r.cache.set(a,y),y}kindsFor(t,e=null){return this.species.filter(n=>n.biomes>>t&1&&(e==null||n.shrub===e)).map(n=>n.sp)}scatterWildflowers(){let t=Vs(4242),e=this.flowers;for(let n of this.land.tiles){let s=e.kindsFor(n.biome===2?2:n.biome);if(!s.length)continue;let r=[.6,1,.7,1.2,.5,1.4,.5,1.6][n.templ]??1,a=Math.round(14*r);for(let o=0;o<a;o++){let l=n.gx*32+2+t()*28,c=n.gz*32+2+t()*28,h=this.at(l,c);if(!h||h.sw<.4||h.sp<.4||h.soil>.15||this.slope(l,c)>.4)continue;let u=s[Math.floor(t()*s.length)],f=s[Math.floor(t()*s.length)],p=.6+t()*1.6,g=Math.round(p*p*(6+t()*10));for(let v=0;v<g;v++){let m=t()*6.2832,d=p*Math.pow(t(),.7),y=l+Math.cos(m)*d,_=c+Math.sin(m)*d,x=this.at(y,_);!x||x.sw<.3||x.sp<.35||x.soil>.2||e.add(t()<.8?u:f,y,this.groundY(y,_)-.01,_,t)}}for(let o=0;o<120*r;o++){let l=n.gx*32+t()*32,c=n.gz*32+t()*32,h=this.at(l,c);!h||h.sw<.4||h.sp<.4||h.soil>.15||this.slope(l,c)>.45||e.add(s[Math.floor(t()*s.length)],l,this.groundY(l,c)-.01,c,t)}}}plantDemo(t=.3){let e=Vs(77);for(let n of this.land.tiles){let s=this.kindsFor(n.biome,!1),r=this.kindsFor(n.biome,!0);for(let a=0;a<100;a++)for(let o of this.core.slots(n.i,a)){if(e()>t)continue;let l=this.at(o.x,o.z);if(!l||l.sw<.2||l.sp<.3)continue;let c=e()<.3,h=c?r:s,u=h[Math.floor(e()*h.length)];this.addTree(u,o.x,o.z,.8*(.8+e()*.5),e)}}}addTree(t,e,n,s,r=Math.random){let a=.92+r()*.16;return this.plants.add(t,e,this.groundY(e,n)-.03,n,s,r()*6.28,[a,a*(.97+r()*.06),a],Math.floor(r()*3))}treeCount(){return this.plants.count()}clearing(t,e,n){n>0?this.U.uPlant.value.set(t,e,n):this.U.uPlant.value.set(1e6,1e6,.5)}resetPlants(){this.clearGarden();for(let t of this.plants.groups.values())t.clear()}setStyle(t){let e=this.post.U;this.styleId=t,this.style.post=t>0,this.U.uPix.value=t===0?0:t===3?2:1;let n=t>=4;if(this.U.uCloud.value=n?1:0,this.U.uFill.value=n?1:0,this.U.uClean.value=t===6?1:0,e.uGrade.value=n?1:0,e.uDof.value=t===5?1:0,e.uHi.value=0,n){this.U.uPix.value=t===6?1:0,e.uOut.value=0,e.uQuant.value=0,e.uSat.value=1.06;return}e.uOut.value=1,e.uQuant.value=t===1?1:2,e.uLevels.value=8,e.uDith.value=t===1?.35:.05,e.uSat.value=t===1?1.1:1}resize(t,e,n){let s=Math.max(32,Math.round(t/n)),r=Math.max(32,Math.round(e/n));this.renderer.setSize(s,r,!1),this.camera.aspect=s/r,this.camera.updateProjectionMatrix(),this.reflRT.setSize(Math.max(32,s>>1),Math.max(32,r>>1)),this.post.setSize(s,r),this.size=[s,r]}pan(t,e,n){let s=this.goal.dist*1.25/n,r=Math.cos(this.goal.yaw),a=Math.sin(this.goal.yaw);this.goal.tx+=(-r*t-a*e)*s,this.goal.tz+=(a*t-r*e)*s;let o=this.land;o&&(this.goal.tx=Math.max(o.x0+8,Math.min(o.x0+o.NX*ve-8,this.goal.tx)),this.goal.tz=Math.max(o.z0+8,Math.min(o.z0+o.NZ*ve-8,this.goal.tz)))}turn(t,e){this.goal.yaw-=t*.006,this.goal.pitch=Math.max(.06,Math.min(1.4,this.goal.pitch+e*.004))}zoom(t){this.goal.dist=Math.max(this.minDist||3,Math.min(160,this.goal.dist*t))}update(t,e){let n=this.measure&&(this._mf=(this._mf||0)+1)%20===0,s=n?performance.now():0;if(n){let v=this.renderer.getContext();v.readPixels(0,0,1,1,v.RGBA,v.UNSIGNED_BYTE,this._px1||(this._px1=new Uint8Array(4)))}this.U.uTime.value=e;let r=this.windA+.9*Math.sin(e/97)+.4*Math.sin(e/37+1.3),a=.55+.35*Math.sin(e/23+.7)+.15*Math.sin(e/7.3);this.U.uWind.value.set(Math.cos(r)*a,Math.sin(r)*a);let o=this.goal,l=this.cam,c=1-Math.exp(-t*9);for(let v of["tx","tz","yaw","pitch","dist"])l[v]+=(o[v]-l[v])*c;let h=Math.max(this.surfaceY(l.tx,l.tz),this.groundY(l.tx,l.tz))+(o.lift||0);l.ty+=(h-l.ty)*c;let u=Math.cos(l.pitch),f=l.tx+l.dist*u*Math.sin(l.yaw),p=l.tz+l.dist*u*Math.cos(l.yaw),g=l.ty+l.dist*Math.sin(l.pitch);if(g=Math.max(g,Math.max(this.groundY(f,p),this.surfaceY(f,p))+.8),this.camera.position.set(f,g,p),this.camera.lookAt(l.tx,l.ty,l.tz),this.camera.updateMatrixWorld(),this.lampK+=(this.lampWant-this.lampK)*(1-Math.exp(-t*2.5)),this.lamp.visible=this.lampK>.01,this.U.uLampOn.value=this.lampK,this.U.uLampCol.value.setRGB(1,.78,.5).multiplyScalar(1.5*this.lampK),this.land&&this.grass.follow(l.tx,l.tz,l.dist,this),this.land&&this.parts.follow(l.tx,l.tz,l.dist,this.U.uNight.value>.5),this.fadeNearRocks(),(this.occlude||this._wasOcc)&&this.updateOcclusion(),this.land&&this.life.update(t,e,this.hours),this.plants.update(this.camera.position),this._fr=(this._fr||0)+1,this.renderShadow(l,this._fr%2===0||!this._shadowDone),this._wasOcc=this.occlude,(this._fr%2===1||!this._reflDone)&&(this.renderReflection(l),this._reflDone=!0),this.style.post?(this.post.U.uFocusD.value=l.dist,this.post.U.uHaze.value.copy(this.U.uFogCol.value),this.post.render(this.renderer,this.scene,this.camera,this)):this.renderer.render(this.scene,this.camera),n){let v=this.renderer.getContext();v.readPixels(0,0,1,1,v.RGBA,v.UNSIGNED_BYTE,this._px1||(this._px1=new Uint8Array(4)));let m=performance.now()-s;this.gpuMs=this.gpuMs?this.gpuMs*.6+m*.4:m}}renderShadow(t,e=!0){let n=this.U;if(!n.uShadowOn.value||!this.land)return;this._shadowDone=!0;let s=p=>Math.pow(1.25,Math.ceil(Math.log(p)/Math.log(1.25))),r=s(Math.max(22,Math.min(130,t.dist*.95+12))),a=s(Math.max(3.5,Math.min(16,t.dist*.5+2))),o=new D(t.tx,t.ty,t.tz),l=n.uSun.value,c=new ne().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1),h=(p,g,v)=>{let m=2*g/gn;p.right!==g&&(p.left=-g,p.right=g,p.top=g,p.bottom=-g,p.updateProjectionMatrix()),p.position.copy(o).addScaledVector(l,250),p.up.set(0,1,0),p.lookAt(o),p.updateMatrixWorld();let d=new D().setFromMatrixColumn(p.matrixWorld,0),y=new D().setFromMatrixColumn(p.matrixWorld,1),_=o.dot(d),x=o.dot(y),P=_-Math.round(_/m)*m,E=x-Math.round(x/m)*m;p.position.addScaledVector(d,-P).addScaledVector(y,-E),p.updateMatrixWorld(),p.matrixWorldInverse.copy(p.matrixWorld).invert(),v.copy(c).multiply(p.projectionMatrix).multiply(p.matrixWorldInverse)};e&&(h(this.sunCam,r,n.uShadowMat.value),n.uShadowE.value=r),h(this.sunCamN,a,n.uShadowMatN.value),n.uShadowEN.value=a,n.uShadowRange.value=this.sunCam.far-this.sunCam.near;let u=[this.land.meshes[1],this.land.meshes[2],this.lamp,this.grass.mesh,this.life.K.m,this.wplants.pads.m,this.wplants.flow.m,this.wplants.weed.m,this.parts.mesh];t.dist>12&&u.push(this.flowers.mesh);let f=u.map(p=>p.visible);u.forEach(p=>p.visible=!1),this.plants.light(!0),n.uDepthPass.value=1,n.uShadow.value=n.uShadowN.value=this.blank;for(let[p,g,v]of[[this.shadowRT,this.sunCam,!0],[this.shadowRTN,this.sunCamN,"near"]])v===!0&&!e||v==="near"&&this.lightQ>=3||(this.plants.light(v),this.renderer.setRenderTarget(p),this.renderer.clear(),this.renderer.render(this.scene,g));this.renderer.setRenderTarget(null),n.uDepthPass.value=0,n.uShadow.value=this.shadowRT.depthTexture,n.uShadowN.value=this.shadowRTN.depthTexture,u.forEach((p,g)=>p.visible=f[g]),this.plants.light(!1)}setSky(t){let e=this.U;e.uSun.value.set(...t.key).normalize(),e.uSunCol.value.setRGB(...t.keyCol),e.uSunDir.value.set(...t.sun).normalize(),e.uMoonDir.value.set(...t.moon).normalize(),e.uAmb.value.setRGB(...t.amb),e.uSkyTop.value.setRGB(...t.top),e.uSkyHor.value.setRGB(...t.hor),e.uFogCol.value.setRGB(...t.hor),e.uNight.value=t.night,this.night=t.night}setLightStyle(t){this.U.uSoft.value=t?1:0}setLightQ(t){this.lightQ=t,this.U.uLightQ.value=t,this.post.U.uVolN.value=t===0?28:t===1?14:t===2?10:0}showLamp(t,e){if(this.lampWant=t?1:0,t&&e){let n=this.cam.yaw+.9,s=e.x+Math.sin(n)*.85,r=e.z+Math.cos(n)*.85;this.lamp.position.set(s,this.groundY(s,r)-.02,r),this.lamp.rotation.y=Math.atan2(e.x-s,e.z-r),this.lamp.updateMatrixWorld(!0),this.U.uLampPos.value.copy(ds).addScaledVector(ra,.06).applyMatrix4(this.lamp.matrixWorld)}}renderReflection(t){let e=this.land;if(!e||!this.U.uReflOn.value)return;let n=this.waterLevelNear(t.tx,t.tz);if(n==null)return;let s=this.camera,r=this.reflCam;r.projectionMatrix.copy(s.projectionMatrix),r.projectionMatrixInverse.copy(s.projectionMatrixInverse),r.position.set(s.position.x,2*n-s.position.y,s.position.z),r.up.set(0,-1,0),r.lookAt(t.tx,2*n-t.ty,t.tz),r.updateMatrixWorld();let a=new ne().set(.5,0,0,.5,0,.5,0,.5,0,0,.5,.5,0,0,0,1);this.U.uReflMat.value.copy(a).multiply(r.projectionMatrix).multiply(r.matrixWorldInverse);let o=[e.meshes[1],this.grass.mesh,this.flowers.mesh,this.life.K.m,this.wplants.pads.m,this.wplants.flow.m,this.wplants.weed.m,this.parts.mesh],l=o.map(c=>c.visible);o.forEach(c=>c.visible=!1),this.plants.light(!0),this.U.uClipY.value=n-.05,this.renderer.setRenderTarget(this.reflRT),this.renderer.render(this.scene,r),this.renderer.setRenderTarget(null),this.U.uClipY.value=-1e9,o.forEach((c,h)=>c.visible=l[h]),this.plants.light(!1)}waterLevelNear(t,e){if(this._wl&&Math.hypot(this._wl.x-t,this._wl.z-e)<4)return this._wl.y;let n=this.land,s=null,r=1e9,a=Math.round((t-n.x0)/ve),o=Math.round((e-n.z0)/ve);for(let l=0;l<120;l+=3)for(let c=o-l;c<=o+l;c+=3)for(let h=a-l;h<=a+l;h+=3){if(h<0||c<0||h>=n.NX||c>=n.NZ)continue;let u=c*n.NX+h;if(n.S[u*5+2]<-.3){let f=Math.hypot(h-a,c-o);f<r&&(r=f,s=n.surf[u])}if(s!=null&&l>r+6)break}return this._wl={x:t,z:e,y:s},s}bestYaw(t,e,n){let s=this.goal.yaw,r=1e9;for(let a=0;a<24;a++){let o=this.goal.yaw+a/24*Math.PI*2,l=t+Math.sin(o)*n,c=e+Math.cos(o)*n,h=Math.min(a,24-a)*.15,u=(f,p,g,v)=>{let m=((f-l)*(t-l)+(p-c)*(e-c))/(n*n);if(m<-.1||m>.92)return;let d=Math.abs((f-l)*(e-c)-(p-c)*(t-l))/n;d<g&&(h+=v*(1-d/g))};for(let[f,p]of this.plants.all())u(f.pos[p*3],f.pos[p*3+2],.5+.8*f.scale[p]*this.species[f.sp].height*.5,3);for(let f of this.rocks)for(let p=0;p<f.n;p++)u(f.pos[p*3],f.pos[p*3+2],f.scale[p]*1.2,2);for(let f=.2;f<.9;f+=.2){let p=l+(t-l)*f,g=c+(e-c)*f;this.groundY(p,g)>this.groundY(t,e)+.6+n*.4*(1-f)&&(h+=4)}h<r&&(r=h,s=o)}return s}fadeNearRocks(){let t=this.camera.position;for(let e of this.rocks){let n=!1;for(let s=0;s<e.n;s++){let r=Math.hypot(e.pos[s*3]-t.x,e.pos[s*3+1]-t.y,e.pos[s*3+2]-t.z),a=e.scale[s],o=r>a*2.5+1.2?1:kl(a*1.2+.3,a*2.5+1.2,r);Math.abs(e.fade[s]-o)>.02&&(e.fade[s]=o,n=!0)}n&&(e.geo.attributes.iFade.needsUpdate=!0)}}updateOcclusion(){let t=this.camera.position,e=this.cam,n=t.x,s=t.z,r=e.tx,a=e.tz,o=Math.hypot(r-n,a-s)||1,l=new Set;if(this.occlude&&this.garden)for(let h of this.garden.values())h.growing&&h.h&&l.add(h.h);let c=(h,u)=>{for(let f of l)if(f.g===h&&f.i===u)return!0;return!1};for(let h of this.plants.groups.values()){let u=!1;for(let f=0;f<h.n;f++){let p=1;if(this.occlude&&!c(h,f)){let g=h.pos[f*3],v=h.pos[f*3+2],m=((g-n)*(r-n)+(v-s)*(a-s))/(o*o);if(m>0&&m<.97){let d=Math.abs((g-n)*(a-s)-(v-s)*(r-n))/o;p=kl(.5,1.4*h.scale[f]+.4,d)}}Math.abs(h.fade[f]-p)>.01&&(h.fade[f]=p,u=!0)}u&&(h.geo.attributes.iFade.needsUpdate=!0)}}};async function Zh(i){let t,e={environ_get:()=>0,environ_sizes_get:(l,c)=>{let h=new DataView(t.buffer);return h.setUint32(l,0,!0),h.setUint32(c,0,!0),0},fd_close:()=>0,fd_fdstat_get:()=>0,fd_seek:()=>0,fd_write:(l,c,h,u)=>{let f=new DataView(t.buffer),p="",g=0;for(let v=0;v<h;v++){let m=f.getUint32(c+v*8,!0),d=f.getUint32(c+v*8+4,!0);p+=new TextDecoder().decode(new Uint8Array(t.buffer,m,d)),g+=d}return f.setUint32(u,g,!0),p.trim()&&console.log("[core]",p.trimEnd()),0},proc_exit:l=>{throw new Error("core exit "+l)}},n=typeof i=="string"?await(await fetch(i)).arrayBuffer():i,{instance:s}=await WebAssembly.instantiate(n,{wasi_snapshot_preview1:e}),r=s.exports;t=r.memory,r._initialize();let a=l=>{let c=new Uint8Array(t.buffer,l),h=0;for(;c[h];)h++;return new TextDecoder().decode(c.subarray(0,h))},o=r.ffw_malloc(64);return{X:r,reset:()=>r.ffw_reset(),fits:(l,c,h)=>!!r.ffw_fits(l,c,h),add:(l,c,h,u)=>r.ffw_add(l,c,h,u),bake:()=>r.ffw_bake(),tiles(){let l=[];for(let c=0;c<r.ffw_ntiles();c++){r.ffw_tile(c,o);let h=new Int32Array(t.buffer,o,8);l.push({i:c,gx:h[0],gz:h[1],templ:h[2],level:h[3],biome:h[4],seed:h[5],lmx:h[6]/16,lmz:h[7]/16,name:a(r.ffw_templ_name(h[2]))})}return l},templName:l=>a(r.ffw_templ_name(l)),tileAt:(l,c)=>r.ffw_tile_at(l,c),sample(l,c,h,u,f){let p=r.ffw_malloc(h*u*20);r.ffw_sample(l,c,h,u,f,p);let g=new Float32Array(t.buffer,p,h*u*5).slice();return r.ffw_free(p),g},slots(l,c){let h=r.ffw_slots(l,c,o),u=new Float32Array(t.buffer,o,27),f=[];for(let p=0;p<h;p++)f.push({x:u[p*3],z:u[p*3+1],s:u[p*3+2]});return f},species(){let l=r.ffw_malloc(80),c=[];for(let h=0;h<r.ffw_nspecies();h++){r.ffw_species(h,l);let u=new Float32Array(t.buffer,l,17);c.push({sp:h,name:a(r.ffw_species_name(h)),cn:a(r.ffw_species_cn(h)),height:u[0],biomes:u[1],shrub:!!u[2],colour:!!u[3],rarity:u[4],wk:u[5],brush:u[6],floor:u[7],grain:u[8],ramp:[0,1,2,3].map(f=>[u[9+f*2]>>>0,u[10+f*2]>>>0])})}return r.ffw_free(l),c},plant(l,c){let u=r.ffw_malloc(28e3),f=r.ffw_plant(l,c|0,u,700),p=new Float32Array(t.buffer,u,f*10).slice();return r.ffw_free(u),p},flowers(){let l=r.ffw_malloc(48),c=[];for(let h=0;h<r.ffw_nflowers();h++){r.ffw_flower(h,l);let u=new Float32Array(t.buffer,l,9);c.push({f:h,name:a(r.ffw_flower_name(h)),cn:a(r.ffw_flower_cn(h)),biome:u[0],head:u[1],petal:u[2]>>>0,petal2:u[3]>>>0,centre:u[4]>>>0,height:u[5],size:u[6],vivid:!!u[7],rarity:u[8]})}return r.ffw_free(l),c},maxTiles:()=>r.ffw_max_tiles(),gardenRoom:(l,c,h,u)=>!!r.ffw_garden_room(l,c,h,u),roomCount(l,c){r.ffw_room_count(l,c,o);let h=new Int32Array(t.buffer,o,2);return{slots:h[0],spots:h[1]}},gardenStart:(l,c,h,u,f,p,g)=>!!r.ffw_garden_start(l,c,h,u,f,p|0,g),gardenUpdate:l=>r.ffw_garden_update(l),gardenSetMain:l=>!!r.ffw_garden_set_main(l),gardenFinish:l=>r.ffw_garden_finish(l|0),gardenAbandon:()=>r.ffw_garden_abandon(),gardenView(){r.ffw_garden_view(o);let l=new Float32Array(t.buffer,o,4);return{x:l[0],z:l[1],h:l[2],flower:l[3]>.5}},plants(){let c=r.ffw_malloc(208e4),h=r.ffw_plants(c,4e4),u=new Float32Array(t.buffer,c,h*13),f=[];for(let p=0;p<h;p++){let g=p*13;f.push({x:u[g],z:u[g+1],seed:u[g+2],sp:u[g+3],minutes:u[g+4],tile:u[g+5],area:u[g+6],pos:u[g+7],flags:u[g+8],grow:u[g+9],planted:u[g+10],size:u[g+11],id:u[g+12]})}return r.ffw_free(c),f},plantAdd:l=>r.ffw_plant_add(l.tile,l.area,l.pos,l.flags,l.sp,l.minutes,l.seed,l.planted|0),plantsClear:()=>r.ffw_plants_clear(),patchSize(l,c,h){r.ffw_patch_size(l,c,h,o);let u=new Float32Array(t.buffer,o,2);return{r:u[0],n:u[1]}},flowerMix:(l,c)=>r.ffw_flower_mix(l,c),areaCap:(l,c)=>r.ffw_area_cap(l,c)}}var Gs=35*Math.PI/180,oa=Math.PI/180;function Wv(i){let t=29.530588853,e=Date.UTC(2e3,0,6,18,14)/864e5;return((i.getTime()/864e5-e)%t+t)%t/t}function Jh(i){return Math.floor((i-new Date(i.getFullYear(),0,0))/864e5)}function Kh(i,t){let e=-Math.cos(t)*Math.sin(i),n=Math.sin(t)*Math.cos(Gs)-Math.cos(t)*Math.cos(i)*Math.sin(Gs),s=Math.sin(t)*Math.sin(Gs)+Math.cos(t)*Math.cos(i)*Math.cos(Gs);return[e,s,-n]}var Vl=(i,t,e)=>i+(t-i)*e,aa=(i,t,e)=>[Vl(i[0],t[0],e),Vl(i[1],t[1],e),Vl(i[2],t[2],e)],Gl=(i,t,e)=>{let n=Math.max(0,Math.min(1,(e-i)/(t-i)));return n*n*(3-2*n)},ci=[{e:-14,top:[.02,.035,.09],hor:[.07,.1,.19],amb:[.19,.23,.38],sun:[0,0,0]},{e:-6,top:[.08,.11,.28],hor:[.3,.28,.45],amb:[.27,.27,.42],sun:[0,0,0]},{e:-1.5,top:[.17,.24,.5],hor:[.93,.52,.36],amb:[.32,.29,.42],sun:[.4,.17,.08]},{e:4,top:[.27,.42,.76],hor:[.98,.76,.54],amb:[.44,.43,.52],sun:[.74,.5,.3]},{e:14,top:[.27,.5,.86],hor:[.82,.86,.9],amb:[.5,.55,.65],sun:[.72,.67,.58]},{e:40,top:[.25,.51,.9],hor:[.78,.87,.96],amb:[.5,.56,.66],sun:[.72,.68,.61]}];function Xv(i){if(i<=ci[0].e)return ci[0];for(let t=1;t<ci.length;t++)if(i<=ci[t].e){let e=ci[t-1],n=ci[t],s=Gl(e.e,n.e,i);return{top:aa(e.top,n.top,s),hor:aa(e.hor,n.hor,s),amb:aa(e.amb,n.amb,s),sun:aa(e.sun,n.sun,s)}}return ci[ci.length-1]}function jh(i,t=new Date){let e=Jh(t),n=23.44*oa*Math.sin(2*Math.PI*(e-81)/365),s=(i-12)/24*2*Math.PI,r=Kh(s,n),a=Math.asin(r[1])/oa,o=Wv(t),l=(1-Math.cos(2*Math.PI*o))/2,c=Kh(s-o*2*Math.PI,-n*.8),h=Math.asin(c[1])/oa,u=Xv(a),f=Gl(-2,-10,a),p=r,g=u.sun.slice();if(a<-3){p=c;let m=f*Gl(-2,10,h)*(.45+.55*l);g=[.26*m,.33*m,.52*m]}if(p[1]<.12){let m=Math.hypot(p[0],p[2])||1,d=.12,y=Math.sqrt(1-d*d)/m;p=[p[0]*y,d,p[2]*y]}let v=u.amb.map((m,d)=>m*(1+f*.35*l*[.6,.8,1][d]));return{sun:r,sunE:a,moon:c,moonE:h,phase:o,illum:l,night:f,key:p,keyCol:g,amb:v,top:u.top,hor:u.hor}}function qv(i=new Date){let t=Jh(i),e=23.44*oa*Math.sin(2*Math.PI*(t-81)/365),n=Math.acos(Math.max(-1,Math.min(1,-Math.tan(Gs)*Math.tan(e))))/Math.PI*12;return{rise:12-n,set:12+n}}function Qh(i,t=new Date){let e=qv(t);return{dawn:e.rise+.45,day:13,dusk:e.set-.3,night:23.5}[i]}var et=i=>document.getElementById(i),ze=et("stage"),hi=et("gl"),Tt={get(i,t){try{let e=localStorage.getItem("ff."+i);return e==null?t:JSON.parse(e)}catch{return t}},set(i,t){try{localStorage.setItem("ff."+i,JSON.stringify(t))}catch{}}},q={page:"forest",orient:{forest:Tt.get("orient.forest","landscape"),focus:Tt.get("orient.focus","portrait")},side:Tt.get("side","auto"),lastSide:Tt.get("lastSide","left"),px:Tt.get("pxv",0)>=2?Tt.get("px",1):1,sleep:Tt.get("sleep","black"),showFps:Tt.get("fps",!1),focusMin:Tt.get("focusMin",25),totalMs:Tt.get("totalMs",0),light:Tt.get("light","pixel"),clock:Tt.get("clock","live")},lu=matchMedia("(pointer: coarse)").matches||"ontouchstart"in window,Yv=/Android/i.test(navigator.userAgent),ql=2;if(Tt.get("v",0)<ql){for(let i of["world","planted","plants","totalMs","focus"])try{localStorage.removeItem("ff."+i)}catch{}Tt.set("v",ql)}q.totalMs=Tt.get("totalMs",0);q.sessions=Tt.get("sessions",[]);q.showcase=!1;var j,kt;function cu(i){document.body.innerHTML='<p style="color:#fff;padding:40px;font:16px sans-serif">'+i+"</p>"}try{kt=await Zh("ffcore.wasm?v=1796434801")}catch(i){throw cu("Could not load the world generator: "+i.message),i}var $v=[[7,7,2,4660+7*7+7*131]];function Zv(){let i=[[7,7,2],[8,7,3],[7,8,1],[6,7,0],[7,6,6],[8,8,7],[6,8,4],[8,6,5],[6,6,0]],t=[];kt.reset();for(let[e,n,s]of i)for(let r=0;r<8;r++){let a=(s+r)%8;if(!(t.some(o=>o[2]===a)&&r<7&&t.length<8)&&kt.fits(e,n,a)){let o=4660+e*7+n*131;kt.add(e,n,a,o),t.push([e,n,a,o]);break}}return t}function ha(i){kt.reset();for(let[t,e,n,s]of i)kt.fits(t,e,n)&&kt.add(t,e,n,s);kt.bake()}q.world=Tt.get("world",null);q.world||(q.world=$v,Tt.set("world",q.world));q.plants=Tt.get("plants",[]);var Kv=(i,t)=>kt.tiles().findIndex(e=>e.gx===i&&e.gz===t);function jl(){kt.plantsClear();let i=new Map(kt.tiles().map(t=>[t.gx+","+t.gz,t.i]));for(let t of q.plants){let e=i.get(t.g[0]+","+t.g[1]);e!=null&&kt.plantAdd({tile:e,area:t.a,pos:t.p,flags:t.f,sp:t.sp,minutes:t.m,seed:t.s,planted:Math.floor((t.t||0)/1e3)})}}function Jv(){let i=kt.tiles(),t=new Map(q.plants.map(e=>[e.g+":"+e.a+":"+e.p+":"+(e.f&2),e.t]));q.plants=kt.plants().filter(e=>e.grow>=255).map(e=>{let n=i[e.tile],s={g:[n.gx,n.gz],a:e.area,p:e.pos,f:e.flags&127,sp:e.sp,m:e.minutes,s:e.seed};return s.t=t.get(s.g+":"+s.a+":"+s.p+":"+(s.f&2))||Date.now(),s}),Tt.set("plants",q.plants)}ha(q.world);try{j=new sa(hi,kt),j.setStyle(Tt.get("style",6))}catch(i){throw cu("WebGL is not available: "+i.message),i}j.setWorld();jl();j.syncGarden(kt.plants());j.setLightStyle(q.light==="soft");function jv(){let i=new Date;return q.clock==="live"?i.getHours()+i.getMinutes()/60+i.getSeconds()/3600:Qh(q.clock)}function Ql(){let i=jv();j.hours=i,j.setSky(jh(i))}Ql();function hu(i){if(q.showcase=i,i){let t=Zv();ha(t)}else ha(q.world);j.resetPlants(),Ys.clear(),j.setWorld(),i?(kt.plantsClear(),j.plantDemo()):(jl(),j.syncGarden(kt.plants())),xa()}function ua(){let i=new Map,t=new Map;for(let e of q.plants){let n=e.f&1?t:i;n.set(e.sp,(n.get(e.sp)||0)+1)}return{t:i,f:t}}function ms(){return q.showcase?200:q.plants.reduce((i,t)=>i+(t.f&1?.5:1),0)}function xa(){if(j.life.setHabitat(ms()),q.showcase){et("tileStats").textContent=`Showcase \xB7 ${j.treeCount()} plants (not your forest)`;return}let i=0,t=0,e=0;for(let s of q.plants)s.f&1?e++:j.species[s.sp].shrub?t++:i++;let n=(s,r)=>`${s} ${r}${s===1?"":"s"}`;et("tileStats").textContent=[n(i,"tree"),t&&n(t,"shrub"),e&&n(e,"flower patch").replace("patchs","patches"),`${(q.totalMs/36e5).toFixed(1)} h focused`].filter(Boolean).join(" \xB7 ")}xa();var Oe={w:0,h:0,angle:0},gs=0,tu=0,fa=!1,uu=/iPhone|iPad|iPod/.test(navigator.userAgent)||navigator.platform==="MacIntel"&&navigator.maxTouchPoints>1,tc=navigator.standalone===!0||matchMedia("(display-mode: standalone)").matches;function ya(){let i=innerWidth,t=innerHeight;if(uu&&tc&&screen.width&&screen.height){let e=Math.min(screen.width,screen.height),n=Math.max(screen.width,screen.height);i<=t?(i=e,t=n):(i=n,t=e)}return[i,t]}function fu(){let i=getComputedStyle(et("probe")),t={t:parseFloat(i.paddingTop)||0,r:parseFloat(i.paddingRight)||0,b:parseFloat(i.paddingBottom)||0,l:parseFloat(i.paddingLeft)||0},[e,n]=ya();return uu&&tc&&Math.max(e,n)>=812&&t.t+t.b+t.l+t.r===0&&(n>=e?(t.t=62,t.b=34):(t.l=62,t.r=62,t.b=21)),t}function du(){return!fa||Math.abs(gs)<4?null:(Yv?-gs:gs)>0?"left":"right"}function Qv(){return q.side!=="auto"?q.side:du()||q.lastSide}function tx(i,t){let[e,n]=ya();if(!lu){let o=2.174129353233831,l=40,c,h;return i==="portrait"?(h=Math.min(n-l,(e-l)*o),c=h/o):(c=Math.min(e-l,(n-l)*o),h=c/o),{w:Math.round(c),h:Math.round(h),angle:0,desk:!0}}let s=n>=e;return s===(i==="portrait")?{w:e,h:n,angle:0}:{w:n,h:e,angle:s&&t==="left"?90:-90}}function ex(i,t){let[e,n]=ya(),s=Oe;ze.classList.toggle("desk",!!i.desk),ze.style.width=i.w+"px",ze.style.height=i.h+"px",ze.style.left=(e-i.w)/2+"px",ze.style.top=(n-i.h)/2+"px",ze.classList.toggle("port",i.h>=i.w),ze.classList.toggle("land",i.w>i.h);let r=i.desk?{t:14,r:0,b:6,l:0}:fu(),a=r;i.angle===90?a={t:r.r,r:r.b,b:r.l,l:r.t}:i.angle===-90&&(a={t:r.l,r:r.t,b:r.r,l:r.b});for(let c of["t","r","b","l"])ze.style.setProperty("--sa-"+c,a[c]+"px");let o=`rotate(${i.angle}deg)`;if(t&&s.w&&(s.angle!==i.angle||s.w!==i.w)){let c=s.angle,h=Math.abs(c)===90,u=h?i.h:i.w,f=h?i.w:i.h,p=Math.min(e/u,n/f,1);ze.classList.remove("anim"),ze.style.transform=`rotate(${c}deg) scale(${p})`,ze.getBoundingClientRect(),ze.classList.add("anim"),ze.style.transform=o}else ze.classList.remove("anim"),ze.style.transform=o;let l=et("dark");l.style.width=e+"px",l.style.height=n+"px",Oe=i,j.resize(i.w,i.h,q.px),j.minDist=q.page==="focus"?1.5:2}function un(i){let t=q.orient[q.page],e=t==="landscape"?Qv():q.lastSide;t==="landscape"&&(q.lastSide=e,Tt.set("lastSide",e)),ex(tx(t,e),i)}addEventListener("resize",()=>un(!1));addEventListener("orientationchange",()=>setTimeout(()=>un(!1),300));window.visualViewport?.addEventListener("resize",()=>un(!1));for(let i of[250,800,2e3])setTimeout(()=>un(!1),i);document.querySelectorAll("[data-rot]").forEach(i=>{i.innerHTML='<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="7" y="3" width="10" height="18" rx="2"/><path d="M3 9a9 9 0 0 1 4-5M21 15a9 9 0 0 1-4 5"/><path d="M3 4v5h5M21 20v-5h-5" /></svg>',i.addEventListener("click",()=>{let t=i.dataset.rot;q.orient[t]=q.orient[t]==="portrait"?"landscape":"portrait",Tt.set("orient."+t,q.orient[t]),un(!0)})});var ps=0;function nx(i){if(q.side!=="auto"||q.orient[q.page]!=="landscape"||Oe.angle===0){ps=0;return}let t=du(),e=Oe.angle===90?"left":"right";t&&t!==e?ps?i-ps>600&&(ps=0,un(!0)):ps=i:ps=0}async function pu(){try{return typeof DeviceMotionEvent<"u"&&typeof DeviceMotionEvent.requestPermission=="function"&&await DeviceMotionEvent.requestPermission()!=="granted"?!1:(addEventListener("devicemotion",i=>{let t=i.accelerationIncludingGravity;!t||t.x==null||(gs=gs*.7+t.x*.3,tu=tu*.7+t.y*.3,fa=!0)}),!0)}catch{return!1}}var eu=!1;addEventListener("pointerup",()=>{!eu&&lu&&(eu=!0,pu().then(tn))},{once:!1});var Be=new Map,_e=null;function Xs(i,t){let e=Oe.angle*Math.PI/180,n=Math.cos(e),s=Math.sin(e);return[i*n+t*s,-i*s+t*n]}function ec(){let i=0,t=0;for(let e of Be.values())i+=e.x,t+=e.y;return[i/Be.size,t/Be.size]}function mu(){let i=[...Be.values()];return Math.hypot(i[0].x-i[1].x,i[0].y-i[1].y)}hi.addEventListener("pointerdown",i=>{hi.setPointerCapture(i.pointerId),Be.set(i.pointerId,{x:i.clientX,y:i.clientY}),Be.size===1&&(_e={start:performance.now(),moved:0,sx:i.clientX,sy:i.clientY}),Be.size===2&&(_e.moved=99,_e.c=ec(),_e.span=mu())});hi.addEventListener("pointermove",i=>{let t=Be.get(i.pointerId);if(!t)return;let e=i.clientX-t.x,n=i.clientY-t.y;if(t.x=i.clientX,t.y=i.clientY,!!_e){if(_e.moved=Math.max(_e.moved,Math.hypot(i.clientX-_e.sx,i.clientY-_e.sy)),Be.size===1)if(i.pointerType==="mouse"&&(i.buttons&2||i.shiftKey)){let[s,r]=Xs(e,n);j.turn(s,r)}else if(q.page==="forest"){let[s,r]=Xs(e,n);j.pan(s,r,Oe.h),Yl()}else{let[s,r]=Xs(e,n);j.turn(s,r*.5)}else if(Be.size===2){let s=ec(),r=mu(),[a,o]=Xs(s[0]-_e.c[0],s[1]-_e.c[1]);j.turn(a,o),r>10&&_e.span>10&&j.zoom(_e.span/r),_e.c=s,_e.span=r,Yl()}}});function gu(i){Be.has(i.pointerId)&&(Be.delete(i.pointerId),Be.size===1&&_e&&(_e.c=ec()),Be.size===0&&_e&&(_e.moved<8&&performance.now()-_e.start<350&&sx(),_e=null))}hi.addEventListener("pointerup",gu);hi.addEventListener("pointercancel",gu);hi.addEventListener("contextmenu",i=>i.preventDefault());hi.addEventListener("wheel",i=>{i.preventDefault(),j.zoom(Math.exp(i.deltaY*.0012))},{passive:!1});document.addEventListener("gesturestart",i=>i.preventDefault());document.addEventListener("dblclick",i=>i.preventDefault());var ix=setTimeout(Yl,8e3);function Yl(){let i=et("hint");i&&(i.style.opacity=0),clearTimeout(ix)}var $l=!1;et("bView").onclick=()=>{$l=!0,et("forest").classList.add("hide-ui"),xn("Tap anywhere to show buttons",1600)};function sx(){$l&&($l=!1,et("forest").classList.remove("hide-ui"))}document.querySelectorAll("[data-soon]").forEach(i=>i.onclick=()=>xn(i.dataset.soon+" comes in a later version"));var nu;function xn(i,t=1400){let e=et("toast");e.textContent=i,e.classList.add("on"),clearTimeout(nu),nu=setTimeout(()=>e.classList.remove("on"),t)}function ys(i){Bn(),et(i).classList.add("on"),et("scrim").classList.add("on")}function Bn(){document.querySelectorAll(".sheet.on").forEach(i=>i.classList.remove("on")),et("scrim").classList.remove("on")}et("scrim").onclick=()=>{et("sDone").classList.contains("on")||Bn()};function vn(i,t,e,n){i.innerHTML="";for(let[s,r]of t){let a=document.createElement("button");a.className="hit"+(s===e?" sel":""),a.textContent=r,a.onclick=()=>{n(s)},i.appendChild(a)}}function tn(){vn(et("segSide"),[["auto","Auto"],["left","Left"],["right","Right"]],q.side,h=>{q.side=h,Tt.set("side",h),h!=="auto"&&(q.lastSide=h),un(!0),tn()}),vn(et("segPx"),[[1,"1"],[2,"2"],[3,"3"],[4,"4"]],q.px,h=>{q.px=h,Tt.set("px",h),Tt.set("pxv",2),j.resize(Oe.w,Oe.h,q.px),tn()}),vn(et("segSleep"),[["black","Black"],["dim","Dim"]],q.sleep,h=>{q.sleep=h,Tt.set("sleep",h),tn()}),vn(et("segLight"),[["pixel","Pixel"],["soft","Soft"]],q.light,h=>{q.light=h,Tt.set("light",h),j.setLightStyle(h==="soft"),tn()}),vn(et("segClock"),[["live","Live"],["dawn","Dawn"],["day","Day"],["dusk","Dusk"],["night","Night"]],q.clock,h=>{q.clock=h,Tt.set("clock",h),Ql(),tn()}),vn(et("segWorld"),[[!1,"Mine"],[!0,"Showcase"]],q.showcase,h=>{xt||(hu(h),tn())});let i=ms(),t=Hs(i),e=Math.floor(i*2)/2;et("lifeNote").textContent=q.showcase?"The showcase has every kind of animal.":i<3?`Birds start to visit once 3 trees grow here (you have ${e}).`:Ol?t<ta.length?`${t?t+" deer live here":"Birds visit"}; the ${t?"next deer comes":"first deer comes"} at ${ta[t]} trees (you have ${e}; a flower patch counts half).`:`${t} deer live in your forest.`:"Birds visit your forest.";let n=Sa,s=Tt.get("lastBackup",0);et("restoreAsk").style.display=n?"":"none",n&&(et("restoreText").textContent=`Replace your forest with this copy from ${String(n.saved||"").slice(0,10)}: ${n.plants.length} plants on ${n.world.length} tiles, ${((n.totalMs||0)/36e5).toFixed(1)} h focused?`),et("backupNote").textContent=s?`Last copy saved ${new Date(s).toLocaleDateString()}.`:"Your forest lives on this phone. Save a copy now and then (Files or iCloud Drive).",vn(et("segFps"),[[!1,"Hide"],[!0,"Show"]],q.showFps,h=>{q.showFps=h,j.measure=h,Tt.set("fps",h),et("fps").style.display=h?"block":"none",tn()}),et("bTilt").textContent=fa?"On":"Enable";let[r,a]=j.size||[0,0],o=fu(),[l,c]=ya();et("menuInfo").textContent=`Test build \xB7 scene ${r}\xD7${a} px \xB7 pixel ${q.px} pt \xB7 ${tc?"home screen":"browser"} \xB7 view ${l}\xD7${c} (inner ${innerWidth}\xD7${innerHeight}, screen ${screen.width}\xD7${screen.height}) \xB7 safe ${o.t}/${o.r}/${o.b}/${o.l}`+(fa?` \xB7 tilt x ${gs.toFixed(1)}`:"")}et("bTilt").onclick=()=>pu().then(tn);et("bMenu").onclick=()=>{tn(),ys("sMenu")};et("bMenuClose").onclick=Bn;et("fps").style.display=q.showFps?"block":"none";j.measure=q.showFps;var rx=[1,5,10,15,20,25,30,40,50,60,90,120],$s=[["Tropical","Temperate","Boreal"],["Tropical","Temperate","Alpine"]],iu=["Common","Uncommon","Rare"];q.grow=Tt.get("grow","tree");q.clim=null;q.choice=Tt.get("choice",{});var Zl=()=>q.grow==="flower"?1:0,vu=(i,t)=>i?j.flowers.kinds[t].name:j.species[t].name;function xu(){let i=j.areaAt(j.goal.tx,j.goal.tz);return i?i.t.biome:1}var _a=()=>q.clim??xu();function yu(){let i=ua(),t=_a();if(q.grow==="flower")return j.flowers.kinds.filter(n=>n.biome===t&&i.f.has(n.f)).map(n=>n.f);let e=q.focusMin<20;return j.species.filter(n=>n.shrub===e&&n.biomes>>t&1&&i.t.has(n.sp)).map(n=>n.sp)}var da=()=>`${q.grow}:${_a()}:${q.grow==="tree"&&q.focusMin<20?"s":"t"}`;function _u(){let i=q.choice[da()];return i!=null&&i>=0&&yu().includes(i)?i:-1}function ax(i,t){let e=j.areaAt(j.goal.tx,j.goal.tz);if(e&&kt.gardenRoom(e.tile,e.area,i,t))return{...e,here:!0};let n=[];for(let s of j.land.tiles)for(let r=0;r<100;r++){let a=s.gx*32+(r%10+.5)*3.2,o=s.gz*32+(Math.floor(r/10)+.5)*3.2;n.push([Math.hypot(a-j.goal.tx,o-j.goal.tz),s,r])}n.sort((s,r)=>s[0]-r[0]);for(let[,s,r]of n)if(kt.gardenRoom(s.i,r,i,t))return{tile:s.i,area:r,t:s,here:!1};return null}function ox(i=q.focusMin,t=q.grow==="flower"){if(t){let n=Math.max(1,Math.ceil(i/30));return n>1?`${n} flower patches, one after another`:i<30?"A small flower patch":"A flower patch"}if(i<20)return"A shrub (20 min or more grows a tree)";let e=Math.floor(i/20)-1;return"A tree"+(e>0?` and ${e} shrub${e>1?"s":""} beside it`:"")+(i>=60?", grown big":"")}function su(i,t,e,n,s,r){let a=document.createElement("button");if(a.className="kind hit"+(t===s?" sel":""),n){let l=new Image;l.src=n,a.appendChild(l)}else{let l=document.createElement("i");l.textContent="?",a.appendChild(l)}let o=document.createElement("span");o.textContent=e,a.appendChild(o),a.onclick=()=>r(t),i.appendChild(a)}function Ii(){let i=et("durs");i.innerHTML="";for(let a of rx){let o=document.createElement("button");o.className="hit"+(a===q.focusMin?" sel":""),o.textContent=a,o.onclick=()=>{q.focusMin=a,Tt.set("focusMin",a),Ii()},i.appendChild(o)}vn(et("segGrow"),[["tree","Trees"],["flower","Flowers"]],q.grow,a=>{q.grow=a,Tt.set("grow",a),Ii()}),vn(et("segClim"),$s[Zl()].map((a,o)=>[o,a]),_a(),a=>{q.clim=a,Ii()});let t=q.grow==="flower",e=yu(),n=_u(),s=et("kinds");s.innerHTML="",su(s,-1,"Random",null,n,a=>{q.choice[da()]=a,Tt.set("choice",q.choice),Ii()});for(let a of e)su(s,a,vu(t,a),j.thumb(t?"flower":"tree",a),n,o=>{q.choice[da()]=o,Tt.set("choice",q.choice),Ii()});et("kindNote").textContent=e.length?n<0?"Random can find new kinds; longer focus makes rare ones likelier.":"":"Random finds new kinds. Kinds you have found can be picked here.";let r=ax(Zl(),q.focusMin);q.spot=r,et("whatText").textContent=ox(),et("whereText").textContent=r?r.here?`Here, in ${r.t.name}`:`The nearest free ground, in ${r.t.name}`:"No room left for this: add land on the Map",et("bStart").disabled=!r}et("bFocus").onclick=()=>{if(q.showcase){xn("This is the showcase: switch to Mine in the Menu to plant",2400);return}q.clim=null,Ii(),ys("sFocus")};var xt=null;function vs(i=performance.now()){return xt?xt.acc+(xt.runFrom!=null?i-xt.runFrom:0):0}var Kl=null;async function Mu(){try{Kl=await navigator.wakeLock?.request("screen")}catch{}}et("bStart").onclick=()=>{let i=q.spot;i&&(Bn(),wu({g:[i.t.gx,i.t.gz],a:i.area,kind:Zl(),bio:_a(),min:q.focusMin,seed:Math.random()*2147483647|0,main:_u(),acc:0}))};function Ma(){xt&&!xt.done&&Tt.set("focus",{...xt.P,acc:vs()})}function wu(i){let t=Kv(i.g[0],i.g[1]);if(t<0)return Tt.set("focus",null),!1;if(i.yaw==null){let e=j.areaCentre(t,i.a);i.yaw=j.bestYaw(e.x,e.z,i.kind?2.5:4)}return kt.gardenStart(t,i.a,i.kind,i.bio,i.min,i.seed,i.yaw+Math.PI)?(i.main>=0&&kt.gardenSetMain(i.main),xt={P:i,total:i.min*6e4,acc:i.acc||0,runFrom:performance.now(),done:!1,saved:{...j.goal},lastSync:-1},kt.gardenUpdate(xt.acc/6e4),j.syncGarden(kt.plants()),Ma(),q.page="focus",et("forest").classList.remove("on"),et("focus").classList.add("on"),et("fOf").textContent=`of ${i.min} min`,et("fNote").textContent=bu(),Su(!0),j.occlude=!0,xt.lamp=j.night>.35,j.showLamp(xt.lamp,xt.view),un(!0),Mu(),wa(),!0):(Tt.set("focus",null),xn("No room there any more"),!1)}function ru(){return kt.plants().find(i=>i.flags&128&&!(i.flags&4))}function bu(){let i=xt.P.kind===1,t=i&&Eu()||ru(),e=t?vu(i,t.sp):i?"Flowers":"A tree";return i?`${e} coming up here`:`${e} growing here`}function Su(i){let t=kt.gardenView();xt.view=t;let e=j.goal,n=Eu(t);if(t.flower){let s=n?kt.patchSize(n.sp,n.minutes,n.seed).r:.8,r=n?j.flowers.kinds[n.sp].height:.4;Object.assign(e,{tx:t.x,tz:t.z,dist:2.4+2.2*s+2*r,pitch:.72,lift:.3*r})}else{let s=2.6+1.8*t.h;Object.assign(e,{tx:t.x,tz:t.z,dist:s,pitch:.5,lift:.4*t.h})}i&&(e.yaw=xt.P.yaw),j.clearing(t.x,t.z,t.flower?0:.25+.06*t.h)}function Eu(i=kt.gardenView()){return kt.plants().find(t=>t.flags&128&&Math.abs(t.x-i.x)<.02&&Math.abs(t.z-i.z)<.02)}var Zs=null;function wa(){clearTimeout(Zs),!(!xt||xt.runFrom==null)&&(Zs=setTimeout(()=>{xt&&!xt.done&&vs()>=xt.total?Tu():wa()},Math.max(50,xt.total-vs()+30)))}document.addEventListener("visibilitychange",()=>{if(!xt||xt.done)return;let i=performance.now();document.hidden?(xt.runFrom!=null&&(xt.acc+=i-xt.runFrom,xt.runFrom=null),clearTimeout(Zs),Ma()):(xt.runFrom=i,Mu(),wa())});addEventListener("pagehide",Ma);function lx(i){let t=vs(i),e=Math.min(1,t/xt.total),n=Math.floor(Math.min(t,xt.total)/1e3);if(et("fElapsed").textContent=`${String(Math.floor(n/60)).padStart(2,"0")}:${String(n%60).padStart(2,"0")}`,et("fPct").textContent=Math.floor(e*100)+"%",et("fBar").style.width=(e*100).toFixed(1)+"%",i-xt.lastSync>200){xt.lastSync=i;let s=xt.view&&xt.view.x+","+xt.view.z;kt.gardenUpdate(t/6e4),j.syncGarden(kt.plants());let r=kt.gardenView();r.x+","+r.z!==s&&(Su(!1),et("fNote").textContent=bu(),xt.lamp&&j.showLamp(!0,xt.view)),i-(xt.lastSave||0)>5e3&&(xt.lastSave=i,Ma())}!xt.done&&t>=xt.total&&Tu()}function Tu(){if(!xt||xt.done)return;xt.done=!0,clearTimeout(Zs),xt.runFrom!=null&&(xt.acc+=performance.now()-xt.runFrom,xt.runFrom=null),Bu();let i=ua(),t=Hs(ms()),e=ms()>=3;kt.gardenUpdate(xt.P.min+1);let n=kt.plants().filter(h=>h.flags&128),s=n.find(h=>!(h.flags&4));kt.gardenFinish(Math.floor(Date.now()/1e3)),j.syncGarden(kt.plants()),Jv(),Tt.set("focus",null),q.totalMs+=xt.total,Tt.set("totalMs",q.totalMs),q.sessions.push({t:Date.now(),m:xt.P.min,k:xt.P.kind,sp:s?s.sp:-1}),Tt.set("sessions",q.sessions.slice(-2e3)),j.occlude=!1,j.clearing(0,0,0);let r=ua(),a=[];for(let[h]of r.t)i.t.has(h)||a.push(j.species[h].name);for(let[h]of r.f)i.f.has(h)||a.push(j.flowers.kinds[h].name);Object.assign(j.goal,{dist:26,pitch:.85,lift:0}),Sx();let o=cx(xt.P.kind===1,n),c=Hs(ms())>t?t?" Another deer has joined the herd.":" A deer has come to live in your forest.":!e&&ms()>=3?" Birds have started to visit.":"";setTimeout(()=>{et("doneTitle").textContent=a.length?"A new kind!":"Planted",et("doneText").textContent=`${o} \xB7 ${xt.P.min} min.`+(a.length?` ${a.join(", ")} ${a.length>1?"are":"is"} new in your album.`:" It now stands in your forest.")+c,ys("sDone")},2600)}function cx(i,t){if(i){let s=[...new Set(t.map(r=>j.flowers.kinds[r.sp].name))];return t.length>1?`${t.length} flower patches (${s.join(", ")})`:`A patch of ${s[0]}`}let e=t.find(s=>!(s.flags&4)),n=t.length-1;return(e?j.species[e.sp].name:"A tree")+(n>0?` with ${n} shrub${n>1?"s":""}`:"")}et("bDone").onclick=()=>{Bn(),Au()};function Au(){xt=null,Kl?.release?.(),Kl=null,q.page="forest",j.occlude=!1,j.showLamp(!1),j.clearing(0,0,0),et("focus").classList.remove("on"),et("forest").classList.add("on"),j.goal.lift=0,j.goal.dist<30&&(j.goal.dist=40,j.goal.pitch=.6),xa(),un(!0)}var pa=null,Ru=0,Ks=et("bGive");Ks.addEventListener("pointerdown",i=>{Ks.setPointerCapture(i.pointerId),Ru=performance.now(),pa=requestAnimationFrame(Cu)});function Cu(){let i=(performance.now()-Ru)/2e3;if(et("giveFill").style.width=Math.min(100,i*100)+"%",i>=1){ba(),hx();return}pa=requestAnimationFrame(Cu)}function ba(){cancelAnimationFrame(pa),pa=null,et("giveFill").style.width="0"}Ks.addEventListener("pointerup",ba);Ks.addEventListener("pointercancel",ba);Ks.addEventListener("pointerleave",ba);function hx(){xt&&(clearTimeout(Zs),kt.gardenAbandon(),j.syncGarden(kt.plants()),Tt.set("focus",null),xn(xt.P.kind?"The flowers are gone":"The sapling is gone"),Au())}var au=["Lowland","Low hills","Upland","Highland"];q.albumTab="tree";var qs=[],ma=0,ux="data:image/gif;base64,R0lGODlhAQABAAAAACH5BAEKAAEALAAAAAABAAEAAAICTAEAOw==";function fx(i,t,e,n){qs.push([i,t,e,n]),ma||(ma=requestAnimationFrame(Pu))}function Pu(){ma=0;let i=performance.now();for(;qs.length&&performance.now()-i<12;){let[t,e,n,s]=qs.shift();t.isConnected&&(t.src=j.thumb(e,n,s))}qs.length&&(ma=requestAnimationFrame(Pu))}function dx(i){if(i==="flower")return j.flowers.kinds.map(e=>({id:e.f,fl:!0,name:e.name,cn:e.cn,clim:[e.biome],rar:e.rarity})).sort((e,n)=>e.clim[0]-n.clim[0]||e.rar-n.rar);let t=i==="shrub";return j.species.filter(e=>e.shrub===t).map(e=>({id:e.sp,fl:!1,shrub:t,name:e.name,cn:e.cn,clim:[0,1,2].filter(n=>e.biomes>>n&1),rar:e.rarity})).sort((e,n)=>e.clim[0]-n.clim[0]||e.rar-n.rar||e.id-n.id)}function Iu(){let i=ua(),t=j.species.length,e=j.flowers.kinds.length;et("albumCount").textContent=`${i.t.size+i.f.size} of ${t+e} found`,vn(et("segAlbum"),[["tree","Trees"],["shrub","Shrubs"],["flower","Flowers"]],q.albumTab,r=>{q.albumTab=r,Iu()});let n=et("albumGrid");n.innerHTML="",qs=[];let s=-1;for(let r of dx(q.albumTab)){if(r.clim[0]!==s){s=r.clim[0];let h=document.createElement("div");h.className="ghead",h.textContent=$s[r.fl?1:0][s],n.appendChild(h)}let a=(r.fl?i.f:i.t).get(r.id)||0,o=document.createElement("button");o.className="cell hit"+(a?"":" unk");let l=new Image;l.alt="",l.src=ux,o.appendChild(l),fx(l,r.fl?"flower":"tree",r.id,!a);let c=document.createElement("span");if(c.textContent=a?r.name:"?",o.appendChild(c),a){let h=document.createElement("b");h.textContent=a,o.appendChild(h)}o.onclick=()=>px(r,a),n.appendChild(o)}et("albumDetail").classList.remove("on")}function px(i,t){let e=et("albumDetail");et("kImg").src=j.thumb(i.fl?"flower":"tree",i.id,!t),et("kName").textContent=t?i.name:"Not found yet",et("kCn").textContent=t?i.cn:"";let n=i.clim.map(s=>$s[i.fl?1:0][s]).join(" \xB7 ");et("kInfo").textContent=t?`${iu[i.rar]||""} ${i.fl?"flower":i.shrub?"shrub":"tree"} \xB7 ${n}. You have grown ${t}${i.fl?t>1?" patches":" patch":""}.`:`${iu[i.rar]||""} \xB7 ${n}. Grow ${i.fl?"flowers":i.shrub?"shrubs (under 20 min)":"trees (20 min or more)"} with Random in this climate to find it${i.rar?"; longer focus makes it likelier":""}.`,et("kGrow").style.display=t&&!q.showcase?"":"none",et("kGrow").onclick=()=>{q.grow=i.fl?"flower":"tree";let s=xu();q.clim=i.clim.includes(s)?s:i.clim[0],!i.fl&&i.shrub&&q.focusMin>=20&&(q.focusMin=15),!i.fl&&!i.shrub&&q.focusMin<20&&(q.focusMin=25),Tt.set("focusMin",q.focusMin),Tt.set("grow",q.grow),q.choice[da()]=i.id,Tt.set("choice",q.choice),Ii(),ys("sFocus")},e.classList.add("on")}et("kBack").onclick=()=>et("albumDetail").classList.remove("on");et("bAlbum").onclick=()=>{Iu(),ys("sAlbum")};et("bAlbumClose").onclick=Bn;var ou=[[3,2],[2,1],[1,1],[0,1],[3,2],[0,1],[3,2],[0,1]],We=16,On=null,en=!1,Li=-1,Ys=new Map;function mx(i){let t=i.gx+","+i.gz+":"+i.templ+":"+q.plants.length;if(Ys.has(t))return Ys.get(t);let e=32,n=document.createElement("canvas");n.width=n.height=e;let s=n.getContext("2d"),r=s.createImageData(e,e),a=[[.36,.66,.24],[.4,.64,.28],[.31,.53,.36]][i.biome]||[.4,.64,.28];for(let o=0;o<e;o++)for(let l=0;l<e;l++){let c=i.gx*32+l+.5,h=i.gz*32+o+.5,u=j.groundY(c,h),f=j.surfaceY(c,h),p=j.at(c,h),g;if(f>u+.04){let m=Math.min(1,(f-u)/1.5);g=[.38-.2*m,.62-.22*m,.78-.12*m]}else{let m=Math.max(-1,Math.min(1,(j.groundY(c-1,h-1)-u)*.9)),d=p?Math.max(0,Math.min(1,(p.soil-.1)*2.5+(j.slope(c,h)-.7))):0;g=a.map((y,_)=>(y*(1-d)+[.55,.54,.5][_]*d)*(1+.05*(u-8)*.25)*(1-.28*m))}let v=(o*e+l)*4;r.data[v]=g[0]*255,r.data[v+1]=g[1]*255,r.data[v+2]=g[2]*255,r.data[v+3]=255}s.putImageData(r,0,0),s.fillStyle="rgba(20,52,24,.85)";for(let o of kt.plants())o.tile===i.i&&!(o.flags&1)&&s.fillRect(Math.floor(o.x-i.gx*32),Math.floor(o.z-i.gz*32),1,1);s.fillStyle="rgba(236,140,190,.9)";for(let o of kt.plants())o.tile===i.i&&o.flags&1&&s.fillRect(Math.floor(o.x-i.gx*32),Math.floor(o.z-i.gz*32),1,1);return Ys.set(t,n),n}var ga=(i,t)=>j.land.tiles.find(e=>e.gx===i&&e.gz===t);function Lu(i,t){return i<0||t<0||i>=We||t>=We||ga(i,t)?!1:[[1,0],[-1,0],[0,1],[0,-1]].some(([e,n])=>ga(i+e,t+n))}var gx=(i,t)=>[0,1,2,3,4,5,6,7].filter(e=>kt.fits(i,t,e));function vx(){return Math.floor(Oe.w>Oe.h?Math.min(Oe.h-100,Oe.w-330,460):Math.min(Oe.w-68,460))}var zn={x0:0,z0:0,n:We};function xx(){let i=j.land.tiles;if(!i.length)return{x0:0,z0:0,n:We};let t=Math.min(...i.map(a=>a.gx))-2,e=Math.max(...i.map(a=>a.gx))+2,n=Math.min(...i.map(a=>a.gz))-2,s=Math.max(...i.map(a=>a.gz))+2,r=Math.min(We,Math.max(7,e-t+1,s-n+1));return t=Math.max(0,Math.min(We-r,Math.round((t+e+1-r)/2))),n=Math.max(0,Math.min(We-r,Math.round((n+s+1-r)/2))),{x0:t,z0:n,n:r}}function Du(){zn=xx();let i=et("mapCv"),t=vx(),e=Math.min(3,devicePixelRatio||1),n=t/zn.n;i.style.width=i.style.height=t+"px",i.nextElementSibling.style.height=Oe.w>Oe.h?t+"px":"",i.width=i.height=Math.round(t*e);let s=i.getContext("2d");s.setTransform(e,0,0,e,0,0),s.imageSmoothingEnabled=!1,s.fillStyle="#0d1412",s.fillRect(0,0,t,t),s.strokeStyle="rgba(255,255,255,.06)",s.lineWidth=1,s.translate(-zn.x0*n,-zn.z0*n);for(let o=1;o<We;o++)s.beginPath(),s.moveTo(o*n,0),s.lineTo(o*n,We*n),s.moveTo(0,o*n),s.lineTo(We*n,o*n),s.stroke();for(let o of j.land.tiles)s.drawImage(mx(o),o.gx*n,o.gz*n,n,n);if(!q.showcase&&!en){s.setLineDash([3,3]),s.strokeStyle="rgba(200,240,190,.45)",s.fillStyle="rgba(200,240,190,.7)",s.font=`${Math.round(n*.6)}px -apple-system,sans-serif`,s.textAlign="center",s.textBaseline="middle";for(let o=0;o<We;o++)for(let l=0;l<We;l++)Lu(l,o)&&(s.strokeRect(l*n+2.5,o*n+2.5,n-5,n-5),s.fillText("+",l*n+n/2,o*n+n/2+1));s.setLineDash([])}let r=j.goal.tx/32*n,a=j.goal.tz/32*n;s.fillStyle="#fff",s.beginPath(),s.arc(r,a,Math.max(2.5,n*.12),0,7),s.fill(),On&&(s.strokeStyle="#ffe27a",s.lineWidth=2,s.strokeRect(On[0]*n+1,On[1]*n+1,n-2,n-2)),Nu()}function Nu(){let i=et("mapPanel");i.innerHTML="";let t=(l,c,h)=>{let u=document.createElement(l);return c&&(u.className=c),h!=null&&(u.textContent=h),i.appendChild(u),u};if(en&&t("div","small big","Choose the land for your forest. You can add more land next to it later, on the Map."),!On){t("div","small big",q.showcase?"The showcase world. Tap a tile to go there.":"Tap a tile to go there, or a + to add land next to yours.");return}let[e,n]=On,s=ga(e,n);if(s&&!en){t("h4","",s.name);let[l]=ou[s.templ]||[0],c=kt.plants().filter(f=>f.tile===s.i),h=c.filter(f=>!(f.flags&1)).length;t("div","small big",`${au[l]} \xB7 ${$s[0][s.biome]} \xB7 ${h} trees and shrubs${c.length-h?`, ${c.length-h} flower patches`:""}`);let u=t("button","primary go hit","Go there");u.onclick=()=>{Bn(),Object.assign(j.goal,{tx:s.gx*32+16,tz:s.gz*32+16,dist:Math.max(j.goal.dist,34),lift:0})};return}let r=en?[0,1,2,3,4,5,6,7]:gx(e,n);if(!r.length){t("div","small big","No style of land fits here (the neighbours are too high or too low).");return}r.includes(Li)||(Li=r.includes(2)?2:r[0]),t("h4","",en?"Your first land":"New land here");let a=t("div","styles");for(let l of r){let[c,h]=ou[l],u=document.createElement("button");u.className="hit"+(l===Li?" sel":""),u.innerHTML="<b></b><span></span>",u.children[0].textContent=kt.templName(l),u.children[1].textContent=`${au[c]} \xB7 ${$s[0][h]}`,u.onclick=()=>{Li=l,Nu()},a.appendChild(u)}let o=t("button","primary go hit",en?"Start here":"Add this land");o.onclick=()=>yx(e,n,Li)}function yx(i,t,e){let n=Math.random()*65535|0|1,s=en;s?(q.world=[[i,t,e,n]],en=!1,Tt.set("firstDone",!0)):q.world.push([i,t,e,n]),Tt.set("world",q.world),Bn(),_x(!s),Object.assign(j.goal,{tx:i*32+16,tz:t*32+16,dist:44,pitch:.6,lift:0}),xn(`${kt.templName(e)} added`,1800)}function _x(i){j.resetPlants(),Ys.clear(),ha(q.world),j.setWorld(i),jl(),j.syncGarden(kt.plants()),xa()}et("mapCv").addEventListener("pointerdown",i=>{let t=et("mapCv"),e=t.getBoundingClientRect(),n=t.offsetWidth,[s,r]=Xs(i.clientX-(e.left+e.width/2),i.clientY-(e.top+e.height/2)),a=zn.x0+Math.floor((s+n/2)/n*zn.n),o=zn.z0+Math.floor((r+n/2)/n*zn.n);a<0||o<0||a>=We||o>=We||en||(ga(a,o)||!q.showcase&&Lu(a,o)?(On=[a,o],Li=-1):On=null,Du())});function Uu(i=!1){if(en=i,i)On=[q.world[0][0],q.world[0][1]];else{let t=j.areaAt(j.goal.tx,j.goal.tz);On=t?[t.t.gx,t.t.gz]:null}Li=i?q.world[0][2]:-1,et("mapTitle").textContent=i?"Welcome to Focus Forest":"Map",ys("sMap"),Du()}et("bMap").onclick=()=>Uu(!1);et("bMapClose").onclick=()=>{en&&(en=!1,Tt.set("firstDone",!0)),Bn()};function Fu(){return{app:"Focus Forest",v:ql,saved:new Date().toISOString(),world:q.world,plants:q.plants,totalMs:q.totalMs,sessions:q.sessions,choice:q.choice}}async function Mx(){let i=`focus-forest-${new Date().toISOString().slice(0,10)}.json`,t=new Blob([JSON.stringify(Fu())],{type:"application/json"});try{let n=new File([t],i,{type:"application/json"});if(navigator.canShare?.({files:[n]})){await navigator.share({files:[n]}),Tt.set("lastBackup",Date.now()),xn("Saved a copy");return}}catch(n){if(n.name==="AbortError")return}let e=document.createElement("a");e.href=URL.createObjectURL(t),e.download=i,document.body.appendChild(e),e.click(),e.remove(),setTimeout(()=>URL.revokeObjectURL(e.href),5e3),Tt.set("lastBackup",Date.now()),xn("Saved a copy")}var Sa=null;async function wx(i){let t=null;try{t=JSON.parse(await i.text())}catch{}if(!t||t.app!=="Focus Forest"||!Array.isArray(t.world)||!Array.isArray(t.plants)||!t.world.length){xn("That is not a Focus Forest copy",2200);return}Sa=t,tn()}function bx(){let i=Sa;i&&(Tt.set("before-restore",Fu()),Tt.set("world",i.world),Tt.set("plants",i.plants),Tt.set("totalMs",i.totalMs||0),Tt.set("sessions",i.sessions||[]),Tt.set("choice",i.choice||{}),Tt.set("focus",null),Tt.set("firstDone",!0),location.reload())}et("bBackup").onclick=Mx;et("bRestore").onclick=()=>et("fileIn").click();et("fileIn").onchange=i=>{let t=i.target.files[0];i.target.value="",t&&wx(t)};et("bRestoreYes").onclick=bx;et("bRestoreNo").onclick=()=>{Sa=null,tn()};navigator.storage?.persist?.().catch(()=>{});var xs=!1,zu=null;et("bDark").onclick=()=>{xs=!0,et("dark").classList.add("on"),q.sleep==="dim"&&Ou()};function Ou(){if(!xs)return;let i=et("dimText");i.textContent=Math.floor(vs()/6e4)+" min",i.style.left=40+Math.random()*(innerWidth-140)+"px",i.style.top=innerHeight*.55+Math.random()*innerHeight*.3+"px",zu=setTimeout(Ou,6e4-vs()%6e4+50)}function Bu(){xs&&(xs=!1,clearTimeout(zu),et("dark").classList.remove("on"),et("dimText").textContent="",nc())}et("dark").addEventListener("pointerdown",i=>{i.preventDefault(),i.stopPropagation(),Bu()});var Fn=null;addEventListener("pointerdown",()=>{if(Fn)Fn.state==="suspended"&&Fn.resume();else try{Fn=new(window.AudioContext||window.webkitAudioContext)}catch{}},{capture:!0});function Sx(){if(!Fn)return;let i=Fn.currentTime;[[784,0],[988,.18],[1319,.36]].forEach(([t,e])=>{let n=Fn.createOscillator(),s=Fn.createGain();n.type="sine",n.frequency.value=t,s.gain.setValueAtTime(0,i+e),s.gain.linearRampToValueAtTime(.18,i+e+.02),s.gain.exponentialRampToValueAtTime(.001,i+e+1.2),n.connect(s).connect(Fn.destination),n.start(i+e),n.stop(i+e+1.3)})}var Js=performance.now(),Wl=0,Xl=Js;var Ws=0,la=0,ca=0,va=performance.now()+6e3;j.setLightQ(0);var Ex=Tt.get("guard",!0);function Tx(i,t){if(!Ex||i<va||t>.09){Ws=0,la=0;return}if(Ws+=t,la++,Ws<2)return;let e=la/Ws;Ws=0,la=0,ca=e<54?ca+1:0,ca>=2&&j.lightQ<3&&(j.setLightQ(j.lightQ+1),ca=0,va=i+3e3)}window.addEventListener("resize",()=>{va=performance.now()+4e3});var Jl=!1;function nc(){!Jl&&!xs&&!document.hidden&&(Jl=!0,Js=performance.now(),va=Js+3e3,requestAnimationFrame(ku))}document.addEventListener("visibilitychange",nc);function ku(i){if(xs||document.hidden){Jl=!1;return}requestAnimationFrame(ku);let t=Math.min(.1,(i-Js)/1e3);if(Js=i,xt&&!xt.done&&(lx(i),Be.size===0&&(j.goal.yaw+=t*.035)),nx(i),j.update(t,i/1e3),Wl++,Tx(i,t),i-Xl>500){Ql(),xt&&!xt.done&&!xt.lamp&&j.night>.35&&(xt.lamp=!0,j.showLamp(!0,xt.view));let e=kt.tileAt(j.cam.tx,j.cam.tz),n=e>=0?j.land.tiles.find(r=>r.i===e):null,s=n?n.name:"";et("tileName").textContent!==s&&(et("tileName").textContent=s),q.showFps&&(et("fps").textContent=`${Math.round(Wl*1e3/(i-Xl))} fps \xB7 frame ${(j.gpuMs||0).toFixed(1)} ms of 16.7 \xB7 light ${["full","-1","-2","-3"][j.lightQ]} \xB7 ${j.size[0]}\xD7${j.size[1]}`),Wl=0,Xl=i}}un(!1);nc();if("serviceWorker"in navigator&&(location.hostname.endsWith("github.io")||location.search.includes("sw"))){navigator.serviceWorker.register("sw.js").catch(()=>{});let i=!1,t=!!navigator.serviceWorker.controller;navigator.serviceWorker.addEventListener("controllerchange",()=>{i=t}),document.addEventListener("visibilitychange",()=>{i&&!document.hidden&&!xt&&!document.querySelector(".sheet.on")&&location.reload()})}if(!Tt.get("firstDone",!1)&&!q.plants.length)setTimeout(()=>Uu(!0),500);else{let i=Tt.get("focus",null);i&&wu(i)&&xn("Your focus goes on",2200)}window.__ff={S:q,scene:j,core:kt,relayout:un,loadWorld:hu,Group:Ci,get F(){return xt},MV:()=>zn,skip(i){xt&&(xt.acc+=i,wa())}};
/*! Bundled license information:

three/build/three.module.js:
  (**
   * @license
   * Copyright 2010-2024 Three.js Authors
   * SPDX-License-Identifier: MIT
   *)
*/
